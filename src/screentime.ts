import { el, icon, moreInfo, type Hass, type Entity } from './types';
import css from './screentime.css' with { type: 'text' };
import glass from './glass.css' with { type: 'text' };

/**
 * Screen time card: minutes per screen, today or over the last seven days.
 *
 * Each row is a duration sensor that counts today's time and resets at midnight (for example a
 * History stats helper). Give those sensors a state class (total_increasing) so Home Assistant
 * keeps daily totals in its long-term statistics: the week view reads them from there.
 *
 * A row can also break its time down by title:
 * - `games`: a sensor whose state is the title being played (the PlayStation Network "Now playing"
 *   sensor). Today's titles come from its history.
 * - `log`: a to-do list that an automation adds one completed item to per session, with a JSON
 *   description {"kind":"game","title":…,"start":ISO time,"minutes":n}. The week's titles come from it,
 *   and it keeps the record for good, beyond the recorder's detailed history.
 */
export interface ScreenTimeItem {
  name: string;
  /** Duration sensor (min, h or s) that holds today's total. */
  entity: string;
  icon?: string;
  color?: string;
  /** Sensor whose state is the current title; its history today gives a per-title breakdown. */
  games?: string;
  /** To-do list holding one item per finished session, for the week's per-title breakdown. */
  log?: string;
}
export interface ScreenTimeConfig {
  type?: string;
  title?: string;
  items: ScreenTimeItem[];
}

const SKIP = new Set(['', 'unknown', 'unavailable', 'none', 'None', 'off', 'idle']);
const DAY = 86400000;

/** "0 min", "42 min", "1 h 5 min". */
export function minutesText(m: number) {
  const r = Math.max(0, Math.round(m));
  return r >= 60 ? `${Math.floor(r / 60)} h${r % 60 ? ` ${r % 60} min` : ''}` : `${r} min`;
}
/** Short form for chart labels: "42m", "1h 5m", "3h". */
function shortText(m: number) {
  const r = Math.max(0, Math.round(m));
  return r >= 60 ? `${Math.floor(r / 60)}h${r % 60 ? ` ${r % 60}m` : ''}` : `${r}m`;
}
const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const startOfDay = (d = new Date()) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };

function toMinutes(st?: Entity) {
  const v = Number.parseFloat(st?.state ?? '');
  if (!Number.isFinite(v)) return undefined;
  const u = String(st?.attributes?.unit_of_measurement ?? 'min');
  return u === 'h' ? v * 60 : u === 's' ? v / 60 : u === 'd' ? v * 1440 : v;
}

interface Week {
  /** Oldest first; the last is today. values[i] matches config.items[i]. */
  days: { date: Date; values: number[] }[];
  /** Per item index: titles over the week, most played first. */
  titles: Map<number, [string, number][]>;
  /** First day any total was recorded, to say when tracking began. */
  first?: Date;
  at: number;
}

export class FlatwhiteScreenTimeCard extends HTMLElement {
  private root = this.attachShadow({ mode: 'open' });
  private config: ScreenTimeConfig = { items: [] };
  private data?: Hass;
  private nodes: Record<string, HTMLElement> = {};
  private rows: { cfg: ScreenTimeItem; row: HTMLElement; value: HTMLElement; detail: HTMLElement }[] = [];
  private tabs: HTMLButtonElement[] = [];
  private titles = new Map<string, { list: [string, number][]; at: number; key: string }>();
  private loading = new Set<string>();
  private week?: Week;
  private weekLoading = false;
  private view: 'today' | 'week' = 'today';
  private sig = '';
  private timer?: ReturnType<typeof setInterval>;

  static get observedAttributes() { return ['appearance']; }
  attributeChangedCallback() { this.applyAppearance(); }

  setConfig(config: ScreenTimeConfig) {
    if (!config?.items?.length) throw new Error('Add at least one item (name and entity).');
    this.config = { ...config, items: [...config.items] };
    try { if (sessionStorage.getItem('flatwhite-screentime-view') === 'week') this.view = 'week'; } catch { /* storage blocked */ }
    this.nodes = {};
    this.rows = [];
    this.sig = '';
    this.build();
    this.update();
  }
  set hass(value: Hass) { this.data = value; this.update(); }
  get hass() { return this.data as Hass; }
  connectedCallback() {
    this.build();
    this.update();
    if (!this.timer) this.timer = setInterval(() => this.update(), 60000);
  }
  disconnectedCallback() { if (this.timer) clearInterval(this.timer); this.timer = undefined; }
  getCardSize() { return 4; }
  getGridOptions() { return { columns: 6, rows: 4, min_columns: 4, min_rows: 3 }; }

