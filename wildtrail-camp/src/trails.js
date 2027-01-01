import * as THREE from 'three';
import { getTerrainHeight } from './world.js';

// Independent of scene RNG. Following these routes never requires a water crossing.
export const trails = [
  {
    name: '松脂琥珀',
    icon: '🍯',
    color: 0xffac2e,
    item: 'herb',
    path: [
      [-12.5, 13],
      [-9, 9.5],
      [-5.5, 6],
    ],
  },
  {
    name: '花瓣化石',
    icon: '🌸',
    color: 0xff7ea0,
    item: 'mushroom',
    path: [
      [-8, 0],
      [-8, -8],
      [-7, -16],
    ],
  },
  {
    name: '流星晶石',
    icon: '💎',
    color: 0x58dfff,
    item: 'starberry',
    path: [
      [0, -16],
      [8, -16],
      [14.5, -16],
    ],
  },
];

export function trailState(state) {
  const v = state.trail;
  if (
    !v ||
    !Number.isSafeInteger(v.count) ||
    v.count < 0 ||
    !Number.isInteger(v.step) ||
    v.step < 0 ||
    v.step > 2
  )
    state.trail = { active: false, count: 0, step: 0 };
  return state.trail;
}
export function route(v) {
  // Follow the valley in reverse on alternate outings.
  const i = v.count % (trails.length * 2);
  const reverse = i >= trails.length;
  const trail = trails[reverse ? trails.length * 2 - i - 1 : i];
  // Rotate the three points so a return outing never starts on the last chest.
  const [x, z] = trail.path[reverse ? [1, 2, 0][v.step] : v.step];
  return { x, z, trail, name: v.step === 2 ? '宝藏' : '爪印' };
}
export function closeToClue(state) {
  const v = trailState(state);
  if (!v.active) return false;
  const point = route(v);
  return Math.hypot(state.player.x - point.x, state.player.z - point.z) < 2.25;
}
export function followClue(state) {
  const v = trailState(state);
  if (v.step >= 2 || !closeToClue(state)) return false;
  ++v.step;
  return true;
}
export function claimCache(state) {
  const v = trailState(state);
  if (v.step !== 2 || !closeToClue(state)) return;
  const { trail } = route(v);
  const first = v.count < trails.length;
  state.pet.bond = Math.min(100, state.pet.bond + 6);
  state.inv[trail.item] = (state.inv[trail.item] || 0) + 1;
  v.active = false;
  ++v.count;
  v.step = 0;
  return { trail, first, xp: first ? 30 : 15 };
}

