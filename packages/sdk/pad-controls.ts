// What a game asks of its phones through zirbel.controls, as the pads socket carries it from a screen to the host and on
// to the screen's phones (packages/core/pad-controls.ts), and the input a phone that draws a game's layout sends back:
// the shapes and limits of the host's controls (controls-v1), so that one format serves the hosted player and the static
// one, with one control of Zirbel's own, a tilt. A layout or theme that fails these is refused whole; the pad page reads
// what comes defensively all the same.
import { z } from 'zod';

/** A layout's compact JSON, a theme's message and the pictures' messages together, in bytes as the host sends them. */
export const LAYOUT_BYTES = 8192;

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
// A tilt is a phone's motion: the pad page reads it, and so does the controller page where its controls list
// 'tilt' (controls.features); the static player leaves it out of what it gives an older host's controls, which know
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
