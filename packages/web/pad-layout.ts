// The pad page's surface for a game's layout, as Skalet's controller page draws one (its draw.ts and ui.ts): the zones
// top, left, center and right with their buttons, d-pads, sliders and sticks, their labels, icons and pictures, the
// layout's title, text and picture, and the theme's colours and the page's texts, on a landscape surface (held upright,
// it turns a quarter). Every finger is its own (pad-fingers.ts), and everything is let go the moment the page is hidden.
// A tilt, Zirbel's own control, turns the phone's motion on and off (pad-motion.ts); its values join the fingers'.
// A layout comes from a game: what the page doesn't know is left out, a picture is one of the game's pictures (a
// data:image URL the host took) or none, and nothing of it is markup.
import type { PlaceLabel } from '../sdk/controls.ts';
import { fingers, type Surface } from './pad-fingers.ts';
import type { Layout, PadControls } from './pad-link.ts';
import { motionPossible, padTilts } from './pad-motion.ts';
import { say, themeVariable } from './pad-texts.ts';
import type { InputState } from './pads-client.ts';

type Zone = 'top' | 'left' | 'center' | 'right';
type IconName = 'left' | 'right' | 'up' | 'down' | 'play' | 'pause' | 'home';
type Control = Record<string, unknown>;
const ZONES: readonly Zone[] = ['top', 'left', 'center', 'right'];

const ICONS: Record<IconName, string> = {
  left: '<path d="M26 8 10 20l16 12z"/>',
  right: '<path d="M14 8l16 12-16 12z"/>',
  up: '<path d="M8 26 20 10l12 16z"/>',
  down: '<path d="M8 14h24L20 30z"/>',
  play: '<path d="M13 8l18 12-18 12z"/>',
  pause: '<rect x="10" y="9" width="7" height="22" rx="2.5"/><rect x="23" y="9" width="7" height="22" rx="2.5"/>',
  home: '<path d="M7 20 20 8l13 12h-4v12h-6v-8h-6v8h-6V20z"/>',
};
const isIcon = (name: unknown): name is IconName => typeof name === 'string' && Object.hasOwn(ICONS, name);
/** A tilt's: a phone leaning, between the two ways it may lean. */
const TILT =
  '<rect x="14" y="7" width="12" height="26" rx="3" fill="none" transform="rotate(25 20 20)"/>' +
  '<path d="M6 13q-3 7 0 14M34 13q3 7 0 14" fill="none" stroke-linecap="round"/>';
/** A d-pad's buttons, by its axes. */
const DIRECTIONS: Record<'x' | 'y' | 'xy', IconName[]> = {
  x: ['left', 'right'],
  y: ['up', 'down'],
  xy: ['up', 'left', 'right', 'down'],
};

