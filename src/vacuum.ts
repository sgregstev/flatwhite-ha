import { el, icon, connected, emitError, readable, syncRange, moreInfo, type Hass, type Entity } from './types';
import css from './vacuum.css' with { type: 'text' };
import glass from './glass.css' with { type: 'text' };
import { photo as photoUrl, bindPhoto } from './photos';

/**
 * Robot vacuum card (Dreame / Mova via the dreame_vacuum integration):
 * live map, status and battery, room picking for targeted cleans,
 * start / pause / dock and the cleaning mode.
 * Companion entities are derived from the vacuum's object id.
 */
export interface VacuumConfig {
  type?: string;
  entity: string;
  name?: string;
  /** Friendly names for the robot's saved maps, e.g. { "Map 1": "Main level", "Map 2": "Upstairs" }. */
  floors?: Record<string, string>;
  /**
   * One-tap routines. Each runs a script, or cleans the whole floor in a cleaning mode
   * (e.g. mode: mopping_after_sweeping). `floor` is the map it belongs to; it only shows there.
   */
  routines?: VacuumRoutine[];
}

export interface VacuumRoutine { name: string; detail?: string; icon?: string; script?: string; mode?: string; floor?: string }

/** Something about the robot or its dock that needs a person: water, tanks, consumables, errors. */
export interface CareItem { key: string; text: string; tone: 'red' | 'amber'; glyph: string; entity: string }

/** What needs doing for a Dreame robot, worst first. Reads the integration's sensors by object id. */
export function vacuumCare(states: Record<string, Entity>, object: string, name = 'the vacuum'): CareItem[] {
  const id = (suf: string) => `sensor.${object}_${suf}`;
  const s = (suf: string) => {
    const v = states[id(suf)]?.state;
    return v && v !== 'unknown' && v !== 'unavailable' ? v : '';
  };
  const out: CareItem[] = [];
  const err = s('error');
  if (err && !/^no.?error$/i.test(err)) out.push({ key: 'error', text: `${name}: ${readable(err)}`, tone: 'red', glyph: 'mdi:alert-circle-outline', entity: id('error') });
  const clean = s('clean_water_tank_status');
  const warn = s('low_water_warning');
  if (/no_water|empty|lack/.test(clean)) out.push({ key: 'water', text: `Fill ${name}'s clean water`, tone: 'red', glyph: 'mdi:water-alert-outline', entity: id('clean_water_tank_status') });
  else if (/low/.test(clean)) out.push({ key: 'water', text: `Top up ${name}'s clean water`, tone: 'amber', glyph: 'mdi:water-alert-outline', entity: id('clean_water_tank_status') });
  else if (warn && !/no.?warning/.test(warn)) out.push({ key: 'water', text: `${name}: ${readable(warn)}`, tone: 'amber', glyph: 'mdi:water-alert-outline', entity: id('low_water_warning') });
  const dirty = s('dirty_water_tank_status');
  if (/full/.test(dirty)) out.push({ key: 'dirty', text: `Empty ${name}'s dirty water`, tone: 'red', glyph: 'mdi:water-remove-outline', entity: id('dirty_water_tank_status') });
  else if (/not.?installed/.test(dirty)) out.push({ key: 'dirty', text: `${name}'s dirty water tank is out`, tone: 'red', glyph: 'mdi:water-remove-outline', entity: id('dirty_water_tank_status') });
  const bag = s('dust_bag_status');
  if (/full/.test(bag)) out.push({ key: 'bag', text: `Change ${name}'s dust bag`, tone: 'amber', glyph: 'mdi:delete-outline', entity: id('dust_bag_status') });
  else if (/not.?installed|check/.test(bag)) out.push({ key: 'bag', text: `Check ${name}'s dust bag`, tone: 'amber', glyph: 'mdi:delete-outline', entity: id('dust_bag_status') });
  const det = s('detergent_status');
  if (/low|empty|no_/.test(det)) out.push({ key: 'detergent', text: `${name} is low on detergent`, tone: 'amber', glyph: 'mdi:bottle-tonic-outline', entity: id('detergent_status') });
  const parts: [string, string, string][] = [
    ['sensor_dirty_left', 'Wipe the sensors', 'mdi:eye-outline'],
    ['filter_left', 'Replace the filter', 'mdi:air-filter'],
    ['main_brush_left', 'Replace the main brush', 'mdi:brush'],
    ['side_brush_left', 'Replace the side brush', 'mdi:brush-variant'],
    ['mop_pad_left', 'Replace the mop pads', 'mdi:water-outline'],
    ['silver_ion_left', 'Replace the silver-ion module', 'mdi:shimmer'],
  ];
  for (const [suf, text, glyph] of parts) {
    const v = Number.parseFloat(s(suf));
    if (Number.isFinite(v) && v <= 10) out.push({ key: suf, text: `${name}: ${text.charAt(0).toLowerCase()}${text.slice(1)} (${Math.round(v)}%)`, tone: v <= 0 ? 'red' : 'amber', glyph, entity: id(suf) });
  }
  return out;
}

interface Room { id: number; name: string; icon?: string }

