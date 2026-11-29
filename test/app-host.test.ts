// What a host that runs apps gives Zirbel (app-host.ts): its places and addresses read and checked, requests through its
// fronts taken as the browser sent them, the player listener's links on its front, and the playtests' modules from
// the owner's front. The hosted contract (app-host.contract.test.ts) runs both hosts so.
import assert from 'node:assert/strict';
import { createServer, type IncomingMessage } from 'node:http';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { Rooms } from '../packages/core/rooms.ts';
import { appHost, asSent, clientAddress } from '../packages/server/app-host.ts';
import { Players } from '../packages/server/hosting.ts';
import { AS_ROOT, Spaces } from '../packages/server/spaces.ts';
import { proxySpaces } from '../packages/server/spaces-proxy.ts';
import { fakeFront, freePorts, hostIdentity } from './fake-front.ts';
import { install, rights } from './helpers.ts';

const TOKEN = 'the-runs-proxy-token-0123456789';

/** What a host that runs apps gives Zirbel: its id and versions, its folders, both listeners and its proxy token. */
const HOST = {
  ...hostIdentity('/srv/host/apps/zirbel/0.1.0'),
  SKALET_APP_DATA: '/srv/host/app-data/zirbel',
  SKALET_APP_PRIVATE: '/home/ada/.config/host/apps/zirbel',
  SKALET_LISTEN_EDITOR: '127.0.0.1:41001',
  SKALET_URL_EDITOR: 'http://127.0.0.1:4110',
  SKALET_LISTEN_PLAYER: '127.0.0.1:41002',
  SKALET_URL_PLAYER: 'http://192.168.1.20:4111/',
  SKALET_PROXY_TOKEN: TOKEN,
};

test('on its own Zirbel has its own places, whatever of a host’s is set; a host’s word is read whole, and checked', () => {
  // Its own: ZIRBEL_DATA and ZIRBEL_ACCOUNT_DIR, else ~/.zirbel and its folder in the system's settings; nothing of a
  // host's without the host saying it started Zirbel.
  const own = appHost({});
  assert.deepEqual(own, {
    inHost: false,
    data: join(homedir(), '.zirbel'),
    account: own.account,
    exitWithStdin: false,
  });
  assert.match(own.account, /[/\\]Zirbel$/);
  const { SKALET_APP_ID: _, ...partial } = HOST;
  assert.deepEqual(
    appHost({
      ...partial,
      SKALET_SPACES: 'unix:/run/spaces.sock',
      ZIRBEL_DATA: '/srv/zirbel',
      ZIRBEL_ACCOUNT_DIR: '/srv/a',
    }),
    { inHost: false, data: '/srv/zirbel', account: '/srv/a', exitWithStdin: false },
  );
  // An empty variable is none, as ZIRBEL_* are.
  assert.equal(appHost({ ...HOST, SKALET_APP_ID: '' }).inHost, false);

  const given = appHost({
    ...HOST,
    SKALET_EXIT_WITH_STDIN: '1',
    SKALET_SPACES: 'unix:/run/host/spaces.sock',
    SKALET_SPACES_TOKEN: 'the-kernels-token-0123456789',
    CODEX_HOME: '/home/ada/.config/host/runtimes/codex',
    SKALET_CODEX_PATH: '/usr/local/bin/codex',
    SKALET_CLAUDE_PATH: '/usr/local/bin/claude',
    ZIRBEL_DATA: '/srv/zirbel',
    SKALET_SOMETHING_ELSE: 'not read',
  });
  assert.deepEqual(given, {
    inHost: true,
    data: '/srv/host/app-data/zirbel',
    account: '/home/ada/.config/host/apps/zirbel',
    editor: { host: '127.0.0.1', port: 41001, url: 'http://127.0.0.1:4110', hostname: '127.0.0.1', urlPort: 4110 },
    player: {
      host: '127.0.0.1',
      port: 41002,
      url: 'http://192.168.1.20:4111',
      hostname: '192.168.1.20',
      urlPort: 4111,
    },
    token: TOKEN,
    exitWithStdin: true,
    codex: { home: '/home/ada/.config/host/runtimes/codex', program: '/usr/local/bin/codex' },
    // A runtime comes with its folder, which the host hands over with its program.
    claude: undefined,
    spaces: { address: 'unix:/run/host/spaces.sock', token: 'the-kernels-token-0123456789' },
  });
  assert.equal(appHost({ ...HOST, SKALET_URL_PLAYER: 'http://[fd00::5]:4111' }).player?.hostname, '[fd00::5]');
  // Its kernel comes with both its socket and its token.
  assert.equal(appHost({ ...HOST, SKALET_SPACES: 'unix:/run/host/spaces.sock' }).spaces, undefined);
  for (const [name, value] of [
    ['SKALET_LISTEN_EDITOR', '0.0.0.0:4173'],
    ['SKALET_LISTEN_EDITOR', '127.0.0.1:65536'],
    ['SKALET_URL_PLAYER', 'https://192.168.1.20:4111'],
    ['SKALET_URL_PLAYER', 'http://ada:pw@192.168.1.20:4111'],
    ['SKALET_URL_PLAYER', 'http://192.168.1.20:4111/elsewhere'],
    ['SKALET_APP_DATA', 'relative/folder'],
    ['SKALET_PROXY_TOKEN', 'short'],
    ['SKALET_CLAUDE_PATH', 'claude'],
    ['SKALET_SPACES', 'tcp:10.0.0.1:4000'],
    ['SKALET_APP_ID', 'Not An Id'],
    // Every one it always gives is needed.
    ['SKALET_URL_EDITOR', ''],
    ['SKALET_APP_VERSION', ''],
    ['SKALET_PROXY_TOKEN', ''],
  ] as const)
    assert.throws(
      () => appHost({ ...HOST, [name]: value }),
      { message: "Zirbel can't use " + name + ' as its host gave it.' },
      name + '=' + value,
    );
});

