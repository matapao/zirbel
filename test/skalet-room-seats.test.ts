// A game's room numbers its places once for every screen (packages/static/room.ts, placesOf), and a screen's places are
// its seats' numbers (room-seats.ts): its pane k is its k-th place, a phone the host's controls seated elsewhere moves
// to its first place free, a gamepad of the device's shows there, and its phones go back as it leaves the room.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Display, Seat } from '../packages/static/controls.ts';
import { roomSeats, screenSeats } from '../packages/static/room-seats.ts';
import { placesOf } from '../packages/static/room.ts';

const phone = (seat: number, n: number): Seat => ({ seat, n, name: 'P' + seat, kind: 'phone', connected: true });

test('the room gives each screen its places: in the order they came, but those a screen kept as it started', () => {
  assert.deepEqual(placesOf([{ count: 1 }, { count: 2 }]), [[1], [2, 3]]);
  assert.deepEqual(placesOf([{ count: 2 }, { count: 0 }, { count: 1 }]), [[1, 2], [], [3]]);
  // Screen 2 left while they played: one that comes later takes the lowest left.
  assert.deepEqual(placesOf([{ count: 1, places: [1] }, { count: 1, places: [3] }, { count: 2 }]), [[1], [3], [2, 4]]);
  // Kept places stay, though an earlier screen hasn't started.
  assert.deepEqual(placesOf([{ count: 2 }, { count: 1, places: [1] }]), [[2, 3], [1]]);
});

test("a screen's seats by its places: pane k is its k-th, a phone elsewhere moves to its first free, and back", () => {
  const none = roomSeats([]);
  assert.deepEqual([none.roomed, none.place(1), none.place(3), none.seat(3)], [false, 1, 3, 3]);
  assert.deepEqual(none.moves([phone(1, 5)]), []);

  const two = roomSeats([2, 3]);
  assert.deepEqual([two.roomed, two.place(1), two.place(2), two.place(3)], [true, 2, 3, 1]);
  assert.deepEqual([two.seat(2), two.seat(3), two.seat(1)], [1, 2, 3]);
  // A phone the controls seated at P1, by the screen's own pairing or a code, moves to P2, the next to P3.
  assert.deepEqual(two.moves([phone(1, 5)]), [[5, 2]]);
  assert.deepEqual(two.moves([phone(2, 4), phone(1, 5)]), [[5, 3]]);
  assert.deepEqual(two.moves([phone(2, 4), phone(3, 6), phone(1, 5)]), [], 'no place free');
  assert.equal(two.free([phone(2, 4)]), 3);
  // A gamepad of this device's, which the controls seated at P1, shows at P2, and what goes to it goes to its seat.
  const pad: Seat = { seat: 1, local: 'own-0', name: 'P1', kind: 'local', connected: true };
  assert.deepEqual(two.shown([pad, phone(3, 6)]), [{ ...pad, seat: 2, name: 'P2' }, phone(3, 6)]);
  assert.equal(two.display(2), 1);
  // Leaving the room, its phones go back to P1 and P2.
  assert.deepEqual(two.back([phone(2, 4), phone(3, 6)]), [
    [4, 1],
    [6, 2],
  ]);
});

test("a screen's pairing in a room: the link for its first place free, or the display's own where that seats there", () => {
  const moved: [number, number][] = [];
  const display = {
    pairing: { link: 'http://pad.test/controller#space=00000000000a&invite=x', code: 'ABCD' },
    seat: (n: number, seat: number) => moved.push([n, seat]),
  } as unknown as Display;
  let raw: Seat[] = [phone(1, 5)];
  const seats = screenSeats(
    () => display,
    () => raw,
    () => raw,
  );
  assert.equal(seats.pairing()?.code, 'ABCD', 'no room: the display’s own');
  seats.placed([2, 3]);
  assert.deepEqual(moved, [[5, 2]]);
  raw = [phone(2, 5)];
  assert.equal(seats.pairing()?.link, display.pairing?.link + '&seat=3');
  assert.equal(seats.pairing(1)?.link, display.pairing?.link + '&seat=2');
  assert.deepEqual(seats.own(), [{ ...phone(2, 5), seat: 1 }]);
  assert.deepEqual(seats.input([{ place: 1, s: {} }]), [{ place: 0, s: {} }]);
  // Screen 1's first place is where the display's own pairing seats a phone: its link, with its code.
  const first = screenSeats(
    () => display,
    () => [],
    () => [],
  );
  first.placed([1]);
  assert.equal(first.pairing()?.code, 'ABCD');
  seats.placed([]);
  assert.deepEqual(moved.at(-1), [5, 1], 'back to P1 as it leaves the room');
});
