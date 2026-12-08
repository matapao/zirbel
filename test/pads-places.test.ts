// The pads socket's routing (packages/core/pads.ts) of the places phones hold: the one asked for, an old one back,
// moves, swaps, labels and a screen's claims.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CLAIM, PAD_RESUME, Pads } from '../packages/core/pads.ts';
import { encodePad } from '../packages/sdk/pads.ts';
import { link, listed, placed, state, type Listed } from './pads-fixtures.ts';

test('a phone takes the place it asks for, takes its old one back within 60 s, and moves to a free one', () => {
  let now = 1_000_000;
  const pads = new Pads(() => now);
  const tv = link();
  const screen = pads.openScreen(tv, 'lan', false)!;
  const join = (place?: number, resume?: string) => {
    const phone = link();
    return { phone, held: pads.openPad(phone, 'lan', '192.168.1.20', screen.code, place, resume) };
  };
  const third = join(2);
  assert.equal(placed(third.phone), 2);
  // Taken, or no place at all: the first free one.
  assert.equal(placed(join(2).phone), 0);
  assert.equal(placed(join(9).phone), 1);
  // A dropped phone's resume takes its place back while it is free, and falls back to the place it asks for.
  pads.padGone(third.held!);
  assert.deepEqual(listed(tv), ['0 phone Phone 1', '1 phone Phone 2']);
  const back = join(5, third.held!.resume);
  assert.deepEqual(back.phone.texts, [
    { type: 'pad', slot: 2, screen: screen.id, token: screen.token, resume: third.held!.resume, label: null },
  ]);
  pads.padGone(back.held!);
  assert.equal(placed(join().phone), 2, 'the place is free, not kept');
  const moved = join(6, third.held!.resume);
  assert.equal(placed(moved.phone), 6);
  // The same phone again before its old socket was seen to drop: it takes its place over.
  const over = join(undefined, third.held!.resume);
  assert.deepEqual(
    [placed(over.phone), moved.phone.closed, listed(tv).filter((line) => line.startsWith('6 ')).length],
    [6, 4001, 1],
  );
  pads.padGone(moved.held!);
  assert.equal(listed(tv).filter((line) => line.startsWith('6 ')).length, 1, 'the old socket closing leaves the place');
  // An old resume, past its 60 s.
  const late = join(7);
  pads.padGone(late.held!);
  now += PAD_RESUME;
  pads.sweep();
  assert.equal(placed(join(undefined, late.held!.resume).phone), 3);
  // A phone moves to a free place, not to a taken one or one the screen's own gamepads hold.
  pads.screenMessage(screen, tv, { type: 'local', places: [4] });
  pads.padMessage(over.held!, { type: 'place', place: 0 });
  pads.padMessage(over.held!, { type: 'place', place: 4 });
  assert.equal(placed(over.phone), 6);
  pads.padMessage(over.held!, { type: 'place', place: 5 });
  assert.deepEqual(
    [placed(over.phone), listed(tv)],
    [5, ['0 phone Phone 1', '1 phone Phone 2', '2 phone Phone 3', '3 phone Phone 4', '5 phone Phone 6']],
  );
  // A new phone skips the screen's own places.
  assert.equal(placed(join().phone), 6);
  assert.equal(placed(join(4).phone), 7);
  const full = join();
  assert.deepEqual([full.held, full.phone.closed], [undefined, 4409]);
});

