import test from 'node:test'
import assert from 'node:assert/strict'
import { command, create, tick, flag, rally } from './battle.js'
import { checkpoint, restore, finishBattle, honours } from './session.js'
import { invest, income, cancel, valid, maxArmy } from './strategy.js'
import { recorder } from './replay.js'
const game = (side = 0, chapter = 0) => create(side, () => 0.45, chapter, { difficulty: 1 })
const run = (g, t) => {
  for (let i = 0; i < 20 * t; i++) tick(g, 0.05)
}

test('两军的营务都消耗资源，田庄被争夺会中断进度', () => {
  const g = game()
  const farm = g.sites[0],
    u = g.units[0],
    v = g.units[6]
  const place = (unit, x, z) => Object.assign(unit, { x, z, stun: 20 })
  place(u, farm.x, farm.z)
  place(v, farm.x, farm.z)
  run(g, 4.2)
  assert.equal(farm.s, null)
  place(v, 23, 0)
  run(g, 4.2)
  assert.equal(farm.s, 0)
  assert(income(g, 0)[0] > income(g, 1)[0])
  place(u, -31, 0)
  place(v, farm.x, farm.z)
  run(g, 4.2)
  assert.equal(farm.s, 1)
  assert(income(g, 0)[0] < income(g, 1)[0])
  assert(g.sites.some((p) => p.s === 1 && p.kind === 'barracks'))
})
test('施工、招募、取消、集结和上限均真实生效', () => {
  const g = game()
  const a = g.stores[0]
  assert(valid(g, 0, 'bow'))
  assert(invest(g, 0, 'barracks', { x: 21, z: 0 }))
  assert.equal(a.wood, 64)
  assert.equal(invest(g, 0, 'barracks', { x: -22, z: 8 }), '')
  assert.equal(a.wood, 22)
  assert(invest(g, 0, 'barracks', { x: -22, z: 8 }))
  assert.equal(invest(g, 0, 'spear'), '')
  run(g, 3)
  assert(a.queue[0].left < 7)
  cancel(g, 0, 0)
  assert(a.food > 80 && a.food < 98)
  run(g, 5.1)
  assert.equal(invest(g, 0, 'bow'), '')
  a.point = { x: -7, z: 5 }
  run(g, 9)
  assert(g.units.some((u) => !u.s && u.id >= 12 && u.kind === 'bow' && u.order?.x === -7))
  a.food = 999
  for (let i = 7; i < maxArmy; i++) assert.equal(invest(g, 0, 'spear'), '')
  assert(valid(g, 0, 'spear'))
})
test('箭塔发射投射物，攻城可摧毁塔；回放和存档重新连接目标引用', () => {
  const g = game()
  assert.equal(invest(g, 0, 'tower', { x: -21, z: 8 }), '')
  const tower = g.sites.at(-1)
  tower.progress = 1
  const v = g.units.find((u) => u.s && u.kind === 'bow')
  Object.assign(v, { x: -14, z: 7, order: { type: 'siege', id: tower.id }, cool: 0 })
  tick(g, 0.04)
  assert(g.arrows.some((a) => a.v === v))
  assert(g.arrows.some((a) => a.v === tower))
  const tape = recorder()
  tape.record(g)
  const frame = tape.sample(0.04)
  assert(frame.arrows.some((a) => a.v === frame.sites[tower.id]))
  const store = new Map()
  globalThis.localStorage = {
    setItem: (k, v) => store.set(k, v),
    getItem: (k) => store.get(k),
    removeItem: (k) => store.delete(k),
  }
  try {
    assert(checkpoint(g))
    const saved = restore()
    assert(saved.arrows.some((a) => a.v === saved.sites[tower.id]))
    assert(saved.arrows.some((a) => a.v === saved.units[v.id]))
    saved.sites[tower.id].hp = 1
    run(saved, 1)
    assert(!saved.sites[tower.id].hp)
    saved.winner = 0
    finishBattle(saved)
    assert(Object.keys(honours).length === 1)
    assert.equal(restore(), null)
  } finally {
    delete globalThis.localStorage
  }
})
test('阵型与路线排队；近战包抄有加成', () => {
  const g = game()
  const ids = [0, 1, 2, 3, 4, 5]
  const line = (shape) => {
    g.formation = shape
    command(g, ids, { type: 'move', x: 7, z: 5 })
    return ids.map((i) => g.units[i].order.x)
  }
  assert.notDeepEqual(line('column'), line('wedge'))
  command(g, ids, { type: 'move', x: 12, z: 0, fight: true, append: true })
  assert(g.units.slice(0, 6).every((u) => u.route.length === 1 && u.route[0].fight))
  const damage = (angle) => {
    const h = game(),
      u = h.units[0],
      v = h.units[6]
    Object.assign(v, { x: u.x + 3, z: u.z, angle, stun: 1 })
    tick(h, 0.05)
    return v.max - v.hp
  }
  assert(damage(0) > 1.35 * damage(Math.PI))
})
test('所有地图可自配双方阵容，不触发决斗或故事任务', () => {
  const skirmish = [Array(6).fill('cart'), Array(6).fill('spear')]
  for (const i of [0, 1, 2, 3, 25]) {
    const g = create(0, () => 0.4, i, { skirmish, difficulty: 0 })
    assert(!g.duel && !g.mission)
    assert(g.units.every((u) => u.kind === skirmish[u.s][0]))
    command(
      g,
      g.units.map((u) => u.id),
      { type: 'move', ...flag(1), raid: true },
    )
    rally(g)
    run(g, 22)
    assert.equal(g.events.length, 1)
  }
})
