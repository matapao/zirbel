// A box (--box) on both hosts: `node dist/server.mjs --box` and the Go host's --box. Each runs one scripted session,
// from the box itself (loopback) and from this computer's own network address, and their normalized answers must
// match: the door, the pairing page and its codes and claim, the paired devices, the switches, external MCP access,
// the lobby a device that isn't paired is sent to, and its address for other devices; and in a second session, the
// editors of one game: its edit code, the edit page, what an editor may and may not do, and its session's end. What the
// hosts differ in by design is compared by its form only: harnesses run in the Node editor alone, and only it draws a
// QR code for a pairing link.
// The sessions are box-session.ts and box-editors-session.ts, over box-contract-fixture.ts.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { client, normalizer, startBox, type Step } from './box-contract-fixture.ts';
import { editorsSession } from './box-editors-session.ts';
import { session } from './box-session.ts';
import { hostsUnderTest } from './helpers.ts';

const hosts = hostsUnderTest();

const SESSIONS = [
  ['session', session],
  ['editors session', editorsSession],
] as const;

// Each host's run is a step of one test, and the comparison its last: steps keep their order, whatever order
// --test-randomize gives the file's tests.
for (const [name, run] of SESSIONS) {
  test('every box runs the scripted ' + name + ', and both answer it identically', async (t) => {
    const kept = new Map<string, Step[]>();
    for (const host of hosts) {
      await t.test(host.name + ' box runs the scripted ' + name, async (t) => {
        const steps = await run(t, await startBox(t, host.command));
        for (const [index, step] of steps.entries())
          assert.ok(step.status < 500, 'step ' + index + ': ' + step.status + ' ' + JSON.stringify(step.body));
        kept.set(host.name, steps);
      });
    }
    if (hosts.length < 2) return;
    await t.test('both boxes answer the ' + name + ' identically', (t) => {
      const node = kept.get('node')!.map(normalizer());
      const go = kept.get('go')!.map(normalizer());
      t.diagnostic(node.length + ' steps: ' + node.map(({ status }) => status).join(' '));
      assert.equal(go.length, node.length);
      for (const [index, step] of node.entries()) assert.deepEqual(go[index], step, 'step ' + index);
    });
  });
}

test('the Go box runs no harnesses and says why', { skip: !hosts.some((host) => host.name === 'go') }, async (t) => {
  const { editor } = await startBox(t, hosts.find((host) => host.name === 'go')!.command);
  const box = client(editor);
  const health = (await box('GET', '/api/health')).body as { box: { canRunHarnesses: boolean; harnesses: boolean } };
  assert.equal(health.box.canRunHarnesses, false);
  assert.equal(health.box.harnesses, false);
  const refused = await box('PUT', '/api/box/settings', { json: { harnesses: true } });
  assert.equal(refused.status, 409);
  assert.match((refused.body as { error: string }).error, /Use your own agent over MCP instead\./);
  assert.deepEqual((await box('GET', '/api/processors')).body, { processors: [] });
});
