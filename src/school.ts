import { el, icon, moreInfo, type Hass, type Entity } from './types';
import css from './school.css' with { type: 'text' };
import glass from './glass.css' with { type: 'text' };

/**
 * School card: shows on school mornings ("School today") and the afternoon/evening before a
 * school day ("School tomorrow"), and hides itself otherwise — weekends, school holidays and
 * public holidays are all decided by the two binary sensors it is given.
 *
 * Weather comes from per-day forecast sensors (e.g. the BoM integration's
 * sensor.<place>_temp_max_0 / _temp_min_0 / _rain_chance_0 / _uv_max_index_0 / _short_text_0,
 * where _0 is today and _1 tomorrow): set `forecast` to the shared prefix.
 */
export interface SchoolConfig {
  type?: string;
  /** binary_sensor that is on when today is a school day. */
  today: string;
  /** binary_sensor that is on when tomorrow is a school day. */
  tomorrow: string;
  /** Prefix of the per-day forecast sensors, e.g. sensor.seacombe_heights_ */
  forecast?: string;
  /** Out-the-door time on school mornings, "08:00". The morning view shows until an hour after. */
  ready_by?: string;
  /** Hour (0–23) from which the card looks ahead to tomorrow. Default 12. */
  evening_from?: number;
  /** School-night bedtimes, shown in the evening view. */
  bedtimes?: { name: string; time: string }[];
}

interface Tip { glyph: string; text: string; tone: string }

const mins = (hhmm?: string) => {
  const m = /^(\d{1,2}):(\d{2})/.exec(hhmm || '');
  return m ? Number(m[1]) * 60 + Number(m[2]) : undefined;
};

export class FlatwhiteSchoolCard extends HTMLElement {
  private root = this.attachShadow({ mode: 'open' });
  private config: SchoolConfig = { today: '', tomorrow: '' };
  private data?: Hass;
  private nodes: Record<string, HTMLElement> = {};
  private sig = '';
  private timer?: ReturnType<typeof setInterval>;

  static get observedAttributes() { return ['appearance']; }
  attributeChangedCallback() { this.applyAppearance(); }

  setConfig(config: SchoolConfig) {
    if (!config.today || !config.tomorrow) throw new Error('Set today and tomorrow (school-day binary sensors).');
    this.config = { ...config };
    this.nodes = {};
    this.sig = '';
    this.build();
    this.update();
  }
  set hass(value: Hass) { this.data = value; this.update(); }
  get hass() { return this.data as Hass; }
  connectedCallback() {
    this.build();
    this.update();
    if (!this.timer) this.timer = setInterval(() => this.update(), 30000);
  }
  disconnectedCallback() { if (this.timer) clearInterval(this.timer); this.timer = undefined; }
  getCardSize() { return 3; }
  getGridOptions() { return { columns: 12, rows: 3, min_columns: 6, min_rows: 2 }; }

