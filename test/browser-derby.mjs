// Derby with several players, live on WebApps: split in two on one screen, and in a room on two screens,
// the second split in two. Each pane is a member of one session, whose first runs the round and its bots (the host)
// while the others draw it as the host sends it (replicas); every pane draws every other pane's car, from a spawn of its
// own, at the same place, and the members are numbered in the panes' order; each pane's player is called by its place in
// the room. The game's window.derbyProbe reads what a frame shows.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chromium } from 'playwright';
import { serve } from './browser-fixture.mjs';

// WebGL on the GPU where Chromium headless can have it (macOS, by Metal), as browser-games.mjs has it.
const GPU = process.platform === 'darwin' ? ['--use-angle=metal', '--ignore-gpu-blocklist'] : [];
// Two Derby races drawn at once, which software WebGL (SwiftShader, where Chromium headless has no GPU, as in CI) draws
// too slowly to count down: these run where it has one. Drifting's run everywhere (browser-games.mjs).
const RACES = {
  skip: GPU.length === 0 && 'two Derby races at once need a GPU, which Chromium headless has here only on macOS',
};

async function start(t) {
  const served = await serve(true);
  const browser = await chromium.launch({ args: GPU });
  t.after(async () => {
    await browser.close();
    await served.close();
  });
  return { served, browser };
}

/** A screen showing a game, and what went wrong on it. */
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
/** What went wrong but WebGL's own notes, and a pane out of focus that may not take the focus for the game's guide. */
const wrong = (errors) => errors.filter((text) => !/GL Driver|WebGL|focus-without-user-activation/.test(text));

async function until(what, check, timeout) {
  const end = Date.now() + timeout;
  for (;;) {
    const value = await what().catch(() => undefined);
    if (value !== undefined && check(value)) return value;
    if (Date.now() > end) throw new Error('Never got there: ' + JSON.stringify(value)?.slice(0, 600));
    await new Promise((done) => setTimeout(done, 250));
  }
}
/** @typedef {{ role: string; seat: number; state: string; cars: { x: number; z: number; drawn: boolean; driver: string | number }[]; mine: number[] }} Probe */
/** @returns {Promise<Probe>} */
const probe = (frame) => frame.evaluate(() => window.derbyProbe?.());

/** A frame of the page, once it has Derby's probe: pane k's, or the sole one's. */
async function derbyFrame(page, k) {
  return until(
    async () => {
      const frame = k
        ? await (await page.locator(`.pane[data-place="${k}"] .game-frame`).elementHandle())?.contentFrame()
        : page.frames().find((item) => item !== page.mainFrame());
      return (await frame?.evaluate(() => Boolean(window.derbyProbe))) ? frame : undefined;
    },
    Boolean,
    60_000,
  );
}

/** The crew guide goes, the first frame (the host) starts the round, and every frame gets to it: their probes. */
async function play(frames) {
  for (const frame of frames) {
    const skip = frame.locator('.derby-guide button', { hasText: /skip/i }).first();
    await skip.waitFor({ timeout: 30_000 }).catch(() => undefined);
    // (a click of the page's, not a pointer's: the pane's phone card may lie over the guide)
    if (await skip.isVisible()) await skip.evaluate((button) => button.click());
  }
  await until(
    () => probe(frames[0]),
    (seen) => seen.role === 'host',
    30_000,
  );
  for (const frame of frames.slice(1))
    await until(
      () => probe(frame),
      (seen) => seen.role === 'replica',
      30_000,
    );
  // the host's start screen counts every frame's player before the round starts
  const players = new RegExp('^' + frames.length + ' players', 'i');
  await until(
    () => frames[0].locator('#summary').innerText(),
    (text) => players.test(text),
    30_000,
  );
  await frames[0].locator('#startBtn').evaluate((button) => button.click());
  return Promise.all(
    frames.map((frame) =>
      until(
        () => probe(frame),
        (seen) => seen.state === 'playing',
        120_000,
      ),
    ),
  );
}

