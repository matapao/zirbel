// The static player's split screen from the library (packages/static/split.ts), with the stub controls: the library's
// Split screen, reached by keyboard, pointer and a phone's d-pad, asks for 2 to 4 panes, each a library of its own
// (pane-library.ts) with a QR code for its seat while nobody holds it. Whoever holds a pane picks its game, which plays
// there as its own frame and instance, a game for one too: its seat's phone is its place 0 and gets its layouts, Home
// brings the pane back to its library while the others play on, and only the focused pane is heard. The address keeps
// the panes' games for a reload, Back leaves every pane in one step, and a game whose zirbel.json says screen.split
// false is in no pane's library, and one whose screen.split is a number plays in that many panes at once at most. The
// screen's remote goes on past the edge of a pane's games into the next pane, into a playing pane by its menu, and a
// speaker marks the pane heard. With Skalet's binary (SKALET=): a net game in two panes is two sessions of its own, and
// a pane that picks a game for several another pane plays asks whether to join that pane's session or start a new one.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calls, focused, frames, screen, SKALET, start, status, stub, tap } from './skalet-browser-fixture.mjs';

const paneFrame = (page, k) => async () =>
  (await page.locator(`.pane[data-place="${k}"] .game-frame`).elementHandle())?.contentFrame();
const pane = (page, k) => page.locator(`.pane[data-place="${k}"]`);
const search = (page) => decodeURIComponent(new URL(page.url()).search);
/** Whether pane k's game is heard now: the gain its Web Audio plays through (one context, kept in the frame). */
const heard = async (page, k) =>
  (await paneFrame(page, k)()).evaluate(() => {
    const scope = /** @type {{ heard?: AudioContext }} */ (globalThis);
    scope.heard ??= new AudioContext();
    return /** @type {GainNode} */ (/** @type {unknown} */ (scope.heard.destination)).gain.value;
  });
const focusedPane = (page) => page.locator('.pane.focused').getAttribute('data-place');
/** Waits until pane k's game is heard (1) or not (0), as the page switches it. */
async function hearing(page, k, value) {
  for (let step = 0; step < 50 && (await heard(page, k)) !== value; step++) await page.waitForTimeout(100);
  assert.equal(await heard(page, k), value, 'P' + k + ' heard');
}

