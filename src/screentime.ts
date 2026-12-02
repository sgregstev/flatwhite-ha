import { el, icon, moreInfo, type Hass, type Entity } from './types';
import css from './screentime.css' with { type: 'text' };
import glass from './glass.css' with { type: 'text' };

/**
 * Screen time card: today's minutes per screen, from duration sensors (for example History stats
 * helpers counting how long "PS5 in use" or "YouTube on the playroom TV" was on today).
 *
 * A row can also break its time down by title: set `games` to a sensor whose state is the title
 * being played (for example the PlayStation Network integration's "Now playing" sensor). The card
 * reads that sensor's history since midnight and lists each title with its minutes.
 */
export interface ScreenTimeItem {
  name: string;
  /** Duration sensor (min, h or s) that holds today's total. */
  entity: string;
  icon?: string;
  color?: string;
  /** Sensor whose state is the current title; its history today gives a per-title breakdown. */
  games?: string;
}
export interface ScreenTimeConfig {
  type?: string;
  title?: string;
  items: ScreenTimeItem[];
}

const SKIP = new Set(['', 'unknown', 'unavailable', 'none', 'None', 'off', 'idle']);

/** "0 min", "42 min", "1 h 5 min". */
export function minutesText(m: number) {
  const r = Math.max(0, Math.round(m));
  return r >= 60 ? `${Math.floor(r / 60)} h${r % 60 ? ` ${r % 60} min` : ''}` : `${r} min`;
}

function toMinutes(st?: Entity) {
  const v = Number.parseFloat(st?.state ?? '');
  if (!Number.isFinite(v)) return undefined;
  const u = String(st?.attributes?.unit_of_measurement ?? 'min');
  return u === 'h' ? v * 60 : u === 's' ? v / 60 : u === 'd' ? v * 1440 : v;
}

export class FlatwhiteScreenTimeCard extends HTMLElement {
  private root = this.attachShadow({ mode: 'open' });
  private config: ScreenTimeConfig = { items: [] };
  private data?: Hass;
  private nodes: Record<string, HTMLElement> = {};
  private rows: { cfg: ScreenTimeItem; row: HTMLElement; value: HTMLElement; detail: HTMLElement }[] = [];
  private titles = new Map<string, { list: [string, number][]; at: number; key: string }>();
  private loading = new Set<string>();
  private sig = '';
  private timer?: ReturnType<typeof setInterval>;

  static get observedAttributes() { return ['appearance']; }
  attributeChangedCallback() { this.applyAppearance(); }

  setConfig(config: ScreenTimeConfig) {
    if (!config?.items?.length) throw new Error('Add at least one item (name and entity).');
    this.config = { ...config, items: [...config.items] };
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
  getCardSize() { return 3; }
  getGridOptions() { return { columns: 6, rows: 3, min_columns: 4, min_rows: 2 }; }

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
    titles.append(el('span', 'kicker', 'Today'), el('h2', '', this.config.title || 'Screen time'));
    this.nodes.total = el('span', 'total');
    head.append(titles, this.nodes.total);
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
    card.append(head, list);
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
    const midnight = new Date(); midnight.setHours(0, 0, 0, 0);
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

  update() {
    if (!this.nodes.card || !this.data) return;
    let total = 0;
    const parts: unknown[] = [];
    for (const r of this.rows) {
      const st = this.data.states[r.cfg.entity];
      const m = toMinutes(st);
      if (m !== undefined) total += m;
      let detail = '';
      let live = false;
      if (r.cfg.games) {
        this.loadTitles(r.cfg.games);
        const now = this.data.states[r.cfg.games]?.state ?? '';
        live = !SKIP.has(now);
        const list = this.titles.get(r.cfg.games)?.list || [];
        const shown = list.slice(0, 3).map(([t, mm]) => `${t} ${minutesText(mm)}`);
        if (list.length > 3) shown.push(`+${list.length - 3} more`);
        detail = live ? `Playing ${now}` : shown.length ? shown.join(' · ') : 'Nothing played yet';
        if (live) {
          const cur = list.find(([t]) => t === now);
          const others = list.filter(([t]) => t !== now).slice(0, 2).map(([t, mm]) => `${t} ${minutesText(mm)}`);
          detail = [`Playing ${now}${cur ? ` ${minutesText(cur[1])}` : ''}`, ...others].join(' · ');
        }
      }
      parts.push([m === undefined ? null : Math.round(m), detail, live, st?.state === 'unavailable']);
      r.value.textContent = m === undefined ? '–' : minutesText(m);
      r.detail.textContent = detail;
      r.detail.hidden = !detail;
      r.row.classList.toggle('live', live);
      r.row.classList.toggle('zero', !m);
      r.row.setAttribute('aria-label', `${r.cfg.name}: ${m === undefined ? 'unavailable' : minutesText(m)} today${detail ? `. ${detail}` : ''}`);
    }
    const sig = JSON.stringify([Math.round(total), parts]);
    if (sig === this.sig) return;
    this.sig = sig;
    this.nodes.total.textContent = minutesText(total);
  }
}
