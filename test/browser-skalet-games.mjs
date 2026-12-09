// Derby and Drifting, the library's racing games, on the static player as pnpm test:skalet builds it: each runs with
// nothing refused, its phones show the layout its zirbel.json gives (controls.layout) as the game starts, and a phone's
// GAS drives its car: Derby reads it as a gamepad's RT, Drifting as the key W its controls.keys give RT. On the stub
// controls (test/skalet-stub/controls.js), which have no net module: both are net games, and play alone. With Skalet's
// binary (SKALET=/path/to/skalet): a real phone's controller page draws the layout, and its GAS reaches the game; and
// Drifting split in two panes, and on two screens, is one session in which every screen draws every player's car, in
// its look and in view, each on a grid spot of its own (the game's view() hook says what it draws).
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { chromium } from 'playwright';
import { serveSkalet } from './skalet-serve.mjs';

const SKALET = process.env.SKALET;
const ROOT = 'dist-skalet-test/package';
if (!existsSync(ROOT + '/skalet.json')) throw new Error('Build the test package first: pnpm test:skalet.');
const declared = (id, part = 'layout') => JSON.parse(readFileSync(`games/${id}/zirbel.json`, 'utf8')).controls[part];

const withSkalet = { skip: !SKALET && 'SKALET is not set' };
// WebGL on the GPU where Chromium headless can have it (macOS, by Metal): on SwiftShader Derby draws a few frames a
// second, and its countdown takes a minute.
const GPU = process.platform === 'darwin' ? ['--use-angle=metal', '--ignore-gpu-blocklist'] : [];

/** The served package and a browser, both closed after the test. */
async function start(t, skalet) {
  const served = await serveSkalet({ root: path.resolve(ROOT), skalet });
  const browser = await chromium.launch({ args: GPU });
  t.after(async () => {
    await browser.close();
    await served.close();
  });
  return { served, browser };
}

/** A screen showing a game, and what went wrong on it: errors of its own or its frame's, refusals, failed requests. */
async function screen(browser, url) {
  const errors = [];
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text() + ' @ ' + message.location().url);
  });
  page.on('requestfailed', (request) => errors.push('failed: ' + request.url()));
  await page.goto(url);
  return { page, errors };
}

/** What went wrong but WebGL's own notes, and, on the stub, its missing net module. */
const wrong = (errors, stubbed) =>
  errors.filter((text) => !/GL Driver|WebGL/.test(text) && !(stubbed && /\/\.skalet\/(net|spaces)\.js/.test(text)));

/** A game for several on one screen asks first how many play on it: one, here. */
async function pickOne(page) {
  await page.locator('.picker').waitFor({ timeout: 30_000 });
  await page.keyboard.press('Digit1');
  await page.locator('.picker').waitFor({ state: 'detached' });
}

/** The game's frame, once the page has it. */
async function frameOf(page) {
  const until = Date.now() + 30_000;
  for (;;) {
    const found = page.frames().find((item) => item !== page.mainFrame());
    if (found) return found;
    if (Date.now() > until) throw new Error('The game never got a frame.');
    await page.waitForTimeout(100);
  }
}
const stub = (page, what, ...values) =>
  page.evaluate(([name, list]) => window.__controls[name](...list), [what, values]);
const layouts = (page) =>
  page.evaluate(() => window.__controls.calls.filter((call) => call[0] === 'layout').map((call) => call[1]));
async function tap(page, state) {
  await stub(page, 'input', 1, state);
  await page.waitForTimeout(150);
  await stub(page, 'input', 1, {});
  await page.waitForTimeout(150);
}

/** Each game: how it gets to driving from its menu, once its round can start, and how fast the phone's car goes. */
const GAMES = {
  derby: {
    // The crew guide goes at any press, and the phone, the screen's only player, takes the screen's own seat; START
    // starts the round, and the car moves once the countdown is over (a minute where WebGL has no GPU).
    async drive(press, frame) {
      // A press before the game listens is lost: A until its guide is gone, however slowly it came.
      const guide = frame.locator('.derby-guide');
      await guide.waitFor({ timeout: 60_000 }).catch(() => undefined);
      for (let tries = 0; tries < 20 && (await guide.isVisible()); tries += 1) {
        await press('a');
        await frame.waitForTimeout(500);
      }
      await press('a');
      await press('start');
    },
    async ready(frame) {
      await frame.waitForFunction(
        () =>
          document.querySelector('.vp-info .big') && !/^\d/.test(document.getElementById('center')?.textContent ?? ''),
        null,
        { timeout: 120_000 },
      );
      assert.equal(await frame.locator('.vp-info').count(), 1, 'the phone drives alone, full screen');
    },
    speed: (frame) =>
      frame.evaluate(() =>
        Math.max(
          0,
          // A number, or what the front gun says over it (HOT!, as RT fires it too).
          ...[...document.querySelectorAll('.vp-info .big')].map((item) => +item.textContent).filter(Number.isFinite),
        ),
      ),
  },
  drifting: {
    // START is the menu's Drive.
    async drive(press) {
      await press('start');
    },
    async ready(frame) {
      await frame.waitForFunction(() => window.__drift?.game && document.getElementById('speed'), null, {
        timeout: 30_000,
      });
    },
    speed: (frame) => frame.evaluate(() => +(document.getElementById('speed')?.textContent ?? 0)),
  },
};

