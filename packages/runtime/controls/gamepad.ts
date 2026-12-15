// A seat as a W3C standard gamepad, and a gamepad as a seat: STANDARD_LAYOUT gives a phone the standard mapping's
// controls, standardPad() reads a seat's input as that gamepad (17 buttons, 4 axes, in the mapping's order), and
// padState() reads a gamepad on the display's own device back into the same input, so phones and gamepads read alike.
import type { InputState, Layout } from './protocol.ts';

/** Control ids of the standard mapping's buttons, by index. The d-pad (12 to 15) is the `dpad` control's axes. */
export const STANDARD_BUTTONS = [
  'a', // 0: bottom of the right cluster
  'b', // 1: right
  'x', // 2: left
  'y', // 3: top
  'lb', // 4: left bumper
  'rb', // 5: right bumper
  'lt', // 6: left trigger
  'rt', // 7: right trigger
  'select', // 8: back
  'start', // 9: forward
  'ls', // 10: left stick pressed
  'rs', // 11: right stick pressed
  'dpad:up', // 12
  'dpad:down', // 13
  'dpad:left', // 14
  'dpad:right', // 15
  'home', // 16: the centre button
] as const;

/** Control ids of the standard mapping's axes: the left stick's x and y, the right stick's (-1 is left or up). */
export const STANDARD_AXES = ['ls.x', 'ls.y', 'rs.x', 'rs.y'] as const;

/** A phone as a gamepad: a d-pad on the left, a stick in the middle, A B X Y on the right, select, home and start on top. */
export const STANDARD_LAYOUT: Readonly<Layout> = Object.freeze<Layout>({
  top: [
    { type: 'button', id: 'select', label: 'Select', size: 's', color: 'plain' },
    { type: 'button', id: 'home', icon: 'home', size: 's', color: 'plain' },
    { type: 'button', id: 'start', label: 'Start', size: 's', color: 'plain' },
  ],
  left: [{ type: 'dpad', id: 'dpad', axes: 'xy' }],
  center: [{ type: 'stick', id: 'ls' }],
  right: [
    { type: 'button', id: 'y', label: 'Y', size: 'm' },
    { type: 'button', id: 'x', label: 'X', size: 'm' },
    { type: 'button', id: 'b', label: 'B', size: 'm' },
    { type: 'button', id: 'a', label: 'A', size: 'l', color: 'accent' },
  ],
});

export interface StandardButton {
  readonly pressed: boolean;
  readonly touched: boolean;
  readonly value: number;
}

/** A seat as a gamepad in the standard mapping: the Gamepad API's buttons and axes. */
export interface StandardPad {
  readonly mapping: 'standard';
  readonly buttons: readonly StandardButton[];
  readonly axes: readonly number[];
}

/** A seat as navigator.getGamepads() gives a gamepad: index is the seat less one. */
export interface SeatGamepad extends StandardPad {
  readonly index: number;
  readonly id: string;
  readonly connected: boolean;
  readonly timestamp: number;
  /** Rumble, as the Gamepad API's dual-rumble actuator plays it. */
  readonly vibrationActuator: {
    readonly type: 'dual-rumble';
    playEffect(
      type: string,
      params?: { duration?: number; strongMagnitude?: number; weakMagnitude?: number },
    ): Promise<string>;
    reset(): Promise<string>;
  };
}

const clamp = (v: number, low: number, high: number): number => Math.min(high, Math.max(low, v));

/**
 * A seat's input as a standard gamepad. A button's value is its control's, 0 to 1 (a slider with a trigger's id is an
 * analog trigger); stick axes are -1 to 1. A tap between two frames is not in a state: read taps with pressed().
 */
export function standardPad(state: Readonly<InputState>): StandardPad {
  const dx = state['dpad.x'] ?? 0;
  const dy = state['dpad.y'] ?? 0;
  const buttons = STANDARD_BUTTONS.map((id): StandardButton => {
    let value: number;
    if (id === 'dpad:up') value = dy < 0 ? 1 : 0;
    else if (id === 'dpad:down') value = dy > 0 ? 1 : 0;
    else if (id === 'dpad:left') value = dx < 0 ? 1 : 0;
    else if (id === 'dpad:right') value = dx > 0 ? 1 : 0;
    else value = clamp(state[id] ?? 0, 0, 1);
    return { pressed: value > 0, touched: value > 0, value };
  });
  const axes = STANDARD_AXES.map((id) => clamp(state[id] ?? 0, -1, 1));
  return { mapping: 'standard', buttons, axes };
}

/** What a gamepad's stick reports nothing under: drift. */
const DEAD_ZONE = 0.15;

/** A gamepad of the display's device in the standard mapping, read as a seat's input. */
export function padState(pad: {
  readonly buttons: readonly { readonly pressed: boolean; readonly value: number }[];
  readonly axes: readonly number[];
}): InputState {
  const state: InputState = {};
  STANDARD_BUTTONS.forEach((id, i) => {
    const b = pad.buttons[i];
    if (!b?.pressed && !(b && b.value > 0.05)) return;
    const value = b.value > 0 ? Math.round(b.value * 100) / 100 : 1;
    const [dpad, dir] = id.split(':');
    if (!dir) state[id] = value;
    else {
      const axis = dpad + (dir === 'left' || dir === 'right' ? '.x' : '.y');
      state[axis] = (state[axis] ?? 0) + (dir === 'left' || dir === 'up' ? -1 : 1);
      if (!state[axis]) delete state[axis];
    }
  });
  for (const stick of ['ls', 'rs']) {
    const i = stick === 'ls' ? 0 : 2;
    const x = pad.axes[i] ?? 0,
      y = pad.axes[i + 1] ?? 0;
    if (Math.hypot(x, y) < DEAD_ZONE) continue;
    state[stick + '.x'] = Math.round(clamp(x, -1, 1) * 100) / 100;
    state[stick + '.y'] = Math.round(clamp(y, -1, 1) * 100) / 100;
  }
  return state;
}
