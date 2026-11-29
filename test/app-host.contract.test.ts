// Zirbel as an app of a host that runs apps, on both hosts: started with the environment such a host gives (its data
// and private folders, its listeners' backends and fronts, its proxy token, its spaces kernel, its stdin held), behind
// fake fronts like the host's (fake-front.ts). Its listeners are open on the backends at once and answer their health;
// links name the host a request came through the player's front by, and the host's player address when made elsewhere;
// the fronts answer /.skalet/* and the host's kernel is the one, so Zirbel runs none; it ends when its stdin does. On
// its own it runs as the other contracts hold it.
import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { existsSync } from 'node:fs';
import { request as outbound } from 'node:http';
import { devNull } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { test, type TestContext } from 'node:test';
import { promisify } from 'node:util';
import WebSocket from 'ws';
import { fakeFront, freePorts, hostIdentity } from './fake-front.ts';
import { FAKE_SPACES, hostsUnderTest, launch, stopHost, tempDir } from './helpers.ts';
import { fixtures } from './host-fixture.ts';
import { kernelOf } from './spaces-fixtures.ts';

const run = promisify(execFile);

type Answer = { status: number; body: unknown; headers: Record<string, string | string[] | undefined> };
/** A request to base on the host name host (as a browser that reached it by that name sends it), from from. */
function via(
  base: string,
  path: string,
  {
    host,
    method = 'GET',
    json,
    headers = {},
  }: { host?: string; method?: string; json?: unknown; headers?: Record<string, string> } = {},
) {
  const url = new URL(base);
  return new Promise<Answer>((resolve, reject) => {
    const sent = outbound(
      {
        host: url.hostname,
        port: url.port,
        method,
        path,
        headers: {
          ...(host ? { host } : {}),
          ...(json === undefined ? {} : { 'content-type': 'application/json' }),
          ...headers,
        },
      },
      (response) => {
        const chunks: Buffer[] = [];
        response.on('data', (chunk: Buffer) => chunks.push(chunk));
        response.on('end', () => {
          const text = Buffer.concat(chunks).toString('utf8');
          let body: unknown = text;
          try {
            body = JSON.parse(text);
          } catch {
            /* a page */
          }
          resolve({ status: response.statusCode ?? 0, body, headers: response.headers });
        });
      },
    );
    sent.on('error', reject);
    sent.end(json === undefined ? undefined : JSON.stringify(json));
  });
}

/** The spaces kernel a host gives its apps: the fake, its socket and token for the environment. */
async function hostsKernel(t: TestContext) {
  const given = spawn(process.execPath, [FAKE_SPACES, 'spaces', '--manifest', 'skalet.json'], {
    stdio: ['pipe', 'pipe', 'inherit'],
  });
  t.after(() => stopHost(given));
  return JSON.parse(
    await new Promise<string>((resolve) => createInterface({ input: given.stdout }).once('line', resolve)),
  ) as { socket: string; token: string };
}

/** The environment a host gives Zirbel, with fronts for its two listeners and its own kernel. */
async function hostedEnvironment(t: TestContext) {
  const place = tempDir(t, 'zirbel-hosted-');
  const kernel = await hostsKernel(t);
  const token = randomBytes(24).toString('base64url');
  const [editor = 0, player = 0] = await freePorts(2);
  const owner = await fakeFront(t, { backend: editor, token, audience: 'owner', listener: 'editor' });
  const lan = await fakeFront(t, { backend: player, token, audience: 'lan', listener: 'player' });
  const env = {
    ...hostIdentity(join(place, 'app')),
    SKALET_APP_DATA: join(place, 'app-data'),
    SKALET_APP_PRIVATE: join(place, 'private'),
    SKALET_LISTEN_EDITOR: '127.0.0.1:' + editor,
    SKALET_URL_EDITOR: owner.url,
    SKALET_LISTEN_PLAYER: '127.0.0.1:' + player,
    // The host's address on its network at the service's start, which no test reaches: links name it.
    SKALET_URL_PLAYER: 'http://192.168.77.5:' + lan.port,
    SKALET_PROXY_TOKEN: token,
    SKALET_EXIT_WITH_STDIN: '1',
    SKALET_SPACES: kernel.socket,
    SKALET_SPACES_TOKEN: kernel.token,
    CODEX_HOME: join(place, 'codex'),
    CLAUDE_CONFIG_DIR: join(place, 'claude'),
    // Zirbel's own places, which the host's win over.
    ZIRBEL_DATA: join(place, 'zirbel-data'),
    ZIRBEL_ACCOUNT_DIR: join(place, 'zirbel-account'),
  };
  return { env, owner, lan, editor, player };
}

