// controls-v1 as the display that opened its room runs it (packages/webapps/controls-rules.ts): controllers take the
// lowest seat free or the one their link asks for, keep it across a drop and let go of their input as they drop; the
// display's layouts, pictures and theme reach every controller and again one that comes back; the display moves
// controllers and seats its own gamepads; only the opener displays; and a reload takes back what the rules kept.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ControlsRules, type Out } from '../packages/webapps/controls-rules.ts';

type Seats = { seat: number; n?: number; local?: string; name: string; connected: boolean }[];
const seats = (r: ControlsRules) => (r.snapshot() as { seats: Seats }).seats;
const to = (out: Out[], n: number) => out.filter((m) => m.to === n).map((m) => m.data);

/** A display (member 1) and controllers 2, 3 …, each with its role taken. */
function session(controllers: number, config: unknown = { seats: 4 }) {
  const r = new ControlsRules('m1', config);
  r.join('m1', 1, 'TV');
  assert.deepEqual(r.act('m1', { t: 'role', role: 'display' }), { publish: true });
  for (let n = 2; n < 2 + controllers; n++) {
    r.join('m' + n, n, 'Guest');
    r.act('m' + n, { t: 'role', role: 'controller' });
  }
  r.messages();
  return r;
}

test('controllers take the lowest seat free, or the one their link asks for, and are known by it alone', () => {
  const r = session(2);
  assert.deepEqual(
    seats(r).map((s) => [s.seat, s.n, s.name]),
    [
      [1, 2, 'P1'],
      [2, 3, 'P2'],
    ],
  );
  r.join('m4', 4, 'Anna');
  r.act('m4', { t: 'role', role: 'controller', seat: 4 });
  assert.deepEqual(seats(r).at(-1), { seat: 4, n: 4, name: 'P4', kind: 'phone', connected: true });
  // Only the opener displays.
  r.join('m5', 5, 'Guest');
  assert.equal(r.act('m5', { t: 'role', role: 'display' }).reject?.code, 'forbidden');
  assert.equal(r.act('m2', { t: 'layout', layout: {} }).reject?.code, 'forbidden');
});

test("a controller's input reaches the display cleaned, lets go as it drops, and its seat waits for it", () => {
  const r = session(1);
  r.act('m2', { t: 'input', s: { a: 1, 'dpad.x': -1, bad: 'x', ['k'.repeat(41)]: 1 } });
  assert.deepEqual(to(r.messages(), 1), [{ t: 'input', seat: 1, s: { a: 1, 'dpad.x': -1 } }]);
  r.away('m2');
  assert.deepEqual(to(r.messages(), 1), [{ t: 'input', seat: 1, s: {} }]);
  assert.equal(seats(r)[0]?.connected, false);
  assert.equal(r.act('m2', { t: 'input', s: { a: 1 } }).reject?.code, 'forbidden');
  assert.deepEqual(r.messages(), []);
  r.back('m2');
  assert.equal(seats(r)[0]?.connected, true);
  r.leave('m2');
  assert.deepEqual(seats(r), []);
});

test('layout and theme limits count the UTF-8 bytes sent to the phone', () => {
  const r = session(1);
  const text = '界'.repeat(3000);
  assert.equal(r.act('m1', { t: 'layout', layout: { text } }).reject?.code, 'invalid-action');
  assert.equal(r.act('m1', { t: 'theme', texts: { playing: text } }).reject?.code, 'invalid-action');
  assert.deepEqual(r.messages(), []);
});

test('layouts, pictures and the theme reach every controller, and again one that comes back', () => {
  const r = session(2);
  r.act('m1', { t: 'theme', theme: { accent: '#f00' }, texts: { playing: 'P{seat}' } });
  r.act('m1', { t: 'asset', key: 'cat', url: 'data:image/png;base64,AA' });
  r.act('m1', { t: 'layout', layout: { title: 'All' } });
  r.act('m1', { t: 'layout', layout: { title: 'Two' }, seat: 2 });
  const out = r.messages();
  assert.deepEqual(
    to(out, 2).map((m) => (m as { t: string }).t),
    ['theme', 'asset', 'layout'],
  );
  assert.deepEqual(to(out, 3).at(-1), { t: 'layout', layout: { title: 'Two' } });
  r.away('m3');
  r.back('m3');
  assert.deepEqual(to(r.messages(), 3), [
    { t: 'theme', theme: { accent: '#f00' }, texts: { playing: 'P{seat}' } },
    { t: 'asset', key: 'cat', url: 'data:image/png;base64,AA' },
    { t: 'layout', layout: { title: 'Two' } },
  ]);
  r.act('m1', { t: 'rumble', seat: 1, ms: 200, strong: 2 });
  assert.deepEqual(to(r.messages(), 2), [{ t: 'rumble', ms: 200, strong: 1 }]);
});

test('the display moves controllers, seats its own gamepads, and a reload takes back what the rules kept', () => {
  const r = session(2);
  assert.deepEqual(r.act('m1', { t: 'seat', n: 2, seat: 2 }), { publish: true });
  assert.deepEqual(
    seats(r).map((s) => [s.seat, s.n]),
    [
      [1, 3],
      [2, 2],
    ],
  );
  r.act('m1', { t: 'local', id: 'pad-0', name: 'Gamepad', on: true });
  assert.deepEqual(seats(r).at(-1), {
    seat: 3,
    local: 'pad-0',
    display: 1,
    name: 'Gamepad',
    kind: 'local',
    connected: true,
  });
  r.act('m1', { t: 'layout', layout: { title: 'Kept' } });
  const again = new ControlsRules('m1', null, r.save());
  // Every member is away until the room says it is here.
  assert.equal(seats(again)[0]?.connected, false);
  again.join('m1', 1, 'TV');
  again.join('m2', 2, 'Guest');
  assert.deepEqual(to(again.messages(), 2), [{ t: 'layout', layout: { title: 'Kept' } }]);
  assert.deepEqual(
    seats(again).map((s) => [s.seat, s.connected]),
    [
      [1, false],
      [2, true],
      [3, true],
    ],
  );
  assert.equal(again.tick(50), true);
  assert.equal(again.tick(50), false);
});