/** Each frame's own car, from a spawn apart from the others', drawn by every other frame at the same place. */
function seeEachOther(seen) {
  const mine = seen.map((one) => {
    assert.equal(one.mine.length, 1, 'one player in each pane');
    return one.mine[0];
  });
  assert.equal(new Set(mine).size, seen.length, 'a car each');
  for (const [i, one] of seen.entries()) {
    assert.equal(one.cars.length, seen[0].cars.length, 'the same cars');
    for (const [j, other] of seen.entries()) {
      const car = one.cars[mine[j]];
      assert.equal(car.driver, i === j ? 'here' : other.seat, "each car driven by its pane's player");
      assert.ok(car.drawn, "every player's car is in the scene");
      // The cars stand where they spawned (nobody drives them): each frame has them at the same place, give or take
      // what a bot's knock moves them by while a replica draws a moment behind.
      const there = seen[0].cars[mine[j]];
      assert.ok(Math.hypot(car.x - there.x, car.z - there.z) < 2, 'the same place');
    }
    // One copy of each bot, the host's: every car is a player's or a bot's, the same on every screen.
    assert.deepEqual(
      one.cars.map((car) => (car.driver === 'bot' ? 'bot' : 'player')),
      seen[0].cars.map((car) => (car.driver === 'bot' ? 'bot' : 'player')),
    );
  }
  const spots = mine.map((car) => seen[0].cars[car]);
  for (const [i, a] of spots.entries())
    for (const b of spots.slice(i + 1))
      assert.ok(Math.hypot(a.x - b.x, a.z - b.z) > 4, 'spawns apart: ' + JSON.stringify([a, b]));
}

test('live: Derby split in two, each pane draws the other pane’s car, from a spawn of its own', RACES, async (t) => {
  const { served, browser } = await start(t);
  const errors = [];
  const page = await screen(browser, served.url + '/?game=derby', errors);
  await page.locator('[data-key="panes:2"]').click();
  const frames = [await derbyFrame(page, 1), await derbyFrame(page, 2)];
  const [one, two] = await play(frames);
  // the panes join in their order: pane 2's player is the session's second member
  assert.deepEqual([one.role, two.role], ['host', 'replica']);
  assert.ok(one.seat < two.seat, `P1 before P2: ${one.seat}, ${two.seat}`);
  seeEachOther(await Promise.all(frames.map(probe)));
  // A player is counted, never named: the HUD's tag says which player and seat, and nothing of the device.
  for (const frame of frames)
    assert.doesNotMatch(await frame.locator('.vp-tag').first().innerText(), /keyboard|mouse|gamepad|touch|controller/i);
  assert.deepEqual(wrong(errors), []);
});

test(
  'live: Derby in a room on two screens, the second split in two, every pane draws every other’s car',
  RACES,
  async (t) => {
    const { served, browser } = await start(t);
    const errors = [];
    const first = await screen(browser, served.url + '/?game=derby', errors);
    // The room's door: another screen comes in by its link, and splits in two; Screen 1 plays alone, and starts.
    const door = first.locator('.room-panel .screen-door:not([hidden])');
    await door.waitFor({ timeout: 30_000 });
    const second = await screen(browser, await door.getAttribute('data-link'), errors);
    await first.waitForFunction(() => document.querySelectorAll('.room-place.filled').length === 2, null, {
      timeout: 30_000,
    });
    await second.locator('[data-key="panes:2"]').click();
    await first.waitForFunction(() => document.querySelectorAll('.room-place.filled').length === 3, null, {
      timeout: 30_000,
    });
    await first.locator('[data-key="panes:1"]').click();
    await first.locator('.room-start').click();
    const frames = [await derbyFrame(first), await derbyFrame(second, 1), await derbyFrame(second, 2)];
    const seen = await play(frames);
    assert.deepEqual(
      seen.map((one) => one.role),
      ['host', 'replica', 'replica'],
    );
    assert.ok(seen[0].seat < seen[1].seat && seen[1].seat < seen[2].seat, 'P1, P2, P3 in the panes’ order');
    seeEachOther(await Promise.all(frames.map(probe)));
    // Each pane's player is called by its place in the room, as the panes are: P1 on Screen 1, P2 and P3 on Screen 2.
    const titles = await second.locator('.game-frame').evaluateAll((all) => all.map((frame) => frame.title));
    assert.deepEqual(titles.sort(), ['Derby · P2', 'Derby · P3']);
    const tag = (frame) => frame.locator('.vp-tag .pn').first().textContent();
    assert.deepEqual(await Promise.all(frames.map(tag)), ['P1', 'P2', 'P3']);
    // A phone takes P3's pane by its card: the pane's game reads the phone's place by the room's name, and so does its
    // player's tag.
    const card = second.locator('.pane[data-place="2"] .phone-card');
    await card.locator('img.qr').waitFor({ timeout: 30_000 });
    const phone = await (
      await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true })
    ).newPage();
    await phone.goto(await card.getAttribute('data-link'));
    await frames[2].waitForFunction(
      () => window.zirbel?.controls?.places?.some((one) => one.place === 0 && one.name === 'P3'),
      null,
      { timeout: 30_000 },
    );
    assert.equal(await tag(frames[2]), 'P3');
    assert.deepEqual(wrong(errors), []);
  },
);
