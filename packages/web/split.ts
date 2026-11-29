// The desk's two panes, drawn: each a region with its own body, placed where split-place.ts says, with a line between
// two side by side. The person drags the line (or presses the arrow keys on it, Shift for larger steps; Enter or a
// double-click evens it), and F6 and Shift+F6 move the keyboard from pane to pane. Each pane is drawn once, when the
// split is mounted, and hidden rather than removed while it is away, so what is in it keeps its state. Two panes keep
// the share the person gave them, to the hundredth, while one of them is away.
import {
  evenLine,
  keptWeights,
  moveLine,
  placeSplit,
  weightsOf,
  type Placement,
  type PlacedLine,
  type SplitOptions,
} from './split-place.ts';

export type SplitPane = { view: string; title: string; draw: (body: HTMLElement) => void };
export type SplitHandle = {
  /** Shows these panes, one or two, in reading order; the others are hidden. */
  show: (views: readonly string[]) => void;
};

const STEP = 24;
const LARGE_STEP = 96;

type Pane = { view: string; el: HTMLElement; body: HTMLElement };

export function mountSplit(
  host: HTMLElement,
  o: SplitOptions & { panes: SplitPane[]; weights: [number, number]; label: string },
): SplitHandle {
  const doc = host.ownerDocument;
  const make = (tag: string, className: string) => {
    const el = doc.createElement(tag);
    el.className = className;
    return el;
  };
  const root = make('div', 'split');
  root.tabIndex = -1;
  const area = make('div', 'split-area');
  root.append(area);
  host.append(root);

  let shown: readonly string[] = [];
  let weights = o.weights;
  let placed: Placement = placeSplit([], weights, { w: 0, h: 0 }, o);
  let focus: string | undefined;
  let dragging = false;

  const panes: Pane[] = o.panes.map(({ view, title }) => {
    const el = make('section', 'split-pane');
    el.dataset.view = view;
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', title);
    el.hidden = true;
    const body = make('div', 'split-pane-body');
    body.tabIndex = -1;
    el.append(body);
    area.append(el);
    el.addEventListener('pointerdown', () => (focus = view), true);
    return { view, el, body };
  });
  o.panes.forEach((pane, i) => {
    const body = panes[i]?.body;
    if (body) pane.draw(body);
  });

  const line = make('div', 'split-line');
  line.tabIndex = 0;
  line.hidden = true;
  line.dataset.dir = 'row';
  line.setAttribute('role', 'separator');
  line.setAttribute('aria-orientation', 'vertical');
  line.setAttribute('aria-valuemin', '0');
  line.setAttribute('aria-valuemax', '100');
  line.setAttribute('aria-label', o.label);
  area.append(line);

  const px = (n: number) => n + 'px';
  function layout() {
    placed = placeSplit(shown, weights, { w: area.clientWidth, h: area.clientHeight }, o);
    root.dataset.mode = placed.mode;
    const at = new Set(placed.panes.map((pane) => pane.view));
    for (const pane of panes) pane.el.hidden = !at.has(pane.view);
    placed.panes.forEach(({ view, box }, i) => {
      const pane = panes.find((candidate) => candidate.view === view);
      if (!pane) return;
      const style = pane.el.style;
      if (placed.mode === 'single' && box)
        Object.assign(style, {
          left: '',
          top: '',
          marginLeft: px(box.x),
          width: px(box.w),
          height: px(box.h),
          maxHeight: px(box.h),
        });
      else if (box)
        Object.assign(style, {
          left: px(box.x),
          top: px(box.y),
          marginLeft: '',
          width: px(box.w),
          height: px(box.h),
          maxHeight: '',
        });
      else Object.assign(style, { left: '', top: '', marginLeft: '', width: '', height: '', maxHeight: '' });
      // Stacked, the panes come in reading order.
      if (placed.mode === 'stacked' && area.children[i] !== pane.el)
        area.insertBefore(pane.el, area.children[i] ?? null);
    });
    const between = placed.line;
    line.hidden = !between;
    if (between) {
      const { x, y, w, h } = between.box;
      Object.assign(line.style, { left: px(x), top: px(y), width: px(w), height: px(h) });
      const [first, second] = between.extents;
      line.setAttribute('aria-valuenow', String(Math.round((100 * first) / (first + second))));
    }
  }

  /** The two panes at these widths. */
  const resize = (sizes: [number, number]) => {
    weights = weightsOf(sizes);
    layout();
  };

  line.addEventListener('pointerdown', (event) => {
    const from: PlacedLine | null = placed.line;
    if (event.button !== 0 || !from) return;
    event.preventDefault();
    line.setPointerCapture(event.pointerId);
    line.classList.add('is-drag');
    root.classList.add('is-dragging');
    dragging = true;
    const start = event.clientX;
    const move = (moved: PointerEvent) => resize(moveLine(from, moved.clientX - start));
    const release = () => {
      line.removeEventListener('pointermove', move);
      line.removeEventListener('pointerup', release);
      line.removeEventListener('pointercancel', release);
      line.classList.remove('is-drag');
      root.classList.remove('is-dragging');
      dragging = false;
      layout();
    };
    line.addEventListener('pointermove', move);
    line.addEventListener('pointerup', release);
    line.addEventListener('pointercancel', release);
  });
  line.addEventListener('keydown', (event) => {
    const at = placed.line;
    if (!at || !['ArrowLeft', 'ArrowRight', 'Enter'].includes(event.key)) return;
    event.preventDefault();
    const delta = (event.key === 'ArrowRight' ? 1 : -1) * (event.shiftKey ? LARGE_STEP : STEP);
    resize(event.key === 'Enter' ? evenLine(at) : moveLine(at, delta));
  });
  line.addEventListener('dblclick', () => {
    if (placed.line) resize(evenLine(placed.line));
  });

  // F6 and Shift+F6: from pane to pane in reading order, as between a browser's regions.
  root.addEventListener('keydown', (event) => {
    if (event.key !== 'F6') return;
    const order = placed.panes.map((pane) => pane.view);
    if (!order.length) return;
    event.preventDefault();
    const at = focus ? order.indexOf(focus) : -1;
    const next = order[(at + (event.shiftKey ? -1 : 1) + order.length) % order.length];
    const pane = panes.find((candidate) => candidate.view === next);
    if (!pane) return;
    focus = pane.view;
    pane.el.scrollIntoView({ block: 'nearest' });
    pane.body.focus({ preventScroll: true });
  });

  // A new size lays the panes out in the next frame, once, and never while the line is dragged.
  let laying = 0;
  const view = doc.defaultView ?? window;
  new ResizeObserver(() => {
    if (!dragging && !laying)
      laying = view.requestAnimationFrame(() => {
        laying = 0;
        if (!dragging) layout();
      });
  }).observe(area);

  return {
    show(views) {
      // Leaving two panes for one, the split keeps its share for their return.
      if (shown.length === 2 && views.length !== 2) weights = keptWeights(weights);
      shown = [...views];
      layout();
    },
  };
}
