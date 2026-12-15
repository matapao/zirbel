// How a display comes into its session: back into the tab's own after a reload (session storage), else a new one, else,
// when the host holds as many of this device's spaces as it allows, one of its own that nobody is in any more.
import type { StorageLike } from '../spaces/env.ts';
import { fragmentOf } from '../spaces/link.ts';
import type { JoinOptions, OpenOptions, Opened, Space, SpaceInfo } from '../spaces/types.ts';
import { RULES } from './protocol.ts';

/** The part of the host's Spaces client a display uses. */
export interface SpacesLike {
  open(options: OpenOptions): Promise<Opened>;
  join(options: JoinOptions): Promise<Space>;
  info(options: { readonly link?: string }): Promise<SpaceInfo>;
}

/** A session this display opened, and when. */
export interface Session {
  readonly space: string;
  readonly link: string;
  readonly code: string | null;
  readonly at: number;
}

export interface Stores {
  /** The tab's own storage: its session, for a reload. */
  readonly session: StorageLike | null;
  /** The device's storage: the sessions its displays opened, for using one again. */
  readonly local: StorageLike | null;
  /** The wall clock, in ms. */
  now(): number;
}

/** What a session's config and size come from. */
export interface SessionOptions {
  readonly listener: string;
  readonly seats: number;
  readonly assign: 'auto' | 'display';
  readonly name: string;
  readonly graceSeconds: number;
}

/** A space's invite admits new members for 4 hours: a session older than this is renewed when nobody uses it. */
export const RENEW_MS = 3.5 * 60 * 60 * 1000;
/** Room beside the seats: the display itself, and a few more displays in one session. */
const DISPLAYS = 4;
/** The most sessions a device remembers having opened. */
const REMEMBERED = 8;

const kept = (listener: string): string => 'zirbel.controls.' + listener;
const own = (listener: string): string => 'zirbel.controls.own.' + listener;

function read<T>(storage: StorageLike | null, key: string, fallback: T): T {
  try {
    const text = storage?.getItem(key);
    return text ? (JSON.parse(text) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(storage: StorageLike | null, key: string, value: unknown): void {
  try {
    if (value === null) storage?.removeItem(key);
    else storage?.setItem(key, JSON.stringify(value));
  } catch {
    // full or blocked: a reload opens a new session
  }
}

const isSession = (s: unknown): s is Session => {
  const o = s as Partial<Session> | null;
  return !!o && typeof o.space === 'string' && typeof o.link === 'string' && typeof o.at === 'number';
};

/** Remembers (or forgets, with null) the tab's session. */
export function keep(stores: Stores, listener: string, session: Session | null): void {
  write(stores.session, kept(listener), session);
  if (!session) return;
  const list = owned(stores, listener).filter((s) => s.space !== session.space);
  remember(stores, listener, [session, ...list]);
}

function owned(stores: Stores, listener: string): Session[] {
  const list = read<unknown>(stores.local, own(listener), []);
  return Array.isArray(list) ? list.filter(isSession).filter((s) => stores.now() - s.at < RENEW_MS) : [];
}

/** Keeps the device's sessions, at most REMEMBERED, and no key at all once there are none. */
function remember(stores: Stores, listener: string, list: readonly Session[]): void {
  // The tab can reload a sealed room. Its key has no place in permanent, device-wide storage.
  const shared = list.filter(({ link }) => {
    const found = fragmentOf(link);
    return !found?.params.has(found.keys + 'key');
  });
  write(stores.local, own(listener), shared.length ? shared.slice(0, REMEMBERED) : null);
}

function forget(stores: Stores, listener: string, space: string): void {
  remember(
    stores,
    listener,
    owned(stores, listener).filter((s) => s.space !== space),
  );
}

/** Joins the session the tab had, opens a new one, or takes one of the device's own that is empty. */
export async function enter(
  spaces: SpacesLike,
  o: SessionOptions,
  stores: Stores,
): Promise<{ space: Space; session: Session }> {
  const join = (link: string): Promise<Space> =>
    spaces.join({ link, name: o.name, role: 'participant', expect: { rules: RULES } });
  // A session past its invite's hours is of no use to come back to: the device keeps none of them.
  remember(stores, o.listener, owned(stores, o.listener));
  const before = read<unknown>(stores.session, kept(o.listener), null);
  if (isSession(before) && stores.now() - before.at < RENEW_MS) {
    // The tab's resume token seats it as the same member as before the reload.
    const space = await join(before.link).catch(() => null);
    if (space) return { space, session: before };
  }
  try {
    const opened = await spaces.open({
      rules: RULES,
      listener: o.listener,
      code: true,
      members: { participants: Math.min(64, o.seats + DISPLAYS), observers: 0 },
      config: { seats: o.seats, assign: o.assign },
      graceSeconds: o.graceSeconds,
    });
    const space = await join(opened.link);
    return { space, session: { space: opened.space, link: opened.link, code: opened.code ?? null, at: stores.now() } };
  } catch (error) {
    // The host keeps only a few of a guest device's spaces open: a display opened again soon after goes back into a
    // session of its own that nobody is in any more. The host answers "full" for that.
    const code = (error as { code?: unknown } | null)?.code;
    const reused = code === 'full' || code === 'rate' ? await reuse(spaces, o, stores, join) : null;
    if (!reused) throw error;
    return reused;
  }
}

async function reuse(
  spaces: SpacesLike,
  o: SessionOptions,
  stores: Stores,
  join: (link: string) => Promise<Space>,
): Promise<{ space: Space; session: Session } | null> {
  for (const session of owned(stores, o.listener)) {
    const info = await spaces
      .info({ link: session.link })
      .catch((error: { code?: string }) => (error?.code === 'closed' ? 'closed' : null));
    if (info === 'closed') forget(stores, o.listener, session.space);
    // A display in another tab, or one reloading (away, its place held), keeps its session.
    if (!info || info === 'closed' || info.members.length) continue;
    const space = await join(session.link).catch(() => null);
    if (space?.members.every((m) => m.n === space.member.n)) return { space, session };
    await space?.leave().catch(() => undefined);
  }
  return null;
}
