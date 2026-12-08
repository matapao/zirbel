// A game's layout on a phone end to end over each host's /pads (Node and, when built, Go): a laptop's game gives its
// phones a slider and a button through zirbel.controls; a phone opens the screen's link (its token), draws them, and
// the game reads the slider's value and the button's press, the button as its gamepad's A too. A tilt: a tap turns it
// on, the phone's motion (Chromium's sensor override) reaches the game as tilt.x and tilt.y, and it comes back on with
// a later layout. Then Kattene Hopper's own layout on the phone starts the game, and Derby's and Drifting's, from their
// zirbel.json, drive them. Run with `pnpm test:browser`.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { chromium, type Browser, type Page } from 'playwright';
import type { PadLayout } from '../packages/sdk/pad-controls.ts';
import { hostsUnderTest } from './helpers.ts';
import { encoded, gameFrame, logged, startHost, until } from './pads-browser-fixture.ts';

const plane = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 4 4%22%3E%3C/svg%3E';
const flyGame = `<!doctype html><pre id="log"></pre><script>
  const log = (line) => { document.getElementById('log').textContent += line + '\\n'; };
  const controls = zirbel.controls;
  controls.assets({ plane: '${plane}' });
  controls.theme({ accent: '#2f7fd6' });
  controls.layout({
    title: 'Fly!',
    left: [{ type: 'slider', id: 'fly', axis: 'y', start: 'Up', end: 'Down', knob: 'plane' }],
    right: [{ type: 'button', id: 'a', label: 'Jump', size: 'l' }],
  });
  let last = '';
  (function tick() {
    controls.update();
    if (controls.pressed('a', 0)) log('pressed a');
    const pad = navigator.getGamepads()[0];
    const line = 'fly ' + controls.value('fly', 0) + ' a ' + controls.active('a', 0) + ' pad ' + (pad ? pad.buttons[0].pressed : '-');
    if (line !== last) log((last = line));
    requestAnimationFrame(tick);
  })();
  log('ready');
</script>`;

// A game steered by tilting: a tilt and a horn, and a menu that has no tilt, between which its A goes. It logs P1's.
const steerGame = `<!doctype html><pre id="log"></pre><script>
  const log = (line) => { document.getElementById('log').textContent += line + '\\n'; };
  const controls = zirbel.controls;
  const steer = {
    title: 'Steer!',
    center: [{ type: 'tilt', id: 'tilt', label: 'Tilt' }],
    right: [{ type: 'button', id: 'b', label: 'Honk' }, { type: 'button', id: 'a', label: 'Menu', size: 'l' }],
  };
  const menu = { title: 'Menu', right: [{ type: 'button', id: 'a', label: 'Back', size: 'l' }] };
  let shown = steer;
  controls.layout(shown);
  log('ready');
  let last = '';
  (function tick() {
    controls.update();
    if (controls.pressed('a', 0)) controls.layout((shown = shown === steer ? menu : steer));
    const line = 'tilt ' + controls.active('tilt', 0) + ' ' + controls.value('tilt.x', 0) + ' ' +
      controls.value('tilt.y', 0) + ' b ' + controls.active('b', 0);
    if (line !== last) log((last = line));
    requestAnimationFrame(tick);
  })();
</script>`;

