// A screen's game's layouts, theme and pictures for its phones (packages/core/pad-controls.ts, routed by pads.ts), the
// input state a phone that draws one sends, and how phones join: a link's token, a typed code that lasts 10 minutes,
// and wrong codes counted per client and from everyone. The sockets themselves are pad-controls.contract.test.ts.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ALL_WRONG, CODE_LIFETIME, Pads } from '../packages/core/pads.ts';
import { LAYOUT_BYTES, padsControlsMessage, type PadsControlsMessage } from '../packages/sdk/pad-controls.ts';
import { padsPadMessage } from '../packages/sdk/contracts.ts';
import { link, placed } from './pads-fixtures.ts';

const fly = { right: [{ type: 'slider' as const, id: 'fly', axis: 'y' as const, knob: 'plane' }], title: 'Fly!' };
const jump = { right: [{ type: 'button' as const, id: 'a', label: 'Jump', size: 'l' as const }] };
const kinds = (phone: ReturnType<typeof link>, from = 0) => phone.texts.slice(from).map((message) => message.type);

function screenWithPhones(count = 2) {
  let now = 1_000_000;
  const pads = new Pads(() => now);
  const tv = link();
  const screen = pads.openScreen(tv, 'lan', false)!;
  const phones = Array.from({ length: count }, () => {
    const phone = link();
    return { phone, held: pads.openPad(phone, 'lan', '192.168.1.20', screen.code)! };
  });
  const ask = (message: PadsControlsMessage) => pads.screenControls(screen, tv, message.type, message);
  return { pads, tv, screen, phones, ask, later: (ms: number) => (now += ms) };
}

test('a layout goes to every phone or to one place’s, and a phone hears all of it as it comes and as it moves', () => {
  const { pads, tv, screen, phones, ask } = screenWithPhones();
  const [first, second] = phones.map(({ phone }) => phone) as [ReturnType<typeof link>, ReturnType<typeof link>];
  ask({ type: 'theme', theme: { accent: '#ff7a1a', ink: 'rgb(24, 48, 89)' }, texts: { ended: 'Ferdig' } });
  ask({ type: 'asset', key: 'plane', url: 'data:image/svg+xml,%3Csvg%3E%3C/svg%3E' });
  ask({ type: 'layout', layout: jump });
  for (const phone of [first, second]) assert.deepEqual(kinds(phone).slice(-3), ['theme', 'asset', 'layout']);
  assert.deepEqual(first.last('layout'), { type: 'layout', layout: jump });
  ask({ type: 'layout', layout: fly, place: 1 });
  assert.deepEqual(second.last('layout'), { type: 'layout', layout: fly });
  assert.deepEqual(first.last('layout'), { type: 'layout', layout: jump }, 'P1 keeps the one for every place');

  // A phone that comes hears the theme, the pictures and its place's layout, after its place.
  const third = link();
  pads.openPad(third, 'lan', '192.168.1.21', screen.code, 1);
  assert.equal(placed(third), 2);
  assert.deepEqual(kinds(third), ['pad', 'theme', 'asset', 'layout']);
  assert.deepEqual(third.last('layout'), { type: 'layout', layout: jump });
  // One that moves hears its new place's layout when it is another: P2's own, then none (an empty one) at P5 once the
  // layout for every place goes.
  const at = third.texts.length;
  pads.screenMessage(screen, tv, { type: 'move', from: 1, to: 2 });
  assert.deepEqual(second.last('layout'), { type: 'layout', layout: jump });
  assert.deepEqual(third.last('layout'), { type: 'layout', layout: fly });
  assert.deepEqual(kinds(third, at), ['pad', 'layout']);
  pads.screenMessage(screen, tv, { type: 'clear' });
  for (const phone of [first, second, third]) assert.deepEqual(phone.texts.at(-1), { type: 'clear' });
  const cleared = third.texts.length;
  pads.padMessage(phones[1]!.held, { type: 'place', place: 4 });
  assert.deepEqual(kinds(third, cleared), [], 'third stays');
  assert.deepEqual(kinds(second, second.texts.length - 1), ['pad'], 'no layout either side');
  pads.screenMessage(screen, tv, { type: 'clear' });
  assert.equal(first.texts.at(-1)?.type, 'clear', 'nothing to clear says nothing');
  assert.equal(first.texts.filter((message) => message.type === 'clear').length, 1);

  // A screen another page resumes has none of the old page's.
  ask({ type: 'layout', layout: fly, place: 0 });
  pads.screenGone(screen, tv, 1001);
  pads.openScreen(link(), 'lan', false, screen.resume);
  assert.deepEqual(first.texts.at(-1), { type: 'clear' });
});