test("the library's Split screen: a library in each pane, whose player picks its game, played as its own", async (t) => {
  const { served, browser } = await start(t);
  const errors = [];
  const page = await screen(browser, served.url + '/', errors);
  await page.locator('#games .cart-play').first().waitFor();
  // The library's focus starts on its games; Split screen is in its tools, above them.
  assert.match(await focused(page), /^game:/);
  await page.keyboard.press('ArrowUp');
  if ((await focused(page)) === 'full') await page.keyboard.press('ArrowRight');
  assert.equal(await focused(page), 'split');
  const before = await page.evaluate(() => history.length);
  await page.keyboard.press('Enter');

  // How many panes: 2 to 4, the most in focus; one is no split, and its digit picks nothing.
  await page.locator('.picker').waitFor();
  assert.equal(search(page), '?split');
  assert.equal(await page.locator('.picker-title').textContent(), 'Split screen');
  assert.deepEqual(await page.locator('.picker-choice').evaluateAll((all) => all.map((one) => one.dataset.key)), [
    'panes:2',
    'panes:3',
    'panes:4',
  ]);
  assert.equal(await focused(page), 'panes:4');
  await page.keyboard.press('Digit1');
  assert.equal(await page.locator('.picker').count(), 1);
  await page.keyboard.press('Digit4');
  await pane(page, 4).locator('.pane-library').waitFor();
  assert.equal(search(page), '?split=4');
  assert.equal(await page.evaluate(() => history.length), before + 1, 'one entry for the split screen');

  // Each pane a library of its own: its place, every game that plays in a pane (not Spinning cube, which keeps out of
  // split screens), and a QR code of its own seat's link, with no code (one typed takes the next free seat).
  for (const k of [1, 2, 3, 4]) {
    const library = pane(page, k).locator('.pane-library');
    assert.equal(await library.locator('.pane-place').textContent(), 'P' + k);
    // Its header is its place alone: a player is called nothing else.
    assert.equal(await library.locator('.pane-head').textContent(), 'P' + k);
    const keys = await library.locator('.pane-game').evaluateAll((all) => all.map((one) => one.dataset.key));
    assert.ok(keys.includes(`p${k}:keyboard-dash`) && keys.includes(`p${k}:kattene-hopper`), keys.join());
    assert.ok(!keys.includes(`p${k}:three-spin`), 'screen.split false');
    const card = library.locator('.phone-card');
    await card.locator('img.qr').waitFor();
    assert.match(await card.getAttribute('data-link'), new RegExp('&skalet\\.seat=' + k + '$'));
    assert.equal(await card.locator('.phone-card-at').isVisible(), false);
  }
  // The screen's keyboard is P1's pane's, which has the focus: its arrows move through P1's games, Enter picks.
  assert.equal(await focusedPane(page), '1');
  assert.equal(await focused(page), 'p1:controller-check');
  await page.keyboard.press('ArrowDown');
  assert.equal(await focused(page), 'p1:keyboard-dash');
  assert.equal(await pane(page, 2).locator('.pane-game.selected').getAttribute('data-key'), 'p2:controller-check');
  await page.keyboard.press('Enter');
  await status(page, () => true, 10_000, paneFrame(page, 1));
  assert.equal(search(page), '?split=4&p1=keyboard-dash');
  assert.equal(await page.evaluate(() => document.activeElement?.closest('.pane')?.dataset.place), '1');
  // The screen picked it, so it plays in it already: no card over it, and its own phone button offers its seat.
  assert.equal(await pane(page, 1).locator('.pane-cover').getAttribute('class'), 'pane-cover');
  await pane(page, 1).getByRole('button', { name: 'P1: play with your phone' }).waitFor();
  await page.keyboard.down('ArrowRight');
  await status(page, (value) => value.x > 520, 10_000, paneFrame(page, 1));
  await page.keyboard.up('ArrowRight');

  // A phone takes P2: P2's header takes its colour, and its QR code goes; the name the host gave the phone shows
  // nowhere. Its d-pad moves P2's selection, never the screen's focus, and A picks: a game for one, in P2, as its own
  // instance, with the phone its place 0.
  await stub(page, 'seat', [{ seat: 2, n: 3, name: 'iPhone', kind: 'phone', connected: true }]);
  await pane(page, 2).locator('.pane-head.held').waitFor();
  assert.equal(await pane(page, 2).locator('.pane-head').textContent(), 'P2');
  assert.doesNotMatch(await page.locator('body').innerText(), /iPhone/);
  assert.equal(await pane(page, 2).locator('.pane-pair').isHidden(), true);
  await tap(page, 2, { 'dpad.x': 1 });
  assert.equal(await pane(page, 2).locator('.pane-game.selected').getAttribute('data-key'), 'p2:derby');
  await tap(page, 2, { 'dpad.x': -1 });
  await tap(page, 2, { a: 1 });
  await pane(page, 2).locator('.game-frame').waitFor();
  assert.equal(search(page), '?split=4&p1=keyboard-dash&p2=controller-check');
  // The phone at seat 2 is P2's game's one place, its gamepad 0, whose press it reads.
  await stub(page, 'input', 2, { 'ls.x': 1 });
  await status(page, (value) => value.places === 1 && value.held !== '', 10_000, paneFrame(page, 2));
  await stub(page, 'input', 2, {});
  assert.equal(await page.evaluate(() => document.activeElement?.closest('.pane')?.dataset.place), '1');
  // Its layouts go to seat 2 alone: the standard pad named for its game.
  const titled = (await calls(page, 'layout')).filter(([, layout]) => layout.title === 'Controller check');
  assert.deepEqual([...new Set(titled.map(([, , seat]) => seat))], [2]);
  // The pane a phone holds has no card over its game, and no phone button.
  assert.equal(await pane(page, 2).locator('.pane-cover.shown').count(), 0);
  assert.equal(await pane(page, 2).locator('.pane-phone').isHidden(), true);

  // Only the focused pane is heard: P1's, until a click plays in P2's.
  assert.deepEqual([await heard(page, 1), await heard(page, 2)], [1, 0]);
  await pane(page, 2).locator('.game-frame').click();
  await page.waitForFunction(() => document.querySelector('.pane.focused')?.dataset.place === '2');
  assert.deepEqual([await heard(page, 1), await heard(page, 2)], [0, 1]);

  // Home on P2's phone brings P2 back to its library, and its phone to the remote; P1 plays on.
  await tap(page, 2, { home: 1 });
  await pane(page, 2).locator('.pane-library').waitFor();
  assert.equal(await pane(page, 2).locator('.game-frame').count(), 0);
  assert.equal(search(page), '?split=4&p1=keyboard-dash');
  const last = (await calls(page, 'layout')).at(-1);
  assert.deepEqual([last?.[1]?.title, last?.[2]], ['Zirbel', 2]);
  assert.equal(await pane(page, 1).locator('.game-frame').count(), 1);
  await stub(page, 'seat', []);

  // P1's back button, by pointer, does the same for P1.
  await pane(page, 1).getByRole('button', { name: 'P1: back to the games' }).click();
  await pane(page, 1).locator('.pane-library').waitFor();
  assert.equal(search(page), '?split=4');

  // A click picks at once, and gives that pane the focus: the same game in P3 and P4, two instances of it.
  await pane(page, 3).locator('[data-key="p3:keyboard-dash"]').click();
  await pane(page, 4).locator('[data-key="p4:keyboard-dash"]').click();
  await status(page, () => true, 10_000, paneFrame(page, 4));
  assert.equal(await focusedPane(page), '4');
  assert.equal(search(page), '?split=4&p3=keyboard-dash&p4=keyboard-dash');
  // A game for one never asks to join another pane's.
  assert.equal(await page.locator('.pane-ask:visible').count(), 0);
  await page.keyboard.press('Space');
  await status(page, (value) => value.jumps === 1, 10_000, paneFrame(page, 4));
  assert.equal((await status(page, () => true, 10_000, paneFrame(page, 3))).jumps, 0, 'P3’s own instance');

  // A reload plays the same games in the same panes: nobody holds them yet, so each shows its seat's card until the
  // screen plays in it.
  await page.reload();
  await status(page, () => true, 10_000, paneFrame(page, 4));
  await status(page, () => true, 10_000, paneFrame(page, 3));
  assert.equal(search(page), '?split=4&p3=keyboard-dash&p4=keyboard-dash');
  assert.equal(await page.locator('.pane-library:visible').count(), 2);
  await page.waitForFunction(() => document.querySelectorAll('.pane-cover.shown').length === 2);
  assert.match(await pane(page, 3).locator('.pane-cover .phone-card').getAttribute('data-link'), /seat=3$/);

  // Back leaves every pane in one step, to the library with Split screen in focus.
  await page.goBack();
  await page.locator('#library-view').waitFor();
  assert.equal(search(page), '');
  assert.equal(await page.locator('.pane').count(), 0);
  assert.equal(await focused(page), 'split');
  assert.equal((await calls(page, 'layout')).at(-1)?.[1]?.title, 'Zirbel');
  // Forward comes back to it.
  await page.goForward();
  await status(page, () => true, 10_000, paneFrame(page, 3));
  assert.deepEqual(errors, []);
});

