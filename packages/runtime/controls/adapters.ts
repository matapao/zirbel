// For displays that know only the keyboard or focus (a menu, a page that was never made for controllers): every seat's
// d-pad and buttons as key events, or as focus moving between a page's focusable elements. Both run at the display's
// update(), and repeat a held direction as a keyboard does.

/** What the adapters read of a display. */
export interface Reader {
  pressed(id: string): boolean;
  pressValue(id: string): number | null;
  active(id: string): boolean;
  axis(id: string): number;
}

/** Calls fn at every update() with the display's clock, until the function it returns is called. */
export type Frames = (fn: (now: number) => void) => () => void;

/** A held key repeats after this, then every REPEAT_MS, as a keyboard does. */
const DELAY_MS = 400;
const REPEAT_MS = 120;
/** How far an axis is pushed for a direction to count. */
const PUSH = 0.5;

export const DEFAULT_KEYS: Readonly<Record<string, string>> = Object.freeze({
  'dpad:up': 'ArrowUp',
  'dpad:down': 'ArrowDown',
  'dpad:left': 'ArrowLeft',
  'dpad:right': 'ArrowRight',
  a: 'Enter',
  b: 'Escape',
});

const DIRECTIONS = ['up', 'down', 'left', 'right'] as const;
type Direction = (typeof DIRECTIONS)[number];

/** A control in a map: a button's id ("a"), or a direction of an axis pair ("dpad:left" is dpad.x below -0.5). */
function control(name: string): { id: string; axis?: string; sign?: number } {
  const [id, dir] = name.split(':') as [string, Direction | undefined];
  if (!dir || !DIRECTIONS.includes(dir)) return { id: name };
  return {
    id,
    axis: id + (dir === 'left' || dir === 'right' ? '.x' : '.y'),
    sign: dir === 'left' || dir === 'up' ? -1 : 1,
  };
}

/** Whether a control is down this frame: held now, or tapped since the last frame. */
function down(r: Reader, name: string): boolean {
  const c = control(name);
  if (!c.axis || !c.sign) return r.active(c.id) || r.pressed(c.id);
  if (r.axis(c.axis) * c.sign > PUSH) return true;
  const pressed = r.pressValue(c.axis);
  return pressed !== null && pressed * c.sign > PUSH;
}

/** Turns controls going down, staying down (repeating) and coming up into calls. */
function repeater(
  frames: Frames,
  r: Reader,
  names: readonly string[],
  on: (name: string, phase: 'down' | 'repeat' | 'up') => void,
) {
  const held = new Map<string, { since: number; last: number }>();
  const stop = frames((now) => {
    for (const name of names) {
      const was = held.get(name);
      if (!down(r, name)) {
        if (was) {
          held.delete(name);
          on(name, 'up');
        }
      } else if (!was) {
        held.set(name, { since: now, last: now });
        on(name, 'down');
      } else if (now - was.since >= DELAY_MS && now - was.last >= REPEAT_MS) {
        was.last = now;
        on(name, 'repeat');
      }
    }
  });
  return () => {
    stop();
    for (const name of Array.from(held.keys())) on(name, 'up');
    held.clear();
  };
}

/** The legacy keyCode of the keys pages read most, for those that read it. */
const KEY_CODES: Record<string, number> = {
  ArrowLeft: 37,
  ArrowUp: 38,
  ArrowRight: 39,
  ArrowDown: 40,
  Enter: 13,
  Escape: 27,
  ' ': 32,
  Tab: 9,
  Backspace: 8,
};

function codeOf(key: string): { code: string; keyCode: number } {
  if (/^[a-z]$/i.test(key)) return { code: 'Key' + key.toUpperCase(), keyCode: key.toUpperCase().charCodeAt(0) };
  if (/^[0-9]$/.test(key)) return { code: 'Digit' + key, keyCode: key.charCodeAt(0) };
  if (key === ' ') return { code: 'Space', keyCode: 32 };
  return { code: key, keyCode: KEY_CODES[key] ?? 0 };
}

