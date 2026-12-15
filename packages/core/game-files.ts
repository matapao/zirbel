// A game folder's description, as the library reads it (static/catalog.ts): what its zirbel.json says of players,
// netcode and controls.
import { PORTABLE_FILE_LIMIT } from '../sdk/contracts.ts';
import { checkedControls, type Controls } from '../sdk/controls.ts';
import { adapterPath, NET_PLAYERS, type GameDocument } from '../sdk/game.ts';
import { LAYOUT_BYTES, padLayout } from '../sdk/pad-controls.ts';

// A built folder can carry zirbel.json, the earlier Zirbel's description of a game. players.max above
// 1 there says the game brings its own netcode: it plays in a space of the spaces kernel, with up to
// 16 players. A file that says otherwise, can't be read or is over 64 KB leaves a game for one. Such a
// game's multiplayer.adapter names its adapter, one of the folder's .js or .mjs files (has): anything
// else leaves it without one. Any game's controls (sdk/controls.ts) give gamepad inputs keyboard codes: controls.keys an
// object of known inputs and their codes, at least one, controls.players 1 to 8 places' keys, names and colours, and
// controls.layout what its phones show while it hasn't sent a layout of its own, one a screen's game could send (as the
// pads socket checks it, sdk/pad-controls.ts, in that schema's order), each where it is right and else left out.
const MANIFEST_BASE64 = Math.ceil(65_536 / 3) * 4;
/** What a game's index.html and files may hold in all, as an imported folder may: what 48 MB of base64 carries. */
export const GAME_BYTES = Math.floor((PORTABLE_FILE_LIMIT * 3) / 4);
type Described = { players?: { max?: unknown }; multiplayer?: { adapter?: unknown }; controls?: unknown } | null;

/** The controls as the game document holds them: the layout only where a screen's game could send it. */
function documentControls({ layout, ...rest }: Controls): Pick<GameDocument, 'controls'> {
  const parsed = layout === undefined ? undefined : padLayout.safeParse(layout);
  const kept =
    parsed?.success && Buffer.byteLength(JSON.stringify(parsed.data)) <= LAYOUT_BYTES
      ? { ...rest, layout: parsed.data }
      : rest;
  return Object.keys(kept).length ? { controls: kept } : {};
}

export function describedGame(
  manifest: string | undefined,
  has: (path: string) => boolean,
): Pick<GameDocument, 'maxPlayers' | 'net' | 'adapter' | 'controls'> {
  if (manifest === undefined || manifest.length > MANIFEST_BASE64) return { maxPlayers: 1 };
  let described: Described;
  try {
    described = JSON.parse(Buffer.from(manifest, 'base64').toString('utf8')) as Described;
  } catch {
    return { maxPlayers: 1 };
  }
  const checked = checkedControls(described?.controls);
  const controls = checked ? documentControls(checked) : {};
  const max = described?.players?.max,
    adapter = described?.multiplayer?.adapter;
  if (typeof max !== 'number' || !Number.isInteger(max) || max <= 1) return { maxPlayers: 1, ...controls };
  return {
    maxPlayers: Math.min(max, NET_PLAYERS),
    net: true,
    ...(adapterPath.safeParse(adapter).success && has(adapter as string) ? { adapter: adapter as string } : {}),
    ...controls,
  };
}
