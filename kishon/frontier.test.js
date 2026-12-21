import test from 'node:test'
import assert from 'node:assert/strict'
import { create, tick, command } from './battle.js'
import { valid, invest, cancel, built } from './strategy.js'
import { scouting, hq, haul, assign } from './frontier.js'
import { chapters } from './chapters.js'

const newGame = (side = 0, c = 0, difficulty = 1) =>
  create(side, () => 0.4, c, { frontier: true, difficulty })
function wait(g, t) {
  for (let i = 0; i < 25 * t && g.winner === null; i++) tick(g, 0.04)
}
test('27 张地图可选两方从辎重、斥候发展，不提前触发剧情或揭开对手', () => {
  for (let i = 0; i < chapters.length; i++)
    for (const s of [0, 1]) {
      const g = newGame(s, i)
      wait(g, 0.08)
      assert.equal(g.winner, null)
      assert.deepEqual(
        scouting(g)
          .units.filter((u) => u.hp)
          .map((u) => u.kind),
        ['carrier', 'carrier', 'scout'],
      )
      assert.equal(g.units.filter((u) => u.hp).length, 6)
      assert.equal(valid(g, s, 'spear'), '需建成兵营')
      assert.equal(hq(g, s).max, 355)
    }
  assert.equal(
    valid(
      create(0, () => 0.4, 0, { difficulty: 1 }),
      0,
      'carrier',
    ),
    '不可用',
  )
})
test('辎重到营才结算，途中改派不更换货物，停下后可再派', () => {
  const g = newGame(),
    u = g.units[0],
    store = g.stores[0]
  u.cargo = 'food'
  assign(g, u, 'timber')
  haul(g, u, 0.04)
  assert.equal(store.deliveries, 0)
  u.x = -31
  u.z = 0
  haul(g, u, 0.04)
  assert.equal(store.deliveries, 1)
  assert.equal(store.food, 196)
  command(g, [u.id], { type: 'hold' })
  assert.equal(u.resource, null)
  command(g, [u.id], { type: 'gather', id: 0 })
  assert.equal(u.resource, 0)
})
test('马厩与兵营有建造时间，失去生产建筑后队列暂停，撤销退还余款', () => {
  const g = newGame()
  assert.equal(invest(g, 0, 'barracks', { x: -24, z: 7 }), '')
  assert.equal(valid(g, 0, 'cart'), '需建成兵营')
  wait(g, 9)
  assert.equal(valid(g, 0, 'cart'), '需建成马厩')
  assert.equal(invest(g, 0, 'stable', { x: -31, z: -8 }), '')
  wait(g, 11)
  assert.equal(invest(g, 0, 'cart'), '')
  const t = g.stores[0].queue[0],
    left = t.left
  built(g, 0, 'stable')[0].hp = 0
  wait(g, 1)
  assert.equal(t.left, left)
  const cash = g.stores[0].wood
  cancel(g, 0, 0)
  assert.equal(g.stores[0].wood, cash + 36)
})
test('双方自动运输，电脑经营兵营与侦察，能攻破无人防御的大营', () => {
  const g = newGame(0, 0, 2)
  wait(g, 30)
  assert.ok(g.stores.every((a) => a.deliveries > 0))
  assert.ok(built(g, 1, 'barracks').length)
  assert.ok(g.units.filter((u) => u.s === 1).length > 3)
  wait(g, 250)
  assert.equal(g.winner, 1)
  assert.equal(hq(g, 0).hp, 0)
})
test('暂时失去全部部队不会判负，可再征募', () => {
  const g = newGame()
  for (const u of g.units) if (!u.s) u.hp = 0
  wait(g, 1)
  assert.equal(g.winner, null)
  assert.equal(invest(g, 0, 'carrier'), '')
  wait(g, 8)
  assert.ok(g.units.some((u) => u.hp && !u.s))
})
