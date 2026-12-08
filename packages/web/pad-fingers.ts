// Fingers on a game's layout, read into its input state, as Skalet's controller page reads them (its fingers.ts):
// every finger its own, buttons held (a thumb may slide from one to another without lifting), d-pads as axes, sliders
// 0 to 1 and sticks -1 to 1. The surface may be turned a quarter (held upright, it lies down), so points and boxes are
// turned with it. The page's own controls on it ([data-own], its place) are left to their clicks.
import type { InputState } from './pads-client.ts';

type Finger = {
  kind: 'key' | 'slider' | 'stick';
  /** A button's key ("a", "dpad:left") for kind key; the control's id otherwise. */
  key: string | null;
  x: number;
  y: number;
  /** The control it went down on. */
  on: Element | null;
  /** Whether the surface holds its pointer, so its lift comes even once that control is drawn anew. */
  captured: boolean;
};

/** A stick reports nothing this near its centre. */
const STICK_DEAD = 0.12;
/** The attribute that names a finger's control, by its kind. */
const ATTRIBUTES = { key: 'data-key', slider: 'data-slider', stick: 'data-stick' } as const;

export type Surface = { turned: boolean };

export function fingers(pad: HTMLElement, surface: Surface, send: (state: InputState) => void, signal: AbortSignal) {
  const held = new Map<number, Finger>();
  let lastKeys = new Set<string>();

  const toUi = (x: number, y: number) => (surface.turned ? { x: y, y: innerWidth - x } : { x, y });
  const rectUi = (r: DOMRect) =>
    surface.turned ? { left: r.top, top: innerWidth - r.right, width: r.height, height: r.width } : r;
  const keyAt = (x: number, y: number): string | null => {
    const found = document.elementFromPoint(x, y)?.closest<HTMLElement>('[data-key]');
    return found && pad.contains(found) ? (found.dataset.key ?? null) : null;
  };
  const find = (attr: string, id: string): HTMLElement | null => pad.querySelector(`[${attr}="${CSS.escape(id)}"]`);
  const attrOf = (kind: Finger['kind']) => ATTRIBUTES[kind];

  const valueOf = (f: Finger): number | [number, number] | null => {
    if (!f.key || f.kind === 'key') return null;
    const s = find(attrOf(f.kind), f.key);
    if (!s) return null;
    const r = rectUi(s.getBoundingClientRect());
    const p = toUi(f.x, f.y);
    if (f.kind === 'slider') {
      const k = s.dataset.axis === 'x' ? (p.x - r.left) / r.width : (p.y - r.top) / r.height;
      return Math.round(Math.min(1, Math.max(0, k)) * 200) / 200;
    }
    let dx = (p.x - (r.left + r.width / 2)) / (r.width / 2);
    let dy = (p.y - (r.top + r.height / 2)) / (r.height / 2);
    const len = Math.hypot(dx, dy);
    if (len > 1) [dx, dy] = [dx / len, dy / len];
    return [Math.round(dx * 100) / 100, Math.round(dy * 100) / 100];
  };

  const refresh = (): void => {
    const state: InputState = {};
    const keys = new Set<string>();
    const dpads = new Map<string, { x: number; y: number }>();
    const shown = new Map<HTMLElement, number | [number, number]>();
    for (const f of held.values()) {
      if (f.kind === 'key') {
        if (!f.key || !find('data-key', f.key)) continue;
        keys.add(f.key);
        const [id = '', dir] = f.key.split(':');
        if (!dir) state[id] = 1;
        else {
          const d = dpads.get(id) ?? { x: 0, y: 0 };
          if (dir === 'left') d.x -= 1;
          if (dir === 'right') d.x += 1;
          if (dir === 'up') d.y -= 1;
          if (dir === 'down') d.y += 1;
          dpads.set(id, d);
        }
        continue;
      }
      const v = valueOf(f);
      const s = f.key ? find(attrOf(f.kind), f.key) : null;
      if (v === null || !f.key || !s) continue;
      shown.set(s, v);
      if (typeof v === 'number') state[f.key] = v;
      else if (Math.hypot(v[0], v[1]) > STICK_DEAD) {
        state[f.key + '.x'] = v[0];
        state[f.key + '.y'] = v[1];
      }
    }
    for (const [id, d] of dpads) {
      if (d.x) state[id + '.x'] = Math.max(-1, Math.min(1, d.x));
      if (d.y) state[id + '.y'] = Math.max(-1, Math.min(1, d.y));
    }
    for (const b of pad.querySelectorAll<HTMLElement>('[data-key]'))
      b.classList.toggle('ctl-on', keys.has(b.dataset.key ?? ''));
    for (const s of pad.querySelectorAll<HTMLElement>('[data-slider]')) {
      const v = shown.get(s);
      s.classList.toggle('ctl-on', v !== undefined);
      s.style.setProperty('--ctl-v', ((typeof v === 'number' ? v : 0.5) * 100).toFixed(1) + '%');
    }
    for (const s of pad.querySelectorAll<HTMLElement>('[data-stick]')) {
      const v = shown.get(s);
      const [x, y] = Array.isArray(v) ? v : [0, 0];
      s.classList.toggle('ctl-on', v !== undefined);
      s.style.setProperty('--ctl-x', String(x));
      s.style.setProperty('--ctl-y', String(y));
    }
    try {
      for (const k of keys) if (!lastKeys.has(k)) navigator.vibrate?.(12);
    } catch {
      /* not allowed yet */
    }
    lastKeys = keys;
    send(state);
  };

  const on = <K extends keyof HTMLElementEventMap>(type: K, fn: (e: HTMLElementEventMap[K]) => void) =>
    pad.addEventListener(type, fn, { signal });
  on('pointerdown', (e) => {
    const target = e.target instanceof Element ? e.target : null;
    if (target?.closest('[data-own]')) return;
    e.preventDefault();
    const slider = target?.closest<HTMLElement>('[data-slider]');
    const stick = target?.closest<HTMLElement>('[data-stick]');
    // A touch's lift goes to the control it went down on: one drawn anew meanwhile is out of the page, and its lift
    // would reach no one. The surface takes the pointer, which stays.
    let captured = false;
    try {
      pad.setPointerCapture(e.pointerId);
      captured = pad.hasPointerCapture(e.pointerId);
    } catch {
      // not a pointer the browser has down
    }
    const finger = { x: e.clientX, y: e.clientY, on: target, captured };
    if (slider) held.set(e.pointerId, { kind: 'slider', key: slider.dataset.slider ?? null, ...finger });
    else if (stick) held.set(e.pointerId, { kind: 'stick', key: stick.dataset.stick ?? null, ...finger });
    else {
      const key = target?.closest<HTMLElement>('[data-key]')?.dataset.key ?? keyAt(e.clientX, e.clientY);
      held.set(e.pointerId, { kind: 'key', key, ...finger });
    }
    refresh();
  });
  on('pointermove', (e) => {
    const f = held.get(e.pointerId);
    if (!f) return;
    f.x = e.clientX;
    f.y = e.clientY;
    // A thumb may slide from one button to another without lifting.
    if (f.kind === 'key') f.key = keyAt(e.clientX, e.clientY);
    refresh();
  });
  const lift = (e: PointerEvent): void => {
    if (held.delete(e.pointerId)) refresh();
  };
  on('pointerup', lift);
  on('pointercancel', lift);

  return {
    refresh,
    /** Every finger off. */
    clear(): void {
      held.clear();
      refresh();
    },
    /** Fingers on controls that are gone let go, and so does one whose control was drawn anew while the surface doesn't
     *  hold its pointer: its lift would never come. */
    prune(): void {
      for (const [pointer, f] of held)
        if ((f.key && !find(attrOf(f.kind), f.key)) || (!f.captured && f.on && !f.on.isConnected)) held.delete(pointer);
      refresh();
    },
  };
}
