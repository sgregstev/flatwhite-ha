import { el, icon, moreInfo, type Hass, type Entity } from './types';
import css from './energy.css' with { type: 'text' };
import glass from './glass.css' with { type: 'text' };

/**
 * Energy card: home battery, solar, the house and the grid on one glass panel,
 * with the current price band and what the grid has cost today.
 *
 * Power sensors may be in W or kW (read from unit_of_measurement).
 * Sign conventions: grid positive = importing; battery positive = discharging.
 * Set grid_invert / battery_invert if your sensors report the other way round.
 */
export interface EnergyConfig {
  type?: string;
  name?: string;
  solar?: string;
  home?: string;
  grid?: string;
  grid_invert?: boolean;
  battery_soc?: string;
  battery_power?: string;
  battery_invert?: boolean;
  /** The house sensor counts battery charging as load (AC-coupled battery behind the solar meter): subtract it. */
  home_includes_battery?: boolean;
  battery_capacity?: number;
  battery_reserve?: number;
  status?: string;
  price?: string;
  cost_today?: string;
  forecast?: string;
}

const BANDS: Record<string, { label: string; tone: string }> = {
  free: { label: 'Free power', tone: 'free' },
  cheap: { label: 'Cheap power', tone: 'cheap' },
  standard: { label: 'Standard rate', tone: 'standard' },
  expensive: { label: 'Peak rate', tone: 'peak' },
  peak: { label: 'Peak rate', tone: 'peak' },
};

/** Below this many kW a flow counts as idle. */
const IDLE = 0.05;

interface Tile { root: HTMLButtonElement; value: HTMLElement; label: HTMLElement; entity?: string }

export class FlatwhiteEnergyCard extends HTMLElement {
  private root = this.attachShadow({ mode: 'open' });
  private config: EnergyConfig = {};
  private data?: Hass;
  private nodes: Record<string, HTMLElement> = {};
  private tiles: Record<string, Tile> = {};

  static get observedAttributes() { return ['appearance']; }
  attributeChangedCallback() { this.applyAppearance(); }

  setConfig(config: EnergyConfig) {
    if (!config.battery_soc && !config.solar && !config.grid) throw new Error('Set at least one of battery_soc, solar or grid.');
    this.config = { ...config };
    this.nodes = {};
    this.tiles = {};
    this.build();
    this.update();
  }
  set hass(value: Hass) { this.data = value; this.update(); }
  get hass() { return this.data as Hass; }
  connectedCallback() { this.build(); this.update(); }
  getCardSize() { return 6; }
  getGridOptions() { return { columns: 12, rows: 5, min_columns: 6, min_rows: 4 }; }

