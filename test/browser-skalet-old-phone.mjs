// An old phone as a controller (SKALET=, Skalet's binary): a browser of 2018 (iOS 12, Chrome 79), as a page sees one,
// has none of what newer ones added since (pointer events, globalThis, Array at, Object.hasOwn and fromEntries,
// replaceChildren, queueMicrotask, AbortController, a listener's signal, crypto.randomUUID). The phone's page loses them
// before any of its code runs; it still pairs by the QR code's link, chooses a game and plays it with taps.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { screen, SKALET, start, status } from './skalet-browser-fixture.mjs';

/** What a page sees of a browser of 2018: run before the page's own code. */
function asOld() {
  const lose = (on, name) => delete on[name];
  for (const name of ['PointerEvent', 'queueMicrotask', 'AbortController', 'AbortSignal']) lose(window, name);
  lose(Array.prototype, 'at');
  lose(Object, 'hasOwn');
  lose(Object, 'fromEntries');
  lose(Element.prototype, 'replaceChildren');
  lose(Crypto.prototype, 'randomUUID');
  // Listeners that take an options object and never read a signal in it.
  // oxlint-disable-next-line typescript/unbound-method -- kept to be called with each target as this, below
  const add = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function (type, fn, options) {
    const kept =
      typeof options === 'object' && options !== null
        ? { capture: options.capture, once: options.once, passive: options.passive }
        : options;
    return add.call(this, type, fn, kept);
  };
  lose(globalThis, 'globalThis');
}

test(
  'with Skalet: an old phone with none of the newer browsers’ pieces pairs by the QR code, chooses a game and plays it',
  { skip: !SKALET && 'SKALET is not set' },
  async (t) => {
    const { served, browser } = await start(t, SKALET);
    const tv = await screen(browser, served.url + '/');
    await tv.waitForFunction(() => document.querySelector('#pair .phone-card')?.dataset.link);
    const phone = await (
      await browser.newContext({ viewport: { width: 800, height: 400 }, hasTouch: true, isMobile: true })
    ).newPage();
    const errors = [];
    phone.on('pageerror', (error) => errors.push(error.message));
    await phone.addInitScript(asOld);
    await phone.goto(await tv.locator('#pair .phone-card').getAttribute('data-link'));
    assert.equal(await phone.evaluate(() => typeof PointerEvent), 'undefined', 'the phone is as old as it should be');
    await tv.waitForFunction(() => document.querySelector('#players .chip')?.textContent === 'P1');
    const tap = async (id) => {
      const button = phone.locator(`[data-key="${id}"]`).first();
      await button.waitFor();
      const box = await button.boundingBox();
      assert.ok(
        box.width > 40 && box.height > 40,
        `${id} is drawn at a size a thumb can press: ${box.width}×${box.height}`,
      );
      await phone.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
    };
    await tap('a');
    await tv.waitForURL(/\?game=controller-check/);
    await status(tv, (value) => value.places === 1);
    await tap('boost');
    await status(tv, (value) => value.boosts === 1);
    assert.deepEqual(errors, []);
  },
);
