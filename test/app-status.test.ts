// How Zirbel tells a host that runs it how it is (app.status on that host's kernel, for the dot on its tile): busy
// while agent turns run, needs while a question or an approval waits for the person. The turns count both as they
// change (chat-runs.ts); the host's socket alone hears them, clamped, only when they changed and again once it is back
// (spaces.ts), as the host's schema takes them (appStatus, and the fake kernel); and the editor with a fake harness says
// them to a host's fake kernel as a turn runs and asks, and to none on its own.
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { existsSync, readFileSync } from 'node:fs';
import { createServer as listen, request, type IncomingMessage } from 'node:http';
import { createServer, type Socket } from 'node:net';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { buffer } from 'node:stream/consumers';
import { test, type TestContext } from 'node:test';
import type { AgentAsk } from 'skalet/core/runtime';
import { appStatus } from '../packages/sdk/contracts.ts';
import { chatStreamType, type ChatEvent } from '../packages/sdk/chat-stream.ts';
import { ChatRuns, type RunsStatus } from '../packages/server/chat-runs.ts';
import { Spaces } from '../packages/server/spaces.ts';
import { SpacesSocket } from '../packages/server/spaces-socket.ts';
import { hostedEnvironment, hostsKernel } from './fake-front.ts';
import { launch, tempDir } from './helpers.ts';
import { kernelOf, spacesFixtures, until } from './spaces-fixtures.ts';

const allow = [
  { optionId: 'allow', name: 'Allow once', kind: 'allow_once' as const },
  { optionId: 'reject', name: 'Reject', kind: 'reject_once' as const },
];
const question = (title: string): AgentAsk => ({
  call: title,
  tool: 'Bash',
  title,
  input: { command: title },
  options: allow,
});

test('the turns say how many run and how many requests wait for the person, at each change', async () => {
  const seen: RunsStatus[] = [];
  const chat = new ChatRuns((status) => seen.push(status));
  const withdraw = new AbortController();
  const asked = Promise.withResolvers<{ lint: Promise<unknown> }>();
  const first = chat.start('one.main', { name: 'Codex', text: 'Ask twice' }, ({ ask, signal }) => {
    assert.ok(ask && signal);
    const lint = ask(question('npm run lint'), withdraw.signal);
    const tests = ask(question('npm test'), signal);
    asked.resolve({ lint });
    return Promise.all([lint, tests]);
  });
  const { lint: withdrawn } = await asked.promise;
  chat.start('two.main', { name: 'Codex', text: 'Wait' }, ({ signal }) => {
    assert.ok(signal);
    return new Promise((done) => signal.addEventListener('abort', done, { once: true }));
  });
  assert.deepEqual(seen, [
    { busy: 1, needs: 0 },
    { busy: 1, needs: 1 },
    { busy: 1, needs: 2 },
    { busy: 2, needs: 2 },
  ]);
  // A request the harness takes back, one the person answers, a turn that ends, and the editor stopping the last.
  withdraw.abort();
  assert.equal(await withdrawn, null);
  const open = [...first.actions.values()].find(({ action }) => action.title === 'npm test');
  assert.ok(open);
  chat.answer(first.id, open.action.id, { choice: 'option', option: 'allow' });
  await first.finished;
  await chat.close();
  assert.deepEqual(seen.slice(4), [
    { busy: 2, needs: 1 },
    { busy: 2, needs: 0 },
    { busy: 1, needs: 0 },
    { busy: 0, needs: 0 },
  ]);
  assert.deepEqual(chat.status, { busy: 0, needs: 0 });
});

test("the fake kernel and appStatus take app.status as the host's own schema does", async (t) => {
  const kernel = await hostsKernel(t);
  const socket = await SpacesSocket.open(kernel.socket, kernel.token);
  t.after(() => socket.close());
  // The host's own cases, and the counts at their ends.
  for (const [params, taken] of [
    [{}, true],
    [{ busy: 2, needs: 1 }, true],
    [{ busy: 1000 }, true],
    [{ busy: 0, needs: 1000 }, true],
    [{ busy: 1001 }, false],
    [{ needs: -1 }, false],
    [{ busy: 1.5 }, false],
    [{ busy: '2' }, false],
    [{ busy: 1, waiting: 2 }, false],
  ] as const) {
    assert.equal(appStatus.safeParse(params).success, taken, JSON.stringify(params));
    const answer = await socket.call('app.status', params).then(
      () => true,
      () => false,
    );
    assert.equal(answer, taken, JSON.stringify(params));
  }
});

/** A host's kernel on loopback, as Zirbel's socket meets it: the hello with the token, then app.status, each taken and
 *  kept by its connection, or refused while refuse is set, and any other call refused as no method; drop ends every
 *  connection, as a host that restarts. heard waits for count statuses taken. */
