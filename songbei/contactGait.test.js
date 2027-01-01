import assert from 'node:assert/strict'
import test from 'node:test'
import { person, statureOf } from './models.js'
import { rigs } from './performance.js'
import { humanShapes } from './humanSculpt.js'
import { pedestrianStride, getMotion } from './motion.js'

// Capture exactly the pose submitted to the skinned street models.
function body(role, angle, sprint, time) {
  const shapes = new Set()
  let pose
  const put = (name) => shapes.add(name)
  put.fit = () => (p) => (pose = p)
  person(put, 0, 0, 0, role, angle, time, true, { run: 1, sprint })
  return { pose, shapes }
}

test('三名主角走、跑、换步时双膝伸展连续，后脚跟在重心移走时抬起', () => {
  for (let role = 0; role < 3; role++)
    for (const run of [0, 0.5, 1]) {
      const frames = Array.from(
        { length: 193 },
        (_, i) => body(role, Math.PI / 2 + (i * Math.PI) / 96, run, i / 192).pose.sides,
      )
      if (!run) assert.ok(frames[88][1].foot.heel[1] > 0.065)
      for (const s of [0, 1])
        for (let i = 2; i < frames.length; i++) {
          const z = (at) => frames[at][s].knee[2]
          const jolt = Math.abs(z(i) - 2 * z(i - 1) + z(i - 2))
          assert.ok(jolt < 0.015, [role, run, s, i, jolt].join(','))
        }
    }
})

test('街上不同身高的路人支撑靴按实际路程锁定', () => {
  for (const variant of [2, 5, 8, 11]) {
    const n = { step: 0 }
    const scale = statureOf(variant)
    const gait = getMotion(n)
    Object.assign(gait, { pace: 1, phase: Math.PI / 2, at: 0, lastStep: 0 })
    const track = []
    for (let i = 1; i < 17; i++) {
      n.step += (0.94 * scale) / 24
      pedestrianStride(n, i / 36, scale)
      person(
        (type, x, y, z) => {
          if (type === 'boot' && x > 0) track.push(z)
        },
        0,
        n.step,
        0,
        4,
        gait.phase,
        i / 36,
        true,
        { run: gait.pace, stride: gait.pace, strideScale: scale, sprint: gait.run },
        false,
        variant,
      )
    }
    assert.equal(track.length, 16)
    assert.ok(Math.max(...track) - Math.min(...track) < 0.003)
  }
})

test('司机扫描外套沿肩线收拢毛领，保留原版冬衣的独立轮廓', () => {
  const { shapes } = body(1, 0, 0, 0)
  assert.ok(shapes.has('shearlingScan') && !shapes.has('shearling'))
  const edge = (shape) => {
    shape.computeBoundingBox()
    return shape.boundingBox.max.z
  }
  assert.ok(edge(humanShapes.shearlingScan) < edge(humanShapes.shearling) - 0.035)
})

function reaction(role, brace, landing = 0, extra = {}, motion = {}) {
  let pose
  const actor = { block: {}, z: 0, ...extra }
  Object.assign(getMotion(actor), { brace, landing, ...motion })
  const shapes = new Set()
  const put = (name) => shapes.add(name)
  put.fit = () => (p) => (pose = p)
  person(put, 0, 0, 0, role, 1, 1, true, { run: 0 }, false, 0, null, false, actor)
  return { pose, shapes }
}

test('三名主角冲墙抬掌、缩肩后回落，落地张臂屈膝，瞄准和格斗优先', () => {
  for (const role of [0, 1, 2]) {
    const still = reaction(role, 0).pose
    const { pose: impact, shapes } = reaction(role, 1)
    assert.ok(shapes.has('spreadL') && shapes.has('spreadR'))
    const landing = reaction(role, 0, 0.5).pose
    for (const i of [0, 1]) {
      const arm = impact.sides[i]
      assert.ok(arm.wrist[1] > 1.24 && arm.wrist[2] > 0.39)
      assert.ok(arm.shoulder[1] - impact.body[1] > still.sides[i].shoulder[1] - still.body[1] + 0.02)
      assert.ok(Math.abs(landing.sides[i].wrist[0]) > 0.4 && landing.body[1] < still.body[1] - 0.11)
    }
    for (const extra of [{ arms: { drawn: true } }, { brawl: { move: 'jab', phase: 0.3, side: 1 } }]) {
      assert.deepEqual(reaction(role, 1, 0, extra), reaction(role, 0, 0, extra))
    }
  }
})

test('三种体型在走跑切换时保持各自的上臂和前臂长度', () => {
  const gap = (a, b) => Math.hypot(...a.map((x, i) => x - b[i]))
  for (let role = 0; role < 3; role++) {
    for (let i = 0; i <= 30; i++) {
      const { pose } = body(role, i * 0.3, i / 30, i / 15)
      for (const { shoulder, elbow, wrist } of pose.sides) {
        assert.ok(Math.abs(gap(shoulder, elbow) - rigs[role][1]) < 0.00001)
        assert.ok(Math.abs(gap(elbow, wrist) - rigs[role][2]) < 0.00001)
      }
    }
  }
})

test('触墙第一帧不跳姿，落地屈膝幅度随冲击速度变化', () => {
  const catchAt = (time) => reaction(1, 1, 0, { time }, { bracedAt: 1 }).pose.sides[1].wrist[1]
  assert.equal(catchAt(1), reaction(1, 0).pose.sides[1].wrist[1])
  assert.ok(catchAt(1) < catchAt(1.03) && catchAt(1.03) < catchAt(1.07))
  const height = (strike) => reaction(1, 0, 0.5, {}, { strike }).pose.body[1]
  assert.ok(height(0.2) > height(1) + 0.05)
})
