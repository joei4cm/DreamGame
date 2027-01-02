import * as T from 'three';
import { craft, pivot, contact } from './workshop.js';
import { neighbors, friend, festive } from './supper.js';
import { getTerrainHeight } from './world.js';

const ink = 0x3b2328,
  cream = 0xffe8ba,
  red = 0xd34b2c,
  brass = 0xffbf37;
function resident(scene, n, i) {
  const fur = [0xb27d58, 0xffe3c1, 0xb26940][i],
    cloth = [0x166771, 0xe46262, 0x485884][i];
  const root = pivot(scene, n.x, getTerrainHeight(n.x, n.z), n.z);
  const body = pivot(root),
    head = pivot(body, 0, 1.19, 0),
    eyes = pivot(head, 0, 0.036, 0);
  contact(root, 0.62, 0.42);
  const b = craft(),
    a = craft(),
    e = craft();
  b.ball(cloth, 0, 0.57, 0, 0.383, 0.425, 0.32);
  b.ball(cream, 0, 0.828, 0, 0.368, 0.091, 0.31);
  if (!i) {
    b.line(0x663623, 0.05, [-0.3, 0.81, 0.16], [0, 0.62, 0.334], [0.32, 0.42, 0.17]);
    b.box(0xad5532, 0.26, 0.402, 0.276, 0.36, 0.28, 0.21, 0.065, 0, 0, 0.32);
    b.box(cream, 0.26, 0.454, 0.39, 0.231, 0.096, 0.019, 0, 0, 0.32);
  } else {
    b.ball(cream, 0, 0.553, 0.231, 0.28, 0.299, 0.146);
    b.box(cloth, 0, 0.491, 0.38, 0.24, 0.146, 0.019);
    b.ball(red, 0, 0.803, 0.317, 0.104, 0.078, 0.052);
  }
  a.ball(fur, 0, 0, 0, 0.545, 0.485, 0.469);
  a.ball(cream, 0, -0.126, 0.356, 0.318, 0.195, 0.162);
  for (const s of [-1, 1]) {
    b.ball(ink, s * 0.178, 0.115, 0.065, 0.153, 0.119, 0.205);
    if (i === 1) {
      a.ball(fur, s * 0.215, 0.516, 0, 0.133, 0.418, 0.149, -s * 0.19);
      a.ball(0xf19c94, s * 0.215, 0.524, 0.072, 0.082, 0.358, 0.096, -s * 0.19);
    } else {
      a.ball(fur, s * 0.389, 0.32, 0, 0.182, 0.194, 0.152);
      a.ball(i ? 0x854129 : ink, s * 0.389, 0.32, 0.079, 0.121, 0.129, 0.097);
    }
    if (!i) a.ball(0x57352f, s * 0.236, 0.019, 0.353, 0.235, 0.176, 0.108, -s * 0.38, 0, s * 0.38);
    e.ball(ink, s * 0.213, 0, 0.449, 0.048, 0.072, 0.039);
    e.ball(0xffffff, s * 0.21 - 0.013, 0.026, 0.484, 0.015);
    a.ball(0xff8b73, s * 0.318, -0.092, 0.383, 0.084, 0.039, 0.032, 0, 0, s * 0.42);
    a.line(ink, 0.012, [0, -0.14, 0.518], [s * 0.053, -0.164, 0.515], [s * 0.099, -0.13, 0.511]);
  }
  a.ball(i === 1 ? 0xd96556 : ink, 0, -0.069, 0.508, 0.084, 0.059, 0.045);
  if (!i) {
    a.ball(cloth, 0, 0.418, 0.045, 0.442, 0.222, 0.415);
    a.ball(cloth, 0, 0.351, 0.345, 0.417, 0.052, 0.317);
    a.box(brass, 0, 0.491, 0.467, 0.179, 0.106, 0.024, 0.011);
  } else if (i === 2) {
    a.shape(new T.CylinderGeometry(0.36, 0.29, 0.3, 16), 0xfff5d8, 0, 0.538, 0);
    for (let k = -1; k <= 1; k++) a.ball(0xfff5d8, k * 0.22, 0.705, 0, 0.235, 0.218, 0.31);
  } else {
    for (let j = 0; j < 6; j++)
      a.ball(red, 0.334 + 0.114 * Math.cos(j * 1.047), 0.352 + 0.114 * Math.sin(j * 1.047), 0.22, 0.088);
    a.ball(brass, 0.334, 0.352, 0.287, 0.091);
  }
  b.mesh(body);
  a.mesh(head);
  e.mesh(eyes);
  const arms = [-1, 1].map((s) => {
    const arm = pivot(body, s * 0.329, 0.727, 0),
      sleeve = craft();
    sleeve.ball(cloth, s * 0.058, -0.119, 0, 0.127, 0.181, 0.146, s * 0.4);
    sleeve.ball(fur, s * 0.114, -0.28, 0.019, 0.112, 0.143, 0.122, s * 0.4);
    sleeve.mesh(arm);
    return arm;
  });
  return (t, s) => {
    const near = Math.hypot(s.player.x - n.x, s.player.z - n.z) < 4.4;
    const invited = festive(s);
    const x = invited ? [-18.61, -14.63, -13.26][i] : n.x,
      z = invited ? [16.53, 16.43, 16.63][i] : n.z;
    root.visible = s.started;
    root.position.set(x, getTerrainHeight(x, z), z);
    root.rotation.y = invited
      ? 0.18 - 0.17 * i
      : near
        ? Math.atan2(s.player.x - x, s.player.z - z)
        : Math.sin(t * 0.7 + i) * 0.61;
    eyes.scale.y = 0.09 + 0.91 * Math.min(1, Math.abs(((t + i * 0.43) % 3.1) - 1.5) * 11);
    head.rotation.z = Math.sin(t * 1.9 + i) * 0.096;
    arms[0].rotation.z = near || invited ? -1.96 + 0.37 * Math.sin(t * 7) : -0.09;
    arms[1].rotation.z = 0.11 + 0.11 * Math.sin(t * 2.2 + i);
    body.position.y = (near || invited ? 0.064 : 0.023) * Math.abs(Math.sin(t * 2.93 + i));
  };
}

