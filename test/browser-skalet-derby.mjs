// Derby with several players on Skalet's binary (SKALET=): split in two on one screen, and on two screens, the second
// by the first one's invitation. Each pane or screen is a member of one session, whose first runs the round and its
// bots (the host) and the other draws it as the host sends it (a replica); each draws the other's car, from a spawn of
// its own, at the same place, and pane k's player is P k. The game's window.derbyProbe reads what a frame shows.
import assert from 'node:assert/strict';
import path from 'node:path';
import { test } from 'node:test';
import { chromium } from 'playwright';
import { SKALET } from './skalet-browser-fixture.mjs';
import { serveSkalet } from './skalet-serve.mjs';

const withSkalet = { skip: !SKALET && 'SKALET is not set' };
// WebGL on the GPU where Chromium headless can have it (macOS, by Metal), as browser-skalet-games.mjs has it.
const GPU = process.platform === 'darwin' ? ['--use-angle=metal', '--ignore-gpu-blocklist'] : [];

async function start(t) {
  const served = await serveSkalet({ root: path.resolve('dist-skalet-test/package'), skalet: SKALET });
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
    if (await skip.isVisible()) await skip.click();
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
  await frames[0].locator('#startBtn').click();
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

/** Each frame's own car, from a spawn apart from the other's, drawn by the other frame at the same place. */
function seeEachOther([one, two]) {
  assert.equal(one.mine.length, 1);
  assert.equal(two.mine.length, 1);
  const [a, b] = [one.mine[0], two.mine[0]];
  assert.notEqual(a, b, 'a car each');
  for (const [seen, mine, theirs, them] of [
    [one, a, b, two.seat],
    [two, b, a, one.seat],
  ]) {
    assert.equal(seen.cars.length, one.cars.length, 'the same cars');
    assert.equal(seen.cars[mine].driver, 'here');
    assert.equal(seen.cars[theirs].driver, them, "the other's car, driven by the other");
    assert.ok(seen.cars[theirs].drawn, "the other's car is in the scene");
  }
  const at = (seen, car) => seen.cars[car];
  assert.ok(
    Math.hypot(at(one, a).x - at(one, b).x, at(one, a).z - at(one, b).z) > 4,
    'spawns apart: ' + JSON.stringify([at(one, a), at(one, b)]),
  );
  // Both cars stand where they spawned (nobody drives them): each frame has them at the same place, give or take what
  // a bot's knock moves them by while the replica draws a moment behind.
  for (const car of [a, b])
    assert.ok(Math.hypot(at(one, car).x - at(two, car).x, at(one, car).z - at(two, car).z) < 2, 'the same place');
  // One copy of each bot, the host's: every car is a player's or a bot's, the same on both.
  assert.deepEqual(
    one.cars.map((car) => (car.driver === 'bot' ? 'bot' : 'player')),
    two.cars.map((car) => (car.driver === 'bot' ? 'bot' : 'player')),
  );
}

test(
  'with Skalet: Derby split in two, each pane draws the other pane’s car, from a spawn of its own',
  withSkalet,
  async (t) => {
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
      assert.doesNotMatch(
        await frame.locator('.vp-tag').first().innerText(),
        /keyboard|mouse|gamepad|touch|controller/i,
      );
    assert.deepEqual(wrong(errors), []);
  },
);

test(
  "with Skalet: Derby on two screens, the second by the first one's invitation, each draws the other's car",
  withSkalet,
  async (t) => {
    const { served, browser } = await start(t);
    const errors = [];
    const first = await screen(browser, served.url + '/?game=derby', errors);
    await first.locator('[data-key="panes:1"]').click();
    await first.waitForFunction(() => document.getElementById('invite')?.dataset.link, null, { timeout: 30_000 });
    const second = await screen(browser, await first.locator('#invite').getAttribute('data-link'), errors);
    await second.locator('[data-key="panes:1"]').click();
    const frames = [await derbyFrame(first), await derbyFrame(second)];
    const [one, two] = await play(frames);
    assert.deepEqual([one.role, two.role], ['host', 'replica']);
    seeEachOther(await Promise.all(frames.map(probe)));
    assert.deepEqual(wrong(errors), []);
  },
);