/** One of the page's own icons (ICONS, TILT): fixed markup, never the layout's. */
function icon(markup: string): SVGSVGElement {
  const template = document.createElement('template');
  template.innerHTML =
    '<svg viewBox="0 0 40 40" aria-hidden="true" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round">' +
    markup +
    '</svg>';
  return template.content.firstElementChild as SVGSVGElement;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

const str = (v: unknown, max = 80): string | undefined => (typeof v === 'string' && v ? v.slice(0, max) : undefined);
const idOf = (v: unknown): string | null => (typeof v === 'string' && v.length > 0 && v.length <= 38 ? v : null);

/** A round button of the layout's size and colour (accent, plain or a CSS colour), with its glyph and label. */
function roundButton(c: Control, glyph: SVGSVGElement | null, name: string) {
  const size = c.size === 's' || c.size === 'l' ? c.size : 'm';
  const b = el('button', 'ctl-btn ctl-' + size);
  b.type = 'button';
  const color = str(c.color, 64) ?? (size === 'l' ? 'accent' : 'plain');
  if (color === 'accent' || color === 'plain') b.classList.add('ctl-' + color);
  else {
    b.classList.add('ctl-plain');
    b.style.background = color;
  }
  const label = str(c.label);
  if (glyph) b.append(glyph);
  if (label) b.append(el('span', 'ctl-label', label));
  if (glyph && !label) b.classList.add('ctl-icon-only');
  b.setAttribute('aria-label', label ?? name);
  return b;
}

/** A control's element, or null for one this page doesn't know. asset finds a picture by its key. */
function buildControl(c: Control, asset: (ref: string | undefined) => string | undefined): HTMLElement | null {
  const key = idOf(c.id);
  if (!key) return null;
  switch (c.type) {
    case 'button': {
      const b = isIcon(c.icon) ? roundButton(c, icon(ICONS[c.icon]), c.icon) : roundButton(c, null, key);
      b.dataset.key = key;
      return b;
    }
    case 'tilt': {
      // Where the phone's motion can't be read, there is no tilt to turn on.
      if (!motionPossible()) return null;
      const b = roundButton(c, icon(TILT), 'Tilt');
      b.classList.add('ctl-tilt');
      b.dataset.tilt = key;
      // The page's own: the fingers leave it to its click, which turns the motion on and off.
      b.dataset.own = '';
      return b;
    }
    case 'dpad': {
      const axes = c.axes === 'x' || c.axes === 'y' ? c.axes : 'xy';
      const d = el('div', 'ctl-dpad ctl-dpad-' + axes);
      const dirs = DIRECTIONS[axes];
      for (const dir of dirs) {
        const b = el('button', 'ctl-btn ctl-m ctl-plain ctl-icon-only ctl-dir-' + dir);
        b.type = 'button';
        b.dataset.key = key + ':' + dir;
        b.setAttribute('aria-label', dir);
        b.append(icon(ICONS[dir]));
        d.append(b);
      }
      return d;
    }
    case 'slider': {
      const axis = c.axis === 'x' ? 'x' : 'y';
      const s = el('div', 'ctl-slider ctl-axis-' + axis);
      s.dataset.slider = key;
      s.dataset.axis = axis;
      const start = str(c.start),
        end = str(c.end),
        label = str(c.label);
      if (start) s.append(el('span', 'ctl-slider-start', start));
      if (end) s.append(el('span', 'ctl-slider-end', end));
      const knob = el('i', 'ctl-knob');
      const img = asset(str(c.knob, 200));
      if (img) knob.append(Object.assign(document.createElement('img'), { src: img, alt: '' }));
      else knob.classList.add('ctl-knob-dot');
      s.append(knob);
      if (label) s.setAttribute('aria-label', label);
      return s;
    }
    case 'stick': {
      const s = el('div', 'ctl-stick');
      s.dataset.stick = key;
      s.append(el('i', 'ctl-stick-knob'));
      const label = str(c.label);
      if (label) s.setAttribute('aria-label', label);
      return s;
    }
    default:
      return null;
  }
}

/** The surface in root (hidden until it draws a layout). onInput hears the layout's input state as the fingers change
 *  it, onRelease that everything goes at once (the page is hidden), onPlace that its place was tapped. */
export function padSurface(
  root: HTMLElement,
  options: { onInput(state: InputState): void; onRelease(): void; onPlace(): void },
) {
  const stop = new AbortController();
  const signal = stop.signal;
  root.classList.add('ctl-pad');
  const place = el('button', 'place');
  place.type = 'button';
  place.dataset.own = '';
  place.addEventListener('click', () => options.onPlace(), { signal });
  const bar = el('header', 'ctl-bar');
  const zones: Record<Zone, HTMLElement> = {
    top: el('div', 'ctl-zone-top'),
    left: el('section', 'ctl-zone ctl-left'),
    center: el('div', 'ctl-center-controls'),
    right: el('section', 'ctl-zone ctl-right'),
  };
  bar.append(place, zones.top);
  const image = Object.assign(el('img', 'ctl-image'), { alt: '', hidden: true });
  const title = el('p', 'ctl-title');
  const text = el('p', 'ctl-text');
  const middle = el('section', 'ctl-zone ctl-center');
  middle.append(image, title, text, zones.center);
  root.replaceChildren(bar, zones.left, middle, zones.right);
  for (const [zone, element] of Object.entries(zones)) element.dataset.zone = zone;

  // Held upright (or with the rotation locked), the surface turns a quarter so it is right when the phone is turned.
  const surface: Surface = { turned: false };
  const lay = () => {
    surface.turned = innerHeight > innerWidth;
    root.classList.toggle('ctl-turned', surface.turned);
    root.style.width = (surface.turned ? innerHeight : innerWidth) + 'px';
    root.style.height = (surface.turned ? innerWidth : innerHeight) + 'px';
  };
  addEventListener('resize', lay, { signal });
  addEventListener('orientationchange', () => setTimeout(lay, 120), { signal });
  lay();

  // The fingers' state and the tilts', sent together.
  let held: InputState = {},
    tilted: InputState = {};
  const touch = fingers(root, surface, (state) => options.onInput({ ...(held = state), ...tilted }), signal);
  const tilts = padTilts(root, surface, (state) => options.onInput({ ...held, ...(tilted = state) }), signal);
  // The browser's own gestures (zoom, menus, selection) would get in the way: the surface listens to pointers only.
  for (const type of ['dblclick', 'contextmenu', 'touchstart', 'touchmove', 'touchend', 'selectstart'])
    root.addEventListener(
      type,
      (event) => {
        const own = event.target instanceof Element && event.target.closest('[data-own]');
        if (!own && event.cancelable) event.preventDefault();
      },
      { passive: false, signal },
    );
  // Hidden, closing or left: everything is let go at once, as no frame will come to send it.
  const releaseAll = () => {
    if (root.hidden) return;
    touch.clear();
    tilts.release();
    options.onRelease();
  };
  document.addEventListener(
    'visibilitychange',
    () => {
      if (document.visibilityState === 'hidden') releaseAll();
    },
    { signal },
  );
  addEventListener('pagehide', releaseAll, { signal });
  addEventListener('blur', releaseAll, { signal });

  const drawn: Record<Zone, string> = { top: '', left: '', center: '', right: '' };
  const applied = new Set<string>();

  return {
    /** Draws the layout of controls at a place, or hides the surface (no layout), its fingers let go. */
    draw(controls: PadControls, at: number, label: PlaceLabel | null) {
      const layout: Layout | null = controls.layout;
      const wasHidden = root.hidden;
      root.hidden = !layout;
      if (!layout) {
        if (!wasHidden) touch.clear();
        tilts.sync();
        return;
      }
      if (wasHidden) lay();
      for (const key of applied) if (!(key in controls.theme)) root.style.removeProperty(themeVariable(key));
      applied.clear();
      for (const [key, value] of Object.entries(controls.theme)) {
        root.style.setProperty(themeVariable(key), value);
        applied.add(key);
      }
      place.textContent = label?.name
        ? say(controls.texts, 'named', { place: at + 1, name: label.name })
        : say(controls.texts, 'place', { place: at + 1 });
      place.setAttribute('aria-label', place.textContent + ': move to another place');
      const asset = (ref: string | undefined) =>
        ref !== undefined && Object.hasOwn(controls.assets, ref) ? controls.assets[ref] : undefined;
      let rebuilt = false;
      for (const zone of ZONES) {
        const list = (Array.isArray(layout[zone]) ? (layout[zone] as unknown[]) : [])
          .slice(0, 24)
          .filter((item): item is Control => typeof item === 'object' && item !== null);
        const key =
          JSON.stringify(list) + (list.some((c) => c.type === 'slider') ? JSON.stringify(controls.assets) : '');
        if (key === drawn[zone]) continue;
        drawn[zone] = key;
        zones[zone].replaceChildren(...list.map((c) => buildControl(c, asset)).filter((e) => e !== null));
        rebuilt = true;
      }
      if (rebuilt || wasHidden) touch.prune();
      tilts.sync();
      const src = asset(typeof layout.image === 'string' ? layout.image : undefined);
      image.hidden = !src;
      if (src && image.getAttribute('src') !== src) image.src = src;
      title.textContent = typeof layout.title === 'string' ? layout.title.slice(0, 120) : '';
      title.style.color = typeof layout.titleColor === 'string' ? layout.titleColor : '';
      text.textContent = typeof layout.text === 'string' ? layout.text.slice(0, 400) : '';
    },
    close() {
      stop.abort();
      root.replaceChildren();
    },
  };
}