export function village(scene) {
  const update = neighbors.map((n, i) => resident(scene, n, i));
  const gifts = neighbors.map((n, i) =>
    pivot(scene, [-20.4, -16.47, -15.94][i], 0.44, [13.8, 12.77, 14.96][i]),
  );
  const post = craft(),
    blades = craft(),
    flower = craft(),
    rug = craft();
  post.box(0x7d4532, 0, 0.66, 0, 0.16, 1.5, 0.16);
  post.box(red, 0, 1.25, 0, 0.78, 0.57, 0.77, 0.135);
  post.box(ink, 0, 1.33, 0.39, 0.52, 0.077, 0.034);
  post.line(cream, 0.031, [0, 1.5, 0], [0, 2.2, 0]);
  post.mesh(gifts[0]);
  const spinner = pivot(gifts[0], 0, 2.12, 0.12);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    blades.box(
      [brass, red, cream, 0x2aaf92][i],
      Math.cos(a) * 0.23,
      Math.sin(a) * 0.23,
      0,
      0.44,
      0.183,
      0.071,
      0.023,
      a,
      0.4,
    );
  }
  blades.ball(cream, 0, 0, 0.04, 0.093);
  blades.mesh(spinner);
  flower.shape(new T.CylinderGeometry(0.41, 0.29, 0.44, 12), 0xb65c30, 0, 0.21, 0);
  for (let i = 0; i < 24; i++) {
    const x = 0.32 * Math.sin(i * 2.4),
      z = 0.32 * Math.cos(i * 2.4),
      y = 0.58 + Math.cos(i) * 0.187;
    flower.ball(0x5f9536, x, 0.435, z, 0.16, 0.219, 0.169);
    flower.ball([red, brass, cream][i % 3], x, y, z, 0.124);
  }
  flower.mesh(gifts[1]);
  for (let j = 0; j < 8; j++)
    for (let k = 0; k < 5; k++)
      rug.box((j + k) % 2 ? 0xed7863 : cream, 0.388 * (j - 3.5), 0.007, 0.36 * (k - 2), 0.389, 0.063, 0.361);
  for (let i = -1; i < 2; i++) {
    rug.ball(cream, i * 0.94, 0.091, 0, 0.32, 0.044, 0.32);
    rug.ball([red, brass, 0x669740][i + 1], i * 0.94, 0.17, 0, 0.194, 0.086, 0.16);
  }
  rug.mesh(gifts[2]);
  const lamps = craft(),
    lit = craft();
  for (let j = 0; j < 35; j++) {
    const x = Math.sin(j * 2.4) * 14,
      z = -3 - (j % 7) * 3,
      y = 2.7 + ((j * 3.74) % 10);
    lit.ball(j % 2 ? 0xffb328 : 0xffed98, x, y, z, 0.239, 0.362, 0.239);
    lamps.box(red, x, y - 0.32, z, 0.31, 0.084, 0.31);
    lamps.box(red, x, y + 0.32, z, 0.31, 0.084, 0.31);
  }
  const lanterns = pivot(scene, -16, 0, 12);
  lamps.mesh(lanterns, false);
  lit.mesh(lanterns, false, false, new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }));
  return (s, t) => {
    spinner.rotation.z = t * 1.93;
    update.forEach((animate, i) => {
      animate(t, s);
      gifts[i].visible = !!friend(s, neighbors[i]);
    });
    lanterns.visible = festive(s);
    lanterns.position.y = Math.sin(0.72 * t) * 0.64;
    lanterns.rotation.y = Math.sin(t * 0.23) * 0.19;
  };
}