  /** Which view is due now: this morning, tomorrow, or nothing. */
  get mode(): 'today' | 'tomorrow' | '' {
    const s = (id: string) => this.data?.states[id]?.state;
    const d = new Date();
    const now = d.getHours() * 60 + d.getMinutes();
    const ready = mins(this.config.ready_by) ?? 8 * 60;
    if (s(this.config.today) === 'on' && now >= 4 * 60 && now <= ready + 60) return 'today';
    if (s(this.config.tomorrow) === 'on' && now >= (this.config.evening_from ?? 12) * 60) return 'tomorrow';
    return '';
  }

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
    const card = el('article', 'school light');
    this.nodes.card = card;
    const head = el('header');
    const titles = el('div', 'titles');
    this.nodes.kicker = el('span', 'kicker');
    this.nodes.title = el('h2');
    this.nodes.sub = el('p', 'sub');
    titles.append(this.nodes.kicker, this.nodes.title, this.nodes.sub);
    this.nodes.badge = el('button', 'badge');
    (this.nodes.badge as HTMLButtonElement).type = 'button';
    this.nodes.badge.addEventListener('click', () => moreInfo(this, this.mode === 'today' ? this.config.today : this.config.tomorrow));
    head.append(titles, this.nodes.badge);
    this.nodes.weather = el('div', 'forecast');
    this.nodes.tips = el('div', 'tips');
    this.nodes.bed = el('div', 'bed');
    card.append(head, this.nodes.weather, this.nodes.tips, this.nodes.bed);
    this.root.replaceChildren(style, card);
    this.applyAppearance();
  }

  private day(i: number) {
    const p = this.config.forecast;
    const st = (k: string): Entity | undefined => (p ? this.data?.states[`${p}${k}_${i}`] : undefined);
    const num = (k: string) => { const v = Number.parseFloat(st(k)?.state ?? ''); return Number.isFinite(v) ? v : undefined; };
    const text = st('short_text')?.state;
    return { max: num('temp_max'), min: num('temp_min'), rain: num('rain_chance'), uv: num('uv_max_index'), text: text && text !== 'unknown' && text !== 'unavailable' ? text.replace(/\.$/, '') : '' };
  }

  private tips(f: ReturnType<FlatwhiteSchoolCard['day']>): Tip[] {
    const out: Tip[] = [];
    if (f.uv !== undefined && f.uv >= 3) out.push({ glyph: 'mdi:hat-fedora', tone: f.uv >= 8 ? 'red' : 'amber', text: `Hat and sunscreen · UV ${Math.round(f.uv)}${f.uv >= 11 ? ' extreme' : f.uv >= 8 ? ' very high' : ''}` });
    if (f.rain !== undefined && f.rain >= 40) out.push({ glyph: 'mdi:umbrella-outline', tone: 'blue', text: `Raincoat · ${Math.round(f.rain)}% rain` });
    else if (f.rain !== undefined && f.rain >= 20) out.push({ glyph: 'mdi:weather-partly-rainy', tone: 'blue', text: `Maybe a raincoat · ${Math.round(f.rain)}%` });
    if ((f.min !== undefined && f.min <= 9) || (f.max !== undefined && f.max <= 16)) out.push({ glyph: 'mdi:tshirt-crew-outline', tone: 'blue', text: `Jumper · ${f.min !== undefined && f.min <= 9 ? `${Math.round(f.min)}° start` : `top of ${Math.round(f.max!)}°`}` });
    if (f.max !== undefined && f.max >= 32) out.push({ glyph: 'mdi:cup-water', tone: 'amber', text: `Extra water · ${Math.round(f.max)}°` });
    return out;
  }

  update() {
    if (!this.nodes.card) return;
    const mode = this.data ? this.mode : '';
    this.toggleAttribute('hidden', !mode);
    if (!mode) { this.sig = ''; return; }
    const d = new Date();
    const now = d.getHours() * 60 + d.getMinutes();
    const locale = this.data?.locale?.language || undefined;
    const f = this.day(mode === 'today' ? 0 : 1);
    const tips = this.tips(f);
    const ready = mins(this.config.ready_by);
    let sub = '';
    if (mode === 'today' && ready !== undefined) {
      const left = ready - now;
      const at = this.config.ready_by!.replace(/^0/, '');
      sub = left > 0 ? `Out the door by ${at} · ${left >= 60 ? `${Math.floor(left / 60)} h ${left % 60} min` : `${left} min`}` : `${at} has passed`;
    } else if (mode === 'tomorrow') {
      const tomorrow = new Date(d.getTime() + 86400e3);
      sub = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long' }).format(tomorrow);
    }
    const beds = mode === 'tomorrow' && now >= 16 * 60 ? (this.config.bedtimes || []) : [];
    const sig = JSON.stringify([mode, sub, f, tips, beds, now >= 0 ? beds.map((b) => (mins(b.time) ?? 0) <= now) : []]);
    if (sig === this.sig) return;
    this.sig = sig;
    const n = this.nodes;
    n.kicker.textContent = mode === 'today' ? 'This morning' : 'Tomorrow';
    n.title.textContent = mode === 'today' ? 'School today' : 'School tomorrow';
    n.sub.textContent = sub;
    n.badge.replaceChildren(icon('mdi:school-outline'));
    n.badge.setAttribute('aria-label', 'School day details');
    // Weather line
    const temps = [f.max !== undefined ? `${Math.round(f.max)}°` : '', f.min !== undefined ? `${Math.round(f.min)}°` : ''].filter(Boolean).join(' / ');
    n.weather.replaceChildren();
    if (f.text || temps) {
      n.weather.append(el('span', 'w-text', f.text || ''), el('span', 'w-temps', temps));
      if (f.rain !== undefined) n.weather.append(el('span', 'w-rain', `${Math.round(f.rain)}% rain`));
    }
    n.weather.hidden = !n.weather.childElementCount;
    n.tips.replaceChildren(...(tips.length ? tips : [{ glyph: 'mdi:check-circle-outline', tone: 'green', text: 'Nothing extra to pack' }]).map((t) => {
      const chip = el('span', `tip tone-${t.tone}`);
      chip.append(icon(t.glyph), el('span', '', t.text));
      return chip;
    }));
    n.bed.replaceChildren(...beds.map((b) => {
      const past = (mins(b.time) ?? 0) <= now;
      const chip = el('span', `bedtime${past ? ' past' : ''}`);
      const [h, m] = b.time.split(':').map(Number);
      chip.append(icon('mdi:bed-outline'), el('span', '', `${b.name} ${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')}`));
      return chip;
    }));
    n.bed.hidden = !beds.length;
  }
}
