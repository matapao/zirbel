// The room of a game for several screens (packages/static/game-room.ts, room.ts, room-view.ts), with Skalet's binary
// (SKALET=): such a game opens its room before it plays, with the door for other screens (a QR code of its link, the
// link, Copy link) and the places P1 to P8 as the screens fill them, each with the screen it plays on. A screen that
// opens the link lands in the same room and chooses how many play on it; Screen 1's Start starts the game on every
// screen in the room. Alone, the choice starts the game at once; a screen that comes while it plays, by the door in
// the phone corner, starts at once with its choice; and where the host refuses a space, the game plays on this screen
// alone, and says so. The places are one numbering for every screen: Screen 2's are P2 and P3 on its panes, its QR
// codes, its phones' controller pages, its toasts and in its game.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { screen, SKALET, start, status, WEBAPPS } from './skalet-browser-fixture.mjs';

const withSkalet = { skip: !SKALET && 'SKALET is not set' };
const paneFrame = (page, k) => async () =>
  (await page.locator(`.pane[data-place="${k}"] .game-frame`).elementHandle())?.contentFrame();
const door = (page) => page.locator('.room-panel .screen-door');
/** The room's door, once it shows: its link. */
async function link(page) {
  await page.locator('.room-panel .screen-door:not([hidden])').waitFor();
  return door(page).getAttribute('data-link');
}
const places = (page) => page.locator('.room-place.filled').allTextContents();
const said = (page) => page.locator('.room-said').textContent();
/** Waits until the room shows as many places filled. */
const filled = (page, count) =>
  page.waitForFunction((want) => document.querySelectorAll('.room-place.filled').length === want, count);
/** A phone that opens link: Skalet's controller page. */
async function phoneAt(browser, link) {
  const phone = await (
    await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true })
  ).newPage();
  await phone.goto(link);
  return phone;
}
/** Waits until a phone's controller page names its seat, and only that: P2. */
const says = (phone, place) =>
  phone.waitForFunction((want) => document.querySelector('.ctl-status-text')?.textContent?.trim() === want, place, {
    timeout: 20_000,
  });
/** Waits until a pane's game reads its place 0 by name. */
const named = async (page, k, name) =>
  (await paneFrame(page, k)()).waitForFunction(
    (want) => window.zirbel?.controls?.places?.map((one) => one.place + ' ' + one.name).join() === want,
    '0 ' + name,
    { timeout: 20_000 },
  );

