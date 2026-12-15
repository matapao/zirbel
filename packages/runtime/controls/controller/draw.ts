// The controls a layout names, as elements: buttons, d-pads, sliders, sticks and tilts, their labels as text. A layout
// comes from another device: what this page doesn't know is left out.
import type { Control, IconName } from '../protocol.ts';
import { motionPossible } from './motion.ts';

const ICONS: Record<IconName, string> = {
  left: '<path d="M26 8 10 20l16 12z"/>',
  right: '<path d="M14 8l16 12-16 12z"/>',
  up: '<path d="M8 26 20 10l12 16z"/>',
  down: '<path d="M8 14h24L20 30z"/>',
  play: '<path d="M13 8l18 12-18 12z"/>',
  pause: '<rect x="10" y="9" width="7" height="22" rx="2.5"/><rect x="23" y="9" width="7" height="22" rx="2.5"/>',
  home: '<path d="M7 20 20 8l13 12h-4v12h-6v-8h-6v8h-6V20z"/>',
};

/** A d-pad's buttons, by the axes it has. */
const DPAD_DIRECTIONS: Record<'x' | 'y' | 'xy', IconName[]> = {
  x: ['left', 'right'],
  y: ['up', 'down'],
  xy: ['up', 'left', 'right', 'down'],
};

const isIcon = (name: unknown): name is IconName => typeof name === 'string' && Object.hasOwn(ICONS, name);
/** A tilt's: a phone leaning, between the two ways it may lean. */
const TILT =
  '<rect x="14" y="7" width="12" height="26" rx="3" fill="none" transform="rotate(25 20 20)"/>' +
  '<path d="M6 13q-3 7 0 14M34 13q3 7 0 14" fill="none" stroke-linecap="round"/>';

/** One of the page's own icons (ICONS, TILT): fixed markup, never the layout's. */
function icon(markup: string): SVGSVGElement {
  const template = document.createElement('template');
  template.innerHTML =
    '<svg viewBox="0 0 40 40" aria-hidden="true" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round">' +
    markup +
    '</svg>';
  return template.content.firstElementChild as SVGSVGElement;
}

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  cls: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

const str = (v: unknown, max = 80): string | undefined => (typeof v === 'string' && v ? v.slice(0, max) : undefined);
const id = (v: unknown): string | null => (typeof v === 'string' && v.length > 0 && v.length <= 38 ? v : null);

/** A round button of the layout's size and colour (accent, plain or a CSS colour), with its glyph and label. */
function roundButton(
  c: { size?: unknown; color?: unknown; label?: unknown },
  glyph: SVGSVGElement | null,
  name: string,
): HTMLButtonElement {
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
export function buildControl(c: Control, asset: (ref: string | undefined) => string | undefined): HTMLElement | null {
  const key = id((c as { id?: unknown })?.id);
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
      // The page's own: the fingers leave it to its click, which turns the motion on and off (motion.ts).
      b.dataset.own = '';
      return b;
    }
    case 'dpad': {
      const axes = c.axes === 'x' || c.axes === 'y' ? c.axes : 'xy';
      const d = el('div', 'ctl-dpad ctl-dpad-' + axes);
      const dirs: IconName[] = DPAD_DIRECTIONS[axes];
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
      const img = asset(str(c.knob, 2048));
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
