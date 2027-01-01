import assert from 'node:assert/strict'
import test from 'node:test'
import { person, statureOf } from './models.js'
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
