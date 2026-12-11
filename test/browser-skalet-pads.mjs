// Each game's own phone controller (its zirbel.json's controls.page) on Skalet's binary (SKALET=), on an old phone (a
// browser of 2018, as browser-skalet-old-phone.mjs has one): paired by the QR code, the phone goes from Skalet's
// controller page to the game's own as the game starts, plays it with fingers (the game reads them as the phone's
// gamepad), and comes back to Skalet's when the screen leaves the game.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { asOld, screen, SKALET, start } from './skalet-browser-fixture.mjs';

const withSkalet = { skip: !SKALET && 'SKALET is not set' };

/** An old phone paired with a screen at the library, on the game's own controller once the screen opens the game. */
async function paired(t, id) {
  const { served, browser } = await start(t, SKALET);
  const tv = await screen(browser, served.url + '/');
  await tv.waitForFunction(() => document.querySelector('#pair .phone-card')?.dataset.link);
  const phone = await (
    await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true })
  ).newPage();
  const errors = [];
  phone.on('pageerror', (error) => errors.push(error.message));
  await phone.addInitScript(asOld);
  await phone.goto(await tv.locator('#pair .phone-card').getAttribute('data-link'));
  await tv.waitForFunction(() => document.querySelector('#players .chip')?.textContent === 'P1');
  await tv.locator(`[data-key="game:${id}"]`).click();
  const picker = tv.locator('.picker');
  if (
    await picker.waitFor({ timeout: 10_000 }).then(
      () => true,
      () => false,
    )
  )
    await tv.keyboard.press('Digit1');
  await phone.waitForURL(new RegExp(`/games/${id}/pad/#join\\.space=`), { timeout: 30_000 });
  await phone.locator('#status[hidden]').waitFor({ state: 'attached', timeout: 30_000 });
  assert.equal(await phone.evaluate(() => typeof PointerEvent), 'undefined', 'the phone is as old as it should be');
  const frame = tv.frames().find((item) => item !== tv.mainFrame());
  // Fingers by the browser's own touch events, held as long as the test holds them.
  const cdp = await phone.context().newCDPSession(phone);
  const fingers = new Map();
  const touch = (type, points = fingers) =>
    cdp.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: [...points].map(([id, at]) => ({ id, x: at.x, y: at.y })),
    });
  const at = async (selector, across = 0.5, down = 0.7) => {
    const box = await phone.locator(selector).first().boundingBox();
    return { x: box.x + box.width * across, y: box.y + box.height * down };
  };
  const hand = {
    async down(id, point) {
      fingers.set(id, point);
      await touch('touchStart');
    },
    async move(id, point) {
      fingers.set(id, point);
      await touch('touchMove');
    },
    async up(id) {
      // A touchEnd lifts the points it names; the others stay down.
      const lifted = new Map([[id, fingers.get(id)]]);
      fingers.delete(id);
      await touch('touchEnd', lifted);
    },
  };
  /** The phone's gamepad as the game reads it (its buttons' values and its axes), once check says so. */
  const pad = async (check) => {
    const until = Date.now() + 10_000;
    for (;;) {
      const seen = await frame.evaluate(() => {
        const gamepad = navigator.getGamepads()[0];
        return gamepad && { buttons: gamepad.buttons.map((button) => button.value), axes: [...gamepad.axes] };
      });
      if (seen && check(seen)) return seen;
      if (Date.now() > until) throw new Error('The game never read that: ' + JSON.stringify(seen));
      await phone.waitForTimeout(50);
    }
  };
  /** The gamepad as the game reads it now: null if the phone never sent a thing. */
  const now = () =>
    frame.evaluate(() => {
      const gamepad = navigator.getGamepads()[0];
      return gamepad && { buttons: gamepad.buttons.map((button) => button.value) };
    });
  return { tv, phone, errors, hand, at, pad, now };
}

