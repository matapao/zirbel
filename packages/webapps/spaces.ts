// The spaces the app's pages share, as rooms of the host's: the browser client Zirbel's player, its controller page,
// the controls and the net module are built with in place of a host's own (scripts/package-webapps.mjs). It takes and
// gives what that client does: join(), open(), bridge() and pageLink(), with a space in the page where an address
// names none, and a frame's share of its parent's. A space's link is the controller page's (#space=…&invite=…), and
// its code, where it asked for one, the room's, which that page takes too.
import { bridge } from '../../deps/skalet/web/spaces/bridge.ts';
import { joinViaParent } from '../../deps/skalet/web/spaces/frame.ts';
import { givenLink, pageLink } from '../../deps/skalet/web/spaces/link.ts';
import { LocalSpace } from '../../deps/skalet/web/spaces/local.ts';
import { SpaceError } from '../../deps/skalet/web/spaces/rpc.ts';
import type { JoinOptions, OpenOptions, Opened, Space, SpaceInfo } from '../../deps/skalet/web/spaces/types.ts';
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
  const rooms = await connectRooms().catch((error: unknown) => {
    throw new SpaceError('connection', 'Spaces: the rooms could not be reached: ' + String(error));
  });
  const controls = o.rules === 'controls-v1';
  const asked = o.members?.participants ?? 8;
  try {
    const opened = await rooms.open({
      participants: controls ? 1 : asked,
      observers: controls ? Math.min(CONTROLLERS, asked) : (o.members?.observers ?? 4),
      ...(o.graceSeconds === undefined ? {} : { grace: o.graceSeconds }),
      code: o.code === true,
      meta: { rules: o.rules ?? null, binary: o.binary === true, config: o.config ?? null },
    });
    const page = new URL('../pad/', import.meta.url);
    page.hash = 'space=' + opened.room + '&invite=' + opened.invite;
    return { space: opened.room, link: page.href, ...(opened.code ? { code: opened.code } : {}) };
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
export type { FrameLike } from '../../deps/skalet/web/spaces/bridge.ts';
export type { WebSocketConstructor, WebSocketLike } from '../../deps/skalet/web/spaces/env.ts';
export type * from '../../deps/skalet/web/spaces/types.ts';
