import * as T from 'three';
import { craft, pivot, contact } from './workshop.js';

const skin = 0xffbf91,
  chocolate = 0x4b2624,
  ink = 0x321f27,
  cream = 0xffe6ac,
  leather = 0xa45027,
  brass = 0xffbc4a;
export function createExplorer(jacket = 0x26736f) {
  const root = new T.Group(),
    bodyPivot = pivot(root),
    head = pivot(bodyPivot, 0, 1.51, 0.02);
  const jacketMat = new T.MeshStandardMaterial({ vertexColors: true, color: jacket, roughness: 0.93 });
  const coat = craft(),
    outfit = craft(),
    face = craft(),
    eyes = pivot(head),
    pack = craft();
  contact(root, 0.69, 0.46);
  coat.ball(0xffffff, 0, 0.82, 0, 0.375, 0.43, 0.328);
  coat.box(0xffffff, 0, 0.72, 0, 0.728, 0.41, 0.613, 0.14);
  coat.mesh(bodyPivot, true, false, jacketMat);
  outfit.box(0x213e43, 0, 0.55, 0, 0.678, 0.119, 0.546, 0.05);
  outfit.line(0x153940, 0.025, [0, 0.55, 0.3], [0, 0.79, 0.34], [0, 1.16, 0.25]);
  for (let i = 0; i < 3; i++) outfit.ball(brass, 0, 0.64 + i * 0.14, 0.35, 0.031);
  for (const s of [-1, 1]) {
    outfit.box(0x154746, 0.212 * s, 0.714, 0.296, 0.181, 0.146, 0.06, 0.028, 0.14 * s, 0, 0.39 * s);
    outfit.box(0xfab354, 0.212 * s, 0.764, 0.316, 0.189, 0.047, 0.05, 0.013, 0.14 * s, 0, 0.39 * s);
    outfit.line(
      leather,
      0.043,
      [s * 0.24, 0.79, 0.275],
      [s * 0.273, 1.09, 0.191],
      [s * 0.238, 1.148, 0],
      [s * 0.24, 1, -0.26],
    );
    outfit.box(brass, s * 0.25, 0.929, 0.274, 0.097, 0.072, 0.049, 0.01, 0, 0, 0.58 * s);
  }
  // Wool scarf, striped tassels, rucksack with a rolled sleeping mat.
  outfit.ball(0xc24b27, 0, 1.135, 0, 0.46, 0.16, 0.394);
  outfit.ball(0xf28338, 0, 1.18, 0.012, 0.445, 0.129, 0.387);
  outfit.box(0xe35428, 0.143, 0.955, 0.348, 0.158, 0.426, 0.075, 0.032, 0.25);
  for (const y of [0.822, 0.879]) outfit.box(cream, 0.17, y, 0.39, 0.155, 0.024, 0.009, 0, 0.25);
  outfit.mesh(bodyPivot);
  pack.box(0x69331f, 0, 0.824, -0.342, 0.726, 0.682, 0.358, 0.11);
  pack.box(0xc3682c, 0, 0.808, -0.379, 0.686, 0.636, 0.367, 0.1);
  pack.box(0x813618, 0, 0.723, -0.54, 0.573, 0.299, 0.177, 0.059);
  pack.box(0xe59845, 0, 0.768, -0.584, 0.553, 0.173, 0.125, 0.048);
  pack.box(0xfbb557, 0, 0.971, -0.54, 0.71, 0.208, 0.131, 0.051);
  pack.shape(new T.CylinderGeometry(0.136, 0.136, 0.872, 16), 0x557f72, 0, 1.146, -0.414, 1, 1, 1, Math.PI / 2);
  for (const s of [-1, 1]) {
    pack.shape(
      new T.CylinderGeometry(0.146, 0.146, 0.058, 16),
      chocolate,
      0.235 * s,
      1.146,
      -0.414,
      1,
      1,
      1,
      Math.PI / 2,
    );
    pack.box(chocolate, 0.207 * s, 0.957, -0.609, 0.067, 0.248, 0.024, 0.008);
    pack.box(brass, 0.207 * s, 0.908, -0.631, 0.091, 0.054, 0.033, 0.01);
    pack.ball(cream, 0.44 * s, 1.146, -0.414, 0.012, 0.101, 0.101);
    pack.ball(0x355c54, 0.45 * s, 1.146, -0.414, 0.012, 0.063, 0.063);
  }
  pack.box(cream, 0, 0.77, -0.655, 0.156, 0.094, 0.014, 0.007);
  pack.shape(new T.ConeGeometry(0.042, 0.062, 3), 0x306353, 0, 0.777, -0.664);
  const backpack = pack.mesh(bodyPivot);
  const arms = [],
    legs = [];
  for (const s of [-1, 1]) {
    const leg = pivot(bodyPivot, s * 0.172, 0.553, 0),
      arm = pivot(bodyPivot, s * 0.384, 1.016, 0);
    arms.push(arm);
    legs.push(leg);
    const l = craft(),
      a = craft(),
      sleeve = craft();
    l.ball(0x313549, 0, -0.161, 0, 0.143, 0.247, 0.152);
    l.box(0x4d2821, 0, -0.489, 0.035, 0.274, 0.105, 0.394, 0.049);
    l.box(0xb95a2f, 0, -0.394, 0.035, 0.268, 0.181, 0.396, 0.079);
    l.box(0x6a3825, 0, -0.317, -0.009, 0.275, 0.134, 0.277, 0.052);
    for (const dy of [0, 0.05]) l.box(cream, 0, -0.356 + dy, 0.15 - dy, 0.136, 0.024, 0.039, 0.01);
    l.mesh(leg);
    sleeve.ball(0xffffff, 0.041 * s, -0.154, 0, 0.142, 0.284, 0.142, s * 0.225);
    sleeve.mesh(arm, true, false, jacketMat);
    a.ball(0x143e43, s * 0.083, -0.339, 0.008, 0.124, 0.084, 0.131);
    a.ball(skin, s * 0.087, -0.432, 0.037, 0.108, 0.137, 0.113);
    a.ball(skin, s * 0.014, -0.411, 0.095, 0.061);
    a.mesh(arm);
  }
  face.ball(chocolate, 0, 0.014, -0.063, 0.544, 0.497, 0.467, 0, 0, 0, 24);
  face.ball(skin, 0, 0, 0.043, 0.51, 0.455, 0.46, 0, 0, 0, 32);
  const gaze = craft();
  for (const s of [-1, 1]) {
    face.ball(skin, s * 0.5, -0.047, 0.038, 0.088, 0.108, 0.09);
    face.ball(0xff8878, s * 0.302, -0.099, 0.397, 0.086, 0.04, 0.016, 0, 0.16, s * 0.64);
    for (const dx of [-0.032, 0.018]) face.ball(0xb96547, s * (0.283 + dx), -0.092, 0.428 - dx * 0.65, 0.009);
    face.line(
      chocolate,
      0.017,
      [s * 0.113, 0.094, 0.481],
      [s * 0.182, 0.122, 0.465],
      [s * 0.248, 0.101, 0.437],
    );
    gaze.ball(ink, s * 0.183, 0, 0.473, 0.052, 0.081, 0.021, 0, 0, s * 0.39, 16);
    gaze.ball(0xffffff, s * 0.183 - 0.011, 0.028, 0.496, 0.015, 0.02, 0.009);
    gaze.ball(0x996043, s * 0.18, -0.038, 0.494, 0.015, 0.012, 0.005);
    face.ball(chocolate, s * 0.437, 0.092, 0.183, 0.089, 0.211, 0.146, -0.23 * s);
    face.ball(0x652f21, 0.492 * s, -0.033, -0.157, 0.138, 0.161, 0.171);
    face.ball(0x54291f, 0.482 * s, -0.15, -0.165, 0.102, 0.112, 0.121);
  }
  eyes.position.y = -0.028;
  gaze.mesh(eyes, false);
  face.ball(0xfa996a, 0, -0.114, 0.491, 0.047, 0.032, 0.033);
  face.line(
    0x75372c,
    0.014,
    [-0.076, -0.177, 0.46],
    [-0.039, -0.204, 0.454],
    [0, -0.21, 0.448],
    [0.046, -0.197, 0.455],
    [0.071, -0.169, 0.462],
  );
  for (let i = -2; i <= 2; i++)
    face.ball(
      i % 2 ? 0x53251f : 0x653022,
      0.158 * i,
      0.278 - 0.012 * i,
      0.414 - i * i * 0.025,
      0.125,
      0.167,
      0.075,
      -0.38 + 0.08 * i,
    );
  // Ribbed wool cap with turned cuff, pompom and a stitched mountain patch.
  face.ball(0xc34124, 0, 0.368, -0.04, 0.571, 0.421, 0.531, 0, 0, 0, 28);
  face.ball(0xf2632b, 0, 0.324, 0, 0.605, 0.203, 0.553, 0, 0, 0, 28);
  for (let i = 0; i < 42; i++) {
    const a = (i * Math.PI) / 21;
    face.ball(
      i % 2 ? 0xe9522b : 0xf26732,
      0.566 * Math.sin(a),
      0.326,
      0.521 * Math.cos(a),
      0.055,
      0.132,
      0.04,
      0,
      0,
      a,
      8,
    );
  }
  face.ball(cream, 0, 0.804, -0.055, 0.158, 0.157, 0.158);
  face.box(0x803c24, 0, 0.327, 0.572, 0.211, 0.144, 0.022, 0.01);
  face.box(cream, 0, 0.328, 0.588, 0.19, 0.121, 0.021, 0.01);
  face.shape(new T.ConeGeometry(0.066, 0.08, 3), 0x285d50, 0, 0.331, 0.608);
  face.mesh(head);
  return {
    root,
    parts: {
      bodyPivot,
      leftLeg: legs[0],
      rightLeg: legs[1],
      leftArm: arms[0],
      rightArm: arms[1],
      jacketMat,
      head,
      eyes,
      backpack,
    },
  };
}

export function expression(parts, t, stride, moving) {
  const blink = Math.abs(((t + 1.5) % 3.9) - 1.95);
  parts.eyes.scale.y = 0.07 + 0.93 * Math.min(1, blink * 10);
  parts.head.rotation.set(
    moving ? 0.04 + stride * 0.045 : Math.sin(t * 1.9) * 0.035,
    Math.sin(t * 1.35) * 0.11,
    stride * 0.063 + 0.037 * Math.sin(t * 2),
  );
  parts.backpack.rotation.z = -stride * 0.12;
}
