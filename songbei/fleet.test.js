import test from 'node:test'
import assert from 'node:assert/strict'
import { begin, changeSeat, restoreStreet } from './town.js'
import { nearestRide, rideName } from './fleet.js'
import { blocked, overlap, tickStreet, walker } from './life.js'
import { lot, switchCar } from './living.js'
import { endChase } from './safety.js'
import { getMotion, drive } from './motion.js'
import { vehicles } from './vehicles.js'
import { roadCar } from './models.js'
import { topSpeed, startRoam } from './garage.js'

function approach(g, b) {
  Object.assign(g, { x: b.x + Math.cos(b.angle) * 1.75, z: b.z - Math.sin(b.angle) * 1.75, drive: false })
  assert.equal(nearestRide(g), b)
}
test('街边停车位不与设施或其他车辆重叠，老档补新车型，重载不加车', () => {
  const g = begin(0)
  delete g.parked
  for (const car of g.traffic) delete car.style
  restoreStreet(g)
  assert.ok(g.parked.length >= 8)
  for (const b of g.parked) {
    assert.equal(blocked(g, b, b), '')
    assert.ok(!overlap(b, walker(g)))
  }
  const plates = g.parked.concat(g.traffic).map((b) => b.plate)
  assert.equal(new Set(plates).size, plates.length)
  restoreStreet(g)
  assert.deepEqual(
    g.parked.concat(g.traffic).map((b) => b.plate),
    plates,
  )
})
test('路边换车，旧车可找回，车损与赃车身份跨存档保留，反复上下车不会加星', () => {
  let g = begin(1)
  startRoam(g)
  g.condition = 73
  const old = { ...g.car }
  const truck = g.parked.find((b) => b.style === 'pickup')
  approach(g, truck)
  assert.ok(changeSeat(g))
  assert.equal(lot(g), 12)
  assert.equal(g.heat, 1)
  assert.ok(g.patrol)
  assert.equal(g.car.plate, truck.plate)
  assert.equal(g.parked.find((b) => b.own === 1).x, old.x)
  assert.equal(g.condition, 100)
  assert.equal(rideName(g), '林场皮卡')
  g.condition = 48
  assert.ok(changeSeat(g))
  g = JSON.parse(JSON.stringify(g))
  restoreStreet(g)
  assert.ok(changeSeat(g))
  assert.equal(g.condition, 48)
  assert.equal(g.heat, 1)
  assert.ok(changeSeat(g))
  const previous = g.parked.find((b) => b.own === 1)
  approach(g, previous)
  assert.ok(changeSeat(g))
  assert.equal(g.condition, 73)
  assert.equal(lot(g), 10)
  assert.equal(g.car.stolen, undefined)
  assert.equal(g.parked.find((b) => b.plate === truck.plate).condition, 48)
  assert.equal(g.heat, 1)
  endChase(g, false)
  g.time += 125
  g.x = 71
  tickStreet(g, 0, () => [])
  assert.ok(!g.parked.some((b) => b.plate === truck.plate))
})
test('接管行驶车辆会移除原车流，巡警扣车后恢复原车，替补车不同牌', () => {
  const g = begin(0)
  g.condition = 56
  const b = g.traffic[0]
  approach(g, b)
  assert.ok(changeSeat(g))
  assert.equal(g.traffic.length, 11)
  assert.ok(!g.traffic.includes(b))
  assert.equal(g.heat, 2)
  assert.equal(g.speed, 0)
  const message = endChase(g, true)
  assert.match(message, /涉案车辆已扣留/)
  assert.equal(g.condition, 56)
  assert.equal(rideName(g), '警车')
  g.time += 13
  tickStreet(g, 0, () => [])
  assert.equal(g.traffic.length, 12)
  assert.ok(g.traffic.every((v) => v.plate !== b.plate))
})
test('车库取车不把偷来的车损记到自有车上，翻越期间不能换乘', () => {
  const g = begin(2)
  const b = g.parked[0]
  approach(g, b)
  getMotion(g).vault = {}
  assert.ok(!changeSeat(g))
  getMotion(g).vault = null
  g.condition = 70
  assert.ok(changeSeat(g))
  g.condition = 21
  assert.ok(!switchCar(g, 0))
  endChase(g, false)
  assert.ok(switchCar(g, 0))
  assert.equal(g.condition, 70)
  assert.ok(!g.parked.some((b) => b.own != null))
})
test('车型转速、起步、侧倾和损坏限速与车体匹配，车模顶点有界', () => {
  const speeds = {},
    shapes = {}
  for (const style of Object.keys(vehicles)) {
    const g = { car: { style, x: 1, z: 2, angle: 0.8, color: 0xc63729 }, speed: 0, angle: 0, condition: 98 }
    const max = topSpeed(g, false, 18)
    for (let i = 0; i < 36; i++) g.angle = drive(g, { gas: 1, turn: 0.46 }, 0.025, max).yaw
    speeds[style] = g.speed
    assert.ok(Math.abs(getMotion(g).roll) > 0)
    assert.ok(getMotion(g).rpm > 1000)
    const parts = []
    roadCar(
      (type, ...params) => parts.push(params),
      () => {},
      g.car,
      true,
      55,
      1,
      false,
      false,
      getMotion(g),
    )
    assert.ok(parts.length > 79 && parts.flat().every(Number.isFinite))
    shapes[style] = Math.max(...parts.map((p) => p[1]))
    g.condition = 30
    assert.equal(topSpeed(g, false, max), 9)
  }
  assert.ok(speeds.coupe > speeds.sedan && speeds.sedan > speeds.pickup && speeds.pickup > speeds.van)
  assert.ok(shapes.van > shapes.pickup && shapes.pickup > shapes.sedan)
})

test('目击者记下车牌，遇警前的原车不会因盗车被挪走', () => {
  const g = begin(0)
  const van = g.parked.find((b) => b.style === 'van')
  approach(g, van)
  Object.assign(g.people[0], { x: g.x + 2, z: g.z, hidden: false })
  const before = { ...g.car }
  assert.ok(changeSeat(g))
  const seen = g.block.history[0].log[0]
  assert.equal(seen.kind, '目击夺车')
  assert.ok(seen.text.endsWith(van.plate))
  assert.equal(g.parked.find((b) => b.own === 0).x, before.x)
})
