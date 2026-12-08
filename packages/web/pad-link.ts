// A controller's link to its screen, for the pad page and a player page whose game went to the TV: it joins the screen
// by its link's token or its code (pads-client's openPad), at the place it asks for or the first free one, and sends
// its pad whenever it changes; pads-client repeats it while it is still, keeps to 120 a second, and joins again when
// the connection drops, back at its place. It vibrates where the device can when the screen rumbles it. The pad comes
// from the device's own gamepad while one is connected, else from the page's own controls (the touch pad, the
// keyboard). While the page draws the layout the screen's game gave, it sends that layout's input state instead, paced
// (pad-pace.ts).
import type { PlaceLabel } from '../sdk/controls.ts';
import { inputPace } from './pad-pace.ts';
import { readTexts, readTheme } from './pad-texts.ts';
import { openPad, type InputState, type PadControlMessage, type Rumble } from './pads-client.ts';
import { padOf, restingPad, samePad, type Pad } from './pad-state.ts';

/** A layout as the game gave it: its zones' controls, a title, a text and a picture (packages/sdk/pad-controls.ts). */
export type Layout = Record<string, unknown>;
/** What the screen's game asks of this pad: the layout of its place (none: the standard pad), the pictures (data:image
 *  URLs by key), the theme's colours and the page's texts. */
export type PadControls = {
  layout: Layout | null;
  assets: Readonly<Record<string, string>>;
  theme: Readonly<Record<string, string>>;
  texts: Readonly<Record<string, string>>;
};
const PICTURE = /^data:image\/[a-z0-9.+-]{1,40}[;,]/;
const noControls = (): PadControls => ({ layout: null, assets: {}, theme: {}, texts: {} });

/** The controls after a message the host sent. */
function controlsAfter(controls: PadControls, message: PadControlMessage): PadControls {
  switch (message.type) {
    case 'layout': {
      // A place with no layout of its own, nor one for every place, gets {}: the standard pad.
      const layout = message.layout;
      const drawn = typeof layout === 'object' && layout !== null && Object.keys(layout).length > 0;
      return { ...controls, layout: drawn ? (layout as Layout) : null };
    }
    case 'asset':
      return typeof message.key === 'string' && typeof message.url === 'string' && PICTURE.test(message.url)
        ? { ...controls, assets: { ...controls.assets, [message.key]: message.url } }
        : controls;
    case 'theme':
      return { ...controls, theme: readTheme(message.theme), texts: readTexts(message.texts) };
    default:
      return noControls();
  }
}

export type LinkState =
  | { state: 'joining' }
  | { state: 'joined'; place: number; label: PlaceLabel | null }
  /** For good: retry says whether the same code may work later. */
  | { state: 'ended'; message: string; retry: boolean };

/** Why a controller's connection ended, by its close code. */
function ending(code: number, screen: string): Extract<LinkState, { state: 'ended' }> {
  switch (code) {
    case 4404:
      return {
        state: 'ended',
        message: screen
          ? 'No screen has the code ' + screen + '. Check the code on the screen.'
          : 'That screen’s link no longer works. Scan its QR code again, or type the code it shows.',
        retry: false,
      };
    case 4409:
      return { state: 'ended', message: 'That screen has eight controllers already.', retry: true };
    case 4429:
      return {
        state: 'ended',
        message: 'Too many wrong codes. Try again in a minute, or scan the QR code on the screen.',
        retry: true,
      };
    case 4000:
      return { state: 'ended', message: 'The screen let this controller go.', retry: true };
    case 4001:
      return { state: 'ended', message: 'Another page took this controller’s place.', retry: true };
    default:
      return { state: 'ended', message: 'The screen closed.', retry: false };
  }
}

/** A device's own gamepad: the first connected one, if any. Some browsers have none, or none outside a secure page. */
function ownGamepad(): Gamepad | undefined {
  try {
    return [...(navigator.getGamepads?.() ?? [])].find((pad): pad is Gamepad => Boolean(pad?.connected));
  } catch {
    return undefined;
  }
}

function vibrate({ duration, strong, weak }: Rumble) {
  if (typeof navigator.vibrate !== 'function') return;
  try {
    navigator.vibrate(duration > 0 && Math.max(strong, weak) > 0 ? Math.min(5000, duration) : 0);
  } catch {
    /* not allowed yet */
  }
}

/** options.token joins by the screen's link's token, whatever the code; onControls hears what the game asks of the pad
 *  (a page that can't draw a layout leaves it out, and sends its pad). */
export function padLink(
  code: string,
  onState: (state: LinkState) => void,
  options: {
    place?: number | undefined;
    token?: string | undefined;
    onControls?(controls: PadControls): void;
  } = {},
  open = openPad,
) {
  let current = restingPad();
  let stopped = false;
  let controls = noControls();
  let drawing = false;
  onState({ state: 'joining' });
  const socket = open(code, {
    place: options.place,
    token: options.token,
    onPad: ({ slot, label }) => onState({ state: 'joined', place: slot, label }),
    ...(options.onControls && {
      onControls(message: PadControlMessage) {
        controls = controlsAfter(controls, message);
        options.onControls?.(controls);
      },
    }),
    onRumble: vibrate,
    onClosed(reason) {
      if (!stopped) {
        stopped = true;
        onState(ending(reason, code));
      }
    },
  });
  socket.send(current);
  const pace = inputPace((state) => socket.input(state));
  return {
    /** The pad as it reads now: sent when it differs from the last, unless the page draws the game's layout. */
    update(pad: Pad) {
      if (stopped || drawing || samePad(pad, current)) return;
      current = pad;
      socket.send(pad);
    },
    /** Whether the page draws the game's layout, and sends its input state instead of the pad: either goes at once. */
    draw(on: boolean) {
      if (stopped || on === drawing) return;
      drawing = on;
      if (on) pace.again();
      else {
        pace.stop();
        socket.send(current);
      }
    },
    /** The layout's input state, whenever it changes (paced); now, everything let go at once. */
    input(state: InputState) {
      if (!stopped && drawing) pace.input(state);
    },
    release() {
      if (!stopped && drawing) pace.release();
    },
    /** Moves to this place, where it is free: the host says where the link is now. */
    move(place: number) {
      socket.place(place);
    },
    close() {
      if (stopped) return;
      stopped = true;
      pace.stop();
      socket.close();
    },
  };
}

/** Reads the pad each animation frame: the device's own gamepad while one is connected, else the page's (own); says
 *  which gamepad it reads, or none. */
export function readPad(own: () => Pad, update: (pad: Pad) => void, onGamepad: (gamepad: string | undefined) => void) {
  let frame = 0;
  let shown: string | undefined;
  const read = () => {
    const gamepad = ownGamepad();
    if (gamepad?.id !== shown) {
      shown = gamepad?.id;
      onGamepad(shown);
    }
    update(gamepad ? padOf(gamepad) : own());
    frame = requestAnimationFrame(read);
  };
  frame = requestAnimationFrame(read);
  return () => cancelAnimationFrame(frame);
}
