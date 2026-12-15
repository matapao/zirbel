import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const REPO = join(import.meta.dirname, '..');

test("the WebApps app's privacy page says what its host keeps and where it runs, and links nowhere else", (t) => {
  const out = join(mkdtempSync(join(tmpdir(), 'zirbel-webapps-')), 'zirbel');
  t.after(() => rmSync(join(out, '..'), { recursive: true, force: true }));
  execFileSync(process.execPath, ['scripts/package-webapps.mjs', '--out', out, '--games', join(REPO, 'test/games')], {
    cwd: REPO,
    stdio: 'pipe',
  });
  assert.match(
    readFileSync(join(out, 'index.html'), 'utf8'),
    /<a class="privacy-link" href="privacy.html">Privacy<\/a>/,
  );
  const controller = readFileSync(join(out, 'pad/index.html'), 'utf8');
  assert.match(controller, /<script type="module" src="app.js"><\/script>/);
  assert.match(controller, /nomodule defer src="\/\.webapps\/rooms.legacy.js"[^]*nomodule defer src="app.legacy.js"/);
  const classic = readFileSync(join(out, 'pad/app.legacy.js'), 'utf8');
  assert.match(classic, /webappsRooms/);
  assert.doesNotMatch(classic, /\bimport\s*[(.]/);
  const page = readFileSync(join(out, 'privacy.html'), 'utf8');
  const text = page.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  for (const said of [
    'no accounts, no cookies, no tracking and no analytics',
    "held in the server's memory while it lasts, and is gone when it ends",
    'not even your network address',
    'Nothing about you is written to disk',
    'hosting providers in the European Union',
  ])
    assert.ok(text.includes(said), said);
  for (const gone of ['Fly.io', 'Scaleway', 'Amsterdam', 'keyed hash', 'zirbel.app'])
    assert.ok(!text.includes(gone), gone);
  assert.doesNotMatch(page, /<script|<iframe|<img/i);
  const outside = [...page.matchAll(/(?:href|src)="([^"]+)"/g)]
    .map((m) => m[1] ?? '')
    .filter((h) => /^[a-z]+:|^\/\//i.test(h));
  assert.deepEqual(outside, []);
});
