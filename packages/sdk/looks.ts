// How a game looks in the library (packages/web/game-cards.ts), as its zirbel.json says: its title; its cover's hue
// and the point of its picture a crop keeps (cover: { hue, focus: [x, y] }); its stage (alpha, beta or released); the
// lines on its back; who made it (madeBy: a name, or { name, url? } with a link to them); and the works it credits
// (credits: [{ work, artist?, slot?, license?, url? }]). The picture itself is the folder's cover.webp, .png or .jpg
// (COVERS). The static app's build fails on a value that isn't right, with where it is (strict); the hosts leave such
// a value out and keep the rest, as the Go host does (host/looks.go). No Zod: both the build and the hosts read it.

const STAGES = ['alpha', 'beta', 'released'] as const;
export type Stage = (typeof STAGES)[number];
export type Credit = { work: string; artist?: string; slot?: string; license?: string; url?: string };
/** Who made a game: a name, and an https link to them where given. */
export type Maker = { name: string; url?: string };
export type Looks = {
  title?: string;
  hue?: number;
  focus?: [number, number];
  stage?: Stage;
  back?: string[];
  madeBy?: Maker;
  credits?: Credit[];
};

/** A game's cover picture, the first of these beside its index.html. */
export const COVERS = ['cover.webp', 'cover.png', 'cover.jpg'] as const;
const TITLE = 80;
const BACK_LINES = 6;
const BACK_LINE = 300;
const TEXT = 120;
const CREDITS = 40;
const URL_LENGTH = 300;

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const fraction = (value: unknown): value is number => typeof value === 'number' && value >= 0 && value <= 1;
/** A text of 1 to most characters, trimmed; none where it is anything else. */
const text = (value: unknown, most: number) =>
  typeof value === 'string' && value.trim().length > 0 && value.trim().length <= most ? value.trim() : undefined;

/** An https link of up to 300 characters; none where it is anything else. */
function link(value: unknown) {
  const url = text(value, URL_LENGTH);
  return url && /^https:\/\/[^\s/]+/.test(url) ? url : undefined;
}

/** Who made it: a name of 1 to 120 characters, alone or as { name, url? } with an https url. */
function maker(value: unknown): Maker | undefined {
  if (!isObject(value)) {
    const name = text(value, TEXT);
    return name ? { name } : undefined;
  }
  const name = text(value.name, TEXT);
  const url = value.url === undefined ? undefined : link(value.url);
  if (!name || (value.url !== undefined && !url)) return undefined;
  return url ? { name, url } : { name };
}

/** One credited work: its work, and its artist, slot, licence (each 1 to 120 characters) and https url where given. */
function credit(value: unknown): Credit | undefined {
  if (!isObject(value)) return undefined;
  const work = text(value.work, TEXT);
  if (!work) return undefined;
  const found: Credit = { work };
  for (const key of ['artist', 'slot', 'license'] as const) {
    if (value[key] === undefined) continue;
    const given = text(value[key], TEXT);
    if (!given) return undefined;
    found[key] = given;
  }
  if (value.url !== undefined) {
    const url = link(value.url);
    if (!url) return undefined;
    found.url = url;
  }
  return found;
}

/** What each field's value is when zirbel.json gives it right (undefined otherwise), and what is wrong when it isn't. */
const FIELDS = {
  title: [(value: unknown) => text(value, TITLE), 'title is 1 to 80 characters.'],
  stage: [(value: unknown) => STAGES.find((stage) => stage === value), 'stage is alpha, beta or released.'],
  back: [
    (value: unknown) => {
      const lines = Array.isArray(value) ? value.map((line) => text(line, BACK_LINE)) : [];
      return lines.length && lines.length <= BACK_LINES && lines.every((line) => line !== undefined)
        ? lines
        : undefined;
    },
    'back is 1 to 6 lines, each 1 to 300 characters.',
  ],
  madeBy: [maker, 'madeBy is a name of 1 to 120 characters, or { name, url } with an https url.'],
  credits: [
    (value: unknown) => {
      const works = Array.isArray(value) ? value.map(credit) : [];
      return works.length && works.length <= CREDITS && works.every((work) => work !== undefined) ? works : undefined;
    },
    'credits is 1 to 40 works, each with its work, and its artist, slot and license where given (1 to 120 ' +
      'characters each) and an https url.',
  ],
} as const;

/** zirbel.json's looks (text, its bytes as UTF-8), each value checked. strict: a value that isn't right, or a
 *  zirbel.json that isn't JSON, throws with where it is; else such a value is left out. */
export function gameLooks(json: string | undefined, where: string, strict: boolean): Looks {
  if (json === undefined) return {};
  const wrong = (message: string) => {
    if (strict) throw new Error(where + message);
  };
  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch {
    wrong(' is not JSON.');
    return {};
  }
  const given = isObject(parsed) ? parsed : {};
  const looks: Looks = {};
  for (const key of ['title', 'stage', 'back', 'madeBy', 'credits'] as const) {
    if (given[key] === undefined) continue;
    const [check, message] = FIELDS[key];
    const value = check(given[key]);
    if (value === undefined) wrong(': ' + message);
    else Object.assign(looks, { [key]: value });
  }
  if (given.cover === undefined) return looks;
  const { hue, focus } = isObject(given.cover) ? given.cover : { hue: -1, focus: undefined };
  if (hue !== undefined && (typeof hue !== 'number' || !Number.isFinite(hue) || hue < 0 || hue > 360))
    wrong(': cover.hue is a number from 0 to 360.');
  else if (typeof hue === 'number') looks.hue = Math.round(hue);
  if (focus !== undefined && !(Array.isArray(focus) && focus.length === 2 && focus.every(fraction)))
    wrong(': cover.focus is [x, y], each from 0 to 1.');
  else if (Array.isArray(focus)) looks.focus = [Number(focus[0]), Number(focus[1])];
  return looks;
}

/** A hue for a game whose zirbel.json gives none: from its id, the same at every build and on both hosts. */
export function hueOf(id: string) {
  let hue = 0;
  for (const char of id) hue = (hue * 31 + (char.codePointAt(0) ?? 0)) % 360;
  return hue;
}
