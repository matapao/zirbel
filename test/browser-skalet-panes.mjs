// The static player's game as it plays (packages/static/panes.ts), with the stub controls: a game is an entry in the
// browser's history, which its Back leaves in one step, with nothing of Zirbel's on the screen but the phone card, a
// card that never takes focus from the game; compact until this screen plays, then a phone button that opens it while
// a place is free, at any time, and this screen's keys, clicks and taps stay the game's (phone-corner.ts); a game for
// several on one screen asks how many play here (pane-picker.ts) and splits the screen into a pane each, with
// hairlines between them and a card of its own in each pane nobody holds, whose QR code asks for that pane's seat,
// until this screen plays in that pane; the phone at seat 2 drives pane 2 as its gamepad 0, its layouts go to that
// seat alone, and only P1's pane is heard. With Skalet's binary (SKALET=): the panes of a net game are members of one
// session, whose door for other screens waits behind the phone button while a card shows (skalet-browser-fixture.mjs).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calls, focused, frames, screen, SKALET, start, status, stub, tap } from './skalet-browser-fixture.mjs';

/** The frame of pane k. */
const paneFrame = (page, k) => async () =>
  (await page.locator(`.pane[data-place="${k}"] .game-frame`).elementHandle())?.contentFrame();
const card = (page, k) => page.locator(`.pane[data-place="${k}"] .phone-card`);
const boxes = (page) =>
  page.locator('.pane').evaluateAll((panes) => panes.map((pane) => pane.getBoundingClientRect().toJSON()));

test("a game is an entry in the history: Back leaves it, and nothing of Zirbel's shows but the phone card", async (t) => {
  const { served, browser } = await start(t);
  const errors = [];
  const page = await screen(browser, served.url + '/', errors);
  await page.locator('#games .cart-play').first().waitFor();
  const before = await page.evaluate(() => history.length);
  await page.locator('[data-key="game:controller-check"]').click();
  await page.waitForURL(/\?game=controller-check$/);
  assert.equal(await page.evaluate(() => history.length), before + 1, 'one entry for the game');
  await status(page, (value) => value.files === 'read');
  assert.equal(await page.evaluate(() => history.length), before + 1, 'and none for its frame');

  // No bar, no buttons: the game, and the card, compact, with one QR code of the controller link, for the next free seat.
  assert.equal(await page.locator('#game header, #game button').filter({ visible: true }).count(), 0);
  const corner = page.locator('#game .phone-card.card-corner');
  await corner.locator('img.qr').waitFor();
  assert.equal(await page.locator('#game img.qr').count(), 1);
  assert.equal(await corner.getAttribute('data-state'), 'shown');
  assert.match(await corner.getAttribute('class'), /\bcompact\b/);
  assert.match(
    await corner.getAttribute('data-link'),
    /\/\.skalet\/controller#skalet\.space=0123456789ab&skalet\.invite=stub$/,
  );
  assert.equal(await corner.locator('.phone-card-title').textContent(), 'Play with your phone · K7Q2');
  assert.equal(
    await corner.locator('.phone-card-hint').textContent(),
    'Scan with your phone’s camera to use it as a controller',
  );
  // It takes the pointer itself, and never the focus: a click on it leaves the game's frame focused, and folds it into
  // the phone button in its corner.
  assert.equal(await corner.evaluate((shown) => getComputedStyle(shown).pointerEvents), 'auto');
  await corner.click();
  assert.equal(await page.evaluate(() => document.activeElement?.className), 'game-frame');
  await corner.waitFor({ state: 'hidden' });
  const button = page.getByRole('button', { name: 'Play with your phone' });
  await button.waitFor();

  // A phone takes P1, with a word: a game for one has no place left, so the button goes, and comes back as the phone
  // leaves; the card doesn't.
  await stub(page, 'seat', [{ seat: 1, n: 2, name: 'Pixel', kind: 'phone', connected: true }]);
  await page.waitForFunction(() => document.querySelector('#toast.shown')?.textContent === 'P1connected');
  await button.waitFor({ state: 'hidden' });
  await stub(page, 'seat', [{ seat: 2, n: 3, name: 'iPhone', kind: 'phone', connected: true }]);
  await button.waitFor();
  assert.equal(await corner.getAttribute('data-state'), 'hidden');
  await stub(page, 'seat', []);

  // Escape is the game's: it stays. Back leaves in one step, to the library with the game's box in focus.
  await page.keyboard.press('Escape');
  await frames(page);
  assert.equal(await page.locator('#library-view').isHidden(), true);
  await page.goBack();
  await page.locator('#library-view').waitFor();
  assert.equal(new URL(page.url()).search, '');
  assert.equal(await page.locator('.game-frame').count(), 0);
  assert.equal(await focused(page), 'game:controller-check');
  assert.equal((await calls(page, 'layout')).at(-1)?.[1]?.title, 'Zirbel', 'the phones show a remote again');
  // Forward comes back to it.
  await page.goForward();
  await status(page, (value) => value.files === 'read');
  await page.goBack();
  await page.locator('#library-view').waitFor();
  assert.deepEqual(errors, []);
});

