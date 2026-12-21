import { test } from 'node:test'
import assert from 'node:assert/strict'
import { begin, update, walkable } from './town.js'
import { initGear, startRoam } from './garage.js'
import { blocked, taxi, overlap } from './life.js'
import { drive, getMotion } from './motion.js'

function approach({ driver = 'wagon', other = 'sedan', speed = 10, target = 0, x = 0, runup = 7 } = {}) {
  const g = begin(1)
  initGear(g)
  startRoam(g)
  Object.assign(g, { x: 0, z: 0, angle: 0, speed, runup, people: [], traffic: [], parked: [] })
  Object.assign(g.car, { x: 0, z: 0, angle: 0, style: driver })
  const b = {
    ...taxi({ x, z: 4.65, angle: target < 0 ? Math.PI : 0 }),
    horizontal: false,
    dir: Math.sign(target),
    lane: x,
    speed: Math.abs(target),
    condition: 100,
    style: other,
  }
  const list = target ? g.traffic : g.parked
  list.push(b)
  const advance = (input = {}, dt = 0.025) => {
    update(g, 0, 0, dt, false, input)
    assert.ok(walkable(g.x, g.z, true) && !blocked(g, taxi(g)))
    assert.ok(walkable(b.x, b.z, true) && !blocked(g, b, b))
  }
  advance()
  return { g, b, advance, event: getMotion(g).crash }
}
test('并排斜停的车身应当按自身宽度留出间隙，旋转整个场景不影响判断', () => {
  for (const angle of [0, 0.18, Math.PI / 4, 1, 1.95, -2.3]) {
    const a = taxi({ x: 0, z: 0, angle })
    for (const gap of [2.02, 2.06]) {
      const b = taxi({ x: Math.cos(angle) * gap, z: -Math.sin(angle) * gap, angle })
      assert.equal(overlap(a, b), gap < 2.04)
    }
  }
})

test('同样车速，慢追尾、撞停放车辆和迎面来车的车损和冲击不同', () => {
  const tail = approach({ target: 7 })
  const parked = approach()
  const head = approach({ target: -7 })
  assert.equal(tail.g.heat, 0)
  assert.equal(tail.g.condition, 100)
  assert.ok(parked.g.condition > head.g.condition && parked.g.condition < 100)
  assert.ok(tail.event.relative < parked.event.relative && parked.event.relative < head.event.relative)
  assert.ok(tail.event.force < parked.event.force && parked.event.force < head.event.force)
  assert.equal(head.event.material, 'metal')
  assert.ok(head.event.nz < -0.99 && head.event.z > 2.25)
  assert.ok(parked.g.speed > head.g.speed && tail.g.speed > parked.g.speed)
})
test('皮卡和跑车交换撞击顺序，质量决定推行距离和各自损伤', () => {
  const heavy = approach({ driver: 'pickup', other: 'coupe', speed: 14, runup: 0 })
  const light = approach({ driver: 'coupe', other: 'pickup', speed: 14, runup: 0 })
  assert.ok(heavy.g.speed > light.g.speed + 3)
  assert.ok(heavy.g.condition > light.g.condition && heavy.b.condition < light.b.condition)
  for (const c of [heavy, light]) {
    const { hp, condition } = c.g
    for (let i = 0; i < 70; i++) c.advance({ gas: 1 })
    assert.equal(c.g.hp, hp)
    assert.equal(c.g.condition, condition)
    assert.equal(c.g.heat, 1)
    assert.ok(Math.abs(c.g.x) < 0.001)
  }
  assert.ok(heavy.b.z > light.b.z + 1.5)
})
test('左右偏心碰撞产生镜像偏航，两个车体都可以转动，保存后不会再次弹射', () => {
  const l = approach({ other: 'van', speed: 14, x: -1.6 })
  const r = approach({ other: 'van', speed: 14, x: 1.6 })
  for (const c of [l, r]) {
    for (let i = 0; i < 30; i++) c.advance()
    assert.ok(Math.abs(c.g.angle) > 0.14 && Math.abs(c.b.angle) > 0.14)
    const save = JSON.parse(JSON.stringify(c.g))
    const before = save.parked[0].z
    update(save, 0, 0, 0.025, false, {})
    assert.equal(save.parked[0].z, before)
    assert.equal(getMotion(save).crash, undefined)
  }
  assert.ok(Math.abs(l.g.angle + r.g.angle) < 0.01)
  assert.ok(l.event.x < 0 && r.event.x > 0)
})
test('停车轻触不扣车况，挡车处能倒出', () => {
  const { g, advance } = approach({ speed: 2 })
  assert.equal(g.speed, 0)
  assert.equal(g.heat, 0)
  assert.equal(g.condition, 100)
  for (let i = 0; i < 20; i++) advance({ gas: -1 })
  assert.ok(g.z < -0.5)
})
test('西郊公路边缘的雪地制动距离长于主路和干燥路肩', () => {
  function braking(z, weather) {
    const g = { x: -92, z, angle: -Math.PI / 2, speed: 16 }
    for (let i = 0; i < 16; i++) {
      const m = drive(g, { footBrake: true }, 0.025, 22, weather)
      g.x += m.dx * 0.025
      g.z += m.dz * 0.025
      g.angle = m.yaw
      assert.ok(walkable(g.x, g.z, true))
    }
    return -92 - g.x
  }
  assert.ok(braking(6.7, '雪') > braking(0, '雪') + 0.25)
  assert.ok(braking(6.7, '雪') > braking(6.7, '晴') + 0.25)
})
