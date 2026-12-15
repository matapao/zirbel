import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { test, type TestContext } from 'node:test';
import { ControllerLink } from '../packages/runtime/controls/controller/client.ts';
import { followFrom, leaveFor } from '../packages/runtime/controls/controller/pages.ts';
import { keep } from '../packages/runtime/controls/session.ts';
import { connect } from '../packages/runtime/net/client.ts';
import { givenLink, pageLink } from '../packages/runtime/spaces/link.ts';
import { seatPairing } from '../packages/static/controls.ts';
import { playLink } from '../packages/static/space-link.ts';
import { spaces, SpaceError, type Space } from '../packages/webapps/spaces.ts';
import { env, type MessageEventLike, type PortLike, type WindowLike } from '../packages/runtime/spaces/env.ts';

const room = '0123456789ab';
const key = 'k'.repeat(43);
const address = 'https://play.test/apps/zirbel/pad/#space=' + room + '&invite=i';
const keyed = address + '&key=' + key;
const options = { listener: 'play' };

// A classic client already on the page. By default joins stop at their arguments.
function client(t: TestContext, supported?: boolean) {
  const opened: object[] = [];
  const joined: object[] = [];
  const events = new EventEmitter();
  const rooms = {
    sealed: supported === true,
    on: events.on.bind(events),
    send: t.mock.fn(),
    sendBytes: t.mock.fn((_bytes: Uint8Array) => true),
    state: t.mock.fn(),
    time: async () => ({ time: 0, rtt: 0 }),
    leave: async () => {},
    async open(o: object): Promise<object> {
      opened.push(o);
      return { room, invite: 'i', ...(supported ? { key } : {}) };
    },
    async join(o: object): Promise<object> {
      joined.push(o);
      throw new Error('test stop');
    },
    end: t.mock.fn(),
  };
  const connect = t.mock.fn(async () => rooms);
  Object.defineProperty(globalThis, 'webappsRooms', {
    configurable: true,
    value: { connect, ...(supported === undefined ? {} : { canSeal: () => supported }) },
  });
  t.after(() => Reflect.deleteProperty(globalThis, 'webappsRooms'));
  return { opened, joined, connect, rooms, events };
}

test('a room key follows the link through each page, in the same fragment as the invitation', () => {
  for (const link of [pageLink(keyed, '/game/pad/'), playLink(keyed, 'game')]) {
    const url = new URL(link);
    assert.equal(url.searchParams.has('key'), false);
    assert.equal(url.hash, '#join.space=' + room + '&join.invite=i&join.key=' + key);
    assert.equal(givenLink(link).key, key);
  }
  assert.equal(givenLink(address + '&join.key=' + key).key, null);
  assert.equal(givenLink('https://play.test/?key=' + key + '#space=' + room).key, null);
  assert.throws(() => givenLink(address + '&key='), /room key/);
});

test('a keyed pairing keeps its seat and key on the way to a custom controller and back', () => {
  const pairing = seatPairing({ pairing: { link: keyed, code: null } }, 3);
  const here = new URL(pairing?.link ?? '');
  const page = () => ({
    href: here.href,
    hash: here.hash,
    pathname: here.pathname,
    replace(url: string) {
      here.href = new URL(url, here).href;
    },
  });
  assert.ok(leaveFor({ page: '/game/pad/' }, page()));
  assert.equal(givenLink(here.href).key, key);
  assert.ok(followFrom(null, page()));
  assert.equal(here.hash, '#join.space=' + room + '&join.invite=i&join.seat=3&join.key=' + key);
});

test('a keyed display link stays in this tab for reload, never in device-wide storage', (t) => {
  const store = () => ({ getItem: () => null, setItem: t.mock.fn(), removeItem() {} });
  const stores = { session: store(), local: store(), now: () => 1 };
  const session = { space: room, link: keyed, code: null, at: 1 };
  keep(stores, 'play', session);
  assert.deepEqual(stores.session.setItem.mock.calls[0]?.arguments, ['zirbel.controls.play', JSON.stringify(session)]);
  assert.equal(stores.local.setItem.mock.callCount(), 0);
  keep(stores, 'play', { ...session, link: address });
  assert.equal(stores.local.setItem.mock.callCount(), 1);
});

test('controllers request an observer slot even while the display is gone', async (t) => {
  const { joined } = client(t, true);
  await new ControllerLink().connect(spaces, keyed);
  assert.deepEqual(joined, [{ room, key, invite: 'i', name: 'Guest', observer: true }]);
});

test('a keyed join rejects a client that failed to activate sealing', async (t) => {
  const { rooms } = client(t, true);
  rooms.sealed = false;
  t.mock.method(rooms, 'join', async () => ({ room }));
  await assert.rejects(spaces.join({ link: keyed }), { code: 'unsupported' });
  assert.equal(rooms.end.mock.callCount(), 1);
});

