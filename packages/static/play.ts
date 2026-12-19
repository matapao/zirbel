// A game playing on the static player: its sandboxed frame (game-load.ts builds its document), the port its SDK opens to
// this page, and what goes over it. To the frame: its places (zirbel.seats: the controls' phones and this device's own
// gamepads, P1 to P8 as places 0 to 7), each phone's input (zirbel.input), the files it asks for (zirbel.file), and a
// game sharing state's room (zirbel.room). From the frame: what it asks of its controllers (zirbel.controls: layouts,
// its zirbel.json's first, pictures, theme, rumble, checked here as the host's controls take them; a display that opens
// later gets its layouts again), a gamepad's rumble, its state, its errors, and this screen's own keys, clicks and taps
// in it (zirbel.used: the page keeps its phone card out of their way). A net game's space is shared with the
// frame (multiplayer.ts). On a split screen each pane is a frame of its own (panes.ts), a member of the space of its
// own, and only P1's is heard (pane); on the library's split screen (split.ts), the page switches which one is
// (zirbel.sound).
import { MAX_PLACES } from '../sdk/controls.ts';
import { isPlace, rumbleEffect, type PlaceInput } from '../web/game-controls.ts';
import { CONTROLLER_TEXTS, hostModuleUrl, type Display, type Seat } from './controls.ts';
import type { Sound } from './frame-document.ts';
import { fileAnswer, loadGame, type CatalogGame, type Place } from './game-load.ts';
import { joinSession, sessionOf, type Joined } from './multiplayer.ts';
import { joinRoom } from './room.ts';

/** What a game asks of the host's controls: on a split screen, a pane's are its own seat's (panes.ts). */
export type GameControls = Pick<Display, 'layout' | 'assets' | 'theme' | 'rumble'>;
export type Context = {
  game: CatalogGame;
  place: Place;
  sdk: string;
  /** Calls the host's controls, where there are some; what they refuse changes nothing. */
  call: (what: (display: GameControls) => void) => void;
  /** The seats now, and the browser's gamepad at a local one. */
  seats: () => readonly Seat[];
  gamepadOf: (seat: Seat) => { index: number; id: string } | undefined;
  /** A layout the game set, whose controls' taps count from now on. */
  learn: (layout: unknown) => void;
  refreshInput(): void;
  say: (text: string) => void;
  /** This screen's own key, click or tap in the game (zirbel.used from its frame). */
  used?: () => void;
  /** The name of the game's place 0, P1 to P8, whether or not a controller holds it: its room's place (Screen 2's
   *  P2), and P1 without a room. The game names a player at it by this (zirbel.controls.self). */
  self?: () => string;
  /** A pane of a split screen: its member's name, whether it is heard (frame-document.ts), and P1's pane's space, which
   *  it joins, or its own space before the page was loaded again, which it joins again where it still can. */
  pane?: { name: string; sound: Sound; joins?: Promise<string | undefined>; again?: string | undefined };
  /** The session's member the game's room joined for it already (game-room.ts), with the frame it shares its space
   *  with: the game plays in that frame. */
  ready?: { session: RoomSession; frame: HTMLIFrameElement };
};

const NAME = /^[a-z][A-Za-z0-9]{0,31}$/;
const ASSET_KEY = /^[A-Za-z0-9_.-]{1,40}$/;
const LAYOUT_BYTES = 8192;
const IMAGE = /\.(?:png|jpe?g|webp|gif|avif|svg)$/i;
const ASSET_BYTES = 128 * 1024;
const record = (value: unknown) =>
  typeof value === 'object' && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : undefined;

/** Names to strings, as the controls' theme takes them: at most `most`, each name a word and each text short. */
function named(value: unknown, most: number) {
  const entries = Object.entries(record(value) ?? {}).filter(
    (entry): entry is [string, string] => NAME.test(entry[0]) && typeof entry[1] === 'string' && entry[1].length <= 200,
  );
  return entries.length <= most ? Object.fromEntries(entries) : undefined;
}

/** A random key for one document of the frame. */
const randomKey = () =>
  [...crypto.getRandomValues(new Uint8Array(12))].map((byte) => byte.toString(16).padStart(2, '0')).join('');

/** A game's sandboxed frame, empty until its document comes. */
export function gameFrame(game: CatalogGame) {
  const frame = document.createElement('iframe');
  frame.className = 'game-frame';
  frame.title = game.title;
  frame.sandbox.add('allow-scripts', 'allow-pointer-lock');
  frame.allow = 'gamepad; fullscreen';
  frame.referrerPolicy = 'no-referrer';
  return frame;
}

/** A member of the session of a game for several as a game plays in it: it takes part in its room (started: the game
 *  plays already), until it ends. */
