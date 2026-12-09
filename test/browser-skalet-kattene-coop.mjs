// Kattene Hopper together (games/kattene-hopper): up to four cats in one world, chasing the thief as a team. Two phones
// on one screen (the stub controls): both cats in one view that frames them, then a view each. With Skalet's binary
// (SKALET=): two panes of a split screen in one session, and two screens in a room, each screen with one view for all
// or a view each. The game's gameHooks.view() says which views a frame shows and which of them each cat is in: every
// cat is in the world, in the shared view, and in the view of its own player.
import assert from 'node:assert/strict';
import path from 'node:path';
import { test } from 'node:test';
import { chromium } from 'playwright';
import { serveSkalet } from './skalet-serve.mjs';

const SKALET = process.env.SKALET;
const withSkalet = { skip: !SKALET && 'SKALET is not set' };
// WebGL on the GPU where Chromium headless can have it (macOS, by Metal), as browser-skalet-kattene.mjs has it.
const GPU = process.platform === 'darwin' ? ['--use-angle=metal', '--ignore-gpu-blocklist'] : [];
const LOAD = 120_000;

async function start(t, skalet) {
  const served = await serveSkalet({ root: path.resolve('dist-skalet-test/package'), skalet });
  const browser = await chromium.launch({ args: GPU });
  t.after(async () => {
    await browser.close();
    await served.close();
  });
  return { served, browser };
}

async function screen(browser, url, errors) {
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('requestfailed', (request) => errors.push('failed: ' + request.url()));
  await page.goto(url);
  return page;
}
/** What went wrong but WebGL's own notes, and a pane out of focus that may not take the focus. */
const wrong = (errors) =>
  errors.filter((text) => !/GL Driver|WebGL|GPU stall|focus-without-user-activation/.test(text));

async function until(what, check, timeout, label = '') {
  const end = Date.now() + timeout;
  for (;;) {
    const value = await what().catch(() => undefined);
    if (value !== undefined && check(value)) return value;
    if (Date.now() > end)
      throw new Error(`Never got there${label && ` (${label})`}: ` + JSON.stringify(value)?.slice(0, 900));
    await new Promise((done) => setTimeout(done, 250));
  }
}

/** @typedef {{ stage: string; mode: string; viewMode: string; leading: boolean; views: { subject: string[] | null }[]; players: { key: string; name: string; cat: number; mine: boolean }[]; cats: { key: string; shown: boolean; in: number[] }[] }} View */
/** @returns {Promise<View>} */
const view = (frame) => frame.evaluate(() => window.gameHooks?.view());

/** A frame of the page with Kattene Hopper loaded on its title: pane k's, or the sole one's. */
async function gameFrame(page, k) {
  return until(
    async () => {
      const frame = k
        ? await (await page.locator(`.pane[data-place="${k}"] .game-frame`).elementHandle())?.contentFrame()
        : page.frames().find((item) => item !== page.mainFrame());
      return (await frame?.evaluate(() => Boolean(window.gameHooks?.view()?.mode === 'title'))) ? frame : undefined;
    },
    Boolean,
    LOAD,
    'a frame on its title',
  );
}

/** A press on a stub phone, held for a few of the frame's frames (a d-pad is read as it is, not latched). */
async function tap(page, seat, state) {
  await page.evaluate(([at, input]) => window.__controls.input(at, input), [seat, state]);
  await page.waitForTimeout(400);
  await page.evaluate((at) => window.__controls.input(at, {}), seat);
  await page.waitForTimeout(200);
}

/** A button of the game's own (a click of the page's, as a phone card may lie over it). */
const click = (frame, id) => frame.locator('#' + id).evaluate((button) => button.click());

/** The views a frame should show: one for all, or one for each player of the session in its order. */
const views = (seen, mode) => (mode === 'split' ? seen.players.filter((p) => p.cat >= 0).map((p) => [p.key]) : [null]);

/**
 * Every frame plays the garden with every player's cat in it, each frame in its own view mode: one view with every cat
 * in it, or a view for each player with that player's cat in it.
 */
