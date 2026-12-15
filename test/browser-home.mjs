// A public home on a different origin from the app. Both the display and phone use the live loopback shell.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { start } from './browser-fixture.mjs';

const HOME = 'https://home.localhost';

async function home(browser, src, phone = false) {
  const app = new URL(src);
  const viewport = phone ? { width: 800, height: 400 } : { width: 1280, height: 720 };
  const page = await browser.newPage({ viewport, hasTouch: phone });
  await page.route(HOME + '/', (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: '<style>iframe{position:fixed;inset:0;width:100%;height:100%;border:0}</style><iframe></iframe>',
    }),
  );
  // Node need not resolve the shell's generated *.localhost names. Preserve the exact app Host.
  const fetchLocal = (route) =>
    route.fetch({
      url: 'http://127.0.0.1:' + app.port + new URL(route.request().url()).pathname,
      headers: { host: app.host },
      maxRedirects: 0,
    });
  await page.route(app.origin + '/.webapps/rooms.js', async (route) => {
    // The fixture serves HTTP. Allow sealing only in this trustworthy loopback context, keeping the real
    // WebCrypto, room keys and WebSocket transport. Fail if the client's protocol guard changes.
    const response = await fetchLocal(route);
    const source = await response.text();
    const guard = 'location.protocol === "https:";';
    assert.equal(source.split(guard).length, 2);
    await route.fulfill({ response, body: source.replace(guard, 'isSecureContext;') });
  });
  if (!phone) {
    await page.route(src + 'games/catalog.json', async (route) => {
      const response = await fetchLocal(route);
      await route.fulfill({ response, headers: { ...response.headers(), 'webapps-home': HOME } });
    });
  }
  await page.goto(HOME + '/');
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
  const { served, browser } = await start(t, true);
  const tv = await home(browser, served.url + '/');
  const display = tv.frameLocator('iframe');
  await tv.waitForFunction(() => typeof window.controller === 'string');
  const link = await tv.evaluate(() => window.controller);
  const card = await display.locator('#pair .phone-card[data-link]').getAttribute('data-link');
  assert.ok(link === card, 'the home received the pairing card’s exact link');
  assert.ok(link.startsWith(served.url + '/pad/#'));
  const fields = new URLSearchParams(new URL(link).hash.slice(1));
  assert.ok(fields.get('space') && fields.get('invite') && fields.get('key'));

  const phone = await home(browser, link, true);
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
