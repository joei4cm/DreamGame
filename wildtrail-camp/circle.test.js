import test from 'node:test';
import assert from 'node:assert/strict';
import { checkedPose, pose, validSky, invitation, revision } from './src/circle.js';
import { applyBuild } from './src/builder.js';
test('同一版营地只收一个编辑，过期拆除不误删，重试通过时才前进一版', () => {
  const command = { op: 'add', id: '1234acde5678', x: -19, z: 15, rot: 2, type: 'garden' };
  const first = revision([], 0, { rev: 0, command }, applyBuild);
  assert.equal(first.rev, 1);
  const del = { op: 'remove', id: command.id };
  for (const invalid of [
    { command, rev: 1 },
    { command: { ...command, id: 'bbbbbbbbbbbb' }, rev: 1 },
    { command: del, rev: 0 },
    { command: { ...del, id: null }, rev: 1 },
    null,
  ]) {
    assert.equal(revision(first.layout, 1, invalid, applyBuild), null);
  }
  assert.deepEqual(revision(first.layout, 1, { command: del, rev: 1 }, applyBuild), { rev: 2, layout: [] });
  assert.equal(first.layout.length, 1);
});
test('分享链接校验、房主天气边界与位置包隐私', () => {
  const key = 'a3'.repeat(12);
  assert.equal(invitation('https://example.org/game/#camp=' + key), key);
  for (const q of [key, '#camp=0', '#camp=' + key + '#camp=' + key, null]) assert.equal(invitation(q), null);
  const who = { x: 0, z: 1, rotY: 0, moving: true };
  const data = pose(
    { player: who, pet: { ...who, name: '橘宝', type: 'fox' }, photos: ['private'], inv: { food: 2 } },
    true,
  );
  assert.deepEqual(checkedPose({ ...data, slot: 3, inventory: 100 }), data);
  assert.equal(data.photos, undefined);
  assert.equal(data.inv, undefined);
  assert.equal(checkedPose({ ...data, z: Infinity }), undefined);
  assert.equal(checkedPose({ ...data, pet: 'bad' }), undefined);
  const sky = { time: 310, day: 3, weatherIdx: 2, weatherTimer: 1 };
  assert.equal(validSky(sky), true);
  for (const v of [{ time: 1440 }, { weatherIdx: 40 }, { day: 0 }, { weatherTimer: null }])
    assert.equal(validSky({ ...sky, ...v }), false);
});
