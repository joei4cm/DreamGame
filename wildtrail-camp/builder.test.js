import test from 'node:test';
import assert from 'node:assert/strict';
import { applyBuild, validLayout, buildLocally, benefit } from './src/builder.js';
import { makeFurniture } from './src/furniture.js';
import { Box3 } from 'three';
import { phrasebook } from '../languages/core.mjs';
import { loadRows } from '../languages/build.mjs';
import { CAMPSITES } from './src/data.js';

const q = { op: 'add', id: 'a00000000000', x: -19, z: 15, type: 'garden', rot: 2 };
test('旧档直接建造；移动不扣费，拆除一次退还，重复指令不刷材料', () => {
  const s = { inv: { wood: 1 } };
  assert.equal(buildLocally(s, q), true);
  assert.equal(s.inv.wood, 0);
  assert.equal(buildLocally(s, { ...q, id: 'ff0000000000', x: -16, z: 7 }), false);
  assert.equal(buildLocally(s, { ...q, op: 'move', rot: 0, x: -16, z: 7 }), true);
  const t = JSON.parse(JSON.stringify(s));
  assert.equal(validLayout(t.campBuild), true);
  assert.equal(t.campBuild[0].rot, 0);
  assert.equal(buildLocally(t, { ...q, op: 'remove', type: 'light' }), true);
  assert.equal(t.inv.wood, 1);
  assert.equal(buildLocally(t, { ...q, op: 'remove' }), false);
  assert.equal(t.inv.wood, 1);
});
test('主机拒绝无效指令、非法布局、重叠、营火和寻宝线索', () => {
  const list = applyBuild([], q);
  assert.equal(validLayout(list), true);
  assert.equal(validLayout([q]), false);
  for (const bad of [null, [null], {}, list.concat(list), new Array(2), Array(25).fill(list[0])])
    assert.equal(validLayout(bad), false);
  for (const a of [
    { op: 'warp' },
    { op: 'remove' },
    { op: 'move' },
    { id: [q.id] },
    { type: '__proto__' },
    { type: 'constructor' },
    { x: '-19' },
    { z: NaN },
    { x: 1e6 },
    { x: -19.34 },
    { rot: 8 },
    { x: -15, z: 13 },
    { x: -12.5, z: 13 },
    { x: -18, z: 11 },
  ]) {
    assert.equal(applyBuild([], { ...q, ...a }), null, JSON.stringify(a));
  }
  assert.equal(applyBuild(list, { ...q, z: 16, id: '010203040506' }), null);
  assert.equal(applyBuild(list, { ...q, op: 'move', type: 'light' }), null);
  assert.deepEqual(list, applyBuild([], q));
});
test('三个营地均可摆放四种不同家具，每件模型至多两次绘制', () => {
  const types = ['garden', 'light', 'bed', 'stall'];
  for (const c of CAMPSITES) {
    let layout = [];
    for (const type of types) {
      let next;
      for (let i = 0; i < 169 && !next; i++) {
        next = applyBuild(layout, {
          ...q,
          type,
          id: String(layout.length).repeat(12),
          x: c.x + (i % 13) - 6,
          z: c.z + Math.floor(i / 13) - 6,
        });
      }
      assert.ok(next, type);
      layout = next;
    }
    assert.equal(validLayout(layout), true);
  }
  for (const type of types) {
    const m = makeFurniture(type);
    assert.ok(m.children.length <= 2);
    const bounds = new Box3().setFromObject(m);
    assert.ok(bounds.max.y > 0.5 && bounds.max.y < 3);
    assert.ok(bounds.min.y < 0.1);
    assert.equal(makeFurniture(type).children[0].geometry, m.children[0].geometry);
  }
});
test('每日奖励按类型限领，星光灯架限夜晚', () => {
  const s = { inv: {}, day: 1, time: 600, pet: { energy: 2 } };
  benefit(s, q);
  benefit(s, { ...q, id: '000001000001' });
  assert.equal(s.inv.herb, 1);
  benefit(s, { type: 'bed' });
  assert.equal(s.pet.energy, 100);
  benefit(s, { type: 'stall' });
  assert.equal(s.inv.roastBerry, 1);
  benefit(s, { type: 'light' });
  assert.equal(s.inv.starberry, undefined);
  s.time = 1260;
  benefit(s, { type: 'light' });
  assert.equal(s.inv.starberry, 1);
  s.day++;
  benefit(s, q);
  assert.equal(s.inv.herb, 2);
});
test('建造五语文案', () => {
  const book = phrasebook(loadRows('.'));
  for (const code of ['en', 'ja', 'pt', 'es']) {
    book.select(code);
    for (const s of [
      '布置营地 (B)',
      '🔨 建造',
      '点地面预览，点设施编辑 · 采收香草',
      '伙伴软床',
      '确认拆除',
      '星光灯架',
      '果酱小铺',
      '建好啦，靠近使用',
    ]) {
      assert.notEqual(book.t(s), s);
      if (code !== 'ja') assert.doesNotMatch(book.t(s), /[一-龥]/);
    }
  }
});
