import assert from 'node:assert/strict'
import test from 'node:test'
import { getMotion, stride, stepPose, resetMotion } from './motion.js'
import { person } from './models.js'

function street() {
  return { block: {}, hp: 100, x: 0, z: 0, angle: 0, time: 0 }
}

function move(g, dt, stick, yaw, run) {
  const { dx, dz } = stride(g, Math.sin(yaw) * stick, Math.cos(yaw) * stick, dt, { run }, false)
  g.x += dx * dt
  g.z += dz * dt
  g.time += dt
  if (dx || dz) g.angle = Math.atan2(dx, dz)
  stepPose(g, Math.hypot(dx, dz) * dt, dt, true)
}

// Capture both horizontal axes after the character's scale and world
// transform. Comparing the source animation alone misses sideways drift.
test('支撑靴与雪地脚印对齐，慢推摇杆、弧线走跑时脚底不横滑', () => {
  for (const [role, stick, yaw, run] of [
    [0, 1, 0, false],
    [1, 0.23, 0, false],
    [2, 1, 1.3, false],
    [0, 1, 2.3, true],
  ]) {
    const g = street(),
      m = getMotion(g)
    let samples = 0
    for (let j = 0; j < 360; j++) {
      move(g, 1 / 120, stick, (yaw * j) / 120, run)
      if (g.time < 1 || !m.sole) continue
      const t = (m.phase - m.sole.strike) / (Math.PI * 2)
      if (t < 0.065 || t > (run ? 0.13 : 0.3)) continue
      const boots = []
      person(
        (name, x, y, z) => {
          if (name === 'boot') boots.push({ x, y, z })
        },
        g.x,
        g.z,
        m.heading,
        role,
        m.phase,
        g.time,
        true,
        { run: m.pace },
        false,
        0,
        null,
        false,
        g,
      )
      const boot = boots[m.sole.side === 1 ? 1 : 0]
      const drift = Math.hypot(boot.x - m.sole.x, boot.z - m.sole.z)
      assert.ok(drift < 0.002, [role, stick, yaw, t, drift].join(','))
      assert.ok(boot.y >= 0 && boot.y < 0.001)
      samples++
    }
    assert.ok(samples > 30)
  }
})

test('急停时继续回正，停止、跳起、冰面滑行及重置均解除支撑点', () => {
  const g = street(),
    m = getMotion(g)
  for (let i = 0; i < 45; i++) move(g, 1 / 60, 1, 0, false)
  assert.ok(m.sole)
  g.angle = 0.82
  stepPose(g, 0, 1 / 60, true)
  assert.ok(m.heading > 0 && m.heading < 0.3)
  for (let i = 0; i < 60; i++) stepPose(g, 0, 1 / 60, true)
  assert.equal(m.sole, null)
  for (const mode of ['jump', 'skate', 'reset']) {
    g.z = 0
    m.height = 0
    m.phase = Math.PI / 2 - 0.01
    stepPose(g, 0.03, 1 / 60, true)
    assert.ok(m.sole)
    if (mode === 'jump') m.height = 0.1
    if (mode === 'skate') g.z = 134
    if (mode === 'reset') resetMotion(g)
    else stepPose(g, 0.02, 1 / 60, true)
    assert.ok(!getMotion(g).sole)
  }
})
