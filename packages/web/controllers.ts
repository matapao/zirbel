// The player page as a screen (pads-client's openScreen): its controllers at their places, P1 to P8. The host's phones
// and box gamepads come with their state, which goes on to the game's frame (zirbel.pads, zirbel.pad); the device's own
// gamepads, which this page reads too, take a place when first pressed (the first free one, or the one on offer), which
// the frame hears (zirbel.local) and the host too, so it gives those places no one else. The game's frame says what
// each place drives (zirbel.place), which the host passes to the place's phone, and rumbles a controller through here.
// Its zirbel.controls gives its phones a layout, a theme and pictures (data:image URLs) through the host; a phone that
// draws one sends its input state, which goes on to the frame (zirbel.input, every such place's, with the controls
// pressed since its last) until it sends pad frames again. The frame's layouts go when it does.
import { checkedLabel, MAX_PLACES, type PlaceLabel } from '../sdk/controls.ts';
import type { PadState } from '../sdk/pads.ts';
import type { LocalPad } from './game-pads.ts';
import { openScreen, type InputState, type PadInfo, type ScreenInfo } from './pads-client.ts';
import { slotColour } from './pad-state.ts';

/** How long "Press A to take Pk" waits, as the host's claim does. */
const CLAIM_MS = 30_000;
/** A picture the host passes to phones. */
const PICTURE = /^data:image\/[a-z0-9.+-]{1,40}[;,]/;
const isPlace = (place: unknown): place is number =>
  Number.isInteger(place) && (place as number) >= 0 && (place as number) < MAX_PLACES;
const unit = (input: unknown) =>
  typeof input === 'number' && Number.isFinite(input) ? Math.min(1, Math.max(0, input)) : 0;
const milliseconds = (input: unknown) =>
  typeof input === 'number' && Number.isFinite(input) ? Math.min(5000, Math.max(0, input)) : 0;

/** Who holds a place: what kind of controller, never which (a player is its place). */
export type Occupant = { kind: 'phone' | 'box' | 'own' };
export type Controllers = ReturnType<typeof screenControllers>;

/** The device's own gamepads, as the page reads them; none where the browser has none. */
function ownGamepads(): Gamepad[] {
  try {
    return [...(navigator.getGamepads?.() ?? [])].filter((pad): pad is Gamepad => Boolean(pad?.connected));
  } catch {
    return [];
  }
}

/** open: whether this page is a screen on its host (a page in the editor's preview isn't, and reads only its device's
 *  gamepads). onChange hears whenever what the panel shows changes; onShown, that the game went to the TV, whose code
 *  this page now controls it by; onLeaving, that this page, the TV, goes to a game shown on it, so it lets go of its own. */
