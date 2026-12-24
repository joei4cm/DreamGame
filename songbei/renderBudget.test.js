import test from 'node:test'
import assert from 'node:assert/strict'
import { streetBudget } from './renderBudget.js'

test('手机在持续慢帧后逐档缩放，短暂停顿或暂停恢复不会来回切换', () => {
  const b = streetBudget(true, false)
  let t = 1
  const ticks = (dt, n) => {
    for (let i = 0; i < n; i++) b.frame((t += dt))
  }
  const ratio = () => b.ratio(430, 932, 3)
  const original = ratio()
  ticks(60, 5)
  ticks(1000, 1)
  ticks(60, 12)
  assert.equal(ratio(), original)
  ticks(60, 4)
  const step = ratio()
  assert.ok(step < original)
  ticks(60, 17)
  assert.ok(ratio() < step)
  ticks(33, 122)
  assert.equal(ratio(), step)
  ticks(33, 121)
  assert.equal(ratio(), original)
})
test('桌面和软件渲染使用稳定分辨率', () => {
  for (const b of [streetBudget(false, false), streetBudget(true, true)]) {
    for (let i = 1; i <= 200; i++) assert.equal(b.frame(i * 80), false)
  }
})