  private applyAppearance() {
    const card = this.nodes.card;
    if (!card) return;
    const dark = this.getAttribute('appearance') === 'dark';
    card.classList.toggle('dark', dark);
    card.classList.toggle('light', !dark);
  }

  private build() {
    if (this.nodes.card) return;
    const style = el('style');
    style.textContent = css + glass;
    const card = el('article', 'screentime light');
    this.nodes.card = card;
    const head = el('header');
    const titles = el('div', 'titles');
    this.nodes.kicker = el('span', 'kicker');
    titles.append(this.nodes.kicker, el('h2', '', this.config.title || 'Screen time'));
    this.nodes.total = el('span', 'total');
    head.append(titles, this.nodes.total);

    const tabs = el('div', 'tabs');
    tabs.setAttribute('role', 'group');
    tabs.setAttribute('aria-label', 'Period');
    this.tabs = (['today', 'week'] as const).map((v) => {
      const b = el('button', 'tab', v === 'today' ? 'Today' : 'This week');
      b.type = 'button';
      b.addEventListener('click', () => {
        this.view = v;
        try { sessionStorage.setItem('flatwhite-screentime-view', v); } catch { /* storage blocked */ }
        this.sig = '';
        this.update();
      });
      tabs.append(b);
      return b;
    });

    this.nodes.chart = el('div', 'chart');
    this.nodes.chart.setAttribute('role', 'img');
    this.nodes.note = el('p', 'note');

    const list = el('div', 'rows');
    this.rows = this.config.items.map((cfg) => {
      const row = el('button', 'row');
      row.type = 'button';
      row.style.setProperty('--tone', cfg.color || '#5e5ce6');
      row.addEventListener('click', () => moreInfo(this, cfg.entity));
      const bubble = el('span', 'bubble');
      bubble.append(icon(cfg.icon || 'mdi:television-play'));
      const text = el('span', 'text');
      const detail = el('span', 'detail');
      text.append(el('span', 'name', cfg.name), detail);
      const value = el('span', 'value');
      row.append(bubble, text, value);
      list.append(row);
      return { cfg, row, value, detail };
    });
    card.append(head, tabs, this.nodes.chart, this.nodes.note, list);
    this.root.replaceChildren(style, card);
    this.applyAppearance();
  }

  /** Minutes per title today, from the title sensor's history. Refetched when the title changes or every 2 minutes. */
  private loadTitles(id: string) {
    const ws = this.data?.callWS;
    if (!ws || this.loading.has(id)) return;
    const st = this.data?.states[id];
    const key = `${st?.state}|${st?.last_changed}`;
    const have = this.titles.get(id);
    const midnight = startOfDay();
    if (have && have.key === key && Date.now() - have.at < 120000 && have.at >= midnight.getTime()) return;
    this.loading.add(id);
    ws({ type: 'history/history_during_period', start_time: midnight.toISOString(), entity_ids: [id], minimal_response: true, no_attributes: true })
      .then((res: Record<string, { s: string; lu?: number; lc?: number }[]>) => {
        const runs = res?.[id] || [];
        const sums = new Map<string, number>();
        const now = Date.now() / 1000;
        runs.forEach((r, i) => {
          const start = Math.max(r.lc ?? r.lu ?? now, midnight.getTime() / 1000);
          const next = runs[i + 1];
          const end = next ? (next.lc ?? next.lu ?? now) : now;
          if (SKIP.has(String(r.s))) return;
          sums.set(r.s, (sums.get(r.s) || 0) + Math.max(0, end - start) / 60);
        });
        const list = [...sums.entries()].filter(([, m]) => m >= 1).sort((a, b) => b[1] - a[1]);
        this.titles.set(id, { list, at: Date.now(), key });
      })
      .catch(() => this.titles.set(id, { list: [], at: Date.now(), key }))
      .finally(() => { this.loading.delete(id); this.sig = ''; this.update(); });
  }

