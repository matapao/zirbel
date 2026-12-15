// A public home on a different origin from the app. Both the display and phone use the live loopback shell.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chromium } from 'playwright';
import { serve } from './browser-fixture.mjs';
import { homeServer } from './home-server.mjs';

async function home(browser, parent, src, phone = false) {
  const viewport = phone ? { width: 800, height: 400 } : { width: 1280, height: 720 };
  const page = await browser.newPage({ viewport, hasTouch: phone });
  await page.goto(parent);
  await page.evaluate((url) => {
    const frame = document.querySelector('iframe');
    const origin = new URL(url).origin;
    window.addEventListener('message', ({ source, origin: from, data }) => {
      if (source === frame.contentWindow && from === origin && data?.type === 'webapps.controller')
        window.controller = data.url;
    });
    frame.src = url;
  }, src);
  return page;
}

test('live: the home pairs a phone once and the same pad plays the chosen game', async (t) => {
  const served = await serve(true);
  t.after(() => served.close());
  const site = await homeServer(t, served.url);
  // Trust only this test's disposable loopback key.
  const browser = await chromium.launch({ args: ['--ignore-certificate-errors-spki-list=' + site.spki] });
  t.after(() => browser.close());
  const tv = await home(browser, site.home, site.display);
  const display = tv.frameLocator('iframe');
  await display.locator('#games [data-nav]').first().waitFor();
  await display.locator('#pair .phone-card[data-link]').waitFor();
  await tv.waitForFunction(() => typeof window.controller === 'string');
  const link = await tv.evaluate(() => window.controller);
  const card = await display.locator('#pair .phone-card[data-link]').getAttribute('data-link');
  assert.ok(link === card, 'the home received the pairing card’s exact link');
  assert.ok(link.startsWith(site.display + 'pad/#'));
  const fields = new URLSearchParams(new URL(link).hash.slice(1));
  assert.ok(fields.get('space') && fields.get('invite') && fields.get('key'));

  const phone = await home(browser, site.home, link, true);
  const pad = phone.frameLocator('iframe');
  await display.locator('#players .chip').filter({ hasText: /^P1$/ }).waitFor();
  async function press(key, until) {
    const button = pad.locator('[data-key="' + key + '"]').first();
    await button.waitFor();
    await button.hover();
    await phone.mouse.down();
    try {
      await until.waitFor();
    } finally {
      await phone.mouse.up();
    }
  }
  const game = display.frameLocator('.game-frame');
  await press('a', game.locator('#boosts'));
  await press('boost', game.locator('#boosts').filter({ hasText: /^1$/ }));
});
