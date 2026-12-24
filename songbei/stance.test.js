import test from 'node:test'
import assert from 'node:assert/strict'
import { getMotion, stepPose } from './motion.js'
import { person } from './models.js'
import { holds } from './handRig.js'
import { stepDistance, shoulderKick } from './stance.js'

function pose(actor, step, motion, role = 0, time = 0) {
  const parts = []
  person(
    (name, ...args) => parts.push({ name, p: args.slice(0, 3), color: args[6], angles: args.slice(7) }),
    0,
    0,
    0,
    role,
    step,
    time,
    true,
    motion,
    false,
    0,
    null,
    false,
    actor,
  )
  return (name) => parts.filter((x) => x.name === name)
}
const gap = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]))
test('不同体型下向侧方、斜后方和正后方瞄准移动，支撑靴在路面上不会横滑', () => {
  for (const strafe of [Math.PI / 2, -Math.PI / 2, Math.PI, 0.67 * Math.PI, -0.75 * Math.PI]) {
    for (const s of [-1, 1]) {
      const g = { block: {}, z: 0, arms: { angle: 0, drawn: true } },
        m = getMotion(g)
      m.vx = Math.sin(strafe) * 2.5
      m.vz = Math.cos(strafe) * 2.5
      m.pace = 1
      m.phase = (Math.PI * s) / 2
      let last
      for (let i = 1; i <= 13; i++) {
        const travel = stepDistance(0, strafe) / 24
        stepPose(g, travel, travel / 2.5, true)
        const boots = pose(g, m.phase, m.pace, 1)('boot')
        const [x, , z] = boots[s > 0 ? 1 : 0].p
        const contact = [x + i * travel * Math.sin(strafe), z + i * travel * Math.cos(strafe)]
        if (last) assert.ok(gap(last, contact) < 0.001, [strafe, s, i, last, contact].join(','))
        last = contact
        assert.ok(boots[1].p[0] - boots[0].p[0] > 0.14)
      }
    }
  }
})
test('掩体动作降低眼睛和枪身，脚跟高度保持不变', () => {
  const actor = { arms: { drawn: true } }
  const up = pose(actor, 0, { run: 0, crouch: 0 }),
    down = pose(actor, 0, { run: 0, crouch: 1 })
  for (const name of ['visageM', 'gripL', 'fistR']) {
    const drop = up(name)[0].p[1] - down(name)[0].p[1]
    assert.ok(drop > 0.42 && drop < 0.6, name + ' ' + drop)
  }
  for (let i = 0; i < 2; i++) assert.equal(up('boot')[i].p[1], down('boot')[i].p[1])
})
test('装填过程中枪身、枪托和手掌均随同一个关节移动，换弹手先到腰带再送弹', () => {
  for (const long of [false, true]) {
    const at = (t) => holds(() => {}, { long, reload: t, pitch: 0.23 }, 1, 0, 0, 0, 0.12, 0)
    const base = at(0)
    assert.ok(at(0.39).support.wrist[1] < base.support.wrist[1] - 0.19)
    assert.ok(at(0.817).support.wrist[1] > at(0.39).support.wrist[1] + 0.095)
    let last = base
    for (let i = 1; i <= 100; i++) {
      const now = at(i / 100)
      for (const hand of ['grip', 'support']) assert.ok(gap(now[hand].wrist, last[hand].wrist) < 0.055)
      last = now
    }
    assert.ok(gap(last.grip.wrist, base.grip.wrist) < 0.001)
    assert.ok(gap(last.support.wrist, base.support.wrist) < 0.001)
  }
  assert.ok(shoulderKick(0.58) > 0.97)
  assert.equal(shoulderKick(1), 0)
  assert.equal(shoulderKick(0), 0)
})
test('负重行走时纸箱随手部上下起伏，左右手固定在同一处接触点', () => {
  let lock
  const y = []
  for (let i = 0; i < 48; i++) {
    const body = pose(null, (i * Math.PI) / 24, { run: 1, gesture: 'carry' }, 1, i / 50)
    const box = body('round').find((p) => p.color === 0xa6703b).p
    const palm = body('restL')[0].p
    y.push(box[1])
    lock ??= gap(box, palm)
    assert.ok(Math.abs(lock - gap(box, palm)) < 0.0004)
  }
  assert.ok(Math.max(...y) - Math.min(...y) > 0.012)
})
test('松开摇杆后，侧移方向保持到双脚收回，起步和刹停重心相反', () => {
  const g = { block: {}, z: 0, arms: { angle: 0, drawn: true } },
    m = getMotion(g)
  m.vx = 2.3
  stepPose(g, 0.0575, 0.025, true)
  assert.ok(m.sideLean > 0)
  for (let i = 0; i < 15; i++) stepPose(g, 0.0575, 0.025, true)
  m.vx = 0
  stepPose(g, 0, 0.025, true)
  assert.equal(m.strafe, Math.PI / 2)
  assert.ok(m.sideLean < 0)
  for (let i = 0; i < 36; i++) stepPose(g, 0, 0.025, true)
  assert.equal(m.pace, 0)
  assert.ok(Math.abs(m.sideLean) < 0.00001)
})
