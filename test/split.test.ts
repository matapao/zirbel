// The desk's split (packages/web/split-place.ts): where its panes go in each width, the line between two, and what the
// line's moves give. The browser tests drag it, hide the thread and bring it back (browser-workspace.mjs).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  evenLine,
  keptWeights,
  moveLine,
  placeSplit,
  weightsOf,
  widths,
  type PlacedLine,
} from '../packages/web/split-place.ts';

const options = { line: 8, min: 280, phone: 600 };

test('one pane fills the desk, two share it with a line between, and a phone’s width stacks them', () => {
  assert.deepEqual(placeSplit([], [0.7, 0.3], { w: 1424, h: 844 }, options), { mode: 'empty', panes: [], line: null });
  assert.deepEqual(placeSplit(['thread'], [0.7, 0.3], { w: 1424.6, h: 844.9 }, options), {
    mode: 'single',
    panes: [{ view: 'thread', box: { x: 0, y: 0, w: 1424, h: 844 } }],
    line: null,
  });
  assert.deepEqual(placeSplit(['game', 'thread'], [0.7, 0.3], { w: 1424, h: 844 }, options), {
    mode: 'tiled',
    panes: [
      { view: 'game', box: { x: 0, y: 0, w: 991, h: 844 } },
      { view: 'thread', box: { x: 999, y: 0, w: 425, h: 844 } },
    ],
    line: { box: { x: 991, y: 0, w: 8, h: 844 }, extents: [991, 425], mins: [280, 280] },
  });
  assert.deepEqual(placeSplit(['game', 'thread'], [0.7, 0.3], { w: 599, h: 800 }, options), {
    mode: 'stacked',
    panes: [
      { view: 'game', box: null },
      { view: 'thread', box: null },
    ],
    line: null,
  });
  // Neither pane narrower than the least, while both fit at it.
  assert.deepEqual(
    placeSplit(['game', 'thread'], [0.95, 0.05], { w: 1000, h: 600 }, options).line?.extents,
    [712, 280],
  );
});

test('two widths add up, by their weights, the pixel rounding leaves to the one that lost more of it', () => {
  assert.deepEqual(widths(1416, [0.7, 0.3], 280), [991, 425]);
  assert.deepEqual(widths(3, [1, 1], 0), [2, 1]);
  assert.deepEqual(widths(100, [0.1, 0.9], 280), [10, 90]);
  assert.deepEqual(widths(992, [0.05, 0.95], 280), [280, 712]);
  assert.deepEqual(widths(10, [Number.NaN, -1], 0), [5, 5]);
  assert.deepEqual(widths(-5, [1, 1], 0), [0, 0]);
  // Weights from widths give the widths back.
  assert.deepEqual(widths(1416, weightsOf([967, 449]), 280), [967, 449]);
});

test('the line moves within both panes’ least widths, evens them, and two keep their share to the hundredth', () => {
  const line: PlacedLine = { box: { x: 991, y: 0, w: 8, h: 844 }, extents: [991, 425], mins: [280, 280] };
  assert.deepEqual(moveLine(line, -24), [967, 449]);
  assert.deepEqual(moveLine(line, 23.6), [1015, 401]);
  assert.deepEqual(moveLine(line, -5000), [280, 1136]);
  assert.deepEqual(moveLine(line, 5000), [1136, 280]);
  assert.deepEqual(moveLine({ ...line, extents: [200, 200] }, 50), [200, 200]);
  assert.deepEqual(evenLine(line), [708, 708]);
  assert.deepEqual(evenLine({ ...line, extents: [1, 2] }), [2, 1]);
  assert.deepEqual(weightsOf([0, 0]), [0.5, 0.5]);
  assert.deepEqual(keptWeights([0.6312, 0.3688]), [0.63, 0.37]);
  assert.deepEqual(keptWeights([0.503, 0.497]), [0.5, 0.5]);
});
