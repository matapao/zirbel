// three.js from the runtime (`three`), an addon (`three/addons/…`), and a model beside the game that names its buffer and
// its texture by relative paths, as a model a tool exported does. P1's left stick or d-pad turns it; A spins it faster.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.append(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 50);
camera.position.set(0, 0.6, 2.6);
camera.lookAt(0, 0, 0);
scene.add(new THREE.AmbientLight(0xffffff, 1.2), new THREE.DirectionalLight(0xffffff, 2));
addEventListener('resize', () => {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
});

const status = { revision: THREE.REVISION, model: 'loading', turns: 0 };
let cube;
new GLTFLoader().load(
  'models/cube.gltf',
  (gltf) => {
    cube = gltf.scene;
    scene.add(cube);
    status.model = 'loaded';
  },
  undefined,
  (error) => {
    status.model = 'failed: ' + error;
  },
);

renderer.setAnimationLoop(() => {
  const pad = navigator.getGamepads()[0];
  const turn = pad ? (pad.axes[0] ?? 0) + (pad.buttons[15]?.pressed ? 1 : 0) - (pad.buttons[14]?.pressed ? 1 : 0) : 0;
  const speed = pad?.buttons[0]?.pressed ? 0.08 : 0.015;
  if (cube) {
    cube.rotation.y += speed + turn * 0.05;
    cube.rotation.x += 0.006;
    status.turns = Math.floor(cube.rotation.y / (2 * Math.PI));
  }
  renderer.render(scene, camera);
  document.body.dataset.status = JSON.stringify(status);
});
