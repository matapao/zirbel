// A game that reads only the keyboard can take gamepads anyway: its zirbel.json maps the inputs of the standard layout
// (up/down/left/right: the d-pad, and the left stick beyond half way) to KeyboardEvent codes, which the game frame
// presses as a keyboard would (packages/web/game-keys.ts). controls.keys are P1's keys; controls.players gives each
// place (P1 to P8) its own keys, and the name and colour of what it drives, and where it is given controls.keys is not
// used. controls.layout is what the phones show while the game runs and hasn't sent a layout of its own: one it could
// send with zirbel.controls.layout, which the frame sends for it as the game starts. controls.page is the game's own
// controller page, an HTML file of its folder: while the game runs, its phones draw that instead of the host's controller
// page (the player names it in every layout the game sets). The map is the folder's, never part of the game itself. No
// Zod: the game frame reads these too.
import { boundedJson } from './bounded.ts';

export const CONTROL_INPUTS = [
  'a',
  'b',
  'x',
  'y',
  'lb',
  'rb',
  'lt',
  'rt',
  'select',
  'start',
  'ls',
  'rs',
  'up',
  'down',
  'left',
  'right',
  'home',
] as const;
export type ControlInput = (typeof CONTROL_INPUTS)[number];
export const KEY_CODE = /^[A-Za-z0-9]{1,24}$/;
/** A screen's places, P1 to P8 (0 to 7 on the wire). */
export const MAX_PLACES = 8;
export const PLACE_NAME = 24;
export const PLACE_COLOR = /^#[0-9a-fA-F]{6}$/;
export type ControlKeys = Partial<Record<ControlInput, string>>;
export type PlaceLabel = { name?: string | undefined; color?: string | undefined };
type ControlPlayer = { keys?: ControlKeys } & PlaceLabel;
/** A layout's compact JSON, in UTF-8 bytes, as the hosts take one (pad-controls.ts' LAYOUT_BYTES, which comes with Zod). */
const LAYOUT_BYTES = 8192;
/** A controller theme's colours by name (zirbel.controls.theme's), as zirbel.json gives them. */
export const THEME_NAME = /^[a-z][A-Za-z0-9]{0,31}$/;
/** A theme's colour as the host's controls take one (schemas/controls, $defs.color): #hex, a name, or a colour
 *  function of numbers; never a gradient, url() or declaration. */
export const THEME_COLOR =
  /^(?:#[0-9A-Fa-f]{3,8}|[A-Za-z]{1,30}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\([0-9A-Za-z.,%/ +-]{1,32}\))$/;
export const THEME_COLORS = 16;
/** A controller page: an HTML file of the game's folder, by its relative path of plain segments. */
export const CONTROLLER_PAGE = /^(?:[A-Za-z0-9_~-][A-Za-z0-9._~-]*\/){0,4}[A-Za-z0-9_~-][A-Za-z0-9._~-]{0,63}\.html$/;
export type Controls = {
  keys?: ControlKeys;
  players?: ControlPlayer[];
  layout?: Record<string, unknown>;
  theme?: Record<string, string>;
  page?: string;
};

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const byInput = ([a]: [string, unknown], [b]: [string, unknown]) => (a < b ? -1 : 1);

/** A map of keys: known inputs with codes, at least one, sorted by input (as the Go host writes a map); or nothing. */
export function checkedKeys(value: unknown): ControlKeys | undefined {
  if (!isObject(value)) return undefined;
  const entries = Object.entries(value);
  const known = (input: string): input is ControlInput => (CONTROL_INPUTS as readonly string[]).includes(input);
  return entries.length &&
    entries.every(([input, code]) => known(input) && typeof code === 'string' && KEY_CODE.test(code))
    ? Object.fromEntries(entries.sort(byInput))
    : undefined;
}

/** A place's name (1 to 24 characters) and colour (#rrggbb), each where given and right; nothing where either is wrong. */
export function checkedLabel(value: unknown): PlaceLabel | undefined {
  if (!isObject(value)) return undefined;
  const { name, color } = value;
  if (name !== undefined && (typeof name !== 'string' || !name.length || name.length > PLACE_NAME)) return undefined;
  if (color !== undefined && (typeof color !== 'string' || !PLACE_COLOR.test(color))) return undefined;
  return { ...(name === undefined ? {} : { name }), ...(color === undefined ? {} : { color }) };
}

/** A layout for the phones as zirbel.json gives it: an object of compact JSON that zirbel.controls.layout takes, up to 8
 *  KB; or nothing. Its controls are the hosts' to check, with Zod (pad-controls.ts): core/game-files.ts and the Go host
 *  keep it only where a screen's game could send it, and its phones' host checks it again as it goes to them. */
function checkedLayout(value: unknown): Record<string, unknown> | undefined {
  if (!isObject(value) || !boundedJson(value)) return undefined;
  return new TextEncoder().encode(JSON.stringify(value)).length <= LAYOUT_BYTES ? value : undefined;
}

/** A controller theme as zirbel.json gives it: up to 16 colours by name, each one the controls take, sorted by name
 *  (as the Go host writes a map); or nothing, for one that isn't right: the controls would refuse all of it. */
function checkedTheme(value: unknown): Record<string, string> | undefined {
  if (!isObject(value)) return undefined;
  const entries = Object.entries(value);
  if (!entries.length || entries.length > THEME_COLORS) return undefined;
  for (const [name, color] of entries) {
    if (!THEME_NAME.test(name) || typeof color !== 'string' || !THEME_COLOR.test(color)) return undefined;
  }
  return Object.fromEntries((entries as [string, string][]).sort(byInput));
}

/** A game's controls as zirbel.json gives them: its keys, its players (1 to 8, each an object whose keys, name and
 *  colour are right where given; other fields aside), its layout and its controller theme, each part only where it is
 *  right, in the order both hosts write. */
export function checkedControls(value: unknown): Controls | undefined {
  if (!isObject(value)) return undefined;
  const keys = checkedKeys(value.keys);
  const layout = checkedLayout(value.layout);
  const theme = checkedTheme(value.theme);
  const page =
    typeof value.page === 'string' && value.page.length <= 160 && CONTROLLER_PAGE.test(value.page)
      ? value.page
      : undefined;
  const list = value.players;
  let players: ControlPlayer[] | undefined =
    Array.isArray(list) && list.length && list.length <= MAX_PLACES ? [] : undefined;
  for (const item of players ? (list as unknown[]) : []) {
    const label = checkedLabel(item);
    const own = isObject(item) && item.keys !== undefined ? checkedKeys(item.keys) : undefined;
    if (!label || (isObject(item) && item.keys !== undefined && !own)) {
      players = undefined;
      break;
    }
    players!.push({ ...(own ? { keys: own } : {}), ...label });
  }
  return keys || players || layout || theme || page
    ? {
        ...(keys ? { keys } : {}),
        ...(players ? { players } : {}),
        ...(layout ? { layout } : {}),
        ...(theme ? { theme } : {}),
        ...(page ? { page } : {}),
      }
    : undefined;
}

/** The keys place k presses: its player's where the game lists players, else controls.keys for P1. */
export function placeKeys(controls: Controls, place: number) {
  if (controls.players) return controls.players[place]?.keys;
  return place === 0 ? controls.keys : undefined;
}
