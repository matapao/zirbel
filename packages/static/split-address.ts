// The split screen's address (split.ts): ?split=<panes>, and each pane's game, p<k>=<id>, so a reload or a link plays
// the same games in the same panes; ?split alone asks how many panes first.

/** The address's search for count panes playing picks (by id, P1's first; none where a pane shows its library). */
export const splitSearch = (count: number, picks: readonly (string | undefined)[]) =>
  '?split=' + count + picks.map((id, at) => (id ? '&p' + (at + 1) + '=' + encodeURIComponent(id) : '')).join('');

/** The split screen an address asks for: how many panes, 2 to 4 (none: the picker asks), and each one's game. */
export function splitAsked(search: URLSearchParams): { count?: number; picks: (string | undefined)[] } {
  const count = Number(search.get('split'));
  if (!Number.isInteger(count) || count < 2 || count > 4) return { picks: [] };
  return { count, picks: Array.from({ length: count }, (_, at) => search.get('p' + (at + 1)) ?? undefined) };
}
