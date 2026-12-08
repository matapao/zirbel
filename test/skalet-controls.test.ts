// The host's controls in the static player, with a stub display: its seats checked (packages/static/controls.ts), its
// phones read a frame at a time (seat-input.ts), and in the game's frame (packages/web/): a phone's state as a standard
// gamepad (standard-pad.ts), zirbel.controls (game-controls.ts), and the page's messages fed to navigator.getGamepads and
// zirbel.controls together (game-static.ts).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkedSeats, forControls, type Display, type Seat } from '../packages/static/controls.ts';
import { ownPads } from '../packages/static/own-pads.ts';
import { layoutIds, seatReader } from '../packages/static/seat-input.ts';
import { cleanState, gameControls, type ControlPlace } from '../packages/web/game-controls.ts';
import { screenPads } from '../packages/web/game-pads.ts';
import { staticFrame } from '../packages/web/game-static.ts';
import { standardPad, stateOfPad, STANDARD_IDS, type InputState } from '../packages/web/standard-pad.ts';

// A frame's window, as far as game-pads.ts reaches it, with no gamepads of its own.
Object.assign(globalThis, { window: Object.assign(new EventTarget(), { setTimeout, clearTimeout }) });
Object.defineProperty(navigator, 'getGamepads', {
  value: () => [null, null, null, null],
  configurable: true,
  writable: true,
});

test("the display's seats, checked: P1 to P8 once each, phones and this device's gamepads, sorted, each called by its place", () => {
  assert.deepEqual(
    checkedSeats([
      { seat: 3, n: 4, name: ' iPhone ', kind: 'phone', connected: true },
      { seat: 1, local: 'pad-0', name: '', kind: 'local', connected: false, display: 1 },
      { seat: 3, name: 'Again', kind: 'phone', connected: true },
      { seat: 9, name: 'Ninth', kind: 'phone', connected: true },
      { seat: 2, name: 'Agent', kind: 'agent', connected: true },
      'junk',
    ]),
    [
      { seat: 1, local: 'pad-0', name: 'P1', kind: 'local', connected: false },
      { seat: 3, n: 4, name: 'P3', kind: 'phone', connected: true },
    ],
  );
  assert.deepEqual(checkedSeats(null), []);
  // Whatever the host calls a controller (its phone's kind, a nickname, a gamepad's id) never reaches a seat.
  const named = checkedSeats(
    [
      'iPhone',
      'Android phone',
      'Mac',
      'PC',
      'Ola’s phone',
      'Xbox Wireless Controller (Vendor: 045e)',
      42,
      undefined,
    ].map((name, at) => ({ seat: at + 1, name, kind: at === 5 ? 'local' : 'phone', connected: true })),
  );
  assert.deepEqual(
    named.map((seat) => seat.name),
    ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8'],
  );
  assert.doesNotMatch(JSON.stringify(named), /iPhone|Android|Mac|PC|Ola|Xbox|Vendor/);
});

test("a phone's state is a standard gamepad, and a gamepad's buttons and sticks a state again", () => {
  const pad = standardPad({ a: 1, 'dpad.x': -1, 'dpad.y': 1, 'ls.x': 0.5, lt: 0.4 }, { start: 1 });
  assert.equal(pad.buttons[0]?.pressed, true);
  assert.equal(pad.buttons[6]?.value, 0.4);
  assert.equal(pad.buttons[9]?.pressed, true, 'a tap since the last read shows as a press');
  assert.equal(pad.buttons[14]?.pressed, true);
  assert.equal(pad.buttons[13]?.pressed, true);
  assert.equal(pad.buttons[15]?.pressed, false);
  assert.deepEqual(pad.axes, [0.5, 0, 0, 0]);
  assert.deepEqual(stateOfPad(pad), { a: 1, lt: 0.4, start: 1, 'dpad.x': -1, 'dpad.y': 1, 'ls.x': 0.5 });
  assert.ok(STANDARD_IDS.includes('home') && STANDARD_IDS.includes('rs.y'));
  assert.deepEqual(cleanState({ a: 1, b: 'x', c: Number.NaN, ['k'.repeat(41)]: 1 }), { a: 1 });
});

