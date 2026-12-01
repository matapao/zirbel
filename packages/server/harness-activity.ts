// A harness run's progress as the turn's steps: what the agent writes, each tool call from its start to its end (done
// or failed) with what it is for (a call to one of the turn's MCP servers by that server and tool, a write by the file
// it writes), the helpers it starts, the files it changes and the settings its run started with. And the turn's phase,
// which the status line shows while no call is open: the model at work after a call ends or as it thinks, or its reply
// as it streams. The phase is no step, so the turn's kept steps never hold it; the reply itself is the turn's result.
import { isAbsolute, relative, resolve } from 'node:path';
import type { RunProgress } from 'skalet/core/runtime';
import { boundEntry, endedEntry } from '../sdk/activity.ts';
import type { ActivityEntry, ChatPhase, ChatUpdate } from '../sdk/chat-stream.ts';

/** A message the harness is still writing goes out at most this often; the turn's end sends its last state. */
const MESSAGE_INTERVAL = 200;
/** The calls that write a file, as each agent names them, whose summary is the call's name and then the file. */
const WRITES = new Set(['edit', 'Write', 'Edit', 'NotebookEdit']);

type ToolCall = Extract<RunProgress, { type: 'tool' }>;

/** A call's step title: an MCP tool by its server, a write by the file it writes, else the tool's own name. */
function callTitle({ tool, summary, mcp }: ToolCall) {
  if (mcp) return mcp.tool + ' (' + mcp.server + ')';
  const file = writtenFile({ tool, summary });
  return file ? 'Writing ' + file : tool;
}

const writtenFile = ({ tool, summary }: Pick<ToolCall, 'tool' | 'summary'>) =>
  WRITES.has(tool) && summary.startsWith(tool + ' ') ? summary.slice(tool.length + 1).trim() : '';

export function harnessActivity(name: string, cwd: string, update: (event: ChatUpdate) => void) {
  const entries = new Map<string, ActivityEntry>();
  let message = 0;
  let previous = '';
  let phase: ChatPhase | undefined;
  let pendingMessage: ActivityEntry | undefined;
  let messageTimer: ReturnType<typeof setTimeout> | undefined;
  let sentAt = 0;
  const send = (entry: ActivityEntry) => {
    const prior = entries.get(entry.id);
    if (
      prior?.title === entry.title &&
      prior.kind === entry.kind &&
      prior.detail === entry.detail &&
      prior.state === entry.state &&
      prior.parent === entry.parent
    )
      return;
    entries.set(entry.id, entry);
    update({ type: 'activity', entry });
  };
  const flush = () => {
    clearTimeout(messageTimer);
    messageTimer = undefined;
    const waiting = pendingMessage;
    pendingMessage = undefined;
    if (waiting) {
      sentAt = Date.now();
      send(waiting);
    }
  };
  // Steps keep their order: a message still being written goes out before any other step.
  const emit = (entry: ActivityEntry) => {
    const bounded = boundEntry(entry);
    if (bounded.kind !== 'message') {
      flush();
      send(bounded);
      return;
    }
    if (pendingMessage && pendingMessage.id !== bounded.id) flush();
    pendingMessage = bounded;
    const wait = MESSAGE_INTERVAL - (Date.now() - sentAt);
    if (wait <= 0) flush();
    else messageTimer ??= setTimeout(flush, wait);
  };
  const tool = (call: string, change: Partial<ActivityEntry>) => {
    const id = 'tool:' + call;
    emit({ id, kind: 'tool', title: 'Tool', ...entries.get(id), ...change });
  };
  const enter = (next: ChatPhase) => {
    if (phase === next) return;
    phase = next;
    update({ type: 'progress', phase: next });
  };

  const report = (event: RunProgress) => {
    switch (event.type) {
      case 'session':
        enter('running');
        break;
      case 'text': {
        const text = event.text.trimStart();
        if (!text) break;
        enter('responding');
        if (!text.startsWith(previous)) message++;
        previous = text;
        // The reply's JSON is the turn's result, which the thread shows on its own.
        if (!/^[{`]/.test(text)) emit({ id: 'message:' + message, kind: 'message', title: name, detail: text });
        break;
      }
      case 'tool': {
        const { call, helper, parent } = event;
        const prior = entries.get('tool:' + (call ?? event.tool));
        tool(call ?? event.tool, {
          title: callTitle(event),
          // A write's title says its file; another call says what it is for.
          detail: writtenFile(event) ? undefined : helper || event.summary || undefined,
          // A call runs until its end is said, which names it by its call: one without a call has no end to wait for.
          ...(call ? { state: prior?.state ?? 'running' } : {}),
          ...(helper ? { kind: 'helper' } : {}),
          ...(parent ? { parent: 'tool:' + parent } : {}),
        });
        break;
      }
      case 'tool-done':
        if (entries.has('tool:' + event.call)) tool(event.call, { state: event.ok ? 'completed' : 'failed' });
        // Between a call's end and whatever comes next, the model is at work.
        enter('thinking');
        break;
      case 'helper-done':
        tool(event.call, { kind: 'helper', state: event.ok ? 'completed' : 'failed' });
        break;
      case 'thinking':
        enter('thinking');
        break;
      case 'file': {
        const file = relative(cwd, resolve(cwd, event.file));
        if (file && !file.startsWith('..') && !isAbsolute(file))
          emit({ id: 'file:' + file, kind: 'file', title: 'Updated ' + file });
        break;
      }
      case 'settings': {
        // A setting the run left to its agent's own default (an empty model, say) says nothing, so it isn't shown.
        const shown = event.settings.filter(({ value }) => value.trim());
        if (shown.length)
          emit({
            id: 'settings',
            kind: 'notice',
            title: name + ' · ' + shown.map(({ name: setting, value }) => setting + ': ' + value).join(' · '),
          });
        break;
      }
    }
  };
  /** The run's end: the message it was writing goes out, and a call it left open ends without a state. */
  const end = () => {
    flush();
    for (const entry of entries.values()) send(endedEntry(entry));
  };
  return Object.assign(report, { end });
}