test('a layout, theme or picture past its limits is refused whole, and the screen hears so', () => {
  const { tv, phones, ask, pads, screen } = screenWithPhones(1);
  const phone = phones[0]!.phone;
  ask({ type: 'layout', layout: jump });
  const before = phone.texts.length;
  // Measured in bytes, as sent: fewer characters than the limit, more bytes.
  const zone = (length: number) =>
    Array.from({ length }, (_, i) => ({ ...jump.right[0]!, id: 'b' + i, label: 'é'.repeat(100) }));
  const long = { left: zone(16), center: zone(16), right: zone(8) };
  assert.ok(padsControlsMessage.safeParse({ type: 'layout', layout: long }).success);
  assert.ok(JSON.stringify(long).length < LAYOUT_BYTES && Buffer.byteLength(JSON.stringify(long)) > LAYOUT_BYTES);
  ask({ type: 'layout', layout: long });
  assert.deepEqual(tv.texts.at(-1), { type: 'refused', what: 'layout' });
  // A message the contract refuses comes as none.
  pads.screenControls(screen, tv, 'theme');
  assert.deepEqual(tv.texts.at(-1), { type: 'refused', what: 'theme' });
  // Pictures: 128 KB of their messages, and 32 of them; one with a key replaces it.
  const picture = (key: string, size: number) =>
    ({ type: 'asset', key, url: 'data:image/png;base64,' + 'A'.repeat(size) }) as const;
  ask(picture('one', 60_000));
  ask(picture('two', 60_000));
  ask(picture('three', 20_000));
  assert.deepEqual(tv.texts.at(-1), { type: 'refused', what: 'asset' });
  ask(picture('two', 30_000));
  ask(picture('three', 20_000));
  assert.equal(phone.texts.filter((message) => message.type === 'asset').length, 4);
  const refusals = () => kinds(tv).filter((type) => type === 'refused').length;
  const refused = refusals();
  for (let i = 0; i < 29; i++) ask(picture('small' + i, 10));
  assert.equal(refusals(), refused, 'the 32nd');
  ask(picture('small', 10));
  assert.equal(refusals(), refused + 1, 'the 33rd');
  assert.equal(phone.texts.slice(before).filter((message) => message.type === 'layout').length, 0);
  // The contract: colours are CSS colours, pictures data:image/ URLs, and a theme's names are words.
  for (const refused of [
    { type: 'theme', theme: { background: 'linear-gradient(red, blue)' } },
    { type: 'theme', theme: { accent: 'url(https://example.com/x)' } },
    { type: 'theme', theme: { font: "'Fredoka', sans-serif" } },
    { type: 'theme', texts: { 'not-a-name': 'x' } },
    { type: 'asset', key: 'plane', url: 'https://example.com/plane.png' },
    { type: 'asset', key: 'plane', url: '/game/room/key/plane.png' },
    { type: 'asset', key: 'a/b', url: 'data:image/png;base64,AA' },
    { type: 'layout', layout: { top: [{ type: 'lever', id: 'x' }] } },
    { type: 'layout', layout: { image: 'https://example.com/x.png' } },
    { type: 'layout', layout: { title: 'x', style: 'color: red' } },
    { type: 'layout', layout: jump, place: 8 },
  ])
    assert.equal(padsControlsMessage.safeParse(refused).success, false, JSON.stringify(refused));
});

