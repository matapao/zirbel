// What a screen's game asks of its phones, as the host keeps it for the screen (packages/core/pads.ts routes it): the
// latest layout for every place and for each, the theme and the pictures, in the host's controls' shapes and limits
// (sdk/pad-controls.ts). A phone hears each as it changes and all of them whenever it comes (its theme, the pictures, its
// place's layout), and the layout of its new place when it moves; the screen hears a refusal, which changes nothing.
// Sizes are measured as the host sends them, in UTF-8 bytes. The Go host keeps the same (host/pads_controls.go).
import {
  ASSET_BYTES,
  ASSETS,
  LAYOUT_BYTES,
  THEME_BYTES,
  type PadLayout,
  type PadsControlsMessage,
} from '../sdk/pad-controls.ts';
import { PAD_SLOTS } from '../sdk/pads.ts';

type Asset = { type: 'asset'; key: string; url: string };
export type ScreenControls = {
  /** The layout for every place, and each place's own, which a layout for every place replaces. */
  layout?: PadLayout | undefined;
  layouts: (PadLayout | undefined)[];
  theme?: { type: 'theme'; theme?: unknown; texts?: unknown } | undefined;
  assets: Asset[];
};
/** Who hears what changed: every phone, or the phone at one place. */
export type Told = { place?: number; message: object };

export const noControls = (): ScreenControls => ({ layouts: Array<undefined>(PAD_SLOTS).fill(undefined), assets: [] });
const bytes = (value: unknown) => Buffer.byteLength(JSON.stringify(value));
const layoutAt = (controls: ScreenControls, place: number) => controls.layouts[place] ?? controls.layout;

/** Keeps what a screen's message asks: what to tell which phones, or undefined when it is refused (past a limit). */
export function keep(controls: ScreenControls, message: PadsControlsMessage): Told[] | undefined {
  if (message.type === 'layout') {
    if (bytes(message.layout) > LAYOUT_BYTES) return undefined;
    const told = { type: 'layout', layout: message.layout };
    if (message.place !== undefined) {
      controls.layouts[message.place] = message.layout;
      return [{ place: message.place, message: told }];
    }
    controls.layout = message.layout;
    controls.layouts.fill(undefined);
    return [{ message: told }];
  }
  if (message.type === 'theme') {
    const theme = {
      type: 'theme' as const,
      ...(message.theme === undefined ? {} : { theme: message.theme }),
      ...(message.texts === undefined ? {} : { texts: message.texts }),
    };
    if (bytes(theme) > THEME_BYTES) return undefined;
    controls.theme = theme;
    return [{ message: theme }];
  }
  const asset: Asset = { type: 'asset', key: message.key, url: message.url };
  const assets = controls.assets.some((other) => other.key === asset.key)
    ? controls.assets.map((other) => (other.key === asset.key ? asset : other))
    : [...controls.assets, asset];
  if (assets.length > ASSETS || assets.reduce((total, item) => total + bytes(item), 0) > ASSET_BYTES) return undefined;
  controls.assets = assets;
  return [{ message: asset }];
}

/** Forgets everything: whether there was anything, which the phones then hear. */
export function forget(controls: ScreenControls) {
  const had = Boolean(controls.layout || controls.theme || controls.assets.length || controls.layouts.some(Boolean));
  Object.assign(controls, noControls(), { layout: undefined, theme: undefined });
  return had;
}

/** What a phone that comes to a place hears: the theme, the pictures and the place's layout. */
export function owed(controls: ScreenControls, place: number): object[] {
  const layout = layoutAt(controls, place);
  return [
    ...(controls.theme ? [controls.theme] : []),
    ...controls.assets,
    ...(layout ? [{ type: 'layout', layout }] : []),
  ];
}

/** What a phone that moves hears: its new place's layout when it is another, an empty one when that place has none. */
export function moved(controls: ScreenControls, from: number, to: number) {
  const layout = layoutAt(controls, to);
  return layout === layoutAt(controls, from) ? undefined : { type: 'layout', layout: layout ?? {} };
}
