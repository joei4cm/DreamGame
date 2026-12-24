import test from 'node:test'
import assert from 'node:assert/strict'
import { aimPath } from './freeAim.js'
import { advanceArms, exchangeFire, initArms, setSight, fight, statusArms } from './standoff.js'
import { begin } from './town.js'
import { alarm, pursue, dismount } from './safety.js'
import { overlap, taxi, walker } from './life.js'
import { initGear } from './garage.js'

const open = () => true
function play() {
  const g = begin(2)
  Object.assign(g, { x: 0, z: 0, angle: 0, traffic: [], people: [], car: { x: 6, z: 6, angle: 0 } })
  initGear(g)
  initArms(g)
  alarm(g, 1, '街头鸣枪')
  Object.assign(g.patrol, { x: 0, z: 14, arrival: g.time })
  fight(g, 'aim', open)
  return g
}

function rayAt(x, y, z) {
  const origin = { x: 0.78, y: 2.4, z: -6 }
  const direction = { x: x - origin.x, y: y - origin.y, z: z - origin.z }
  return { origin, direction }
}
test('枪口和镜头有视差，射线仍穿过准星，瞄高及瞄偏不会吸附到警员', () => {
  const g = play()
  let path = setSight(g, rayAt(0, 1.34, 14), open)
  assert.equal(path.kind, 'patrol')
  assert.ok(path.z < 14 && Math.abs(path.x) < 0.025)
  path = setSight(g, rayAt(0, 2.6, 14), open)
  assert.equal(path.kind, 'air')
  assert.ok(g.arms.pitch > 0)
  fight(g, 'fire', open)
  assert.equal(g.patrol.health, undefined)
  assert.equal(g.traces.at(-1).hit, false)
  path = setSight(g, rayAt(-1, 1.34, 14), open)
  assert.equal(path.kind, 'air')
  path = setSight(g, rayAt(1, 0.01, 4), open)
  assert.equal(path.kind, 'ground')
  assert.ok(Math.abs(path.y) < 0.001)
  assert.ok(g.arms.pitch < 0)
})
test('镜头越过墙角时枪口仍受墙体遮挡，不会绕墙命中', () => {
  const g = play()
  const building = (x, z) => !(x < 0.33 && z > 1.7 && z < 2.2)
  const path = setSight(g, rayAt(0, 1.23, 14), building)
  assert.equal(path.kind, 'wall')
  assert.ok(Math.abs(path.z - 1.7) < 0.006)
  fight(g, 'fire', building)
  assert.equal(g.patrol.health, undefined)
  assert.equal(g.traces.at(-1).kind, 'wall')
  assert.equal(g.heat, 1)
})
test('二维地图自由射线先命中前车，车辆移开后才能射中巡警，重新辅助后可锁定', () => {
  const g = play()
  g.car = { x: 0, z: 6, angle: Math.PI / 2 }
  const sight = { point: { x: 0, z: 14 } }
  const path = setSight(g, sight, open)
  assert.equal(path.kind, 'car')
  fight(g, 'fire', open)
  assert.equal(g.condition, 91)
  assert.equal(g.patrol.health, undefined)
  g.car.x = 5
  g.time += 0.4
  fight(g, 'fire', open)
  assert.equal(g.patrol.health, 66)
  assert.equal(g.traces.at(-1).damage, 34)
  fight(g, 'aim', open)
  assert.equal(g.arms.free, false)
  assert.equal(statusArms(g, open).target, g.patrol)
  assert.doesNotThrow(() => JSON.stringify(g))
})
test('街坊受惊会记住威胁并逃散，藏身室内不再遮挡', () => {
  const g = play()
  const n = { id: 0, x: 0, z: 5 }
  g.people.push(n)
  setSight(g, { point: { x: 0, z: 12 } }, open)
  fight(g, 'fire', open)
  assert.equal(g.heat, 3)
  assert.ok(n.fleeUntil > g.time && n.threatUntil > g.time)
  assert.equal(g.patrol.health, undefined)
  n.hidden = true
  assert.equal(aimPath(g, { point: { x: 0, z: 14 } }, open, 25).kind, 'patrol')
})
test('射线服从武器距离，不选中射程外或已退场的巡警', () => {
  const g = play()
  const ray = rayAt(0, 1.1, 14)
  assert.equal(aimPath(g, ray, open, 10).kind, 'air')
  g.patrol.restUntil = g.time + 1
  assert.equal(aimPath(g, ray, open, 25).kind, 'air')
  g.patrol.restUntil = 0
  assert.equal(aimPath(g, ray, open, 25).kind, 'patrol')
})
test('矮墙按实际高度挡弹，弹道高过墙面时仍能穿过，停放车辆可受损', () => {
  const g = play()
  g.x = 7
  g.z = -20
  assert.equal(aimPath(g, { point: { x: 11, z: -20, y: 0.34 } }, open, 25).kind, 'wall')
  const van = { style: 'van', angle: 0, x: 14, z: -20, condition: 93 }
  g.parked = [van]
  const p = setSight(g, { point: { x: 14, z: -20 } }, open)
  assert.equal(p.body, van)
  assert.equal(p.kind, 'car')
  fight(g, 'fire', open)
  assert.equal(van.condition, 84)
})
test('巡警还击会被停放汽车拦截，掩体受损而玩家无伤', () => {
  const g = play()
  g.car = { x: 0, z: 6, angle: 0 }
  Object.assign(g.patrol, { hostile: true, aim: { x: g.x, z: g.z, fire: g.time } })
  exchangeFire(g, g.patrol, 14, true, open)
  assert.equal(g.condition, 94)
  assert.equal(g.hp, 100)
  assert.equal(g.traces.at(-1).kind, 'car')
})
test('武装对峙巡警下车留出车体空间，玩家绕车时不会穿回车内', () => {
  const g = play(),
    p = g.patrol
  Object.assign(p, { x: 0, z: 8, angle: Math.PI, cruiser: true })
  pursue(g, 0.025, open)
  assert.equal(p.cruiser, false)
  assert.deepEqual(p.parked, { x: 0, z: 8, angle: Math.PI })
  assert.ok(!overlap(walker(p), taxi(p.parked)))
  g.arms.drawn = false
  g.z = 17
  for (let i = 0; i < 60; i++) {
    g.time += 0.025
    pursue(g, 0.025, open)
    assert.ok(!overlap(walker(p), taxi(p.parked)))
  }
  assert.ok(p.z > 10)
})
test('无安全位置时留在警车，下车时避开单侧墙体', () => {
  const g = play(),
    p = g.patrol
  Object.assign(p, { x: 0, z: 8, angle: Math.PI, cruiser: true })
  assert.equal(
    dismount(g, p, () => false),
    false,
  )
  assert.equal(p.cruiser, true)
  assert.equal(
    dismount(g, p, (x) => x >= 0),
    true,
  )
  assert.ok(p.x >= 0)
  assert.ok(!overlap(walker(p), taxi(p.parked)))
})