test("a phone's d-pad opens the split screen too; an address's games that can't play in a pane leave it", async (t) => {
  const { served, browser } = await start(t);
  const errors = [];
  const page = await screen(browser, served.url + '/', errors);
  await page.locator('#games .cart-play').first().waitFor();
  await stub(page, 'seat', [{ seat: 1, n: 2, name: 'Pixel', kind: 'phone', connected: true }]);
  await page.waitForFunction(() => document.querySelector('#players .chip')?.textContent === 'P1');
  await tap(page, 1, { 'dpad.y': -1 });
  if ((await focused(page)) === 'full') await tap(page, 1, { 'dpad.x': 1 });
  assert.equal(await focused(page), 'split');
  await tap(page, 1, { a: 1 });
  await page.locator('.picker').waitFor();
  await tap(page, 1, { 'dpad.x': -1 });
  await tap(page, 1, { 'dpad.x': -1 });
  assert.equal(await focused(page), 'panes:2');
  await tap(page, 1, { a: 1 });
  await pane(page, 2).locator('.pane-library').waitFor();
  // P1's phone holds P1's pane, whose header takes its colour, and its d-pad moves P1's selection.
  assert.equal(await pane(page, 1).locator('.pane-head.held').textContent(), 'P1');
  await tap(page, 1, { 'dpad.x': 1 });
  assert.equal(await pane(page, 1).locator('.pane-game.selected').getAttribute('data-key'), 'p1:derby');
  await stub(page, 'seat', []);
  // Two panes on a landscape screen: one above the other, with the hairline between them.
  const [top, bottom] = await page
    .locator('.pane')
    .evaluateAll((all) => all.map((one) => one.getBoundingClientRect().toJSON()));
  assert.deepEqual([top.width, bottom.width, bottom.y - (top.y + top.height)], [1280, 1280, 1]);
  // The keyboard's Back in a pane's library leaves the split screen, as the browser's does.
  await page.keyboard.press('Escape');
  await page.locator('#library-view').waitFor();
  assert.equal(search(page), '');

  // An address whose games a pane can't play: one that keeps out of split screens, and one there is none of.
  await page.goto(served.url + '/?split=3&p1=three-spin&p2=nothing&p3=keyboard-dash');
  await status(page, () => true, 10_000, paneFrame(page, 3));
  assert.equal(await page.locator('.pane').count(), 3);
  assert.equal(search(page), '?split=3&p3=keyboard-dash');
  assert.equal(await page.locator('.pane-library:visible').count(), 2);
  // An address with no count of panes asks for one.
  await page.goto(served.url + '/?split=9');
  await page.locator('.picker').waitFor();
  await frames(page);
  assert.deepEqual(errors, []);
});

