import test from 'node:test';
import assert from 'node:assert/strict';
import { displayBudget } from './src/display.js';
test('小屏持续慢帧才降低渲染预算，快速恢复需稳定一段时间', () => {
  const b = displayBudget(true),
    ratio = () => b.ratio(390, 844, 3);
  assert.ok(ratio() > 1.7);
  const original = ratio();
  for (const ms of [41, 56, 750, 500, 16, 16, NaN]) b.observe(ms);
  assert.equal(ratio(), original);
  for (let i = 0; i < 30; i++) b.observe(60);
  assert.equal(ratio(), 1);
  for (let i = 0; i < 104; i++) b.observe(16.6);
  assert.equal(ratio(), 1);
  b.observe(16.6);
  assert.ok(ratio() > 1);
  assert.equal(b.ratio(844, 390, 3), ratio());
  assert.equal(b.ratio(1600, 2000, 3), 0.8);
});
test('不因慢帧降低桌面画质，也不在低分屏超采样', () => {
  const b = displayBudget(false);
  for (let n = 0; n < 200; n++) assert.equal(b.observe(47), false);
  assert.equal(b.ratio(1440, 900, 2), 2);
  assert.equal(displayBudget(true).ratio(320, 650, 1), 1);
});
