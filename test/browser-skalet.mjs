// The static player in the browser, as pnpm test:skalet builds it: the shipped games (games/) and the test games
// (test/games/) in dist-skalet-test/package/, served as a Skalet listener serves it (test/skalet-serve.mjs). With the stub
// controls (test/skalet-stub/controls.js): the library's covers moved around with the keyboard and a phone's d-pad, the
// pairing and the players as they join, a game chosen and played full screen in its frame with its files and nothing of
// Zirbel's but a toast as someone joins or leaves, a phone's input as a gamepad, as keys and through zirbel.controls, the
// layouts, pictures and rumble a game asks of the controllers, Home and Escape back to the library, three.js with a model
// beside it, and Kattene Hopper. With Skalet's binary (SKALET=/path/to/skalet, its kernel run by `skalet spaces`): a real
// phone controller paired by the QR code's link, and the games for several screens, by net and by shared state.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { chromium } from 'playwright';
import { serveSkalet } from './skalet-serve.mjs';

const SKALET = process.env.SKALET;
const ROOT = 'dist-skalet-test/package';
if (!existsSync(ROOT + '/skalet.json')) throw new Error('Build the test package first: pnpm test:skalet.');

/** A browser and the served package, both closed after the test. */
async function start(t, skalet) {
  const served = await serveSkalet({ root: path.resolve(ROOT), skalet });
  const browser = await chromium.launch();
  t.after(async () => {
    await browser.close();
    await served.close();
  });
  return { served, browser };
}

/** A page that fails the test on an error of its own or its frame's, or a request that fails. */
async function screen(browser, url, errors = []) {
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('requestfailed', (request) => errors.push('failed: ' + request.url()));
  await page.goto(url);
  return page;
}

/** The game frame's status (its body's data-status), once it has one. */
async function status(page, check = () => true, timeout = 10_000) {
  const until = Date.now() + timeout;
  for (;;) {
    const frame = page.frames().find((item) => item !== page.mainFrame());
    const text = await frame?.evaluate(() => document.body?.dataset.status).catch(() => undefined);
    const value = text ? JSON.parse(text) : undefined;
    if (value && check(value)) return value;
    if (Date.now() > until) throw new Error('The frame never got there: ' + text);
    await page.waitForTimeout(100);
  }
}

const stub = (page, what, ...values) =>
  page.evaluate(([name, list]) => window.__controls[name](...list), [what, values]);
const calls = (page, name) => page.evaluate((kind) => window.__controls.calls.filter((call) => call[0] === kind), name);
const focused = (page) => page.evaluate(() => document.activeElement?.dataset.key ?? '');
/** A tap on a phone: its state with the control, for a few frames, then without. */
async function tap(page, seat, state) {
  await stub(page, 'input', seat, state);
  await page.waitForTimeout(80);
  await stub(page, 'input', seat, {});
  await page.waitForTimeout(80);
}

