// A game's layout on a phone end to end over each host's /pads (Node and, when built, Go): a laptop's game gives its
// phones a slider and a button through zirbel.controls; a phone opens the screen's link (its token), draws them, and
// the game reads the slider's value and the button's press, the button as its gamepad's A too. Then Kattene Hopper's
// own layout on the phone starts the game, and Derby's and Drifting's, from their zirbel.json, drive them. Run with
// `pnpm test:browser`.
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