/** A request as a listener got it: its headers and where its connection came from. */
const request = (headers: Record<string, string>) =>
  ({ headers: { ...headers }, socket: { remoteAddress: '127.0.0.1' } }) as unknown as IncomingMessage;

test('a request through the host’s front is taken as the browser sent it; any other as it came', () => {
  const backend = new URL('http://127.0.0.1:41002/lobby/state?x=1');
  const front = {
    host: '127.0.0.1:41002',
    origin: 'http://127.0.0.1:41002',
    'x-skalet-proxy': TOKEN,
    'x-forwarded-host': 'Guest.LAN:4111',
    'x-forwarded-for': '192.168.1.30',
  };
  const sent = request(front);
  const url = asSent(sent, backend, TOKEN);
  assert.equal(url.href, 'http://guest.lan:4111/lobby/state?x=1');
  assert.deepEqual(
    [sent.headers.host, sent.headers.origin, clientAddress(sent)],
    ['Guest.LAN:4111', 'http://guest.lan:4111', '192.168.1.30'],
  );
  // An origin of another page's stays as it came, to be refused.
  const foreign = request({ ...front, origin: 'http://evil.example' });
  asSent(foreign, backend, TOKEN);
  assert.equal(foreign.headers.origin, 'http://evil.example');
  // Without the run's token, or with headers no front sends, nothing changes.
  for (const [headers, token] of [
    [{ ...front, 'x-skalet-proxy': 'another-token-of-the-same-size' }, TOKEN],
    [{ ...front, 'x-skalet-proxy': 'short' }, TOKEN],
    [front, undefined],
    [{ ...front, 'x-forwarded-host': 'evil.example/path' }, TOKEN],
    [{ ...front, 'x-forwarded-for': 'somewhere' }, TOKEN],
  ] as const) {
    const as = request(headers);
    assert.equal(asSent(as, backend, token), backend);
    assert.deepEqual([as.headers.host, clientAddress(as)], ['127.0.0.1:41002', '127.0.0.1']);
  }
});

