// The controller page's tilt controls (a layout's { type: 'tilt', id }): a round button that turns the phone's motion
// on and off for the display, off until it is tapped. A tap turns it on, first asking the browser's permission where it
// has one to ask (DeviceOrientationEvent.requestPermission, as iOS Safari does, within the tap); a tap while on turns
// it off. While on, the input state holds id = 1, id.x and id.y (-1 to 1, tilt.ts), sent at most 30 times a second and
// only as a value moves by 0.01; while off, or while the layout has no tilt of that id, none of them. Each id stays on
// or off for the life of the page: a later layout with a tilt of the same id takes it up again, its pitch measured from
// there, as it is when one is turned on. Motion needs a secure page and deviceorientation (the page draws no tilt
// without them); where permission is refused, or the sensor says nothing, every tilt hides and stays off.
import type { InputState } from '../protocol.ts';
import type { Surface } from './fingers.ts';
import { pitchOf, surfaceGravity, tiltOf, type Gravity, type Tilt } from './tilt.ts';

/** The fewest milliseconds between two states, and the least move of a value that sends one. */
const EVERY = 1000 / 30;
const STEP = 0.01 - 1e-9;
/** How long a sensor has to report once, from the first tilt turned on, before the tilts hide. */
const SILENT = 2000;

/** Whether the page can read the phone's motion: a secure page with deviceorientation. */
export const motionPossible = () =>
  globalThis.isSecureContext === true && typeof globalThis.DeviceOrientationEvent === 'function';

/** How many degrees the browser turned the screen's content from the device's natural orientation. */
function screenAngle() {
  const angle =
    typeof screen.orientation === 'object'
      ? screen.orientation.angle
      : Number((window as { orientation?: unknown }).orientation);
  return Number.isFinite(angle) ? angle : 0;
}

/** Asks for permission to read the motion where the browser has one to ask: 'granted', or anything else. */
function askPermission(): Promise<string> | undefined {
  const event = globalThis.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
  if (typeof event.requestPermission !== 'function') return undefined;
  try {
    return event.requestPermission();
  } catch {
    return Promise.resolve('denied');
  }
}

const rounded = (value: number) => Math.round(value * 100) / 100;

/** The tilts drawn on root; send hears their part of the input state whenever it changes. */
export function tilts(root: HTMLElement, surface: Surface, send: (state: InputState) => void, signal: AbortSignal) {
  /** The ids turned on, for the life of the page. */
  const on = new Set<string>();
  /** The ids on that the layout shows, with the pitch each is measured from: none until the next reading. */
  const live = new Map<string, number | undefined>();
  /** What each live id reports. */
  const shown = new Map<string, Tilt>();
  let permission: 'ask' | 'asking' | 'granted' | 'refused' = 'ask';
  let reported = false;
  let gravity: Gravity | undefined;
  /** The screen's angle and the surface's turn the pitches are measured in: they begin again when it turns. */
  let frame = '';
  let listening = false;
  let silence: ReturnType<typeof setTimeout> | undefined;
  let pending: ReturnType<typeof setTimeout> | undefined;
  let sentAt = -Infinity;

  const elements = () => root.querySelectorAll<HTMLElement>('[data-tilt]');
  const emit = () => {
    const state: InputState = {};
    for (const [id, tilt] of shown) {
      state[id] = 1;
      state[id + '.x'] = tilt.x;
      state[id + '.y'] = tilt.y;
    }
    send(state);
  };
  /** The values as the last reading has them, sent where one moved. */
  const commit = () => {
    pending = undefined;
    sentAt = performance.now();
    if (!gravity) return;
    let moved = false;
    for (const [id, from] of live) {
      if (from === undefined) continue;
      const next = tiltOf(gravity, from);
      const before = shown.get(id);
      if (before && Math.abs(next.x - before.x) < STEP && Math.abs(next.y - before.y) < STEP) continue;
      shown.set(id, { x: rounded(next.x), y: rounded(next.y) });
      moved = true;
    }
    if (moved) emit();
  };
  const reading = (event: DeviceOrientationEvent) => {
    if (event.beta === null || event.gamma === null) return;
    reported = true;
    clearTimeout(silence);
    const angle = screenAngle();
    gravity = surfaceGravity(event.beta, event.gamma, angle, surface.turned);
    const now = angle + (surface.turned ? ' turned' : '');
    for (const [id, from] of live)
      if (from === undefined || now !== frame) {
        live.set(id, pitchOf(gravity));
        shown.delete(id);
      }
    frame = now;
    pending ??= setTimeout(commit, Math.max(0, sentAt + EVERY - performance.now()));
  };
  const listen = (wanted: boolean) => {
    if (wanted === listening) return;
    listening = wanted;
    if (wanted) {
      addEventListener('deviceorientation', reading);
      if (!reported) silence = setTimeout(refuse, SILENT);
      return;
    }
    removeEventListener('deviceorientation', reading);
    clearTimeout(silence);
    clearTimeout(pending);
    pending = undefined;
  };
  signal.addEventListener('abort', () => listen(false));

  /** The tilts as the layout has them now: on where they were, measured anew where they come back. */
  function sync() {
    const present = new Set<string>();
    // A page with no layout to draw has none: its zones are empty.
    for (const element of elements()) {
      const id = element.dataset.tilt ?? '';
      element.hidden = permission === 'refused';
      const lit = on.has(id) && permission !== 'refused';
      element.classList.toggle('ctl-on', lit);
      element.setAttribute('aria-pressed', String(lit));
      if (lit) present.add(id);
    }
    let changed = false;
    for (const id of live.keys())
      if (!present.has(id)) {
        live.delete(id);
        changed = shown.delete(id) || changed;
      }
    for (const id of present) if (!live.has(id)) live.set(id, undefined);
    listen(live.size > 0);
    if (changed) emit();
  }
  function refuse() {
    permission = 'refused';
    on.clear();
    sync();
  }
  function toggle(id: string) {
    if (on.has(id)) {
      on.delete(id);
      sync();
      return;
    }
    if (permission === 'asking') return;
    const asked = permission === 'granted' ? undefined : askPermission();
    if (!asked) {
      on.add(id);
      sync();
      return;
    }
    permission = 'asking';
    asked.then(
      (answer) => {
        if (answer !== 'granted') return refuse();
        permission = 'granted';
        on.add(id);
        sync();
      },
      () => refuse(),
    );
  }
  // A tap, or a click: the tilt is the page's own control ([data-own]), which the fingers leave to its click.
  root.addEventListener(
    'click',
    (event) => {
      const element = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-tilt]') : null;
      if (element && root.contains(element) && permission !== 'refused') toggle(element.dataset.tilt ?? '');
    },
    { signal },
  );

  return {
    sync,
    /** Everything was let go (the page is hidden): the tilts' values go again with the next reading. */
    release() {
      if (!shown.size) return;
      shown.clear();
      emit();
    },
  };
}
