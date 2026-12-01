// A turn as the editor owns it: closing the page leaves it running, a page that opens the thread follows it from
// where it is (its steps, a request waiting) to its end; an editor that ended mid-turn leaves it interrupted, and
// Continue resumes its session; a request says why it asks; and the status line says what the run does at each moment.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answer, controls, openEditor, wordGame } from './browser-editor.mjs';

const allow = [
  { optionId: 'allow', name: 'Allow once', kind: 'allow_once' },
  { optionId: 'reject', name: 'Reject', kind: 'reject_once' },
];

test(
  'closing the page leaves a turn running; the page that comes back follows it to its end',
  { timeout: 60_000 },
  async (t) => {
    const released = Promise.withResolvers();
    const started = Promise.withResolvers();
    t.after(() => released.resolve());
    const { page, errors } = await openEditor(t, async (context, res) => {
      if (context.message === 'Build a long game.') {
        started.resolve();
        await released.promise;
        answer(res, {
          action: 'create',
          title: 'Long game',
          message: 'Built the long game.',
          game: { html: wordGame('Long') },
        });
        return;
      }
      answer(
        res,
        { action: 'reply', message: 'Checked the build.' },
        {
          activity: [{ id: 'tool:check', kind: 'tool', title: 'Bash', detail: 'Check the build', state: 'completed' }],
          asks: [
            {
              call: 'check',
              tool: 'Bash',
              title: 'npm test',
              input: { command: 'npm test', description: 'Run the tests' },
              options: allow,
            },
          ],
        },
      );
    });
    await controls(page).send('Build a long game.');
    await started.promise;
    await page.locator('#chat-run').filter({ hasText: 'Test harness is working…' }).waitFor();
    // The page goes away, as a closed window does: it unloads, and its stream ends with it.
    const address = page.url();
    await page.goto('about:blank');

    // The chat before a project: its own thread, which the page keeps, finds the running turn.
    await page.goto(address);
    const ui = controls(page);
    await ui.feed.getByText('Build a long game.', { exact: true }).waitFor();
    await ui.status.filter({ hasText: 'Test harness' }).waitFor();
    await ui.stop.waitFor();
    released.resolve();
    await page.getByText('Built the long game.').waitFor();
    await ui.game.getByText('Long').waitFor();
    assert.equal(await ui.title(), 'Long game');

    // A turn waiting on the person: the page that comes back shows its steps and the request, and the answer ends it.
    await ui.send('Check the build.');
    await page.locator('.ask-card').waitFor();
    await page.goto('about:blank');
    await page.goto(address);
    await ui.feed.getByText('Check the build.', { exact: true }).waitFor();
    const steps = page.getByRole('list', { name: 'Harness steps' }).last();
    await steps.getByText('Bash', { exact: true }).waitFor();
    const waiting = page.locator('.ask-card');
    await waiting.waitFor();
    assert.equal(await waiting.locator('.ask-title').textContent(), 'Run the tests');
    await waiting.getByRole('button', { name: 'Allow once' }).click();
    await page.getByText('Checked the build.').waitFor();
    await ui.status.waitFor({ state: 'hidden' });
    assert.deepEqual(errors, []);
  },
);

