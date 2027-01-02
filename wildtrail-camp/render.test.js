import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DirectionalLight,
  LessEqualCompare,
  LinearFilter,
  Matrix4,
  MeshStandardMaterial,
  ShaderLib,
} from 'three';
import { filterGroundShadows } from './src/softSun.js';
import { createCampSite, createCollectibleMesh } from './src/models.js';
import { CAMPSITES } from './src/data.js';

test('地面阴影使用同一光源的可比较深度纹理，物体仍可读原有颜色贴图', () => {
  const { shadow } = new DirectionalLight();
  shadow.mapSize.set(1024, 1024);
  const ground = new MeshStandardMaterial();
  filterGroundShadows(shadow, ground);
  const shader = { uniforms: {}, fragmentShader: ShaderLib.standard.fragmentShader };
  ground.onBeforeCompile(shader);
  const { depthTexture, texture } = shadow.map;
  assert.notEqual(depthTexture, texture);
  assert.equal(depthTexture.compareFunction, LessEqualCompare);
  assert.equal(depthTexture.minFilter, LinearFilter);
  assert.equal(depthTexture.magFilter, LinearFilter);
  assert.equal(shader.uniforms.sunDepth.value, depthTexture);
  assert.match(shader.fragmentShader, /sunFactor\( directionalLightShadow/);
  assert.equal(shader.fragmentShader.match(/texture\(sunDepth/g).length, 4);
  assert.doesNotMatch(shader.fragmentShader, /getShadow\( directionalShadowMap/);
  shadow.dispose();
});

test('线性深度比较按原权重覆盖四个相邻纹素，包括半纹素边界', () => {
  // Each axis is separable. Check every binary depth outcome on that axis.
  for (let i = 0; i <= 64; i++) {
    const f = i / 64,
      a = 2 - f,
      b = 1 + f;
    for (let mask = 0; mask < 16; mask++) {
      const [p, q, r, s] = [0, 1, 2, 3].map((bit) => (mask >> bit) & 1);
      const left = q + (p - q) * ((1 - f) / a);
      const right = r + (s - r) * (f / b);
      assert.ok(Math.abs(a * left + b * right - ((1 - f) * p + q + r + f * s)) < 1e-12);
    }
  }
});

test('一处营火保留九块石头、三根木柴和三脚架，火焰独立运动', () => {
  const { group, flameInner, flameOuter } = createCampSite(CAMPSITES[0]);
  const batches = [];
  group.traverse((o) => {
    if (o.isInstancedMesh) batches.push(o);
  });
  assert.deepEqual(
    batches.map((o) => o.count),
    [9, 3, 3],
  );
  assert.ok(batches.every((o) => o.castShadow));
  for (let i = 0; i < 9; i++) {
    const m = new Matrix4();
    batches[0].getMatrixAt(i, m);
    const [x, y, z] = m.elements.slice(12, 15);
    assert.ok(Math.abs(Math.hypot(x, z) - 0.82) < 1e-6 && Math.abs(y - 0.14) < 1e-6);
  }
  assert.ok(flameInner.isMesh && flameOuter.isMesh && flameInner !== flameOuter);
});

test('每组采集物独立显示与拾取，果实不投影，木柴和草叶投影', () => {
  for (const [type, count] of [
    ['berry', 3],
    ['wood', 3],
    ['herb', 4],
  ]) {
    const item = createCollectibleMesh(type);
    const cluster = item.children.find((o) => o.isInstancedMesh);
    assert.equal(cluster.count, count);
    assert.equal(cluster.castShadow, type !== 'berry');
    const other = createCollectibleMesh(type);
    item.visible = false;
    assert.equal(other.visible, true);
    assert.equal(cluster.parent, item);
  }
});