test('a phone’s input state goes to its screen with its place, and its place lets go of it as it goes or moves', () => {
  const { pads, tv, screen, phones } = screenWithPhones(2);
  const [{ held: first, phone: firstLink }, { held: second }] = phones as [(typeof phones)[0], (typeof phones)[0]];
  pads.padMessage(first, { type: 'input', s: { fly: 0.25, 'ls.x': -1 } });
  assert.deepEqual(tv.texts.at(-1), { type: 'input', place: 0, s: { fly: 0.25, 'ls.x': -1 } });
  pads.padMessage(second, { type: 'input', s: {} });
  assert.deepEqual(tv.texts.at(-1), { type: 'input', place: 1, s: {} });
  // It moves: its old place holds nothing.
  pads.padMessage(first, { type: 'input', s: { fly: 0.5 } });
  pads.padMessage(first, { type: 'place', place: 5 });
  assert.deepEqual(
    tv.texts.slice(-2).map((message) => message.type === 'input' && message),
    [{ type: 'input', place: 0, s: {} }, false],
  );
  // It goes: its place holds nothing, before the screen's list.
  pads.padMessage(first, { type: 'input', s: { fly: 0.75 } });
  pads.padGone(first);
  assert.deepEqual(tv.texts.slice(-2), [{ type: 'input', place: 5, s: {} }, tv.last('pads')]);
  assert.equal(firstLink.closed, undefined);
  // One that held nothing says nothing as it goes.
  const said = tv.texts.length;
  pads.padGone(second);
  assert.deepEqual(kinds(tv, said), ['pads']);
  // Its "a" going down takes a place the screen claims, as a frame's A does.
  const phone = link();
  const third = pads.openPad(phone, 'lan', '192.168.1.22', screen.code)!;
  pads.screenMessage(screen, tv, { type: 'claim', place: 6 });
  pads.padMessage(third, { type: 'input', s: { a: 1 } });
  assert.equal(placed(phone), 6);
  // The contract: finite numbers under keys of 1 to 40 characters, 64 at most.
  const many = Object.fromEntries(Array.from({ length: 65 }, (_, i) => ['k' + i, i]));
  for (const s of [{ '': 1 }, { ['x'.repeat(41)]: 1 }, { a: 'down' }, { a: Infinity }, many])
    assert.equal(padsPadMessage.safeParse({ type: 'input', s }).success, false);
  assert.ok(padsPadMessage.safeParse({ type: 'input', s: { ['x'.repeat(40)]: -0.5 } }).success);
});

test('a phone joins by its link’s token as well as by the code, which lasts 10 minutes, and rejoins by the token', () => {
  const { pads, tv, screen, later } = screenWithPhones(0);
  const byToken = link();
  assert.ok(pads.openPad(byToken, 'lan', '192.168.1.40', '', undefined, '', screen.token));
  assert.equal(byToken.last('pad')?.token, screen.token);
  assert.equal(
    pads.openPad(link(), 'local', '127.0.0.1', '', undefined, '', screen.token),
    undefined,
    'its listener’s',
  );
  const code = screen.code;
  later(CODE_LIFETIME - 1000);
  pads.sweep();
  assert.equal(screen.code, code);
  later(1000);
  pads.sweep();
  assert.notEqual(screen.code, code);
  assert.deepEqual(tv.texts.at(-1), {
    type: 'screen',
    id: screen.id,
    code: screen.code,
    token: screen.token,
    resume: screen.resume,
    box: false,
    tv: false,
  });
  const stale = link();
  assert.equal(pads.openPad(stale, 'lan', '192.168.1.40', code), undefined);
  assert.equal(stale.closed, 4404);
  assert.ok(pads.openPad(link(), 'lan', '192.168.1.40', screen.code));
  assert.ok(
    pads.openPad(link(), 'lan', '192.168.1.40', code, undefined, '', screen.token),
    'the token, whatever the code',
  );
});

test('wrong codes count per client, an IPv6 /64 as one, and typed codes stop for an hour after 100 from everyone', () => {
  const { pads, screen, later } = screenWithPhones(0);
  const wrong = screen.code === 'ZZZZ' ? 'YYYY' : 'ZZZZ';
  const tries = (address: string, input = wrong, token = '') => {
    const phone = link();
    pads.openPad(phone, 'lan', address, input, undefined, '', token);
    return phone.closed;
  };
  for (let i = 0; i < 10; i++) assert.equal(tries('2001:db8:1:2::' + (i + 1).toString(16)), 4404);
  assert.equal(tries('2001:db8:1:2:ffff::9', screen.code), 4429, 'the same /64');
  assert.equal(tries('2001:0db8:0001:0002:0:0:0:abc%eth0', screen.code), 4429, 'written otherwise');
  assert.equal(tries('2001:db8:1:3::1', screen.code), undefined, 'another /64');
  // A wrong token counts against its client, and not against everyone's typed codes.
  for (let i = 0; i < 10; i++) assert.equal(tries('10.0.0.1', '', 'x'.repeat(32)), 4404);
  assert.equal(tries('10.0.0.1', '', screen.token), 4429);
  later(60_000);
  // From everyone: 100 wrong typed codes an hour (10 counted above), from clients each under their own limit.
  for (let i = 0; i < ALL_WRONG - 10; i++) assert.equal(tries('10.1.' + Math.floor(i / 9) + '.' + (i % 9)), 4404);
  assert.equal(tries('10.2.0.1', screen.code), 4429);
  assert.equal(tries('10.2.0.1', '', screen.token), undefined, 'the token still joins');
  assert.equal(tries('127.0.0.1', screen.code), undefined, 'the host itself');
  later(3_600_000);
  assert.equal(tries('10.2.0.2', screen.code), undefined, 'the next hour');
});