  /** Daily totals for the last seven days from long-term statistics, and the week's titles from the session logs. Refreshed every 10 minutes. */
  private loadWeek() {
    const ws = this.data?.callWS;
    if (!ws || this.weekLoading) return;
    const today = startOfDay();
    if (this.week && Date.now() - this.week.at < 600000 && this.week.days[6]?.date.getTime() === today.getTime()) return;
    this.weekLoading = true;
    const from = new Date(today.getTime() - 6 * DAY + 3600000); from.setHours(0, 0, 0, 0);
    const ids = this.config.items.map((i) => i.entity);
    const stats = ws({ type: 'recorder/statistics_during_period', start_time: from.toISOString(), end_time: new Date().toISOString(), statistic_ids: ids, period: 'day', types: ['change'], units: { duration: 'min' } })
      .catch(() => ({} as Record<string, { start: number | string; change?: number | null }[]>));
    const logs = [...new Set(this.config.items.map((i) => i.log).filter(Boolean) as string[])];
    const lists = Promise.all(logs.map((id) => ws({ type: 'todo/item/list', entity_id: id }).then((r: { items?: { description?: string | null }[] }) => [id, r?.items || []] as const).catch(() => [id, []] as const)));
    void Promise.all([stats, lists]).then(([st, ls]) => {
      const days: Week['days'] = [];
      for (let i = 0; i < 7; i++) { const d = new Date(from); d.setDate(from.getDate() + i); days.push({ date: startOfDay(d), values: ids.map(() => 0) }); }
      const index = new Map(days.map((d, i) => [dayKey(d.date), i]));
      let first: Date | undefined;
      ids.forEach((id, j) => {
        for (const row of (st as Record<string, { start: number | string; change?: number | null }[]>)[id] || []) {
          const d = new Date(typeof row.start === 'number' ? row.start : Date.parse(row.start));
          const i = index.get(dayKey(d));
          if (i === undefined) continue;
          const v = Number(row.change);
          if (Number.isFinite(v)) days[i].values[j] = Math.max(0, v);
          if (!first || d < first) first = startOfDay(d);
        }
      });
      const titles = new Map<number, [string, number][]>();
      this.config.items.forEach((item, j) => {
        if (!item.log) return;
        const items = ls.find(([id]) => id === item.log)?.[1] || [];
        const sums = new Map<string, number>();
        for (const it of items) {
          try {
            const d = JSON.parse(it.description || '');
            if (d?.kind !== 'game' || !d.title) continue;
            const when = Date.parse(d.start);
            if (!(when >= from.getTime())) continue;
            sums.set(d.title, (sums.get(d.title) || 0) + Number(d.minutes || 0));
          } catch { /* not a session item */ }
        }
        titles.set(j, [...sums.entries()].filter(([, m]) => m >= 1).sort((a, b) => b[1] - a[1]));
      });
      this.week = { days, titles, first, at: Date.now() };
    }).finally(() => { this.weekLoading = false; this.sig = ''; this.update(); });
  }

