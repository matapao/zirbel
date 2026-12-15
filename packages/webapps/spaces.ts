// The spaces the app's pages share, as rooms of the host's: the browser client Zirbel's player, its controller page,
// the controls and the net module are built with in place of a host's own (scripts/package-webapps.mjs). It takes and
// gives what that client does: join(), open(), bridge() and pageLink(), with a space in the page where an address
// names none, and a frame's share of its parent's. A space's link is the controller page's (#space=…&invite=…): a
// phone joins by its QR code or the link, never by a typed code, so no room asks for one.
import { bridge } from '../runtime/spaces/bridge.ts';
import { joinViaParent } from '../runtime/spaces/frame.ts';
import { givenLink, pageLink, ROOM_KEY } from '../runtime/spaces/link.ts';
import { LocalSpace } from '../runtime/spaces/local.ts';
import { SpaceError } from '../runtime/spaces/rpc.ts';
import type { JoinOptions, OpenOptions, Opened, Space, SpaceInfo } from '../runtime/spaces/types.ts';
import { RoomSpace } from './room-space.ts';
import { connectRooms } from './rooms.ts';

/** The controls' room has its display as its only participant, which leads it and runs its rules; every controller
 *  joins after it, as an observer, which the host holds 16 of at most. */
const CONTROLLERS = 16;

async function join(options: JoinOptions = {}): Promise<Space> {
  if (options.via !== undefined) {
    if (options.via !== 'parent') throw new RangeError("Spaces: join()'s via is 'parent'.");
    return joinViaParent();
  }
  const link = givenLink(options.link);
  if (!link.space) return new LocalSpace(options);
  return RoomSpace.join(link, options);
}

/** Opens a room for a space, with its rules and binary lane in its meta: its link is the app's controller page. */
async function open(o: OpenOptions): Promise<Opened> {
  const { rooms, canSeal } = await connectRooms();
  const controls = o.rules === 'controls-v1';
  const asked = o.members?.participants ?? 8;
  try {
    const asks = {
      participants: controls ? 1 : asked,
      observers: controls ? Math.min(CONTROLLERS, asked) : (o.members?.observers ?? 4),
      ...(o.graceSeconds === undefined ? {} : { grace: o.graceSeconds }),
      code: false,
      meta: { rules: o.rules ?? null, binary: o.binary === true, config: o.config ?? null },
    };
    // A host without sealing remains usable. Once requested, sealing must succeed.
    const opened = await rooms.open(canSeal ? { ...asks, sealed: true } : asks);
    if (canSeal && !ROOM_KEY.test(opened.key ?? ''))
      throw new SpaceError('unsupported', 'Spaces: the room was not sealed.');
    const page = new URL('../pad/', import.meta.url);
    page.hash = 'space=' + opened.room + '&invite=' + opened.invite + (opened.key ? '&key=' + opened.key : '');
    return { space: opened.room, link: page.href };
  } catch (error) {
    const code = (error as { code?: unknown }).code;
    throw new SpaceError(typeof code === 'string' ? code : 'unavailable', String((error as Error).message));
  } finally {
    rooms.end();
  }
}

/** A room tells nobody outside it who is in it. */
function info(): Promise<SpaceInfo> {
  return Promise.reject(new SpaceError('unavailable', 'Spaces: a room is known from inside it.'));
}

export const spaces = Object.freeze({ join, open, info, bridge, pageLink });

export { SpaceError };
export type { FrameLike } from '../runtime/spaces/bridge.ts';
export type { WebSocketConstructor, WebSocketLike } from '../runtime/spaces/env.ts';
export type * from '../runtime/spaces/types.ts';
