// The editor's cards on both hosts: a game's looks from its main branch's zirbel.json (core/game-looks.ts,
// host/looks.go) at /api/projects/<id>/looks, its cover picture at /cover, and the library's look in workspace.css
// with its font beside it.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { hueOf } from '../packages/sdk/looks.ts';
import { hostsUnderTest, tempDir } from './helpers.ts';
import { PICTURE, PICTURED_LOOKS, startEditor } from './lobby-fixture.ts';

const hosts = hostsUnderTest();
const file = (data: string | Buffer) => Buffer.from(data).toString('base64');

for (const host of hosts) {
  test(host.name + " host gives a game's looks and cover picture to the editor's library", async (t) => {
    const { editor } = await startEditor(t, host.command, join(tempDir(t, 'zirbel-cards-'), 'data'), []);
    const call = async (method: string, path: string, body?: unknown) => {
      const response = await fetch(editor + path, {
        method,
        body: body === undefined ? null : JSON.stringify(body),
        headers: { origin: editor, ...(body === undefined ? {} : { 'content-type': 'application/json' }) },
      });
      return { status: response.status, body: (await response.json()) as Record<string, unknown> };
    };
    const madeBy = { name: 'Ada', url: 'https://example.com/ada' };
    const described = { ...PICTURED_LOOKS, cover: { hue: 205, focus: [0.5, 0.62] }, madeBy };
    const pictured = await call('POST', '/api/projects/import-game', {
      title: 'Pictured',
      files: {
        'index.html': file('<!doctype html><canvas></canvas>'),
        'zirbel.json': file(JSON.stringify(described)),
        'cover.png': file(PICTURE),
      },
    });
    const plain = await call('POST', '/api/projects', { title: 'Plain' });
    assert.deepEqual([pictured.status, plain.status], [201, 201]);
    const [picturedId, plainId] = [String(pictured.body.id), String(plain.body.id)];

    // The pictured game's hue and focus are its cover's; the plain game's hue is its id's.
    assert.deepEqual(await call('GET', '/api/projects/' + picturedId + '/looks'), {
      status: 200,
      body: { hue: 205, cover: 'cover.png', focus: [0.5, 0.62], ...PICTURED_LOOKS, madeBy },
    });
    assert.deepEqual(await call('GET', '/api/projects/' + plainId + '/looks'), {
      status: 200,
      body: { hue: hueOf(plainId) },
    });

    const cover = await fetch(editor + '/api/projects/' + picturedId + '/cover');
    assert.deepEqual(
      [cover.status, cover.headers.get('content-type'), cover.headers.get('cache-control')],
      [200, 'image/png', 'no-store'],
    );
    assert.deepEqual(Buffer.from(await cover.arrayBuffer()), PICTURE);
    const none = await call('GET', '/api/projects/' + plainId + '/cover');
    assert.deepEqual([none.status, none.body.error], [404, 'That game has no cover.']);
    assert.equal((await call('GET', '/api/projects/00000000-0000-4000-8000-000000000000/looks')).status, 404);

    // The library's look is in the editor's stylesheet, its font beside it as the build wrote it.
    assert.match(await (await fetch(editor + '/workspace.css')).text(), /\.cart-play/);
    const font = await fetch(editor + '/zirbel-address.woff2');
    assert.deepEqual([font.status, font.headers.get('content-type')], [200, 'font/woff2']);
    assert.deepEqual(Buffer.from(await font.arrayBuffer()), readFileSync('dist/web/zirbel-address.woff2'));
  });
}