/** The game's speed once GAS has been held (from hold() to its returned let go) until the car passes 10 km/h. */
async function drivesOff(game, frame, hold) {
  const letGo = await hold();
  const until = Date.now() + 60_000;
  while ((await game.speed(frame)) < 10 && Date.now() < until) await frame.waitForTimeout(250);
  await letGo();
  return game.speed(frame);
}

for (const [id, game] of Object.entries(GAMES))
  test(`${id}: the phones show its layout and colours, and a phone's GAS drives its car`, async (t) => {
    const { served, browser } = await start(t);
    const { page, errors } = await screen(browser, served.url + '/?game=' + id);
    await page.waitForFunction(() => window.__controls?.opened.length === 1);
    await stub(page, 'seat', [{ seat: 1, name: 'Pixel', kind: 'phone', connected: true }]);
    await pickOne(page);
    const frame = await frameOf(page);
    await page.waitForFunction(
      (title) => window.__controls.calls.some((call) => call[0] === 'layout' && call[1]?.title === title),
      declared(id).title,
      { timeout: 30_000 },
    );
    assert.deepEqual((await layouts(page)).at(-1), declared(id), 'the phones show the layout zirbel.json gives');
    const themes = await page.evaluate(() =>
      window.__controls.calls.filter((call) => call[0] === 'theme').map((call) => call[1]),
    );
    assert.deepEqual(themes.at(-1), declared(id, 'theme'), "and the game's own colours");
    await frame.waitForLoadState('load');
    await page.waitForTimeout(3000);
    await game.drive((control) => tap(page, { [control]: 1 }), frame);
    await game.ready(frame);
    assert.equal(await game.speed(frame), 0, 'standing still');
    const speed = await drivesOff(game, frame, async () => {
      await stub(page, 'input', 1, { rt: 1 });
      // A phone's control by its standard id is the gamepad's: RT is button 7.
      await frame.waitForFunction(() => navigator.getGamepads()[0]?.buttons[7]?.value === 1, null, { timeout: 10_000 });
      return () => stub(page, 'input', 1, {});
    });
    assert.ok(speed >= 10, 'the car drives off: ' + speed + ' km/h');
    assert.deepEqual(wrong(errors, true), []);
  });

/** The labels a controller page draws, by control: its buttons' and sticks' keys, a d-pad's arrows. */
const drawn = (phone) =>
  phone.evaluate(() =>
    [...document.querySelectorAll('[data-key], [data-stick], [data-slider]')].map(
      (item) => (item.dataset.key ?? item.dataset.stick ?? item.dataset.slider) + ' ' + item.textContent.trim(),
    ),
  );
const labelled = (layout) =>
  ['top', 'left', 'center', 'right'].flatMap((zone) =>
    (layout[zone] ?? []).flatMap((control) =>
      control.type === 'dpad'
        ? (control.axes === 'x' ? ['left', 'right'] : ['up', 'down', 'left', 'right']).map(
            (dir) => `${control.id}:${dir} `,
          )
        : [`${control.id} ${control.label ?? ''}`.trimEnd() + (control.label ? '' : ' ')],
    ),
  );

for (const [id, game] of Object.entries(GAMES))
  test(
    `with Skalet: ${id} on a phone paired by the QR code, which draws its layout and drives its car`,
    withSkalet,
    async (t) => {
      const { served, browser } = await start(t, SKALET);
      const { page, errors } = await screen(browser, served.url + '/');
      await page.waitForFunction(() => document.querySelector('#pair .phone-card')?.dataset.link);
      const phone = await (
        await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true })
      ).newPage();
      await phone.goto(await page.locator('#pair .phone-card').getAttribute('data-link'));
      await page.waitForFunction(() => document.querySelector('#players .chip')?.textContent === 'P1');
      await page.locator(`[data-key="game:${id}"]`).click();
      await pickOne(page);
      await phone.waitForFunction((title) => document.body.textContent.includes(title), declared(id).title, {
        timeout: 30_000,
      });
      await phone.locator('[data-key="rt"]').waitFor();
      const byText = (a, b) => a.localeCompare(b);
      assert.deepEqual(
        (await drawn(phone)).sort(byText),
        labelled(declared(id)).sort(byText),
        'the phone draws the layout',
      );
      const frame = await frameOf(page);
      await frame.waitForLoadState('load');
      await page.waitForTimeout(3000);
      const hold = async (key, ms) => {
        const box = await phone.locator(`[data-key="${key}"]`).first().boundingBox();
        await phone.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await phone.mouse.down();
        await phone.waitForTimeout(ms);
        await phone.mouse.up();
      };
      await game.drive((key) => hold(key, 150).then(() => phone.waitForTimeout(150)), frame);
      await game.ready(frame);
      const speed = await drivesOff(game, frame, async () => {
        const box = await phone.locator('[data-key="rt"]').boundingBox();
        await phone.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await phone.mouse.down();
        return () => phone.mouse.up();
      });
      assert.ok(speed >= 10, 'the car drives off: ' + speed + ' km/h');
      assert.deepEqual(wrong(errors, false), []);
    },
  );

