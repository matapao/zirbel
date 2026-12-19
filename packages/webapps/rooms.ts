// The host's rooms, as this app uses them: its client is the host's, /.webapps/rooms.js on the page's own origin,
// imported when a page first meets others, never bundled. These are the parts of it the app reads.

import { SpaceError } from '../runtime/spaces/rpc.ts';

export type To = 'all' | 'leader' | number;

export interface RoomMember {
  n: number;
  name: string;
  role?: string;
  observer?: boolean;
  connected: boolean;
  state?: unknown;
}

export interface Welcome {
  room: string;
  meta: unknown;
  leader: number;
  resume: string;
  you: RoomMember;
  members: RoomMember[];
}

interface RoomEvents {
  message: { from: number; channel: number; data: unknown };
  bytes: { from: number; channel: number; bytes: Uint8Array; droppable: boolean };
  members: { members: RoomMember[]; leader: number };
  leader: { leader: number };
  state: { from: number; data: unknown };
  closed: { reason: string };
  connection: { connected: boolean; code?: number; reason?: string };
}

export interface Rooms {
  readonly sealed?: boolean;
  you: RoomMember | null;
  leader: number;
  members: RoomMember[];
  on<K extends keyof RoomEvents>(type: K, fn: (e: RoomEvents[K]) => void): () => void;
  open(o: {
    participants?: number;
    observers?: number;
    code?: boolean;
    meta?: unknown;
    grace?: number;
    /** Sealed: the messages are encrypted with a key that travels only in the links' fragments (a shell that seals). */
    sealed?: boolean;
  }): Promise<{ room: string; owner: string; invite: string; code: string; key?: string }>;
  join(o: {
    room?: string;
    invite?: string;
    ticket?: string;
    code?: string;
    resume?: string;
    name?: string;
    observer?: boolean;
    /** A sealed room's key, from its link's fragment: the client keeps it, the server never sees it. */
    key?: string;
  }): Promise<Welcome>;
  send(data: unknown, o?: { to?: To; channel?: number }): void;
  sendBytes(bytes: Uint8Array, o?: { to?: To; channel?: number; droppable?: boolean }): boolean;
  state(data: unknown): void;
  time(): Promise<{ time: number; rtt: number }>;
  leave(): Promise<void>;
  end(): void;
}

export type WebSocketClass = new (url: string, protocols?: string | string[]) => WebSocket;

/** The address of the host's rooms client: on the page's own origin, as the host serves it to every app's page. */
const ROOMS_CLIENT = '/.webapps/rooms.js';

interface RoomClient {
  canSeal?(): boolean;
  connect(o?: { WebSocket?: WebSocketClass }): Promise<Rooms>;
  pageLink?(href: string): Promise<string>;
}

// Replaced at build time so the classic script contains no dynamic import.
declare const CLASSIC_PAD: boolean;
async function roomsClient(): Promise<RoomClient> {
  const legacy = (globalThis as typeof globalThis & { webappsRooms?: RoomClient }).webappsRooms;
  if (legacy) return legacy;
  if (typeof CLASSIC_PAD !== 'undefined' && CLASSIC_PAD)
    throw new SpaceError('unsupported', 'Spaces: this host has no rooms client for this browser.');
  return import(/* @vite-ignore */ ROOMS_CLIENT) as Promise<RoomClient>;
}

/** Resolve only the link shown to another screen. Older hosts use the app's original address. */
export async function shareLink(href: string): Promise<string> {
  const host = await roomsClient();
  const page = new URL(href);
  const fields = new URLSearchParams(page.hash.slice(1));
  if (fields.has('token') || fields.has('launch')) {
    fields.delete('token');
    fields.delete('launch');
    page.hash = fields.toString();
    href = page.href;
  }
  return host.pageLink ? host.pageLink(href) : href;
}

/** An older client sends every join option to the host. Check before it can receive a key, even for a resume. */
export async function connectRooms(WS?: WebSocketClass, keyed = false) {
  try {
    const client = await roomsClient();
    const canSeal = client.canSeal?.() === true;
    if (keyed && !canSeal)
      throw new SpaceError('unsupported', 'Spaces: this link needs a browser that can seal rooms.');
    return { rooms: await client.connect(WS ? { WebSocket: WS } : {}), canSeal };
  } catch (error) {
    if (error instanceof SpaceError) throw error;
    throw new SpaceError('connection', 'Spaces: the rooms could not be reached: ' + String(error));
  }
}
