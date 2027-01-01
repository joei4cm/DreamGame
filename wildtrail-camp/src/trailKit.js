import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// The shoulder yoke follows the torso. Sleeve caps overlap it even while
// waving. Trims share a vertex-colour pass with the fixed pack and hat.
export function outfit(pivot, jacket) {
  const cocoa = 0x75442b,
    trim = 0xf0b456,
    dark = 0x40291f,
    patch = 0xe5af5a;
  const parts = [];
  function add(source, color, matrix) {
    const g = source.index ? source.toNonIndexed() : source.clone();
    g.deleteAttribute('uv');
    g.applyMatrix4(matrix);
    const colors = new Float32Array(g.attributes.position.count * 3);
    const c = new T.Color(color);
    for (let i = 0; i < colors.length; i += 3) c.toArray(colors, i);
    g.setAttribute('color', new T.BufferAttribute(colors, 3));
    parts.push(g);
  }
  for (const item of [...pivot.children]) {
    if (!item.isMesh || !item.castShadow || item.material === jacket) continue;
    item.updateMatrix();
    add(item.geometry, item.material.color, item.matrix);
    pivot.remove(item);
    item.geometry.dispose();
  }
  const cube = new T.BoxGeometry(),
    round = new T.SphereGeometry(0.5, 8, 5),
    matrix = new T.Matrix4();
  function trimPart(shape, color, x, y, z, w, h, d, tilt = 0, yaw = 0) {
    matrix.makeRotationFromEuler(new T.Euler(0, yaw, tilt, 'YXZ'));
    matrix.scale(new T.Vector3(w, h, d));
    matrix.setPosition(x, y, z);
    add(shape, color, matrix);
  }
  for (const side of [-1, 1]) {
    trimPart(cube, cocoa, 0.216 * side, 1.052, 0.236, 0.079, 0.31, 0.048, 0, side * 0.69);
    trimPart(cube, trim, 0.216 * side, 0.965, 0.26, 0.068, 0.032, 0.033, 0, side * 0.69);
    trimPart(cube, patch, 0.155 * side, 0.71, 0.291, 0.181, 0.176, 0.055, 0, 0.48 * side);
    trimPart(cube, cocoa, 0.163 * side, 0.79, 0.31, 0.184, 0.052, 0.04, 0, 0.48 * side);
    trimPart(round, trim, 0.17 * side, 0.79, 0.335, 0.03, 0.03, 0.03);
    trimPart(cube, cocoa, 0.167 * side, 0.953, -0.504, 0.056, 0.62, 0.026);
    trimPart(cube, trim, 0.167 * side, 0.874, -0.524, 0.079, 0.067, 0.023);
    trimPart(cube, dark, 0.167 * side, 0.874, -0.538, 0.048, 0.034, 0.01);
    trimPart(cube, cocoa, 0.167 * side, 1.3, -0.455, 0.06, 0.17, 0.04);
    trimPart(round, dark, 0.255 * side, 1.603, 0.163, 0.095, 0.172, 0.094, -0.21 * side);
  }
  trimPart(cube, cocoa, 0, 0.856, 0.338, 0.032, 0.68, 0.02);
  for (let i = 0; i < 4; i++) trimPart(round, trim, 0, 0.637 + 0.136 * i, 0.351, 0.039, 0.039, 0.035);
  trimPart(cube, cocoa, 0, 1.056, -0.518, 0.52, 0.046, 0.025);
  // A small brass compass pin on the hat.
  trimPart(round, trim, 0, 1.834, 0.337, 0.153, 0.155, 0.042);
  trimPart(round, 0x2b6359, 0, 1.834, 0.356, 0.112, 0.113, 0.021);
  trimPart(cube, 0xfff1bd, 0, 1.834, 0.37, 0.02, 0.09, 0.01, -0.6);
  const result = new T.Mesh(
    mergeGeometries(parts),
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.79 }),
  );
  result.castShadow = true;
  pivot.add(result);
  for (const g of [...parts, cube, round]) g.dispose();
}
