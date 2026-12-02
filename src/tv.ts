import { el, icon, connected, emitError, fillRanges, syncRange, throttle, type Hass, type Entity } from './types';
import css from './tv.css' with { type: 'text' };
import glass from './glass.css' with { type: 'text' };
import { photo as photoUrl, hasPhoto } from './photos';

/** Where the screen sits inside tv.webp, in % of the photo. Set `screen` to match your own photo. */
export const DEFAULT_SCREEN = { left: 0.833, top: 1.689, width: 98.333, height: 90.203 };

/**
 * TV card: the user's TV, with a daily illustration on its screen
 * (optional `daily` site serving latest.webp + history.json), power, volume, mute, source and play / pause.
 */
export interface TvConfig {
  type?: string;
  entity: string;
  name?: string;
  /** Site that publishes latest.webp and history.json. */
  daily?: string;
  /** Screen area inside your tv.webp photo, in % of the photo. */
  screen?: { left: number; top: number; width: number; height: number };
  /** Photo file for this TV (default tv.webp), so each TV can show its own set. */
  photo?: string;
  /** Plex players that play on this TV (its Plex app, an Apple TV on it). When one is playing, the screen shows the poster and time left. */
  plex?: string[];
  /** Two or more TVs to show in one card, with a switch between them. It starts on whichever is on, and follows the one that's on until someone picks. */
  choices?: TvConfig[];
}

const FAVOURITES: [string, string][] = [['Netflix', 'Netflix'], ['YouTube AdFree', 'YouTube'], ['YouTube', 'YouTube'], ['Prime Video', 'Prime'], ['Disney+', 'Disney+'], ['Apple TV', 'Apple TV'], ['NOW', 'NOW'], ['Live TV', 'Live TV']];
const SMALL = new Set(['a', 'an', 'and', 'of', 'the', 'in', 'on', 'at', 'to', 'for', 'with', 'by', 'or']);