  update() {
    if (!this.nodes.card || !this.data) return;
    const week = this.view === 'week';
    // Today's totals come from the live sensors (statistics lag up to an hour).
    const live = this.rows.map((r) => toMinutes(this.data!.states[r.cfg.entity]));
    for (const r of this.rows) if (r.cfg.games) this.loadTitles(r.cfg.games);
    if (week) this.loadWeek();
    const days = this.week?.days.map((d, i, all) => (i === all.length - 1 ? { ...d, values: live.map((v, j) => v ?? d.values[j]) } : d));

    const parts: unknown[] = [week];
    let total = 0;
    for (const [j, r] of this.rows.entries()) {
      let m: number | undefined;
      let detail = '';
      let isLive = false;
      if (!week) {
        m = live[j];
        if (r.cfg.games) {
          const now = this.data.states[r.cfg.games]?.state ?? '';
          isLive = !SKIP.has(now);
          const list = this.titles.get(r.cfg.games)?.list || [];
          if (isLive) {
            const cur = list.find(([t]) => t === now);
            const others = list.filter(([t]) => t !== now).slice(0, 2).map(([t, mm]) => `${t} ${minutesText(mm)}`);
            detail = [`Playing ${now}${cur ? ` ${minutesText(cur[1])}` : ''}`, ...others].join(' · ');
          } else {
            const shown = list.slice(0, 3).map(([t, mm]) => `${t} ${minutesText(mm)}`);
            if (list.length > 3) shown.push(`+${list.length - 3} more`);
            detail = shown.length ? shown.join(' · ') : 'Nothing played yet';
          }
        }
      } else if (days) {
        m = days.reduce((s, d) => s + d.values[j], 0);
        const list = this.week?.titles.get(j) || [];
        if (list.length) detail = list.slice(0, 3).map(([t, mm]) => `${t} ${minutesText(mm)}`).join(' · ') + (list.length > 3 ? ` · +${list.length - 3} more` : '');
        else if (m >= 1) detail = `About ${minutesText(m / tracked(days, this.week?.first))} a day`;
      }
      if (m !== undefined) total += m;
      parts.push([m === undefined ? null : Math.round(m), detail, isLive]);
      r.value.textContent = m === undefined ? (week ? '' : '–') : minutesText(m);
      r.detail.textContent = detail;
      r.detail.hidden = !detail;
      r.row.classList.toggle('live', isLive);
      r.row.classList.toggle('zero', !m);
      r.row.setAttribute('aria-label', `${r.cfg.name}: ${m === undefined ? 'unavailable' : minutesText(m)} ${week ? 'this week' : 'today'}${detail ? `. ${detail}` : ''}`);
    }
    parts.push(days?.map((d) => d.values.map(Math.round)), this.week?.first?.getTime());
    const sig = JSON.stringify([Math.round(total), parts]);
    if (sig === this.sig) return;
    this.sig = sig;

    this.nodes.kicker.textContent = week ? 'Last 7 days' : 'Today';
    this.nodes.total.textContent = week && !days ? '' : minutesText(total);
    this.tabs.forEach((b, i) => { const on = (i === 1) === week; b.classList.toggle('selected', on); b.setAttribute('aria-pressed', String(on)); });
    this.nodes.chart.hidden = !week;
    this.nodes.note.hidden = true;
    if (!week) return;
    if (!days) { this.nodes.chart.replaceChildren(el('span', 'chart-loading', 'Loading…')); return; }
    this.renderChart(days);
    const first = this.week?.first;
    const today = startOfDay();
    if (!first || first.getTime() > days[0].date.getTime()) {
      const since = first && first < today ? first : today;
      this.nodes.note.textContent = `Tracking started ${new Intl.DateTimeFormat(this.data.locale?.language || undefined, { weekday: 'long', day: 'numeric', month: 'short' }).format(since)}. Earlier days fill in as they're recorded.`;
      this.nodes.note.hidden = false;
    }
  }

  private renderChart(days: Week['days']) {
    const totals = days.map((d) => d.values.reduce((a, b) => a + b, 0));
    const max = Math.max(30, ...totals);
    const locale = this.data?.locale?.language || undefined;
    const fmt = new Intl.DateTimeFormat(locale, { weekday: 'short' });
    const today = dayKey(new Date());
    const cols = days.map((d, i) => {
      const col = el('div', `col${dayKey(d.date) === today ? ' today' : ''}`);
      const bar = el('div', 'bar');
      d.values.forEach((v, j) => {
        if (v < 0.5) return;
        const seg = el('span', 'seg');
        seg.style.height = `${(v / max) * 100}%`;
        seg.style.background = this.config.items[j].color || '#5e5ce6';
        bar.append(seg);
      });
      col.append(el('span', 'col-value', totals[i] >= 1 ? shortText(totals[i]) : ''), bar, el('span', 'col-day', dayKey(d.date) === today ? 'Today' : fmt.format(d.date)));
      return col;
    });
    this.nodes.chart.replaceChildren(...cols);
    this.nodes.chart.setAttribute('aria-label', `Screen time over the last 7 days: ${days.map((d, i) => `${fmt.format(d.date)} ${minutesText(totals[i])}`).join(', ')}`);
  }
}

/** Days counted so far this week (from when tracking began), for a daily average. */
function tracked(days: Week['days'], first?: Date) {
  const from = first ? Math.max(first.getTime(), days[0].date.getTime()) : days[days.length - 1].date.getTime();
  return Math.max(1, Math.round((days[days.length - 1].date.getTime() - from) / DAY) + 1);
}
