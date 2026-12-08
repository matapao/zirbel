// The pads socket's routing. A screen is any page that shows a game; each of its controllers holds a place on it, P1 to
// P8 (0 to 7): phones, which join it by its link's token or the code a person types (which lasts 10 minutes, then the
// screen gets another); the screen's own device gamepads are the page's, and it says which places they hold. The host
// never keeps input: it checks a pad frame's shape (sdk/pads.ts) or a phone's input state's, writes the phone's place
// into it and passes it to the screen, and it only looks for a button going down, which may take a phone to a place. A
// screen's game may give its phones a layout to draw (pad-controls.ts). A screen is kept 15 s after its socket drops,
// so a page that navigates resumes it (the new page says its own labels and layouts), and a phone's place 60 s.
// packages/server/pads-socket.ts carries this over WebSocket at /pads; the Go host runs the same (host/pads.go), and
// test/pads.contract.test.ts holds the two alike.
import { randomBytes } from 'node:crypto';
import type { PadsPadMessage, PadsScreenMessage } from '../sdk/contracts.ts';
import type { PadsControlsMessage } from '../sdk/pad-controls.ts';
import { decodePad } from '../sdk/pads.ts';
import { CodeTries, loopback, newCode, readCode } from './lobby.ts';
import { keep, noControls } from './pad-controls.ts';
import {
  A,
  CLAIM,
  CLAIMS,
  CODE_LIFETIME,
  free,
  KEPT,
  open,
  PAD_RESUME,
  PadPlaces,
  PADS_CLOSE,
  RESUME,
  same,
  SCREENS,
  slots,
  type Access,
  type Label,
  type PadsLink,
  type Phone,
  type Screen,
} from './pad-places.ts';
import { secret } from './room.ts';

export { CLAIM, CODE_LIFETIME, PAD_RESUME, PADS_CLOSE, RESUME, type Access, type PadsLink, type Phone, type Screen };

/** Wrong codes the host takes from everyone but itself in an hour, before typed codes stop for the rest of it (a link's
 *  token still joins): of 1,048,576 codes, an open screen's is then guessed once in some 10,000 hours of trying. */
export const ALL_WRONG = 100;
const HOUR = 3_600_000;

export class Pads extends PadPlaces {
  private order = 0;
  private readonly tries: CodeTries;
  /** The wrong codes since the first of this hour. */
  private wrong = { since: 0, count: 0 };

  constructor(now = Date.now) {
    super(now);
    this.tries = new CodeTries(now);
  }

  /** A screen's socket on a listener: the screen its resume names there, or a new one. box: the socket is this device's
   *  own (from loopback), a screen Show on TV may show on. A resumed screen's labels and local places are the new page's to say. Undefined when the listener
   *  holds all the screens it may; the link is closed. */
  openScreen(link: PadsLink, access: Access, box: boolean, resume = '') {
    const tv = this.tv(access);
    let screen = resume
      ? [...this.screens.values()].find((item) => item.access === access && same(item.resume, resume))
      : undefined;
    if (screen) {
      screen.link?.close(PADS_CLOSE.replaced);
      Object.assign(screen, { link, lost: 0, box, local: new Set<number>() });
      this.label(screen, slots(), false);
      this.clear(screen);
    } else {
      if ([...this.screens.values()].filter((item) => item.access === access).length >= SCREENS) {
        link.close(PADS_CLOSE.full);
        return undefined;
      }
      screen = {
        id: randomBytes(6).toString('hex'),
        code: newCode((code) => this.byCode(code) !== undefined),
        issued: this.now(),
        token: secret(),
        resume: secret(),
        access,
        order: ++this.order,
        box,
        link,
        lost: 0,
        rate: { window: 0, count: 0 },
        slots: slots(),
        labels: slots(),
        local: new Set(),
        kept: new Map(),
        controls: noControls(),
      };
      this.screens.set(screen.id, screen);
    }
    link.text(this.about(screen));
    this.list(screen);
    if (screen.open !== undefined) link.text({ type: 'open', link: screen.open });
    screen.open = undefined;
    if (this.tv(access) !== tv) this.retell(access, screen);
    return screen;
  }

