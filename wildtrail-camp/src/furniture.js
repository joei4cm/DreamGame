import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Bake each design once into a coloured mesh. Built pieces and the ghost share buffers.
const kit = new Map();
const painted = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.82 });
const lit = new THREE.MeshBasicMaterial({ vertexColors: true });
const shapes = [
  new THREE.BoxGeometry(),
  new THREE.IcosahedronGeometry(0.5),
  new THREE.CylinderGeometry(0.48, 0.4, 1, 9),
];
export function makeFurniture(type) {
  if (!kit.has(type)) kit.set(type, design(type));
  return kit.get(type).clone();
}
function design(type) {
  const g = new THREE.Group(),
    wood = 0x905032,
    pine = 0xe59e57,
    cream = 0xffe2a1,
    red = 0xcf3435,
    leaf = 0x49844b;
  const parts = [[], []];
  function shape(which, color, x, y, z, w, h, d, tilt = 0, spin = 0, lights = 0) {
    const base = shapes[which],
      p = base.index ? base.toNonIndexed() : base.clone();
    p.deleteAttribute('uv');
    p.scale(w, h, d).rotateZ(tilt).rotateY(spin).translate(x, y, z);
    const colors = new Float32Array(3 * p.attributes.position.count),
      c = new THREE.Color(color);
    for (let i = 0; i < colors.length; i += 3) c.toArray(colors, i);
    p.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    parts[lights].push(p);
  }
  const box = (...args) => shape(0, ...args),
    bud = (...args) => shape(1, ...args),
    cup = (...args) => shape(2, ...args);
  for (const x of [-0.78, 0.78]) for (const z of [-0.38, 0.38]) box(wood, x, 0.12, z, 0.16, 0.49, 0.14);
  if (type === 'garden') {
    box(0x543326, 0, 0.38, 0, 1.57, 0.25, 0.76);
    for (let i = 0; i < 3; i++)
      for (const s of [-1, 1]) {
        box(i === 1 ? pine : wood, 0, 0.15 + i * 0.16, s * 0.46, 1.81, 0.135, 0.1);
        box(pine, s * 0.86, 0.15 + i * 0.16, 0, 0.12, 0.14, 0.86);
      }
    for (let i = -1; i <= 1; i++)
      for (const j of [-1, 1]) {
        const x = i * 0.51,
          z = j * 0.22,
          h = 0.78 + 0.1 * Math.cos(3 * i + j);
        box(leaf, x, 0.65, z, 0.04, 0.45, 0.04);
        for (const s of [-1, 1])
          bud(s === 1 ? leaf : 0x8dbd43, x + s * 0.11, 0.65, z, 0.22, 0.43, 0.2, -s * 0.97);
        for (let k = 0; k < 5; k++)
          bud(
            i ? 0xffad40 : 0xff8495,
            x + 0.095 * Math.sin(k * 1.256),
            h,
            z + 0.095 * Math.cos(k * 1.256),
            0.17,
            0.13,
            0.16,
          );
        bud(cream, x, h + 0.056, z, 0.135, 0.16, 0.135);
      }
  } else if (type === 'bed') {
    box(pine, 0, 0.28, 0, 1.82, 0.25, 1.06);
    box(0x31768a, 0, 0.46, 0, 1.7, 0.17, 1.02);
    for (const x of [-0.84, 0.84]) box(wood, x, 0.51, 0, 0.14, 0.35, 1.04);
    for (let i = 0; i < 8; i++)
      box(i % 2 ? 0x589fa0 : 0x87d3bd, -0.64 + i * 0.117, 0.556, 0, 0.115, 0.05, 1.02);
    bud(cream, 0.52, 0.65, 0, 0.65, 0.38, 1.05);
    box(wood, 0, 0.37, -0.5, 1.74, 0.74, 0.16);
    bud(cream, 0, 0.66, -0.431, 0.28, 0.23, 0.1);
    for (let i = -1; i < 2; i++) bud(cream, i * 0.146, 0.82 - 0.036 * Math.abs(i), -0.43, 0.105, 0.125, 0.12);
  } else if (type === 'stall') {
    box(wood, 0, 0.55, 0, 1.73, 0.83, 1);
    for (let i = 0; i < 9; i++) {
      const x = (i - 4) * 0.213;
      box(i % 2 ? pine : 0xc67940, x, 0.59, 0.5, 0.193, 0.72, 0.05);
      box(i % 2 ? cream : red, x, 1.94, 0, 0.215, 0.132, 1.3);
      bud(i % 2 ? cream : red, x, 1.83, 0.58, 0.268, 0.38, 0.23);
    }
    box(cream, 0, 0.99, 0, 1.94, 0.116, 1.13);
    for (const s of [-1, 1]) box(wood, s * 0.816, 1.47, -0.39, 0.088, 1.1, 0.11);
    for (let i = -2; i <= 2; i++) {
      cup(i % 2 ? 0xdd5631 : red, i * 0.3, 1.22, 0, 0.253, 0.32, 0.25);
      cup(cream, i * 0.3, 1.39, 0, 0.27, 0.074, 0.27);
      box(cream, i * 0.3, 1.23, 0.106, 0.144, 0.106, 0.03);
    }
    bud(red, 0, 0.6, 0.56, 0.46, 0.5, 0.25);
    bud(leaf, 0.053, 0.8, 0.61, 0.31, 0.16, 0.11, 0.66);
  } else {
    box(wood, 0, 0.133, 0, 1.86, 0.34, 0.94);
    for (const s of [-1, 1]) {
      box(wood, s * 0.805, 1.18, 0, 0.134, 2.17, 0.14);
      cup(pine, s * 0.805, 2.28, 0, 0.203, 0.16, 0.19);
      box(pine, s * 0.805, 0.55, 0, 0.191, 0.58, 0.23);
    }
    for (let i = -2; i <= 2; i++) {
      const y = 1.92 + 0.051 * i * i;
      box(wood, i * 0.306, y, 0, 0.365, 0.044, 0.04, i * 0.3);
      cup(pine, i * 0.306, y - 0.075, 0, 0.14, 0.133, 0.14);
      bud(i % 2 ? 0xff9955 : 0xffee7c, i * 0.306, y - 0.26, 0, 0.32, 0.43, 0.32, 0, 0, 1);
    }
    for (const x of [-0.42, 0, 0.42]) cup(cream, x, 0.41, 0, 0.31, 0.25, 0.31);
  }
  parts.forEach((pieces, n) => {
    if (!pieces.length) return;
    const mesh = new THREE.Mesh(mergeGeometries(pieces), n ? lit : painted);
    mesh.name = n ? 'glow' : 'frame';
    mesh.castShadow = !n;
    mesh.receiveShadow = true;
    g.add(mesh);
    pieces.forEach((p) => p.dispose());
  });
  return g;
}