/** Drifting's frame in pane k of a split screen, or the screen's one frame, once the game is ready to drive. */
async function driftingFrame(page, k) {
  const locator = page.locator(k ? `.pane[data-place="${k}"] .game-frame` : '.game-frame');
  const until = Date.now() + 60_000;
  let frame;
  while (!(frame = await (await locator.elementHandle().catch(() => null))?.contentFrame())) {
    if (Date.now() > until) throw new Error('No game frame in pane ' + k);
    await page.waitForTimeout(200);
  }
  await frame.waitForFunction(
    () => window.gameHooks?.view && window.__drift && !document.getElementById('btnStart').disabled,
    null,
    { timeout: 120_000 },
  );
  return frame;
}

/** Every car a frame draws, once it draws them all in the scene and in view, the others in the model and look wanted
 *  (any but the stand-in box, where none is). */
const allSeen = (frame, count, wanted) =>
  frame
    .waitForFunction(
      ([count, wanted]) => {
        const cars = window.gameHooks.view();
        const others = cars.filter((car) => !car.own);
        const looks = (car) =>
          wanted ? car.model === wanted.model && car.drift === wanted.drift : car.model !== 'box';
        return cars.length === count && others.every((car) => car.shown && car.inView && looks(car)) ? cars : false;
      },
      [count, wanted],
      { timeout: 60_000 },
    )
    .then((handle) => handle.jsonValue());

/** Cars that stand apart, each where every screen draws it. */
function apart(views) {
  const places = new Map();
  for (const cars of views)
    for (const car of cars) {
      const place = places.get(car.id);
      if (place)
        assert.ok(Math.hypot(place.x - car.x, place.z - car.z) < 0.5, `P${car.id} where every screen draws it`);
      else places.set(car.id, car);
    }
  const spots = [...places.values()];
  for (const [i, one] of spots.entries())
    for (const other of spots.slice(i + 1))
      assert.ok(Math.hypot(one.x - other.x, one.z - other.z) > 3, `two cars apart: ${JSON.stringify([one, other])}`);
  return spots;
}

test(
  "with Skalet: drifting split in two, each pane draws the other pane's car, in its look and in view, on a spot of its own",
  withSkalet,
  async (t) => {
    const { served, browser } = await start(t, SKALET);
    const { page, errors } = await screen(browser, served.url + '/?game=drifting');
    await page.locator('.picker').waitFor({ timeout: 30_000 });
    await page.keyboard.press('Digit2');
    const one = await driftingFrame(page, 1);
    const two = await driftingFrame(page, 2);
    // P2 drives an E30 in the drift look; P1 the R32 as it comes.
    await two.locator('.car-pick[data-car="e30"]').click();
    await two.locator('.look-pick', { hasText: 'Drift' }).click();
    await two.waitForFunction(() => !document.getElementById('btnStart').disabled);
    for (const frame of [one, two]) await frame.locator('#btnStart').click();
    const seenByOne = await allSeen(one, 2, { model: 'e30', drift: true });
    const seenByTwo = await allSeen(two, 2, { model: 'r32', drift: false });
    assert.deepEqual(
      seenByOne.map((car) => [car.own, car.model, car.drift]),
      [
        [true, 'r32', false],
        [false, 'e30', true],
      ],
    );
    assert.deepEqual(
      seenByTwo.map((car) => [car.own, car.model, car.drift]),
      [
        [true, 'e30', true],
        [false, 'r32', false],
      ],
    );
    apart([seenByOne, seenByTwo]);
    assert.deepEqual(wrong(errors, false), []);
  },
);

test(
  "with Skalet: drifting on two screens, each draws the other screen's car in view, on a spot of its own",
  withSkalet,
  async (t) => {
    const { served, browser } = await start(t, SKALET);
    const first = await screen(browser, served.url + '/?game=drifting');
    // A game for several screens opens its room. The second screen opens its link, as a phone's camera would open it
    // on another screen, and lands in the same room.
    const door = first.page.locator('.room-panel .screen-door:not([hidden])');
    await door.waitFor({ timeout: 30_000 });
    const second = await screen(browser, await door.getAttribute('data-link'));
    await first.page.waitForFunction(() => document.querySelectorAll('.room-place.filled').length === 2, null, {
      timeout: 30_000,
    });
    // Screen 1 plays one on its screen, and its Start starts the game on both.
    await first.page.locator('[data-key="panes:1"]').click();
    await first.page.locator('[data-key="room:start"]').click();
    const one = await driftingFrame(first.page);
    const two = await driftingFrame(second.page);
    for (const frame of [one, two]) await frame.locator('#btnStart').click();
    const seen = [await allSeen(one, 2), await allSeen(two, 2)];
    assert.notEqual(seen[0].find((car) => car.own).id, seen[1].find((car) => car.own).id);
    apart(seen);
    assert.deepEqual([...wrong(first.errors, false), ...wrong(second.errors, false)], []);
  },
);