test(
  'a turn its editor ended mid-way is interrupted, and Continue resumes the same session',
  { timeout: 60_000 },
  async (t) => {
    const runs = [];
    const started = Promise.withResolvers();
    const { page, errors, restart } = await openEditor(t, async (context, res, run) => {
      runs.push({ message: context.message, resume: run.resume, sessionId: run.sessionId, cwd: run.cwd });
      if (context.message === 'Make the first game.') {
        answer(res, {
          action: 'create',
          title: 'Resumed game',
          message: 'Made it.',
          game: { html: wordGame('First') },
        });
        return;
      }
      if (context.message === 'Add a long level.') {
        started.resolve();
        return; // never answered: the editor ends while it runs
      }
      answer(res, { action: 'reply', message: 'Went on from where I was.' });
    });
    const ui = controls(page);
    await ui.send('Make the first game.');
    await page.getByText('Made it.').waitFor();
    await ui.send('Add a long level.');
    await started.promise;
    // The editor ends as in a crash: the next start finds the turn it was running.
    await restart('SIGKILL');
    await page.reload();
    const row = page.locator('.interrupted');
    await row.getByText('Interrupted', { exact: true }).waitFor();
    await ui.feed.getByText('Add a long level.', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Continue', exact: true }).click();
    await page.getByText('Went on from where I was.').waitFor();
    await ui.feed
      .getByText('The previous turn was interrupted. Continue where you left off.', { exact: true })
      .waitFor();
    assert.equal(await row.count(), 0);
    const [first, long, resumed] = runs;
    assert.equal(first.resume, false);
    assert.deepEqual([long.resume, long.sessionId, long.cwd], [true, first.sessionId, first.cwd]);
    assert.deepEqual(
      [resumed.message, resumed.resume, resumed.sessionId, resumed.cwd],
      ['The previous turn was interrupted. Continue where you left off.', true, first.sessionId, first.cwd],
    );
    assert.deepEqual(errors, []);
  },
);

test('a request shows why the harness asks, as plain text under its headline', { timeout: 30_000 }, async (t) => {
  const reason = 'The sandbox keeps this command from writing <b>outside</b> the folder.\nIt asks once.';
  const { page, errors } = await openEditor(t, (context, res) =>
    answer(
      res,
      { action: 'reply', message: 'Asked.' },
      {
        asks: [
          {
            call: 'write',
            tool: 'Bash',
            title: 'cp a /etc/b',
            reason,
            input: { command: 'cp a /etc/b' },
            options: allow,
          },
        ],
      },
    ),
  );
  await controls(page).send('Copy the file.');
  const card = page.locator('.ask-card');
  await card.waitFor();
  const line = card.locator('.ask-reason');
  await line.getByText('Why it’s asking', { exact: true }).waitFor();
  assert.equal(await line.locator('.ask-reason-text').textContent(), reason);
  assert.equal(await line.locator('b').count(), 0, 'never read as HTML');
  // It comes right under the headline.
  assert.equal(
    await card.evaluate((node) => node.querySelector('.ask-title')?.nextElementSibling?.className),
    'ask-reason',
  );
  await card.getByRole('button', { name: 'Reject' }).click();
  await page.getByText('Asked.').waitFor();
  assert.deepEqual(errors, []);
});

test(
  'the status line follows the run: its open call, Thinking… once a call ends, a file as it is written, the reply',
  { timeout: 60_000 },
  async (t) => {
    // The run in parts, each with the line it leaves: the run waits before each next part until the test lets it go.
    const parts = [
      { progress: [{ type: 'tool', tool: 'execute', call: 'test', summary: 'execute: npm test' }], line: 'execute' },
      // The command ended and the model works on, as Codex does while it writes a patch: the line says so.
      { progress: [{ type: 'tool-done', call: 'test', ok: true }], line: 'Thinking…' },
      {
        progress: [{ type: 'tool', tool: 'Write', call: 'write', summary: 'Write game/index.html' }],
        line: 'Writing game/index.html',
      },
      {
        progress: [
          { type: 'file', file: 'game/index.html' },
          { type: 'tool-done', call: 'write', ok: true },
          { type: 'text', text: 'Checking the build now.' },
        ],
        line: 'Writing a reply',
      },
      {
        progress: [
          { type: 'thinking' },
          {
            type: 'tool',
            tool: 'zirbel.view_game',
            call: 'view',
            summary: 'zirbel.view_game',
            mcp: { server: 'zirbel', tool: 'view_game' },
          },
        ],
        line: 'view_game (zirbel)',
      },
      {
        progress: [
          { type: 'tool-done', call: 'view', ok: true },
          { type: 'tool', tool: 'execute', call: 'lint', summary: 'execute: npm run lint' },
          { type: 'tool-done', call: 'lint', ok: false },
        ],
        line: 'Thinking…',
      },
    ];
    const gates = parts.map(() => Promise.withResolvers());
    t.after(() => gates.forEach((gate) => gate.resolve()));
    const { page, errors } = await openEditor(t, async (context, res, run) => {
      const part = run.part ?? 0;
      if (part > 0) await gates[part - 1].promise;
      if (part < parts.length) {
        res.end(
          JSON.stringify({ task: 'fixture-turn', stopReason: 'end_turn', progress: parts[part].progress, more: true }),
        );
        return;
      }
      answer(res, { action: 'reply', message: 'The build passes.' });
    });
    const ui = controls(page);
    const step = page.locator('#chat-step');
    const clock = page.locator('#chat-elapsed');
    const seconds = async () => {
      const [minutes, rest] = (await clock.textContent()).split(':').map(Number);
      return minutes * 60 + rest;
    };
    await ui.send('Check the build.');
    let shown = 0;
    for (const [index, part] of parts.entries()) {
      const line = 'Test harness · ' + part.line;
      await ui.status.filter({ hasText: line }).waitFor();
      assert.equal(await step.textContent(), line);
      // The clock is the turn's, whatever step it is on.
      const now = await seconds();
      assert.ok(now >= shown, `the turn's clock went back at ${line}`);
      shown = now;
      if (index === 1) {
        // A long stretch after the command: still the model at work, never the command it ran.
        await page.waitForTimeout(1500);
        assert.equal(await step.textContent(), line);
        assert.ok((await seconds()) > shown);
      }
      gates[index].resolve();
    }
    await page.getByText('The build passes.').waitFor();
    await ui.status.waitFor({ state: 'hidden' });
    // The steps show each call as it ended, done or failed, as they show helpers.
    const steps = page.getByRole('list', { name: 'Harness steps' }).last();
    const calls = steps.locator('.step[data-kind="tool"]');
    assert.deepEqual(await calls.locator('.step-title').allTextContents(), [
      'execute',
      'Writing game/index.html',
      'view_game (zirbel)',
      'execute',
    ]);
    assert.deepEqual(await calls.locator('.step-state').allTextContents(), ['Done', 'Done', 'Done', 'Failed']);
    await steps.getByText('Updated game/index.html', { exact: true }).waitFor();
    assert.equal(await steps.getByText(/Thinking/).count(), 0);
    assert.deepEqual(errors, []);
  },
);