test('reconnecting uses the latest member states, including removals', async (t) => {
  const { rooms, events } = client(t, true);
  const you = { n: 1, name: 'A', connected: true };
  const other = { n: 2, name: 'B', connected: true };
  t.mock.method(rooms, 'join', async () => ({
    room,
    meta: { rules: 'shared-state-v1', binary: true },
    leader: 1,
    you,
    members: [
      { ...you, state: 0 },
      { ...other, state: 1 },
    ],
  }));
  const space = await spaces.join({ link: keyed, resume: false, binary: true });
  assert.deepEqual(space.state, { m1: 0, m2: 1 });
  const lane = space.binary;
  assert.ok(lane);
  events.emit('connection', { connected: false });
  lane.send(2, 1, new Uint8Array([3]));
  lane.stream(2, 2, new Uint8Array([4]));
  assert.equal(rooms.sendBytes.mock.callCount(), 0);
  events.emit('members', { members: [you, { ...other, state: 2 }], leader: 1 });
  assert.equal(space.status, 'connected');
  assert.deepEqual(space.state, { m2: 2 });
  assert.equal(lane.stats.dropped, 1);
  assert.equal(rooms.sendBytes.mock.callCount(), 1);
});

async function sealedGame(t: TestContext) {
  const { rooms, events } = client(t, true);
  const you = { n: 1, name: 'A', connected: true };
  t.mock.method(rooms, 'join', async () => ({
    room,
    meta: { rules: 'shared-state-v1', binary: true },
    leader: 1,
    you,
    members: [you],
  }));
  const space = await spaces.join({ link: keyed, resume: false, binary: true });
  const lane = space.binary;
  assert.ok(lane);
  return { space, lane, rooms, events };
}

test('sealed space limits include encryption and UTF-8 overhead before sending', async (t) => {
  const { space, lane, rooms } = await sealedGame(t);
  const rejected = t.mock.fn();
  space.on('rejected', rejected);
  space.act('界'.repeat(2048));
  await Promise.resolve();
  assert.equal(rejected.mock.callCount(), 1);
  assert.equal(rooms.state.mock.callCount(), 0);
  assert.deepEqual(space.state, {});
  space.act('界'.repeat(2000));
  assert.equal(rooms.state.mock.callCount(), 1);
  assert.throws(() => space.send('all', 1, 'a'.repeat(100 << 10)), RangeError);
  assert.throws(() => lane.send('all', 1, new Uint8Array(5 << 20)), RangeError);
  assert.equal(rooms.send.mock.callCount(), 0);
  assert.equal(rooms.sendBytes.mock.callCount(), 0);
});

test('a busy room retries reliable messages in order, even without reconnecting', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { rooms, lane, events } = await sealedGame(t);
  const sent: number[] = [];
  let busy = true;
  rooms.sendBytes.mock.mockImplementation((bytes) => {
    if (!busy) sent.push(...bytes);
    return !busy;
  });
  const data = new Uint8Array([1]);
  lane.send(2, 1, data);
  data[0] = 2;
  busy = false;
  lane.send(2, 1, data);
  t.mock.timers.tick(100);
  assert.deepEqual(sent, [1, 2]);
  busy = true;
  lane.send(2, 1, data);
  events.emit('closed', { reason: 'ended' });
  busy = false;
  t.mock.timers.tick(100);
  assert.deepEqual(sent, [1, 2]);
});

test('a disconnected binary lane refuses extra bytes and reports a full queue to the game frame', async (t) => {
  const { space, lane, events } = await sealedGame(t);
  const { game } = await framed(t, space);
  events.emit('connection', { connected: false });
  const block = new Uint8Array((4 << 20) - 31);
  for (let i = 0; i < 4; i++) lane.send(2, 1, block);
  const empty = new Uint8Array();
  assert.throws(() => lane.send(2, 1, empty), { code: 'unavailable' });
  const rejected = Promise.withResolvers<string>();
  game.on('rejected', (e) => rejected.resolve(e.code));
  game.binary?.send(2, 1, empty);
  assert.equal(await rejected.promise, 'unavailable');
  await game.leave();
});

test('the binary lane bounds even empty packets while reconnecting', async (t) => {
  const { lane, events } = await sealedGame(t);
  events.emit('connection', { connected: false });
  const empty = new Uint8Array();
  for (let i = 0; i < 2048; i++) lane.send(2, 1, empty);
  assert.throws(() => lane.send(2, 1, empty), { code: 'unavailable' });
});