test('the library, the pairing and the places, and a game played with a phone and its controls', async (t) => {
  const { served, browser } = await start(t);
  const errors = [];
  const page = await screen(browser, served.url + '/', errors);
  await page.locator('#games .cart-play').first().waitFor();
  const titles = await page.locator('#games .cart-play').evaluateAll((cards) => cards.map((card) => card.ariaLabel));
  assert.deepEqual(titles, [
    'Play Controller check',
    'Play Kattene Hopper',
    'Play Keyboard dash',
    'Play Net dots',
    'Play Shared dots',
    'Play Spinning cube',
  ]);
  // A cover's picture where the game has one, and a sunset in its hue where it has none.
  await page.locator('[data-key="game:kattene-hopper"] img.cart-art.on').waitFor();
  assert.equal(await page.locator('[data-key="game:controller-check"] .cart-gen').count(), 1);
  assert.equal(await page.locator('#pair-code').innerText(), 'K7Q2');
  await page.locator('#pair-qr img.qr').waitFor();
  assert.match(await page.locator('#pair-qr').getAttribute('data-link'), /\/\.skalet\/controller#/);
  assert.deepEqual(await page.evaluate(() => window.__controls.opened), [
    { listener: 'play', seats: 8, assign: 'auto', name: 'TV' },
  ]);
  assert.equal(await page.locator('#players .chip').count(), 0, 'nobody has joined');
  assert.equal(await page.locator('#pair.alone').count(), 1);
  assert.equal(await focused(page), 'game:controller-check');
  await page.keyboard.press('ArrowRight');
  assert.notEqual(await focused(page), 'game:controller-check');
  await page.keyboard.press('ArrowLeft');
  assert.equal(await focused(page), 'game:controller-check');
  // Its flip is just under the card: OK turns the card to its back, and moving on turns it again.
  await page.keyboard.press('ArrowDown');
  assert.equal(await focused(page), 'about:game:controller-check');
  await page.keyboard.press('Enter');
  const back = page.getByRole('group', { name: 'About Controller check' });
  await back.waitFor();
  assert.match(await back.innerText(), /1 player/);
  await page.keyboard.press('ArrowUp');
  assert.equal(await focused(page), 'game:controller-check');
  assert.equal(await back.isHidden(), true);
  assert.deepEqual((await calls(page, 'layout')).at(-1)?.[1]?.title, 'Zirbel', 'the phones show a remote');

  // A phone takes P1; its d-pad moves the focus, and its A chooses.
  await stub(page, 'seat', [{ seat: 1, n: 2, name: 'Pixel', kind: 'phone', connected: true }]);
  await page.waitForFunction(() => document.querySelector('#players .chip')?.textContent === 'P1Pixel');
  assert.equal(await page.locator('#pair.alone').count(), 0);
  await tap(page, 1, { 'dpad.x': 1 });
  assert.notEqual(await focused(page), 'game:controller-check');
  await tap(page, 1, { 'dpad.x': -1 });
  assert.equal(await focused(page), 'game:controller-check');
  await tap(page, 1, { a: 1 });
  await page.waitForURL(/\?game=controller-check/);

  // The game: its module, stylesheet, JSON and picture read from its folder, and the phone at place 0.
  assert.deepEqual(await status(page, (value) => value.files !== 'waiting' && value.places === 1), {
    files: 'read',
    places: 1,
    held: 'nothing held · axes 0.0 0.0 0.0 0.0',
    boosts: 0,
  });
  assert.equal(await page.locator('#library-view').isHidden(), true, 'nothing of the library in a game');
  // A stylesheet the game adds as it runs loads, as a game's code-split CSS does.
  const added = await page
    .frames()
    .find((item) => item !== page.mainFrame())
    ?.evaluate(
      () =>
        new Promise((done) => {
          const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: 'style.css' });
          link.addEventListener('load', () => done('load'));
          link.addEventListener('error', () => done('error'));
          document.head.append(link);
        }),
    );
  assert.equal(added, 'load');
  // Someone joins and leaves: a toast each time, and nothing else.
  const pixel = { seat: 1, n: 2, name: 'Pixel', kind: 'phone', connected: true };
  await stub(page, 'seat', [pixel, { seat: 2, name: 'iPhone', kind: 'phone', connected: true }]);
  await page.waitForFunction(() => document.querySelector('#toast.shown')?.textContent === 'P2iPhonejoined');
  await stub(page, 'seat', [pixel]);
  await page.waitForFunction(() => document.querySelector('#toast.shown')?.textContent === 'P2iPhoneleft');
  const layouts = await calls(page, 'layout');
  assert.ok(
    layouts.some(([, layout]) => layout.right?.[0]?.id === 'boost'),
    "the game's own layout reached the phones",
  );
  await stub(page, 'input', 1, { a: 1, 'ls.x': 0.5 });
  await status(page, (value) => value.held === 'A · axes 0.5 0.0 0.0 0.0');
  await stub(page, 'input', 1, {});
  await tap(page, 1, { boost: 1 });
  await status(page, (value) => value.boosts === 1);
  assert.deepEqual((await calls(page, 'rumble')).at(-1), ['rumble', 1, { ms: 80, strong: 0.6, weak: 0 }]);

  // Home comes back to the library, with the game's tile in focus and the remote on the phones.
  await tap(page, 1, { home: 1 });
  await page.locator('#library-view').waitFor();
  assert.equal(await page.locator('#game').isHidden(), true);
  assert.equal(await page.locator('.game-frame').count(), 0);
  assert.equal(await focused(page), 'game:controller-check');
  assert.equal((await calls(page, 'layout')).at(-1)?.[1]?.title, 'Zirbel');

  // The host ends the session: the display opens another, with a pairing of its own.
  await stub(page, 'renew', 'R3NW');
  await page.waitForFunction(() => document.getElementById('pair-code')?.textContent === 'R3NW');
  assert.match(await page.locator('#pair-qr').getAttribute('data-link'), /#renewed$/);
  assert.deepEqual(errors, []);
});