test('a screen swaps two places, labels each place, and its phones hear their own', () => {
  const pads = new Pads();
  const tv = link();
  const screen = pads.openScreen(tv, 'lan', true)!;
  const other = link();
  const second = pads.openPad(other, 'lan', '192.168.1.21', screen.code, 0)!;
  const phone = link();
  const held = pads.openPad(phone, 'lan', '192.168.1.20', screen.code)!;
  assert.deepEqual(listed(tv), ['0 phone Phone 1', '1 phone Phone 2']);
  pads.screenMessage(screen, tv, { type: 'move', from: 1, to: 0 });
  assert.deepEqual([listed(tv), placed(phone), placed(other)], [['0 phone Phone 1', '1 phone Phone 2'], 0, 1]);
  pads.screenMessage(screen, tv, { type: 'move', from: 1, to: 6 });
  assert.deepEqual([listed(tv), placed(other)], [['0 phone Phone 1', '6 phone Phone 7'], 6]);
  pads.padFrame(second, encodePad(state([2])));
  assert.equal(tv.frames.at(-1)![0], 6);
  const told = phone.texts.length;
  pads.screenMessage(screen, tv, { type: 'move', from: 3, to: 4 });
  assert.equal(phone.texts.length, told, 'two empty places');
  pads.screenMessage(screen, tv, {
    type: 'labels',
    labels: [
      { place: 0, name: 'Red car', color: '#ff0000' },
      { place: 6, name: 'Blue', color: '#0000ff' },
    ],
  });
  assert.deepEqual(phone.texts.at(-1), {
    type: 'pad',
    slot: 0,
    screen: screen.id,
    token: screen.token,
    resume: held.resume,
    label: { name: 'Red car', color: '#ff0000' },
  });
  assert.deepEqual(listed(tv), ['0 phone Phone 1 · Red car', '6 phone Phone 7 · Blue']);
  assert.deepEqual((tv.last('pads')!.pads as Listed[])[0]!.label, { name: 'Red car', color: '#ff0000' });
  // Labels that don't change say nothing; the places left out lose theirs.
  const said = [phone.texts.length, tv.texts.length];
  pads.screenMessage(screen, tv, {
    type: 'labels',
    labels: [
      { place: 6, name: 'Blue', color: '#0000ff' },
      { place: 0, name: 'Red car', color: '#ff0000' },
    ],
  });
  assert.deepEqual([phone.texts.length, tv.texts.length], said);
  pads.screenMessage(screen, tv, { type: 'labels', labels: [{ place: 6, name: 'Blue', color: '#0000ff' }] });
  assert.deepEqual([phone.last('pad')?.label, listed(tv)], [null, ['0 phone Phone 1', '6 phone Phone 7 · Blue']]);
  // A page that resumes the screen says its own labels and places.
  pads.screenMessage(screen, tv, { type: 'labels', labels: [{ place: 0, name: 'Red car', color: '#ff0000' }] });
  pads.screenMessage(screen, tv, { type: 'local', places: [2] });
  pads.screenGone(screen, tv, 1001);
  const next = link();
  pads.openScreen(next, 'lan', true, screen.resume);
  assert.deepEqual([phone.last('pad')?.label, listed(next)], [null, ['0 phone Phone 1', '6 phone Phone 7']]);
  pads.padMessage(held, { type: 'place', place: 2 });
  assert.equal(placed(phone), 2);
});

test('a screen’s claim of a place goes to the next phone whose A goes down', () => {
  let now = 1_000_000;
  const pads = new Pads(() => now);
  const tvLink = link();
  const tv = pads.openScreen(tvLink, 'lan', true)!;
  const other = link();
  const second = pads.openPad(other, 'lan', '192.168.1.21', tv.code)!;
  const phone = link();
  const held = pads.openPad(phone, 'lan', '192.168.1.20', tv.code)!;
  assert.deepEqual(listed(tvLink), ['0 phone Phone 1', '1 phone Phone 2']);
  // Press A to take P4: B goes down to nothing, A takes it, once.
  pads.screenMessage(tv, tvLink, { type: 'claim', place: 3 });
  pads.padFrame(held, encodePad(state([1])));
  assert.equal(placed(phone), 1);
  pads.padFrame(held, encodePad(state([1, 0])));
  assert.equal(placed(phone), 3);
  assert.equal(tvLink.frames.at(-1)![0], 3);
  pads.padFrame(second, encodePad(state([0])));
  assert.deepEqual(listed(tvLink), ['0 phone Phone 1', '3 phone Phone 4']);
  // A claim on one screen takes nothing on another.
  const laptopLink = link();
  const laptop = pads.openScreen(laptopLink, 'lan', false)!;
  pads.screenMessage(laptop, laptopLink, { type: 'claim', place: 5 });
  pads.padFrame(second, encodePad(state([])));
  pads.padFrame(second, encodePad(state([0])));
  assert.equal(placed(other), 0);
  // A claim of a place the screen's own gamepad took, or older than 30 s, takes nothing.
  pads.screenMessage(tv, tvLink, { type: 'claim', place: 4 });
  pads.screenMessage(tv, tvLink, { type: 'local', places: [4] });
  pads.padFrame(second, encodePad(state([])));
  pads.padFrame(second, encodePad(state([0])));
  assert.equal(placed(other), 0);
  pads.screenMessage(tv, tvLink, { type: 'claim', place: 6 });
  now += CLAIM;
  pads.padFrame(held, encodePad(state([])));
  pads.padFrame(held, encodePad(state([0])));
  assert.equal(placed(phone), 3);
});