  /** A control message from a screen's socket. */
  screenMessage(screen: Screen, link: PadsLink, message: PadsScreenMessage) {
    if (screen.link !== link || !this.counts(screen.rate)) return;
    if (message.type === 'claim') {
      const at = this.now();
      this.claims = [
        ...this.claims.filter((claim) => claim.screen !== screen && at - claim.at < CLAIM),
        { screen, at, place: message.place },
      ].slice(-CLAIMS);
    } else if (message.type === 'release') {
      const held = screen.slots[message.slot];
      if (!held) return;
      screen.slots[message.slot] = undefined;
      held.gone = true;
      this.letGo(held);
      held.link.close(PADS_CLOSE.released);
      this.list(screen);
    } else if (message.type === 'rumble') {
      const held = screen.slots[message.slot];
      const { duration, strong, weak } = message;
      held?.link.text({ type: 'rumble', slot: message.slot, duration, strong, weak });
    } else if (message.type === 'show') {
      const target = this.newestBox((item) => item !== screen && item.access === screen.access);
      if (!target) return;
      if (target.link) target.link.text({ type: 'open', link: message.link });
      else target.open = message.link;
      link.text({ type: 'shown', code: target.code });
    } else if (message.type === 'move') {
      const [from, to] = [screen.slots[message.from], screen.slots[message.to]];
      if (message.from === message.to || (!from && !to)) return;
      screen.slots[message.from] = screen.slots[message.to] = undefined;
      if (from) this.seat(from, screen, message.to, false);
      if (to) this.seat(to, screen, message.from, false);
      this.list(screen);
    } else if (message.type === 'labels') {
      const labels = slots<Label>();
      for (const { place, name, color } of message.labels) labels[place] = { name, color };
      this.label(screen, labels);
    } else if (message.type === 'clear') this.clear(screen);
    else {
      screen.local = new Set(message.places);
      // A place the screen's own gamepad took is no longer to be claimed.
      this.claims = this.claims.filter((claim) => claim.screen !== screen || !screen.local.has(claim.place));
    }
  }

  /** A layout, theme or picture from a screen's game for its phones (undefined: one that failed its schema), which the
   *  phones it is for hear; the screen hears that one is refused, past a limit too, and nothing changes. */
  screenControls(screen: Screen, link: PadsLink, what: PadsControlsMessage['type'], message?: PadsControlsMessage) {
    if (screen.link !== link || !this.counts(screen.rate)) return;
    const told = message && keep(screen.controls, message);
    if (told) this.tell(screen, told);
    else link.text({ type: 'refused', what });
  }

  /** A screen's socket closed with code: its own close ends it, and any other keeps it for its resume. */
  screenGone(screen: Screen, link: PadsLink, code: number) {
    if (screen.link !== link) return;
    screen.link = undefined;
    screen.lost = this.now();
    if (code === PADS_CLOSE.done) this.end(screen);
  }

  /** A phone's socket on a listener, from address, with the screen's token from its link, else the code a person typed:
   *  the place it asked for (by its resume, its old one within 60 s; else place) when that is free, else the first free
   *  one. Undefined when it gets none, and the link is closed: no such screen, a full one, or too many wrong codes (ten a
   *  minute from one client, and typed codes from everyone but the host itself a hundred an hour). */
  openPad(link: PadsLink, access: Access, address: string, input: string, asked?: number, resume = '', token = '') {
    const at = this.now();
    if (at - this.wrong.since >= HOUR) this.wrong = { since: at, count: 0 };
    const typed = !token;
    const own = loopback(address.replace(/^::ffff:/, ''));
    if (this.tries.blocked(address) || (typed && this.wrong.count >= ALL_WRONG && !own)) {
      link.close(PADS_CLOSE.tries);
      return undefined;
    }
    const code = typed ? readCode(input) : undefined;
    let screen: Screen | undefined;
    if (!typed) screen = [...this.screens.values()].find((item) => item.access === access && same(item.token, token));
    else if (code !== undefined) screen = this.byCode(code, access);
    if (!screen) {
      this.tries.miss(address);
      if (typed && !own) this.wrong.count++;
      link.close(PADS_CLOSE.unknown);
      return undefined;
    }
    let kept = '',
      back: number | undefined;
    // The same phone again before its old socket was seen to drop: it takes the place over.
    const live = resume
      ? screen.slots.find((held): held is Phone => held?.kind === 'phone' && same(held.resume, resume))
      : undefined;
    if (live) {
      live.gone = true;
      this.letGo(live);
      live.link.close(PADS_CLOSE.replaced);
      screen.slots[live.place] = undefined;
      [kept, back] = [live.resume, live.place];
    }
    for (const [held, { place }] of resume && !live ? screen.kept : []) {
      if (!same(held, resume)) continue;
      screen.kept.delete(held);
      [kept, back] = [held, place];
    }
    const place = [back, asked].find((item) => item !== undefined && open(screen, item)) ?? free(screen);
    if (place < 0) {
      link.close(PADS_CLOSE.full);
      return undefined;
    }
    const phone: Phone = {
      kind: 'phone',
      link,
      on: screen,
      resume: kept || secret(),
      place: -1,
      pressed: 0,
      rate: { window: 0, count: 0 },
      gone: false,
      holding: false,
    };
    this.seat(phone, screen, place);
    return phone;
  }

