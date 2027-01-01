import assert from 'node:assert/strict'
import test from 'node:test'
import { begin, update } from './town.js'
import { initGear, startRoam } from './garage.js'
import { blocked, taxi } from './life.js'
import { drive, getMotion } from './motion.js'
import { loadPhysics, physicsEngine } from './physics.js'

const R = await loadPhysics()
function street(fields) {
  const g = begin(1)
  initGear(g)
  startRoam(g)
  Object.assign(g, { traffic: [], parked: [], people: [], runup: 6 }, fields)
  Object.assign(g.car, { x: g.x, z: g.z, angle: g.angle })
  return g
}

test('Rapier 主循环积分快转、手刹侧滑和松手回正，不把横摆写入存档', () => {
  assert.equal(physicsEngine(), R)
  const g = street({ x: 0, z: -30, angle: 0, speed: 18 })
  update(g, 0, 0, 0.3, false, { turn: 1, brake: true })
  const m = getMotion(g)
  assert.ok(m.roadYaw < -1 && m.slip > 2 && m.slideRecovery > 0)
  const snapshot = JSON.parse(JSON.stringify(g))
  assert.equal(getMotion(snapshot).slip, 0)
  update(g, 0, 0, 0.05, false, { gas: 0.6 })
  assert.ok(m.slideRecovery > 0 && m.slideRecovery < 1)
  update(g, 0, 0, 0.5, false, { gas: 0.6 })
  assert.equal(m.slideRecovery, 0)
  assert.ok(Math.abs(m.roadYaw) < 0.001 && Math.abs(m.slip) < 0.001)
  assert.ok(g.speed > 7 && !blocked(g, taxi(g)))
})

test('Rapier 车辆偏心碰撞产生对称的车头偏转及车损，逆向倒车可离开', () => {
  const readings = []
  for (const x of [-1.6, 1.6]) {
    const b = { ...taxi({ x, z: 4.65 }), style: 'van', condition: 100 }
    const g = street({ x: 0, z: 0, angle: 0, speed: 14, parked: [b] })
    update(g, 0, 0, 0.025, false, {})
    const m = getMotion(g)
    assert.equal(m.contactSolver, 'rapier')
    assert.ok(g.condition < 100 && b.condition < 100 && Math.abs(m.spin) > 1)
    readings.push([m.spin, g.condition, b.condition])
    update(g, 0, 0, 0.75, false, { gas: -1 })
    assert.ok(g.speed < 0 && !blocked(g, taxi(g)))
  }
  assert.ok(Math.abs(readings[0][0] + readings[1][0]) < 0.01)
  assert.deepEqual(readings[0].slice(1), readings[1].slice(1))
})

test('Rapier 擦墙保留切向速度并产生回正力矩，避免靠墙卡死', () => {
  const g = street({ x: 7.32, z: -22, speed: 10, angle: 0.22 })
  let grazed = false
  for (let i = 0; i < 20; i++) {
    update(g, 0, 0, 0.025, false, { gas: 1 })
    const m = getMotion(g)
    if (m.crash?.material === 'stone' && m.spin < -0.02) grazed = true
    assert.ok(!blocked(g, taxi(g)))
  }
  assert.ok(grazed && g.z > -17 && g.speed > 9)
  assert.equal(g.condition, 100)
})

test('连续切换车辆时前后桥独立，40 与 100 Hz 漂移恢复路径接近', () => {
  const runs = []
  for (const hz of [40, 100]) {
    const car = { angle: 0, speed: 18, x: 0, z: 0, car: { style: 'sedan' } }
    const pickup = { angle: Math.PI, speed: 8, x: 0, z: 4, car: { style: 'pickup' } }
    for (let i = 0; i < hz; i++) {
      const { dx, dz, yaw } = drive(
        car,
        i < hz * 0.3 ? { turn: 1, brake: true } : { gas: 0.6 },
        1 / hz,
        19,
        '雪',
      )
      car.x += dx / hz
      car.z += dz / hz
      car.angle = yaw
      const reverse = drive(pickup, { gas: 0.4 }, 1 / hz, 18)
      assert.ok(Math.abs(reverse.dx) < 0.0001 && reverse.dz < 0)
    }
    runs.push(car)
  }
  assert.ok(Math.hypot(runs[0].x - runs[1].x, runs[0].z - runs[1].z) < 0.2)
})