/** A display whose phones hold states and pressed controls, as a test sets them. */
function stubDisplay() {
  const states = new Map<number, InputState>();
  const pressed = new Map<number, InputState>();
  const display: Pick<Display, 'state' | 'pressed' | 'pressValue'> = {
    state: (seat) => states.get(seat) ?? {},
    pressed: (id, seat) => seat !== undefined && pressed.get(seat)?.[id] !== undefined,
    pressValue: (id, seat) => (seat === undefined ? null : (pressed.get(seat)?.[id] ?? null)),
  };
  return { display, states, pressed };
}

test("a game's layout goes to the host's controls without its tilts where they don't know them, and the rest as it is", () => {
  const layout = {
    title: 'Steer',
    left: [
      { type: 'tilt', id: 'steer', label: 'Tilt' },
      { type: 'dpad', id: 'move', axes: 'x' },
    ],
    center: [{ type: 'tilt', id: 'lean' }],
    right: [{ type: 'button', id: 'a', label: 'Go' }, 'junk', null],
    image: 'car',
  };
  assert.equal(forControls(layout, true), layout, 'as it is to controls that do tilts');
  assert.deepEqual(forControls(layout, false), {
    title: 'Steer',
    left: [{ type: 'dpad', id: 'move', axes: 'x' }],
    center: [],
    right: [{ type: 'button', id: 'a', label: 'Go' }, 'junk', null],
    image: 'car',
  });
  assert.equal(layout.left.length, 2, 'the game’s own layout stays as it was');
  const plain = { top: [{ type: 'stick', id: 'ls' }], text: 'Hi' };
  assert.deepEqual(forControls(plain, false), plain);
});

test('the page reads each connected phone at its place, its taps too, and nothing while nothing changes', () => {
  const { display, states, pressed } = stubDisplay();
  const reader = seatReader(display);
  const seats: Seat[] = [
    { seat: 1, name: 'Phone', kind: 'phone', connected: true },
    { seat: 2, local: 'pad-0', name: 'Pad', kind: 'local', connected: true },
    { seat: 4, name: 'Away', kind: 'phone', connected: false },
  ];
  assert.deepEqual(reader.read(seats), [{ place: 0, s: {} }]);
  assert.equal(reader.read(seats), undefined);
  pressed.set(1, { a: 1 });
  assert.deepEqual(reader.read(seats), [{ place: 0, s: {}, p: { a: 1 } }], 'a tap shorter than a frame');
  pressed.clear();
  assert.deepEqual(reader.read(seats), [{ place: 0, s: {} }], 'the read after a tap lets it go');
  assert.equal(reader.read(seats), undefined);
  // A game's own layout: its slider and its d-pad's axes count from now on.
  pressed.set(1, { speed: 0.3, 'move.x': 1 });
  assert.deepEqual(reader.read(seats), undefined, 'ids of no layout yet');
  reader.learn({ left: [{ type: 'slider', id: 'speed' }], right: [{ type: 'dpad', id: 'move', axes: 'x' }] });
  states.set(1, { speed: 0.3 });
  assert.deepEqual(reader.read(seats), [{ place: 0, s: { speed: 0.3 }, p: { speed: 0.3, 'move.x': 1 } }]);
  assert.deepEqual(layoutIds({ top: [{ type: 'stick', id: 'ls' }, { type: 'button', id: 'a' }, { id: 7 }] }), [
    'ls.x',
    'ls.y',
    'a',
  ]);
});

test('zirbel.controls: places from 0, a tap shorter than a frame pressed once, values and axes by place, consume', () => {
  const posted: Record<string, unknown>[] = [];
  const controls = gameControls((value) => posted.push(value));
  const { api } = controls;
  const heard: ControlPlace[][] = [];
  const stop = api.on('places', (places) => heard.push(places));
  controls.places([
    { place: 0, name: 'Phone', kind: 'phone', connected: true },
    { place: 2, name: 'Tablet', kind: 'phone', connected: true },
  ]);
  assert.deepEqual(
    api.places.map(({ place }) => place),
    [0, 2],
  );
  assert.equal(heard.length, 1);
  stop();
  controls.input([{ place: 0, s: {}, p: { a: 1 } }]);
  controls.input([{ place: 0, s: {} }]);
  api.update();
  assert.equal(api.pressed('a', 0), true, 'pressed and let go between two frames');
  assert.equal(api.pressed('a', 2), false);
  assert.equal(api.pressed('a'), true);
  assert.equal(api.pressValue('a', 0), 1);
  api.update();
  assert.equal(api.pressed('a', 0), false, 'once');
  controls.input([
    { place: 0, s: { 'dpad.x': 1, speed: 0.25 } },
    { place: 2, s: { 'dpad.x': 1 } },
  ]);
  api.update();
  assert.equal(api.pressed('dpad.x', 2), true);
  assert.equal(api.active('speed', 0), true);
  assert.equal(api.value('speed', 0), 0.25);
  assert.equal(api.value('speed', 2), null);
  assert.equal(api.axis('dpad.x', 0), 1);
  assert.equal(api.axis('dpad.x'), 1, 'summed over places, clamped');
  assert.deepEqual(api.state(0), { 'dpad.x': 1, speed: 0.25 });
  api.consume('dpad.x');
  assert.equal(api.axis('dpad.x', 0), 0);
  controls.input([]);
  api.update();
  api.update();
  controls.input([{ place: 0, s: { 'dpad.x': 1 } }]);
  api.update();
  assert.equal(api.active('dpad.x', 0), true, 'a consumed control counts again once every controller let go');
});

