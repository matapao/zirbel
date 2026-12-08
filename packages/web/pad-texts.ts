// The pad page's words and colours while it draws a game's layout, as Skalet's controller page has them (its texts.ts):
// its own by default, each one the game's to change (zirbel.controls.theme(theme, texts)). A text may hold {place} and
// {name}, filled in where it is shown.

const TEXTS = {
  place: 'P{place}',
  named: 'P{place} · {name}',
} as const;
export type TextKey = keyof typeof TEXTS;

/** The colours a theme sets (CSS colours, as the host takes them); names the page doesn't know are left alone. */
const THEME_KEYS = ['ink', 'accent', 'accentText', 'surface', 'pressed', 'background', 'good', 'wait', 'bad'];

/** The longest text or theme value the page shows. */
const MAX = 200;

/** A text, the game's where it set one, with its placeholders filled. */
export function say(
  texts: Readonly<Record<string, string>>,
  key: TextKey,
  values: Record<string, string | number> = {},
) {
  const text = texts[key] ?? TEXTS[key];
  return text.replace(/\{(place|name)\}/g, (whole, name: string) => (name in values ? String(values[name]) : whole));
}

/** Known keys of a record, strings only. */
function known(value: unknown, keys: readonly string[]) {
  const out: Record<string, string> = {};
  if (!value || typeof value !== 'object') return out;
  for (const [key, text] of Object.entries(value))
    if (keys.includes(key) && typeof text === 'string') out[key] = text.slice(0, MAX);
  return out;
}
export const readTexts = (value: unknown) => known(value, Object.keys(TEXTS));
export const readTheme = (value: unknown) => known(value, THEME_KEYS);

/** Each theme key's CSS variable on the layout's surface. */
export const themeVariable = (key: string) => '--ctl-' + key.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());