const SETTINGS: { key: string; label: string; glyph: string; names: Record<string, string> }[] = [
  { key: 'suction_level', label: 'Suction', glyph: 'mdi:fan', names: { quiet: 'Quiet', standard: 'Standard', strong: 'Strong', turbo: 'Turbo' } },
  { key: 'mop_pad_humidity', label: 'Water', glyph: 'mdi:water-outline', names: { slightly_dry: 'Slightly dry', moist: 'Moist', wet: 'Wet' } },
  { key: 'cleaning_route', label: 'Route', glyph: 'mdi:vector-polyline', names: { quick: 'Quick', standard: 'Standard', intensive: 'Intensive', deep: 'Deep' } },
  { key: 'mop_wash_level', label: 'Mop wash', glyph: 'mdi:water-sync', names: { deep: 'Deep', daily: 'Daily', water_saving: 'Water saving' } },
];
const MODES: { value: string; label: string; glyph: string }[] = [
  { value: 'sweeping', label: 'Vacuum', glyph: 'mdi:broom' },
  { value: 'mopping', label: 'Mop', glyph: 'mdi:water' },
  { value: 'sweeping_and_mopping', label: 'Both', glyph: 'mdi:broom' },
  { value: 'mopping_after_sweeping', label: 'Then mop', glyph: 'mdi:water-plus' },
];

const STATUS: Record<string, string> = {
  docked: 'Docked', cleaning: 'Cleaning', paused: 'Paused', returning: 'Heading home',
  idle: 'Idle', error: 'Needs attention', unavailable: 'Unavailable',
};

/** The integration exposes rooms as a Python-repr string; turn it into data without eval. */
export function parseRooms(value: unknown): Room[] {
  const byMap = parseRoomsByMap(value);
  return Object.values(byMap)[0] ?? [];
}