  private state(id?: string): Entity | undefined { return id ? this.data?.states[id] : undefined; }
  private num(id?: string) {
    const v = Number.parseFloat(this.state(id)?.state ?? '');
    return Number.isFinite(v) ? v : undefined;
  }
  /** A power sensor's value in kW, whatever unit it reports in. */
  private kw(id?: string, invert = false) {
    const s = this.state(id);
    const v = this.num(id);
    if (!s || v === undefined) return undefined;
    const unit = String(s.attributes.unit_of_measurement || 'W').toLowerCase();
    const k = unit === 'kw' ? v : unit === 'mw' ? v * 1000 : v / 1000;
    return invert ? -k : k;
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
    const card = el('article', 'energy light');
    this.nodes.card = card;

    const head = el('header');
    const titles = el('div', 'titles');
    this.nodes.name = el('h2');
    this.nodes.status = el('p', 'status');
    titles.append(this.nodes.name, this.nodes.status);
    this.nodes.band = el('button', 'chip band');
    (this.nodes.band as HTMLButtonElement).type = 'button';
    this.nodes.band.addEventListener('click', () => moreInfo(this, this.config.price || this.config.status || ''));
    head.append(titles, this.nodes.band);

    const battery = el('section', 'battery');
    const gauge = el('button', 'gauge');
    (gauge as HTMLButtonElement).type = 'button';
    gauge.setAttribute('role', 'meter');
    gauge.setAttribute('aria-label', 'Home battery');
    gauge.setAttribute('aria-valuemin', '0');
    gauge.setAttribute('aria-valuemax', '100');
    gauge.addEventListener('click', () => moreInfo(this, this.config.battery_soc || ''));
    gauge.innerHTML = `<svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="g-track" cx="60" cy="60" r="50" pathLength="360" />
      <circle class="g-fill" cx="60" cy="60" r="50" pathLength="360" />
      <line class="g-limit" x1="60" y1="4" x2="60" y2="18" />
    </svg>`;
    const centre = el('div', 'g-centre');
    this.nodes.level = el('span', 'level');
    this.nodes.gaugeIcon = el('span', 'g-icon');
    centre.append(this.nodes.level, this.nodes.gaugeIcon);
    gauge.append(centre);
    this.nodes.gauge = gauge;
    this.nodes.fill = gauge.querySelector('.g-fill') as unknown as HTMLElement;
    this.nodes.reserve = gauge.querySelector('.g-limit') as unknown as HTMLElement;
    const readout = el('div', 'readout');
    this.nodes.stored = el('span', 'stored');
    this.nodes.flow = el('p', 'flow');
    readout.append(el('span', 'r-label', 'Home battery'), this.nodes.stored, this.nodes.flow);
    battery.append(gauge, readout);
    this.nodes.battery = battery;

    const tiles = el('div', 'tiles');
    for (const [key, label, glyph, entity] of [
      ['solar', 'Solar', 'mdi:solar-power-variant', this.config.solar],
      ['home', 'House', 'mdi:home-lightning-bolt-outline', this.config.home],
      ['grid', 'Grid', 'mdi:transmission-tower', this.config.grid],
      ['batt', 'Battery', 'mdi:home-battery-outline', this.config.battery_power],
    ] as const) {
      if (!entity) continue;
      const b = el('button', `tile tile-${key}`);
      b.type = 'button';
      const ring = el('span', 'ring');
      ring.append(icon(glyph));
      const value = el('span', 'value');
      const lab = el('span', 'label', label);
      b.append(ring, value, lab);
      b.addEventListener('click', () => moreInfo(this, entity));
      tiles.append(b);
      this.tiles[key] = { root: b, value, label: lab, entity };
    }
    tiles.style.setProperty('--n', String(Math.max(1, Object.keys(this.tiles).length)));

    const facts = el('div', 'facts');
    this.nodes.cost = el('button', 'fact');
    this.nodes.cost.addEventListener('click', () => moreInfo(this, this.config.cost_today || ''));
    this.nodes.forecast = el('button', 'fact');
    this.nodes.forecast.addEventListener('click', () => moreInfo(this, this.config.forecast || ''));
    facts.append(this.nodes.cost, this.nodes.forecast);

    card.append(head, battery, tiles, el('hr', 'divider'), facts);
    this.root.replaceChildren(style, card);
    this.applyAppearance();
  }

  private fmtKw(v?: number) {
    if (v === undefined) return '–';
    const a = Math.abs(v);
    return a < 1 ? `${Math.round(a * 1000)} W` : `${a.toFixed(a < 10 ? 1 : 0)} kW`;
  }
  private clock(hoursFromNow: number) {
    const at = new Date(Date.now() + hoursFromNow * 3600e3);
    return new Intl.DateTimeFormat(this.data?.locale?.language || undefined, { hour: 'numeric', minute: '2-digit' }).format(at);
  }