for (const host of hostsUnderTest()) {
  test(
    host.name + " host as a host's app: its places, its listeners on the backends, links by the host's front",
    async (t) => {
      const data = fixtures(t);
      const { env, owner, lan, editor, player } = await hostedEnvironment(t);
      const rooms: { id: string; link: string; localLink: string; lan: boolean }[] = [];
      const { child, ready } = launch(
        t,
        host.command,
        ['--import', data.shared.file, '--release', data.shared.id],
        (line) => {
          if (typeof line.editor === 'string') return line as { editor: string; data: string };
          if (typeof line.link === 'string') rooms.push(line as unknown as (typeof rooms)[number]);
          return undefined;
        },
        env,
      );
      const started = await ready;
      // Its places are the host's, and its listeners are on the backends the host gave, answering their health at once.
      assert.equal(started.data, env.SKALET_APP_DATA);
      assert.equal(started.editor, 'http://127.0.0.1:' + editor);
      assert.equal((await via('http://127.0.0.1:' + editor, '/api/health')).status, 200);
      assert.deepEqual((await via('http://127.0.0.1:' + player, '/health')).body, { status: 'ok', role: 'player' });
      if (host.name === 'node')
        assert.ok(existsSync(join(env.SKALET_APP_PRIVATE, 'turns')), 'its threads are in the host’s folder');
      assert.equal(existsSync(env.ZIRBEL_DATA), false);
      // The host's kernel is the one: Zirbel runs none.
      assert.equal(kernelOf(child.pid!), undefined);

      // The room it opened at start is the network's, and its links, made outside any request, are the host's address.
      const room = rooms[0];
      assert.ok(room);
      assert.match(room.link, new RegExp('^http://192\\.168\\.77\\.5:' + lan.port + '/join/' + room.id + '#'));
      assert.match(room.localLink, new RegExp('^http://127\\.0\\.0\\.1:' + lan.port + '/join/' + room.id + '#'));
      assert.equal(room.lan, true);
      const invite = room.link.split('#')[1] ?? '';

      // Through the owner's front: the editor, as the browser that reached the front sent it.
      const ownerOrigin = { origin: owner.url };
      const lobby = await via(owner.url, '/api/lobby');
      assert.equal((lobby.body as { link: string }).link, 'http://192.168.77.5:' + lan.port + '/');
      const offered = await via(owner.url, '/api/lobby/offer', {
        method: 'POST',
        json: { release: data.shared.id, offered: true },
        headers: ownerOrigin,
      });
      assert.equal(offered.status, 200, JSON.stringify(offered.body));
      const project = await via(owner.url, '/api/projects', {
        method: 'POST',
        json: { title: 'Hosted' },
        headers: ownerOrigin,
      });
      const { id } = project.body as { id: string };
      const clone = (await via(owner.url, '/api/projects/' + id + '/clone')).body as { url: string };
      assert.equal(clone.url, owner.url + '/git/' + id + '.git');
      // git reaches it through the front too (the front runs in this process, so git runs beside it, not in its way).
      const listed = await run('git', ['ls-remote', clone.url], {
        env: {
          PATH: process.env.PATH ?? '',
          GIT_CONFIG_NOSYSTEM: '1',
          GIT_CONFIG_GLOBAL: devNull,
          GIT_TERMINAL_PROMPT: '0',
        },
      });
      assert.match(listed.stdout, /refs\/heads\/main/);
      // The editor's page lets the player listener's playtests be framed by the front it is on.
      const solo = (
        await via(owner.url, '/api/releases/' + data.shared.id + '/play', {
          method: 'POST',
          json: {},
          headers: ownerOrigin,
        })
      ).body as { link: string };
      const playtest = await via(new URL(solo.link).origin, new URL(solo.link).pathname);
      assert.ok(
        String(playtest.headers['content-security-policy']).includes(owner.url),
        'the editor’s front frames it',
      );
      // Its playtests' listener, which no front serves, has the kernel's modules from the owner's front, and nothing else.
      const playtests = new URL(solo.link).origin;
      assert.equal((await via(playtests, '/.skalet/net.js')).body, 'export const front = "owner/.skalet/net.js";\n');
      assert.equal((await via(playtests, '/.skalet/spaces/abcdefabcdef')).status, 503);

      // Through the player's front, by the host a guest reached it by: the lobby's links and pages name that host.
      const guest = '10.0.0.7:' + lan.port;
      const asGuest = (path: string, options: Parameters<typeof via>[2] = {}) =>
        via(lan.url, path, {
          host: guest,
          ...options,
          headers: { origin: 'http://' + guest, 'x-test-from': '10.0.0.7', ...options.headers },
        });
      assert.equal(((await asGuest('/lobby/state')).body as { link: string }).link, 'http://' + guest + '/');
      // A name another device can't always open gives the host's own address.
      const named = await via(lan.url, '/lobby/state', { host: 'zirbel.local:' + lan.port });
      assert.equal((named.body as { link: string }).link, 'http://192.168.77.5:' + lan.port + '/');
      const session = await asGuest('/lobby/sessions', {
        method: 'POST',
        json: { release: data.shared.id, name: 'Ada' },
      });
      assert.equal(session.status, 201, JSON.stringify(session.body));
      assert.match(
        (session.body as { link: string }).link,
        new RegExp('^http://10\\.0\\.0\\.7:' + lan.port + '/join/[a-f0-9]+#seat='),
      );
      // Wrong codes are counted by the guest's own address, not the front's.
      const wrong = (session.body as { code: string }).code === 'ZZZZ' ? 'YYYY' : 'ZZZZ';
      for (let i = 0; i < 10; i++) await asGuest('/lobby/join', { method: 'POST', json: { code: wrong, name: 'Mal' } });
      assert.equal((await asGuest('/lobby/join', { method: 'POST', json: { code: wrong, name: 'Mal' } })).status, 429);
      const other = await asGuest('/lobby/join', {
        method: 'POST',
        json: { code: wrong, name: 'Bo' },
        headers: { 'x-test-from': '10.0.0.8' },
      });
      assert.equal(other.status, 404);
      // The game's page and its policy name the host the guest came by.
      const info = (await asGuest('/rooms/' + room.id + '/info', { headers: { authorization: 'Bearer ' + invite } }))
        .body as {
        gameUrl: string;
      };
      const page = await asGuest(info.gameUrl);
      assert.equal(page.status, 200);
      assert.ok(
        String(page.headers['content-security-policy']).includes('http://' + guest + '/runtime/' + room.id + '/'),
      );
      assert.equal(
        (await asGuest('/rooms/' + room.id + '/info', { headers: { authorization: 'Bearer ' + invite } })).status,
        200,
      );
      // A room's socket through the front.
      const opened = await new Promise<boolean>((resolve) => {
        const ws = new WebSocket(lan.url.replace('http', 'ws') + '/rooms/' + room.id + '/socket', { origin: lan.url });
        ws.once('open', () => {
          ws.close();
          resolve(true);
        });
        ws.once('error', () => resolve(false));
      });
      assert.equal(opened, true);
      // A request straight to a backend, without the front's token, is taken as it came: no forwarded host is believed.
      const straight = await via('http://127.0.0.1:' + player, '/lobby/state', {
        headers: {
          'x-forwarded-host': 'evil.example',
          'x-forwarded-for': '10.9.9.9',
          'x-skalet-proxy': 'not-the-token-at-all',
        },
      });
      assert.equal((straight.body as { link: string }).link, 'http://192.168.77.5:' + lan.port + '/');
      // Zirbel's own /.skalet proxy has no kernel to pass to: the fronts answer those paths.
      assert.equal((await via('http://127.0.0.1:' + player, '/.skalet/spaces/abcdefabcdef')).status, 503);

      // It ends when the host closes its stdin.
      const exited = new Promise<number | null>((resolve) => child.once('exit', resolve));
      child.stdin.end();
      assert.equal(await exited, 0);
    },
  );

  test(host.name + " host refuses what a host gives that it can't use", async (t) => {
    const place = tempDir(t, 'zirbel-hosted-refused-');
    // What a host always gives, each case with one thing wrong or missing.
    const given = {
      ...hostIdentity(join(place, 'app')),
      SKALET_APP_DATA: join(place, 'app-data'),
      SKALET_APP_PRIVATE: join(place, 'private'),
      SKALET_LISTEN_EDITOR: '127.0.0.1:41001',
      SKALET_URL_EDITOR: 'http://127.0.0.1:41101',
      SKALET_LISTEN_PLAYER: '127.0.0.1:41002',
      SKALET_URL_PLAYER: 'http://127.0.0.1:41102',
      SKALET_PROXY_TOKEN: 'the-runs-proxy-token-0123456789',
    };
    for (const [env, name] of [
      [{ SKALET_LISTEN_EDITOR: '0.0.0.0:4173' }, 'SKALET_LISTEN_EDITOR'],
      [{ SKALET_URL_PLAYER: '' }, 'SKALET_URL_PLAYER'],
      [{ SKALET_APP_DATA: 'relative/data' }, 'SKALET_APP_DATA'],
      [{ SKALET_VERSION: '' }, 'SKALET_VERSION'],
    ] as const) {
      const child = spawn(host.command[0]!, [...host.command.slice(1), '--host-only', '--player-port', '0'], {
        env: { ...process.env, ZIRBEL_DATA: join(place, 'data'), ...given, ...env },
      });
      let errors = '';
      child.stderr.on('data', (chunk: Buffer) => (errors += chunk.toString('utf8')));
      const code = await new Promise<number | null>((resolve) => child.once('exit', resolve));
      assert.equal(code, 1);
      assert.match(errors, new RegExp("can't use " + name + ' as its host gave it', 'i'));
    }
  });
}
