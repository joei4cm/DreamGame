import test from 'node:test';
import assert from 'node:assert/strict';
import { Scene, Group } from 'three';
import { getTerrainHeight, isInWater } from './src/world.js';
import { makeTrail, route, trailState, claimCache, followClue } from './src/trails.js';
import { phrasebook } from '../languages/core.mjs';
import { loadRows } from '../languages/build.mjs';

const base = () => ({ player: { x: -16, z: 16.5 }, pet: { bond: 30 }, inv: {} });
test('狐狸起步后向右直走即可发现第一处宝藏，暂停和重载保留进度', () => {
  let s = base();
  const v = trailState(s);
  assert.equal(v.active, false);
  v.active = true;
  for (let i = 0; i < 39; i++) {
    s.player.x += (0.05 * 7.4) / Math.SQRT2;
    s.player.z -= (0.05 * 7.4) / Math.SQRT2;
    followClue(s);
  }
  assert.equal(v.step, 2);
  v.active = false;
  assert.equal(claimCache(s), undefined);
  s = JSON.parse(JSON.stringify(s));
  s.trail.active = true;
  assert.equal(claimCache(s).xp, 30);
  assert.equal(claimCache(s), undefined);
  assert.equal(s.pet.bond, 36);
  assert.equal(s.inv.herb, 1);
});

test('往返寻宝路径可走，不能跳过线索，纪念章只发一次', () => {
  const s = base(),
    v = trailState(s);
  for (let i = 0; i < 12; i++) {
    v.active = true;
    assert.equal(claimCache(s), undefined);
    for (let j = 0; j < 3; j++) {
      const pt = route(v);
      for (let n = 0; n <= 50; n++) {
        const x = s.player.x + ((pt.x - s.player.x) * n) / 50,
          z = s.player.z + ((pt.z - s.player.z) * n) / 50;
        assert.ok(!isInWater(x, z) && getTerrainHeight(x, z) > 0);
      }
      s.player = { x: pt.x, z: pt.z };
      assert.equal(followClue(s), j < 2);
    }
    const result = claimCache(s);
    assert.equal(result.first, i < 3);
    assert.equal(result.xp, i < 3 ? 30 : 15);
  }
  assert.equal(s.pet.bond, 100);
  assert.deepEqual(s.inv, { herb: 4, mushroom: 4, starberry: 4 });
});

test('挖掘、开箱与奖励复用同一组 3D 网格，背包挂章永久显示', () => {
  const s = base(),
    v = trailState(s),
    scene = new Scene(),
    bodyPivot = new Group();
  const draw = makeTrail(scene, { parts: { bodyPivot } });
  v.active = true;
  v.step = 2;
  const point = route(v);
  for (const age of [0, 0.8, 1.4, 1.8, 2.4, 3.4]) {
    draw(v, point, 0.7, age, { point, age, paid: age >= 1.8 });
    scene.updateMatrixWorld();
    scene.traverse((o) => assert.ok(o.matrixWorld.elements.every(Number.isFinite)));
  }
  draw({ active: false, count: 2 }, point, 0.7, 4, null);
  assert.equal(scene.children.length, 1);
  assert.equal(scene.children[0].visible, false);
  assert.deepEqual(
    bodyPivot.children.map((child) => child.visible),
    [true, true, false],
  );
});

test('伙伴寻宝的五种显示语言', () => {
  const book = phrasebook(loadRows('.'));
  for (const code of ['en', 'ja', 'pt', 'es']) {
    book.select(code);
    for (const text of [
      '伙伴寻宝 [T]',
      '🐾 一起挖宝',
      '追踪金色爪印 · 1/2',
      '松脂琥珀 · 风铃草药 +1 · EXP +30',
    ]) {
      assert.notEqual(book.t(text), text);
      if (code !== 'ja') assert.doesNotMatch(book.t(text), /[一-龥]/);
    }
  }
});
