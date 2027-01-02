import * as T from 'three';
import { craft, pivot, contact } from './workshop.js';

const cream = 0xffedbe,
  timber = 0x855034,
  iron = 0x3d3930,
  teal = 0x287773,
  amber = 0xffb126;
function lightBatch(g, lights) {
  return lights.mesh(g, false, false, new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }));
}

export function tentAt(parent, camp) {
  const root = pivot(parent, -2.5, 0, -1.15);
  root.rotation.y = 0.34;
  const cloth = craft(),
    lights = craft(),
    gear = craft(),
    col = camp.tentColor;
  // Half-round canvas profile with a stitched fly, plinth, pegs and guy lines.
  const seam = (a, z, r = 1) => [r * 1.85 * Math.cos(a), 0.11 + r * 2.6 * Math.sin(a), z];
  const rib = (z, r) => Array.from({ length: 15 }, (_, i) => seam((i * Math.PI) / 14, z, r));
  cloth.shape(
    new T.CylinderGeometry(1, 1, 3.35, 28, 1, true, -Math.PI / 2, Math.PI),
    col,
    0,
    0.11,
    0,
    1.85,
    3.35 / 3.35,
    2.6,
    0,
    -Math.PI / 2,
  );
  for (const s of [-1, 1]) {
    cloth.shape(
      new T.CircleGeometry(1, 28, 0, Math.PI),
      cream,
      0,
      0.11,
      s * 1.67,
      1.85,
      2.6,
      1,
      0,
      0,
      s < 0 ? Math.PI : 0,
    );
    cloth.line(timber, 0.026, [s * 1.17, 2.1, 1.5], [s * 2.52, 0.05, 2.23]);
    cloth.box(timber, s * 2.52, 0.13, 2.23, 0.074, 0.4, 0.09, 0.018, -s * 0.23);
    cloth.box(teal, s * 1.81, 0.207, 0, 0.106, 0.34, 3.42, 0.04);
    cloth.ball(col, s * 1.005, 0.82, 1.718, 0.23, 0.89, 0.145, -s * 0.12);
    cloth.box(timber, s * 0.98, 0.79, 1.74, 0.46, 0.117, 0.29, 0.055);
  }
  for (const z of [-1.68, -0.91, 0.9, 1.7]) cloth.line(cream, 0.04, ...rib(z, 1.006));
  cloth.shape(new T.CircleGeometry(1, 24, 0, Math.PI), 0x592b26, 0, 0.1, 1.682, 1.1, 1.94);
  cloth.line(col, 0.049, ...rib(1.7, 0.73).map(([x, y, z]) => [x * 0.8, y, z]));
  cloth.ball(0xa55736, 0, 1.92, 1.7, 0.56, 0.108, 0.104);
  cloth.box(teal, 0, 0.091, 1.96, 1.94, 0.09, 1.62, 0.035);
  for (let j = 0; j < 6; j++) cloth.box(j % 2 ? cream : amber, 0, 0.143, 1.92 + j * 0.13, 1.9, 0.012, 0.044);
  cloth.ball(amber, -0.31, 0.21, 1.77, 0.47, 0.18, 0.22);
  cloth.mesh(root, true, true);
  contact(root, 3.14, 2.7);
  const posts = [
    [-5.2, 3.6, -0.08],
    [-1, 4.35, -3.7],
    [4.28, 3.52, -2.14],
    [4.75, 3, 2.36],
  ];
  for (const [x, y, z] of posts) {
    gear.box(timber, x, y * 0.5, z, 0.128, y + 0.28, 0.128, 0.026);
    gear.box(cream, x, y - 0.2, z, 0.14, 0.22, 0.14);
    gear.ball(amber, x, y + 0.14, z, 0.11);
  }
  for (let i = 0; i < 3; i++) {
    const at = (t) =>
      posts[i].map(
        (p, j) => T.MathUtils.lerp(p, posts[i + 1][j], t) - (j === 1 ? 0.74 * Math.sin(t * Math.PI) : 0),
      );
    gear.line(iron, 0.022, ...[0, 0.25, 0.5, 0.75, 1].map(at));
    for (let j = 1; j < 12; j++) {
      const [x, y, z] = at(j / 12);
      if (j % 2) {
        gear.box(timber, x, y - 0.053, z, 0.09, 0.146, 0.09);
        lights.ball(0xffdf86, x, y - 0.18, z, 0.105, 0.129, 0.105);
      } else
        gear.shape(
          new T.ConeGeometry(0.21, 0.396, 4),
          [teal, col, cream, amber][(j / 2 + i) % 4],
          x,
          y - 0.202,
          z,
          1,
          1,
          1,
          Math.PI,
        );
    }
  }
  // Folding field chair and a plank table with enamel mugs and a thermos.
  const seat = pivot(parent, 3.35, 0.04, 0.36);
  seat.rotation.y = -0.91;
  const chair = craft();
  for (const s of [-1, 1]) {
    chair.line(timber, 0.051, [s * 0.61, 0, 0.46], [s * 0.61, 1.42, -0.65]);
    chair.line(timber, 0.051, [s * 0.61, 0, -0.51], [s * 0.61, 0.73, 0.49]);
    chair.box(cream, s * 0.61, 0.81, 0, 0.13, 0.078, 1.05, 0.02);
    chair.ball(iron, s * 0.656, 0.443, 0.078, 0.054);
  }
  chair.box(teal, 0, 0.53, 0, 1.19, 0.103, 1, 0.041);
  chair.box(teal, 0, 1, -0.45, 1.22, 0.89, 0.099, 0.035, 0, -0.35);
  for (const x of [-0.43, -0.34, 0.34, 0.43]) chair.box(cream, x, 1, -0.39, 0.056, 0.86, 0.014, 0, 0, -0.35);
  chair.mesh(seat);
  for (let j = 0; j < 5; j++) gear.box(0xd28b45, 1.01, 0.58, -1.21 + j * 0.197, 1.92, 0.089, 0.184, 0.02);
  for (const x of [0.32, 1.68]) for (const z of [-1.12, -0.5]) gear.box(timber, x, 0.29, z, 0.11, 0.58, 0.11);
  for (const x of [0.49, 1.18]) {
    gear.shape(new T.CylinderGeometry(0.14, 0.13, 0.22, 12), cream, x, 0.74, -0.61);
    gear.ball(0x613123, x, 0.857, -0.61, 0.125, 0.012, 0.125);
    gear.shape(new T.TorusGeometry(0.076, 0.022, 5, 10), cream, x + 0.151, 0.756, -0.61);
  }
  gear.box(col, 1.6, 0.912, -1, 0.28, 0.59, 0.28, 0.098);
  gear.box(cream, 1.6, 1.231, -1, 0.246, 0.076, 0.246, 0.03);
  gear.mesh(parent, true, true);
  lightBatch(parent, lights);
  return root;
}

