// the controller page: it draws whatever layout the display sets, in its theme and texts, and sends what the
// fingers do, and the phone's motion while a tilt is on. Landscape (held upright, the surface turns), multi-touch, awake
// while used, full screen where the browser allows, and everything let go the moment the page is hidden.
import type { JoinOptions, Space } from '../../spaces/types.ts';
import type { Control, InputState, Layout } from '../protocol.ts';
import { ControllerLink, nextFrame, type Clock, type Scheduler } from './client.ts';
import { buildControl, el } from './draw.ts';
import { fingers, type Surface } from './fingers.ts';
import { leaveFor, type Here } from './pages.ts';
import { tilts } from './motion.ts';
import { say, themeVariable, type TextKey } from './texts.ts';

type Zone = 'top' | 'left' | 'center' | 'right';
const ZONES: readonly Zone[] = ['top', 'left', 'center', 'right'];

export interface MountOptions {
  readonly root: HTMLElement;
  readonly spaces: { join(o: JoinOptions): Promise<Space> };
  /** The page's address, with the space's link in its fragment. */
  readonly link: string;
  readonly frame?: Scheduler;
  readonly clock?: Clock;
  /** Where the page is, to go to a page of the app's own a layout names: location, but in tests. */
  readonly here?: Here;
}

export interface Mounted {
  readonly link: ControllerLink;
  /** Resolves once the page has joined, or knows it can't. */
  readonly ready: Promise<void>;
  /** Removes the page and every listener it added. */
  dispose(): void;
}

/** The browser's own gestures (zoom, menus, selection) would get in the way: the surface listens to pointers only, but
 *  for the page's own controls on it ([data-own], a tilt), which take their taps as clicks. */
function blockGestures(signal: AbortSignal): void {
  const cancel = (e: Event): void => {
    const own = e.target instanceof Element && e.target.closest('[data-own]');
    if (!own && e.cancelable) e.preventDefault();
  };
  for (const type of [
    'gesturestart',
    'gesturechange',
    'gestureend',
    'dblclick',
    'contextmenu',
    'touchstart',
    'touchmove',
    'touchend',
    'selectstart',
  ]) {
    document.addEventListener(type, cancel, { passive: false, signal });
  }
}

/** What the status says while the phone isn't playing: its heading and its help, by how the link is. */
function statusTexts(link: ControllerLink, local: boolean): [TextKey, TextKey | null] {
  const st = link.status;
  const network: TextKey = local ? 'network' : 'networkPublic';
  if (st === 'no-link') return local ? ['noLink', 'noLinkHelp'] : ['noLinkPublic', 'noLinkPublicHelp'];
  if (st === 'ended') return ['ended', 'endedHelp'];
  if (st === 'connecting') return ['connecting', network];
  if (st === 'reconnecting') return ['reconnecting', network];
  if (!link.displays.length) return ['waiting', null];
  if (link.away) return ['away', 'awayHelp'];
  if (link.seat === null) return ['seatWait', 'seatWaitHelp'];
  return ['waiting', null];
}

/** Whether the browser puts a gap between a flexbox's items (iOS 14.1 and Chrome 84 on). */
function flexGap(): boolean {
  const box = document.createElement('div');
  box.style.cssText = 'display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden';
  box.append(document.createElement('div'), document.createElement('div'));
  document.body.append(box);
  const has = box.scrollHeight === 1;
  box.remove();
  return has;
}

