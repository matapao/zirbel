import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { test } from 'node:test';

const REPO = resolve(import.meta.dirname, '..');
const source = JSON.parse(readFileSync(join(REPO, 'packages/static/skalet.json'), 'utf8'));

/** Packages the static app with the test games into a folder of its own, and returns its manifest. */
function packaged(t: { after: (done: () => void) => void }, ...args: string[]) {
  const out = mkdtempSync(join(tmpdir(), 'zirbel-package-'));
  t.after(() => rmSync(out, { recursive: true, force: true }));
  execFileSync(
    process.execPath,
    ['scripts/package-skalet.mjs', '--out', out, '--games', join(REPO, 'test/games'), ...args],
    { cwd: REPO, stdio: 'pipe' },
  );
  return JSON.parse(readFileSync(join(out, 'package/skalet.json'), 'utf8'));
}

test('the static package has the manifest as written, with no controller path of its own', (t) => {
  assert.deepEqual(packaged(t), source);
});

test('--controller gives the controller page the path named, in the manifest alone', (t) => {
  const manifest = packaged(t, '--controller', '/pad');
  assert.equal(manifest.spaces.controller, '/pad');
  delete manifest.spaces.controller;
  assert.deepEqual(manifest, source);
});

test("--controller refuses anything but a plain path of the app's, before it writes a file", () => {
  for (const path of ['pad', '/', '/pad/', '/.skalet/pad', '/a/../b', '/pad?x', '/p%61d'])
    assert.throws(
      () =>
        execFileSync(
          process.execPath,
          ['scripts/package-skalet.mjs', '--out', join(tmpdir(), 'unused'), '--controller', path],
          {
            cwd: REPO,
            stdio: 'pipe',
          },
        ),
      /is no path such as \/pad/,
      path,
    );
});

test('the library links a privacy page that says what is kept, loads nothing and runs no script', (t) => {
  const out = mkdtempSync(join(tmpdir(), 'zirbel-package-'));
  t.after(() => rmSync(out, { recursive: true, force: true }));
  execFileSync(process.execPath, ['scripts/package-skalet.mjs', '--out', out, '--games', join(REPO, 'test/games')], {
    cwd: REPO,
    stdio: 'pipe',
  });
  const web = join(out, 'package/web');
  assert.match(
    readFileSync(join(web, 'index.html'), 'utf8'),
    /<a class="privacy-link" href="privacy.html">Privacy<\/a>/,
  );
  const page = readFileSync(join(web, 'privacy.html'), 'utf8');
  const text = page.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  for (const said of [
    'no accounts, no cookies, no tracking and no analytics',
    'Players are only P1, P2',
    "Games' saves stay in your browser, and on this site they aren't kept at all",
    "held in the server's memory while it lasts, and is gone when it ends",
    'one-way keyed hash of the network address',
    'only while that session is open',
    'Nothing about you is written to disk',
    'hosted by Fly.io',
    'short-lived edge logs',
  ])
    assert.ok(text.includes(said), said);
  assert.doesNotMatch(page, /<script|<iframe|<img|https?:\/\//i);
  for (const [, href] of page.matchAll(/(?:href|src)="([^"]+)"/g))
    assert.doesNotMatch(href ?? '', /^[a-z]+:|^\/\//i, String(href));
});
