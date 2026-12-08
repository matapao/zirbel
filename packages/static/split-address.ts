// The split screen's address (split.ts): ?split=<panes>, and each pane's game, p<k>=<id>, with @<seat> where the pane
// joined the session of that pane's game (p2=derby@1), so a reload or a link plays the same games in the same panes,
// together as they were; ?split alone asks how many panes first.

/** A pane's game, and the seat of the pane whose session of it the pane joined, where it did one. */
export type PanePick = { id: string; joins?: number | undefined } | undefined;

/** The address's search for count panes playing picks (P1's first; none where a pane shows its library). */
export const splitSearch = (count: number, picks: readonly PanePick[]) =>
  '?split=' +
  count +
  picks
    .map((pick, at) =>
      pick ? '&p' + (at + 1) + '=' + encodeURIComponent(pick.id) + (pick.joins ? '@' + pick.joins : '') : '',
    )
    .join('');

/** The split screen an address asks for: how many panes, 2 to 4 (none: the picker asks), and each one's game; a pane
 *  joins only an earlier pane's. */
export function splitAsked(search: URLSearchParams): { count?: number; picks: PanePick[] } {
  const count = Number(search.get('split'));
  if (!Number.isInteger(count) || count < 2 || count > 4) return { picks: [] };
  const picks = Array.from({ length: count }, (_, at): PanePick => {
    const [, id, joins] = /^([^@]+)(?:@(\d))?$/.exec(search.get('p' + (at + 1)) ?? '') ?? [];
    if (!id) return undefined;
    const seat = Number(joins);
    return seat >= 1 && seat <= at ? { id, joins: seat } : { id };
  });
  return { count, picks };
}
