import test from 'node:test'
import assert from 'node:assert/strict'
import { initArms, fight, statusArms } from './standoff.js'
import { drawFire } from './standoffFx.js'
import { begin, walkable, update, surrender } from './town.js'
import { alarm } from './safety.js'
import { landmarks } from './outskirts.js'
import { initGear, applyGear, purchase } from './garage.js'

function play() {
  const g = begin(2)
  g.traffic = []
  g.people = []
  initGear(g)
  initArms(g)
  return g
}
const shoot = (g) => fight(g, 'fire', walkable)
const step = (g, t) => update(g, 0, 0, t)
test('武器栏共用备弹，换枪和读档不复制弹药', () => {
  const g = play()
  shoot(g)
  assert.equal(statusArms(g, walkable).ammo, 7)
  shoot(g)
  assert.equal(statusArms(g, walkable).ammo, 7)
  fight(g, 'reload', walkable)
  step(g, 0.6)
  const copy = JSON.parse(JSON.stringify(g))
  initArms(copy)
  assert.equal(statusArms(copy, walkable).ammo, 7)
  step(copy, 0.7)
  assert.equal(statusArms(copy, walkable).ammo, 8)
  assert.equal(copy.arms.reserve, 15)
  surrender(copy)
  copy.cash = 75
  assert.ok(purchase(copy, 'coach'))
  applyGear(copy, 'coach')
  assert.equal(statusArms(copy, walkable).ammo, 2)
  assert.ok(purchase(copy, 'ammo'))
  applyGear(copy, 'ammo')
  assert.equal(copy.arms.reserve, 27)
  assert.equal(copy.gear.items.ammo, 0)
})
test('鸣枪有放下武器的窗口，投案后不会留下瞄准线', () => {
  const g = play()
  shoot(g)
  step(g, 2)
  assert.equal(g.heat, 1)
  assert.ok(g.patrol.challenge > g.time)
  assert.ok(!g.patrol.aim)
  assert.equal(g.hp, 100)
  fight(g, 'draw', walkable)
  assert.ok(!statusArms(g, walkable).drawn)
  assert.match(surrender(g), /派出所/)
  assert.equal(g.patrol, null)
  assert.deepEqual(g.traces, [])
})
test('侧移可避开瞄准点，背心耐久抵扣伤害，重伤送医', () => {
  const g = play()
  g.cash = 77
  purchase(g, 'vest')
  applyGear(g, 'vest')
  purchase(g, 'plates')
  shoot(g)
  step(g, 4.6)
  assert.ok(g.patrol.aim)
  g.x += 2
  step(g, 0.6)
  assert.equal(g.hp, 100)
  step(g, 2.4)
  assert.ok(g.hp < 100 && g.hp >= 96)
  assert.ok(g.arms.armor < 70)
  applyGear(g, 'plates')
  assert.ok(g.arms.armor > 70)
  g.hp = 1
  assert.match(step(g, 4), /送医/)
  assert.equal(g.hp, 65)
  assert.equal(g.heat, 0)
  assert.equal(g.arms.drawn, false)
})
test('巡警受到攻击后增援，原目标短暂失去行动力，特效有界', () => {
  const g = play()
  shoot(g)
  step(g, 0.54)
  assert.ok(!statusArms(g, () => false).target)
  shoot(g)
  assert.equal(g.heat, 3)
  assert.equal(g.patrol.backup.length, 2)
  assert.ok(g.patrol.hostile)
  const put = (name, ...args) => assert.ok(args.every(Number.isFinite), name)
  drawFire(g, put, () => {}, 0.54)
  for (let i = 0; i < 2; i++) {
    step(g, 0.35)
    shoot(g)
  }
  assert.ok(g.patrol.arms.down)
  assert.ok(g.patrol.restUntil > g.time)
  step(g, 0.6)
  assert.equal(g.traces.length, 0)
  assert.notEqual(statusArms(g, walkable).target, g.patrol)
})
test('新区报警能在曲线路网调度巡逻车，没有贴脸刷警', () => {
  for (const landmark of landmarks) {
    const g = play()
    g.x = landmark.x
    g.z = landmark.z
    alarm(g, 3, '船坞赃货案')
    for (const p of [g.patrol, ...g.patrol.backup]) {
      assert.ok(walkable(p.x, p.z, p.cruiser), landmark.name)
      assert.ok(Math.hypot(g.x - p.x, g.z - p.z) >= 7.9, landmark.name)
    }
  }
})
test('轮换可见警员，障碍物遮挡后自动回退，不可穿墙命中', () => {
  const g = play()
  alarm(g, 2, '船坞赃货案')
  const [backup] = g.patrol.backup
  const open = () => true
  Object.assign(g.patrol, { x: g.x, z: g.z + 9 })
  Object.assign(backup, { arrival: g.time, x: g.x + 15, z: g.z })
  fight(g, 'draw', open)
  assert.equal(statusArms(g, open).target, g.patrol)
  fight(g, 'cycle', open)
  assert.equal(statusArms(g, open).target, backup)
  const wall = (x) => x < g.x + 6
  assert.equal(statusArms(g, wall).target, g.patrol)
  fight(g, 'fire', wall)
  assert.equal(g.patrol.health, 60)
  assert.equal(backup.health, undefined)
})
