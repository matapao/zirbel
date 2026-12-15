// Kattene Hopper's multiplayer layer: the only file that knows the network. Zirbel's player loads it after the game's
// own page, only where other screens can join; the game exposes its hooks on globalThis.gameHooks (src/game/net.ts).
//
// snapshot mode: the space's leader runs the shared world (the stage, the thief, what the team caught) and sends it;
// every screen moves its own players' cats at once and sends them as its input. Nothing else is sent: players are
// only P1, P2 …
const hooks = globalThis.gameHooks;

if (hooks) {
  try {
    const { sync } = await import('/.zirbel/net.js');
    // The game's page runs in a sandboxed frame, which joins the space its parent page shares with it. On a page of
    // its own it joins the space its address names, if any.
    const framed = globalThis.parent !== undefined && globalThis.parent !== globalThis;
    // Tuned for this game: the world and every screen's cats go out each frame (60 a second), and each body says when
    // its screen made it on the session's shared clock, so every screen carries the others' cats on to now
    // (src/game/carried.ts), however long the way.
    const session = sync(hooks, { mode: 'snapshot', rate: 60, tick: 60, f32: true, ...(framed ? { join: { via: 'parent' } } : {}) });
    session.on('online', () => hooks.online(session.net?.name ?? ''));
    hooks.clock?.(() => session.net?.now() ?? Number.NaN);
    // A screen whose link drops: its players step out of the team until it is back.
    session.on('away', (id) => {
      if (session.isLeader()) hooks.control(id, null);
    });
  } catch {
    // No net module here: the game plays on this screen alone.
  }
}
