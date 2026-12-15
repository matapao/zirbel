// The games use a structured clone for JSON settings and roundRect with one circular radius.
// Install just those forms, only inside the game frame and only on browsers that lack them.
function roundRect(this: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, radius = 0) {
  if (![x, y, w, h, radius].every(Number.isFinite)) return;
  if (radius < 0) throw new RangeError('A corner radius cannot be negative.');
  const r = Math.min(radius, Math.abs(w) / 2, Math.abs(h) / 2);
  if (r === 0) {
    this.rect(x, y, w, h);
    return;
  }
  this.moveTo(x + Math.sign(w) * r, y);
  this.arcTo(x + w, y, x + w, y + h, r);
  this.arcTo(x + w, y + h, x, y + h, r);
  this.arcTo(x, y + h, x, y, r);
  this.arcTo(x, y, x + w, y, r);
  this.closePath();
  this.moveTo(x, y);
}

export function gameCompat(host: { structuredClone?: unknown; CanvasRenderingContext2D?: { prototype: object } }) {
  if (typeof host.structuredClone !== 'function')
    host.structuredClone = (value: unknown) => (value === undefined ? value : JSON.parse(JSON.stringify(value)));
  const canvas = host.CanvasRenderingContext2D?.prototype;
  if (canvas && !('roundRect' in canvas))
    Object.defineProperty(canvas, 'roundRect', { value: roundRect, writable: true, configurable: true });
}