async function loopbackKernel(t: TestContext) {
  const token = 'the-apps-token-on-the-kernel-0123';
  const connections = new Set<Socket>();
  const kernel = { calls: [] as { connection: number; params: unknown }[], refused: 0, refuse: false };
  const waiting = new Set<() => void>();
  let opened = 0;
  const server = createServer((socket) => {
    const connection = ++opened;
    connections.add(socket);
    socket.on('close', () => connections.delete(socket));
    createInterface({ input: socket }).on('line', (line) => {
      const { id, method, params } = JSON.parse(line) as { id: number; method: string; params: { token?: string } };
      const answer = (reply: object) => socket.write(JSON.stringify({ jsonrpc: '2.0', id, ...reply }) + '\n');
      if (method === 'app.hello') answer(params.token === token ? { result: { protocol: 1 } } : { error: {} });
      else if (method !== 'app.status') answer({ error: { code: -32601, message: 'No method ' + method + '.' } });
      else if (kernel.refuse) {
        kernel.refused++;
        answer({ error: { code: -32602, message: 'Not now.' } });
      } else {
        kernel.calls.push({ connection, params });
        answer({ result: {} });
        for (const wake of waiting) wake();
      }
    });
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const address = server.address();
  const port = address && typeof address === 'object' ? address.port : 0;
  const heard = (count: number) =>
    new Promise<void>((resolve) => {
      const check = () => {
        if (kernel.calls.length < count) return;
        waiting.delete(check);
        resolve();
      };
      waiting.add(check);
      check();
    });
  const drop = () => {
    for (const socket of connections) socket.destroy();
  };
  return { kernel, heard, drop, host: { address: 'tcp:127.0.0.1:' + port, token } };
}

test("a host's kernel hears how Zirbel is: clamped, when it changed, and again once its socket is back", async (t) => {
  const { kernel, heard, drop, host } = await loopbackKernel(t);
  const spaces = new Spaces({ manifest: 'skalet.json', host });
  t.after(() => spaces.stop());
  const logged = t.mock.method(console, 'error', () => {});
  // A call after the others has its answer after theirs: by then the kernel heard them and Zirbel heard its answers.
  const settled = () => spaces.call('test.after', {}).catch(() => undefined);
  // Said before the socket is there, it goes once it is; the same again says nothing.
  spaces.report({ busy: 1, needs: 0 });
  await spaces.start();
  spaces.report({ busy: 1, needs: 0 });
  spaces.report({ busy: 5000, needs: -2 });
  spaces.report({ busy: 2, needs: 1.5 });
  await settled();
  // The host forgets it with the connection, so the next one hears it again.
  drop();
  await heard(4);
  assert.deepEqual(kernel.calls, [
    { connection: 1, params: { busy: 1, needs: 0 } },
    { connection: 1, params: { busy: 1000, needs: 0 } },
    { connection: 1, params: { busy: 2, needs: 1 } },
    { connection: 2, params: { busy: 2, needs: 1 } },
  ]);
  // A refusal is said once, quietly, and the next change goes as before.
  kernel.refuse = true;
  spaces.report({ busy: 3, needs: 0 });
  spaces.report({ busy: 4, needs: 0 });
  await settled();
  kernel.refuse = false;
  spaces.report({ busy: 0, needs: 0 });
  await settled();
  assert.equal(kernel.refused, 2);
  assert.deepEqual(kernel.calls.at(-1), { connection: 2, params: { busy: 0, needs: 0 } });
  assert.equal(logged.mock.callCount(), 1);
  assert.match(String(logged.mock.calls[0]?.arguments[0]), /can't tell its host how it is: Not now/);
});

/** A harness for the editor with a fake harness (fixture-editor.ts): each run waits for go, then asks to run the tests
 *  and replies once the person answered. */
async function askingHarness(t: TestContext) {
  const go = Promise.withResolvers<void>();
  const server = listen(
    (request, response) =>
      void (async () => {
        response.setHeader('content-type', 'application/json');
        if (request.url === '/access') {
          response.end(JSON.stringify({ processors: [{ id: 'codex', name: 'Test harness' }] }));
          return;
        }
        await buffer(request);
        await go.promise;
        const text = JSON.stringify({ action: 'reply', message: 'The tests pass.' });
        response.end(JSON.stringify({ task: 'turn', stopReason: 'end_turn', text, asks: [question('npm test')] }));
      })(),
  );
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => {
    go.resolve();
    server.closeAllConnections();
    server.close();
  });
  const address = server.address();
  return { url: 'http://127.0.0.1:' + (address && typeof address === 'object' ? address.port : 0), go: go.resolve };
}

/** The statuses a fake kernel took (FAKE_SPACES_STATUS), in order. */
const taken = (file: string) =>
  existsSync(file)
    ? readFileSync(file, 'utf8')
        .split('\n')
        .filter(Boolean)
        .map((line) => JSON.parse(line) as unknown)
    : [];

/** A POST to the editor from its own page. */
const post = (editor: string, path: string, json: unknown) =>
  fetch(editor + path, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: editor },
    body: JSON.stringify(json),
  });