test('a client with sealing opens once and hands the key to joins by invite, ticket or resume', async (t) => {
  const { opened, joined } = client(t, true);
  const { link } = await spaces.open(options);
  assert.equal(new URL(link).hash, new URL(keyed).hash);
  assert.equal(opened.length, 1);
  assert.equal(Reflect.get(opened[0] ?? {}, 'sealed'), true);
  await assert.rejects(spaces.join({ link }), /test stop/);
  await assert.rejects(spaces.join({ link: keyed.replace('invite=i', 'ticket=t') }), /test stop/);
  t.mock.method(env, 'storage', () => ({ getItem: () => 'r', removeItem() {} }));
  await assert.rejects(spaces.join({ link }), /test stop/);
  assert.deepEqual(joined, [
    { room, key, invite: 'i', name: 'Guest', observer: false },
    { room, key, ticket: 't', observer: false },
    { room, key, resume: 'r' },
    { room, key, invite: 'i', name: 'Guest', observer: false },
  ]);
});

for (const support of [undefined, false]) {
  test(
    'a client with sealing ' + (support === undefined ? 'absent' : 'disabled') + ' never receives a key',
    async (t) => {
      const { joined, connect } = client(t, support);
      await assert.rejects(spaces.join({ link: keyed }), { code: 'unsupported' });
      assert.equal(connect.mock.callCount(), 0);
      assert.deepEqual(joined, []);
      const { link } = await spaces.open(options);
      assert.equal(new URL(link).hash, new URL(address).hash);
      await assert.rejects(spaces.join({ link }), /test stop/);
      assert.deepEqual(joined, [{ room, invite: 'i', name: 'Guest', observer: false }]);
    },
  );
}

test('a client that advertises sealing cannot silently open an ordinary room', async (t) => {
  const { rooms } = client(t, true);
  const open = t.mock.method(rooms, 'open', async () => ({ room, invite: 'i' }));
  await assert.rejects(spaces.open(options), { code: 'unsupported' });
  open.mock.mockImplementation(async () => ({ room, invite: 'i', key: 'bad' }));
  await assert.rejects(spaces.open(options), { code: 'unsupported' });
  open.mock.mockImplementation(async () => {
    throw Object.assign(new Error('unavailable'), { code: 'unsupported' });
  });
  await assert.rejects(spaces.open(options), { code: 'unsupported' });
  assert.equal(open.mock.callCount(), 3);
});

test('a controller can measure payloads before browsers have TextEncoder', async (t) => {
  const saved = globalThis.TextEncoder;
  Reflect.deleteProperty(globalThis, 'TextEncoder');
  t.after(() => {
    globalThis.TextEncoder = saved;
  });
  const legacy = '../packages/runtime/spaces/checks.ts?legacy';
  const { utf8Length } = (await import(legacy)) as typeof import('../packages/runtime/spaces/checks.ts');
  const text = '⚽ Æ 😀';
  assert.equal(utf8Length(text), new saved().encode(text).length);
});

async function framed(t: TestContext, space: Space) {
  // Deliver only the window handshake here. The bridge and game use a real MessageChannel after that.
  let receive: (event: MessageEventLike) => void;
  const player: WindowLike = {
    addEventListener(_type, listener) {
      receive = listener;
    },
    removeEventListener() {},
    postMessage(data, _target, ports: PortLike[] = []) {
      receive({ data, ports, source: frame, origin: 'null' });
    },
  };
  const frame: WindowLike = { parent: player, postMessage() {} };
  const window = t.mock.method(env, 'window', () => player);
  const left = Promise.withResolvers<void>();
  t.after(
    spaces.bridge({ contentWindow: frame, getAttribute: () => 'allow-scripts' }, space, { onLeave: left.resolve }),
  );
  window.mock.mockImplementation(() => frame);
  const game = await spaces.join({ via: 'parent' });
  return { game, left };
}

test('a game in a sandboxed frame can play locally without a room or access to its parent’s credentials', async (t) => {
  const local = await spaces.join({ link: 'https://play.test/', rules: 'shared-state-v1', binary: true });
  const { game, left } = await framed(t, local);
  assert.equal(game.local, true);
  assert.deepEqual(game.member, local.member);
  await assert.rejects(game.proof(), { code: 'forbidden' });
  await assert.rejects(game.handover(), { code: 'forbidden' });
  assert.equal((await game.time()).rtt, 0);
  const state = Promise.withResolvers<unknown>();
  game.on('state', state.resolve);
  game.act({ score: 1 });
  assert.deepEqual(await state.promise, { [game.member.id]: { score: 1 } });
  const rejected = Promise.withResolvers<string>();
  game.on('rejected', (e) => rejected.resolve(e.code));
  game.act('x'.repeat(2049));
  assert.equal(await rejected.promise, 'invalid-action');
  assert.deepEqual((await game.resync()).state, local.state);
  const messages: unknown[] = [];
  game.on('message', (...args) => messages.push(args));
  game.send('leader', 4, 'go');
  const lane = game.binary;
  assert.ok(lane);
  lane.on('message', (...args) => messages.push(args));
  const data = new Uint8Array([7]);
  lane.send(1, 2, data);
  lane.stream('leader', 3, data);
  lane.flush();
  await game.time();
  assert.deepEqual(messages, [
    [1, 4, 'go'],
    [1, 2, data, true],
    [1, 3, data, false],
  ]);
  await game.leave();
  await left.promise;
  assert.equal(local.status, 'connected');
  await local.leave();
});

