// What the player's browser tests share: the app pnpm test:browser builds with the test games, served by WebApps
// (webapps-serve.mjs, WEBAPPS= its binary), live, or with the stub controls (stub-controls.js) for the runtime's and
// neither spaces nor netcode, where a test sets the seats and their input itself; a browser, a screen's page, the stub's
// calls and a phone's taps; and a game frame's status, its body's data-status.
import { cpSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { chromium } from 'playwright';
import { serveWebApps } from './webapps-serve.mjs';

/** WebApps' binary, which serves the app in every test. */
export const WEBAPPS = process.env.WEBAPPS;
if (!WEBAPPS) throw new Error('Set WEBAPPS to a webapps-shell binary, then run pnpm test:browser.');
const ROOT = path.resolve('dist-webapps-test/zirbel');
if (!existsSync(ROOT + '/app.json')) throw new Error('Build the test package first: pnpm test:browser.');
// The app as the stubbed tests install it, made once a test file asks for it: the stub for its controls, and no spaces
// or netcode, so a game for several plays alone.
let stubbed;
function stubbedApp() {
  if (stubbed) return stubbed;
  const folder = mkdtempSync(path.join(os.tmpdir(), 'zirbel-stubbed-'));
  process.on('exit', () => rmSync(folder, { recursive: true, force: true }));
  stubbed = path.join(folder, 'zirbel');
  cpSync(ROOT, stubbed, { recursive: true });
  cpSync(path.join(import.meta.dirname, 'stub-controls.js'), path.join(stubbed, 'runtime/controls.js'));
  for (const file of ['spaces.js', 'net.js']) rmSync(path.join(stubbed, 'runtime', file));
  return stubbed;
}

/** What a stubbed page logs of the spaces and netcode it has none of. */
export const NO_NET = /\/runtime\/(net|spaces)\.js|\/\.zirbel\/(net|spaces)\.js|status of 404/;

/** The app served by a shell of its own: live, or with the stub controls. */
export const serve = (live = false) => serveWebApps({ binary: WEBAPPS, app: live ? ROOT : stubbedApp() });

/** A browser and the app served (live, or with the stub controls), both closed after the test. */
export async function start(t, live = false) {
  const served = await serve(live);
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
