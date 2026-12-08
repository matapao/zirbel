// zirbel.json's screen: how many may play a game on one screen, which splits into a pane each (split screen), and the
// shape of the game's own view, which the panes' shapes come closest to. players is an integer 1 to 8, never more than
// the game's own players.max; orientation is 'landscape' (about 16:9, the default) or 'portrait' (about 9:16). split
// false keeps the game out of a split screen's panes beside other games (it plays on the whole screen alone). Zod-free:
// the static player's catalog reads it at build time, and its page reads what the catalog wrote.

export type Screen = { players: number; orientation?: 'portrait' };

/** The most panes a screen splits into. */
const SCREEN_PLAYERS = 8;

/** zirbel.json's screen for a game of maxPlayers: none where it says one player (or nothing that is right). */
export function screenOf(described: unknown, maxPlayers: number): Screen | undefined {
  const screen = typeof described === 'object' && described !== null ? (described as { screen?: unknown }).screen : 0;
  if (typeof screen !== 'object' || screen === null) return undefined;
  const { players, orientation } = screen as Record<string, unknown>;
  if (typeof players !== 'number' || !Number.isInteger(players) || players < 1) return undefined;
  const most = Math.min(players, SCREEN_PLAYERS, Math.max(1, Math.floor(maxPlayers)));
  if (most <= 1) return undefined;
  return { players: most, ...(orientation === 'portrait' ? { orientation } : {}) };
}

/** Whether a game may play in a pane of a split screen beside others: unless zirbel.json's screen.split is false. */
export function splitOf(described: unknown): boolean {
  const screen = typeof described === 'object' && described !== null ? (described as { screen?: unknown }).screen : 0;
  return !(typeof screen === 'object' && screen !== null && (screen as { split?: unknown }).split === false);
}
