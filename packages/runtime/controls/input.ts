// The display's reading of its seats' input, a frame at a time: each seat's latest state as it comes, and at every
// update() what was pressed since the one before. A tap that starts and ends between two frames still counts once: a
// key a seat's state gains is latched, with the value it had then, until the next update().
import type { InputState } from './protocol.ts';

const clamp = (v: number): number => Math.max(-1, Math.min(1, v));

export class Inputs {
  /** Each seat's state now. */
  readonly #live = new Map<number, Readonly<InputState>>();
  /** When each seat's state last changed, on the display's clock, and in what order. */
  readonly #times = new Map<number, number>();
  readonly #order = new Map<number, number>();
  #changes = 0;
  /** Keys a seat's state gained since the last update, with their first value. */
  readonly #latched = new Map<number, Map<string, number>>();
  /** What each seat pressed this frame, with the value it had then. */
  #pressed = new Map<number, Map<string, number>>();
  /** The keys each seat held at the last update. */
  #held = new Map<number, Set<string>>();
  /** Controls ignored until every seat has let go of them. */
  readonly #consumed = new Set<string>();

  set(seat: number, state: InputState, at: number): void {
    const old = this.#live.get(seat) ?? {};
    for (const [key, value] of Object.entries(state)) {
      if (key in old) continue;
      const latched = this.#latched.get(seat) ?? new Map<string, number>();
      if (!latched.has(key)) latched.set(key, value);
      this.#latched.set(seat, latched);
    }
    if (Object.keys(state).length) this.#live.set(seat, Object.freeze({ ...state }));
    else this.#live.delete(seat);
    this.#times.set(seat, at);
    this.#order.set(seat, ++this.#changes);
  }

  /** The seat is gone: it holds nothing now. A tap it made before still counts at the next update. */
  drop(seat: number): void {
    this.#live.delete(seat);
    this.#times.delete(seat);
    this.#order.delete(seat);
  }

  seats(): number[] {
    return [...this.#live.keys()];
  }

  update(): void {
    const pressed = new Map<number, Map<string, number>>();
    const held = new Map<number, Set<string>>();
    for (const seat of new Set([...this.#live.keys(), ...this.#latched.keys()])) {
      const state = this.#live.get(seat) ?? {};
      const now = new Set(Object.keys(state));
      const fresh = new Map(this.#latched.get(seat) ?? []);
      const before = this.#held.get(seat);
      for (const key of now) if (!before?.has(key) && !fresh.has(key)) fresh.set(key, state[key] ?? 1);
      if (fresh.size) pressed.set(seat, fresh);
      if (now.size) held.set(seat, now);
    }
    this.#latched.clear();
    this.#pressed = pressed;
    this.#held = held;
    for (const key of this.#consumed) if (![...held.values()].some((keys) => keys.has(key))) this.#consumed.delete(key);
  }

  pressed(id: string, seat?: number): boolean {
    if (this.#consumed.has(id)) return false;
    if (seat !== undefined) return this.#pressed.get(seat)?.has(id) ?? false;
    for (const keys of this.#pressed.values()) if (keys.has(id)) return true;
    return false;
  }

  active(id: string, seat?: number): boolean {
    if (this.#consumed.has(id)) return false;
    if (seat !== undefined) return this.#held.get(seat)?.has(id) ?? false;
    for (const keys of this.#held.values()) if (keys.has(id)) return true;
    return false;
  }

  /** The value a control had when it was pressed this frame: the seat's, or the lowest seat's that pressed it. */
  pressValue(id: string, seat?: number): number | null {
    if (this.#consumed.has(id)) return null;
    if (seat !== undefined) return this.#pressed.get(seat)?.get(id) ?? null;
    for (const s of [...this.#pressed.keys()].sort((a, b) => a - b)) {
      const v = this.#pressed.get(s)?.get(id);
      if (v !== undefined) return v;
    }
    return null;
  }

  /** A control's value now: the seat's, or that of the seat whose state changed last. */
  value(id: string, seat?: number): number | null {
    if (this.#consumed.has(id)) return null;
    if (seat !== undefined) return this.#live.get(seat)?.[id] ?? null;
    let found: number | null = null,
      last = 0;
    for (const [s, state] of this.#live) {
      const v = state[id],
        order = this.#order.get(s) ?? 0;
      if (v !== undefined && order > last) [found, last] = [v, order];
    }
    return found;
  }

  /** An axis, -1 to 1: the seat's, or the sum over every seat, clamped. */
  axis(id: string, seat?: number): number {
    if (this.#consumed.has(id)) return 0;
    if (seat !== undefined) return clamp(this.#live.get(seat)?.[id] ?? 0);
    let sum = 0;
    for (const state of this.#live.values()) sum += state[id] ?? 0;
    return clamp(sum);
  }

  consume(id: string): void {
    this.#consumed.add(id);
  }

  state(seat: number): Readonly<InputState> {
    return this.#live.get(seat) ?? {};
  }

  time(seat: number): number {
    return this.#times.get(seat) ?? 0;
  }
}
