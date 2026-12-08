// One contract, two hosts: the LAN player listener of `--host-only` behind a proxy that ends TLS at a public https
// origin (--public-url). A request naming the public host is taken as sent there: its Origin checked against the
// public origin, its links and game page on it, and its address the one the proxy names in the header
// --client-address-header names. The lobby's link for other devices and a shared room's link are the public URL's, and
// any other request is checked as before.
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { request } from 'node:http';
import { join } from 'node:path';
import { test } from 'node:test';
import { freePorts } from './fake-front.ts';
import { hostsUnderTest } from './helpers.ts';
import { exitOf, fixtures, startHost } from './host-fixture.ts';

const PUBLIC = 'https://games.example';
type Answer = { status: number; text: string };

/** A request to the listener on loopback, as the proxy passes it on: the Host and headers given. */
function send(
  port: number,
  path: string,
  { host = 'games.example', json, headers = {} }: { host?: string; json?: unknown; headers?: Record<string, string> },
) {
  return new Promise<Answer>((resolve, reject) => {
    const body = json === undefined ? undefined : JSON.stringify(json);
    const sent = request(
      {
        host: '127.0.0.1',
        port,
        path,
        method: body === undefined ? 'GET' : 'POST',
        headers: { host, ...(body === undefined ? {} : { 'content-type': 'application/json' }), ...headers },
      },
      (response) => {
        let text = '';
        response.on('data', (chunk: Buffer) => (text += chunk.toString('utf8')));
        response.on('end', () => resolve({ status: response.statusCode ?? 0, text }));
      },
    );
    sent.on('error', reject).end(body);
  });
}

for (const host of hostsUnderTest()) {
  test(host.name + ' host takes requests to its public URL as sent there, and links to it', async (t) => {
    const data = fixtures(t);
    const folder = join(data.root, 'data');
    mkdirSync(folder, { recursive: true });
    writeFileSync(join(folder, 'lobby.json'), JSON.stringify({ version: 1, offered: [data.built.id] }));
    const [port = 0] = await freePorts(1);
    const started = await startHost(t, host.command, [
      '--lan',
      '--player-port',
      String(port),
      '--public-url',
      PUBLIC,
      '--client-address-header',
      'Fly-Client-IP',
      '--data',
      folder,
      '--import',
      data.built.file,
      '--import',
      data.shared.file,
      '--release',
      data.shared.id,
    ]);
    // A shared room's link is on the public origin, and so is the lobby's for other devices (the TV page's QR codes).
    const room = started.rooms[0]!;
    assert.match(room.link, /^https:\/\/games\.example\/join\/[a-z0-9]+#/);
    const state = await send(port, '/lobby/state', {});
    assert.equal(state.status, 200);
    assert.equal(JSON.parse(state.text).link, PUBLIC + '/');
    // A request not naming the public host is checked as before.
    assert.equal((await send(port, '/lobby/state', { host: '127.0.0.1:' + port })).status, 200);
    assert.equal((await send(port, '/lobby/state', { host: 'games.example:' + port })).status, 403);
    assert.equal((await send(port, '/lobby/state', { host: 'evil.example' })).status, 403);
    assert.equal((await send(port, '//evil.example/lobby/state', {})).status, 400);

    // A session started from the public origin: its link is there; another origin is refused.
    const start = (forwarded: string, origin = PUBLIC) =>
      send(port, '/lobby/sessions', {
        json: { release: data.built.id, name: 'P' },
        headers: { origin, 'fly-client-ip': forwarded },
      });
    const first = await start('203.0.113.1');
    assert.equal(first.status, 201);
    assert.match(JSON.parse(first.text).link, /^https:\/\/games\.example\/join\/[a-z0-9]+#seat=/);
    assert.equal((await start('203.0.113.1', 'https://evil.example')).status, 403);
    // Each address is the one the proxy names: three sessions each, the fourth refused, another address's taken.
    assert.equal((await start('203.0.113.1')).status, 201);
    assert.equal((await start('203.0.113.1')).status, 201);
    assert.equal((await start('203.0.113.1')).status, 429);
    assert.equal((await start('203.0.113.2')).status, 201);

    // The game page names its runtime on the public origin, so an https page loads it.
    const [roomId, invite] = room.link.split('/join/')[1]!.split('#') as [string, string];
    const info = await send(port, '/rooms/' + roomId + '/info', { headers: { authorization: 'Bearer ' + invite } });
    assert.equal(info.status, 200);
    const page = await send(port, (JSON.parse(info.text) as { gameUrl: string }).gameUrl, {});
    assert.equal(page.status, 200);
    assert.ok(page.text.includes(PUBLIC + '/runtime/' + roomId + '/'));
  });

  test(
    host.name + ' host refuses a public URL that is no https origin, without --lan, or a header without one',
    async (t) => {
      const data = join(fixtures(t).root, 'data');
      const plain = await exitOf(host.command, ['--lan', '--public-url', 'http://games.example', '--data', data]);
      assert.equal(plain.code, 1);
      assert.match(plain.errors, /public URL must be an https origin/i);
      const path = await exitOf(host.command, ['--lan', '--public-url', PUBLIC + '/play', '--data', data]);
      assert.equal(path.code, 1);
      assert.match(path.errors, /public URL must be an https origin/i);
      const alone = await exitOf(host.command, ['--public-url', PUBLIC, '--data', data]);
      assert.equal(alone.code, 1);
      assert.match(alone.errors, /start the host with --lan/i);
      const header = await exitOf(host.command, ['--lan', '--client-address-header', 'Fly-Client-IP', '--data', data]);
      assert.equal(header.code, 1);
      assert.match(header.errors, /give a public URL/i);
    },
  );
}