async function everyCatInView(frames, modes, players) {
  for (const [i, frame] of frames.entries()) {
    const seen = await until(
      () => view(frame),
      (one) =>
        one.stage === 'garden' &&
        one.mode === 'run' &&
        one.cats.length === players &&
        one.views.length === (modes[i] === 'split' ? players : 1),
      60_000,
      `frame ${i + 1} plays the garden in ${modes[i]} view`,
    );
    assert.equal(seen.viewMode, modes[i]);
    assert.deepEqual(
      seen.views.map((one) => one.subject),
      views(seen, modes[i]),
    );
    assert.equal(seen.players.length, players, 'every player of the session');
    assert.equal(new Set(seen.players.map((p) => p.cat)).size, players, 'a cat each');
    assert.ok(
      seen.players.every((p) => /^P[1-8]$/.test(p.name)),
      'players are P1 to P8, nothing else',
    );
    for (const cat of seen.cats) {
      assert.ok(cat.shown, `${cat.key}'s cat is in the world`);
      const where = modes[i] === 'split' ? seen.views.findIndex((one) => one.subject?.includes(cat.key)) : 0;
      assert.ok(cat.in.includes(where), `frame ${i + 1}: ${cat.key}'s cat in view ${where}: ${JSON.stringify(cat)}`);
    }
  }
}

/** The view a frame's screen shows, chosen on its title (the button is there while several play). */
async function choose(frame, mode) {
  await until(
    () => frame.evaluate(() => !document.getElementById('btnView')?.hidden),
    Boolean,
    30_000,
    'the view button',
  );
  if ((await view(frame)).viewMode !== mode) await click(frame, 'btnView');
  assert.equal((await view(frame)).viewMode, mode);
}

/** The leader starts the run, skips the garden's start; every frame follows it there. */
async function play(frames) {
  await click(frames[0], 'btnPlay');
  for (const frame of frames)
    await until(
      () => view(frame),
      (one) => one.stage === 'garden',
      60_000,
      'the garden',
    );
  await until(
    () => frames[0].evaluate(() => !document.getElementById('btnSkip')?.hidden),
    Boolean,
    30_000,
    'the skip button',
  );
  await click(frames[0], 'btnSkip');
}

test('Kattene Hopper with two phones on one screen: both cats in one view, then a view each', async (t) => {
  const { served, browser } = await start(t);
  const errors = [];
  const page = await screen(browser, served.url + '/?game=kattene-hopper', errors);
  // One pane: the screen's every phone plays in it.
  await page.locator('[data-key="panes:1"]').click();
  await page.waitForFunction(() => window.__controls?.opened.length === 1);
  await page.evaluate(() =>
    window.__controls.seat([
      { seat: 1, name: 'P1', kind: 'phone', connected: true },
      { seat: 2, name: 'P2', kind: 'phone', connected: true },
    ]),
  );
  const frame = await gameFrame(page);
  // Each phone's player has a cat of its own; the second's arrows pick another, never the first's.
  await until(
    () => view(frame),
    (seen) => seen.players.length === 2,
    30_000,
    'two players',
  );
  const before = await view(frame);
  await tap(page, 2, { 'dpad.x': 1 });
  const after = await until(
    () => view(frame),
    (seen) => seen.players[1].cat !== before.players[1].cat,
    10_000,
    'P2 picks another cat',
  );
  assert.notEqual(after.players[1].cat, after.players[0].cat);
  // P1's A starts the run, and skips the garden's start.
  await tap(page, 1, { a: 1 });
  await until(
    () => view(frame),
    (seen) => seen.stage === 'garden' && seen.mode === 'watch',
    60_000,
    'the garden',
  );
  await tap(page, 1, { a: 1 });
  await everyCatInView([frame], ['shared'], 2);
  // X on either phone splits this screen: a view for each player, its cat in it.
  await tap(page, 2, { x: 1 });
  await everyCatInView([frame], ['split'], 2);
  await tap(page, 1, { x: 1 });
  await everyCatInView([frame], ['shared'], 2);
  // (The stub controls come without Skalet's net module, which the game's adapter then goes without.)
  const missing = /\/\.skalet\/(net|spaces)\.js|status of 404/;
  assert.deepEqual(
    wrong(errors).filter((text) => !missing.test(text)),
    [],
  );
});