test("a keyboard game's keys from a phone, three.js with a model beside it, and Kattene Hopper", async (t) => {
  const { served, browser } = await start(t);
  const errors = [];
  const page = await screen(browser, served.url + '/?game=keyboard-dash', errors);
  // The page loads the host's controls as it boots, after its own load.
  await page.waitForFunction(() => window.__controls?.opened.length === 1);
  await stub(page, 'seat', [{ seat: 1, name: 'Pixel', kind: 'phone', connected: true }]);
  await status(page);
  await stub(page, 'input', 1, { 'dpad.x': 1 });
  await status(page, (value) => value.x > 520);
  await stub(page, 'input', 1, {});
  await tap(page, 1, { a: 1 });
  await status(page, (value) => value.jumps === 1);
  // What a game says goes with it: the library never shows a game's words as its own.
  const said = 'Pair your phone again at pair.example';
  await page
    .frames()
    .find((item) => item !== page.mainFrame())
    ?.evaluate((text) => {
      // A promise the game rejects and never handles: the frame's SDK tells the page.
      setTimeout(() => void Promise.reject(new Error(text)));
    }, said);
  await page.waitForFunction((text) => document.getElementById('error')?.textContent === text, said);
  // Escape in the game, which it leaves alone, comes back to the library.
  await page.keyboard.press('Escape');
  await page.locator('#library-view').waitFor();
  assert.equal(await focused(page), 'game:keyboard-dash');
  assert.equal(await page.locator('#error').textContent(), '');

  await page.locator('[data-key="game:three-spin"]').click();
  assert.deepEqual(await status(page, (value) => value.model !== 'loading'), {
    revision: '187',
    model: 'loaded',
    turns: 0,
  });
  await page.keyboard.press('Escape');
  await page.locator('#library-view').waitFor();

  await page.locator('[data-key="game:kattene-hopper"]').click();
  const frame = await (async () => {
    for (;;) {
      const found = page.frames().find((item) => item !== page.mainFrame());
      if (found) return found;
      await page.waitForTimeout(100);
    }
  })();
  await frame.waitForFunction(
    () => document.querySelector('#title') && !document.querySelector('#title').hidden,
    null,
    {
      timeout: 30_000,
    },
  );
  assert.equal(
    await frame.evaluate(() => document.fonts.check('600 16px Fredoka')),
    true,
    'its fonts from its stylesheet',
  );
  await page.waitForFunction(() => window.__controls.calls.some((call) => call[0] === 'assets'));
  const [[, pictures]] = await calls(page, 'assets');
  assert.ok(Object.keys(pictures).includes('cat-0'));
  assert.equal((await calls(page, 'theme'))[0]?.[1]?.accent, '#ff7a1a');
  assert.deepEqual(
    errors.filter((text) => !/GL Driver|WebGL|pair\.example/.test(text)),
    [],
  );
});

/** A few of the page's frames, each of which reads the controllers again. */
const frames = (page, count = 10) =>
  page.evaluate(
    (left) =>
      new Promise((done) => {
        const next = () => (--left > 0 ? requestAnimationFrame(next) : done());
        requestAnimationFrame(next);
      }),
    count,
  );

