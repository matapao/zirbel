// DRIFTING01's multiplayer layer: the only file that knows the network. The player page loads it after the game's
// own page, and only in a multiplayer room; the game knows nothing of networks and exposes its hooks on
// globalThis.gameHooks.
//
// predict mode: the space's leader steps every car, each with its driver's input; every other screen drives its own
// car at once and corrects it when the leader's state comes, and draws the other cars a little in the past, blended.
import { sync } from '/.skalet/net.js';

const hooks = globalThis.gameHooks;

// The game's state is exact numbers. On the wire 32-bit floats are plenty, and pack sends them in 5 bytes, not 9:
// that keeps six cars' state under the 1000 bytes a message can have and still go unreliably.
const f32 = (value) =>
  typeof value === 'number'
    ? Math.fround(value)
    : Array.isArray(value)
      ? value.map(f32)
      : value && typeof value === 'object'
        ? Object.fromEntries(Object.entries(value).map(([key, item]) => [key, f32(item)]))
        : value;

if (hooks) {
  // The game's page runs in a sandboxed frame, which joins the space its parent page shares with it. On a page of
  // its own it joins the space its address names, if any.
  const framed = globalThis.parent !== undefined && globalThis.parent !== globalThis;
  const session = sync(
    { ...hooks, snapshot: () => f32(hooks.snapshot()) },
    { mode: 'predict', tick: 60, rate: 20, ...(framed ? { join: { via: 'parent' } } : {}) },
  );
  // A driver whose link drops lets go of the wheel, rather than holding the throttle into a wall until it's back.
  session.on('away', (id) => {
    if (session.isLeader()) hooks.control(id, null);
  });
  // A page that goes away leaves the space at once: sync() does that at pagehide. In a sandboxed frame a reload comes
  // back as a new member anyway, so keeping this one only leaves a car standing on the track, and a leader 2.5
  // seconds before the next takes over.
}
