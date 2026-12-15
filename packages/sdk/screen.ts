// zirbel.json's screen: how many may play a game on one screen, which splits into a pane each (split screen), and the
// shape of the game's own view, which the panes' shapes come closest to. players is an integer 1 to 8, never more than
// the game's own players.max; orientation is 'landscape' (about 16:9, the default) or 'portrait' (about 9:16). split
// false keeps the game out of a split screen's panes beside other games (it plays on the whole screen alone), and a
// number 1 to 3 is the most of those panes that play it at once (a game too heavy for every pane). Zod-free: the static
// player's catalog reads it at build time, and its page reads what the catalog wrote.

export type Screen = { players: number; phonePlayers?: number; orientation?: 'portrait' };

/** The most panes a screen splits into. */
const SCREEN_PLAYERS = 8;

/** A phone limit can also keep a single-player game out of the phone's split-screen library. */
export function screenOf(described: unknown, maxPlayers: number): Screen | undefined {
  const screen = typeof described === 'object' && described !== null ? (described as { screen?: unknown }).screen : 0;
  if (typeof screen !== 'object' || screen === null) return undefined;
  const { players, phonePlayers, orientation } = screen as Record<string, unknown>;
  if (typeof players !== 'number' || !Number.isInteger(players) || players < 1) return undefined;
  const most = Math.min(players, SCREEN_PLAYERS, Math.max(1, Math.floor(maxPlayers)));
  const validPhone =
    typeof phonePlayers === 'number' && Number.isInteger(phonePlayers) && phonePlayers >= 1 && phonePlayers <= most;
  if (most <= 1 && !validPhone) return undefined;
  return {
    players: most,
    ...(validPhone ? { phonePlayers } : {}),
    ...(orientation === 'portrait' ? { orientation } : {}),
  };
}

/** Apply the game's phone limit to this display only. Other screens can still join the same room. */
export function forPhone<T extends { screen?: Screen; split?: false | number }>(game: T): T {
  const { screen } = game;
  if (screen?.phonePlayers === undefined) return game;
  const players = Math.min(screen.players, screen.phonePlayers);
  if (players === screen.players && (players !== 1 || game.split === false)) return game;
  return { ...game, screen: { ...screen, players }, ...(players === 1 ? { split: false } : {}) };
}

/** The most panes a split screen has. */
const SPLIT_PANES = 4;

/** How a game plays in the panes of a split screen beside others, by zirbel.json's screen.split: false, in none; a
 *  number 1 to 3, in that many at once at most; none (anything else), in every pane. */
export function splitOf(described: unknown): false | number | undefined {
  const screen = typeof described === 'object' && described !== null ? (described as { screen?: unknown }).screen : 0;
  if (typeof screen !== 'object' || screen === null) return undefined;
  const { split } = screen as { split?: unknown };
  if (split === false) return false;
  return typeof split === 'number' && Number.isInteger(split) && split >= 1 && split < SPLIT_PANES ? split : undefined;
}