test('before joining, a full sender refuses only the new reliable message, including its loopback', async (t) => {
  const { space, rooms } = await sealedGame(t);
  const net = connect({ space, loopback: true });
  t.after(() => net.close());
  const local: number[] = [];
  net.on('message', (_from, channel, reader) => local.push(channel, reader.u8()));
  const joined = new Promise<void>((resolve) => net.on('open', () => resolve()));
  const block = new Uint8Array(1 << 20);
  net.send(2, 1, block);
  block[0] = 1;
  assert.throws(() => net.send(0, 2, 'x'), { code: 'unavailable' });
  assert.throws(() => net.stream(2, 2, new Uint8Array(1001)), { code: 'unavailable' });
  net.stream(2, 3, 'x');
  await joined;
  assert.equal(net.stats.dropped, 1);
  assert.deepEqual(local, []);
  assert.equal(rooms.sendBytes.mock.callCount(), 1);
  assert.equal(rooms.sendBytes.mock.calls[0]?.arguments[0][0], 0);
  net.send(0, 4, net.begin().u8(7));
  net.begin().u8(9);
  net.flush();
  assert.deepEqual(local, [4, 7]);
});

test('manual flush bounds empty messages and drops only unreliable overflow', async (t) => {
  const { space, rooms } = await sealedGame(t);
  const net = connect({ space, autoFlush: false, loopback: true });
  t.after(() => net.close());
  await new Promise<void>((resolve) => net.on('open', () => resolve()));
  for (const to of [2, 1]) {
    for (let i = 0; i < 2048; i++) net.send(to, 1);
    assert.throws(() => net.send(to, 1), { code: 'unavailable' });
    net.stream(to, 1);
    net.flush();
  }
  assert.equal(net.stats.dropped, 2);
  assert.equal(rooms.sendBytes.mock.callCount(), 2048);
  net.send(2, 1, new Uint8Array(net.maxMsg));
  net.flush();
  assert.equal(rooms.sendBytes.mock.callCount(), 2049);
});

test('manual flush retries a refused send and the following messages in order, once each', async (t) => {
  const { space, lane } = await sealedGame(t);
  const net = connect({ space, autoFlush: false });
  t.after(() => net.close());
  await new Promise<void>((resolve) => net.on('open', () => resolve()));
  const accepted: number[] = [];
  let busy = true;
  t.mock.method(lane, 'send', (_to: number, channel: number) => {
    if (channel === 2 && busy) throw new SpaceError('unavailable', 'busy');
    accepted.push(channel);
  });
  for (const channel of [1, 2, 3]) net.send(2, channel);
  assert.throws(() => net.flush(), { code: 'unavailable' });
  busy = false;
  net.send(2, 4);
  net.flush();
  net.flush();
  assert.deepEqual(accepted, [1, 2, 3, 4]);
});

for (const limit of ['messages', 'bytes']) {
  test('a returning frame learns of evicted ' + limit + ' before receiving what still fits', async (t) => {
    const { space, events } = await sealedGame(t);
    const { game, left } = await framed(t, space);
    await game.leave();
    await left.promise;
    const message = (d: number) => events.emit('message', { from: 2, channel: 3, data: { d } });
    const packet = (size: number, droppable = false) =>
      events.emit('bytes', { from: 2, channel: 4, bytes: new Uint8Array(size), droppable });
    if (limit === 'messages') {
      for (let i = 0; i < 1026; i++) message(i);
    } else {
      message(1);
      packet(4 << 20);
      packet(2);
    }
    packet(3, true);
    const next = await spaces.join({ via: 'parent' });
    const heard: unknown[] = [];
    next.on('rejected', (event) => heard.push([event.seq, event.code]));
    next.on('message', (_from, _channel, value) => heard.push(value));
    next.binary?.on('message', (_from, _channel, bytes) => heard.push(bytes.length));
    await next.time();
    const kept = limit === 'messages' ? Array.from({ length: 1024 }, (_, i) => i + 2) : [1, 2];
    assert.deepEqual(heard, [[0, 'unavailable'], ...kept]);
    await next.leave();
  });
}
