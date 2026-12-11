// The host's rooms, as this app uses them: its client is the host's, /.webapps/rooms.js on the page's own origin,
// imported when a page first meets others, never bundled. These are the parts of it the app reads.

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
  limits: { bytes: number; state: number; perSecond: number };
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
  }): Promise<{ room: string; owner: string; invite: string; code: string }>;
  join(o: {
    room?: string;
    invite?: string;
    ticket?: string;
    code?: string;
    resume?: string;
    name?: string;
    observer?: boolean;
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

/** A new socket to this app's rooms, by the page's WebSocket or WS (a network simulator's). */
export async function connectRooms(WS?: WebSocketClass): Promise<Rooms> {
  const client = (await import(/* @vite-ignore */ ROOMS_CLIENT)) as {
    connect(o?: { WebSocket?: WebSocketClass }): Promise<Rooms>;
  };
  return client.connect(WS ? { WebSocket: WS } : {});
}
