// How a screen splits into panes for split screen: rows of panes (or columns, tmux's main and side), every pane in its
// place in a grid with no empty cells, each row as even as the count allows and a shorter last row's panes wider. The
// grid chosen is the one whose panes' shapes come closest to the game's (16:9 for a landscape game, 9:16 for a portrait
// one) on a screen of this shape; on a tie, rows before columns, and panes wider than the game's for a landscape game,
// taller for a portrait one. P1 is at the top left, and the others follow along its row (in columns, down its column).

/** A pane's place: its first column and row in the grid (from 1) and how many it spans. */
type Cell = { column: number; row: number; columns: number; rows: number };
/** The grid: its columns and rows, and each pane's cell in order. */
export type Grid = { columns: number; rows: number; cells: Cell[] };
export type Orientation = 'landscape' | 'portrait';

const LANDSCAPE = 16 / 9;
const greatest = (a: number, b: number): number => (b ? greatest(b, a % b) : a);
const least = (a: number, b: number) => (a / greatest(a, b)) * b;

/** count panes in lines lines, as even as they can be: the first lines take one more where they can't all be even. */
function perLine(count: number, lines: number) {
  const base = Math.floor(count / lines);
  return Array.from({ length: lines }, (_, at) => base + (at < count % lines ? 1 : 0));
}

/** The shapes (width over height) of the panes, lines of them holding counts each, on a screen of shape aspect: in
 *  rows, a pane is the screen's width over the row's panes and its height over the rows; in columns, turned. */
const shapesOf = (counts: number[], aspect: number, across: boolean) =>
  counts.flatMap((inLine) =>
    Array.from({ length: inLine }, () =>
      across ? (aspect * inLine) / counts.length : (aspect * counts.length) / inLine,
    ),
  );

/** How far a list of pane shapes is from the game's shape: the sum of how many times wider or taller each is, as
 *  logarithms; and how many are on the far side of it from a landscape game's wider panes, for a tie. */
function distance(shapes: number[], target: number, orientation: Orientation) {
  let score = 0,
    across = 0;
  for (const shape of shapes) {
    const off = Math.log(shape / target);
    score += Math.abs(off);
    if (orientation === 'landscape' ? off < -1e-9 : off > 1e-9) across += 1;
  }
  return { score, across };
}

/** The grid for count panes (1 to 8) on a screen width × height, for a game of orientation. */
export function paneGrid(count: number, width: number, height: number, orientation: Orientation = 'landscape'): Grid {
  const panes = Math.max(1, Math.min(8, Math.floor(count)));
  const aspect = width > 0 && height > 0 ? width / height : LANDSCAPE;
  const target = orientation === 'portrait' ? 1 / LANDSCAPE : LANDSCAPE;
  let best: { score: number; across: number; grid: Grid } | undefined;
  // Rows first, then columns: on a tie, rows win, then the panes on the game's side of its shape, then fewer lines.
  for (const columns of [false, true])
    for (let lines = 1; lines <= panes; lines++) {
      const counts = perLine(panes, lines);
      const { score, across } = distance(shapesOf(counts, aspect, columns), target, orientation);
      if (best && (score > best.score + 1e-9 || (score > best.score - 1e-9 && (columns || across >= best.across))))
        continue;
      best = { score, across, grid: gridOf(counts, columns) };
    }
  return best?.grid ?? { columns: 1, rows: 1, cells: [{ column: 1, row: 1, columns: 1, rows: 1 }] };
}

/** The grid of lines (rows, or columns when across) holding counts panes each. */
function gridOf(counts: number[], across: boolean): Grid {
  const span = counts.reduce(least, 1);
  const cells: Cell[] = [];
  counts.forEach((inLine, line) => {
    for (let at = 0; at < inLine; at++) {
      const along = (span / inLine) * at + 1;
      const length = span / inLine;
      cells.push(
        across
          ? { column: line + 1, row: along, columns: 1, rows: length }
          : { column: along, row: line + 1, columns: length, rows: 1 },
      );
    }
  });
  return across ? { columns: counts.length, rows: span, cells } : { columns: span, rows: counts.length, cells };
}

/** Lays panes (or a miniature's cells) out in a CSS grid of the container: each in its cell, in order. */
export function placeCells(container: HTMLElement, panes: readonly HTMLElement[], grid: Grid) {
  container.style.gridTemplateColumns = 'repeat(' + grid.columns + ', minmax(0, 1fr))';
  container.style.gridTemplateRows = 'repeat(' + grid.rows + ', minmax(0, 1fr))';
  panes.forEach((pane, at) => {
    const cell = grid.cells[at];
    if (!cell) return;
    pane.style.gridColumn = cell.column + ' / span ' + cell.columns;
    pane.style.gridRow = cell.row + ' / span ' + cell.rows;
  });
}