test('this screen plays with the phone card out of its way, and a phone can join at any time without leaving', async (t) => {
  const { served, browser } = await start(t);
  const errors = [];
  const page = await screen(browser, served.url + '/', errors);
  await page.locator('[data-key="game:keyboard-dash"]').click();
  await status(page);
  const corner = page.locator('#game .phone-card.card-corner');
  const button = page.getByRole('button', { name: 'Play with your phone' });
  const box = (locator) => locator.evaluate((node) => node.getBoundingClientRect().toJSON());
  const inGame = () => page.evaluate(() => document.activeElement?.className);
  // Nobody plays yet: the card shows compact, its QR code beside its words, as low as the library's.
  await corner.locator('img.qr').waitFor();
  assert.match(await corner.getAttribute('class'), /\bcompact\b/);
  assert.ok((await box(corner)).height < 140, JSON.stringify(await box(corner)));
  assert.equal(await button.isHidden(), true);

  // This screen's first key is the game's, and folds the card into the phone button in its corner.
  await page.keyboard.press('Space');
  await status(page, (value) => value.jumps === 1);
  await corner.waitFor({ state: 'hidden' });
  await button.waitFor();
  assert.equal(await button.getAttribute('aria-expanded'), 'false');
  const small = await box(button);
  assert.ok(small.width <= 60 && small.left < 40 && small.bottom > 680, JSON.stringify(small));
  assert.equal(await inGame(), 'game-frame');

  // The button opens the card full size, over it, and leaves the focus in the game, whose next key folds it again.
  await button.click();
  await page.waitForFunction(() => document.querySelector('#game .phone-card')?.dataset.state === 'shown');
  assert.match(await corner.getAttribute('class'), /\bopen\b/);
  assert.doesNotMatch(await corner.getAttribute('class'), /\bcompact\b/);
  assert.equal(await button.getAttribute('aria-expanded'), 'true');
  assert.ok((await box(corner)).bottom <= (await box(button)).top, 'the card over its button');
  assert.match(await corner.getAttribute('data-link'), /\/\.skalet\/controller#/);
  assert.equal(await inGame(), 'game-frame');
  await page.keyboard.press('Space');
  await status(page, (value) => value.jumps === 2);
  await corner.waitFor({ state: 'hidden' });
  // A click in the game folds it as well, and so does a phone taking a place.
  await button.click();
  await page.waitForFunction(() => document.querySelector('#game .phone-card')?.dataset.state === 'shown');
  await page.mouse.click(640, 200);
  await corner.waitFor({ state: 'hidden' });
  await button.click();
  await page.waitForFunction(() => document.querySelector('#game .phone-card')?.dataset.state === 'shown');
  await stub(page, 'seat', [{ seat: 1, n: 2, name: 'Pixel', kind: 'phone', connected: true }]);
  await corner.waitFor({ state: 'hidden' });
  await button.waitFor({ state: 'hidden' });
  await stub(page, 'seat', []);
  await button.waitFor();

  // With the page's focus outside the game (as a TV's browser may leave it), the d-pad reaches the button: OK opens the
  // card, Escape folds it and goes back to the game. Nothing of this takes a key in the game.
  await page.evaluate(() => document.querySelector('.game-frame')?.blur());
  assert.equal(await page.evaluate(() => document.activeElement === document.body), true);
  await page.keyboard.press('ArrowLeft');
  assert.equal(await focused(page), 'phone');
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => document.querySelector('#game .phone-card')?.dataset.state === 'shown');
  await page.keyboard.press('Escape');
  await corner.waitFor({ state: 'hidden' });
  assert.equal(await inGame(), 'game-frame');
  await page.keyboard.down('ArrowRight');
  await status(page, (value) => value.x > 520);
  await page.keyboard.up('ArrowRight');

  // The browser's Back still leaves the game in one step.
  await page.goBack();
  await page.locator('#library-view').waitFor();
  assert.equal(await page.locator('.phone-button').count(), 0);

  // On a screen as small as a phone's, which its own touch plays, the card starts as the button; a tap opens it.
  const phone = await screen(browser, served.url + '/?game=keyboard-dash', errors, { width: 390, height: 844 });
  await status(phone);
  const own = phone.getByRole('button', { name: 'Play with your phone' });
  await own.waitFor();
  assert.equal(await phone.locator('#game .phone-card').getAttribute('data-state'), 'hidden');
  await own.click();
  await phone.waitForFunction(() => document.querySelector('#game .phone-card')?.dataset.state === 'shown');
  assert.deepEqual(errors, []);
});