  private update() {
    if (!this.nodes.card || !this.data) return;
    const n = this.nodes;
    const c = this.config;
    n.name.textContent = c.name || 'Energy';

    const solar = this.kw(c.solar);
    const grid = this.kw(c.grid, !!c.grid_invert);
    const batt = this.kw(c.battery_power, !!c.battery_invert);
    const rawHome = this.kw(c.home);
    const home = rawHome !== undefined && c.home_includes_battery && batt !== undefined ? Math.max(0, rawHome + batt) : rawHome;
    const soc = this.num(c.battery_soc);
    const cap = c.battery_capacity;
    const reserve = c.battery_reserve ?? 0;

    // Battery
    n.battery.hidden = !c.battery_soc;
    if (c.battery_soc) {
      const pct = Math.max(0, Math.min(100, soc ?? 0));
      const charging = batt !== undefined && batt < -IDLE;
      const discharging = batt !== undefined && batt > IDLE;
      n.level.textContent = soc !== undefined ? String(Math.round(soc)) : '–';
      n.fill.style.strokeDasharray = `${(pct / 100) * 270} 360`;
      n.gauge.classList.toggle('charging', charging);
      n.gauge.classList.toggle('discharging', discharging);
      n.gauge.classList.toggle('low', soc !== undefined && soc <= reserve + 5);
      n.gaugeIcon.replaceChildren(icon(charging ? 'mdi:lightning-bolt' : discharging ? 'mdi:home-export-outline' : 'mdi:battery-high'));
      const r = n.reserve as unknown as SVGElement;
      r.style.display = reserve > 0 ? '' : 'none';
      r.style.transform = `rotate(${-135 + (Math.max(0, Math.min(100, reserve)) / 100) * 270}deg)`;
      n.gauge.setAttribute('aria-valuenow', String(Math.round(soc ?? 0)));
      n.gauge.setAttribute('aria-valuetext', soc !== undefined ? `${Math.round(soc)}%` : 'Unknown');

      const usable = cap && soc !== undefined ? Math.max(0, cap * (soc - reserve) / 100) : undefined;
      n.stored.textContent = usable !== undefined ? `${usable.toFixed(usable < 10 ? 1 : 0)} kWh` : soc !== undefined ? `${Math.round(soc)}%` : '–';
      n.stored.title = 'Usable energy above the reserve';
      let line = 'Idle';
      if (charging && batt !== undefined) {
        const toFull = cap && soc !== undefined ? (cap * (100 - soc) / 100) / Math.abs(batt) : undefined;
        line = `Charging ${this.fmtKw(batt)}` + (toFull !== undefined && toFull <= 8 && soc! < 99 ? ` · full about ${this.clock(toFull)}` : '');
      } else if (discharging && batt !== undefined) {
        const left = usable !== undefined ? usable / batt : undefined;
        line = `Powering the house ${this.fmtKw(batt)}` + (left !== undefined && left < 48 ? ` · lasts ~${left < 1 ? `${Math.max(1, Math.round(left * 60))} min` : `${Math.round(left)} h`}` : '');
      } else if (soc !== undefined && soc <= reserve + 0.5) {
        line = 'At reserve';
      } else if (soc !== undefined && soc >= 99.5) {
        line = 'Full';
      }
      n.flow.textContent = line;
    }

    // Tiles
    const set = (key: string, value: string, cls: string[], label?: string) => {
      const t = this.tiles[key];
      if (!t) return;
      t.value.textContent = value;
      if (label) t.label.textContent = label;
      for (const k of ['on', 'import', 'export', 'charge', 'discharge']) t.root.classList.toggle(k, cls.includes(k));
    };
    set('solar', this.fmtKw(solar), solar !== undefined && solar > IDLE ? ['on'] : []);
    set('home', this.fmtKw(home), []);
    if (grid !== undefined) set('grid', this.fmtKw(grid), grid > IDLE ? ['import'] : grid < -IDLE ? ['export'] : [], grid > IDLE ? 'Importing' : grid < -IDLE ? 'Exporting' : 'Grid');
    else set('grid', '–', []);
    if (batt !== undefined) set('batt', this.fmtKw(batt), batt < -IDLE ? ['charge'] : batt > IDLE ? ['discharge'] : [], batt < -IDLE ? 'Charging' : batt > IDLE ? 'Discharging' : 'Battery');
    else set('batt', '–', []);

    // Headline: where the house is getting its power right now.
    let headline = '';
    if (grid !== undefined && grid > 0.3) headline = 'Drawing from the grid';
    else if (batt !== undefined && batt > 0.3) headline = 'Running on the battery';
    else if (solar !== undefined && solar > 0.3) headline = grid !== undefined && grid < -0.3 ? 'Solar covering the house, exporting the rest' : 'Solar covering the house';
    else if (grid !== undefined) headline = 'Ticking over';
    n.status.textContent = headline;

    // Price band
    const band = this.state(c.status)?.state;
    const price = this.num(c.price);
    const b = band ? BANDS[band] : undefined;
    n.band.hidden = !b && price === undefined;
    n.band.textContent = [b?.label, price !== undefined ? `${(price * 100).toFixed(price * 100 < 10 ? 1 : 0)}c/kWh` : ''].filter(Boolean).join(' · ');
    for (const t of ['free', 'cheap', 'standard', 'peak']) n.band.classList.toggle(t, b?.tone === t);

    // Facts
    const cost = this.num(c.cost_today);
    n.cost.hidden = cost === undefined;
    n.cost.textContent = cost !== undefined ? `Grid today $${cost.toFixed(2)}` : '';
    const fc = this.num(c.forecast);
    n.forecast.hidden = fc === undefined;
    n.forecast.textContent = fc !== undefined ? `Solar tomorrow ${Math.round(fc)} kWh` : '';
  }
}
