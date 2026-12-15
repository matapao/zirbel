// The controller page and a game's own pad page (packages/runtime/controls/controller/pages.ts): a game's page whose
// layout names no page goes back to the controller page this tab came from, or, where the tab kept none, to the app's
// pad/.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { followFrom, leaveFor, type Here } from '../packages/runtime/controls/controller/pages.ts';

const HASH = '#join.space=0123456789ab';

function at(pathname: string): Here & { went: string[] } {
  const went: string[] = [];
  return {
    href: `https://zirbel.example${pathname}${HASH}`,
    pathname,
    hash: HASH,
    went,
    replace(url) {
      went.push(url);
    },
  };
}

/** One tab's sessionStorage (test/setup.ts takes Node's away). */
class TabStorage implements Storage {
  readonly #items = new Map<string, string>();
  get length(): number {
    return this.#items.size;
  }
  clear(): void {
    this.#items.clear();
  }
  getItem(key: string): string | null {
    return this.#items.get(key) ?? null;
  }
  key(index: number): string | null {
    return Array.from(this.#items.keys())[index] ?? null;
  }
  removeItem(key: string): void {
    this.#items.delete(key);
  }
  setItem(key: string, value: string): void {
    this.#items.set(key, value);
  }
}

test('a game’s page in a tab with no storage goes back to the app’s pad/, keeping the space', () => {
  const game = at('/apps/zirbel/games/derby/pad/');
  assert.equal(followFrom(null, game), true);
  assert.equal(game.went.length, 1);
  assert.match(game.went[0] ?? '', /\/pad\/#join\.space=0123456789ab$/);
  assert.doesNotMatch(game.went[0] ?? '', /\/\./);
});

test('a game’s page goes back to the controller page that sent it there', (t) => {
  Object.defineProperty(globalThis, 'sessionStorage', { value: new TabStorage(), configurable: true });
  t.after(() => Reflect.deleteProperty(globalThis, 'sessionStorage'));
  const pad = at('/apps/zirbel/pad/');
  assert.equal(leaveFor({ page: '/apps/zirbel/games/derby/pad/' }, pad), true);
  assert.equal(pad.went.length, 1);
  const game = at('/apps/zirbel/games/derby/pad/');
  assert.equal(followFrom(null, game), true);
  assert.deepEqual(game.went, [`/apps/zirbel/pad/${HASH}`]);
});
