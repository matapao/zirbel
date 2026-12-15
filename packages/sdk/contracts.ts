// What the library and the games' runtime share: the most a game's files may hold, and a seat as a game's session
// lists it.
/** The most a game folder's files may hold in all, as base64. */
export const PORTABLE_FILE_LIMIT = 48_000_000;

/** A member of a game's session as the game sees it: a player or a spectator, by the name its place has. */
export type SeatInfo = { id: string; name: string; role: 'player' | 'spectator'; connected: boolean };
