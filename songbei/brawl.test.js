import test from 'node:test'
import assert from 'node:assert/strict'
import { box, boxingHUD } from './brawl.js'
import { initArms, fight } from './standoff.js'
import { alarm } from './safety.js'
import { initGear } from './garage.js'
import { begin, update, walkable } from './town.js'

function street() {
  const g = begin(2)
  initGear(g)
  initArms(g)
  return Object.assign(g, { traffic: [], parked: [], people: [] })
}
const wait = (g, t) => update(g, 0, 0, t)
const start = (g) => box(g, 'spar', walkable, -0.82)
const punch = (g) => box(g, 'punch', walkable)
test('陪练格挡反击窗口、三段拳、体力恢复和收拳不影响街头存档', () => {
  const g = street()
  const { hp, rep, cash } = g
  assert.match(start(g), /厂队/)
  wait(g, 2.5)
  assert.ok(boxingHUD(g).telegraph)
  box(g, 'block', walkable)
  wait(g, 0.5)
  assert.equal(g.spar.guard, 100)
  punch(g)
  wait(g, 0.21)
  assert.equal(g.spar.health, 70)
  assert.equal(g.boxing.cue, '反击命中')
  punch(g)
  wait(g, 0.38)
  assert.equal(g.brawl.move, 'cross')
  assert.equal(g.spar.health, 54)
  punch(g)
  wait(g, 0.52)
  assert.equal(g.brawl.move, 'hook')
  assert.equal(g.spar.health, 30)
  assert.ok(g.boxing.stamina < 100)
  start(g)
  wait(g, 2)
  assert.equal(g.boxing.stamina, 100)
  assert.equal(g.spar, null)
  assert.deepEqual([g.hp, g.rep, g.cash, g.heat], [hp, rep, cash, 0])
})

test('出拳在命中瞬间重验距离，读档不重复伤害、训练失败不扣健康', () => {
  let g = street()
  start(g)
  punch(g)
  wait(g, 0.1)
  assert.equal(g.spar.health, 100)
  g = JSON.parse(JSON.stringify(g))
  wait(g, 0.12)
  assert.equal(g.spar.health, 88)
  g = JSON.parse(JSON.stringify(g))
  wait(g, 0.12)
  assert.equal(g.spar.health, 88)
  wait(g, 11.6)
  assert.equal(g.spar, null)
  assert.equal(g.hp, 100)
  assert.equal(g.heat, 0)
  assert.equal(g.boxing.cue, '对练惜败')
})

test('路边教练会抱架防守，连击结束只记一胜，拔枪中断训练', () => {
  const g = street()
  start(g)
  let guarded = false
  for (let i = 0; i < 45 && g.spar; i++) {
    punch(g)
    wait(g, 0.2)
    guarded ||= g.spar?.brawl?.move === 'block'
  }
  assert.ok(guarded)
  assert.equal(g.sparWins, 1)
  assert.ok(!g.spar)
  start(g)
  fight(g, 'draw', walkable)
  assert.ok(!g.spar && !g.brawl)
  assert.ok(g.arms.drawn)
})
test('巡警遭拳击才提升警情，隔墙或拉开距离不会命中', () => {
  const g = street()
  alarm(g, 1, '街头鸣枪')
  Object.assign(g.patrol, { x: 0, z: 1.46 })
  punch(g)
  assert.equal(g.heat, 1)
  wait(g, 0.21)
  assert.equal(g.patrol.health, 88)
  assert.equal(g.heat, 2)
  assert.equal(g.rep, -3)
  assert.equal(g.patrol.brawl.move, 'hit')
  const h = street()
  alarm(h, 1, '街头鸣枪')
  Object.assign(h, { x: 8.8, z: -20 })
  Object.assign(h.patrol, { x: 10.2, z: -20 })
  assert.equal(punch(h), '靠近对手')
  assert.ok(!h.brawl)
  h.x = 0
  h.z = 0
  Object.assign(h.patrol, { x: 0, z: 1 })
  punch(h)
  h.patrol.z = 9
  wait(h, 0.22)
  assert.equal(h.heat, 1)
  assert.ok(!h.patrol.health)
})
test('辅助瞄准时车厢也会挡住玩家的弹道', () => {
  const g = street()
  alarm(g, 1, '街头鸣枪')
  Object.assign(g.patrol, { x: 0, z: 12 })
  Object.assign(g.car, { x: 0, z: 4, angle: 0 })
  fight(g, 'fire', walkable)
  assert.equal(g.traces.at(-1).kind, 'car')
  assert.equal(g.condition, 91)
  assert.equal(g.patrol.health, undefined)
})

test('刺拳命中时陪练仍在拳面，下一步才开始后仰', () => {
  const g = street()
  start(g)
  punch(g)
  for (let n = 0; n < 24 && g.spar.health === 100; n++) wait(g, 0.01)
  assert.equal(g.spar.brawl.move, 'hit')
  assert.equal(g.spar.brawl.phase, 0)
  wait(g, 0.02)
  assert.ok(g.spar.brawl.phase > 0)
})
