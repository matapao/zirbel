// The lobby's cards on both hosts: an offered game's looks from its zirbel.json (core/game-looks.ts, host/looks.go)
// in /lobby/state, its cover picture at /lobby/covers/<release>, and the library's look and font beside the page.
// Its releases and the editor they are imported into are lobby-fixture.ts.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { hueOf } from '../packages/sdk/looks.ts';
import { hostsUnderTest } from './helpers.ts';
import { fixtures, PICTURE, PICTURED_LOOKS, startEditor } from './lobby-fixture.ts';

const hosts = hostsUnderTest();

async function json(base: string, method: string, path: string, body?: unknown) {
  const response = await fetch(base + path, {
    method,
    body: body === undefined ? null : JSON.stringify(body),
    headers: { origin: base, ...(body === undefined ? {} : { 'content-type': 'application/json' }) },
  });
  return { status: response.status, body: (await response.json()) as Record<string, unknown> };
}

for (const host of hosts) {
  test(host.name + " host lists an offered game's looks in its lobby and serves its cover picture", async (t) => {
    const data = fixtures(t);
    const { editor, player } = await startEditor(t, host.command, data.data, data.imports);
    for (const release of [data.pictured.id, data.alone.id])
      assert.equal((await json(editor, 'POST', '/api/lobby/offer', { release, offered: true })).status, 200);

    // The pictured game's hue and focus are its cover's; its madeBy isn't right, and is left out.
    const state = await json(player, 'GET', '/lobby/state');
    assert.deepEqual(state.body.games, [
      {
        release: data.alone.id,
        title: 'Alone',
        players: { min: 1, max: 1 },
        multiplayer: false,
        hue: hueOf(data.alone.game),
      },
      {
        release: data.pictured.id,
        title: 'Pictured',
        players: { min: 1, max: 1 },
        multiplayer: false,
        hue: 205,
        cover: 'cover.png',
        focus: [0.5, 0.62],
        ...PICTURED_LOOKS,
      },
    ]);

    const cover = await fetch(player + '/lobby/covers/' + data.pictured.id);
    assert.deepEqual(
      [cover.status, cover.headers.get('content-type'), cover.headers.get('cache-control')],
      [200, 'image/png', 'private, max-age=31536000, immutable'],
    );
    assert.deepEqual(Buffer.from(await cover.arrayBuffer()), PICTURE);
    const etag = cover.headers.get('etag') ?? '';
    assert.equal(
      (await fetch(player + '/lobby/covers/' + data.pictured.id, { headers: { 'if-none-match': etag } })).status,
      304,
    );
    for (const [release, message] of [
      [data.alone.id, 'That game has no cover.'],
      [data.shared.id, 'That game is not in the lobby.'],
      ['missing', 'That game is not in the lobby.'],
    ] as const) {
      const answer = await json(player, 'GET', '/lobby/covers/' + release);
      assert.deepEqual([answer.status, answer.body.error], [404, message], release);
    }
    assert.equal((await fetch(player + '/lobby/covers/Bad%20Id')).status, 404);

    // The library's look and the wordmark's font, as the build wrote them.
    for (const [file, type] of [
      ['library.css', 'text/css; charset=utf-8'],
      ['zirbel-address.woff2', 'font/woff2'],
    ] as const) {
      const served = await fetch(player + '/' + file);
      assert.deepEqual([served.status, served.headers.get('content-type')], [200, type], file);
      assert.deepEqual(Buffer.from(await served.arrayBuffer()), readFileSync('dist/web/' + file), file);
    }
  });
}
