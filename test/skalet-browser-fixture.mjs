// What the static player's browser tests share (browser-skalet.mjs, browser-skalet-panes.mjs): the package pnpm
// test:skalet builds, served as a Skalet listener serves it (skalet-serve.mjs) with the stub controls or Skalet's binary
// (SKALET=), or the app pnpm test:webapps builds, as WebApps serves it (webapps-serve.mjs, WEBAPPS= its binary); a
// browser, a screen's page, and the stub's controls (test/skalet-stub/controls.js), its calls and a phone's taps; and a
// game frame's status, its body's data-status.
import { existsSync } from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { serveSkalet } from './skalet-serve.mjs';
import { serveWebApps } from './webapps-serve.mjs';

/** WebApps' binary: the tests that need a host's spaces and controls run on it as they run on Skalet's. */
export const WEBAPPS = process.env.WEBAPPS;
export const SKALET = process.env.SKALET ?? WEBAPPS;
const ROOT = WEBAPPS ? 'dist-webapps-test/zirbel' : 'dist-skalet-test/package';
if (!existsSync(ROOT + (WEBAPPS ? '/app.json' : '/skalet.json')))
  throw new Error('Build the test package first: pnpm test:skalet, or pnpm test:webapps.');

/** The package served: by WebApps where WEBAPPS is set, else as a Skalet listener serves it, with skalet's binary or
 *  the stub controls. */
export const serve = (skalet) =>
  WEBAPPS
    ? serveWebApps({ binary: WEBAPPS, app: path.resolve(ROOT) })
    : serveSkalet({ root: path.resolve(ROOT), skalet });

/** A browser and the served package, both closed after the test. */
export async function start(t, skalet) {
  const served = await serve(skalet);
  const browser = await chromium.launch();
  t.after(async () => {
    await browser.close();
    await served.close();
  });
  return { served, browser };
}

/** A page that fails the test on an error of its own or its frame's, or a request that fails. */
export async function screen(browser, url, errors = [], viewport = { width: 1280, height: 720 }) {
  const page = await (await browser.newContext({ viewport })).newPage();
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('requestfailed', (request) => errors.push('failed: ' + request.url()));
  await page.goto(url);
  return page;
}

/** A frame's status (its body's data-status), once it has one: the first game frame's, or the one given. */
export async function status(page, check = () => true, timeout = 10_000, frameOf) {
  const until = Date.now() + timeout;
  for (;;) {
    const frame = frameOf ? await frameOf() : page.frames().find((item) => item !== page.mainFrame());
    const text = await frame?.evaluate(() => document.body?.dataset.status).catch(() => undefined);
    const value = text ? JSON.parse(text) : undefined;
    if (value && check(value)) return value;
    if (Date.now() > until) throw new Error('The frame never got there: ' + text);
    await page.waitForTimeout(100);
  }
}

export const stub = (page, what, ...values) =>
  page.evaluate(([name, list]) => window.__controls[name](...list), [what, values]);
export const calls = (page, name) =>
  page.evaluate((kind) => window.__controls.calls.filter((call) => call[0] === kind), name);
export const focused = (page) => page.evaluate(() => document.activeElement?.dataset.key ?? '');
/** A tap on a phone: its state with the control, for a few frames, then without. */
export async function tap(page, seat, state) {
  await stub(page, 'input', seat, state);
  await page.waitForTimeout(80);
  await stub(page, 'input', seat, {});
  await page.waitForTimeout(80);
}
/** A few of the page's frames, each of which reads the controllers again. */
export const frames = (page, count = 10) =>
  page.evaluate(
    (left) =>
      new Promise((done) => {
        const next = () => (--left > 0 ? requestAnimationFrame(next) : done());
        requestAnimationFrame(next);
      }),
    count,
  );

/** What a page sees of a browser of 2018: run before the page's own code. */
export function asOld() {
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
