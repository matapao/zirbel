// A screen's game's layouts, theme and pictures for its phones on the pads socket of both hosts, and a phone's input
// state for them: what each hears and when, the limits (refused, not closed), the screen's clear, and how phones join
// by a screen's link's token. The routing's clock-bound parts (a code's 10 minutes, the hourly cap) are
// pad-controls.test.ts and host/pads_controls_test.go.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { openPad } from '../packages/web/pads-client.ts';
import { hostsUnderTest } from './helpers.ts';
import { inbox, ofType, raw, screen, startHost, state } from './pads-contract-fixture.ts';

const jump = {
  right: [{ type: 'button', id: 'a', label: 'Hopp', size: 'l' }],
  center: [{ type: 'tilt', id: 'steer', label: 'Tilt', size: 's', color: '#2f7fd6' }],
};
const fly = { right: [{ type: 'slider', id: 'fly', axis: 'y', knob: 'plane', start: 'Opp' }], title: 'Fly!' };
const plane = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22%3E%3C/svg%3E';

for (const host of hostsUnderTest()) {
  test(
    host.name + ' host passes a screen’s layouts, theme and pictures to its phones, and their input back',
    async (t) => {
      const { lan } = await startHost(t, host.command);
      const tv = raw(t, lan, 'role=screen');
      const about = await tv.messages.next(ofType('screen'));
      // A phone joins by the screen's link's token, whatever the code.
      const first = raw(t, lan, 'role=pad&token=' + String(about.token) + '&code=NOPE');
      assert.equal((await first.messages.next(ofType('pad'))).token, about.token);
      await tv.messages.next((message) => message.type === 'pads' && (message.pads as unknown[]).length === 1);

      tv.send({
        type: 'theme',
        theme: { accent: '#ff7a1a', ink: 'rgb(24 48 89 / 50%)' },
        texts: { named: 'Spelar {place}' },
      });
      tv.send({ type: 'asset', key: 'plane', url: plane });
      tv.send({ type: 'layout', layout: jump });
      assert.deepEqual(await first.messages.next(ofType('theme')), {
        type: 'theme',
        theme: { accent: '#ff7a1a', ink: 'rgb(24 48 89 / 50%)' },
        texts: { named: 'Spelar {place}' },
      });
      assert.deepEqual(await first.messages.next(ofType('asset')), { type: 'asset', key: 'plane', url: plane });
      assert.deepEqual(await first.messages.next(ofType('layout')), { type: 'layout', layout: jump });
      tv.send({ type: 'layout', layout: fly, place: 1 });

      // One that comes to P2 hears its place, then the theme, the pictures and P2's layout.
      const second = raw(t, lan, 'role=pad&code=' + String(about.code) + '&place=1');
      assert.deepEqual(
        [await second.messages.next(), await second.messages.next(), await second.messages.next()].map((m) => m.type),
        ['pad', 'theme', 'asset'],
      );
      assert.deepEqual(await second.messages.next(), { type: 'layout', layout: fly });

      // Its input state reaches the screen with its place, and its place lets go of it when it moves.
      second.send({ type: 'input', s: { fly: 0.25, a: 1 } });
      assert.deepEqual(await tv.messages.next(ofType('input')), { type: 'input', place: 1, s: { fly: 0.25, a: 1 } });
      second.send({ type: 'place', place: 4 });
      assert.deepEqual(await tv.messages.next(ofType('input')), { type: 'input', place: 1, s: {} });
      assert.deepEqual(await second.messages.next(ofType('layout')), { type: 'layout', layout: jump });
      // A pad frame holds no input state: it goes as a frame, and the phone holds nothing as it goes.
      first.send({ type: 'input', s: { a: 1 } });
      await tv.messages.next(ofType('input'));
      first.send(state([0]));
      await tv.frames.next();
      first.ws.close(1000);
      await tv.messages.next((message) => message.type === 'pads' && (message.pads as unknown[]).length === 1);
      assert.deepEqual(tv.messages.items.filter(ofType('input')), []);

      // Past a limit or out of shape, the screen hears so and stays open; its phones hear nothing.
      tv.send({ type: 'theme', theme: { background: 'linear-gradient(red, blue)' } });
      assert.deepEqual(await tv.messages.next(ofType('refused')), { type: 'refused', what: 'theme' });
      tv.send({ type: 'layout', layout: { title: 'é'.repeat(4100) } });
      assert.deepEqual(await tv.messages.next(ofType('refused')), { type: 'refused', what: 'layout' });
      tv.send({ type: 'asset', key: 'far', url: 'https://example.com/plane.png' });
      assert.deepEqual(await tv.messages.next(ofType('refused')), { type: 'refused', what: 'asset' });
      // The clear: every phone draws the standard pad again.
      tv.send({ type: 'clear' });
      assert.deepEqual(await second.messages.next(ofType('clear')), { type: 'clear' });
      // A phone sends input states of 64 finite numbers at most, under keys of 40 characters.
      const many = Object.fromEntries(Array.from({ length: 65 }, (_, i) => ['k' + i, i]));
      second.send({ type: 'input', s: many });
      assert.equal(await second.closed, 1008);
      // A wrong token is a wrong code.
      assert.equal(await raw(t, lan, 'role=pad&token=' + 'x'.repeat(32)).closed, 4404);
    },
  );

  test(host.name + ' host gives a page’s pad the game’s layout and rejoins it by token', async (t) => {
    const { lan } = await startHost(t, host.command);
    const tv = screen(t, lan);
    const about = await tv.screens.next();
    assert.match(about.token, /^[\w-]{32}$/);
    tv.held.controls({ type: 'layout', layout: jump });
    // The same layout again is not sent again.
    tv.held.controls({ type: 'layout', layout: jump });
    const heard = inbox<string>(),
      places = inbox<number>();
    const pad = openPad('', {
      origin: lan,
      token: about.token,
      onPad: ({ slot }) => places.push(slot),
      onControls: (message) => heard.push(message.type),
    });
    t.after(() => pad.close());
    assert.equal(await places.next(), 0);
    assert.equal(await heard.next(), 'clear', 'a connection begins with none');
    assert.equal(await heard.next(), 'layout');
    pad.input({ a: 1 });
    assert.deepEqual(await tv.inputs.next(), { place: 0, state: { a: 1 } });
    tv.held.clear();
    assert.equal(await heard.next(), 'clear');
  });
}