export function mountController(o: MountOptions): Mounted {
  const link = new ControllerLink(o.frame ?? nextFrame, o.clock);
  // Whether a door on this network takes a display's code, and the display is on the same network: on a page of a
  // network's own, not on a public origin's, where neither is. The scheme says which, as the server knows it: the host's
  // fronts serve plain http alone (loopback and the LAN), and a public origin is https alone (web.PublicOrigin), behind
  // a proxy that ends TLS. So no request for it, and no page the server writes for each origin.
  const local = !o.link.startsWith('https:');
  const stop = new AbortController();
  const signal = stop.signal;
  const pad = el('main', 'ctl-pad');
  const status = el('p', 'ctl-status');
  const statusText = el('span', 'ctl-status-text');
  status.append(el('i', ''), statusText);
  const bar = el('header', 'ctl-bar');
  const zones: Record<Zone, HTMLElement> = {
    top: el('div', 'ctl-zone-top'),
    left: el('section', 'ctl-zone ctl-left'),
    center: el('div', 'ctl-center-controls'),
    right: el('section', 'ctl-zone ctl-right'),
  };
  bar.append(status, zones.top);
  const image = Object.assign(el('img', 'ctl-image'), { alt: '', hidden: true });
  const title = el('p', 'ctl-title');
  const text = el('p', 'ctl-text');
  const middle = el('section', 'ctl-zone ctl-center');
  middle.append(image, title, text, zones.center);
  pad.append(bar, zones.left, middle, zones.right);
  for (const [z, e] of Object.entries(zones)) e.dataset.zone = z;
  o.root.append(pad);

  // Held upright (or with the rotation locked), the surface turns a quarter so it is right when the phone is turned.
  const surface: Surface = { turned: false };
  const lay = (): void => {
    surface.turned = innerHeight > innerWidth;
    pad.classList.toggle('ctl-turned', surface.turned);
    const width = surface.turned ? innerHeight : innerWidth;
    const height = surface.turned ? innerWidth : innerHeight;
    pad.style.width = width + 'px';
    pad.style.height = height + 'px';
    // A hundredth of what is inside its padding, across and up, as the surface lies: what app.css sizes controls by.
    const box = getComputedStyle(pad);
    const px = (side: string): number => parseFloat(box.getPropertyValue('padding-' + side)) || 0;
    pad.style.setProperty('--cw', (width - px('left') - px('right')) / 100 + 'px');
    pad.style.setProperty('--ch', (height - px('top') - px('bottom')) / 100 + 'px');
  };
  pad.classList.toggle('ctl-no-gap', !flexGap());
  addEventListener('resize', lay, { signal });
  addEventListener('orientationchange', () => setTimeout(lay, 120), { signal });
  lay();

  // The fingers' state and the tilts', sent together.
  let held: InputState = {},
    tilted: InputState = {};
  const touch = fingers(pad, surface, (state) => link.input({ ...(held = state), ...tilted }), signal);
  const motion = tilts(pad, surface, (state) => link.input({ ...held, ...(tilted = state) }), signal);
  blockGestures(signal);

  // Awake while used, and full screen where the browser lets a page be (not an iPhone's: there the surface turns).
  let wakeLock: { release(): Promise<void> } | null = null;
  let touched = false;
  const keepAwake = async (): Promise<void> => {
    try {
      const wl = (
        navigator as Navigator & { wakeLock?: { request(type: 'screen'): Promise<{ release(): Promise<void> }> } }
      ).wakeLock;
      if (wl && document.visibilityState === 'visible') wakeLock = await wl.request('screen');
    } catch {
      wakeLock = null;
    }
  };
  pad.addEventListener(
    'pointerdown',
    () => {
      if (touched) return;
      touched = true;
      void keepAwake();
    },
    { signal },
  );
  // A finger lifting is what lets a page go full screen (a touch's pointerdown is not).
  let full = false;
  pad.addEventListener(
    'pointerup',
    () => {
      const root = document.documentElement;
      if (full || !root.requestFullscreen || document.fullscreenElement) return;
      full = true;
      root
        .requestFullscreen({ navigationUI: 'hide' })
        .then(() =>
          (screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> }).lock?.('landscape'),
        )
        .catch(() => undefined);
    },
    { signal },
  );

  // Hidden, closing or left: everything is let go at once, as no frame will come to send it.
  const releaseAll = (): void => {
    touch.clear();
    motion.release();
    link.release();
  };
  document.addEventListener(
    'visibilitychange',
    () => {
      if (document.visibilityState === 'hidden') releaseAll();
      else if (touched && !wakeLock) void keepAwake();
    },
    { signal },
  );
  addEventListener('pagehide', releaseAll, { signal });
  addEventListener('blur', releaseAll, { signal });

  // Where the browser can: Android's do, an iPhone's don't. 0 stops it.
  link.onRumble = (r) => navigator.vibrate?.(r.ms);

  const drawn: Record<Zone, string> = { top: '', left: '', center: '', right: '' };
  const drawZones = (layout: Layout | null): void => {
    let rebuilt = false;
    for (const z of ZONES) {
      const list: Control[] = Array.isArray(layout?.[z]) ? layout[z].slice(0, 24) : [];
      const key = JSON.stringify(list) + (list.some((c) => c?.type === 'slider') ? JSON.stringify(link.assets) : '');
      if (key === drawn[z]) continue;
      drawn[z] = key;
      zones[z].replaceChildren(...list.map((c) => buildControl(c, (ref) => link.asset(ref))).filter((e) => e !== null));
      // How many it holds, for app.css (four on the right sit as a diamond).
      zones[z].dataset.count = String(zones[z].children.length);
      rebuilt = true;
    }
    if (rebuilt) touch.prune();
  };

  const applied = new Set<string>();
  const applyTheme = (): void => {
    for (const key of applied) if (!(key in link.theme)) pad.style.removeProperty(themeVariable(key));
    applied.clear();
    for (const [key, value] of Object.entries(link.theme)) {
      pad.style.setProperty(themeVariable(key), value);
      applied.add(key);
    }
  };

  const render = (): void => {
    const t = (key: TextKey, values?: Record<string, string | number>) => say(link.texts, key, values);
    const st = link.status;
    const display = link.displays.map((d) => d.name).join(' & ');
    const playing = st === 'connected' && link.seat !== null && link.displays.length > 0 && !link.away;
    applyTheme();
    let state = 'wait';
    if (playing) state = 'on';
    else if (st === 'ended' || st === 'no-link') state = 'off';
    status.dataset.state = state;
    const [heading, help] = statusTexts(link, local);
    statusText.textContent = playing ? t('playing', { seat: link.seat ?? '', display }) : t(heading);
    const layout = playing ? link.layout : null;
    // The app's page draws it, as the same member: nothing held goes with it.
    const leave = (): void => {
      link.onChange = null;
      releaseAll();
    };
    if (layout && leaveFor(layout, o.here ?? location, leave)) return;
    pad.dataset.waiting = String(!layout);
    drawZones(layout);
    motion.sync();
    const src = link.asset(typeof layout?.image === 'string' ? layout.image : undefined);
    image.hidden = !src;
    if (src && image.getAttribute('src') !== src) image.src = src;
    if (layout) {
      title.textContent = typeof layout.title === 'string' ? layout.title.slice(0, 120) : '';
      title.style.color = typeof layout.titleColor === 'string' ? layout.titleColor : '';
      text.textContent = typeof layout.text === 'string' ? layout.text.slice(0, 400) : '';
    } else {
      title.style.color = '';
      title.textContent = t(heading);
      text.textContent = help ? t(help) : '';
    }
  };

  link.onChange = render;
  render();
  const ready = link.connect(o.spaces, o.link);
  return {
    link,
    ready,
    dispose(): void {
      stop.abort();
      link.onChange = null;
      link.release();
      void wakeLock?.release().catch(() => undefined);
      pad.remove();
    },
  };
}