test('zirbel.controls asks the page for layouts, pictures, a theme and rumble, and refuses what is not one', () => {
  const posted: Record<string, unknown>[] = [];
  const { api } = gameControls((value) => posted.push(value));
  api.layout({ title: 'Mine', right: [{ type: 'button', id: 'jump' }] });
  api.layout({ title: 'P2' }, 1);
  api.assets({
    cat: 'data:image/png;base64,AA==',
    icon: 'pictures/icon.png',
    ['k'.repeat(41)]: 'data:image/png;base64,AA==',
  });
  api.theme({ accent: '#ff7a1a' }, { connecting: 'Kobler til' });
  api.rumble(0, { ms: 9000, strong: 2, weak: -1 });
  assert.deepEqual(posted, [
    { op: 'layout', layout: { title: 'Mine', right: [{ type: 'button', id: 'jump' }] } },
    { op: 'layout', layout: { title: 'P2' }, place: 1 },
    { op: 'assets', assets: { cat: 'data:image/png;base64,AA==', icon: 'pictures/icon.png' } },
    { op: 'theme', theme: { accent: '#ff7a1a' }, texts: { connecting: 'Kobler til' } },
    { op: 'rumble', place: 0, ms: 5000, strong: 1, weak: 0 },
  ]);
  assert.throws(() => api.layout([]), /layout/);
  assert.throws(() => api.layout({}, 8), /place 0 to 7/);
  assert.throws(() => api.rumble(-1), /place 0 to 7/);
  assert.equal(Object.isFrozen(api), true);
});

test("the page's messages in the frame: a phone at its place is a gamepad there and zirbel.controls reads it", () => {
  const sent: [string, unknown][] = [];
  const pads = screenPads(() => {});
  const frame = staticFrame((type, value) => sent.push([type, value]), pads);
  assert.equal(frame.receive('zirbel.pads', []), false, "the hosts' messages are the SDK's own");
  assert.equal(frame.receive('zirbel.seats', [{ place: 1, name: 'Phone', kind: 'phone', connected: true }]), true);
  assert.equal(frame.receive('zirbel.input', [{ place: 1, s: { a: 1, 'ls.x': -0.5 }, p: { a: 1 } }]), true);
  const gamepad = navigator.getGamepads()[1];
  assert.equal(gamepad?.index, 1);
  assert.equal(gamepad?.buttons[0]?.pressed, true);
  assert.equal(gamepad?.axes[0], -0.5);
  assert.equal(navigator.getGamepads()[0], null);
  frame.api.update();
  assert.equal(frame.api.pressed('a', 1), true);
  assert.deepEqual(
    frame.api.places.map(({ place, kind }) => [place, kind]),
    [[1, 'phone']],
  );
  // What isn't a list of places or of input changes nothing.
  assert.equal(frame.receive('zirbel.seats', [{ place: 9, name: 'x', kind: 'phone', connected: true }]), true);
  assert.equal(frame.receive('zirbel.input', 'junk'), true);
  assert.equal(frame.api.places.length, 1);
  assert.equal(frame.receive('zirbel.file', { id: 99, error: 'none' }), true, 'an answer nobody asked for');
  frame.api.rumble(1, { ms: 50 });
  assert.deepEqual(sent, [['zirbel.controls', { op: 'rumble', place: 1, ms: 50, strong: 0, weak: 0 }]]);
});

