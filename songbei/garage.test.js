import test from 'node:test'
import assert from 'node:assert/strict'
import { begin, update, restoreStreet, changeSeat } from './town.js'
import { applyGear, purchase, initGear, checkpoint, raceTick, topSpeed, startRoam } from './garage.js'
import { enter } from './rooms.js'
import { buildings } from './addresses.js'
import { rob } from './heist.js'

test('自由驾驶开局可下车进饺子馆，实车启动、躲开车流后脱逃结算', () => {
  const g = begin(1)
  startRoam(g)
  initGear(g)
  restoreStreet(g)
  update(g, 0, 0, 0.2)
  assert.ok(changeSeat(g))
  update(g, 0, 0, 0.4)
  assert.ok(enter(g))
  const b = buildings[g.inside.key]
  assert.equal(b.id, 8)
  rob(g, b)
  const loot = g.patrol.loot
  assert.equal(g.cash, 40)
  update(g, 0, 0, 0.2)
  assert.ok(changeSeat(g))
  update(g, 0, 0, 0.2)
  update(g, 0, 0, 3, false, { gas: 1, turn: 0 })
  assert.ok(g.x > 50 && g.speed > 10)
  update(g, 0, 0, 1, false, { gas: 0, turn: 0, brake: true })
  assert.equal(g.speed, 0)
  assert.ok(g.patrol.lost > 0)
  assert.match(update(g, 0, 0, 9, false, { gas: 0, turn: 0 }), /摆脱追捕/)
  assert.equal(g.cash, 40 + loot)
  assert.equal(g.condition, 100)
})
test('油门、转向、手刹和倒车保持车头方向', () => {
  const g = begin(1)
  initGear(g)
  const steer = (gas, turn = 0, brake = false) => update(g, 0, 0, 0.2, false, { gas, turn, brake })
  steer(1)
  assert.ok(g.z > 0 && g.speed > 0 && g.speed < 3)
  steer(1, 1)
  assert.ok(g.x < 0)
  steer(0, 0, true)
  const angle = g.angle,
    z = g.z
  steer(-1)
  assert.ok(g.speed < 0 && g.z < z)
  assert.equal(g.angle, angle)
})
test('跨存档背包，医疗共享、购买、装备和赛道解锁', () => {
  const g = begin(1)
  initGear(g)
  g.cash = 100
  assert.equal(purchase(g, 'race'), true)
  assert.equal(purchase(g, 'race'), false)
  assert.equal(g.cash, 61)
  applyGear(g, 'race')
  assert.ok(topSpeed(g, false, 16) > 18)
  applyGear(g, 'kits')
  assert.equal(g.kits, 1)
  g.hp = 21
  applyGear(g, 'kits')
  assert.equal(g.hp, 56)
  assert.equal(g.kits, 0)
  for (let track = 0; track < 3; track++) {
    g.circuit = { track, next: 0 }
    while (g.circuit) {
      const { x, z } = checkpoint(g)
      Object.assign(g, { x, z, time: g.time + 2 })
      raceTick(g)
    }
  }
  initGear(g)
  assert.equal(g.gear.items.slick, 1)
  assert.equal(g.gear.wear.motor, 'race')
  g.circuit = { track: 0, next: 1, start: g.time }
  g.heat = 1
  raceTick(g)
  assert.ok(!g.circuit)
})
