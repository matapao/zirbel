import assert from 'node:assert/strict';
import { test } from 'node:test';
import { gameCompat } from '../packages/web/game-compat.ts';

test('a game frame on an older TV copies nested game settings and appends rounded corners to a drawing', () => {
  const turns: number[][] = [];
  const canvas = {
    moveTo(...p: number[]) {
      turns.push(p);
    },
    arcTo(...p: number[]) {
      turns.push(p);
    },
    closePath() {
      turns.push([]);
    },
    rect(...p: number[]) {
      turns.push(p);
    },
  };
  const host = { structuredClone: undefined, CanvasRenderingContext2D: { prototype: canvas } };
  gameCompat(host);
  const game = host as unknown as typeof globalThis;
  const original = { nested: [{ speed: 12 }] };
  const copy = game.structuredClone(original);
  assert.deepEqual(copy, original);
  assert.notEqual(copy.nested[0], original.nested[0]);
  const ctx = game.CanvasRenderingContext2D.prototype;
  ctx.roundRect(2, 3, 10, 4, 9);
  assert.deepEqual(turns, [[4, 3], [12, 3, 12, 7, 2], [12, 7, 2, 7, 2], [2, 7, 2, 3, 2], [2, 3, 12, 3, 2], [], [2, 3]]);
  assert.throws(() => ctx.roundRect(0, 0, 1, 1, -1), RangeError);
  ctx.roundRect(1, 2, 3, 4);
  assert.deepEqual(turns.at(-1), [1, 2, 3, 4]);
});

test('a game frame keeps native implementations', () => {
  const roundRect = () => undefined;
  const host = { structuredClone, CanvasRenderingContext2D: { prototype: { roundRect } } };
  gameCompat(host);
  assert.equal(host.structuredClone, structuredClone);
  assert.equal(host.CanvasRenderingContext2D.prototype.roundRect, roundRect);
});
