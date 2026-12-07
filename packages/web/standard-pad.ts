// A controller of the static player's controls (a phone running the host's controller page) as a standard gamepad: its
// input state, control ids and their values (packages/static/controls.ts), read as the W3C Standard Gamepad (17
// buttons and 4 axes in the standard order), and a device's own gamepad read back as such a state. The ids are the
// standard layout's, which the page shows on phones while a game plays. Zod-free: the game's frame reads it too.
import { restingPad, type Pad } from './pad-state.ts';

/** Control values by id (and id.x, id.y for d-pads and sticks); a control that isn't touched isn't there. */
export type InputState = Record<string, number>;

/** The ids of the standard buttons, by button index; 12 to 15 are the d-pad control's directions. */
const BUTTONS = ['a', 'b', 'x', 'y', 'lb', 'rb', 'lt', 'rt', 'select', 'start', 'ls', 'rs', '', '', '', '', 'home'];
/** The ids of the standard axes: the left stick's x and y, the right stick's. */
const AXES = ['ls.x', 'ls.y', 'rs.x', 'rs.y'];
/** Every id the standard layout reports. */
export const STANDARD_IDS: readonly string[] = [...BUTTONS.filter(Boolean), 'dpad.x', 'dpad.y', ...AXES];

/** A phone as a gamepad: a d-pad and a stick on the left, A B X Y on the right, Select, Home and Start on top. */
export const STANDARD_LAYOUT = {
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
} as const;

const clamp = (value: number, low: number, high: number) =>
  Number.isFinite(value) ? Math.min(high, Math.max(low, value)) : 0;

/** A state as a standard pad. pressed: the ids pressed since the last read (with the value each had), so a tap shorter
 *  than a frame still shows as one press. */
export function standardPad(state: Readonly<InputState>, pressed: Readonly<InputState> = {}): Pad {
  const pad = restingPad();
  const value = (id: string) => state[id] ?? 0;
  const tapped = (id: string) => pressed[id];
  BUTTONS.forEach((id, index) => {
    if (!id) return;
    const level = Math.max(clamp(value(id), 0, 1), tapped(id) === undefined ? 0 : clamp(tapped(id) || 1, 0, 1));
    pad.buttons[index] = { pressed: level > 0, value: level };
  });
  const direction = (axis: 'x' | 'y', sign: number) => {
    const now = value('dpad.' + axis) * sign > 0;
    const tap = (tapped('dpad.' + axis) ?? 0) * sign > 0;
    return now || tap ? { pressed: true, value: 1 } : { pressed: false, value: 0 };
  };
  pad.buttons[12] = direction('y', -1);
  pad.buttons[13] = direction('y', 1);
  pad.buttons[14] = direction('x', -1);
  pad.buttons[15] = direction('x', 1);
  pad.axes = AXES.map((id) => clamp(value(id), -1, 1));
  return pad;
}

/** A device's own gamepad as a state of the standard ids, for a game that reads the controls' state of every place. */
export function stateOfPad(pad: { buttons: readonly { pressed: boolean; value: number }[]; axes: readonly number[] }) {
  const state: InputState = {};
  BUTTONS.forEach((id, index) => {
    const button = pad.buttons[index];
    if (id && button && (button.pressed || button.value > 0)) state[id] = button.value || 1;
  });
  const held = (index: number) => Boolean(pad.buttons[index]?.pressed);
  const x = (held(15) ? 1 : 0) - (held(14) ? 1 : 0),
    y = (held(13) ? 1 : 0) - (held(12) ? 1 : 0);
  if (x) state['dpad.x'] = x;
  if (y) state['dpad.y'] = y;
  AXES.forEach((id, index) => {
    const axis = pad.axes[index] ?? 0;
    if (Math.abs(axis) > 0.05) state[id] = clamp(axis, -1, 1);
  });
  return state;
}
