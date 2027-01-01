import assert from 'node:assert/strict'
import test from 'node:test'
import { deliveryWorld, loadPhysics } from './curbside.js'
import { begin, update } from './town.js'
import { initGear, startRoam } from './garage.js'

const make = () => {
  const g = begin(1)
  startRoam(g)
  initGear(g)
  return g
}

test('开局直行擦到木箱，汽水瓶滚落，碰撞不会重复改变车速、车损或存档', async (t) => {
  const cues = []
  const sim = deliveryWorld(await loadPhysics(), (...args) => cues.push(args))
  t.after(() => sim.dispose())
  const g = make()
  sim.update(g)
  for (let k = 0; k < 115; k++) {
    update(g, 0, 0, 0.025, false, k < 64 ? { gas: 1 } : { footBrake: true })
    const before = [g.x, g.z, g.speed, g.hp, g.block.garage[1]]
    sim.update(g)
    assert.deepEqual([g.x, g.z, g.speed, g.hp, g.block.garage[1]], before)
  }
  assert.ok(cues.some(([kind]) => kind === 'crate'))
  assert.ok(cues.some(([kind]) => kind === 'bottle'))
  assert.ok(cues.every(([, v, pan]) => v > 0 && v <= 1 && Math.abs(pan) <= 1))
  assert.ok(sim.props[0].translation().x > 23)
  assert.ok(sim.props.slice(3, 6).some((p) => p.translation().y < 0.15))
  assert.ok(sim.props.slice(6).every((p) => p.isSleeping()))
})

test('暂停和远距离切换不会把沿途货物撞飞，低帧率仍有连续碰撞', async (t) => {
  const cues = []
  const sim = deliveryWorld(await loadPhysics(), (...args) => cues.push(args))
  t.after(() => sim.dispose())
  const g = make()
  sim.update(g)
  for (const x of [42, 16]) {
    g.time += 0.05
    g.x = x
    sim.update(g)
  }
  assert.equal(cues.length, 0)
  for (let i = 0; i < 4; i++) {
    g.time += 0.26
    g.x += 1.56
    sim.update(g)
  }
  assert.ok(cues.length)
  const p = sim.props[0].translation()
  for (let i = 0; i < 10; i++) sim.update(g)
  assert.deepEqual(sim.props[0].translation(), p)
})