test(
  'with Skalet: Kattene Hopper split in two panes is one session, each pane following its own player',
  withSkalet,
  async (t) => {
    const { served, browser } = await start(t, SKALET);
    const errors = [];
    const page = await screen(browser, served.url + '/?game=kattene-hopper', errors);
    await page.locator('[data-key="panes:2"]').click();
    const frames = [await gameFrame(page, 1), await gameFrame(page, 2)];
    // The panes join in their order: the first leads, and each pane's player is called by its place, P1 and P2.
    const seen = await Promise.all(
      frames.map((frame) =>
        until(
          () => view(frame),
          (one) => one.players.length === 2,
          60_000,
          'one session',
        ),
      ),
    );
    assert.deepEqual(
      seen.map((one) => one.leading),
      [true, false],
    );
    assert.deepEqual(
      seen.map((one) => one.players.map((p) => p.name)),
      [
        ['P1', 'P2'],
        ['P1', 'P2'],
      ],
    );
    await play(frames);
    // A pane is its own player's screen: one view that follows that player alone, and its cat in it, rather than
    // every pane pulling back to frame both.
    for (const [i, frame] of frames.entries()) {
      const one = await until(
        () => view(frame),
        (seen) => seen.stage === 'garden' && seen.mode === 'run' && seen.cats.length === 2,
        60_000,
        `pane ${i + 1} plays the garden`,
      );
      const own = one.players.filter((p) => p.mine).map((p) => p.key);
      assert.equal(own.length, 1, `pane ${i + 1} has one player of its own`);
      assert.deepEqual(
        one.views.map((v) => v.subject),
        [own],
        `pane ${i + 1} follows its own player`,
      );
      const cat = one.cats.find((c) => c.key === own[0]);
      assert.ok(cat?.shown && cat.in.includes(0), `pane ${i + 1}: its cat in its view: ${JSON.stringify(cat)}`);
    }
    assert.deepEqual(wrong(errors), []);
  },
);

/** Two screens in a room, one pane each: Screen 1 starts, both play one run in the given views. */
async function room(t, modes) {
  const { served, browser } = await start(t, SKALET);
  const errors = [];
  const first = await screen(browser, served.url + '/?game=kattene-hopper', errors);
  const door = first.locator('.room-panel .screen-door:not([hidden])');
  await door.waitFor({ timeout: 30_000 });
  const second = await screen(browser, await door.getAttribute('data-link'), errors);
  await first.waitForFunction(() => document.querySelectorAll('.room-place.filled').length === 2, null, {
    timeout: 30_000,
  });
  await first.locator('[data-key="panes:1"]').click();
  await first.locator('.room-start').click();
  const frames = [await gameFrame(first), await gameFrame(second)];
  for (const frame of frames)
    await until(
      () => view(frame),
      (one) => one.players.length === 2,
      60_000,
      'one session',
    );
  for (const [i, frame] of frames.entries()) await choose(frame, modes[i]);
  await play(frames);
  await everyCatInView(frames, modes, 2);
  assert.deepEqual(wrong(errors), []);
}

test('with Skalet: Kattene Hopper on two screens in a room, both with one view for all', withSkalet, (t) =>
  room(t, ['shared', 'shared']),
);
test('with Skalet: Kattene Hopper on two screens in a room, both split', withSkalet, (t) =>
  room(t, ['split', 'split']),
);
test(
  'with Skalet: Kattene Hopper on two screens in a room, one view for all on one, split on the other',
  withSkalet,
  (t) => room(t, ['shared', 'split']),
);

test(
  "with Skalet: one playing on a screen is one player: a phone that comes once the screen's own keys play is P1 too",
  withSkalet,
  async (t) => {
    const { served, browser } = await start(t, SKALET);
    const errors = [];
    const page = await screen(browser, served.url + '/?game=kattene-hopper', errors);
    await page.locator('[data-key="panes:1"]').click();
    const frame = await gameFrame(page);
    // The screen's own keys play (or get past a menu): still the one player this screen said it has.
    await frame.locator('body').press('ArrowRight');
    const card = page.locator('.phone-card');
    await page.waitForFunction(() => document.querySelector('.phone-card')?.dataset.link);
    const phone = await (
      await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true })
    ).newPage();
    await phone.goto(await card.first().getAttribute('data-link'));
    // The phone goes to the game's own controller, as P1, the screen's one player.
    await phone.waitForURL(/\/games\/kattene-hopper\/pad\/#join\./, { timeout: 30_000 });
    await phone.waitForFunction(() => document.getElementById('seat')?.textContent === 'P1', null, { timeout: 30_000 });
    await page.waitForTimeout(1500);
    const seen = await until(
      () => view(frame),
      (one) => one.players.length >= 1,
      30_000,
      'its player',
    );
    assert.deepEqual(
      seen.players.map((p) => p.name),
      ['P1'],
    );
    assert.deepEqual(wrong(errors), []);
  },
);