// One reusable set of meshes, driven from the same ground sample as the pet.
export function makeTrail(scene, explorer) {
  const root = new THREE.Group(),
    print = new THREE.Group(),
    chest = new THREE.Group(),
    lid = new THREE.Group();
  scene.add(root);
  root.visible = false;
  root.add(print, chest);
  chest.add(lid);
  const gold = new THREE.MeshStandardMaterial({
    color: 0xffcd65,
    metalness: 0.32,
    roughness: 0.35,
    emissive: 0x6a2c03,
  });
  const wood = new THREE.MeshStandardMaterial({ color: 0x904523, flatShading: true });
  const soil = new THREE.MeshStandardMaterial({ color: 0x814928, flatShading: true });
  const glow = new THREE.MeshBasicMaterial({ color: 0xffeabc });
  const orb = new THREE.IcosahedronGeometry(0.5, 0),
    cube = new THREE.BoxGeometry(1, 1, 1);
  function put(group, geo, mat, x, y, z, w, h = w, d = w) {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, d);
    group.add(mesh);
    return mesh;
  }
  const stampGeo = new THREE.OctahedronGeometry(0.5);
  const jewels = trails.map(
    (trail) =>
      new THREE.MeshStandardMaterial({
        color: trail.color,
        emissive: trail.color,
        emissiveIntensity: 0.56,
        flatShading: true,
      }),
  );
  const stamps = jewels.map((mat, i) => {
    const tag = new THREE.Group();
    tag.position.set((i - 1) * 0.175, 0.99, -0.51);
    explorer.parts.bodyPivot.add(tag);
    put(tag, stampGeo, gold, 0, 0, 0, 0.18, 0.215, 0.048);
    put(tag, stampGeo, mat, 0, 0, -0.018, 0.138, 0.17, 0.066);
    tag.visible = false;
    return tag;
  });
  const mound = put(root, new THREE.DodecahedronGeometry(0.5), soil, 0, 0.012, 0, 1.55, 0.46, 1.3);
  const ring = put(root, new THREE.TorusGeometry(0.94, 0.037, 5, 40), glow, 0, 0.146, 0, 1);
  ring.rotation.x = -Math.PI / 2;
  // Stylised paw silhouette inside a circular brass charm.
  put(print, new THREE.TorusGeometry(0.49, 0.052, 6, 28), gold, 0, 0, 0, 1);
  put(print, orb, glow, 0, -0.108, 0, 0.49, 0.39, 0.16);
  for (let i = 0; i < 4; i++) {
    const a = i * 0.65 - 0.975;
    put(
      print,
      orb,
      glow,
      Math.sin(a) * 0.367,
      0.36 * Math.cos(a) - 0.064,
      0,
      0.155,
      0.202,
      0.155,
    ).rotation.z = -a;
  }
  put(chest, cube, wood, 0, 0.286, 0, 1.18, 0.545, 0.83);
  put(chest, cube, gold, 0, 0.54, 0, 1.2, 0.06, 0.84);
  lid.position.set(0, 0.574, -0.415);
  put(lid, cube, wood, 0, 0.115, 0.415, 1.2, 0.23, 0.84);
  for (const sign of [-1, 1]) {
    put(chest, cube, gold, sign * 0.432, 0.288, 0, 0.105, 0.547, 0.857);
    put(lid, cube, gold, sign * 0.432, 0.116, 0.415, 0.105, 0.244, 0.866);
  }
  put(chest, cube, gold, 0, 0.456, 0.454, 0.221, 0.234, 0.061);
  const prize = put(root, stampGeo, jewels[0], 0, 0, 0, 0.79, 1.02, 0.79);
  const sparks = Array.from({ length: 13 }, () => put(root, orb, soil, 0, 0, 0, 0.12));
  return function draw(v, point, yaw, t, action) {
    stamps.forEach((tag, i) => (tag.visible = i < v.count));
    root.visible = v.active || !!action;
    if (!root.visible) return;
    const age = action?.age || 0;
    const here = action?.point || point;
    root.position.set(here.x, getTerrainHeight(here.x, here.z), here.z);
    root.rotation.y = yaw;
    print.visible = !action;
    print.position.y = 1.26 + 0.14 * Math.sin(t * 3);
    print.rotation.x = -0.61;
    mound.visible = v.step === 2 && !action?.paid;
    ring.scale.setScalar(0.97 + 0.065 * Math.sin(t * 4));
    ring.visible = !action?.paid;
    chest.visible = age > 0.95;
    chest.position.y = 0.09 - 0.94 * (1 - THREE.MathUtils.smoothstep(age, 0.95, 1.44));
    lid.rotation.x = -1.98 * THREE.MathUtils.smoothstep(age, 1.4, 1.85);
    prize.visible = age > 1.57;
    prize.material = jewels[trails.indexOf(here.trail)];
    prize.rotation.y = t * 3;
    prize.position.y = 0.51 + 1.18 * THREE.MathUtils.smoothstep(age, 1.57, 2.1);
    sparks.forEach((s, i) => {
      const goldDust = age > 1.5;
      const u = (i * 0.618 + t * (action ? 1.67 : 0.52)) % 1,
        a = i * 2.4;
      const r = action?.paid ? 0.9 + u * 0.58 : action ? u * 1.14 : 0.83;
      s.position.set(
        Math.sin(a) * r,
        0.14 + (action && !goldDust ? 0.7 * Math.sin(Math.PI * u) : u * 1.66),
        Math.cos(a) * r,
      );
      s.material = action && !goldDust ? soil : glow;
      s.scale.setScalar(0.01 + Math.sin(u * Math.PI) * (action?.paid ? 0.137 : action ? 0.169 : 0.077));
    });
  };
}
