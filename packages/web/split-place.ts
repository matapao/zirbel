// Where the desk's panes go (split.ts draws them): one pane alone fills the desk; two sit side by side, each its share
// of the width but none narrower than the least a pane is given, with a line between them to drag; in a window
// narrower than a phone's they come one after the other at full width. Pure and without the DOM: the same desk and
// shares give the same whole-pixel boxes every time.

type Box = { x: number; y: number; w: number; h: number };
/** line: the line's width; min: the least a pane beside another is given; phone: below this width the panes stack. */
export type SplitOptions = { line: number; min: number; phone: number };
/** A pane as placed: its box, or none when stacked (full width, its height its own). */
type PlacedPane = { view: string; box: Box | null };
/** The line between two panes side by side, and their widths and least widths along it, for dragging it. */
export type PlacedLine = { box: Box; extents: [number, number]; mins: [number, number] };
export type Placement = {
  mode: 'empty' | 'single' | 'tiled' | 'stacked';
  panes: PlacedPane[];
  line: PlacedLine | null;
};

/** Two whole widths that add up to avail, by their weights: neither below min where both fit at it, and the pixel
 *  that rounding down leaves to the one that lost more of it (to the first, when they lost as much). */
export function widths(avail: number, weights: readonly [number, number], min: number): [number, number] {
  const total = Math.max(0, Math.floor(avail));
  const weight = (x: number) => (Number.isFinite(x) && x > 0 ? x : 1);
  const a = weight(weights[0]);
  const b = weight(weights[1]);
  const first = (total * a) / (a + b);
  const second = (total * b) / (a + b);
  if (2 * min <= total && first < min - 1e-9) return [min, total - min];
  if (2 * min <= total && second < min - 1e-9) return [total - min, min];
  const [down, up] = [Math.floor(first), Math.floor(second)];
  if (down + up === total) return [down, up];
  return first - down >= second - up ? [down + 1, up] : [down, up + 1];
}

/** The panes of views (one or two, in reading order) in a desk of size, two of them by their weights. */
export function placeSplit(
  views: readonly string[],
  weights: readonly [number, number],
  size: { w: number; h: number },
  options: SplitOptions,
): Placement {
  const w = Math.max(0, Math.floor(size.w));
  const h = Math.max(0, Math.floor(size.h));
  const [first, second] = views;
  if (first === undefined) return { mode: 'empty', panes: [], line: null };
  if (w < options.phone) return { mode: 'stacked', panes: views.map((view) => ({ view, box: null })), line: null };
  if (second === undefined) return { mode: 'single', panes: [{ view: first, box: { x: 0, y: 0, w, h } }], line: null };
  const [a, b] = widths(w - options.line, weights, options.min);
  return {
    mode: 'tiled',
    panes: [
      { view: first, box: { x: 0, y: 0, w: a, h } },
      { view: second, box: { x: a + options.line, y: 0, w: b, h } },
    ],
    line: { box: { x: a, y: 0, w: options.line, h }, extents: [a, b], mins: [options.min, options.min] },
  };
}

/** The two widths with the line moved by delta pixels, neither below its minimum; where both minimums no longer fit,
 *  the line stays. */
export function moveLine(line: PlacedLine, delta: number): [number, number] {
  const [left, right] = line.extents;
  const lower = line.mins[0] - left;
  const upper = right - line.mins[1];
  if (lower > upper) return [left, right];
  const change = Math.max(lower, Math.min(upper, Math.round(delta)));
  return [left + change, right - change];
}

/** The two widths made even, the odd pixel to the first. */
export function evenLine(line: PlacedLine): [number, number] {
  const [left, right] = line.extents;
  const first = Math.ceil((left + right) / 2);
  return [first, left + right - first];
}

/** Two widths as weights that add up to one. */
export function weightsOf([a, b]: readonly [number, number]): [number, number] {
  const total = a + b;
  return total > 0 ? [a / total, b / total] : [0.5, 0.5];
}

/** The weights a split is kept by while one of its panes is away: to the hundredth, and even when within half of one. */
export function keptWeights([a, b]: readonly [number, number]): [number, number] {
  if (Math.abs(a - 0.5) < 0.005 && Math.abs(b - 0.5) < 0.005) return [0.5, 0.5];
  const round = (x: number) => Math.round(x * 100) / 100;
  return weightsOf([round(a), round(b)]);
}
