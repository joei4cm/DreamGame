import * as T from 'three';
import { craft } from './workshop.js';
import { CAMPSITES, WORLD_HALF } from './data.js';

export function randomSource(seed) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

// Survey lines are shared by the trail painting and the pocket map.
export const paths = [
  'M-16 17 Q-18 11 -12 11 Q-6 9 -4 10 T5 10 Q9 10 13 14',
  'M-12 11 C-3 4 -15 -12 -4 -16 S10 -11 20 -16 L25 -21',
  'M-16 12 Q-22 11 -21 5',
  'M12 14 C10 8 18 5 23 6 Q32 6 29 16',
  'M-4 -16 Q-9 -18 -8 -24',
  'M-15 12 Q-6 13 -4 19 T-12 28',
];
export function fieldTexture() {
  const rand = randomSource(81),
    size = 1536;
  const board = document.createElement('canvas');
  board.width = board.height = size;
  const ctx = board.getContext('2d');
  ctx.translate(size / 2, size / 2);
  ctx.scale(size / (2 * WORLD_HALF), size / (2 * WORLD_HALF));
  function dab(x, z, w, h, col) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(x, z, w, h, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#90c55d';
  ctx.fillRect(-44, -44, 88, 88);
  for (const [x, z, c] of [
    [-3, -16, '#c1d869'],
    [22, -18, '#71b397'],
    [20, 14, '#71c488'],
    [-16, 12, '#a9d255'],
  ]) {
    const g = ctx.createRadialGradient(x, z, 3, x, z, 23);
    g.addColorStop(0, c);
    g.addColorStop(1, c + '00');
    ctx.fillStyle = g;
    ctx.fillRect(x - 24, z - 24, 48, 48);
  }
  for (let i = 0; i < 3600; i++) {
    const r = 0.2 + rand() * 1.5;
    dab(rand() * 88 - 44, rand() * 88 - 44, r, r * 0.7, i % 2 ? '#58935021' : '#fff67425');
  }
  ctx.lineCap = ctx.lineJoin = 'round';
  for (const [w, c] of [
    [3.8, '#c6c45b75'],
    [3.1, '#d5be6f91'],
    [2.6, '#e0bc74'],
    [2.2, '#efcc88'],
    [1.4, '#f4d38a'],
  ]) {
    ctx.lineWidth = w;
    ctx.strokeStyle = c;
    for (const d of paths) ctx.stroke(new Path2D(d));
    for (const camp of CAMPSITES) dab(camp.x, camp.z, 2.8 + w * 0.62, 1.48 + w * 0.62, c);
  }
  for (let i = 0; i < 25000; i++) {
    const r = 0.025 + rand() ** 3 * 0.24;
    dab(rand() * 88 - 44, rand() * 88 - 44, r, r * (0.25 + rand() * 0.55), i % 2 ? '#74502917' : '#ffffb836');
  }
  const tex = new T.CanvasTexture(board);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function treeNursery() {
  const rand = randomSource(63);
  const nursery = new T.Group();
  // Bake the diffuse response of matte foliage into the branch vertices.
  const leaf = new T.MeshBasicMaterial({ vertexColors: true });
  function variant(simple) {
    return ['pine', 'birch', 'oak', 'cedar'].map((type, i) => {
      const g = craft(),
        birch = i === 1;
      const wood = birch ? 0xffedd0 : 0x80502f;
      g.shape(new T.CylinderGeometry(0.13, 0.315, 3.45, 9), wood, 0, 1.53, 0);
      if (birch && !simple)
        for (let j = 0; j < 10; j++)
          g.ball(
            0x745447,
            0.18 * Math.sin(j * 4),
            0.22 + j * 0.2,
            0.18 * Math.cos(j * 4),
            0.107,
            0.036,
            0.096,
            0,
            0,
            0,
            6,
          );
      if (i === 0 || i === 3) {
        const palette =
          i === 0 ? [0x1d6052, 0x268069, 0x3a9667, 0x63ad6a] : [0x236147, 0x3c8851, 0x69a745, 0x90c34a];
        for (let j = 0; j < 4; j++) {
          const r = 1.76 - 0.32 * j,
            y = 1.28 + j * 1.15;
          const layer = new T.CylinderGeometry(0.03, r, 2.55, simple ? 9 : 16, simple ? 1 : 2);
          const p = layer.attributes.position;
          for (let k = 0; k < p.count; k++) {
            const a = Math.atan2(p.getZ(k), p.getX(k)),
              f = Math.pow(0.5 - p.getY(k) / 2.55, 3);
            const d = 1 + f * (0.045 + 0.12 * Math.cos(8 * a));
            p.setXYZ(
              k,
              p.getX(k) * d,
              p.getY(k) - f * (0.15 * Math.cos(8 * a) + 0.11 * Math.sin(3 * a)),
              p.getZ(k) * d,
            );
          }
          layer.computeVertexNormals();
          g.shape(layer, palette[j], 0, y + 1.12, 0, 1, 1, 1, 0, 0, j * 0.43);
        }
      } else {
        const shades = birch
          ? [0x458737, 0x71ae39, 0x90c73e, 0xb3d94a]
          : [0xc95d3b, 0xed8144, 0xffad39, 0xffc74b];
        for (let j = 0; j < 10; j++) {
          const a = j * 2.4,
            r = j < 6 ? 1.07 : 0.64,
            x = r * Math.sin(a),
            z = r * Math.cos(a),
            y = 2.72 + rand() * 0.55 + (j < 6 ? 0 : 1.06);
          if (!simple && j < 6) g.line(wood, 0.105, [0, 1.55, 0], [x, y - 0.23, z]);
          g.ball(shades[j < 6 ? j % 2 : 1 + (j % 2)], x, y, z, 1.18, 1.08, 1.03, 0.2, 0, a, simple ? 5 : 8);
        }
        g.ball(shades[3], 0, 4.58, 0, 1.3, 1, 1.24);
        if (!simple)
          for (let j = 0; j < 25; j++) {
            const a = j * 2.4;
            g.ball(
              shades[2],
              1.91 * Math.sin(a),
              3.18 + rand() * 0.5,
              1.91 * Math.cos(a),
              0.26,
              0.18,
              0.21,
              0.34,
              0,
              a,
              6,
            );
          }
      }
      const tree = g.mesh(nursery, true, false, leaf);
      const { normal, color } = tree.geometry.attributes;
      for (let j = 0; j < normal.count; j++) {
        const f = 0.49 + 0.38 * normal.getY(j) + 0.21 * normal.getX(j);
        color.setXYZ(j, color.getX(j) * f, color.getY(j) * f, color.getZ(j) * f);
      }
      return tree;
    });
  }
  const trees = variant(false),
    far = variant(true);
  const plant = (type, scale) => {
    const i = ['pine', 'birch', 'oak', 'cedar'].indexOf(type);
    const tree = trees[i].clone();
    tree.full = trees[i].geometry;
    tree.coarse = far[i].geometry;
    tree.scale.setScalar(scale);
    return tree;
  };
  plant.light = (level) => leaf.color.setScalar(level);
  return plant;
}

// Grass and flower silhouettes share one wind-deformed instance stream.
export function plantMeadow(scene, height, water) {
  const rand = randomSource(487);
  const pos = [],
    tints = [];
  function triangle(c, a, b, d) {
    pos.push(...a, ...b, ...d);
    const col = new T.Color(c);
    for (const f of [0.55, 0.8, 1.18]) tints.push(col.r * f, col.g * f, col.b * f);
  }
  for (let j = 0; j < 9; j++) {
    const a = j * 2.4,
      x = 0.23 * Math.cos(a),
      z = 0.23 * Math.sin(a);
    triangle(
      j % 2 ? 0xaada42 : 0x62ac3e,
      [x - 0.052, -0.05, z - 0.02],
      [x + 0.052, 0, z + 0.02],
      [x * 1.5, 0.12 + rand() * 0.26, z * 1.5],
    );
  }
  const clock = { value: 0 };
  const mat = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide });
  mat.onBeforeCompile = (s) => {
    s.uniforms.time = clock;
    s.vertexShader =
      'uniform float time;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `
      vec3 transformed = position;
      transformed.x += position.y * .28 * sin(time*2.2 + instanceMatrix[3].x*.91 + instanceMatrix[3].z*.35);
    `,
      );
  };
  const m = new T.Matrix4(),
    col = new T.Color();
  function batch(count, green) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(tints, 3));
    // Spatial tiles give the renderer tight frustum bounds without rebuilding
    // per-blade transforms on CPU as the camera orbits.
    const patches = new Map();
    for (let i = 0; i < count; i++) {
      const x = rand() * 80 - 40,
        z = rand() * 80 - 40;
      if (Math.abs(x + 16) < 1.95 && z > 15.5 && z < 24) continue;
      const meadow = (x + 4) ** 2 + (z + 16) ** 2 < 111;
      if (water(x, z) || CAMPSITES.some((c) => (x - c.x) ** 2 + (z - c.z) ** 2 < (green ? 12 : 17))) continue;
      const onTrail =
        (Math.abs(z - 10) < 1.6 && x > -16 && x < 13) || (Math.abs(x + 9) < 1.3 && z > -16 && z < 10);
      if (!green && !meadow && Math.sin(x * 1.13) + Math.cos(z * 1.35) < 0.48) continue;
      const r = (0.52 + rand() * 0.79) * (onTrail ? 0.3 : 0.83);
      m.makeRotationY(rand() * 6.28)
        .scale(new T.Vector3(r, r, r))
        .setPosition(x, height(x, z), z);
      const key = Math.floor((x + 40) / 10) + 8 * Math.floor((z + 40) / 10);
      if (!patches.has(key)) patches.set(key, []);
      const patch = patches.get(key);
      const tint = green ? 0xffffff : [0xfffbe9, 0xffa996, 0xffdf52][i % 3];
      patch.push(...m.elements, 0.69 + rand() * 0.48, tint);
    }
    for (const tile of patches.values()) {
      const mesh = new T.InstancedMesh(g, mat, tile.length / 18);
      for (let i = 0; i < mesh.count; i++) {
        mesh.setMatrixAt(i, m.fromArray(tile, i * 18));
        mesh.setColorAt(i, col.setHex(tile[i * 18 + 17]).multiplyScalar(tile[i * 18 + 16]));
      }
      scene.add(mesh);
    }
    pos.length = tints.length = 0;
  }
  batch(15400, true);
  {
    const c = 0xffffff;
    for (let i = 0; i < 4; i++) {
      const x = 0.32 * Math.sin(2 * i),
        z = 0.31 * Math.cos(2 * i),
        y = 0.19 + rand() * 0.28;
      triangle(0x4c952e, [x - 0.03, 0, z], [x + 0.03, 0, z], [x, y, z]);
      for (let k = 0; k < 6; k++) {
        const a = (Math.PI * k) / 3,
          b = a + Math.PI / 3;
        const tip = (a) => [x + 0.12 * Math.cos(a), y + 0.058 + 0.07 * Math.sin(a), z + 0.065 * Math.sin(a)];
        triangle(c, [x, y, z], tip(a), tip(b));
        triangle(c, tip(a), tip(b), [
          x + 0.156 * Math.cos(a + 0.52),
          y + 0.074 + 0.089 * Math.sin(a + 0.52),
          z + 0.08 * Math.sin(a + 0.52),
        ]);
      }
      triangle(0xffae22, [x - 0.06, y, z + 0.03], [x + 0.06, y, z + 0.03], [x, y + 0.109, z + 0.03]);
    }
    batch(5490, false);
  }
  return (t, light) => {
    clock.value = t;
    mat.color.setScalar(light);
  };
}

// Two levels per species. Write transform ranges directly into the GPU
// instance streams. No scene traversal, uniform bind or draw per trunk.
export function forest(scene, trees) {
  const groups = new Map();
  for (const { object } of trees) {
    object.updateMatrix();
    for (const geometry of [object.full, object.coarse]) {
      if (!groups.has(geometry)) groups.set(geometry, []);
      groups.get(geometry).push(object);
    }
  }
  const streams = [];
  for (const [geometry, stems] of groups) {
    const mesh = new T.InstancedMesh(geometry, stems[0].material, stems.length);
    mesh.castShadow = true;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    // This stream spans the world. Individual stem bounds are tested once below.
    mesh.frustumCulled = false;
    scene.add(mesh);
    streams.push({ mesh, stems });
  }
  const frustum = new T.Frustum(),
    projection = new T.Matrix4();
  for (const { object } of trees) {
    const center = object.position.clone();
    center.y += 3 * object.scale.y;
    object.bounds = new T.Sphere(center, 4.1 * object.scale.y);
  }
  return (camera, target, span) => {
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(
      projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    );
    for (const { mesh, stems } of streams) {
      let n = 0;
      for (const stem of stems) {
        if (!stem.visible || stem.geometry !== mesh.geometry) continue;
        // Include potential off-screen shadow casters close to the focal point.
        if (stem.position.distanceToSquared(target) < (span + 8) ** 2 || frustum.intersectsSphere(stem.bounds))
          mesh.setMatrixAt(n++, stem.matrix);
      }
      mesh.count = n;
      mesh.visible = n > 0;
      mesh.instanceMatrix.needsUpdate = true;
    }
  };
}
