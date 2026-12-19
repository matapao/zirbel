// The player in the browser, as pnpm test:browser builds it: the shipped games (games/) and the test games
// (test/games/) in dist-webapps-test/zirbel/, served by WebApps (webapps-serve.mjs). With the stub controls
// (stub-controls.js): the library's covers moved around with the keyboard and a phone's d-pad, the
// pairing and the players as they join, a game chosen and played full screen in its frame with its files and nothing of
// Zirbel's but a toast as someone joins or leaves, a phone's input as a gamepad, as keys and through zirbel.controls, the
// layouts (a tilt as the game sent it), pictures and rumble a game asks of the controllers,
// Home and the browser's Back to the library (never Escape, the game's), three.js with a model beside it, and Kattene
// Hopper (browser-fixture.mjs). Live: a real phone controller paired by the QR code's link, and the games for several screens, by net and by shared state.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calls, focused, frames, NO_NET, screen, start, status, stub, tap } from './browser-fixture.mjs';

test('a game sees an already connected phone even when its state did not change during launch', async (t) => {
  const { served, browser } = await start(t);
  const page = await screen(browser, served.url + '/');
  await page.locator('#pair .phone-card-qr img.qr').waitFor();
  await stub(page, 'seat', [{ seat: 1, n: 2, kind: 'phone', connected: true }]);
  await stub(page, 'input', 1, { 'ls.x': 0.25 });
  await page.locator('#players .chip').waitFor();
  await frames(page, 3);
  await page.locator('[data-key="game:controller-check"]').click();
  const first = await status(page, (value) => value.places === 1 && value.held !== '');
  assert.match(first.held, /axes 0\.3 0\.0 0\.0 0\.0$/);
});