export function sessionIn(game: CatalogGame, joined: Joined, started: boolean) {
  const played = sessionOf(game, joined);
  const out = joinRoom(played.space, started);
  return {
    ...played,
    end() {
      out();
      played.end();
    },
  };
}
export type RoomSession = ReturnType<typeof sessionIn>;

/** Opens the game in a frame inside view. */
export async function playGame(view: HTMLElement, context: Context) {
  const { game, place, call } = context;
  const given = context.ready;
  const key = randomKey();
  const frame = given?.frame ?? gameFrame(game);
  let port: MessagePort | undefined;
  let themed = false;
  /** Whether the page last said it is heard, for a frame whose sound it switches: told again as its port opens. */
  let heard: boolean | undefined;
  /** The layouts the game set, for every place and for each (its zirbel.json's first, which the frame sends for it), to
   *  show again on a display that opens after them. */
  let layouts: unknown[] = [];
  const post = (type: string, value: unknown, transfer: Transferable[] = []) =>
    port?.postMessage({ type, value }, transfer);

  // The game's document first, then its space: a game that can't be read opens none, and leaves nothing behind.
  const net = new Map<string, string>();
  if (game.net)
    await Promise.all(
      ['net.js', 'spaces.js'].map(async (file) => {
        try {
          // At the address a game imports it by, from where the host has it.
          net.set(place.origin + '/.zirbel/' + file, new TextDecoder().decode(await place.read(hostModuleUrl(file))));
        } catch {
          // no host modules here: the game plays alone, as its import fails
        }
      }),
    );
  const built = await loadGame(game, place, context.sdk, key, net, context.pane?.sound ?? true);
  const { name = 'P1', joins, again } = context.pane ?? {};
  const played =
    given?.session ??
    (game.net || game.shared
      ? await joinSession(game, { name, ...(joins ? { pane: joins } : {}), again }).then(
          (joined) => joined && sessionIn(game, joined, true),
          () => undefined,
        )
      : undefined);
  played?.listen((room) => post('zirbel.room', room));

  /** The places as the frame hears of them. */
  function places() {
    return context.seats().flatMap((seat) => {
      const placeOf = seat.seat - 1;
      if (seat.kind === 'phone') return [{ place: placeOf, name: seat.name, kind: 'phone', connected: seat.connected }];
      const pad = context.gamepadOf(seat);
      return pad ? [{ place: placeOf, name: seat.name, kind: 'local', connected: true, ...pad }] : [];
    });
  }
  /** The name of the game's place 0 (Context.self). */
  const selfName = () => context.self?.() ?? 'P1';
  const seatAt = (at: number) => context.seats().find((seat) => seat.seat === at + 1);
  // zirbel.controls.rumble goes to the host's controls for any seat (the display rumbles this device's gamepads itself).
  // A browser gamepad's rumble in the frame (zirbel.rumble) comes here for phones only: a gamepad of this device is the
  // frame's own, which rumbles it.
  const phoneAt = (at: number) => seatAt(at)?.kind === 'phone';

  /** A picture for the controllers: a data:image/ URL as it is, or one of the game's own pictures by its relative path,
   *  as its path on this app's origin, where the controller page reads it. */
  function picture(value: string) {
    if (value.startsWith('data:image/')) return value;
    let url: URL;
    try {
      url = new URL(value, place.base);
    } catch {
      return undefined;
    }
    if (!url.href.startsWith(place.base) || url.search || url.hash) return undefined;
    const path = url.href.slice(place.base.length);
    return IMAGE.test(path) && Object.prototype.hasOwnProperty.call(game.files, path) ? url.pathname : undefined;
  }

  /** The game's controller page (its zirbel.json's controls.page), as its path on this app's origin, where its phones
   *  go while it runs: a file of its folder, or none. */
  const controller = (() => {
    const page = game.controls?.page;
    if (!page || !Object.prototype.hasOwnProperty.call(game.files, page)) return undefined;
    // An index.html as its folder, as the host serves it (it sends index.html on to its folder).
    return new URL(page, place.base).pathname.replace(/\/index\.html$/, '/');
  })();

  function fromControls(value: unknown) {
    const message = record(value);
    if (!message) return;
    if (message.op === 'layout') {
      // The page a layout names is the player's to say, never the game's.
      const given = record(message.layout);
      const { page: _, ...rest } = given ?? {};
      const layout = given && (controller ? { ...rest, page: controller } : rest);
      if (!layout || JSON.stringify(layout).length > LAYOUT_BYTES) return;
      const at = message.place;
      if (at !== undefined && !isPlace(at)) return;
      context.learn(layout);
      call((display) => display.layout(layout, at === undefined ? undefined : at + 1));
    } else if (message.op === 'assets') {
      const entries = Object.entries(record(message.assets) ?? {}).flatMap(([name, value]) => {
        const url = ASSET_KEY.test(name) && typeof value === 'string' ? picture(value) : undefined;
        return url === undefined ? [] : [[name, url] as const];
      });
      const size = entries.reduce((total, [name, url]) => total + name.length + url.length, 0);
      if (entries.length && entries.length <= 32 && size <= ASSET_BYTES)
        call((display) => display.assets(Object.fromEntries(entries)));
    } else if (message.op === 'theme') {
      const theme = named(message.theme, 16);
      const texts = message.texts === undefined ? undefined : named(message.texts, 32);
      if (!theme || (message.texts !== undefined && !texts)) return;
      themed = true;
      // The page's words for the seat stay, but where the game has its own.
      call((display) => display.theme(theme, { ...CONTROLLER_TEXTS, ...texts }));
    } else if (message.op === 'rumble' && isPlace(message.place) && seatAt(message.place)) {
      const effect = rumbleEffect(message.ms, message.strong, message.weak);
      const at = message.place;
      call((display) => display.rumble(at + 1, effect));
    }
  }

  function receive(data: unknown) {
    const { type, value } = record(data) ?? {};
    const message = record(value);
    if (type === 'zirbel.file' && message && typeof message.id === 'number') {
      const id = message.id;
      fileAnswer(game, place, message.kind, message.path).then(
        ({ bytes, type: kind }) => {
          const copy = bytes.slice().buffer;
          post('zirbel.file', { id, bytes: copy, type: kind }, [copy]);
        },
        (reason: unknown) => post('zirbel.file', { id, error: String((reason as Error)?.message ?? reason) }),
      );
    } else if (type === 'zirbel.controls') {
      const at = message?.place;
      if (message?.op === 'layout' && (at === undefined || isPlace(at)))
        layouts = at === undefined ? [value] : [...layouts.filter((sent) => record(sent)?.place !== at), value];
      fromControls(value);
    } else if (type === 'zirbel.rumble' && message && isPlace(message.slot) && phoneAt(message.slot)) {
      const effect = rumbleEffect(message.duration, message.strong, message.weak);
      const at = message.slot;
      call((display) => display.rumble(at + 1, effect));
    } else if (type === 'zirbel.error' && typeof value === 'string') context.say(value.slice(0, 500));
    else if (type === 'zirbel.state') played?.send(value);
    else if (type === 'zirbel.used') context.used?.();
  }

  // The frame's SDK opens its port with this document's key; the frame's origin is the sandbox's opaque 'null'.
  // nosemgrep: javascript.browser.security.insufficient-postmessage-origin-validation.insufficient-postmessage-origin-validation -- checked below
  const ready = (event: MessageEvent) => {
    const data = record(event.data);
    const next = event.ports[0];
    if (event.source !== frame.contentWindow || event.origin !== 'null' || !next) return;
    if (data?.type !== 'zirbel.ready' || data.documentKey !== key) return;
    port?.close();
    port = next;
    next.onmessage = ({ data: message }) => {
      if (port === next) receive(message);
    };
    post('zirbel.seats', places());
    post('zirbel.self', selfName());
    context.refreshInput();
    if (heard !== undefined) post('zirbel.sound', heard);
    played?.room();
  };
  window.addEventListener('message', ready);

  frame.srcdoc = built.html;
  view.prepend(frame);
  if (!given) played?.bridge(frame);

  return {
    frame,
    invite: played?.invite,
    /** The space's own link, which the other panes of a split screen join by. */
    link: played?.link,
    /** The seats changed: the frame hears of its places. */
    seatsChanged() {
      post('zirbel.seats', places());
      post('zirbel.self', selfName());
    },
    /** Each phone's input, as the page read it this frame. */
    input(list: PlaceInput[]) {
      post(
        'zirbel.input',
        list.filter((item) => item.place < MAX_PLACES),
      );
    },
    /** Whether the game is heard now, where the page switches its sound (pane.sound 'on' or 'off'). */
    hear(on: boolean) {
      heard = on;
      post('zirbel.sound', on);
    },
    /** The display opened after the game set its layouts: it shows them. */
    again() {
      for (const value of layouts) fromControls(value);
    },
    /** Ends the game: its port, its space, its frame, and the layouts it set on the controllers. */
    close(layout: object) {
      window.removeEventListener('message', ready);
      port?.close();
      port = undefined;
      played?.end();
      frame.remove();
      // A layout for every seat replaces each seat's own.
      call((display) => {
        display.layout(layout);
        if (themed) display.theme({}, CONTROLLER_TEXTS);
      });
    },
  };
}
