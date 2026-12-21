import assert from 'node:assert/strict'
import test from 'node:test'
import { drive, getMotion, bump } from './motion.js'
import { begin, changeSeat, update } from './town.js'
import { initGear } from './garage.js'
import { initArms } from './standoff.js'
import { person } from './models.js'

function road(role = 1) {
  const g = begin(role)
  initGear(g)
  initArms(g)
  g.traffic = []
  g.people = []
  return g
}
test('步行、冲刺和持枪移动速度独立，按住跳跃只起跳一次', () => {
  const speeds = [0, 1, 2].map((i) => {
    const g = road(0)
    g.arms = { ...g.arms, drawn: i === 2 }
    update(g, 0, 1, 0.57, false, { run: i > 0 })
    return g.z
  })
  assert.ok(speeds[1] > speeds[0] * 1.8 && speeds[0] > speeds[2], String(speeds))
  const g = road(0),
    m = getMotion(g)
  const jump = (dt) => update(g, 0, 0, dt, false, { jump: true })
  jump(0.3)
  assert.ok(m.height > 0.85 && m.height < 1)
  jump(0.8)
  assert.equal(m.takeoff, 1)
  assert.equal(m.height, 0)
  assert.equal(m.touchdown, 1)
  update(g, 0, 0, 0.15, false, {})
  jump(0.2)
  assert.equal(m.takeoff, 2)
})
test('急转拉手刹保留横向滑移，碰撞清除惯性', () => {
  function steer(brake, sky = '晴') {
    const g = { speed: 18, angle: 0 }
    for (let i = 0; i < 12; i++) g.angle = drive(g, { gas: 1, turn: 1, brake }, 0.025, 18, sky).yaw
    return g
  }
  const g = steer(true),
    m = getMotion(g)
  assert.ok(g.speed < 10 && g.angle < 0)
  assert.ok(m.slip > getMotion(steer(false)).slip + 2)
  assert.ok(steer(true, '雷雨').speed > g.speed)
  bump(g)
  assert.equal(g.speed, 0)
  assert.equal(m.slip, 0)
  assert.equal(m.yawRate, 0)
  assert.ok(m.impact > 0)
})
test('从老城驶过新路口，刹停后下车没有车速残留', () => {
  const g = road()
  Object.assign(g, { x: 76, z: 0, angle: Math.PI / 2, speed: 12 })
  update(g, 0, 0, 0.55, false, { gas: 1, turn: 0 })
  assert.ok(g.x > 82 && g.speed > 12)
  update(g, 0, 0, 0.95, false, { brake: true })
  assert.equal(g.speed, 0)
  assert.ok(changeSeat(g))
  const { x, z } = g
  update(g, 0, 0, 0.5, false, {})
  assert.equal(g.x, x)
  assert.equal(g.z, z)
  assert.ok(Math.hypot(g.car.x - x, g.car.z - z) < 2.1)
})
test('举枪、后坐、换弹、负伤及腾空的骨架矩阵值均有效', () => {
  const g = road(0)
  function rig(arms, height) {
    g.arms = arms
    getMotion(g).height = height
    const parts = []
    person(
      (type, ...p) => {
        if (type !== 'shade') parts.push(p)
      },
      0,
      0,
      0.4,
      0,
      1.4,
      1,
      true,
      1,
      true,
      0,
      null,
      false,
      g,
    )
    assert.ok(parts.length > 20 && parts.flat().every(Number.isFinite))
    return Math.max(...parts.map((p) => p[1]))
  }
  const aimed = { drawn: true, kick: 0.5, vest: true, long: true }
  assert.ok(rig(aimed, 0.91) > rig(aimed, 0) + 0.7)
  assert.ok(rig({ down: true }, 0) < rig({ ...aimed, reload: 0.5 }, 0))
})