test('under a host the player listener is on its backend from the start, and its links on the host’s front', async (t) => {
  const { releases, projects } = install(t);
  const [backend = 0] = await freePorts(1);
  const hosted = (url: string) => {
    const front = new URL(url);
    return {
      host: '127.0.0.1',
      port: backend,
      url: front.origin,
      hostname: front.hostname,
      urlPort: Number(front.port),
    };
  };
  const players = new Players(new Rooms(), releases, {
    playerPort: 4174,
    lanHost: 'games.lan',
    hosted: { player: hosted('http://192.168.1.20:4111'), token: TOKEN },
  });
  t.after(() => players.close());
  await players.openLocal(0);
  await players.startLan();
  assert.equal(players.lanPort, backend);
  for (const [reached, link] of [
    ['192.168.1.30', 'http://192.168.1.30:4111/'],
    ['zirbel.local', 'http://192.168.1.20:4111/'],
    [undefined, 'http://192.168.1.20:4111/'],
    ['127.0.0.1', 'http://192.168.1.20:4111/'],
  ] as const)
    assert.equal(players.lobbyLink(reached), link, String(reached));
  const game = projects.createGame('Shared', { html: '<!doctype html><canvas></canvas>', maxPlayers: 2 });
  const release = releases.package(game.id, 'main', rights, false);
  const shared = await players.describe(players.rooms.create(release, false, 'lan'));
  assert.match(shared.link, /^http:\/\/192\.168\.1\.20:4111\/join\//);
  assert.match(shared.localLink, /^http:\/\/127\.0\.0\.1:4111\/join\//);
  assert.equal(shared.lan, true);
  // A host without an address on its network: its links are this device's alone.
  const alone = new Players(new Rooms(), releases, {
    playerPort: 0,
    hosted: { player: hosted('http://127.0.0.1:4111') },
  });
  assert.equal(alone.sharedHost(), undefined);
  assert.equal(alone.sharedHost('192.168.1.30'), '192.168.1.30');
});

test('as root Zirbel starts no kernel, which never runs as root, and says so once', async (t) => {
  const said = t.mock.method(console, 'error', () => {});
  const spaces = new Spaces({ binary: process.execPath, manifest: 'skalet.json', asRoot: true });
  await spaces.start();
  assert.equal(spaces.available, false);
  assert.equal(spaces.target, null);
  assert.deepEqual(
    said.mock.calls.map((call) => call.arguments),
    [[AS_ROOT]],
  );
  await spaces.stop();
});

test('under a host that runs the kernel, a listener no front serves gets its two modules from the owner’s front', async (t) => {
  const owner = await fakeFront(t, { backend: 1, token: TOKEN, audience: 'owner', listener: 'editor' });
  const spaces = (host?: { address: string; token: string }) =>
    new Spaces({ manifest: 'skalet.json', modules: owner.url, host });
  assert.equal(spaces().target, null);
  const route = spaces({ address: 'unix:/nowhere', token: 'the-kernels-token-0123456789' }).target;
  assert.deepEqual(route, { http: owner.url, token: '', modules: true });
  const listener = createServer((request, response) => proxySpaces(() => route, 'player', request, response));
  await new Promise<void>((resolve) => listener.listen(0, '127.0.0.1', resolve));
  t.after(() => listener.close());
  const address = listener.address();
  const base = 'http://127.0.0.1:' + (address && typeof address === 'object' ? address.port : 0);
  const module = await fetch(base + '/.skalet/net.js?v=1', { headers: { 'x-skalet-proxy': 'a clients own' } });
  assert.deepEqual([module.status, await module.text()], [200, 'export const front = "owner/.skalet/net.js";\n']);
  for (const [method, path] of [
    ['GET', '/.skalet/spaces/abcdefabcdef'],
    ['POST', '/.skalet/net.js'],
    ['GET', '/.skalet/app.json'],
  ] as const)
    assert.equal((await fetch(base + path, { method })).status, 503, method + ' ' + path);
});
