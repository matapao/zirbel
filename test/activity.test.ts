// A harness turn's steps: the bounds every step and turn keeps, the Node editor's saved activity, how the harness's
// native events become steps, and the step the status line shows at each moment of a run.
import assert from 'node:assert/strict';
import { readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import type { RunProgress } from 'skalet/core/runtime';
import {
  ENTRY_LIMIT,
  TITLE_LIMIT,
  TURN_LIMIT,
  TURN_STEPS,
  TurnLog,
  boundEntry,
  endedEntry,
} from '../packages/sdk/activity.ts';
import type { ActivityEntry, ChatPhase, ChatUpdate, HarnessAction } from '../packages/sdk/chat-stream.ts';
import { turnActivity } from '../packages/sdk/contracts.ts';
import { ActivityStore } from '../packages/server/activity-log.ts';
import { harnessActivity } from '../packages/server/harness-activity.ts';
import { textDiff } from '../packages/server/text-diff.ts';
import { currentStep } from '../packages/web/turn-step.ts';
import { install } from './helpers.ts';

const step = (id: string, detail = '', kind: ActivityEntry['kind'] = 'tool'): ActivityEntry => ({
  id,
  kind,
  title: 'Step ' + id,
  detail,
});

test('a step keeps up to 64 KB and a turn up to 2 MB, letting its oldest steps go first', () => {
  const long = boundEntry({
    id: 'x'.repeat(900),
    kind: 'message',
    title: 't'.repeat(5000),
    detail: 'd'.repeat(ENTRY_LIMIT),
    diff: '+line',
  });
  assert.equal(long.id.length, 400);
  assert.equal(long.title.length, TITLE_LIMIT);
  assert.equal(long.title.length + (long.detail?.length ?? 0) + (long.diff?.length ?? 0) <= ENTRY_LIMIT, true);
  assert.equal(long.diff, undefined);
  // Text well past the old 2,400-character cut is kept whole.
  assert.equal(boundEntry(step('a', 'z'.repeat(20_000))).detail?.length, 20_000);

  const log = new TurnLog();
  const big = 'b'.repeat(ENTRY_LIMIT - 100);
  let removed: string[] = [];
  for (let index = 0; index < 40; index++) removed = [...removed, ...log.add(step(String(index), big))];
  assert.ok(log.size <= TURN_LIMIT);
  assert.deepEqual(removed.slice(0, 2), ['0', '1']);
  assert.equal(log.dropped, removed.length);
  assert.equal(log.entries.has('39'), true);
  // An update keeps its place and its size counts once.
  const before = [...log.entries.keys()];
  log.add({ ...step('39', 'short'), state: 'completed' });
  assert.deepEqual([...log.entries.keys()], before);
  assert.equal(log.entries.get('39')?.state, 'completed');

  const many = new TurnLog();
  for (let index = 0; index < TURN_STEPS + 5; index++) many.add(step(String(index)));
  assert.equal(many.entries.size, TURN_STEPS);
  assert.equal(many.dropped, 5);
  const copy = TurnLog.from(many.record());
  assert.equal(copy.entries.size, TURN_STEPS);
  assert.equal(copy.dropped, 5);
});

test('the Node editor keeps each turn apart from the project file and validates it on read', (t) => {
  const { root } = install(t);
  const store = new ActivityStore(root);
  const project = 'game-1';
  const note = '0f6c8d0e-6b8a-4c55-9a3e-2c7f5a1b9d10';
  assert.equal(store.save(project, note, new TurnLog()), false);
  assert.throws(() => store.read(project, note), /kept no activity/);
  const log = new TurnLog();
  log.add(step('plan', 'Completed · Design', 'plan'));
  log.add({ ...step('tool:1', 'npm test'), diff: '--- a\n+++ a\n-old\n+new', state: 'completed' });
  assert.equal(store.save(project, note, log), true);
  assert.deepEqual(readdirSync(join(root, 'activity')), [project + '.' + note + '.json']);
  assert.deepEqual(store.read(project, note), { version: 1, ...log.record() });
  assert.throws(() => store.read('../escape', note));

  const file = join(root, 'activity', project + '.' + note + '.json');
  writeFileSync(file, '{"version":1,"entries":[{"id":"x","title":"t","kind":"shell"}],"dropped":0}');
  assert.throws(() => store.read(project, note), /not valid/);
  writeFileSync(file, '{not json');
  assert.throws(() => store.read(project, note), /could not be read/);
  writeFileSync(file, ' '.repeat(TURN_LIMIT * 4 + 1));
  assert.throws(() => store.read(project, note), /larger than a turn keeps/);
  // A file that gives more than the size it reported (as one that grows while it is read) is refused, not read on.
  rmSync(file);
  symlinkSync('/dev/zero', file);
  assert.throws(() => store.read(project, note), /changed while it was read/);
});

test('harness progress becomes steps: messages, tool calls, MCP calls by server, helpers and files, never the reply', () => {
  const events: ChatUpdate[] = [];
  const cwd = '/work/turn-1';
  const report = harnessActivity('Codex', cwd, (event) => events.push(event));
  const long = 'A long thought. '.repeat(400);
  report({ type: 'session', sessionId: 'thread-1' });
  report({
    type: 'settings',
    settings: [
      { id: 'model', name: 'Model', value: 'gpt-6.1-sol' },
      { id: 'effort', name: 'Reasoning effort', value: '' },
    ],
  });
  report({ type: 'text', text: long });
  report({ type: 'tool', tool: 'execute', call: 'run', summary: 'execute: npm test' });
  report({
    type: 'tool',
    tool: 'zirbel.view_game',
    call: 'view',
    summary: 'zirbel.view_game',
    mcp: { server: 'zirbel', tool: 'view_game' },
  });
  report({ type: 'tool', tool: 'Agent', call: 'helper', summary: 'Agent', helper: 'Check the controls' });
  report({ type: 'tool', tool: 'Write', call: 'write', parent: 'helper', summary: 'Write game/index.html' });
  report({ type: 'helper-done', call: 'helper', ok: true });
  report({ type: 'file', file: 'game/index.html' });
  report({ type: 'text', text: '{"action":"edit","message":"Done."}' });
  report({ type: 'file', file: '/elsewhere/secret.txt' });
  report.end();
  const steps = new Map(events.flatMap((event) => (event.type === 'activity' ? [[event.entry.id, event.entry]] : [])));
  assert.equal(steps.get('message:0')?.detail?.length, long.length);
  assert.equal(steps.get('settings')?.title, 'Codex · Model: gpt-6.1-sol');
  assert.equal(steps.get('tool:run')?.detail, 'execute: npm test');
  assert.equal(steps.get('tool:view')?.title, 'view_game (zirbel)');
  assert.equal(steps.get('tool:helper')?.kind, 'helper');
  assert.equal(steps.get('tool:helper')?.state, 'completed');
  assert.equal(steps.get('tool:helper')?.detail, 'Check the controls');
  assert.equal(steps.get('tool:write')?.parent, 'tool:helper');
  assert.equal(steps.get('file:game/index.html')?.title, 'Updated game/index.html');
  assert.equal(
    [...steps.values()].some(({ detail }) => detail?.includes('"action"')),
    false,
  );
  assert.equal(
    [...steps.keys()].some((id) => id.includes('secret')),
    false,
  );
  assert.deepEqual(
    events.filter((event) => event.type === 'progress').map((event) => event.type === 'progress' && event.phase),
    ['running', 'responding'],
  );
});

test('each call runs from its start to its end, done or failed, and the model at work between calls is a phase', () => {
  const events: ChatUpdate[] = [];
  const report = harnessActivity('Codex', '/work/turn-1', (event) => events.push(event));
  const run: RunProgress[] = [
    { type: 'session', sessionId: 'thread-1' },
    { type: 'thinking' },
    { type: 'tool', tool: 'execute', call: 'test', summary: 'execute: npm test' },
    { type: 'tool-done', call: 'test', ok: true },
    { type: 'thinking' },
    // Codex's edit as it starts, and Claude Code's Write once its input names the file: each by its file.
    { type: 'tool', tool: 'edit', call: 'patch:game/index.html', summary: 'edit game/index.html' },
    { type: 'file', file: 'game/index.html' },
    { type: 'tool-done', call: 'patch:game/index.html', ok: true },
    { type: 'tool', tool: 'Write', call: 'toolu_write', summary: 'Write game/main.js' },
    { type: 'tool-done', call: 'toolu_write', ok: false },
    {
      type: 'tool',
      tool: 'zirbel.view_game',
      call: 'view',
      summary: 'zirbel.view_game',
      mcp: { server: 'zirbel', tool: 'view_game' },
    },
    { type: 'tool-done', call: 'view', ok: true },
    // An item its agent's SDK doesn't name, by its type; and one that calls a server's tool, by both.
    { type: 'tool', tool: 'code_mode', call: 'item_7', summary: 'code_mode' },
    { type: 'tool-done', call: 'item_7', ok: true },
    {
      type: 'tool',
      tool: 'notes.read_page',
      call: 'item_8',
      summary: 'notes.read_page',
      mcp: { server: 'notes', tool: 'read_page' },
    },
    { type: 'tool-done', call: 'item_8', ok: false },
    { type: 'tool', tool: 'execute', call: 'lint', summary: 'execute: npm run lint' },
    { type: 'tool-done', call: 'lint', ok: false },
    // The end of a call never shown shows nothing.
    { type: 'tool-done', call: 'unknown', ok: true },
    { type: 'text', text: 'Almost there.' },
    { type: 'thinking' },
    { type: 'tool', tool: 'execute', call: 'serve', summary: 'execute: npm start' },
  ];
  for (const event of run) report(event);
  const open = events.flatMap((event) => (event.type === 'activity' ? [event.entry] : [])).at(-1);
  assert.deepEqual([open?.id, open?.state], ['tool:serve', 'running']);
  report.end();
  const steps = new Map(events.flatMap((event) => (event.type === 'activity' ? [[event.entry.id, event.entry]] : [])));
  const shown = (id: string) => {
    const entry = steps.get('tool:' + id);
    return [entry?.title, entry?.detail, entry?.state];
  };
  assert.deepEqual(shown('test'), ['execute', 'execute: npm test', 'completed']);
  assert.deepEqual(shown('patch:game/index.html'), ['Writing game/index.html', undefined, 'completed']);
  assert.deepEqual(shown('toolu_write'), ['Writing game/main.js', undefined, 'failed']);
  assert.deepEqual(shown('view'), ['view_game (zirbel)', 'zirbel.view_game', 'completed']);
  assert.deepEqual(shown('item_7'), ['code_mode', 'code_mode', 'completed']);
  assert.deepEqual(shown('item_8'), ['read_page (notes)', 'notes.read_page', 'failed']);
  assert.deepEqual(shown('lint'), ['execute', 'execute: npm run lint', 'failed']);
  assert.equal(steps.has('tool:unknown'), false);
  assert.equal(steps.get('file:game/index.html')?.title, 'Updated game/index.html');
  // A call the run left open as it ended ended without saying how.
  assert.deepEqual(shown('serve'), ['execute', 'execute: npm start', undefined]);
  // The phase goes out only when it changes; the model at work is no step, so the turn's kept steps never hold it.
  assert.deepEqual(
    events.flatMap((event) => (event.type === 'progress' ? [event.phase] : [])),
    ['running', 'thinking', 'responding', 'thinking'],
  );
  const log = new TurnLog();
  for (const event of events) if (event.type === 'activity') log.add(event.entry);
  assert.deepEqual(
    log.record().entries.map(({ kind }) => kind),
    ['tool', 'tool', 'file', 'tool', 'tool', 'tool', 'tool', 'tool', 'message', 'tool'],
  );
});

test('the status line shows the open call, else the model at work or its reply, never a call that ended', () => {
  const turn: Parameters<typeof currentStep>[0] = {
    name: 'Codex',
    status: 'Waiting for Codex…',
    pending: true,
    actions: new Map<string, HarnessAction>(),
    log: new TurnLog(),
  };
  // As the thread follows a turn (turn-runner.ts): a phase as its status, a step into its log.
  const statuses: Record<ChatPhase, string> = {
    running: 'Codex is working…',
    thinking: 'Codex is thinking…',
    responding: 'Codex is preparing a response…',
    validating: 'Checking the harness response…',
  };
  const report = harnessActivity('Codex', '/work/turn-1', (event) => {
    if (event.type === 'progress') Object.assign(turn, { phase: event.phase, status: statuses[event.phase] });
    if (event.type === 'activity') turn.log.add(event.entry);
  });
  const moments: [RunProgress | undefined, string][] = [
    [undefined, 'Waiting for Codex…'],
    [{ type: 'session', sessionId: 'thread-1' }, 'Codex is working…'],
    [{ type: 'tool', tool: 'execute', call: 'test', summary: 'execute: npm test' }, 'Codex · execute'],
    // The command ended: however long the model works on, the line says so, not the command.
    [{ type: 'tool-done', call: 'test', ok: true }, 'Codex · Thinking…'],
    [{ type: 'thinking' }, 'Codex · Thinking…'],
    [
      { type: 'tool', tool: 'edit', call: 'patch:game/index.html', summary: 'edit game/index.html' },
      'Codex · Writing game/index.html',
    ],
    [{ type: 'file', file: 'game/index.html' }, 'Codex · Writing game/index.html'],
    [{ type: 'tool-done', call: 'patch:game/index.html', ok: true }, 'Codex · Thinking…'],
    [{ type: 'text', text: 'Now the controls.' }, 'Codex · Writing a reply'],
    [
      {
        type: 'tool',
        tool: 'zirbel.view_game',
        call: 'view',
        summary: 'zirbel.view_game',
        mcp: { server: 'zirbel', tool: 'view_game' },
      },
      'Codex · view_game (zirbel)',
    ],
    [{ type: 'tool-done', call: 'view', ok: false }, 'Codex · Thinking…'],
    // A helper and a call of its own: the newest open call, then the helper while it goes on.
    [{ type: 'tool', tool: 'Agent', call: 'helper', summary: 'Agent', helper: 'Check the controls' }, 'Codex · Agent'],
    [
      { type: 'tool', tool: 'Write', call: 'w', parent: 'helper', summary: 'Write game/a.js' },
      'Codex · Writing game/a.js',
    ],
    [{ type: 'tool-done', call: 'w', ok: true }, 'Codex · Agent'],
    [{ type: 'helper-done', call: 'helper', ok: true }, 'Codex · Thinking…'],
    [{ type: 'tool-done', call: 'helper', ok: true }, 'Codex · Thinking…'],
    // The reply's JSON is no step, and still the reply as it streams.
    [{ type: 'text', text: '{"action":"reply","message":"Done."}' }, 'Codex · Writing a reply'],
    [{ type: 'thinking' }, 'Codex · Thinking…'],
  ];
  for (const [event, step] of moments) {
    if (event) report(event);
    assert.equal(currentStep(turn), step, JSON.stringify(event));
  }
  report.end();
  turn.actions.set('ask', {
    id: 'ask',
    title: 'Sign in',
    kind: 'link',
    url: 'https://example.com',
    scope: 'outside',
    reach: 'Your browser',
  });
  assert.equal(currentStep(turn), 'Waiting for your response…');
  turn.stopping = true;
  assert.equal(currentStep(turn), 'Stopping the turn…');
  Object.assign(turn, { pending: false, stopping: false, status: 'Turn stopped.' });
  turn.actions.clear();
  assert.equal(currentStep(turn), 'Turn stopped.');
});

test('a turn kept before calls had states reads as it did, and a call kept open reads as ended', () => {
  const kept = turnActivity.parse({
    version: 1,
    entries: [
      { id: 'tool:run', kind: 'tool', title: 'Bash', detail: 'npm test' },
      { id: 'tool:helper', kind: 'helper', title: 'Agent', state: 'completed' },
      { id: 'tool:open', kind: 'tool', title: 'execute', state: 'running' },
      { id: 'request:1', kind: 'request', title: 'Allow?', state: 'waiting' },
    ],
    dropped: 0,
  });
  assert.deepEqual(
    TurnLog.from(kept)
      .record()
      .entries.map(endedEntry)
      .map(({ id, state }) => [id, state]),
    [
      ['tool:run', undefined],
      ['tool:helper', 'completed'],
      ['tool:open', undefined],
      ['request:1', 'waiting'],
    ],
  );
});

test('a run whose settings are all left to its agent shows no settings line', () => {
  const events: ChatUpdate[] = [];
  const report = harnessActivity('Codex', '/work/turn-1', (event) => events.push(event));
  report({ type: 'settings', settings: [{ id: 'model', name: 'Model', value: '' }] });
  report.end();
  assert.equal(
    events.some((event) => event.type === 'activity' && event.entry.id === 'settings'),
    false,
  );
});

test('a message the harness is still writing goes out at most every 200 ms, and in full at the end', async () => {
  const events: ChatUpdate[] = [];
  const report = harnessActivity('Codex', '/work', (event) => events.push(event));
  const messages = () =>
    events.flatMap((event) =>
      event.type === 'activity' && event.entry.kind === 'message' ? [event.entry.detail] : [],
    );
  report({ type: 'text', text: 'One' });
  report({ type: 'text', text: 'One two' });
  report({ type: 'text', text: 'One two three' });
  assert.deepEqual(messages(), ['One']);
  await new Promise((resolve) => setTimeout(resolve, 260));
  assert.deepEqual(messages(), ['One', 'One two three']);
  report({ type: 'text', text: 'One two three four' });
  report({ type: 'tool', tool: 'Read', call: 'read', summary: 'Read a file' });
  // A step of another kind sends the message first, so the steps stay in order.
  const kinds = events.flatMap((event) => (event.type === 'activity' ? [event.entry.kind] : []));
  assert.deepEqual(kinds, ['message', 'message', 'message', 'tool']);
  report.end();
});

test('a diff keeps the changed lines and a little context', () => {
  assert.equal(textDiff('a.txt', null, 'new'), '--- a.txt\n+++ a.txt\n@@ line 1 @@\n+new');
  const before = Array.from({ length: 50 }, (_, index) => 'line ' + index).join('\n');
  const after = before.replace('line 25', 'line twenty-five');
  assert.equal(
    textDiff('b', before, after),
    '--- b\n+++ b\n@@ line 24 @@\n line 23\n line 24\n-line 25\n+line twenty-five\n line 26\n line 27',
  );
});

test('a running turn’s steps are written every two seconds while they change, and once more as it ends', (t) => {
  t.mock.timers.enable({ apis: ['setInterval'] });
  const { root } = install(t);
  const store = new ActivityStore(root);
  const note = '0f6c8d0e-6b8a-4c55-9a3e-2c7f5a1b9d10';
  const log = new TurnLog();
  let exists = true;
  const kept = store.keep('game-1', note, log, () => exists);
  log.add(step('tool:1', 'npm test'));
  assert.throws(() => store.read('game-1', note), /kept no activity/);
  t.mock.timers.tick(2000);
  assert.deepEqual(
    store.read('game-1', note).entries.map(({ id }) => id),
    ['tool:1'],
  );
  log.add(step('tool:2', 'npm run build'));
  t.mock.timers.tick(2000);
  assert.equal(store.read('game-1', note).entries.length, 2);
  log.add(step('tool:3'));
  kept.close();
  assert.equal(store.read('game-1', note).entries.length, 3);
  // A project removed while its turn ran keeps nothing more.
  exists = false;
  const gone = store.keep('game-1', note, log, () => exists);
  log.add(step('tool:4'));
  gone.close();
  assert.equal(store.read('game-1', note).entries.length, 3);
});