/** Rooms for every saved map (floor), keyed by the map's name. A plain list comes back under ''. */
export function parseRoomsByMap(value: unknown): Record<string, Room[]> {
  let data: any = value;
  if (typeof value === 'string') {
    try {
      data = JSON.parse(value.replace(/'/g, '"').replace(/\bTrue\b/g, 'true').replace(/\bFalse\b/g, 'false').replace(/\bNone\b/g, 'null'));
    } catch { return {}; }
  }
  if (!data || typeof data !== 'object') return {};
  const clean = (list: unknown): Room[] => (Array.isArray(list) ? list as any[] : [])
    .filter((r) => r && typeof r.id === 'number' && typeof r.name === 'string')
    .map((r) => ({ id: r.id, name: r.name, icon: r.icon }));
  if (Array.isArray(data)) return { '': clean(data) };
  const out: Record<string, Room[]> = {};
  for (const [k, list] of Object.entries(data)) out[k] = clean(list);
  return out;
}

export class FlatwhiteVacuumCard extends HTMLElement {
  private root = this.attachShadow({ mode: 'open' });
  private config: VacuumConfig = { entity: '' };
  private data?: Hass;
  private nodes: Record<string, HTMLElement> = {};
  private roomChips = new Map<number, HTMLButtonElement>();
  /** The same rooms as big named buttons under the map: easier to hit on a phone than the pins. */
  private roomButtons = new Map<number, HTMLButtonElement>();
  private passes = 1;
  /** Map zoom: auto follows the robot's room while it cleans; in/out are the magnifier's choice. */
  private zoomPref: 'auto' | 'in' | 'out' = 'auto';
  private zoomRoom?: MapRoom;
  private wasRunning = false;
  private modeButtons = new Map<string, HTMLButtonElement>();
  private selected = new Set<number>();
  private busy = false;
  /** When a start command was accepted, to say so if Dusty never actually sets off. */
  private startWatch = 0;
  private mapSrc = '';
  /** The floor being looked at; '' follows the floor the robot is on. */
  private viewMap = '';
  private armedSwitch = 0;
  private waterDragging = false;
  private floorSig = '';
  private routineSig = '';
  private careSig = '';
  private armedRoutine = '';
  private armedAt = 0;

  static get observedAttributes() { return ['appearance']; }
  attributeChangedCallback() { this.applyAppearance(); }

  setConfig(config: VacuumConfig) {
    if (!config.entity?.startsWith('vacuum.')) throw new Error('Select a vacuum entity.');
    this.config = { ...config };
    this.build();
    this.update();
  }
  set hass(value: Hass) { this.data = value; this.update(); }
  get hass() { return this.data as Hass; }
  connectedCallback() { this.build(); this.update(); }
  getCardSize() { return 6; }
  getGridOptions() { return { columns: 12, rows: 5, min_columns: 6, min_rows: 4 }; }
  static getStubConfig(hass: Hass) {
    return { entity: Object.keys(hass.states).find((id) => id.startsWith('vacuum.')) || 'vacuum.robot' };
  }

  private get object() { return this.config.entity.split('.')[1] ?? ''; }
  private e(domain: string, suffix = ''): Entity | undefined {
    return this.data?.states[suffix ? `${domain}.${this.object}_${suffix}` : this.config.entity];
  }

  private currentMap() { return this.e('select', 'selected_map')?.state ?? ''; }
  private maps(): string[] {
    const o = this.e('select', 'selected_map')?.attributes.options;
    return Array.isArray(o) ? o.filter((x: string) => x && x !== 'unavailable') : [];
  }
  private viewed() { const cur = this.currentMap(); return this.viewMap && this.viewMap !== cur ? this.viewMap : cur; }
  private offFloor() { const cur = this.currentMap(); return !!this.viewMap && !!cur && this.viewMap !== cur; }
  private floorLabel(m: string) { return this.config.floors?.[m] ?? m; }
  /** The live map for the floor the robot is on; a saved map's own camera for any other floor. */
  private camFor(mapName: string): Entity | undefined {
    const live = this.data?.states[`camera.${this.object}_map`];
    if (!mapName || mapName === this.currentMap()) return live;
    const prefix = `camera.${this.object}_map_`;
    return Object.values(this.data?.states ?? {}).find((s) => s.entity_id.startsWith(prefix) && !s.entity_id.endsWith('_data')
      && (s.attributes.map_name === mapName || s.attributes.friendly_name === mapName)) ?? live;
  }

  private applyAppearance() {
    const card = this.nodes.card;
    if (!card) return;
    const dark = this.getAttribute('appearance') === 'dark';
    card.classList.toggle('dark', dark);
    card.classList.toggle('light', !dark);
  }

  private build() {
    if (this.nodes.card || !this.config.entity) return;
    const style = el('style');
    style.textContent = css + glass;
    const card = el('article', 'vacuum light');
    this.nodes.card = card;

    const head = el('header');
    const titles = el('div', 'titles');
    this.nodes.name = el('h2');
    this.nodes.status = el('p', 'status');
    titles.append(this.nodes.name, this.nodes.status);
    this.nodes.battery = el('span', 'chip');
    const product = el('img', 'product');
    product.alt = '';
    bindPhoto(product, photoUrl('vacuum.webp'));
    head.append(titles, this.nodes.battery, product);

    // What needs a person: water, tanks, consumables.
    this.nodes.care = el('div', 'care');
    this.nodes.care.setAttribute('aria-label', 'Needs attention');
    // Routines: the cleans the household actually runs, one tap (two to confirm).
    this.nodes.routines = el('div', 'routines');
    this.nodes.routines.setAttribute('role', 'group');
    this.nodes.routines.setAttribute('aria-label', 'Routines');

    // Floors: one tab per saved map, shown when the robot has more than one.
    this.nodes.floors = el('div', 'floors');
    this.nodes.floors.setAttribute('role', 'tablist');
    this.nodes.floors.setAttribute('aria-label', 'Floors');

    const map = el('div', 'map');
    const img = el('img');
    img.alt = 'Cleaning map';
    img.decoding = 'async';
    this.nodes.map = img;
    this.nodes.mapEmpty = el('div', 'map-empty');
    this.nodes.mapEmpty.append(icon('mdi:map-outline'), el('span', '', 'Map not available yet'));
    this.nodes.progress = el('div', 'progress');
    // Tap targets sit over the map, one per room, positioned from the integration's calibration.
    this.nodes.rooms = el('div', 'pins');
    this.nodes.rooms.setAttribute('role', 'group');
    this.nodes.rooms.setAttribute('aria-label', 'Rooms to clean');
    // Magnifier: zoom to the room the robot is in, or back out to the whole floor.
    this.nodes.zoom = el('button', 'zoom');
    (this.nodes.zoom as HTMLButtonElement).type = 'button';
    this.nodes.zoom.hidden = true;
    this.nodes.zoom.addEventListener('click', (e) => {
      e.stopPropagation();
      this.zoomPref = this.zoomRoom ? 'out' : 'in';
      this.update();
    });
    map.append(img, this.nodes.rooms, this.nodes.mapEmpty, this.nodes.progress, this.nodes.zoom);
    this.nodes.mapBox = map;
    img.addEventListener('load', () => this.layoutMap());
    map.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('.pin')) return; this.pickAt(e); });
    this.resize = new ResizeObserver(() => this.layoutMap());
    this.resize.observe(map);

    const roomsHead = el('div', 'rooms-head');
    this.nodes.roomsHint = el('span', 'hint');
    this.nodes.clear = el('button', 'clear', 'Clear');
    (this.nodes.clear as HTMLButtonElement).type = 'button';
    this.nodes.clear.addEventListener('click', () => { this.selected.clear(); this.update(); });
    // Passes for a room clean: tap to cycle 1, 2, 3.
    this.nodes.passes = el('button', 'passes');
    (this.nodes.passes as HTMLButtonElement).type = 'button';
    this.nodes.passes.addEventListener('click', () => { this.passes = this.passes >= 3 ? 1 : this.passes + 1; this.update(); });
    const headRight = el('div', 'rooms-actions');
    headRight.append(this.nodes.passes, this.nodes.clear);
    roomsHead.append(this.nodes.roomsHint, headRight);
    this.nodes.roomList = el('div', 'room-list');
    this.nodes.roomList.setAttribute('role', 'group');
    this.nodes.roomList.setAttribute('aria-label', 'Rooms to clean');

    const modes = el('div', 'modes');
    modes.setAttribute('role', 'radiogroup');
    modes.setAttribute('aria-label', 'Cleaning mode');
    for (const m of MODES) {
      const b = el('button', 'mode');
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.append(icon(m.glyph), el('span', '', m.label));
      b.addEventListener('click', () => void this.setMode(m.value));
      modes.append(b);
      this.modeButtons.set(m.value, b);
    }
    this.nodes.modes = modes;

    // Intensity: suction, mop wetness and route. Each shows its level as bars; a tap steps it up and wraps.
    const settings = el('div', 'settings');
    for (const st of SETTINGS) {
      const b = el('button', 'setting');
      b.type = 'button';
      const top = el('span', 'setting-top');
      top.append(icon(st.glyph), el('span', 'setting-label', st.label));
      const bars = el('span', 'bars');
      bars.setAttribute('aria-hidden', 'true');
      b.append(top, el('span', 'setting-value'), bars);
      b.addEventListener('click', () => void this.stepSetting(st.key));
      settings.append(b);
      this.settingButtons.set(st.key, b);
    }
    this.nodes.settings = settings;

    // Water: the mop's wetness level. The robot only accepts it while the mode includes mopping.
    const water = el('div', 'water');
    const wtop = el('div', 'water-top');
    this.nodes.waterValue = el('span', 'water-value');
    wtop.append(icon('mdi:water-outline'), el('span', '', 'Mop water'), this.nodes.waterValue);
    const range = el('input');
    range.type = 'range'; range.min = '1'; range.max = '32'; range.step = '1';
    range.setAttribute('aria-label', 'Mop water level');
    range.addEventListener('input', () => { this.waterDragging = true; syncRange(range); this.nodes.waterValue.textContent = `${range.value} of ${range.max}`; });
    range.addEventListener('change', () => {
      this.waterDragging = false;
      void this.call('number', 'set_value', { entity_id: `number.${this.object}_wetness_level`, value: Number(range.value) });
    });
    this.nodes.waterRange = range;
    this.nodes.waterHint = el('span', 'water-hint', 'Mop water: choose Mop, Both or Then mop to set it');
    water.append(wtop, range, this.nodes.waterHint);
    this.nodes.water = water;

    const actions = el('div', 'actions');
    this.nodes.primary = el('button', 'primary');
    (this.nodes.primary as HTMLButtonElement).type = 'button';
    this.nodes.primary.addEventListener('click', () => void this.primary());
    this.nodes.dock = el('button', 'secondary');
    (this.nodes.dock as HTMLButtonElement).type = 'button';
    this.nodes.dock.append(icon('mdi:home-import-outline'), el('span', '', 'Dock'));
    this.nodes.dock.addEventListener('click', () => void this.call('vacuum', 'return_to_base', { entity_id: this.config.entity }));
    actions.append(this.nodes.primary, this.nodes.dock);

    this.nodes.error = el('p', 'error');
    this.nodes.error.setAttribute('role', 'alert');
    this.nodes.error.hidden = true;

    card.append(head, this.nodes.care, this.nodes.floors, this.nodes.routines, map, roomsHead, this.nodes.roomList, modes, settings, water, actions, this.nodes.error);
    this.root.replaceChildren(style, card);
    this.applyAppearance();
  }

  private async call(domain: string, service: string, data: Record<string, unknown>) {
    if (this.busy || !this.data) return;
    this.busy = true;
    this.setError('');
    this.update();
    try {
      await this.data.callService(domain, service, data);
      if (domain === 'dreame_vacuum') this.selected.clear();
      // Dreame's cloud can accept a command and then fail to reach the robot without raising an error.
      if (service === 'vacuum_clean_segment' || (domain === 'vacuum' && service === 'start') || domain === 'script') {
        this.startWatch = Date.now();
        setTimeout(() => this.update(), 46000);
      }
    } catch (err) {
      const message = `The vacuum didn't respond: ${(err as Error)?.message || 'try again'}`;
      this.setError(message);
      emitError(this, message);
    } finally {
      this.busy = false;
      this.update();
    }
  }

  private primary() {
    const state = this.e('vacuum')?.state;
    if (this.offFloor() && state !== 'cleaning' && state !== 'paused') {
      // Telling the robot it's on another floor is a two-tap: it only makes sense once it has been carried there.
      if (Date.now() - this.armedSwitch > 4000) {
        this.armedSwitch = Date.now();
        this.update();
        setTimeout(() => this.update(), 4100);
        return;
      }
      this.armedSwitch = 0;
      const target = this.viewMap;
      return this.call('select', 'select_option', { entity_id: `select.${this.object}_selected_map`, option: target }).then(() => { this.viewMap = ''; this.mapSrc = ''; this.update(); });
    }
    if (state === 'cleaning') return this.call('vacuum', 'pause', { entity_id: this.config.entity });
    if (state === 'paused') return this.call('vacuum', 'start', { entity_id: this.config.entity });
    if (this.selected.size) {
      return this.call('dreame_vacuum', 'vacuum_clean_segment', { entity_id: this.config.entity, segments: [...this.selected], repeats: this.passes });
    }
    return this.call('vacuum', 'start', { entity_id: this.config.entity });
  }

  private settingButtons = new Map<string, HTMLButtonElement>();

  private stepSetting(key: string) {
    const ent = this.e('select', key);
    const opts: string[] = (ent?.attributes.options ?? []).filter((o: string) => o !== 'unavailable');
    if (!ent || !opts.length) return;
    const next = opts[(opts.indexOf(ent.state) + 1) % opts.length];
    return this.call('select', 'select_option', { entity_id: `select.${this.object}_${key}`, option: next });
  }

  private setMode(value: string) {
    return this.call('select', 'select_option', { entity_id: `select.${this.object}_cleaning_mode`, option: value });
  }

  private setError(message: string) {
    if (!this.nodes.error) return;
    this.nodes.error.textContent = message;
    this.nodes.error.hidden = !message;
  }

  private resize?: ResizeObserver;
  private mapRooms: MapRoom[] = [];
  private calib?: Calibration;

  /** Rooms from the map camera (bounds and centre in vacuum coordinates), joined with names from the vacuum. */
  private readMapRooms(rooms: Room[]) {
    const cam = this.camFor(this.viewed());
    const raw = cam?.attributes.rooms as Record<string, { room_id: number; name?: string; icon?: string; x: number; y: number; x0: number; y0: number; x1: number; y1: number }> | undefined;
    this.calib = calibration(cam?.attributes.calibration_points);
    const names = new Map(rooms.map((r) => [r.id, r]));
    this.mapRooms = raw ? Object.values(raw).filter((r) => Number.isFinite(r.x)).map((r) => ({
      id: r.room_id, name: names.get(r.room_id)?.name ?? r.name ?? `Room ${r.room_id}`, icon: names.get(r.room_id)?.icon ?? r.icon ?? 'mdi:floor-plan',
      x: r.x, y: r.y, x0: Math.min(r.x0, r.x1), x1: Math.max(r.x0, r.x1), y0: Math.min(r.y0, r.y1), y1: Math.max(r.y0, r.y1),
    })) : [];
  }

  /** Zoom the map image to the flat's footprint and place the room targets on it. */
  private layoutMap() {
    const box = this.nodes.mapBox;
    const img = this.nodes.map as HTMLImageElement;
    if (!box || !img.naturalWidth) return;
    const cw = box.clientWidth, ch = box.clientHeight;
    let bx = 0, by = 0, bw = img.naturalWidth, bh = img.naturalHeight;
    const fit = (rooms: MapRoom[], pad: number) => {
      const pts = rooms.flatMap((r) => [this.calib!.toImage(r.x0, r.y0), this.calib!.toImage(r.x1, r.y1)]);
      const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
      const x0 = Math.max(0, Math.min(...xs) - pad), y0 = Math.max(0, Math.min(...ys) - pad);
      return { x: x0, y: y0, w: Math.min(img.naturalWidth, Math.max(...xs) + pad) - x0, h: Math.min(img.naturalHeight, Math.max(...ys) + pad) - y0 };
    };
    let kMax = Infinity;
    if (this.calib && this.mapRooms.length) {
      const all = fit(this.mapRooms, 18);
      ({ x: bx, y: by, w: bw, h: bh } = all);
      if (this.zoomRoom) {
        // Close in on the robot's room, with some of the neighbouring floor for context; no more than 4x the whole-floor view.
        const r = this.zoomRoom;
        const a = this.calib.toImage(r.x0, r.y0), b = this.calib.toImage(r.x1, r.y1);
        const pad = Math.max(14, 0.18 * Math.max(Math.abs(b.x - a.x), Math.abs(b.y - a.y)));
        ({ x: bx, y: by, w: bw, h: bh } = fit([r], pad));
        kMax = 4 * Math.min(cw / all.w, ch / all.h);
      }
    }
    const k = Math.min(cw / bw, ch / bh, kMax);
    const ox = (cw - bw * k) / 2 - bx * k, oy = (ch - bh * k) / 2 - by * k;
    Object.assign(img.style, { width: `${img.naturalWidth * k}px`, height: `${img.naturalHeight * k}px`, left: `${ox}px`, top: `${oy}px` });
    this.mapScale = { k, ox, oy };
    for (const r of this.mapRooms) {
      const pin = this.roomChips.get(r.id);
      if (!pin || !this.calib) continue;
      const p = this.calib.toImage(r.x, r.y);
      pin.style.left = `${ox + p.x * k}px`;
      pin.style.top = `${oy + p.y * k}px`;
    }
  }
  private mapScale?: { k: number; ox: number; oy: number };

  /** A tap on the map picks the smallest room whose bounds contain it. */
  private pickAt(e: MouseEvent) {
    if (!this.calib || !this.mapScale || this.nodes.card.classList.contains('locked')) return;
    const rect = this.nodes.mapBox.getBoundingClientRect();
    const ix = (e.clientX - rect.left - this.mapScale.ox) / this.mapScale.k;
    const iy = (e.clientY - rect.top - this.mapScale.oy) / this.mapScale.k;
    const v = this.calib.toVacuum(ix, iy);
    const hit = this.mapRooms.filter((r) => v.x >= r.x0 && v.x <= r.x1 && v.y >= r.y0 && v.y <= r.y1)
      .sort((a, b) => (a.x1 - a.x0) * (a.y1 - a.y0) - (b.x1 - b.x0) * (b.y1 - b.y0))[0];
    if (!hit) return;
    this.toggleRoom(hit.id);
  }

  private toggleRoom(id: number) {
    if (this.selected.has(id)) this.selected.delete(id); else this.selected.add(id);
    this.update();
  }

  private renderRooms(rooms: Room[], current: string, locked: boolean) {
    this.readMapRooms(rooms);
    const list = this.mapRooms.length && this.calib ? this.mapRooms : [];
    const ids = new Set(list.map((r) => r.id));
    for (const [id, pin] of this.roomChips) if (!ids.has(id)) { pin.remove(); this.roomChips.delete(id); }
    for (const id of [...this.selected]) if (!rooms.some((r) => r.id === id)) this.selected.delete(id);
    for (const room of list) {
      let pin = this.roomChips.get(room.id);
      if (!pin) {
        pin = el('button', 'pin');
        pin.type = 'button';
        const dot = el('span', 'pin-dot');
        // Inline SVG rather than ha-icon: the icon element's inline box sat off-centre in the 16px dot.
        dot.innerHTML = '<svg viewBox="3 3 18 18" aria-hidden="true"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" fill="currentColor"/></svg>';
        pin.append(dot, el('span', 'pin-label', room.name));
        pin.addEventListener('click', () => this.toggleRoom(room.id));
        this.nodes.rooms.append(pin);
        this.roomChips.set(room.id, pin);
      }
      const on = this.selected.has(room.id);
      pin.classList.toggle('selected', on);
      pin.classList.toggle('here', !!current && current === room.name);
      pin.setAttribute('aria-pressed', String(on));
      pin.setAttribute('aria-label', `${room.name}${on ? ', selected' : ''}`);
      pin.disabled = locked;
    }
    // Zoom: the robot's room, when it's on this floor and the map knows where that room is.
    const here = !this.offFloor() && current ? this.mapRooms.find((r) => r.name === current) : undefined;
    const want = here && (this.zoomPref === 'in' || (this.zoomPref === 'auto' && this.wasRunning)) ? here : undefined;
    if (want?.id !== this.zoomRoom?.id) { this.zoomRoom = want; this.nodes.mapBox.classList.toggle('zoomed', !!want); }
    const zb = this.nodes.zoom as HTMLButtonElement;
    zb.hidden = !here;
    zb.replaceChildren(icon(this.zoomRoom ? 'mdi:magnify-minus-outline' : 'mdi:magnify-plus-outline'));
    zb.setAttribute('aria-label', this.zoomRoom ? 'Show the whole floor' : `Zoom in on ${here?.name ?? 'the room'}`);
    zb.title = zb.getAttribute('aria-label') || '';

    // Named buttons: every visible room on this floor, whether or not the map has pins for it.
    const cam = this.camFor(this.viewed());
    const hidden = new Set<number>();
    const camRooms = cam?.attributes.rooms;
    if (camRooms && typeof camRooms === 'object') for (const r of Object.values(camRooms) as any[]) if (r?.visibility === 'Hidden') hidden.add(Number(r.room_id));
    const named = rooms.filter((r) => !hidden.has(r.id));
    const keep = new Set(named.map((r) => r.id));
    for (const [id, b] of this.roomButtons) if (!keep.has(id)) { b.remove(); this.roomButtons.delete(id); }
    for (const room of named) {
      let b = this.roomButtons.get(room.id);
      if (!b) {
        b = el('button', 'room') as HTMLButtonElement;
        b.type = 'button';
        b.textContent = room.name;
        b.addEventListener('click', () => this.toggleRoom(room.id));
        this.nodes.roomList.append(b);
        this.roomButtons.set(room.id, b);
      }
      const on = this.selected.has(room.id);
      b.classList.toggle('selected', on);
      b.classList.toggle('here', !!current && current === room.name);
      b.setAttribute('aria-pressed', String(on));
      b.disabled = locked;
    }
    this.nodes.roomList.hidden = !named.length;
    (this.nodes.passes as HTMLButtonElement).hidden = !this.selected.size;
    this.nodes.passes.textContent = this.passes === 1 ? '1 pass' : `${this.passes} passes`;
    this.nodes.passes.setAttribute('aria-label', `${this.passes} ${this.passes === 1 ? 'pass' : 'passes'}, tap to change`);
    this.nodes.card.classList.toggle('locked', locked);
    this.layoutMap();
  }

  private renderCare() {
    const host = this.nodes.care;
    const items = this.data ? vacuumCare(this.data.states, this.object, this.config.name || 'the vacuum') : [];
    host.hidden = !items.length;
    const sig = JSON.stringify(items.map((i) => [i.key, i.text, i.tone]));
    if (sig === this.careSig) return;
    this.careSig = sig;
    const name = this.config.name || 'the vacuum';
    host.replaceChildren(...items.map((i) => {
      const b = el('button', `care-chip tone-${i.tone}`);
      b.type = 'button';
      // Inside the card the robot's name is implied; keep the chip short.
      const short = i.text.replace(`${name}'s `, '').replace(`${name}: `, '').replace(`${name} is `, '');
      b.append(icon(i.glyph), el('span', '', short.charAt(0).toUpperCase() + short.slice(1)));
      b.addEventListener('click', () => moreInfo(this, i.entity));
      return b;
    }));
  }

  /** Routines for the floor being looked at. A first tap arms, a second within 4 s starts. */
  private renderRoutines(running: boolean) {
    const host = this.nodes.routines;
    const view = this.viewed();
    const list = (this.config.routines || []).filter((r) => !r.floor || !view || r.floor === view);
    host.hidden = !list.length;
    if (!list.length) return;
    const off = this.offFloor();
    const armed = Date.now() - this.armedAt <= 4000 ? this.armedRoutine : '';
    const live = (r: VacuumRoutine) => !!r.script && this.data?.states[r.script]?.state === 'on';
    const sig = JSON.stringify([view, off, armed, running, this.busy, connected(this.data), list.map((r) => [r.name, live(r)])]);
    if (sig === this.routineSig) return;
    this.routineSig = sig;
    host.replaceChildren(...list.map((r) => {
      const key = r.script || `${r.floor}:${r.mode}:${r.name}`;
      const isLive = live(r);
      const isArmed = armed === key;
      const b = el('button', 'routine');
      b.type = 'button';
      b.classList.toggle('armed', isArmed);
      b.classList.toggle('live', isLive);
      const ico = el('span', 'routine-icon');
      ico.append(icon(isLive ? 'mdi:progress-clock' : r.icon || (r.mode?.includes('mop') ? 'mdi:water-plus' : 'mdi:broom')));
      const text = el('span', 'routine-text');
      text.append(el('span', 'routine-name', r.name), el('span', 'routine-detail', isArmed ? 'Tap again to start' : isLive ? 'Running' : off ? `Dusty is on ${this.floorLabel(this.currentMap())}` : r.detail || ''));
      b.append(ico, text);
      b.disabled = isLive || off || this.busy || !connected(this.data) || (running && !isLive);
      b.setAttribute('aria-label', isArmed ? `Confirm: start ${r.name}` : `Start ${r.name}`);
      b.addEventListener('click', () => void this.runRoutine(r, key));
      return b;
    }));
  }

  private async runRoutine(r: VacuumRoutine, key: string) {
    if (this.armedRoutine !== key || Date.now() - this.armedAt > 4000) {
      this.armedRoutine = key;
      this.armedAt = Date.now();
      this.routineSig = '';
      this.update();
      setTimeout(() => { this.routineSig = ''; this.update(); }, 4100);
      return;
    }
    this.armedRoutine = '';
    this.armedAt = 0;
    if (r.script) { await this.call('script', 'turn_on', { entity_id: r.script }); return; }
    if (r.mode) {
      await this.call('select', 'select_option', { entity_id: `select.${this.object}_cleaning_mode`, option: r.mode });
      await new Promise((res) => setTimeout(res, 1500));
    }
    await this.call('vacuum', 'start', { entity_id: this.config.entity });
  }

  private renderFloors() {
    const host = this.nodes.floors;
    const maps = this.maps();
    host.hidden = maps.length < 2;
    if (maps.length < 2) return;
    const cur = this.currentMap();
    const view = this.viewed();
    const sig = maps.join('|') + '#' + cur + '#' + view + '#' + JSON.stringify(this.config.floors || {});
    if (sig === this.floorSig) return;
    this.floorSig = sig;
    host.replaceChildren(...maps.map((m) => {
      const b = el('button', 'floor');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(m === view));
      b.classList.toggle('selected', m === view);
      if (m === cur) { const dot = el('span', 'here-dot'); dot.title = 'Dusty is here'; b.append(dot); }
      b.append(el('span', '', this.floorLabel(m)));
      b.addEventListener('click', () => { this.viewMap = m === this.currentMap() ? '' : m; this.armedSwitch = 0; this.selected.clear(); this.update(); });
      return b;
    }));
  }

  private update() {
    if (!this.nodes.card || !this.data) return;
    const n = this.nodes;
    const vac = this.e('vacuum');
    const state = vac?.state ?? 'unavailable';
    if (this.startWatch) {
      if (['cleaning', 'returning', 'paused'].includes(state)) this.startWatch = 0;
      else if (Date.now() - this.startWatch > 45000) {
        this.startWatch = 0;
        this.setError("Dusty didn't start. The command didn't reach it, which usually means it dropped off Wi-Fi for a moment. Try again.");
      }
    }
    const battery = Number.parseFloat(this.e('sensor', 'battery_level')?.state ?? vac?.attributes.battery_level ?? '');
    const charging = this.e('binary_sensor', 'charging_state')?.state === 'on';
    const current = this.e('sensor', 'current_room')?.state ?? '';
    const running = state === 'cleaning' || state === 'returning';
    const paused = state === 'paused';
    // A new clean starts zoomed to follow the robot; when it finishes, the map goes back to the whole floor.
    const active = state === 'cleaning' || paused;
    if (active !== this.wasRunning) { this.wasRunning = active; this.zoomPref = 'auto'; }

    n.name.textContent = this.config.name || 'Robot vacuum';
    const where = state === 'cleaning' && current && current !== 'unknown' ? ` · ${current}` : '';
    n.status.textContent = (STATUS[state] ?? readable(state)) + where;
    n.battery.textContent = Number.isFinite(battery) ? `${Math.round(battery)}%${charging ? ' ⚡' : ''}` : '';
    n.battery.hidden = !Number.isFinite(battery);

    // Map: the camera's signed URL changes with every new frame; only reload when it does.
    this.renderFloors();
    this.renderCare();
    this.renderRoutines(running || paused);
    const cam = this.camFor(this.viewed());
    const pic: string = cam?.attributes.entity_picture ?? '';
    const src = !pic ? '' : pic.startsWith('data:') ? pic : `${pic}${pic.includes('?') ? '&' : '?'}t=${encodeURIComponent(cam!.state)}`;
    if (src !== this.mapSrc) { this.mapSrc = src; (n.map as HTMLImageElement).src = src || ''; }
    n.map.hidden = !src;
    n.mapEmpty.hidden = !!src;

    const area = this.e('sensor', 'cleaned_area')?.state;
    const time = this.e('sensor', 'cleaning_time')?.state;
    const bits = running || paused ? [area && area !== 'unknown' ? `${area} m²` : '', time && time !== 'unknown' ? `${time} min` : ''].filter(Boolean) : [];
    n.progress.textContent = bits.join(' · ');
    n.progress.hidden = !bits.length;

    const byMap = parseRoomsByMap(vac?.attributes.rooms);
    const view = this.viewed();
    const rooms = byMap[view] ?? byMap[''] ?? Object.values(byMap)[0] ?? [];
    const off = this.offFloor();
    if (off) this.selected.clear();
    this.renderRooms(rooms, off ? '' : current, running || this.busy || off);
    const picked = rooms.filter((r) => this.selected.has(r.id)).map((r) => r.name);
    n.roomsHint.textContent = off
      ? `${rooms.map((r) => r.name).join(' · ') || this.floorLabel(view)}. Dusty is on ${this.floorLabel(this.currentMap())}.`
      : picked.length ? picked.join(', ') : this.mapRooms.length ? 'Tap rooms to clean just those' : '';
    n.clear.hidden = !picked.length;

    const mode = this.e('select', 'cleaning_mode')?.state ?? '';
    const options: string[] = this.e('select', 'cleaning_mode')?.attributes.options ?? MODES.map((m) => m.value);
    for (const [value, b] of this.modeButtons) {
      b.hidden = !options.includes(value);
      b.classList.toggle('selected', mode === value);
      b.setAttribute('aria-checked', String(mode === value));
      b.disabled = running || this.busy || !connected(this.data);
    }

    const sweeps = mode !== 'mopping';
    const mops = mode !== 'sweeping';
    for (const st of SETTINGS) {
      const b = this.settingButtons.get(st.key)!;
      const ent = this.e('select', st.key);
      const opts: string[] = (ent?.attributes.options ?? []).filter((o: string) => o !== 'unavailable');
      const i = opts.indexOf(ent?.state ?? '');
      const relevant = st.key === 'suction_level' ? sweeps : st.key === 'mop_pad_humidity' || st.key === 'mop_wash_level' ? mops : true;
      const fineWater = st.key === 'mop_pad_humidity' && !!this.e('number', 'wetness_level');
      b.hidden = !ent || !opts.length || !relevant || fineWater;
      const value = i >= 0 ? (st.names[opts[i]] ?? opts[i].replace(/_/g, ' ')) : '–';
      (b.querySelector('.setting-value') as HTMLElement).textContent = value;
      const bars = b.querySelector('.bars') as HTMLElement;
      if (bars.childElementCount !== opts.length) bars.replaceChildren(...opts.map(() => el('i')));
      [...bars.children].forEach((bar, k) => bar.classList.toggle('on', k <= i));
      const next = opts.length ? opts[(i + 1) % opts.length] : '';
      b.setAttribute('aria-label', `${st.label}: ${value}. Change to ${st.names[next] ?? next.replace(/_/g, ' ')}`);
      b.disabled = this.busy || !connected(this.data) || ent?.state === 'unavailable';
    }
    n.settings.hidden = [...this.settingButtons.values()].every((b) => b.hidden);

    const wet = this.e('number', 'wetness_level');
    n.water.hidden = !wet;
    if (wet) {
      const avail = wet.state !== 'unavailable' && wet.state !== 'unknown';
      const r = n.waterRange as HTMLInputElement;
      r.min = String(wet.attributes.min ?? 1);
      r.max = String(wet.attributes.max ?? 32);
      if (!this.waterDragging) r.value = avail ? wet.state : r.min;
      r.disabled = !avail || this.busy || running || !connected(this.data);
      syncRange(r);
      if (!this.waterDragging) n.waterValue.textContent = avail ? `${Math.round(Number(r.value))} of ${r.max}` : '';
      n.waterHint.hidden = avail;
      n.water.classList.toggle('off', !avail);
      // Not mopping: no slider, just the one line that says where the water setting lives.
      r.hidden = !avail;
      (n.water.querySelector('.water-top') as HTMLElement).hidden = !avail;
    }

    const primary = n.primary as HTMLButtonElement;
    const switching = this.offFloor() && !running && !paused;
    const armed = switching && Date.now() - this.armedSwitch <= 4000;
    const label = state === 'cleaning' ? 'Pause' : paused ? 'Resume' : switching
      ? (armed ? `Tap again: Dusty is on ${this.floorLabel(this.viewMap)}` : `Switch to ${this.floorLabel(this.viewMap)}`)
      : this.selected.size ? `Clean ${this.selected.size} room${this.selected.size > 1 ? 's' : ''}` : 'Clean all';
    const glyph = state === 'cleaning' ? 'mdi:pause' : switching ? 'mdi:swap-vertical' : 'mdi:play';
    primary.replaceChildren(icon(glyph), el('span', '', label));
    primary.classList.toggle('armed', armed);
    primary.disabled = this.busy || !connected(this.data) || state === 'unavailable' || state === 'returning';
    (n.dock as HTMLButtonElement).disabled = this.busy || !connected(this.data) || state === 'docked' || state === 'returning';

    const err = this.e('sensor', 'error')?.state;
    if (!this.busy && err && !/^no.?error$/i.test(err) && err !== 'unknown' && err !== 'unavailable') this.setError(readable(err));
    else if (!this.busy && n.error.textContent && !n.error.textContent.startsWith("The vacuum didn't")) this.setError('');
  }
}

