// A phone's input state for a game's layout, sent as Skalet's controller page sends its own: only when it changed, at
// most once a frame, and within a pace of the host's 120 messages a second (a quarter at once and a half each second
// after: a network that holds messages back and delivers them together makes a steady pace look faster, and a stick
// moved every frame would pass the host's limit). A state held back goes at the next frame with room. A press that
// starts and ends between two frames still goes: down at the next frame, up at the one after.
import type { InputState } from './pads-client.ts';

const PER_SECOND = 120;
const BURST = PER_SECOND / 4;
const PACE = PER_SECOND / 2;

/** Runs a function before the next frame; returns what cancels it. */
export type Scheduler = (run: () => void) => () => void;
const nextFrame: Scheduler = (run) => {
  const id = requestAnimationFrame(run);
  return () => cancelAnimationFrame(id);
};

export function inputPace(
  send: (state: InputState) => void,
  frame: Scheduler = nextFrame,
  clock: () => number = () => performance.now(),
) {
  let state: InputState = {};
  /** What the screen last had from this pad; undefined when it can't know, so the state goes again. */
  let sent: InputState | undefined = {};
  /** Keys the state gained since the last send, with their first value: sent down at the next frame, held or not. */
  const latched = new Map<string, number>();
  let room = BURST,
    counted = clock();
  let cancel: (() => void) | undefined;

  const later = () => {
    cancel ??= frame(() => {
      cancel = undefined;
      flush();
    });
  };
  /** Whether the pace has room for one more now, which it then counts. */
  const paced = () => {
    const now = clock();
    room = Math.min(BURST, room + ((now - counted) / 1000) * PACE);
    counted = now;
    if (room < 1) return false;
    room -= 1;
    return true;
  };
  /** Sends the state if it changed, within the pace unless now (the page is going). */
  function flush(now = false) {
    const next = { ...state };
    let lifted = false;
    for (const [key, value] of latched) {
      if (key in next) continue;
      next[key] = value;
      lifted = true;
    }
    if (sent === undefined || JSON.stringify(next) !== JSON.stringify(sent)) {
      if (!now && !paced()) {
        later();
        return;
      }
      sent = next;
      send(next);
    }
    latched.clear();
    // A key let go before this frame goes up at the next.
    if (lifted) later();
  }

  return {
    /** The full input state, whenever it changes. */
    input(next: InputState) {
      for (const [key, value] of Object.entries(next))
        if (!(key in (sent ?? {})) && !latched.has(key)) latched.set(key, value);
      state = next;
      later();
    },
    /** The state goes at the next frame, changed or not: the screen can't know it (the pad has just begun to send it). */
    again() {
      sent = undefined;
      later();
    },
    /** Lets go of everything now: the page is hidden or going, and no frame will come to send a tap's release. */
    release() {
      state = {};
      latched.clear();
      cancel?.();
      cancel = undefined;
      flush(true);
    },
    stop() {
      cancel?.();
      cancel = undefined;
    },
  };
}