test("the screen's remote goes from pane to pane, into a playing one by its menu, and a speaker marks the pane heard", async (t) => {
  const { served, browser } = await start(t);
  const errors = [];
  const page = await screen(browser, served.url + '/?split=4', errors);
  await pane(page, 4).locator('.pane-library').waitFor();
  /** Presses key until pane k has the screen's focus (past the edge of the games of the pane it is in). */
  const toward = async (key, k) => {
    for (let step = 0; step < 12 && (await focusedPane(page)) !== String(k); step++) await page.keyboard.press(key);
    assert.equal(await focusedPane(page), String(k), key);
  };
  // Four panes, two by two: the arrows go through a pane's games, and past their edge on into the next pane that way,
  // its library with the page's focus.
  assert.equal(await focused(page), 'p1:controller-check');
  await toward('ArrowRight', 2);
  assert.match(await focused(page), /^p2:/);
  await toward('ArrowDown', 4);
  assert.match(await focused(page), /^p4:/);
  await toward('ArrowLeft', 3);
  await toward('ArrowUp', 1);
  assert.match(await focused(page), /^p1:/);

  // P1 plays, picked by pointer: its game has the keys, and a speaker marks it as the pane heard.
  await pane(page, 1).locator('[data-key="p1:keyboard-dash"]').click();
  await status(page, () => true, 10_000, paneFrame(page, 1));
  const speakers = () => page.locator('.pane-heard:visible').evaluateAll((all) => all.map((one) => one.ariaLabel));
  assert.deepEqual(await speakers(), ['P1: heard']);
  // A click in P2's library gives it the focus, and the speaker goes: P2 plays nothing, and P1 isn't heard.
  await pane(page, 2).locator('.pane-head').click();
  assert.equal(await focusedPane(page), '2');
  assert.deepEqual(await speakers(), []);
  await hearing(page, 1, 0);
  // From nowhere, an arrow goes into the focused pane; left past its games goes into P1, which plays: its menu, Play
  // first, and P1 heard again.
  await page.keyboard.press('ArrowLeft');
  assert.match(await focused(page), /^p2:/);
  await toward('ArrowLeft', 1);
  assert.equal(await focused(page), 'p1:play');
  const menu = pane(page, 1).locator('.pane-menu');
  assert.equal(await menu.evaluate((node) => node.matches(':focus-within')), true);
  assert.deepEqual(await menu.locator('button:visible').allTextContents(), ['Play', '‹ Games', 'Phone']);
  assert.deepEqual(await speakers(), ['P1: heard']);
  await hearing(page, 1, 1);
  // Its phone card comes over the game and goes again.
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  assert.equal(await focused(page), 'p1:phone');
  await page.keyboard.press('Enter');
  await pane(page, 1).locator('.pane-cover.shown').waitFor();
  assert.equal(await menu.locator('[data-key="p1:phone"]').getAttribute('aria-pressed'), 'true');
  await page.keyboard.press('Enter');
  await pane(page, 1).locator('.pane-cover.shown').waitFor({ state: 'detached' });
  // Past the menu's edge, on into the next pane; back into P1's menu, and Play gives the game the keys.
  await page.keyboard.press('ArrowRight');
  assert.match(await focused(page), /^p2:/);
  await toward('ArrowLeft', 1);
  assert.equal(await focused(page), 'p1:play');
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement?.classList.contains('game-frame')), true);
  assert.equal(await menu.evaluate((node) => node.matches(':focus-within')), false);
  await page.keyboard.press('Space');
  await status(page, (value) => value.jumps === 1, 10_000, paneFrame(page, 1));

  // Down from P1's menu into P3, up again, and ‹ Games brings P1 back to its library.
  await pane(page, 2).locator('.pane-head').click();
  await page.keyboard.press('ArrowLeft');
  await toward('ArrowLeft', 1);
  await page.keyboard.press('ArrowDown');
  assert.match(await focused(page), /^p3:/);
  await toward('ArrowUp', 1);
  assert.equal(await focused(page), 'p1:play');
  await page.keyboard.press('ArrowRight');
  assert.equal(await focused(page), 'p1:games');
  await page.keyboard.press('Enter');
  await pane(page, 1).locator('.pane-library').waitFor();
  assert.equal(await focused(page), 'p1:keyboard-dash');
  assert.equal(search(page), '?split=4');
  assert.deepEqual(await speakers(), []);
  assert.deepEqual(errors, []);
});