test('街头矮墙挡住正面来弹，侧面仍会受伤。蹲下不能隔着墙还击，离开时恢复站姿', () => {
  const g = play(),
    p = g.patrol
  Object.assign(g, { x: 8.66, z: -20 })
  Object.assign(p, { hostile: true, x: 17, z: -20 })
  fight(g, 'duck', open)
  for (let i = 0; i < 10; i++) advanceArms(g, 0.025, open)
  assert.equal(g.arms.duck, 1)
  assert.equal(fight(g, 'fire', open), '先探身再开火')
  assert.equal(g.arms.clips.pistol, 8)
  p.aim = { x: g.x, z: g.z, fire: g.time }
  exchangeFire(g, p, 9, true, open)
  assert.equal(g.traces.at(-1).kind, 'wall')
  assert.equal(g.hp, 100)
  Object.assign(p, { x: 8.7, z: -13, aim: { x: g.x, z: g.z, fire: g.time } })
  exchangeFire(g, p, 7, true, open)
  assert.ok(g.hp < 100)
  g.z = -15
  for (let i = 0; i < 9; i++) advanceArms(g, 0.025, open)
  assert.equal(g.arms.duck, 0)
  assert.equal(g.arms.sheltered, false)
})
test('斜停车辆的侧面可蹲下，探身后可以射击', () => {
  const g = play()
  g.parked = [{ x: 1.2, z: -1.2, angle: Math.PI / 4 }]
  fight(g, 'duck', open)
  assert.ok(g.arms.sheltered)
  advanceArms(g, 0.3, open)
  fight(g, 'duck', open)
  advanceArms(g, 0.3, open)
  fight(g, 'fire', open)
  assert.equal(g.arms.clips.pistol, 7)
})
