// A game with its own netcode: every screen moves its own dot with P1's controller or the arrow keys and streams it to
// the others over the host's net module, joined through the player page (via: 'parent'). Without a host it plays alone.
// Up to 4 on one screen, a pane each (zirbel.json's screen): its status says whose gamepad 0 is and where it points.
const COLORS = ['#ef5b4f', '#3f8fe5', '#f2c33a', '#46c06a', '#a46be3', '#f28b3c', '#36c6c0', '#e16fb3'];
const canvas = document.getElementById('field');
const context = canvas.getContext('2d');
const dots = new Map();
const me = { x: 100 + Math.random() * 760, y: 100 + Math.random() * 340 };
const keys = new Set();
const status = { online: false, id: 0, peers: 0, pad: '', x: 0 };
// Its phones show a stick: on a split screen, each pane's phone alone.
window.zirbel?.controls?.layout({ title: 'Net dots', left: [{ type: 'stick', id: 'ls' }] });
addEventListener('keydown', (event) => keys.add(event.code));
addEventListener('keyup', (event) => keys.delete(event.code));

let net;
try {
  const { connect, ALL } = await import('/.skalet/net.js');
  net = connect({ via: 'parent' });
  net.on('open', ({ id }) => {
    status.online = true;
    status.id = id;
    document.getElementById('who').textContent = 'Online as member ' + id;
  });
  net.on('message', (from, channel, reader) => {
    if (channel === 16) dots.set(from, { x: reader.f32(), y: reader.f32() });
  });
  net.on('leave', (id) => dots.delete(id));
  setInterval(() => {
    if (status.online) net.stream(ALL, 16, net.begin().f32(me.x).f32(me.y));
  }, 50);
} catch (error) {
  document.getElementById('who').textContent = 'Alone: ' + String(error);
}

function frame() {
  const pad = navigator.getGamepads()[0];
  const dx = (keys.has('ArrowRight') ? 1 : 0) - (keys.has('ArrowLeft') ? 1 : 0) + (pad?.axes[0] ?? 0);
  const dy = (keys.has('ArrowDown') ? 1 : 0) - (keys.has('ArrowUp') ? 1 : 0) + (pad?.axes[1] ?? 0);
  me.x = Math.max(10, Math.min(950, me.x + dx * 5));
  me.y = Math.max(10, Math.min(530, me.y + dy * 5));
  context.fillStyle = '#12161f';
  context.fillRect(0, 0, 960, 540);
  const draw = (dot, color) => {
    context.fillStyle = color;
    context.beginPath();
    context.arc(dot.x, dot.y, 14, 0, Math.PI * 2);
    context.fill();
  };
  for (const [id, dot] of dots) draw(dot, COLORS[(id - 1) % COLORS.length]);
  draw(me, COLORS[((status.id || 1) - 1) % COLORS.length]);
  status.peers = dots.size;
  status.pad = pad ? pad.id.split(' (')[0] : '';
  status.x = pad?.axes[0] ?? 0;
  document.body.dataset.status = JSON.stringify(status);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
