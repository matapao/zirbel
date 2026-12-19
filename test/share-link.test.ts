import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { test, type TestContext } from 'node:test';
import { shareLink } from '../packages/webapps/rooms.ts';

const key = 'a'.repeat(43);
const invite = 'https://tv.example/apps/zirbel/?game=derby#join.space=0123456789ab&join.invite=example&join.key=' + key;
const pad = 'https://tv.example/apps/zirbel/pad/#space=0123456789ab&invite=example&key=' + key + '&seat=2';

test('links use the host helper when available and never include launch credentials', async () => {
  let source = 'export {}';
  const fixture = registerHooks({
    resolve(specifier, context, next) {
      if (specifier !== '/.webapps/rooms.js') return next(specifier, context);
      return { url: 'data:text/javascript,' + encodeURIComponent(source), shortCircuit: true };
    },
  });
  try {
    assert.equal(await shareLink(invite), invite);
    assert.equal(await shareLink(pad), pad);
    const privateURL = invite.replace('#', '#launch=once&token=secret&');
    assert.equal(await shareLink(privateURL), invite);
    source = 'export const pageLink = async href => "wrapped:" + href';
    assert.equal(await shareLink(privateURL), 'wrapped:' + invite);
    assert.equal(await shareLink(pad), 'wrapped:' + pad);
    source = 'export const pageLink = async () => { throw new Error("offline") }';
    await assert.rejects(shareLink(invite), /offline/);
  } finally {
    fixture.deregister();
  }
});

function delayedPictures(t: TestContext) {
  const draws: PromiseWithResolvers<{ link: string }>[] = [];
  const url = 'data:text/javascript,export const qrPicture = () => globalThis.draw()';
  const fixture = registerHooks({
    resolve(specifier, context, next) {
      return specifier === '../web/qr.ts' || specifier === './qr.ts'
        ? { url, shortCircuit: true }
        : next(specifier, context);
    },
  });
  const createElement = () => ({
    dataset: {},
    classList: {
      classes: new Set<string>(),
      toggle(name: string, on: boolean) {
        if (on) this.classes.add(name);
        else this.classes.delete(name);
      },
      contains(name: string) {
        return this.classes.has(name);
      },
    },
    append() {},
    setAttribute() {},
    addEventListener() {},
    replaceChildren() {},
  });
  Object.assign(globalThis, {
    document: { createElement, createElementNS: createElement },
    draw() {
      const next = Promise.withResolvers<{ link: string }>();
      draws.push(next);
      return next.promise;
    },
  });
  t.after(() => {
    fixture.deregister();
    Reflect.deleteProperty(globalThis, 'document');
    Reflect.deleteProperty(globalThis, 'draw');
  });
  return draws;
}

test('a hidden room link can retry, and only the latest drawing wins after A, B, A', async (t) => {
  const draws = delayedPictures(t);
  const { screenDoor } = await import('../packages/static/room-view.ts');
  const door = screenDoor({ title: 'Game', focusable: true, phone: false });
  await door.show(undefined);
  assert.equal(door.element.hidden, true);
  const failed = door.show('A');
  draws[0]?.reject(new Error('offline'));
  await failed;
  assert.equal(door.element.hidden, true);
  const pending = [door.show('A'), door.show('B'), door.show('A')];
  assert.equal(draws.length, 4);
  draws[3]?.resolve({ link: 'current' });
  await pending[2];
  draws[2]?.reject(new Error('too late'));
  draws[1]?.resolve({ link: 'stale' });
  await Promise.all(pending);
  assert.equal(door.element.hidden, false);
  assert.equal(door.element.dataset.link, 'current');
  await door.show(undefined);
  assert.equal(door.element.hidden, true);
  assert.equal(door.element.dataset.link, '');
});

test('a controller card becomes visible only with the current QR link and stays folded when hidden', async (t) => {
  const draws = delayedPictures(t);
  const { paneCard } = await import('../packages/web/phone-card.ts');
  const { card, cover } = paneCard(1);
  const first = card.show({ link: 'A' });
  assert.equal(card.element.dataset.state, 'hidden');
  assert.equal(cover.classList.contains('shown'), false);
  await card.show({ link: 'A', hint: false });
  assert.equal(draws.length, 1);
  assert.equal(card.element.dataset.state, 'hidden');
  draws[0]?.resolve({ link: 'wrapped-A' });
  await first;
  assert.equal(card.link, 'wrapped-A');
  assert.equal(cover.classList.contains('shown'), true);
  const other = card.show({ link: 'B' });
  assert.equal(card.element.dataset.state, 'hidden');
  assert.equal(cover.classList.contains('shown'), false);
  assert.equal(card.element.dataset.link, undefined);
  card.hide();
  draws[1]?.resolve({ link: 'wrapped-B' });
  await other;
  assert.equal(card.link, '');
  assert.equal(card.element.dataset.state, 'hidden');
  assert.equal(cover.classList.contains('shown'), false);
  await card.show({ link: 'B' });
  assert.equal(card.link, 'wrapped-B');
  assert.equal(cover.classList.contains('shown'), true);
  const failed = card.show({ link: 'A' });
  draws[2]?.reject(new Error('offline'));
  await failed;
  assert.equal(card.link, '');
  assert.equal(cover.classList.contains('shown'), false);
  const late = card.show({ link: 'A' });
  const current = card.show({ link: 'C' });
  draws[4]?.resolve({ link: 'wrapped-C' });
  await current;
  draws[3]?.resolve({ link: 'stale' });
  await late;
  assert.equal(card.link, 'wrapped-C');
});
