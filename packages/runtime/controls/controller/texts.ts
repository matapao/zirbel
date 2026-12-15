// The controller page's words and colours: English by default, each one the display's to change (its theme action).
// A text may hold {seat} and {display}, filled in where it is shown.
import { THEME_KEYS } from '../protocol.ts';

const TEXTS = {
  connecting: 'Connecting …',
  reconnecting: 'Connecting again …',
  network: 'Is this device on the same network as the display?',
  networkPublic: 'Is this device online?',
  noLink: 'Open the link or type the code at the door',
  noLinkHelp: 'Scan the QR code the display shows, or type its four letters at the door on this network.',
  // On a public origin, where no door is.
  noLinkPublic: "Open the display's link",
  noLinkPublicHelp: 'Scan the QR code the display shows.',
  waiting: 'Waiting for the display …',
  away: 'The display is away',
  awayHelp: 'Waiting for it to come back …',
  seatWait: 'Waiting for a seat …',
  seatWaitHelp: 'You get one as soon as one is free.',
  ended: 'The session is over',
  endedHelp: "Open the display's link again to join.",
  playing: 'Seat {seat} · {display}',
} as const;

export type TextKey = keyof typeof TEXTS;

/** The longest text or theme value a display may set. */
const MAX = 200;

/** A text, the display's where it set one, with its placeholders filled. */
export function say(
  texts: Readonly<Record<string, string>>,
  key: TextKey,
  values: Record<string, string | number> = {},
): string {
  const text = texts[key] ?? TEXTS[key];
  return text.replace(/\{(seat|display)\}/g, (whole, name: string) => (name in values ? String(values[name]) : whole));
}

/** The texts a display sent, read: known keys, strings only. */
export function readTexts(value: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (!value || typeof value !== 'object') return out;
  for (const [key, text] of Object.entries(value))
    if (key in TEXTS && typeof text === 'string') out[key] = text.slice(0, MAX);
  return out;
}

/** The theme a display sent, read: known keys, strings only. */
export function readTheme(value: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (!value || typeof value !== 'object') return out;
  for (const [key, v] of Object.entries(value)) {
    if ((THEME_KEYS as readonly string[]).includes(key) && typeof v === 'string') out[key] = v.slice(0, MAX);
  }
  return out;
}

/** Each theme key's CSS variable on the controller's surface. */
export function themeVariable(key: string): string {
  return '--ctl-' + key.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());
}