test("this device's gamepad: A held on after a game that can't start is no second choice, and only a standard Home leaves", async (t) => {
  const { served, browser } = await start(t);
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  // The device's gamepads are the test's: window.__pads, as navigator.getGamepads() gives them.
  await context.addInitScript(() => {
    Object.defineProperty(navigator, 'getGamepads', { value: () => window.__pads ?? [], configurable: true });
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const pad = (mapping, ...pressed) =>
    page.evaluate(
      ([kind, down]) => {
        const buttons = Array.from({ length: 17 }, (_, index) => {
          const on = down.includes(index);
          return { pressed: on, touched: on, value: on ? 1 : 0 };
        });
        window.__pads = [{ index: 0, id: 'Pad', connected: true, mapping: kind, buttons, axes: [0, 0, 0, 0] }];
      },
      [mapping, pressed],
    );
  let asked = 0;
  const broken = '**/games/controller-check/index.html';
  await page.route(broken, (route) => {
    asked += 1;
    return route.fulfill({ status: 404, body: 'Not found' });
  });
  await page.goto(served.url + '/');
  await page.locator('#games .cart-play').first().waitFor();
  assert.equal(await focused(page), 'game:controller-check');
  await pad('standard', 0);
  await page.waitForFunction(() =>
    document.getElementById('error')?.textContent?.startsWith('The game could not start'),
  );
  await frames(page);
  assert.equal(asked, 1);
  assert.match(await page.locator('#error').textContent(), /could not start/);

  await pad('standard');
  await page.unroute(broken);
  await frames(page);
  await pad('standard', 0);
  await page.waitForURL(/\?game=controller-check/);
  await pad('standard');
  await status(page, (value) => value.files === 'read');
  // A gamepad without the standard layout has no Home: its button 16 is any button, the game's.
  await pad('', 16);
  await frames(page);
  assert.equal(await page.locator('#library-view').isHidden(), true, 'still in the game');
  await pad('');
  await frames(page);
  await pad('standard', 16);
  await page.locator('#library-view').waitFor();
  assert.deepEqual(errors, []);
});

// Every screen opens a session of the controls, and the kernel lets one address open 3 spaces as a guest: each case
// here has a kernel of its own, as screens on a network have addresses of their own.
const withSkalet = { skip: !SKALET && 'SKALET is not set' };

test('with Skalet: a phone paired by the QR code chooses a game and plays it', withSkalet, async (t) => {
  const { served, browser } = await start(t, SKALET);
  const tv = await screen(browser, served.url + '/');
  await tv.waitForFunction(() => document.getElementById('pair-qr')?.dataset.link);
  assert.match(await tv.locator('#pair-code').innerText(), /^[A-Z0-9]{4,8}$/);
  const phone = await (await browser.newContext({ viewport: { width: 800, height: 400 }, hasTouch: true })).newPage();
  await phone.goto(await tv.locator('#pair-qr').getAttribute('data-link'));
  await tv.waitForFunction(() => document.querySelector('#players .chip')?.textContent?.startsWith('P1'));
  const press = async (id) => {
    const button = phone.locator(`[data-key="${id}"]`).first();
    await button.waitFor();
    const box = await button.boundingBox();
    await phone.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await phone.mouse.down();
    await phone.waitForTimeout(120);
    await phone.mouse.up();
  };
  await press('a');
  await tv.waitForURL(/\?game=controller-check/);
  await status(tv, (value) => value.places === 1);
  await press('boost');
  await status(tv, (value) => value.boosts === 1);
});

for (const { game, together } of [
  { game: 'net-dots', together: (value) => value.online && value.peers === 1 },
  { game: 'shared-dots', together: (value) => value.seats === 2 && value.states === 2 },
])
  test(`with Skalet: ${game} on two screens, the second by the first one's invitation`, withSkalet, async (t) => {
    const { served, browser } = await start(t, SKALET);
    const first = await screen(browser, served.url + '/?game=' + game);
    await first.waitForFunction(() => document.getElementById('invite')?.dataset.link);
    const second = await screen(browser, await first.locator('#invite').getAttribute('data-link'));
    await status(first, together, 15_000);
    await status(second, together, 15_000);
    assert.doesNotMatch(second.url(), /skalet\.invite/, 'the invitation leaves the address');
  });

// A guest's address opens 3 spaces at most: the controls' session and two games' would be all.
test('with Skalet: a game for several screens that could not start holds no space', withSkalet, async (t) => {
  const { served, browser } = await start(t, SKALET);
  const page = await screen(browser, served.url + '/');
  await page.waitForFunction(() => document.getElementById('pair-qr')?.dataset.link);
  const broken = '**/games/net-dots/index.html';
  await page.route(broken, (route) => route.fulfill({ status: 404, body: 'Not found' }));
  for (let tries = 0; tries < 2; tries++) {
    await page.locator('[data-key="game:net-dots"]').click();
    await page.waitForFunction(() => document.getElementById('error')?.textContent?.startsWith('The game could not'));
  }
  await page.unroute(broken);
  await page.locator('[data-key="game:net-dots"]').click();
  await page.waitForFunction(() => document.getElementById('invite')?.dataset.link, null, { timeout: 10_000 });
});