/** A page in its own context that fails the test on a page error or a policy's refusal. */
async function opener(browser: Browser, failures: string[]) {
  return async (options = {}) => {
    const page = await (await browser.newContext(options)).newPage();
    page.on('pageerror', (error) => failures.push(error.message));
    page.on('console', (message) => {
      if (/Content Security Policy|Refused to/.test(message.text())) failures.push(message.text());
    });
    return page;
  };
}
/** Seats a player on the laptop's page, which is a screen: the token of its link, as the host gave it. */
async function screenOf(page: Page, link: string, ready: (log: string) => boolean) {
  let token = '';
  page.on('websocket', (socket) => {
    if (!socket.url().includes('role=screen')) return;
    socket.on('framereceived', ({ payload }) => {
      const message = typeof payload === 'string' ? (JSON.parse(payload) as { type?: string; token?: string }) : {};
      if (message.type === 'screen' && message.token) token = message.token;
    });
  });
  await page.goto(link);
  await page.locator('#join-form input[name="name"]').fill('Ada');
  await page.locator('#join-form button.primary').click();
  await until(async () => Boolean(gameFrame(page)) && ready(await logged(gameFrame(page)).catch(() => '')), 'the game');
  await until(() => token !== '', 'the screen’s token');
  return token;
}
/** A finger on the phone, by CDP: down at a point of an element (fractions of its box), then up. */
async function touchAt(phone: Page, selector: string, x: number, y: number) {
  const box = (await phone.locator(selector).boundingBox())!;
  const touch = await phone.context().newCDPSession(phone);
  const point = { x: box.x + box.width * x, y: box.y + box.height * y, id: 1 };
  await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
  return () => touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
const mobile = { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true };
/** The phone's motion sensors, which the page may read, set to lie as beta and gamma say (Chromium's override). */
async function sensors(phone: Page) {
  await phone.context().grantPermissions(['accelerometer', 'gyroscope', 'magnetometer']);
  const session = await phone.context().newCDPSession(phone);
  const lean = (beta: number, gamma: number) =>
    session.send('DeviceOrientation.setDeviceOrientationOverride', { alpha: 0, beta, gamma });
  await lean(0, 0);
  return lean;
}

for (const host of hostsUnderTest())
  test(
    'over the ' + host.name + ' host, a phone draws a game’s layout and the game reads its slider and button',
    { timeout: 120_000 },
    async (t) => {
      const link = await startHost(t, [], host.command, encoded({ 'index.html': flyGame }));
      const browser = await chromium.launch();
      t.after(() => browser.close());
      const failures: string[] = [];
      const open = await opener(browser, failures);
      const laptop = await open({ viewport: { width: 1280, height: 860 } });
      const token = await screenOf(laptop, link, (text) => text.includes('ready'));
      const game = gameFrame(laptop);

      // The QR code's link: the screen's token after #.
      const phone = await open(mobile);
      await phone.goto(new URL('/pad?place=0#' + token, link).href);
      const layout = phone.locator('#layout');
      await layout.getByText('Fly!').waitFor();
      assert.equal(await phone.locator('#pad').isHidden(), true, 'the standard pad gives way');
      assert.equal(await layout.locator('[data-own]').textContent(), 'P1');
      assert.equal(await layout.locator('.ctl-knob img').getAttribute('src'), plane);
      assert.equal(await layout.evaluate((element) => element.style.getPropertyValue('--ctl-accent')), '#2f7fd6');
      assert.equal(new URL(phone.url()).hash, '#' + token);

      // A quarter of the way down the slider: its value, and nothing pressed.
      const lift = await touchAt(phone, '[data-slider="fly"]', 0.5, 0.25);
      await until(async () => /fly 0\.2[3-7]\d* a false pad false/.test(await logged(game)), 'the slider’s value');
      await lift();
      await until(async () => (await logged(game)).endsWith('fly null a false pad false\n'), 'the slider let go');
      // The button: pressed, held (the standard pad's A too), and let go.
      const release = await touchAt(phone, '[aria-label="Jump"]', 0.5, 0.5);
      await until(async () => (await logged(game)).includes('pressed a'), 'the button pressed');
      await until(async () => (await logged(game)).includes('a true pad true'), 'the button held, as A');
      await release();
      await until(async () => (await logged(game)).endsWith('fly null a false pad false\n'), 'the button let go');
      assert.deepEqual(failures, []);
    },
  );

for (const host of hostsUnderTest())
  test(
    'over the ' + host.name + ' host, a phone’s tilt goes on with a tap and reaches the game as tilt.x and tilt.y',
    { timeout: 120_000 },
    async (t) => {
      const link = await startHost(t, [], host.command, encoded({ 'index.html': steerGame }));
      const browser = await chromium.launch();
      t.after(() => browser.close());
      const failures: string[] = [];
      const open = await opener(browser, failures);
      const laptop = await open({ viewport: { width: 1280, height: 860 } });
      const token = await screenOf(laptop, link, (text) => text.includes('ready'));
      const game = gameFrame(laptop);
      const reads = (line: string) => async () => (await logged(game)).endsWith(line + '\n');

      const phone = await open(mobile);
      await phone.goto(new URL('/pad?place=0#' + token, link).href);
      const lean = await sensors(phone);
      const tilt = phone.locator('[data-tilt="tilt"]');
      await tilt.waitFor();
      assert.equal(await tilt.getAttribute('aria-pressed'), 'false', 'off until a tap');
      assert.equal(await tilt.getAttribute('aria-label'), 'Tilt');
      await until(reads('tilt false null null b false'), 'nothing tilted');

      // On: level where it began, then the surface's right edge lowered (the phone's bottom, turned to the left).
      await tilt.tap();
      await phone.locator('[data-tilt="tilt"][aria-pressed="true"].ctl-on').waitFor();
      await until(reads('tilt true 0 0 b false'), 'the tilt on, level');
      await lean(15, 0);
      await until(reads('tilt true 0.5 0 b false'), 'the right edge 15° down');
      // Its bottom edge lowered (the phone's left), and the fingers' buttons as they were.
      await lean(0, -15);
      await until(reads('tilt true 0 0.5 b false'), 'the bottom edge 15° down');
      const honk = await touchAt(phone, '[aria-label="Honk"]', 0.5, 0.5);
      await until(reads('tilt true 0 0.5 b true'), 'the horn held as the phone tilts');
      await honk();
      await until(reads('tilt true 0 0.5 b false'), 'the horn let go');

      // A layout without the tilt: none of its keys. The tilt again: on without a tap, measured from where it is now.
      await phone.locator('[aria-label="Menu"]').tap();
      await phone.locator('#layout').getByText('Menu').waitFor();
      await until(reads('tilt false null null b false'), 'no tilt in the menu');
      await phone.locator('[aria-label="Back"]').tap();
      await phone.locator('[data-tilt="tilt"][aria-pressed="true"]').waitFor();
      await until(reads('tilt true 0 0 b false'), 'the tilt on again, from its pitch now');
      await lean(-6, -15);
      await until(reads('tilt true -0.2 0 b false'), 'the left edge 6° down');

      // Off with a tap: none of its keys.
      await tilt.tap();
      await phone.locator('[data-tilt="tilt"][aria-pressed="false"]').waitFor();
      await until(reads('tilt false null null b false'), 'the tilt off');
      assert.equal(await tilt.evaluate((element) => element.classList.contains('ctl-on')), false);
      assert.deepEqual(failures, []);
    },
  );

test('a phone held upright tilts its turned surface; where motion can’t be read or is refused, no tilt shows', async (t) => {
  const link = await startHost(t, [], undefined, encoded({ 'index.html': steerGame }));
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const failures: string[] = [];
  const open = await opener(browser, failures);
  const laptop = await open({ viewport: { width: 1280, height: 860 } });
  const token = await screenOf(laptop, link, (text) => text.includes('ready'));
  const game = gameFrame(laptop);
  const at = (place: number) => new URL('/pad?place=' + place + '#' + token, link).href;

  // Upright, the surface lies turned a quarter: its right edge is the phone's bottom, as it is turned to the left.
  const upright = await open({ ...mobile, viewport: { width: 390, height: 844 } });
  await upright.goto(at(0));
  const lean = await sensors(upright);
  await upright.locator('#layout.ctl-turned [data-tilt="tilt"]').tap();
  await until(async () => (await logged(game)).endsWith('tilt true 0 0 b false\n'), 'the tilt on');
  await lean(15, 0);
  await until(async () => (await logged(game)).endsWith('tilt true 0.5 0 b false\n'), 'the right edge down');

  // No deviceorientation: the layout without its tilt.
  const still = await open(mobile);
  await still.addInitScript(() => Reflect.deleteProperty(globalThis, 'DeviceOrientationEvent'));
  await still.goto(at(1));
  await still.locator('[aria-label="Honk"]').waitFor();
  assert.equal(await still.locator('[data-tilt]').count(), 0);

  // Motion the browser doesn't allow: a tap hides the tilt, and it stays hidden in the layouts that follow.
  const refused = await open(mobile);
  await refused.goto(at(2));
  const tilt = refused.locator('[data-tilt="tilt"]');
  await tilt.tap();
  await tilt.waitFor({ state: 'hidden' });
  assert.equal(await tilt.getAttribute('aria-pressed'), 'false');
  assert.deepEqual(failures, []);
});

/** A game folder's files, base64 by path. */
function folder(root: string) {
  const files: Record<string, string> = {};
  const walk = (directory: string) => {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) walk(path);
      else files[relative(root, path)] = readFileSync(path).toString('base64');
    }
  };
  walk(root);
  return files;
}