test(
  "with Skalet: Derby's own controller on an old phone steers with the left thumb while the right holds the gas, and fires the nitro",
  withSkalet,
  async (t) => {
    const { tv, phone, errors, hand, at, pad } = await paired(t, 'derby');
    await hand.down(1, await at('#gas'));
    await pad((seen) => seen.buttons[7] === 1);
    const steer = await at('#steer');
    await hand.down(2, steer);
    await hand.move(2, { x: steer.x + 120, y: steer.y });
    // Both at once: the gas held, the wheel turned right.
    await pad((seen) => seen.buttons[7] === 1 && seen.axes[0] > 0.5);
    await hand.up(2);
    await pad((seen) => seen.axes[0] === 0);
    await hand.up(1);
    await pad((seen) => seen.buttons[7] === 0);
    await hand.down(3, await at('#nitro'));
    await pad((seen) => seen.buttons[2] === 1);
    await hand.up(3);
    // The screen leaves the game: the phone goes back to the host's controller page (the app's own pad/ on WebApps),
    // still P1.
    await tv.goBack();
    await phone.waitForURL(/(\/\.skalet\/controller|\/apps\/zirbel\/pad\/)#/, { timeout: 30_000 });
    await phone.waitForFunction(() => document.querySelector('.ctl-status-text')?.textContent.includes('1'));
    assert.deepEqual(errors, []);
  },
);

test(
  "with Skalet: Kattene Hopper's own controller on an old phone picks a cat with its arrows and plays with its big button",
  withSkalet,
  async (t) => {
    const { phone, errors, hand, at, pad } = await paired(t, 'kattene-hopper');
    await phone.locator('.arrow.to-right').waitFor({ timeout: 60_000 });
    await hand.down(1, await at('.arrow.to-right', 0.5, 0.5));
    await pad((seen) => seen.buttons[15] === 1);
    await hand.up(1);
    await hand.down(2, await at('.jump', 0.5, 0.5));
    await pad((seen) => seen.buttons[0] === 1);
    await hand.up(2);
    assert.deepEqual(errors, []);
  },
);

test(
  "with Skalet: Drifting's own controller on an old phone counter-steers by sliding across its rocker, the gas held",
  withSkalet,
  async (t) => {
    const { errors, hand, at, pad } = await paired(t, 'drifting');
    await hand.down(1, await at('#gas'));
    await hand.down(2, await at('#left'));
    await pad((seen) => seen.buttons[7] === 1 && seen.buttons[14] === 1);
    // Across to the other side, the finger never lifted.
    await hand.move(2, await at('#right'));
    await pad((seen) => seen.buttons[7] === 1 && seen.buttons[14] === 0 && seen.buttons[15] === 1);
    await hand.up(2);
    await pad((seen) => seen.buttons[15] === 0);
    // The gas thumb slides onto the e-brake.
    await hand.move(1, await at('#ebrake', 0.5, 0.5));
    await pad((seen) => seen.buttons[7] === 0 && seen.buttons[0] === 1);
    await hand.up(1);
    assert.deepEqual(errors, []);
  },
);

test(
  "with Skalet: Drifting's own controller on an old phone turns for the left hand and moves its pedals, sending nothing while it does",
  withSkalet,
  async (t) => {
    const { phone, errors, hand, at, pad, now } = await paired(t, 'drifting');
    const tap = async (selector) => {
      await hand.down(9, await at(selector, 0.5, 0.5));
      await hand.up(9);
    };
    await tap('.edit');
    await phone.locator('.arrange-bar').waitFor();
    // While arranging, a finger on the gas sends nothing.
    await hand.down(1, await at('#gas'));
    await phone.waitForTimeout(500);
    const seen = await now();
    assert.ok(!seen || seen.buttons[7] === 0, 'no gas while arranging');
    await hand.up(1);
    await tap('[data-act="left"]');
    const gas = await phone.locator('#gas').boundingBox();
    const rocker = await phone.locator('#rocker').boundingBox();
    assert.ok(gas.x < rocker.x, 'for the left hand the pedals are on the left');
    // Dragged by the pedals' empty corner, 40 pixels right: closer to the steering.
    const from = await at('#pedals', 0.15, 0.1);
    await hand.down(2, from);
    await hand.move(2, { x: from.x + 20, y: from.y });
    await hand.move(2, { x: from.x + 40, y: from.y });
    await hand.up(2);
    const moved = await phone.locator('#gas').boundingBox();
    assert.ok(Math.abs(moved.x - gas.x - 40) < 6, `the pedals followed the finger (${gas.x} to ${moved.x})`);
    await tap('[data-act="done"]');
    const kept = JSON.parse(await phone.evaluate(() => localStorage.getItem('pad-arrange.drifting')));
    assert.equal(kept.hand, 'left');
    assert.ok(kept.moved.PEDALS.x < 0, 'kept as the right hand would see it, mirrored');
    // Played where it now is.
    await hand.down(3, await at('#gas'));
    await pad((seen) => seen.buttons[7] === 1);
    await hand.up(3);
    await pad((seen) => seen.buttons[7] === 0);
    assert.deepEqual(errors, []);
  },
);