test('a game for several on one screen: the picker, then 2 and 4 panes, a QR code in each one nobody holds', async (t) => {
  const { served, browser } = await start(t);
  const page = await screen(browser, served.url + '/');
  await page.locator('#games .cart-play').first().waitFor();
  await page.locator('[data-key="game:net-dots"]').click();
  await page.waitForURL(/\?game=net-dots$/);
  // How many play here: 1 to the game's 4, one in focus, a miniature of each, the one in focus larger.
  const choices = page.locator('.picker-choice');
  assert.deepEqual(await choices.evaluateAll((all) => all.map((one) => one.dataset.key)), [
    'panes:1',
    'panes:2',
    'panes:3',
    'panes:4',
  ]);
  assert.equal(await focused(page), 'panes:1');
  assert.equal(await page.locator('.picker-preview .mini-cell').count(), 1);
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  assert.equal(await focused(page), 'panes:3');
  assert.deepEqual(await page.locator('.picker-preview .mini-cell').allInnerTexts(), ['P1', 'P2', 'P3']);
  // A digit picks at once.
  await page.keyboard.press('Digit2');
  await page.locator('.pane[data-place="2"] .game-frame').waitFor();
  assert.equal(await page.locator('.picker').count(), 0);
  // Two landscape panes on a landscape screen: one above the other, the whole screen but the hairline between them.
  const [top, bottom] = await boxes(page);
  assert.deepEqual(
    [top.x, top.y, top.width, bottom.x, bottom.width, bottom.y + bottom.height],
    [0, 0, 1280, 0, 1280, 720],
  );
  assert.equal(bottom.y - (top.y + top.height), 1);
  // A card in each, whose QR code asks for its pane's seat; no code to type, which would take the next free seat.
  for (const k of [1, 2]) {
    await card(page, k).locator('img.qr').waitFor();
    assert.match(await card(page, k).getAttribute('data-link'), new RegExp('&skalet\\.seat=' + k + '$'));
    assert.equal(await card(page, k).locator('.phone-card-place').innerText(), 'P' + k);
    assert.equal(await card(page, k).locator('.phone-card-at').isVisible(), false);
  }
  assert.equal(
    await page
      .locator('.pane-cover')
      .evaluateAll((all) => all.map((one) => getComputedStyle(one).pointerEvents).join()),
    'none,none',
  );

  // The phone at seat 2 takes pane 2: its card goes, and it is that pane's gamepad 0, and no other's.
  await stub(page, 'seat', [{ seat: 2, n: 3, name: 'iPhone', kind: 'phone', connected: true }]);
  await page.waitForFunction(
    () => document.querySelector('.pane[data-place="2"] .phone-card')?.dataset.state === 'hidden',
  );
  assert.equal(await card(page, 1).getAttribute('data-state'), 'shown');
  await stub(page, 'input', 2, { 'ls.x': 1 });
  const second = await status(page, (value) => value.x === 1, 10_000, paneFrame(page, 2));
  assert.equal(second.pad, 'Zirbel P1', 'the frame’s place 0, P1');
  const first = await status(page, () => true, 10_000, paneFrame(page, 1));
  assert.deepEqual([first.pad, first.x], ['', 0]);
  await stub(page, 'input', 2, {});
  // Each pane's layout went to its own seat alone, never to every phone.
  const own = (await calls(page, 'layout')).filter(([, layout]) => layout.left?.[0]?.type === 'stick');
  assert.deepEqual(
    [...new Set(own.map(([, , seat]) => seat))].sort((a, b) => a - b),
    [1, 2],
  );
  // Only P1's pane is heard.
  const heard = (k) =>
    paneFrame(page, k)().then((frame) => frame.evaluate(() => new AudioContext().destination.constructor.name));
  assert.deepEqual([await heard(1), await heard(2)], ['AudioDestinationNode', 'GainNode']);

  // This screen's own key plays in P1's pane, which has the focus: that pane's card goes, with its dimming. Its place
  // can still take a phone, by the phone button in the corner, whose card asks for P1's seat.
  await page.keyboard.press('ArrowRight');
  await page.waitForFunction(
    () => document.querySelector('.pane[data-place="1"] .phone-card')?.dataset.state === 'hidden',
  );
  assert.equal(await page.locator('.pane-cover.shown').count(), 0);
  const button = page.getByRole('button', { name: 'Play with your phone' });
  await button.click();
  const corner = page.locator('#game .phone-card.card-corner');
  await page.waitForFunction(() => document.querySelector('#game .phone-card.card-corner')?.dataset.state === 'shown');
  assert.match(await corner.getAttribute('data-link'), /&skalet\.seat=1$/);
  assert.equal(await corner.locator('.phone-card-at').isVisible(), false);

  // Back leaves every pane in one step.
  await page.goBack();
  await page.locator('#library-view').waitFor();
  assert.equal(await page.locator('.pane').count(), 0);
  assert.equal((await calls(page, 'layout')).at(-1)?.[1]?.title, 'Zirbel');

  // Again with the phone: its d-pad moves through the choices from the one in focus first, A picks 4.
  await page.locator('[data-key="game:net-dots"]').click();
  await page.locator('.picker').waitFor();
  await tap(page, 2, { 'dpad.x': 1 });
  await tap(page, 2, { 'dpad.x': 1 });
  assert.equal(await focused(page), 'panes:3');
  await tap(page, 2, { 'dpad.x': 1 });
  await tap(page, 2, { a: 1 });
  await page.locator('.pane[data-place="4"] .game-frame').waitFor();
  const four = await boxes(page);
  assert.deepEqual(
    four.map(({ x, y, width, height }) => [x, y, width, height]),
    [
      [0, 0, 639.5, 359.5],
      [640.5, 0, 639.5, 359.5],
      [0, 360.5, 639.5, 359.5],
      [640.5, 360.5, 639.5, 359.5],
    ],
  );
  for (const k of [1, 3, 4]) assert.match(await card(page, k).getAttribute('data-link'), new RegExp('seat=' + k + '$'));
  assert.equal(await card(page, 2).getAttribute('data-state'), 'hidden');
  // A click on a pane's card: this screen plays there, with that pane's focus, and its card goes.
  await card(page, 3).click();
  await page.waitForFunction(
    () => document.querySelector('.pane[data-place="3"] .phone-card')?.dataset.state === 'hidden',
  );
  assert.equal(await page.evaluate(() => document.activeElement?.closest('.pane')?.dataset.place), '3');
  assert.equal(await card(page, 4).getAttribute('data-state'), 'shown');
  // Home on the phone leaves too.
  await tap(page, 2, { home: 1 });
  await page.locator('#library-view').waitFor();
  assert.equal(new URL(page.url()).search, '');
});

test(
  'with Skalet: a net game split in two plays as two members of one session',
  { skip: !SKALET && 'SKALET is not set' },
  async (t) => {
    const { served, browser } = await start(t, SKALET);
    const page = await screen(browser, served.url + '/?game=net-dots');
    // Alone in its room, the choice starts the game.
    await page.locator('.room-panel .screen-door:not([hidden])').waitFor();
    await page.locator('[data-key="panes:2"]').click();
    const together = (value) => value.online && value.peers === 1;
    const one = await status(page, together, 15_000, paneFrame(page, 1));
    const two = await status(page, together, 15_000, paneFrame(page, 2));
    assert.notEqual(one.id, two.id);
    // The panes' cards show; the door for another screen waits behind the phone button.
    assert.equal(await page.locator('img.qr').filter({ visible: true }).count(), 2);
    assert.equal(await page.locator('.corner-door').isHidden(), true);
  },
);