  /** A pad frame from a phone, to its screen with its place. Anything that isn't a pad frame closes the phone. A phone
   *  whose A goes down while its screen claims a free place takes it. */
  padFrame(phone: Phone, frame: Uint8Array) {
    if (phone.gone) return;
    if (!decodePad(frame)) {
      this.padGone(phone, false);
      phone.link.close(PADS_CLOSE.unsupported);
      return;
    }
    if (!this.counts(phone.rate)) return;
    const pressed = new DataView(frame.buffer, frame.byteOffset, frame.byteLength).getUint32(4, true);
    const down = pressed & ~phone.pressed;
    phone.pressed = pressed;
    // A frame holds no input state: the phone no longer draws a layout.
    phone.holding = false;
    if ((down & A) !== 0) this.claimed(phone, phone.on);
    this.forward(phone.on, phone.place, frame);
  }

  /** A control message from a phone: it moves to a free place, or its input state, while it draws a game's layout, goes
   *  to its screen with its place (its "a" going down may take a place the screen claims, as a frame's A does). */
  padMessage(phone: Phone, message: PadsPadMessage) {
    if (phone.gone || !this.counts(phone.rate)) return;
    if (message.type === 'input') {
      const pressed = (message.s.a ?? 0) > 0 ? A : 0;
      const down = pressed & ~phone.pressed;
      phone.pressed = pressed;
      if (down) this.claimed(phone, phone.on);
      phone.holding = Object.keys(message.s).length > 0;
      phone.on.link?.text({ type: 'input', place: phone.place, s: message.s });
      return;
    }
    if (!open(phone.on, message.place)) return;
    phone.on.slots[phone.place] = undefined;
    this.seat(phone, phone.on, message.place);
  }

  /** A phone's socket closed: it leaves its place, which its resume may take back within 60 s (keep). */
  padGone(phone: Phone, keep = true) {
    if (phone.gone) return;
    phone.gone = true;
    const screen = phone.on;
    if (screen.slots[phone.place] !== phone) return;
    screen.slots[phone.place] = undefined;
    this.letGo(phone);
    if (keep && this.screens.get(screen.id) === screen) {
      screen.kept.set(phone.resume, { place: phone.place, at: this.now() });
      if (screen.kept.size > KEPT) screen.kept.delete(screen.kept.keys().next().value!);
    }
    this.list(screen);
  }

  /** Ends the screens whose sockets dropped longer ago than their resume keeps them, gives the others whose code is 10
   *  minutes old another (which they hear), and forgets old claims and places. */
  sweep() {
    const at = this.now();
    for (const screen of this.screens.values()) {
      if (!screen.link && at - screen.lost >= RESUME) this.end(screen);
      else if (at - screen.issued >= CODE_LIFETIME) {
        Object.assign(screen, { code: newCode((code) => this.byCode(code) !== undefined), issued: at });
        screen.link?.text(this.about(screen));
      }
      for (const [token, kept] of screen.kept) if (at - kept.at >= PAD_RESUME) screen.kept.delete(token);
    }
    this.claims = this.claims.filter((claim) => at - claim.at < CLAIM);
  }
}
