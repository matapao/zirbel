// The step a running turn's status line shows, from what its harness said last: the newest call still open, by its
// name (a write by the file it writes); with none open, the model at work ("Thinking…") or its reply as it streams;
// else the phase the turn is in. A call that ended is never the step, however long the model works after it.
import type { ActivityEntry } from '../sdk/chat-stream.ts';
import type { ActivityTurn } from './state.ts';

/** A call from its start to its end: a tool's or a helper's. */
const open = ({ kind, state }: ActivityEntry) => (kind === 'tool' || kind === 'helper') && state === 'running';

export function currentStep(
  turn: Pick<ActivityTurn, 'name' | 'status' | 'phase' | 'pending' | 'stopping' | 'actions' | 'log'>,
) {
  if (turn.stopping) return 'Stopping the turn…';
  if (turn.actions.size) return 'Waiting for your response…';
  if (!turn.pending) return turn.status;
  const call = [...turn.log.entries.values()].findLast(open);
  if (call) return turn.name + ' · ' + call.title.split('\n', 1)[0];
  if (turn.phase === 'thinking') return turn.name + ' · Thinking…';
  if (turn.phase === 'responding') return turn.name + ' · Writing a reply';
  return turn.status;
}
