// Kattene Hopper (games/kattene-hopper), a three.js game for up to four, in two panes of the static player's split screen as
// pnpm test:skalet builds it, on the stub controls: two instances, each its own frame and WebGL context, that both load
// and draw, and start by the screen's keys in the focused pane alone. The game knows it plays in a pane (a frame that
// covers a part of the screen): its HUD keeps clear of the pane's back button. Its frame has no storage (it is
// sandboxed), and the game goes on without it, quietly; only the focused pane is heard.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { chromium } from 'playwright';
import { serveSkalet } from './skalet-serve.mjs';

const ROOT = 'dist-skalet-test/package';
if (!existsSync(ROOT + '/skalet.json')) throw new Error('Build the test package first: pnpm test:skalet.');
// WebGL on the GPU where Chromium headless can have it (macOS, by Metal); elsewhere SwiftShader, slower.
const GPU = process.platform === 'darwin' ? ['--use-angle=metal', '--ignore-gpu-blocklist'] : [];
const LOAD = 120_000;

const pane = (page, k) => page.locator(`.pane[data-place="${k}"]`);
const frameOf = async (page, k) =>
  (await pane(page, k).locator('.game-frame').elementHandle({ timeout: LOAD }))?.contentFrame();
/** Pane k's game once it has loaded: its loading screen gone, its title shown. */
async function loaded(page, k) {
  const until = Date.now() + LOAD;
  for (;;) {
    const frame = await frameOf(page, k);
    const done = await frame
      ?.evaluate(() => document.getElementById('loading')?.hidden && !document.getElementById('title')?.hidden)
      .catch(() => false);
    if (frame && done) return frame;
    if (Date.now() > until) throw new Error(`P${k}'s Kattene Hopper never loaded.`);
    await page.waitForTimeout(250);
  }
}
/**
 * What the game drew in its last frame: its canvas's size and the colours of a small copy of it, taken in the frame
 * after the game's own (its drawing buffer is not kept, so it is read before the frame is shown).
 */
const drawn = (frame) =>
  frame.evaluate(
    () =>
      new Promise((done) =>
        requestAnimationFrame(() => {
          const scene = /** @type {HTMLCanvasElement} */ (document.getElementById('scene'));
          const small = document.createElement('canvas');
          small.width = 48;
          small.height = 24;
          const context = /** @type {CanvasRenderingContext2D} */ (small.getContext('2d'));
          context.drawImage(scene, 0, 0, small.width, small.height);
          const data = context.getImageData(0, 0, small.width, small.height).data;
          const colours = new Set();
          for (let i = 0; i < data.length; i += 4) colours.add((data[i] << 16) | (data[i + 1] << 8) | data[i + 2]);
          done({ width: scene.width, height: scene.height, colours: colours.size });
        }),
      ),
  );
/** Whether the game draws a scene: a few tries, as a copy can land between its frames. */
async function draws(frame) {
  let last;
  for (let tries = 0; tries < 20; tries++) {
    last = await drawn(frame);
    if (last.colours > 40) return last;
  }
  throw new Error('The game drew no scene: ' + JSON.stringify(last));
}
const shown = (frame, id) => frame.evaluate((which) => !document.getElementById(which)?.hidden, id);
async function until(check, what, timeout = 20_000) {
  const end = Date.now() + timeout;
  while (!(await check())) {
    if (Date.now() > end) throw new Error(what);
    await new Promise((done) => setTimeout(done, 150));
  }
}
/** Whether pane k's game is heard now: the gain its Web Audio plays through (one context, kept in the frame). */
const heard = async (page, k) =>
  (await frameOf(page, k)).evaluate(() => {
    const scope = /** @type {{ heard?: AudioContext }} */ (globalThis);
    scope.heard ??= new AudioContext();
    return /** @type {GainNode} */ (/** @type {unknown} */ (scope.heard.destination)).gain.value;
  });

test('Kattene Hopper in two panes: two instances that load, draw and start by the focused pane’s keys', async (t) => {
  const served = await serveSkalet({ root: path.resolve(ROOT) });
  const browser = await chromium.launch({ args: GPU });
  t.after(async () => {
    await browser.close();
    await served.close();
  });
  const errors = [];
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error' && !/GL Driver|WebGL/.test(message.text())) errors.push(message.text());
  });
  page.on('requestfailed', (request) => errors.push('failed: ' + request.url()));
  await page.goto(served.url + '/?split=2&p1=kattene-hopper&p2=kattene-hopper');

  // Both load and draw, each its own canvas the shape of its pane (two, one above the other: 1280 × 400), at the
  // game's own resolution (it draws fewer pixels where the device can't keep up, never under half).
  const one = await loaded(page, 1);
  const two = await loaded(page, 2);
  assert.notEqual(one, two);
  for (const frame of [one, two]) {
    const scene = await draws(frame);
    assert.ok(Math.abs(scene.width / scene.height - 3.2) < 0.05 && scene.width >= 640, JSON.stringify(scene));
    // A pane, as the game sees it; and no storage in its frame, which the game does without.
    assert.equal(await frame.evaluate(() => document.documentElement.classList.contains('pane')), true);
    const storage = await frame.evaluate(() => {
      try {
        return typeof localStorage.length;
      } catch {
        return 'closed';
      }
    });
    assert.equal(storage, 'closed');
    // The title fits its pane: the four cats in one row, inside it.
    const cards = await frame.locator('.cat-card').evaluateAll((all) => all.map((one) => one.getBoundingClientRect()));
    assert.equal(cards.length, 4);
    // (The chosen one is lifted a little: one row is that they all share a line across.)
    assert.ok(Math.max(...cards.map((card) => card.top)) < Math.min(...cards.map((card) => card.bottom)), 'one row');
    assert.ok(cards.every((card) => card.left >= 0 && card.right <= 1280 && card.bottom <= 400));
  }

  // The screen plays in P1's pane (a click on its card gives it the focus), and Enter there is Spill! in P1's game alone.
  await pane(page, 1)
    .locator('.pane-cover.shown .phone-card')
    .click({ position: { x: 5, y: 5 } });
  await page.keyboard.press('Enter');
  await until(async () => !(await shown(one, 'title')) && (await shown(one, 'hud')), 'P1 never started');
  assert.equal(await shown(two, 'title'), true, 'P2 waits on its title');
  // P1's HUD keeps clear of its pane's back button.
  const back = await pane(page, 1).locator('.pane-back').boundingBox();
  const fruit = await one.locator('#fruitPill').boundingBox();
  assert.ok(back && fruit && fruit.x > back.x + back.width, JSON.stringify({ back, fruit }));

  // Then P2's: its keys start P2's game, and now P2's is heard, not P1's.
  await pane(page, 2)
    .locator('.pane-cover.shown .phone-card')
    .click({ position: { x: 5, y: 5 } });
  await page.waitForFunction(() => document.querySelector('.pane.focused')?.getAttribute('data-place') === '2');
  await page.keyboard.press('Enter');
  await until(async () => !(await shown(two, 'title')) && (await shown(two, 'hud')), 'P2 never started');
  assert.deepEqual([await heard(page, 1), await heard(page, 2)], [0, 1]);
  // Both play on and draw.
  await draws(one);
  await draws(two);
  // The game plays with others through Skalet's net module, which the stub controls come without: the game goes on
  // alone without it.
  const noNet = /\/\.skalet\/(net|spaces)\.js|status of 404/;
  assert.deepEqual(
    errors.filter((text) => !noNet.test(text)),
    [],
  );
});