test("a game's screen.split number is the most panes that play it at once", async (t) => {
  const { served, browser } = await start(t);
  const errors = [];
  // Controller check plays in one pane at a time (its zirbel.json's screen.split 1): the address's second goes.
  const page = await screen(browser, served.url + '/?split=3&p1=controller-check&p2=controller-check', errors);
  await status(page, () => true, 10_000, paneFrame(page, 1));
  assert.equal(search(page), '?split=3&p1=controller-check');
  const only = 'Only one pane at a time plays Controller check.';
  assert.equal(await pane(page, 2).locator('.pane-said').textContent(), only);
  assert.equal(await pane(page, 2).locator('.game-frame').count(), 0);
  // Another pane that picks it is told so, and plays nothing, until P1 goes back to its games.
  await pane(page, 3).locator('[data-key="p3:controller-check"]').click();
  assert.equal(await pane(page, 3).locator('.pane-said').textContent(), only);
  assert.equal(await pane(page, 3).locator('.game-frame').count(), 0);
  await pane(page, 1).getByRole('button', { name: 'P1: back to the games' }).click();
  await pane(page, 1).locator('.pane-library').waitFor();
  await pane(page, 3).locator('[data-key="p3:controller-check"]').click();
  await status(page, () => true, 10_000, paneFrame(page, 3));
  assert.equal(await pane(page, 3).locator('.pane-said').textContent(), '');
  assert.equal(search(page), '?split=3&p3=controller-check');
  assert.deepEqual(errors, []);
});