test('with Skalet: a room on two screens, the second split in two, which Screen 1 starts', withSkalet, async (t) => {
  const { served, browser } = await start(t, SKALET);
  const errors = [];
  const first = await screen(browser, served.url + '/?game=net-dots', errors);
  const shared = await link(first);
  // This page's link, by the keys a page of the app's own has: join., or skalet. on an older host.
  assert.match(shared, /\/\?game=net-dots#(join|skalet)\.space=[0-9a-f]{12}&\1\.invite=[^&]+$/);
  assert.deepEqual(await places(first), ['P1Screen 1 · this one']);
  assert.equal(await said(first), 'Others can join from another screen before you start.');
  assert.equal(await first.locator('.room-start').isHidden(), true, 'alone, a choice starts the game');
  assert.equal(await first.locator('img.qr').filter({ visible: true }).count(), 1);
  // Copy link: by the clipboard, or where the page has none, the link selected to copy by hand.
  await door(first).getByRole('button', { name: 'Copy link' }).click();
  await first.waitForFunction(() =>
    /^(Copied|Select and copy it)\.$/.test(document.querySelector('.screen-door-said')?.textContent ?? ''),
  );

  const second = await screen(browser, shared, errors);
  assert.equal(await link(second), shared, 'the same room, by the same link');
  await filled(second, 2);
  assert.doesNotMatch(second.url(), /invite=/, 'the link leaves the address');
  assert.equal(await said(second), 'Screen 1 starts the game.');
  assert.equal(await second.locator('.room-start').isHidden(), true, 'Start is Screen 1’s');
  // Screen 2 splits in two: three places, two of them its own.
  await second.locator('[data-key="panes:2"]').click();
  assert.equal(await second.locator('[data-key="panes:2"]').getAttribute('aria-pressed'), 'true');
  await filled(first, 3);
  assert.deepEqual(await places(first), ['P1Screen 1 · this one', 'P2Screen 2', 'P3Screen 2']);
  assert.deepEqual(await places(second), ['P1Screen 1', 'P2Screen 2 · this one', 'P3Screen 2 · this one']);
  assert.equal(await said(first), 'Start when every screen is in.');
  // A choice on Screen 1 now waits for Start, which takes the focus.
  await first.locator('[data-key="panes:1"]').click();
  assert.equal(await first.evaluate(() => document.activeElement?.dataset.key), 'room:start');
  assert.equal(new URL(first.url()).search, '?game=net-dots');

  // Start: every screen plays, one session of three members.
  await first.keyboard.press('Enter');
  const together = (value) => value.online && value.peers === 2;
  await status(first, together, 15_000, paneFrame(first, 1));
  await status(second, together, 15_000, paneFrame(second, 1));
  await status(second, together, 15_000, paneFrame(second, 2));
  assert.deepEqual(errors, []);
});

test(
  'with Skalet: places are one numbering for every screen: Screen 2, split in two, is P2 and P3 on its panes, QR codes, phones, toasts and game',
  withSkalet,
  async (t) => {
    const { served, browser } = await start(t, SKALET);
    const errors = [];
    const first = await screen(browser, served.url + '/?game=net-dots', errors);
    const second = await screen(browser, await link(first), errors);
    await link(second);
    await filled(second, 2);
    // A phone by Screen 2's own pairing, which its controls seat at the lowest seat free, P1: Screen 2's first place is
    // P2, so there it moves, and its controller page says so.
    await second.waitForFunction(() => document.querySelector('#pair .phone-card')?.dataset.link);
    const own = await second.evaluate(() => document.querySelector('#pair .phone-card')?.dataset.link);
    const one = await phoneAt(browser, own);
    await says(one, 'P2');
    // Split in two, Screen 2 is P2 and P3; Screen 1 starts.
    await second.locator('[data-key="panes:2"]').click();
    await filled(first, 3);
    assert.deepEqual(await places(second), ['P1Screen 1', 'P2Screen 2 · this one', 'P3Screen 2 · this one']);
    // Its panes as they will be, named by those places.
    assert.deepEqual(await second.locator('.picker-preview .mini-cell').allTextContents(), ['P2', 'P3']);
    await first.locator('[data-key="panes:1"]').click();
    await first.keyboard.press('Enter');
    const together = (value) => value.online && value.peers === 2;
    await status(second, together, 15_000, paneFrame(second, 2));
    // Each game's place 0 is named by its room's place, held or not (zirbel.controls.self): P3's pane before a phone
    // holds it, and Screen 1, played by its own keys.
    const self = async (frame) => (await frame).evaluate(() => window.zirbel?.controls?.self);
    assert.deepEqual(
      [
        await self(first.frames().find((frame) => frame !== first.mainFrame())),
        await self(paneFrame(second, 1)()),
        await self(paneFrame(second, 2)()),
      ],
      ['P1', 'P2', 'P3'],
    );

    // Its panes: P2's, which the phone holds, and P3's, whose card asks for seat 3 and says P3.
    const frameTitles = await second.locator('.game-frame').evaluateAll((all) => all.map((frame) => frame.title));
    assert.deepEqual(frameTitles.sort(), ['Net dots · P2', 'Net dots · P3']);
    const card = second.locator('.pane[data-place="2"] .phone-card');
    await card.locator('img.qr').waitFor();
    assert.match(await card.getAttribute('data-link'), /[&#](?:skalet\.|join\.)?seat=3$/);
    assert.equal(await card.locator('.phone-card-place').innerText(), 'P3');
    assert.equal(await second.locator('.pane[data-place="1"] .pane-cover.shown').count(), 0, 'P2 is held');
    const two = await phoneAt(browser, await card.getAttribute('data-link'));
    await says(two, 'P3');
    await second.waitForFunction(() => document.getElementById('toast')?.textContent === 'P3connected');
    // Each pane's game reads its phone as its place 0, by the room's name, and each phone draws its pane's layout.
    await named(second, 1, 'P2');
    await named(second, 2, 'P3');
    for (const phone of [one, two]) await phone.locator('[data-stick="ls"]').waitFor({ timeout: 20_000 });
    // P2's stick moves P2's dot, in the pane of P2.
    const stick = await one.locator('[data-stick="ls"]').boundingBox();
    await one.mouse.move(stick.x + stick.width / 2, stick.y + stick.height / 2);
    await one.mouse.down();
    await one.mouse.move(stick.x + stick.width, stick.y + stick.height / 2, { steps: 4 });
    await status(second, (value) => value.x > 0.5, 15_000, paneFrame(second, 1));
    assert.equal((await status(second, () => true, 1000, paneFrame(second, 2))).x, 0);
    await one.mouse.up();
    // Screen 1 keeps P1, and its phone card the host's own pairing, with its code.
    assert.doesNotMatch(await first.locator('.phone-card.card-corner').getAttribute('data-link'), /seat=/);
    assert.deepEqual(errors, []);
  },
);

test(
  'with Skalet: a screen that comes while the game plays, by the door in the phone corner, starts at once',
  withSkalet,
  async (t) => {
    const { served, browser } = await start(t, SKALET);
    const first = await screen(browser, served.url + '/?game=net-dots');
    const shared = await link(first);
    // Alone, the choice starts the game.
    await first.locator('[data-key="panes:1"]').click();
    await status(first, (value) => value.online && value.peers === 0, 15_000);
    // The phone corner's card opens with the door for another screen beside it, with the same link.
    await first.locator('.phone-card.card-corner').click();
    const corner = first.locator('.corner-door');
    await corner.waitFor();
    assert.equal(await corner.getAttribute('data-link'), shared);
    await first.locator('.phone-card.card-corner').click();
    await corner.waitFor({ state: 'hidden' });

    const second = await screen(browser, shared);
    await link(second);
    await second.waitForFunction(() => document.querySelector('.room-said')?.textContent?.startsWith('The game is on'));
    assert.deepEqual(await places(second), ['P1Screen 1', 'P2Screen 2 · this one']);
    await second.locator('[data-key="panes:1"]').click();
    const together = (value) => value.online && value.peers === 1;
    await status(second, together, 15_000);
    await status(first, together, 15_000);
    // It is P2: its phone card asks for seat 2, whose phone says P2, and its game reads P2 at its place 0.
    const card = second.locator('.phone-card.card-corner');
    await second.waitForFunction(() =>
      document.querySelector('.phone-card.card-corner')?.dataset.link?.endsWith('seat=2'),
    );
    const phone = await phoneAt(browser, await card.getAttribute('data-link'));
    await says(phone, 'P2');
    await named(second, 1, 'P2');
    await second.waitForFunction(() => document.getElementById('toast')?.textContent === 'P2connected');
  },
);

test('with Skalet: a game sharing state on two screens, one each, which Screen 1 starts', withSkalet, async (t) => {
  const { served, browser } = await start(t, SKALET);
  const first = await screen(browser, served.url + '/?game=shared-dots');
  const second = await screen(browser, await link(first));
  await link(second);
  await filled(first, 2);
  // One on each screen: no choice, Start alone, and Screen 1's.
  assert.equal(await first.locator('.picker-choice').count(), 0);
  assert.equal(await second.locator('.room-start').isHidden(), true);
  await first.locator('.room-start').click();
  const together = (value) => value.seats === 2 && value.states === 2;
  await status(first, together, 15_000);
  await status(second, together, 15_000);
});

// A guest's address opens 3 spaces at most on a local host: the controls' session of each screen and one room. WebApps
// keeps no count by address, so there it never refuses one.
test(
  'with Skalet: where the host refuses a room, the game plays on this screen alone, and says so',
  { skip: (!SKALET && 'SKALET is not set') || (WEBAPPS && 'WebApps counts no rooms by address') },
  async (t) => {
    const { served, browser } = await start(t, SKALET);
    const first = await screen(browser, served.url + '/?game=net-dots');
    await link(first);
    const second = await screen(browser, served.url + '/');
    await second.waitForFunction(() => document.querySelector('#pair .phone-card')?.dataset.link);
    await second.locator('[data-key="game:shared-dots"]').click();
    await second.waitForFunction(
      () => document.getElementById('toast')?.textContent === 'Other screens can’t join right now.',
    );
    await status(second, (value) => value.seats === 1, 15_000);
    // No door for another screen, in the room or in the phone corner.
    assert.equal(await second.locator('.room-panel').count(), 0);
    assert.equal(await second.locator('.corner-door').getAttribute('data-link'), '');
  },
);