export function screenControllers(options: {
  open: boolean;
  onChange(): void;
  onShown(code: string): void;
  onLeaving(): void;
}) {
  let info: ScreenInfo | undefined;
  let pads: PadInfo[] = [];
  let local: LocalPad[] = [];
  const frames = new Map<number, PadState>();
  /** The input states of the phones that draw the game's layout, by place. */
  const inputs = new Map<number, InputState>();
  const labels = new Map<number, PlaceLabel>();
  let claim: { place?: number | undefined; until: number; timer: number } | undefined;
  let port: MessagePort | undefined;
  const post = (type: string, value: unknown) => port?.postMessage({ type, value });
  const forFrame = () => pads.map(({ slot, kind, name, connected }) => ({ slot, kind, name, connected }));
  /** Every such place's input state, and at the one that changed, what it pressed since its last. */
  const postInput = (place?: number, pressed: InputState = {}) =>
    post(
      'zirbel.input',
      [...inputs].map(([at, s]) => ({
        place: at,
        s,
        ...(at === place && Object.keys(pressed).length ? { p: pressed } : {}),
      })),
    );

  // The screen resumes this tab's last one (the TV page's, a game's before it), kept by pads-client.
  const screen = options.open
    ? openScreen({
        onScreen(next) {
          info = next;
          options.onChange();
        },
        onPads(next) {
          pads = next;
          for (const slot of frames.keys()) if (!pads.some((pad) => pad.slot === slot)) frames.delete(slot);
          const held = inputs.size;
          for (const slot of inputs.keys()) if (!pads.some((pad) => pad.slot === slot)) inputs.delete(slot);
          if (inputs.size !== held) postInput();
          if (claim?.place !== undefined && occupant(claim.place)) endClaim();
          post('zirbel.pads', forFrame());
          options.onChange();
        },
        onFrame(state) {
          // A phone that sends pad frames again no longer draws the game's layout.
          if (inputs.delete(state.slot)) postInput();
          frames.set(state.slot, state);
          post('zirbel.pad', state);
        },
        onInput(place, state) {
          const before = inputs.get(place) ?? {};
          const pressed: InputState = {};
          for (const key of Object.keys(state)) if (!(key in before)) pressed[key] = state[key]!;
          inputs.set(place, state);
          frames.delete(place);
          postInput(place, pressed);
        },
        onRefused(what) {
          console.warn('The host refused the game’s ' + what + ' for its phones: it is past the limits for one.');
        },
        // This page is the box's own screen (the TV), and someone showed their game on it: it goes there, as that seat.
        onOpen(link) {
          const target = new URL(link, location.href);
          try {
            sessionStorage.removeItem('zirbel-room:' + target.pathname.split('/').at(-1));
          } catch {
            /* nothing kept */
          }
          options.onLeaving();
          // Another seat of this same page: it opens again in this entry of the history, adding none.
          if (target.pathname === location.pathname && target.search === location.search) {
            history.replaceState(null, '', target.href);
            location.reload();
          } else location.assign(target);
        },
        // Taken over by another page of this screen, or ended.
        onClosed() {
          info = undefined;
          options.onChange();
        },
      })
    : undefined;

  /** Who holds a place: a phone or box gamepad on the host, or one of the device's own. */
  function occupant(place: number): Occupant | undefined {
    const pad = pads.find((item) => item.slot === place && item.connected);
    if (pad) return { kind: pad.kind };
    const own = local.find((item) => item.place === place);
    return own && { kind: 'own' };
  }
  const free = () => Array.from({ length: MAX_PLACES }, (_, place) => place).filter((place) => !occupant(place));
  function placed(next: LocalPad[]) {
    local = next;
    post('zirbel.local', local);
    screen?.local(local.map(({ place }) => place));
    if (claim?.place !== undefined && occupant(claim.place)) endClaim();
    options.onChange();
  }
  function endClaim() {
    if (claim) clearTimeout(claim.timer);
    claim = undefined;
    options.onChange();
  }

  // The device's own gamepads: a place on the first press, or the place on offer when A goes down while it is.
  const held = new Map<string, boolean[]>();
  let reading = 0;
  function read() {
    reading = 0;
    const gamepads = ownGamepads();
    let next = local.filter(({ index, id }) => gamepads.some((pad) => pad.index === index && pad.id === id));
    for (const pad of gamepads) {
      const key = pad.index + ' ' + pad.id;
      const before = held.get(key) ?? [];
      const now = pad.buttons.map(({ pressed }) => pressed);
      held.set(key, now);
      const pressed = now.some((down, button) => down && !before[button]);
      const a = now[0] && !before[0];
      const at = next.find(({ index, id }) => index === pad.index && id === pad.id);
      const offer = claim?.place;
      if (!pressed) continue;
      if (a && offer !== undefined && !occupant(offer) && at?.place !== offer) {
        next = [...next.filter((item) => item !== at), { place: offer, index: pad.index, id: pad.id }];
        endClaim();
      } else if (!at) {
        const place =
          offer !== undefined && a && !occupant(offer)
            ? offer
            : free().find((spot) => !next.some((item) => item.place === spot));
        if (place !== undefined) next = [...next, { place, index: pad.index, id: pad.id }];
      }
    }
    for (const key of held.keys()) if (!gamepads.some((pad) => pad.index + ' ' + pad.id === key)) held.delete(key);
    if (JSON.stringify(next) !== JSON.stringify(local)) placed(next);
    if (gamepads.length) reading = requestAnimationFrame(read);
  }
  const startReading = () => {
    reading ||= requestAnimationFrame(read);
  };
  window.addEventListener('gamepadconnected', startReading);
  window.addEventListener('gamepaddisconnected', startReading);
  startReading();

  function rumble(place: number, duration: unknown, strong: unknown, weak: unknown) {
    if (pads.some((pad) => pad.slot === place))
      screen?.rumble(place, { duration: milliseconds(duration), strong: unit(strong), weak: unit(weak) });
  }
  /** zirbel.controls: a layout, theme or pictures for the phones (the host checks them, and refuses one past its
   *  limits whole), or a rumble. */
  function controlsOf(message: Record<string, unknown>) {
    const { op, place } = message;
    if (op === 'layout' && typeof message.layout === 'object' && message.layout !== null) {
      if (place === undefined || isPlace(place))
        screen?.controls({ type: 'layout', layout: message.layout, ...(place === undefined ? {} : { place }) });
    } else if (op === 'theme')
      screen?.controls({
        type: 'theme',
        ...(message.theme === undefined ? {} : { theme: message.theme as Record<string, string> }),
        ...(message.texts === undefined ? {} : { texts: message.texts as Record<string, string> }),
      });
    else if (op === 'assets' && typeof message.assets === 'object' && message.assets !== null) {
      for (const [key, url] of Object.entries(message.assets))
        if (typeof url === 'string' && PICTURE.test(url)) screen?.controls({ type: 'asset', key, url });
    } else if (op === 'rumble' && isPlace(place)) rumble(place, message.ms, message.strong, message.weak);
  }

  let sending: number | undefined;
  return {
    get info() {
      return info;
    },
    get pads() {
      return pads;
    },
    get labels() {
      return labels;
    },
    get claiming() {
      return claim && { place: claim.place, until: claim.until };
    },
    occupant,
    /** The game's frame, whose port hears the controllers from now on: an earlier frame's layouts go. */
    attach(next: MessagePort) {
      port = next;
      screen?.clear();
      post('zirbel.pads', forFrame());
      for (const state of frames.values()) post('zirbel.pad', state);
      post('zirbel.local', local);
      if (inputs.size) postInput();
    },
    /** The game's frame went: its layouts, theme and pictures go, and its phones draw the standard pad again. */
    detach() {
      port = undefined;
      screen?.clear();
    },
    /** What the game's frame asks of its controllers: a rumble, what a place drives, or its zirbel.controls. */
    fromGame(type: string, value: unknown) {
      const message = typeof value === 'object' && value !== null ? (value as Record<string, unknown>) : {};
      if (type === 'zirbel.controls') {
        controlsOf(message);
        return;
      }
      const place = message.place ?? message.slot;
      if (!isPlace(place)) return;
      if (type === 'zirbel.rumble') rumble(place, message.duration, message.strong, message.weak);
      else if (type === 'zirbel.place') {
        const label = checkedLabel(message);
        if (!label) return;
        labels.set(place, label);
        // A phone shows a name in a colour: a place's own colour where the game names none.
        sending ??= window.setTimeout(() => {
          sending = undefined;
          screen?.labels(
            [...labels].flatMap(([at, { name, color }]) =>
              name ? [{ place: at, name, color: color ?? slotColour(at) }] : [],
            ),
          );
        }, 100);
        options.onChange();
      }
    },
    /** "Press A to take Pk": for 30 s the next controller whose A goes down takes it (or, without a place, the first free). */
    claim(place?: number) {
      endClaim();
      screen?.claim(place);
      claim = { place, until: Date.now() + CLAIM_MS, timer: window.setTimeout(endClaim, CLAIM_MS) };
      options.onChange();
    },
    /** Swaps the controllers at two places, either of which may be empty. */
    swap(from: number, to: number) {
      if (from === to) return;
      const moved = local.map((item) => {
        if (item.place === from) return { ...item, place: to };
        return item.place === to ? { ...item, place: from } : item;
      });
      placed(moved);
      if (pads.some((pad) => pad.slot === from || pad.slot === to)) screen?.move(from, to);
    },
    /** Lets the controller at a place go: a phone or box gamepad from the host, the device's own until its next press. */
    release(place: number) {
      if (local.some((item) => item.place === place)) placed(local.filter((item) => item.place !== place));
      else screen?.release(place);
    },
    /** Show on TV: the box's screen opens this seat's link, and this page controls it there by its code. */
    show(link: string) {
      void screen?.show(link).then(
        (code) => options.onShown(code),
        () => options.onChange(),
      );
    },
    close() {
      endClaim();
      window.removeEventListener('gamepadconnected', startReading);
      window.removeEventListener('gamepaddisconnected', startReading);
      cancelAnimationFrame(reading);
      screen?.close();
    },
  };
}
