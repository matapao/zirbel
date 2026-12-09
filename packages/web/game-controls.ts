// zirbel.controls in a game's frame: the controllers at their places, read as their controls' values, and the layout,
// pictures, theme and rumble the game asks of them. On the static player they are the controllers of the host's
// controls (phones running its controller page, and this device's own gamepads); on a host's player page the screen's
// phones and the device's own gamepads. A place is a seat: place 0 is P1, the gamepad at index 0 (as
// zirbel.place and controls.players count them). The page around the frame sends each place's input state as it changes
// (zirbel.input, with the controls pressed since its last one, so a tap shorter than a frame still counts) and the
// places (zirbel.seats, or from the host's player its pads); what the game asks goes back as zirbel.controls, which the
// page checks again. Reading follows the host's display API: update() once a frame, then pressed, active, value, axis,
// pressValue; consume(id) ignores a control until every controller lets go of it. A place with no input state (a
// device's own gamepad, or a phone that sends pad frames) reports the standard layout's ids from its gamepad
// (standard-pad.ts). Zod-free and within the frame's oldest browsers.
import { boundedJson, jsonCopy } from '../sdk/bounded.ts';
import { MAX_PLACES } from '../sdk/controls.ts';
import { stateOfPad, type InputState } from './standard-pad.ts';

export type ControlPlace = { place: number; name: string; kind: 'phone' | 'local'; connected: boolean };
/** One place's input as the page sends it: its state, and the controls pressed since its last message. */
export type PlaceInput = { place: number; s: InputState; p?: InputState };

const MAX_KEYS = 64;
const MAX_ID = 40;
/** The longest picture a controller takes, as a data: URL: what fits one message of the host's controls. */
const MAX_PICTURE = 64 * 1024;
/** A place, 0 to 7: the page checks the frame's with it too (packages/static/play.ts). */
export const isPlace = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 0 && value < MAX_PLACES;
const unit = (value: unknown) =>
  typeof value === 'number' && Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;
/** A rumble as the host's controls take it: up to 5 s, each motor from 0 to 1. */
export const rumbleEffect = (ms: unknown, strong: unknown, weak: unknown) => ({
  ms: typeof ms === 'number' && Number.isFinite(ms) ? Math.min(5000, Math.max(0, ms)) : 0,
  strong: unit(strong),
  weak: unit(weak),
});

/** Finite numbers under short keys, and not too many: what any controller may send. */
export function cleanState(value: unknown): InputState {
  const state: InputState = {};
  if (typeof value !== 'object' || value === null) return state;
  let count = 0;
  for (const key of Object.keys(value)) {
    const level = (value as Record<string, unknown>)[key];
    if (typeof level !== 'number' || !Number.isFinite(level) || !key || key.length > MAX_ID) continue;
    if (++count > MAX_KEYS) break;
    state[key] = level;
  }
  return state;
}

/** The places as the page lists them, or none for a list that isn't one. */
export function checkedPlaces(value: unknown): (ControlPlace & { index?: number; id?: string })[] | undefined {
  if (!Array.isArray(value) || value.length > MAX_PLACES) return undefined;
  const places: (ControlPlace & { index?: number; id?: string })[] = [];
  for (const item of value as unknown[]) {
    if (typeof item !== 'object' || item === null) return undefined;
    const { place, name, kind, connected, index, id } = item as Record<string, unknown>;
    if (
      !isPlace(place) ||
      typeof name !== 'string' ||
      (kind !== 'phone' && kind !== 'local') ||
      typeof connected !== 'boolean' ||
      places.some((other) => other.place === place)
    )
      return undefined;
    const local =
      kind === 'local' && Number.isInteger(index) && typeof id === 'string'
        ? { index: index as number, id: id.slice(0, 256) }
        : {};
    places.push({ place, name: name.slice(0, 64), kind, connected, ...local });
  }
  return places;
}

