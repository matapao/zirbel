// A check of what a game gets from Zirbel: the gamepads at their places (navigator.getGamepads(), index = place),
// zirbel.controls (a layout of its own with a slider, the slider's value and the taps of a button at P1, and a tilt, which
// the static player leaves out of what the host's controls get), and its own files by relative paths (a module, a
// stylesheet, JSON by fetch, a picture made as it runs).
import { describe } from './lib/draw.js';

const $ = (id) => document.getElementById(id);
const status = { files: 'waiting', places: 0, held: '', boosts: 0 };
document.body.dataset.ready = 'yes';

let labels = [];
try {
  const response = await fetch('data/labels.json');
  labels = (await response.json()).buttons;
  const star = new Image();
  star.alt = '';
  star.width = 32;
  await new Promise((resolve, reject) => {
    star.onload = resolve;
    star.onerror = reject;
    star.src = 'pictures/star.svg';
  });
  $('files').replaceChildren(star, ' Files read: data/labels.json and pictures/star.svg.');
  status.files = 'read';
} catch (error) {
  $('files').textContent = 'A file could not be read: ' + String(error);
  status.files = 'failed';
}

const controls = window.zirbel?.controls;
const LAYOUT = {
  title: 'Controller check',
  left: [{ type: 'slider', id: 'speed', axis: 'y', label: 'Speed' }],
  center: [{ type: 'tilt', id: 'steer', label: 'Tilt' }],
  right: [
    { type: 'button', id: 'boost', label: 'Boost', size: 'l', color: 'accent' },
    { type: 'button', id: 'b', label: 'B' },
  ],
};
controls?.layout(LAYOUT);
// A controller that comes, goes or changes places: the places now, and the layout again for whoever is new.
controls?.on('places', () => controls.layout(LAYOUT));

function frame() {
  controls?.update();
  const pads = [...navigator.getGamepads()];
  const list = $('pads');
  list.replaceChildren(
    ...Array.from({ length: 8 }, (_, place) => {
      const pad = pads[place];
      const item = document.createElement('li');
      item.textContent =
        'P' + (place + 1) + ': ' + (pad ? pad.id.split(' (')[0] + ' · ' + describe(pad, labels) : 'free');
      if (pad?.buttons.some((button) => button.pressed)) item.className = 'on';
      return item;
    }),
  );
  status.held = pads[0] ? describe(pads[0], labels) : '';
  status.places = controls ? controls.places.length : pads.filter(Boolean).length;
  if (controls) {
    const value = controls.value('speed', 0);
    $('slider').textContent = value === null ? 'none' : value.toFixed(2);
    if (controls.pressed('boost', 0)) {
      status.boosts += 1;
      controls.rumble(0, { ms: 80, strong: 0.6 });
    }
    $('boosts').textContent = String(status.boosts);
  }
  document.body.dataset.status = JSON.stringify(status);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