test('the library, the pairing and the places, and a game played with a phone and its controls', async (t) => {
  const { served, browser } = await start(t);
  const errors = [];
  const page = await screen(browser, served.url + '/', errors);
  await page.locator('#games .cart-play').first().waitFor();
  const titles = await page.locator('#games .cart-play').evaluateAll((cards) => cards.map((card) => card.ariaLabel));
  assert.deepEqual(titles, [
    'Play Controller check',
    'Play Derby',
    'Play Drifting',
    'Play Kattene Hopper',
    'Play Keyboard dash',
    'Play Net dots',
    'Play Shared dots',
    'Play Spinning cube',
  ]);
  // A cover's picture where the game has one, and a sunset in its hue where it has none.
  await page.locator('[data-key="game:kattene-hopper"] img.cart-art.on').waitFor();
  assert.equal(await page.locator('[data-key="game:controller-check"] .cart-gen').count(), 1);
  // A game's back says what it is and what it credits, never who made it.
  const about = page.getByRole('group', { name: 'About Drifting', includeHidden: true });
  assert.equal((await about.locator('.cart-credits li').count()) > 0, true);
  assert.doesNotMatch(await about.textContent(), /Made by/);
  // No code to type: a phone joins by the QR code alone.
  assert.equal(await page.locator('#pair .phone-card-code').count(), 0);
  await page.locator('#pair .phone-card-qr img.qr').waitFor();
  assert.match(await page.locator('#pair .phone-card').getAttribute('data-link'), /\/pad\/#/);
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
  // A back taller than the room under its card's top (Drifting's credits) moves up, or scrolls in itself, on the page.
  await page.getByRole('button', { name: 'About Drifting' }).click();
  const tall = await page.getByRole('group', { name: 'About Drifting' }).evaluate(async (node) => {
    await Promise.all(node.getAnimations().map((animation) => animation.finished));
    const { top, bottom } = node.getBoundingClientRect();
    return { top, bottom };
  });
  assert.ok(tall.top >= 0 && tall.bottom <= 720, JSON.stringify(tall));
  await page.keyboard.press('Escape');
  await page.locator('[data-key="game:controller-check"]').focus();
  assert.deepEqual((await calls(page, 'layout')).at(-1)?.[1]?.title, 'Zirbel', 'the phones show a remote');

  // A phone takes P1; its d-pad moves the focus, and its A chooses.
  await stub(page, 'seat', [{ seat: 1, n: 2, name: 'Pixel', kind: 'phone', connected: true }]);
  // Called by its place alone, whatever the host named the phone.
  await page.waitForFunction(() => document.querySelector('#players .chip')?.textContent === 'P1');
  assert.equal(await page.locator('#pair.alone').count(), 0);
  await tap(page, 1, { 'dpad.x': 1 });
  assert.notEqual(await focused(page), 'game:controller-check');
  await tap(page, 1, { 'dpad.x': -1 });
  assert.equal(await focused(page), 'game:controller-check');
  await tap(page, 1, { a: 1 });
  await page.waitForURL(/\?game=controller-check/);

  // The game: its module, stylesheet, JSON and picture read from its folder, and the phone at place 0.
  assert.deepEqual(
    await status(page, (value) => value.files !== 'waiting' && value.places === 1 && value.held !== '', 30_000),
    {
      files: 'read',
      places: 1,
      held: 'nothing held · axes 0.0 0.0 0.0 0.0',
      boosts: 0,
    },
  );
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
  // Someone joins and leaves: a toast each time, and nothing else. A player is its place: the name the host gave its
  // phone reaches neither the screen nor the game.
  const pixel = { seat: 1, n: 2, name: 'Pixel', kind: 'phone', connected: true };
  await stub(page, 'seat', [pixel, { seat: 2, name: 'iPhone', kind: 'phone', connected: true }]);
  await page.waitForFunction(() => document.querySelector('#toast.shown')?.textContent === 'P2connected');
  const game = page.frames().find((item) => item !== page.mainFrame());
  const places = await game.evaluate(() => JSON.stringify(window.zirbel?.controls?.places ?? []));
  assert.match(places, /"P2"/);
  assert.doesNotMatch(places + (await page.locator('body').innerText()), /Pixel|iPhone/);
  await stub(page, 'seat', [pixel]);
  await page.waitForFunction(() => document.querySelector('#toast.shown')?.textContent === 'P2left');
  const layouts = await calls(page, 'layout');
  assert.ok(
    layouts.some(([, layout]) => layout.right?.[0]?.id === 'boost'),
    "the game's own layout reached the phones",
  );
  // The host's controls get the layout as the game sent it, its tilt too: every the controller page draws one.
  const own = layouts.find(([, layout]) => layout.right?.[0]?.id === 'boost')?.[1];
  assert.deepEqual(own?.center, [{ type: 'tilt', id: 'steer', label: 'Tilt' }], 'the tilt kept');
  assert.equal(own?.left?.[0]?.id, 'speed');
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
  await page.waitForFunction(() => document.querySelector('#pair .phone-card')?.dataset.link?.endsWith('#renewed'));
  assert.match(await page.locator('#pair .phone-card').getAttribute('data-link'), /#renewed$/);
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
  // Escape is the game's: it stays. Home on a phone comes back to the library, which this tab opened no entry of.
  await page.keyboard.press('Escape');
  await frames(page);
  assert.equal(await page.locator('#library-view').isHidden(), true, 'still in the game');
  await tap(page, 1, { home: 1 });
  await page.locator('#library-view').waitFor();
  assert.equal(new URL(page.url()).search, '');
  assert.equal(await focused(page), 'game:keyboard-dash');
  assert.equal(await page.locator('#error').textContent(), '');

  await page.locator('[data-key="game:three-spin"]').click();
  assert.deepEqual(await status(page, (value) => value.model !== 'loading'), {
    revision: '187',
    model: 'loaded',
    turns: 0,
  });
  await page.goBack();
  await page.locator('#library-view').waitFor();

  // A game for several: its room asks how many play on this screen first.
  await page.locator('[data-key="game:kattene-hopper"]').click();
  await page.locator('[data-key="panes:1"]').click();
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
  // The phones show its colours and its own words, which name a seat by its number: in a room, its place's.
  const [, theme, texts] = (await calls(page, 'theme')).find(([, colours]) => colours.accent) ?? [];
  assert.equal(theme?.accent, '#ff7a1a');
  assert.equal(texts?.playing, 'Spiller {seat}');
  // The stub controls come without the net module, which the game plays together through: it goes on alone.
  assert.deepEqual(
    errors.filter((text) => !/GL Driver|WebGL|pair\.example/.test(text) && !NO_NET.test(text)),
    [],
  );
});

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

test('live: a phone paired by the QR code chooses a game and plays it', async (t) => {
  const { served, browser } = await start(t, true);
  const tv = await screen(browser, served.url + '/');
  await tv.waitForFunction(() => document.querySelector('#pair .phone-card')?.dataset.link);
  assert.equal(await tv.locator('#pair .phone-card-code').count(), 0);
  const phone = await (await browser.newContext({ viewport: { width: 800, height: 400 }, hasTouch: true })).newPage();
  await phone.goto(await tv.locator('#pair .phone-card').getAttribute('data-link'));
  await tv.waitForFunction(() => document.querySelector('#players .chip')?.textContent === 'P1');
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

// A guest's address opens 3 spaces at most on a local host: the controls' session and two others. A room closes as its
// last member leaves, so tries that fail hold none; and a page loaded again goes back into its room.
test('live: a game for several screens that could not start holds no space, and a reload keeps its room', async (t) => {
  const { served, browser } = await start(t, true);
  const page = await screen(browser, served.url + '/');
  await page.waitForFunction(() => document.querySelector('#pair .phone-card')?.dataset.link);
  const broken = '**/games/net-dots/index.html';
  const room = async () => {
    await page.locator('.room-panel .screen-door:not([hidden])').waitFor();
    return page.locator('.room-panel .screen-door').getAttribute('data-link');
  };
  await page.route(broken, (route) => route.fulfill({ status: 404, body: 'Not found' }));
  for (let tries = 0; tries < 3; tries++) {
    await page.locator('[data-key="game:net-dots"]').click();
    await room();
    await page.locator('[data-key="panes:1"]').click();
    await page.waitForFunction(() => document.getElementById('error')?.textContent?.startsWith('The game could not'));
  }
  await page.unroute(broken);
  await page.locator('[data-key="game:net-dots"]').click();
  const before = await room();
  await page.reload();
  assert.equal(await room(), before, 'the same room');
  await page.locator('[data-key="panes:1"]').click();
  await status(page, (value) => value.online, 15_000);
});