/** Each place's input as the page sends it, or none for a message that isn't one. */
export function checkedInput(value: unknown): PlaceInput[] | undefined {
  if (!Array.isArray(value) || value.length > MAX_PLACES) return undefined;
  const list: PlaceInput[] = [];
  for (const item of value as unknown[]) {
    if (typeof item !== 'object' || item === null) return undefined;
    const { place, s, p } = item as Record<string, unknown>;
    if (!isPlace(place)) return undefined;
    list.push({ place, s: cleanState(s), ...(p === undefined ? {} : { p: cleanState(p) }) });
  }
  return list;
}

type Effect = { ms?: number; strong?: number; weak?: number };

/** The game's zirbel.controls (api), fed by the page (places, input); post sends what the game asks of its controllers.
 *  ownPads reads this device's gamepads at their places (navigator.getGamepads in the frame). */
export function gameControls(
  post: (value: Record<string, unknown>) => void,
  ownPads: () => readonly (Pick<Gamepad, 'buttons' | 'axes'> | null)[] = () => [],
) {
  let places: ControlPlace[] = [];
  /** The name of place 0 as the page gives it, held or not: P1 to P8. */
  let self = 'P1';
  const listeners = new Set<(places: ControlPlace[]) => void>();
  const sent = new Map<number, InputState>();
  /** Controls pressed since the game's last update, by place, with the value each had. */
  const latched = new Map<number, Map<string, number>>();
  let pressedNow = new Map<number, Map<string, number>>();
  let held = new Map<number, InputState>();
  /** When each place's state last changed, in order: value() at no place reads the one that changed last. */
  const changed = new Map<number, number>();
  let changes = 0;
  const consumed = new Set<string>();

  /** Each place's state now: the page's for phones that send one, the others' gamepads read as they are. */
  function current() {
    const states = new Map(sent);
    const pads = ownPads();
    for (const { place, kind } of places) {
      if (kind !== 'local' && sent.has(place)) continue;
      const pad = pads[place];
      if (pad) states.set(place, stateOfPad(pad));
    }
    return states;
  }
  const at = (place: number | undefined) => (place === undefined ? [...held.keys()] : [place]);
  const same = (a: InputState, b: InputState | undefined) =>
    b !== undefined &&
    Object.keys(a).length === Object.keys(b).length &&
    Object.keys(a).every((key) => a[key] === b[key]);
  /** The places that pressed this frame, the lowest first, as the host's controls read a press at no place. */
  const pressing = (place: number | undefined) =>
    place === undefined ? [...pressedNow.keys()].sort((a, b) => a - b) : [place];
  const copy = () => places.map((item) => ({ ...item }));

  const api = {
    get places() {
      return copy();
    },
    /** The name of place 0, P1 to P8, whether or not a controller holds it: its place in the game's room (Screen 2's
     *  P2), else P1. What a game calls a player at place 0, the screen's own keys, without a controller there. */
    get self() {
      return self;
    },
    on(event: string, listener: (places: ControlPlace[]) => void) {
      if (event !== 'places' || typeof listener !== 'function') return () => {};
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    /** Once a frame, before reading. */
    update() {
      const now = current();
      pressedNow = new Map();
      for (const [place, state] of now) {
        const pressed = new Map(latched.get(place) ?? []);
        const before = held.get(place) ?? {};
        for (const key of Object.keys(state))
          if (!(key in before) && !pressed.has(key)) pressed.set(key, state[key] ?? 1);
        if (pressed.size) pressedNow.set(place, pressed);
      }
      for (const [place, pressed] of latched)
        if (!now.has(place) && pressed.size) pressedNow.set(place, new Map(pressed));
      latched.clear();
      for (const place of changed.keys()) if (!now.has(place)) changed.delete(place);
      for (const [place, state] of now) if (!same(state, held.get(place))) changed.set(place, ++changes);
      held = now;
      for (const key of consumed) if (![...held.values()].some((state) => key in state)) consumed.delete(key);
    },
    pressed(id: string, place?: number) {
      if (consumed.has(id)) return false;
      return pressing(place).some((spot) => pressedNow.get(spot)?.has(id) ?? false);
    },
    pressValue(id: string, place?: number) {
      if (!api.pressed(id, place)) return null;
      for (const spot of pressing(place)) {
        const value = pressedNow.get(spot)?.get(id);
        if (value !== undefined) return value;
      }
      return null;
    },
    active(id: string, place?: number) {
      return !consumed.has(id) && at(place).some((spot) => id in (held.get(spot) ?? {}));
    },
    value(id: string, place?: number) {
      if (consumed.has(id)) return null;
      let found: number | null = null,
        last = -1;
      for (const spot of at(place)) {
        const level = held.get(spot)?.[id],
          order = changed.get(spot) ?? 0;
        if (level !== undefined && order > last) [found, last] = [level, order];
      }
      return found;
    },
    axis(id: string, place?: number) {
      if (consumed.has(id)) return 0;
      let sum = 0;
      for (const spot of at(place)) sum += held.get(spot)?.[id] ?? 0;
      return Math.max(-1, Math.min(1, sum));
    },
    consume(id: string) {
      consumed.add(String(id));
    },
    state(place: number) {
      return { ...held.get(place) };
    },
    /** What the controllers show: for every place, or for one. */
    layout(layout: unknown, place?: number) {
      if (!boundedJson(layout) || typeof layout !== 'object' || layout === null || Array.isArray(layout))
        throw new Error('A layout is an object of compact JSON.');
      if (place !== undefined && !isPlace(place)) throw new Error('Give a place 0 to 7.');
      post({ op: 'layout', layout: jsonCopy(layout), ...(place === undefined ? {} : { place }) });
    },
    /** Pictures layouts refer to by key: data:image/ URLs, or the game's own pictures by their relative paths. */
    assets(assets: Record<string, string>) {
      const entries = Object.entries(assets ?? {}).filter(
        ([key, url]) => key.length <= MAX_ID && typeof url === 'string' && url.length <= MAX_PICTURE,
      );
      if (entries.length) post({ op: 'assets', assets: Object.fromEntries(entries) });
    },
    theme(theme: unknown, texts?: unknown) {
      if (!boundedJson(theme) || (texts !== undefined && !boundedJson(texts)))
        throw new Error('A theme is compact JSON.');
      post({ op: 'theme', theme: jsonCopy(theme), ...(texts === undefined ? {} : { texts: jsonCopy(texts) }) });
    },
    rumble(place: number, effect: Effect = {}) {
      if (!isPlace(place)) throw new Error('Give a place 0 to 7.');
      post({ op: 'rumble', place, ...rumbleEffect(effect.ms, effect.strong, effect.weak) });
    },
  };

  return {
    api: Object.freeze(api),
    /** The name of place 0 as the page gives it; anything but P1 to P8 changes nothing. */
    self(name: unknown) {
      if (typeof name === 'string' && /^P[1-8]$/.test(name)) self = name;
    },
    /** The places as the page lists them now. */
    places(next: ControlPlace[]) {
      places = next.map(({ place, name, kind, connected }) => ({ place, name, kind, connected }));
      for (const place of sent.keys()) if (!places.some((item) => item.place === place)) sent.delete(place);
      const list = copy();
      for (const listener of listeners) {
        try {
          listener(list);
        } catch (error) {
          setTimeout(() => {
            throw error;
          });
        }
      }
    },
    /** Each phone's input now, and what was pressed since the page's last message. */
    input(list: PlaceInput[]) {
      sent.clear();
      for (const { place, s, p } of list) {
        sent.set(place, s);
        if (!p) continue;
        const pressed = latched.get(place) ?? new Map<string, number>();
        for (const key of Object.keys(p)) if (!pressed.has(key)) pressed.set(key, p[key] ?? 1);
        latched.set(place, pressed);
      }
    },
  };
}