interface MapRoom { id: number; name: string; icon: string; x: number; y: number; x0: number; x1: number; y0: number; y1: number; }
interface Calibration { toImage(x: number, y: number): { x: number; y: number }; toVacuum(x: number, y: number): { x: number; y: number }; }

/** Affine transform from the integration's three calibration points (vacuum mm ↔ map image pixels). */
function calibration(points: unknown): Calibration | undefined {
  if (!Array.isArray(points) || points.length < 3) return undefined;
  const [p0, p1, p2] = points as { vacuum: { x: number; y: number }; map: { x: number; y: number } }[];
  const dx1 = p1.vacuum.x - p0.vacuum.x, dy2 = p2.vacuum.y - p0.vacuum.y;
  if (!dx1 || !dy2) return undefined;
  const a = (p1.map.x - p0.map.x) / dx1, c = (p1.map.y - p0.map.y) / dx1;
  const b = (p2.map.x - p0.map.x) / dy2, d = (p2.map.y - p0.map.y) / dy2;
  const det = a * d - b * c;
  return {
    toImage: (x, y) => ({ x: p0.map.x + a * (x - p0.vacuum.x) + b * (y - p0.vacuum.y), y: p0.map.y + c * (x - p0.vacuum.x) + d * (y - p0.vacuum.y) }),
    toVacuum: (mx, my) => {
      const u = mx - p0.map.x, w = my - p0.map.y;
      return { x: p0.vacuum.x + (d * u - b * w) / det, y: p0.vacuum.y + (-c * u + a * w) / det };
    },
  };
}
