/**
 * Controls, the display side: phones (the controller page), gamepads and keyboards as controllers of a page. Every
 * The package builds it as runtime/controls.js, where a game's own controller page imports /.zirbel/controls.js. A session is a space with the host's rules controls-v1, which
 * give controllers their seats, route their input, let go of a seat whose controller drops, and keep what controllers
 * show for one that joins later. Phones join on the app's controller page (pad/).
 *
 *   import { controls, STANDARD_LAYOUT } from '/.zirbel/controls.js';
 *   const display = await controls.open({ listener: 'play', seats: 4 });
 *   display.pairing;                     // { link, code }: a QR code of link, and code to type at the host's door,
 *                                        // null at a public origin, where no door is
 *   display.on('seats', (seats) => {});  // [{ seat: 1, n: 2, name: 'P1', kind: 'phone', connected: true }]: a phone
 *                                        // is its seat, and the controller page sends nothing of its device
 *   display.layout(STANDARD_LAYOUT);     // what every controller draws (or one seat's: layout(l, 2))
 *   display.pairingFor(2);               // { link, code: null }: a QR code of link gives its phone seat 2, while free
 *   // every frame:
 *   display.update();
 *   if (display.pressed('a', 1)) jump(); // also a tap shorter than a frame
 *   player.vx = display.axis('dpad.x', 1);
 *
 * Adapters: gamepads() reads every seat as a standard gamepad (navigator.getGamepads()'s shape), keyboard(target)
 * dispatches the d-pad as arrow keys, A as Enter and B as Escape, and focus(root) moves focus between root's
 * focusable elements. local('pad-0', name, true) gives a gamepad of the display's own device a seat; the display
 * reads it itself (navigator.getGamepads()[0]). A reloaded page goes back into its tab's session.
 */
import '../shared/legacy.ts';
import { spaces } from '../../webapps/spaces.ts';
import { openController, type ControllerOptions } from './controller/sdk.ts';
import type { OpenOptions } from './display-types.ts';
import { openDisplay } from './display.ts';
import { RULES } from './protocol.ts';

export const controls = Object.freeze({
  rules: RULES,
  open: (o: OpenOptions) => openDisplay(spaces, o),
  controller: (o: ControllerOptions = {}) => openController(spaces, o),
});

export { STANDARD_AXES, STANDARD_BUTTONS, STANDARD_LAYOUT, standardPad } from './gamepad.ts';
export { DEFAULT_KEYS } from './adapters.ts';
export type { Controller, ControllerOptions } from './controller/sdk.ts';
export type { Display, DisplayEvents, OpenOptions } from './display-types.ts';
export type { SeatGamepad, StandardButton, StandardPad } from './gamepad.ts';
export type { Control, IconName, InputState, Layout, Pairing, Seat, Waiting } from './protocol.ts';
