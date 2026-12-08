// What a game asks of its phones through zirbel.controls, as the pads socket carries it from a screen to the host and on
// to the screen's phones (packages/core/pad-controls.ts), and the input a phone that draws a game's layout sends back:
// the shapes and limits of the host's controls (controls-v1), so that one format serves the hosted player and the static
// one, with one control of Zirbel's own, a tilt. A layout or theme that fails these is refused whole; the pad page reads
// what comes defensively all the same.
import { z } from 'zod';

/** A layout's compact JSON, a theme's message and the pictures' messages together, in bytes as the host sends them. */
export const LAYOUT_BYTES = 8192;
export const THEME_BYTES = 8192;
export const ASSET_BYTES = 131_072;
/** Pictures a screen keeps, and the most keys and the longest key in a phone's input state. */
export const ASSETS = 32;
const INPUT_KEYS = 64;
const INPUT_KEY = 40;

const place = z.number().int().min(0).max(7);
const text = z.string().max(200);
// A CSS colour: #hex, a name, or a colour function of numbers; never a url() or a declaration of its own.
const color = z
  .string()
  .max(40)
  .regex(/^(?:#[0-9A-Fa-f]{3,8}|[A-Za-z]{1,30}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\([0-9A-Za-z.,%/ +-]{1,32}\))$/);
// A picture's asset key (or a path, which the pad page doesn't show: its pictures are the screen's data:image/ ones).
const picture = z
  .string()
  .max(200)
  .regex(/^(?:\/[^/\\:]|[^/\\:])[^\\:]*$/);
// A tilt is a phone's motion: the pad page reads it, and so does Skalet's controller page where its controls list
// 'tilt' (controls.features); the static player leaves it out of what it gives an older Skalet's controls, which know
// none (packages/static/controls.ts). It takes a label, a size and a colour.
const control = z.strictObject({
  type: z.enum(['button', 'dpad', 'slider', 'stick', 'tilt']),
  // With an axis's .x or .y, an input's key.
  id: z.string().min(1).max(38),
  label: text.optional(),
  icon: z.enum(['left', 'right', 'up', 'down', 'pause', 'play', 'home']).optional(),
  size: z.enum(['s', 'm', 'l']).optional(),
  color: color.optional(),
  axes: z.enum(['x', 'y', 'xy']).optional(),
  axis: z.enum(['x', 'y']).optional(),
  start: text.optional(),
  end: text.optional(),
  knob: picture.optional(),
});
const controls = z.array(control).max(16);
/** What a phone draws: controls in four zones, a title, a text and a picture. */
export const padLayout = z.strictObject({
  top: controls.optional(),
  left: controls.optional(),
  center: controls.optional(),
  right: controls.optional(),
  title: text.optional(),
  titleColor: color.optional(),
  text: text.optional(),
  image: picture.optional(),
});
const name = z.string().regex(/^[a-z][A-Za-z0-9]{0,31}$/);
/** Names to values, at most most of them: JSON Schema says so too, for the Go host. */
const named = (value: z.ZodString, most: number) =>
  z
    .record(name, value)
    .refine((entries) => Object.keys(entries).length <= most, 'At most ' + most + ' names.')
    .meta({ maxProperties: most });

// A screen's: a layout for every place or for one (one for every place replaces each place's own), the controller page's
// colours and texts (which replace the ones before), and a picture layouts name by its key (a data:image/ URL alone).
export const padsControlsMessage = z.discriminatedUnion('type', [
  z.strictObject({ type: z.literal('layout'), layout: padLayout, place: place.optional() }),
  z.strictObject({ type: z.literal('theme'), theme: named(color, 16).optional(), texts: named(text, 32).optional() }),
  z.strictObject({
    type: z.literal('asset'),
    key: z.string().regex(/^[A-Za-z0-9_.-]{1,40}$/),
    url: z
      .string()
      .max(65_536)
      .regex(/^data:image\/[a-z0-9.+-]{1,40}[;,]/),
  }),
]);
/** A phone's input state: control ids (with .x and .y for axes) to finite numbers; one it doesn't hold isn't there. */
export const padInput = z
  .record(z.string().min(1).max(INPUT_KEY), z.number())
  .refine((state) => Object.keys(state).length <= INPUT_KEYS, 'At most 64 keys.')
  .meta({ maxProperties: INPUT_KEYS });

export type PadLayout = z.infer<typeof padLayout>;
export type PadsControlsMessage = z.infer<typeof padsControlsMessage>;