/** Same title rule as the daily site: "125-blanket-burritos.webp" → "Blanket Burritos". */
export function dailyTitle(file: string) {
  return file.replace(/\.webp$/i, '').replace(/^\d+-/, '').split('-')
    .map((w, i) => (i > 0 && SMALL.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(' ');
}

export class FlatwhiteTvCard extends HTMLElement {
  private root = this.attachShadow({ mode: 'open' });
  private config: TvConfig = { entity: '' };
  private data?: Hass;
  private nodes: Record<string, HTMLElement> = {};
  private busy = false;
  private dailyDay = '';
  private setVolume = throttle((v) => void this.call('volume_set', { volume_level: v / 100 }));
  private choices: TvConfig[] = [];
  private pick = 0;
  private pinned = false;

  static get observedAttributes() { return ['appearance']; }
  attributeChangedCallback() { this.applyAppearance(); }

  setConfig(config: TvConfig) {
    const choices = (config.choices || []).filter((c) => c.entity?.startsWith('media_player.'));
    if (choices.length > 1) {
      this.choices = choices;
      this.pinned = false;
      this.pick = Math.max(0, this.bestPick());
      this.show(this.pick);
      return;
    }
    if (!config.entity?.startsWith('media_player.')) throw new Error('Select the TV media player.');
    this.choices = [];
    this.config = { ...config };
    this.build();
    this.update();
  }

  private isOn(id: string) {
    const st = this.data?.states[id]?.state;
    return !!st && !['off', 'unavailable', 'standby', 'unknown'].includes(st);
  }
  /** The TV worth showing: one playing something, else one that's on, else -1. */
  private bestPick() {
    const playing = this.choices.findIndex((c) => (c.plex || []).some((id) => ['playing', 'paused'].includes(this.data?.states[id]?.state ?? '')));
    return playing >= 0 ? playing : this.choices.findIndex((c) => this.isOn(c.entity));
  }
  /** Rebuilds the card for one of the choices. */
  private show(i: number) {
    this.pick = i;
    this.config = { ...this.choices[i], daily: this.choices[i].daily };
    this.nodes = {};
    this.dailyDay = '';
    this.build();
    this.update();
  }
  set hass(value: Hass) { this.data = value; this.update(); }
  get hass() { return this.data as Hass; }
  private tick?: ReturnType<typeof setInterval>;
  connectedCallback() {
    this.build(); this.update();
    // Keeps "time left" moving between Home Assistant updates.
    if (!this.tick) this.tick = setInterval(() => { if (this.config.plex?.length) this.update(); }, 30000);
  }
  disconnectedCallback() { if (this.tick) clearInterval(this.tick); this.tick = undefined; }
  getCardSize() { return 6; }
  getGridOptions() { return { columns: 12, rows: 5, min_columns: 6, min_rows: 4 }; }

  private get tv(): Entity | undefined { return this.data?.states[this.config.entity]; }
  private get site() { return (this.config.daily || '').replace(/\/$/, ''); }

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
    const card = el('article', 'tv light');
    this.nodes.card = card;

    const head = el('header');
    const titles = el('div', 'titles');
    this.nodes.name = el('h2');
    this.nodes.status = el('p', 'status');
    titles.append(this.nodes.name, this.nodes.status);
    this.nodes.power = el('button', 'power');
    (this.nodes.power as HTMLButtonElement).type = 'button';
    this.nodes.power.append(icon('mdi:power'));
    this.nodes.power.addEventListener('click', () => void this.togglePower());
    head.append(titles, this.nodes.power);
    let tabs: HTMLElement | undefined;
    if (this.choices.length > 1) {
      tabs = el('div', 'tv-tabs');
      tabs.setAttribute('role', 'group');
      tabs.setAttribute('aria-label', 'Which TV');
      this.choices.forEach((c, i) => {
        const b = el('button', `tv-tab${i === this.pick ? ' selected' : ''}`);
        b.type = 'button';
        b.setAttribute('aria-pressed', String(i === this.pick));
        b.append(el('span', 'on-dot'), el('span', '', (c.name || 'TV').replace(/\s+TV$/i, '')));
        b.addEventListener('click', () => { this.pinned = true; if (i !== this.pick) this.show(i); });
        tabs!.append(b);
      });
      this.nodes.tabs = tabs;
      card.classList.add('has-tabs');
    }

    // The set: photo of the TV, with the daily illustration placed exactly over its screen.
    const set = el('div', 'set');
    // With tv.webp the illustration sits on the photo's screen; without it, on a drawn panel.
    const frame = el('div', 'frame drawn');
    const photo = el('img', 'photo');
    photo.alt = '';
    photo.hidden = true;
    const screen = el('div', 'screen');
    const url = photoUrl(this.config.photo || 'tv.webp');
    void hasPhoto(url).then((ok) => {
      if (!ok) return;
      const box = this.config.screen ?? DEFAULT_SCREEN;
      photo.src = url;
      photo.hidden = false;
      frame.classList.remove('drawn');
      screen.style.left = `${box.left}%`;
      screen.style.top = `${box.top}%`;
      screen.style.width = `${box.width}%`;
      screen.style.height = `${box.height}%`;
    });
    const art = el('img', 'art');
    art.alt = '';
    art.decoding = 'async';
    art.addEventListener('error', () => { art.hidden = true; });
    art.addEventListener('load', () => { art.hidden = false; });
    this.nodes.art = art;
    // Without a daily picture, the screen shows what is on: the app or show's artwork.
    const now = el('img', 'now-art');
    now.alt = '';
    now.hidden = true;
    now.addEventListener('error', () => { now.hidden = true; });
    this.nodes.nowArt = now;
    // Now showing: a blurred backdrop, the poster, and the time left.
    const show = el('div', 'now-show');
    show.hidden = true;
    const backdrop = el('div', 'now-backdrop');
    const poster = el('img', 'now-poster') as HTMLImageElement;
    poster.alt = '';
    const info = el('div', 'now-info');
    this.nodes.nowTitle = el('span', 'now-title');
    this.nodes.nowLeft = el('span', 'now-left');
    info.append(this.nodes.nowTitle, this.nodes.nowLeft);
    show.append(backdrop, poster, info);
    this.nodes.nowShow = show;
    this.nodes.nowBackdrop = backdrop;
    this.nodes.nowPoster = poster;
    screen.append(art, now, show);
    frame.append(photo, screen);
    set.append(frame);
    this.nodes.caption = el('a', 'caption');
    (this.nodes.caption as HTMLAnchorElement).href = this.site;
    (this.nodes.caption as HTMLAnchorElement).target = '_blank';
    (this.nodes.caption as HTMLAnchorElement).rel = 'noopener';
    set.append(this.nodes.caption);

    const controls = el('div', 'controls');
    this.nodes.mute = el('button', 'round');
    (this.nodes.mute as HTMLButtonElement).type = 'button';
    this.nodes.mute.addEventListener('click', () => void this.call('volume_mute', { is_volume_muted: !this.tv?.attributes.is_volume_muted }));
    const volume = el('input', 'volume');
    volume.type = 'range';
    volume.min = '0';
    volume.max = '100';
    volume.setAttribute('aria-label', 'Volume');
    volume.addEventListener('input', () => {
      this.nodes.volumeLabel.textContent = `${volume.value}%`;
      syncRange(volume);
      this.setVolume(Number(volume.value));
    });
    volume.addEventListener('change', () => this.setVolume(Number(volume.value), true));
    this.nodes.volume = volume;
    this.nodes.volumeLabel = el('span', 'volume-label');
    this.nodes.play = el('button', 'round');
    (this.nodes.play as HTMLButtonElement).type = 'button';
    this.nodes.play.addEventListener('click', () => void this.call('media_play_pause'));
    controls.append(this.nodes.mute, volume, this.nodes.volumeLabel, this.nodes.play);

    const source = el('select', 'source');
    source.setAttribute('aria-label', 'Source');
    source.addEventListener('change', () => { if (source.value) void this.call('select_source', { source: source.value }); });
    this.nodes.source = source;

    this.nodes.apps = el('div', 'apps');

    this.nodes.error = el('p', 'error');
    this.nodes.error.setAttribute('role', 'alert');
    this.nodes.error.hidden = true;

    card.append(head, ...(tabs ? [tabs] : []), set, controls, this.nodes.apps, source, this.nodes.error);
    this.root.replaceChildren(style, card);
    this.applyAppearance();
    void this.loadDaily();
  }

  /** Today's picture and its title. Rechecked when the day changes. */
  private async loadDaily() {
    const day = new Date().toISOString().slice(0, 10);
    if (day === this.dailyDay) return;
    if (!this.site) { this.nodes.caption.hidden = true; (this.nodes.art as HTMLImageElement).hidden = true; this.dailyDay = day; return; }
    this.dailyDay = day;
    (this.nodes.art as HTMLImageElement).src = `${this.site}/latest.webp?d=${day}`;
    this.nodes.caption.textContent = 'Two of a Kind';
    try {
      const res = await fetch(`${this.site}/history.json?d=${day}`, { cache: 'no-store' });
      const days = (await res.json()) as { date: string; file: string }[];
      const today = days[days.length - 1];
      if (today?.file) this.nodes.caption.textContent = `Two of a Kind · ${dailyTitle(today.file)}`;
    } catch { /* the picture still shows; only the title is missing */ }
  }

  private async call(service: string, extra: Record<string, unknown> = {}) {
    if (this.busy || !this.data) return;
    this.busy = true;
    this.setError('');
    this.update();
    try {
      await this.data.callService('media_player', service, { entity_id: this.config.entity, ...extra });
    } catch (err) {
      const message = `The TV didn't respond: ${(err as Error)?.message || 'try again'}`;
      this.setError(message);
      emitError(this, message);
    } finally {
      this.busy = false;
      this.update();
    }
  }

  private togglePower() {
    return this.call(this.tv?.state === 'off' || this.tv?.state === 'unavailable' ? 'turn_on' : 'turn_off');
  }

  private setError(message: string) {
    if (!this.nodes.error) return;
    this.nodes.error.textContent = message;
    this.nodes.error.hidden = !message;
  }

  private update() {
    if (!this.nodes.card || !this.data) return;
    if (this.choices.length > 1) {
      // Follow the TV that's on, unless someone has picked one.
      if (!this.pinned && !this.isOn(this.config.entity)) {
        const best = this.bestPick();
        if (best >= 0 && best !== this.pick) { this.show(best); return; }
      }
      this.nodes.tabs?.querySelectorAll('.tv-tab').forEach((b, i) => b.classList.toggle('on', this.isOn(this.choices[i].entity)));
    }
    void this.loadDaily();
    const n = this.nodes;
    const tv = this.tv;
    const state = tv?.state ?? 'unavailable';
    const on = state !== 'off' && state !== 'unavailable' && state !== 'standby';
    const a = tv?.attributes ?? {};

    n.name.textContent = this.config.name || 'TV';
    const what = a.media_title || a.app_name || a.source;
    n.status.textContent = on ? ['On', what].filter(Boolean).join(' · ') : state === 'unavailable' ? 'Unavailable' : 'Off';
    n.card.classList.toggle('on', on);
    // Plex on this TV: poster and time left take over the screen.
    const px = (this.config.plex || []).map((id) => this.data!.states[id]).find((s) => s && (s.state === 'playing' || s.state === 'paused'));
    {
      const show = n.nowShow;
      const pa = px?.attributes ?? {};
      const pic: string = px ? (pa.entity_picture || '') : '';
      show.hidden = !px;
      if (px) {
        const poster = n.nowPoster as HTMLImageElement;
        if (pic && poster.getAttribute('src') !== pic) { poster.src = pic; n.nowBackdrop.style.backgroundImage = `url("${pic}")`; }
        poster.hidden = !pic;
        const title = pa.media_series_title ? `${pa.media_series_title}${pa.media_title ? ` · ${pa.media_title}` : ''}` : (pa.media_title || 'Plex');
        n.nowTitle.textContent = title;
        const dur = Number(pa.media_duration), pos = Number(pa.media_position);
        let left = '';
        if (Number.isFinite(dur) && Number.isFinite(pos) && dur > 0) {
          const since = px.state === 'playing' && pa.media_position_updated_at ? (Date.now() - new Date(pa.media_position_updated_at).getTime()) / 1000 : 0;
          const rem = Math.max(0, dur - pos - since);
          const m = Math.round(rem / 60);
          left = m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min left` : `${m} min left`;
        }
        n.nowLeft.textContent = px.state === 'paused' ? ['Paused', left].filter(Boolean).join(' · ') : left;
        n.status.textContent = `Playing · ${title}`;
      }
    }
    {
      const img = n.nowArt as HTMLImageElement;
      const pic: string = !this.site && on && !px ? (a.entity_picture || '') : '';
      if (pic && img.getAttribute('src') !== pic) img.src = pic;
      img.hidden = !pic;
    }
    n.power.classList.toggle('active', on);
    n.power.setAttribute('aria-label', on ? 'Turn the TV off' : 'Turn the TV on');
    n.power.setAttribute('aria-pressed', String(on));
    (n.power as HTMLButtonElement).disabled = this.busy || !connected(this.data) || state === 'unavailable';

    const volume = Math.round(Number(a.volume_level ?? 0) * 100);
    const input = n.volume as HTMLInputElement;
    const dragging = this.root.activeElement === input || input.matches(':active');
    if (!dragging) input.value = String(volume);
    n.volumeLabel.textContent = `${dragging ? input.value : volume}%`;
    input.disabled = !on || !connected(this.data);
    const muted = !!a.is_volume_muted;
    n.mute.replaceChildren(icon(muted ? 'mdi:volume-off' : 'mdi:volume-high'));
    n.mute.setAttribute('aria-label', muted ? 'Unmute' : 'Mute');
    (n.mute as HTMLButtonElement).disabled = !on || this.busy;
    const playing = state === 'playing';
    n.play.replaceChildren(icon(playing ? 'mdi:pause' : 'mdi:play'));
    n.play.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    (n.play as HTMLButtonElement).disabled = !on || this.busy;

    const sources: string[] = a.source_list ?? [];
    const select = n.source as HTMLSelectElement;
    const signature = sources.join('|');
    if (select.dataset.sig !== signature) {
      select.dataset.sig = signature;
      const more = el('option', '', 'More sources'); more.value = ''; more.disabled = true;
      select.replaceChildren(more, ...sources.map((s) => { const o = el('option', '', s); o.value = s; return o; }));
    }
    select.hidden = !sources.length;
    const favourites = FAVOURITES.filter(([s]) => sources.includes(s));
    const seen = new Set<string>();
    const apps = favourites.filter(([, label]) => (seen.has(label) ? false : (seen.add(label), true)));
    const appSig = apps.map(([s]) => s).join('|');
    if (n.apps.dataset.sig !== appSig) {
      n.apps.dataset.sig = appSig;
      n.apps.replaceChildren(...apps.map(([s, label]) => {
        const b = el('button', 'app', label);
        b.type = 'button';
        b.dataset.source = s;
        b.addEventListener('click', () => void this.call('select_source', { source: s }));
        return b;
      }));
    }
    for (const b of n.apps.querySelectorAll<HTMLButtonElement>('.app')) {
      b.classList.toggle('selected', b.dataset.source === a.source);
      b.disabled = !on || this.busy;
    }
    n.apps.hidden = !apps.length;
    fillRanges(this.root);
    // The app chips already show a favourite that's playing; the menu is for everything else (HDMI, tuner…).
    select.value = a.source && sources.includes(a.source) && !apps.some(([s]) => s === a.source) ? a.source : '';
    select.disabled = !on || this.busy;
  }
}