test(
  'with Skalet: a net game in two panes of the split screen is two sessions, one in each',
  { skip: !SKALET && 'SKALET is not set' },
  async (t) => {
    const { served, browser } = await start(t, SKALET);
    const page = await screen(browser, served.url + '/?split=2&p1=net-dots&p2=net-dots');
    const alone = (value) => value.online && value.peers === 0;
    const one = await status(page, alone, 15_000, paneFrame(page, 1));
    const two = await status(page, alone, 15_000, paneFrame(page, 2));
    await page.waitForTimeout(1500);
    assert.equal((await status(page, () => true, 1000, paneFrame(page, 1))).peers, 0);
    assert.equal((await status(page, () => true, 1000, paneFrame(page, 2))).peers, 0);
    assert.ok(one.online && two.online);
  },
);

test(
  'with Skalet: a pane that picks a game for several another pane plays asks to join that one or start a new one',
  { skip: !SKALET && 'SKALET is not set' },
  async (t) => {
    const { served, browser } = await start(t, SKALET);
    const page = await screen(browser, served.url + '/?split=3');
    // P1 picks Net dots, which takes a while to start; P2 picks it too: Join P1's is in focus, New beside it.
    const slow = '**/games/net-dots/index.html';
    await page.route(slow, async (route) => {
      await new Promise((done) => setTimeout(done, 1500));
      // Let go of once the test has seen what it waited for (unroute), it goes on by itself.
      await route.continue().catch(() => {});
    });
    await pane(page, 1).locator('[data-key="p1:net-dots"]').click();
    await pane(page, 2).locator('[data-key="p2:net-dots"]').click();
    const ask = pane(page, 2).locator('.pane-ask');
    await ask.waitFor();
    assert.equal(await ask.locator('.pane-ask-title').textContent(), 'Net dots');
    assert.deepEqual(await ask.locator('.pane-answer').allTextContents(), ['Join P1’s Net dots', 'New Net dots']);
    assert.equal(await focused(page), 'p2:join:1');
    // Back takes the question back, and the split screen stays.
    await page.keyboard.press('Escape');
    await ask.waitFor({ state: 'hidden' });
    assert.equal(search(page), '?split=3&p1=net-dots');
    assert.equal(await focused(page), 'p2:net-dots');
    await page.unroute(slow);
    await status(page, (value) => value.online, 15_000, paneFrame(page, 1));
    // Asked again, Enter joins P1's: two members of one session.
    await page.keyboard.press('Enter');
    await ask.waitFor();
    await page.keyboard.press('Enter');
    const together = (value) => value.online && value.peers === 1;
    await status(page, together, 15_000, paneFrame(page, 2));
    await status(page, together, 15_000, paneFrame(page, 1));
    assert.equal(search(page), '?split=3&p1=net-dots&p2=net-dots@1');

    // In P3, the keyboard moves to New, and Enter starts a session of its own.
    await pane(page, 3).locator('[data-key="p3:net-dots"]').click();
    await pane(page, 3).locator('.pane-ask').waitFor();
    await page.keyboard.press('ArrowDown');
    assert.equal(await focused(page), 'p3:new');
    assert.equal(await pane(page, 3).locator('.pane-answer.selected').textContent(), 'New Net dots');
    await page.keyboard.press('Enter');
    await status(page, (value) => value.online && value.peers === 0, 15_000, paneFrame(page, 3));
    assert.equal(search(page), '?split=3&p1=net-dots&p2=net-dots@1&p3=net-dots');
    assert.equal((await status(page, () => true, 1000, paneFrame(page, 1))).peers, 1);

    // A reload plays them as they were: P2 with P1, P3 alone, each pane in its own space again (the tab keeps them),
    // where opening as many again would be more than the host lets a guest have.
    const kept = (k) =>
      page.evaluate((key) => JSON.parse(sessionStorage.getItem(key) ?? 'null')?.link, 'zirbel.split.p' + k);
    const [one, three] = [await kept(1), await kept(3)];
    assert.ok(one && three && one !== three);
    assert.equal(await kept(2), one);
    await page.reload();
    await status(page, together, 15_000, paneFrame(page, 1));
    await status(page, together, 15_000, paneFrame(page, 2));
    await status(page, (value) => value.online && value.peers === 0, 15_000, paneFrame(page, 3));
    assert.deepEqual([await kept(1), await kept(3)], [one, three]);
  },
);
