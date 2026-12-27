import { test } from 'node:test'
import assert from 'node:assert/strict'
import { sampleDraw, sampleGait, sampleLeap, samplePunch, sampleRecoil } from './gait.js'

test('左右腿按里程交替着地，走跑混合时支撑脚的纵向滑移不超过 3 毫米', () => {
  for (const run of [0, 0.25, 0.5, 0.75, 1]) {
    for (const side of [1, -1]) {
      const step = (side * Math.PI) / 2
      const start = sampleGait(step, run, side)
      assert.ok(start.z > 0.28 && start.armZ < 0)
      assert.ok(sampleGait(step + Math.PI, run, side).armZ > 0.15)
      const planted = []
      for (let i = 2; i <= (run ? 8 : 18); i++) {
        const p = sampleGait(step + (Math.PI * i) / 24, run, side)
        planted.push(p.z + ((1.88 + 1.7 * run) * i) / 48)
      }
      assert.ok(Math.max(...planted) - Math.min(...planted) < 0.003)
      for (let i = -48; i < 48; i++) {
        const a = sampleGait(step + (i * Math.PI) / 24, run, side)
        const b = sampleGait(step + ((i + 48) * Math.PI) / 24, run, side)
        assert.ok(side * a.x > 0.05 && a.y >= 0)
        assert.ok(Math.hypot(a.armX, a.armY, a.armZ) <= 0.583)
        for (const key of Object.keys(a)) assert.ok(Math.abs(a[key] - b[key]) < 1e-9)
      }
    }
  }
})

test('三次出拳到达同一个判定点，转肩时序随动作不同', () => {
  for (const name of ['jab', 'cross', 'hook']) {
    const weights = Array.from({ length: 21 }, (_, i) => samplePunch(name, i / 20))
    assert.equal(weights[9].extension, 1)
    assert.equal(weights[0].extension + weights.at(-1).extension, 0)
    assert.ok(weights.every((p) => Object.values(p).every((k) => k >= 0 && k <= 1)))
  }
  assert.ok(samplePunch('jab', 0.35).turn > samplePunch('hook', 0.35).turn)
  assert.ok(samplePunch('hook', 0.55).turn > samplePunch('jab', 0.55).turn)
})

test('持枪和跨越曲线在边界复位，后坐和收膝时序正确', () => {
  assert.equal(sampleDraw(-0.1), 0)
  assert.equal(sampleDraw(1.1), 1)
  assert.ok(sampleDraw(0.15) < 0.1)
  assert.equal(sampleRecoil(0), 0)
  assert.equal(sampleRecoil(0.2), 1)
  assert.equal(sampleRecoil(1), 0)
  assert.ok(sampleLeap(0.25).front > 0.98 && sampleLeap(0.25).back < 0.1)
  assert.ok(sampleLeap(0.6).back > 0.98 && sampleLeap(0.6).front < 0.6)
  assert.deepEqual(sampleLeap(1), { front: 0, back: 0 })
})

test('支撑脚离地后连续往后，再随抬膝向前，鞋跟不会突然反向滑步', () => {
  for (const side of [-1, 1])
    for (const run of [0, 1]) {
      const z = Array.from(
        { length: 48 },
        (_, i) => sampleGait((side * Math.PI) / 2 + (i * Math.PI) / 24, run, side).z,
      )
      const start = run ? 8 : 18
      const end = run ? 23 : 30
      for (let i = start + 1; i <= end; i++) assert.ok(z[i] <= z[i - 1] + 0.001)
      for (let i = end + 1; i <= 43; i++) assert.ok(z[i] >= z[i - 1] - 0.004)
    }
})
