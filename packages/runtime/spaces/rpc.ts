// JSON-RPC 2.0 as the Spaces client speaks it, one message per text frame: requests and notifications out; results,
// errors and notifications in. Anything that isn't a well-formed message from the host is ignored. SpaceError carries a
// refusal.
/**
 * Why something failed: code is the word the host put in an error's data.code (expired, full, forbidden, closed…),
 * or the client's own: connection (the socket closed or never answered), ended (the space is over), invalid (a bad
 * link).
 */
export class SpaceError extends Error {
  override readonly name = 'SpaceError';
  readonly code: string;
  /** The JSON-RPC error code, for an error from the host. */
  readonly rpc: number | undefined;

  constructor(code: string, message: string, rpc?: number) {
    super(message);
    this.code = code;
    this.rpc = rpc;
  }
}

/** space.act, around an action already in JSON text. */
export function actMessage(seq: number, action: string): string {
  return '{"jsonrpc":"2.0","method":"space.act","params":{"seq":' + seq + ',"action":' + action + '}}';
}

/** space.send, around data already in JSON text. */
export function sendMessage(to: 'all' | 'leader' | number, channel: number, data: string): string {
  const params = '{"to":' + JSON.stringify(to) + ',"channel":' + channel + ',"data":' + data + '}';
  return '{"jsonrpc":"2.0","method":"space.send","params":' + params + '}';
}

export function record(value: unknown): Record<string, unknown> | null {
  const plain = value !== null && typeof value === 'object' && !Array.isArray(value);
  return plain ? (value as Record<string, unknown>) : null;
}