export function lodge(scene, x, z, y, kind) {
  const root = pivot(scene, x, y, z),
    b = craft(),
    light = craft();
  const roof = [0xb74226, 0x3b8474, 0x36536b][kind];
  b.box(timber, 0, 0.12, 0, 5.8, 1.38, 4.55);
  for (let j = 0; j < 10; j++)
    b.box(j % 2 ? 0xc7834e : 0xd19758, 0, 0.92 + 0.264 * j, 0, 5.47, 0.27, 4.11, 0.042);
  for (const side of [-1, 1]) {
    b.shape(new T.ConeGeometry(1, 1, 4), timber, 0, 4.2, 0, 3, 2.2, 3);
    b.box(roof, side * 1.65, 4.13, 0, 4.18, 0.32, 5.56, 0.05, -side * 0.63);
    for (let z = -2.7; z <= 2.8; z += 0.52)
      b.box(0xffdea0, side * 1.65, 4.28, z, 4.16, 0.081, 0.075, 0.02, -side * 0.63);
    for (const x of [-1.56, 1.56]) {
      b.box(iron, x, 2.14, side * 2.07, 1.39, 1.48, 0.18);
      light.box(0xffdb86, x, 2.14, side * 2.17, 1.1, 1.23, 0.036);
      b.box(cream, x, 2.14, side * 2.2, 0.076, 1.28, 0.07);
      b.box(cream, x, 2.14, side * 2.2, 1.19, 0.09, 0.07);
      b.box(teal, x, 1.26, side * 2.32, 1.58, 0.36, 0.53);
      for (let j = 0; j < 6; j++)
        b.ball(j % 2 ? 0xfa7046 : amber, x - 0.57 + 0.23 * j, 1.52, side * 2.33, 0.16);
    }
    b.box(timber, side * 2.54, 1.84, 2.5, 0.2, 3.1, 0.2);
  }
  b.box(roof, 0, 3.1, 2.57, 5.74, 0.15, 1.4, 0, 0, 0.22);
  b.box(teal, 0, 1.77, 2.14, 1.2, 2, 0.19, 0.034);
  b.ball(amber, 0.39, 1.77, 2.32, 0.097);
  for (let i = 0; i < 4; i++) b.box(0x95623b, 0, 0.689 - i * 0.18, 2.43 + i * 0.39, 2.2, 0.26, 0.43);
  b.box(timber, 1.69, 4.95, -0.6, 0.69, 2.63, 0.74);
  b.box(cream, 1.69, 6.23, -0.6, 0.84, 0.27, 0.91);
  b.mesh(root, true, true);
  lightBatch(root, light);
  return root;
}