/** Runs a workspace turn on the editor whose harness asks once, with a step while it runs and one while it asks. */
async function askingTurn(
  editor: string,
  harness: { go(): void },
  step: { running(): Promise<void>; asking(): Promise<void> },
) {
  const sent = request(editor + '/api/chat', {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: chatStreamType, origin: editor },
  });
  sent.end(JSON.stringify({ text: 'Run the tests.', provider: 'codex' }));
  const [started] = (await once(sent, 'response')) as [IncomingMessage];
  assert.equal(started.statusCode, 200);
  const events = createInterface({ input: started })[Symbol.asyncIterator]();
  const next = async <T extends ChatEvent<unknown>['type']>(type: T) => {
    for (let event = await events.next(); !event.done; event = await events.next()) {
      const parsed = JSON.parse(event.value) as ChatEvent<unknown>;
      if (parsed.type === type) return parsed as Extract<ChatEvent<unknown>, { type: T }>;
    }
    throw new Error('The turn ended before its ' + type + '.');
  };
  const { id } = await next('run');
  await step.running();
  harness.go();
  const { action } = await next('action');
  await step.asking();
  const answered = await post(editor, '/api/chat/' + id + '/actions/' + action.id, {
    choice: 'option',
    option: 'allow',
  });
  assert.equal(answered.status, 200);
  const { result } = await next('result');
  assert.equal((result as { conversation: { text: string }[] }).conversation.at(-1)?.text, 'The tests pass.');
}

const fixtureEditor = [process.execPath, '--import', './test/setup.ts', 'test/fixture-editor.ts'];
const editorLine = (line: Record<string, unknown>) => (typeof line.editor === 'string' ? line.editor : undefined);

test(
  "the editor in a host's environment says busy while a turn runs and needs while it asks",
  { timeout: 60_000 },
  async (t) => {
    const place = tempDir(t, 'zirbel-status-');
    const statuses = join(place, 'statuses');
    const { env } = await hostedEnvironment(t, { FAKE_SPACES_STATUS: statuses });
    const harness = await askingHarness(t);
    const { ready } = launch(t, fixtureEditor, [], editorLine, { ...env, FIXTURE_HARNESS_URL: harness.url });
    const editor = await ready;
    const seen = (count: number) =>
      until('the kernel to take ' + count + ' statuses', () =>
        taken(statuses).length >= count ? taken(statuses) : undefined,
      );
    await askingTurn(editor, harness, {
      running: async () => assert.deepEqual(await seen(1), [{ busy: 1, needs: 0 }]),
      asking: async () =>
        assert.deepEqual(await seen(2), [
          { busy: 1, needs: 0 },
          { busy: 1, needs: 1 },
        ]),
    });
    assert.deepEqual(await seen(4), [
      { busy: 1, needs: 0 },
      { busy: 1, needs: 1 },
      { busy: 1, needs: 0 },
      { busy: 0, needs: 0 },
    ]);
  },
);

test(
  'the editor on its own says none of it: not to its own kernel, nor to a host kernel it was not started by',
  { timeout: 60_000 },
  async (t) => {
    const place = tempDir(t, 'zirbel-status-alone-');
    const own = join(place, 'own');
    const given = join(place, 'given');
    // A host's kernel in the environment, but no host that says it started Zirbel: not read.
    const kernel = await hostsKernel(t, { FAKE_SPACES_STATUS: given });
    const data = spacesFixtures(t);
    const harness = await askingHarness(t);
    const { child, ready } = launch(
      t,
      fixtureEditor,
      ['--port', '0', '--data', data.data, ...data.imports],
      editorLine,
      {
        SKALET_SPACES: kernel.socket,
        SKALET_SPACES_TOKEN: kernel.token,
        ZIRBEL_ACCOUNT_DIR: join(place, 'account'),
        FAKE_SPACES_STATUS: own,
        FIXTURE_HARNESS_URL: harness.url,
      },
    );
    const editor = await ready;
    assert.ok(kernelOf(child.pid ?? 0), 'its own kernel');
    // A net game's room opens a space on the kernel's socket, after anything Zirbel said on it before: once the room
    // is open, the kernel has taken all of it.
    const none = async () => {
      const room = await post(editor, '/api/rooms', { releaseId: data.net.id, lan: false });
      assert.equal(room.status, 201);
      assert.match(String(((await room.json()) as { link?: unknown }).link), /#skalet\.space=/);
      assert.deepEqual([...taken(own), ...taken(given)], []);
    };
    await askingTurn(editor, harness, { running: none, asking: none });
    await none();
  },
);