test('Kattene Hopper’s layout on a phone starts the game', { timeout: 120_000 }, async (t) => {
  const link = await startHost(t, [], undefined, folder('games/kattene-hopper'));
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const failures: string[] = [];
  const open = await opener(browser, failures);
  const laptop = await open({ viewport: { width: 1280, height: 720 } });
  const refused: string[] = [];
  laptop.on('console', (message) => {
    if (message.text().startsWith('The host refused')) refused.push(message.text());
  });
  const token = await screenOf(laptop, link, () => true);
  const phone = await open(mobile);
  await phone.goto(new URL('/pad#' + token, link).href);
  // Its menu: the cat's picture and name, a d-pad to change cats and a button to play.
  const layout = phone.locator('#layout');
  const play = layout.getByRole('button', { name: 'Spill!' });
  await play.waitFor({ timeout: 60_000 });
  await layout.getByText('Bytt katt med pilene').waitFor();
  assert.equal(await layout.locator('[data-key="dpad:left"]').count(), 1);
  assert.match((await layout.locator('.ctl-image').getAttribute('src')) ?? '', /^data:image\//);
  // Its theme is CSS colours only, which the host takes: the phone wears the game's accent.
  assert.deepEqual(refused, []);
  assert.equal(await layout.evaluate((root) => root.style.getPropertyValue('--ctl-accent')), '#ff7a1a');
  const release = await touchAt(phone, '[aria-label="Spill!"]', 0.5, 0.5);
  await until(async () => (await play.count()) === 0, 'the game to leave its menu');
  await release();
  assert.deepEqual(failures, []);
});

// Derby and Drifting send their phones no layout of their own: their zirbel.json's (controls.layout) is what a phone
// draws as the game starts, over either host, and its GAS is the gamepad's RT in the game's frame. Their WebGL is on
// the GPU where Chromium headless can have it (macOS, by Metal): on SwiftShader they draw a few frames a second.
const GPU = process.platform === 'darwin' ? ['--use-angle=metal', '--ignore-gpu-blocklist'] : [];
for (const host of hostsUnderTest())
  for (const id of ['derby', 'drifting'])
    test(
      `over the ${host.name} host, ${id}’s zirbel.json layout on a phone, whose GAS reaches the game`,
      { timeout: 120_000 },
      async (t) => {
        const declared = (
          JSON.parse(readFileSync(`games/${id}/zirbel.json`, 'utf8')) as { controls: { layout: PadLayout } }
        ).controls.layout;
        const link = await startHost(t, [], host.command, folder('games/' + id));
        const browser = await chromium.launch({ args: GPU });
        t.after(() => browser.close());
        const failures: string[] = [];
        const open = await opener(browser, failures);
        const laptop = await open({ viewport: { width: 1280, height: 720 } });
        const token = await screenOf(laptop, link, () => true);
        const phone = await open(mobile);
        await phone.goto(new URL('/pad#' + token, link).href);
        const layout = phone.locator('#layout');
        await layout.getByText(declared.title ?? '').waitFor({ timeout: 60_000 });
        const zones = [declared.top, declared.left, declared.center, declared.right];
        for (const label of zones.flatMap((zone) => zone ?? []).flatMap((control) => control.label ?? []))
          assert.equal(await layout.getByText(label, { exact: true }).count(), 1, label);
        const game = gameFrame(laptop);
        const release = await touchAt(phone, '[aria-label="GAS"]', 0.5, 0.5);
        await until(() => game.evaluate(() => navigator.getGamepads()[0]?.buttons[7]?.pressed === true), 'RT held');
        await release();
        assert.deepEqual(failures, []);
      },
    );