test("this device's gamepads take seats as they are first pressed, through the display or, without one, the page's own", () => {
  const button = (pressed: boolean) => ({ pressed, touched: pressed, value: pressed ? 1 : 0 });
  let list: (Gamepad | null)[] = [];
  const gamepad = (index: number, pressed: boolean, id = 'Xbox Wireless Controller (STANDARD GAMEPAD Vendor: 045e)') =>
    ({ index, id, connected: true, buttons: [button(pressed)], axes: [] }) as unknown as Gamepad;
  Object.defineProperty(navigator, 'getGamepads', { value: () => list, configurable: true, writable: true });
  const local: [string, string, boolean][] = [];
  let display: Pick<Display, 'local'> | undefined = { local: (id, name, on) => void local.push([id, name, on]) };
  const pads = ownPads(() => display);
  list = [gamepad(0, false), null, gamepad(2, true)];
  assert.equal(pads.poll().length, 2);
  // The host's controls hear what it is, never which: its browser's id goes to no one.
  assert.deepEqual(local, [['pad-2', 'Gamepad', true]], 'only a gamepad pressed takes a seat');
  const seat: Seat = { seat: 3, local: 'pad-2', name: 'Xbox', kind: 'local', connected: true };
  assert.deepEqual(pads.gamepadOf(seat), { index: 2, id: 'Xbox Wireless Controller (STANDARD GAMEPAD Vendor: 045e)' });
  assert.deepEqual(pads.seats([seat]), [seat], "the display's seats");
  list = [gamepad(0, false)];
  pads.poll();
  assert.deepEqual(local.at(-1), ['pad-2', 'Gamepad', false], 'a gamepad that goes gives its seat up');
  display = undefined;
  list = [gamepad(0, true), gamepad(1, true, 'Pad')];
  pads.poll();
  assert.deepEqual(
    pads.seats([]).map(({ seat, local: id, kind, name }) => [seat, id, kind, name]),
    [
      [1, 'pad-0', 'local', 'P1'],
      [2, 'pad-1', 'local', 'P2'],
    ],
  );
});

test("this device's gamepads that took seats before the host's controls opened take them there as they open", () => {
  const pressed = { pressed: true, touched: true, value: 1 };
  let list: (Gamepad | null)[] = [];
  Object.defineProperty(navigator, 'getGamepads', { value: () => list, configurable: true, writable: true });
  const local: [string, string, boolean][] = [];
  let display: Pick<Display, 'local'> | undefined;
  const pads = ownPads(() => display);
  list = [
    { index: 0, id: 'Pad (STANDARD GAMEPAD)', connected: true, buttons: [pressed], axes: [] } as unknown as Gamepad,
  ];
  pads.poll();
  assert.deepEqual(
    pads.seats([]).map(({ seat, local: id }) => [seat, id]),
    [[1, 'pad-0']],
  );
  display = { local: (id, name, on) => void local.push([id, name, on]) };
  pads.poll();
  assert.deepEqual(local, [['pad-0', 'Gamepad', true]], 'the seat goes to the controls');
  pads.poll();
  assert.equal(local.length, 1, 'once');
});

test("zirbel.controls reads as the host's controls do: a value at no place is the last changed, a press the lowest place's", () => {
  const controls = gameControls(() => {});
  const { api } = controls;
  controls.places([
    { place: 0, name: 'One', kind: 'phone', connected: true },
    { place: 1, name: 'Two', kind: 'phone', connected: true },
  ]);
  controls.input([
    { place: 0, s: { speed: 0.2 } },
    { place: 1, s: { speed: 0.9 } },
  ]);
  api.update();
  controls.input([
    { place: 0, s: { speed: 0.4 } },
    { place: 1, s: { speed: 0.9 } },
  ]);
  api.update();
  assert.equal(api.value('speed'), 0.4, 'the slider that moved last');
  controls.input([
    { place: 0, s: { speed: 0.4 } },
    { place: 1, s: { speed: 0.7 } },
  ]);
  api.update();
  assert.equal(api.value('speed'), 0.7);
  controls.input([
    { place: 1, s: { speed: 0.7 }, p: { boost: 0.5 } },
    { place: 0, s: { speed: 0.4 }, p: { boost: 1 } },
  ]);
  api.update();
  assert.equal(api.pressValue('boost'), 1, "the lowest place's");
  assert.deepEqual(cleanState({ '': 1, a: 1 }), { a: 1 });
});