/** Dispatches key events on target for the controls in map (control → KeyboardEvent.key). */
export function keyboard(
  frames: Frames,
  r: Reader,
  target: EventTarget,
  map: Readonly<Record<string, string>> = DEFAULT_KEYS,
): () => void {
  const keys = { ...map };
  return repeater(frames, r, Object.keys(keys), (name, phase) => {
    const key = keys[name] ?? '';
    const { code, keyCode } = codeOf(key);
    const event = new KeyboardEvent(phase === 'up' ? 'keyup' : 'keydown', {
      key,
      code,
      repeat: phase === 'repeat',
      bubbles: true,
      cancelable: true,
    });
    for (const legacy of ['keyCode', 'which']) Object.defineProperty(event, legacy, { get: () => keyCode });
    target.dispatchEvent(event);
  });
}

const FOCUSABLE = 'a[href], button, input, select, textarea, summary, iframe, [tabindex], [contenteditable="true"]';

/** The elements in root focus can move to: enabled, in the tab order, shown. */
function focusable(root: Element): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => {
    if (el.tabIndex < 0 || (el as HTMLButtonElement).disabled || el.closest('[inert], [hidden]')) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden';
  });
}

/**
 * The nearest element from `from` in a direction: the nearest on its row (or column) when one is there, else the
 * nearest off it, with the distance across counted twice.
 */
function nearest(
  from: DOMRect,
  dir: Direction,
  candidates: readonly { el: HTMLElement; r: DOMRect }[],
): HTMLElement | null {
  const horizontal = dir === 'left' || dir === 'right';
  const sign = dir === 'left' || dir === 'up' ? -1 : 1;
  const centre = (r: DOMRect): [number, number] =>
    horizontal ? [r.left + r.width / 2, r.top + r.height / 2] : [r.top + r.height / 2, r.left + r.width / 2];
  const [fa, fb] = centre(from);
  let best: HTMLElement | null = null,
    score = Infinity;
  for (const { el, r } of candidates) {
    const [ca, cb] = centre(r);
    const along = (ca - fa) * sign;
    if (along <= 1) continue;
    const [lo, hi, flo, fhi] = horizontal
      ? [r.top, r.bottom, from.top, from.bottom]
      : [r.left, r.right, from.left, from.right];
    const onRow = hi > flo && lo < fhi;
    const s = onRow ? along : 1e6 + along + 2 * Math.abs(cb - fb);
    if (s < score) [best, score] = [el, s];
  }
  return best;
}

/** The d-pad (or the left stick) moves focus between root's focusable elements; a clicks; b goes back. */
export function focus(frames: Frames, r: Reader, root: Element): () => void {
  const moves: Record<string, Direction> = {};
  for (const id of ['dpad', 'ls']) for (const dir of DIRECTIONS) moves[id + ':' + dir] = dir;
  return repeater(frames, r, [...Object.keys(moves), 'a', 'b'], (name, phase) => {
    if (phase === 'up') return;
    const list = focusable(root);
    const current =
      document.activeElement instanceof HTMLElement && list.includes(document.activeElement)
        ? document.activeElement
        : null;
    if (name === 'a') {
      if (phase === 'down') current?.click();
      return;
    }
    if (name === 'b') {
      // A page that handles going back itself cancels the event.
      const back = new CustomEvent('zirbel-back', { bubbles: true, cancelable: true });
      if (phase === 'down' && (current ?? root).dispatchEvent(back)) history.back();
      return;
    }
    const dir = moves[name];
    let next: HTMLElement | null;
    if (!current) {
      // Nothing focused yet: the first element, top left.
      next =
        list
          .map((el) => ({ el, r: el.getBoundingClientRect() }))
          .sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left)[0]?.el ?? null;
    } else {
      const others = list.filter((el) => el !== current).map((el) => ({ el, r: el.getBoundingClientRect() }));
      next = dir ? nearest(current.getBoundingClientRect(), dir, others) : null;
    }
    if (!next) return;
    next.focus({ preventScroll: true, focusVisible: true });
    next.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
}
