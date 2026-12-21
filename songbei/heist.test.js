import test from 'node:test'
import assert from 'node:assert/strict'
import { begin, update, restoreStreet, surrender, changeSeat } from './town.js'
import { buildings } from './addresses.js'
import { enter } from './rooms.js'
import { isStore, offer, rob, dropLoot } from './heist.js'
import { tension, history } from './residents.js'

const store = (id) => buildings.find((b) => b.id === id)
function place(b, role = 2) {
  const g = begin(role)
  g.drive = false
  g.people = []
  g.traffic = []
  Object.assign(g, b.approach)
  return g
}
test('所有商铺可报案，警力真实抵达，原地停留会被带回派出所', () => {
  assert.equal(buildings.filter(isStore).length, 33)
  for (const b of buildings.filter(isStore)) {
    const g = place(b)
    if (b.id === 16) g.minutes = 600
    const { large, level } = offer(g, b)
    const msg = rob(g, b, true)
    assert.equal(g.patrol?.loot, large, b.name + msg)
    assert.equal(g.patrol.backup.length, level)
    assert.equal(g.cash, 18)
    assert.match(update(g, 0, 0, 12), /带回派出所/, b.name)
    assert.equal(g.cash, 0)
    assert.equal(g.patrol, null)
    assert.match(g.clippings[0], /全部追回/)
  }
})
test('警情按角色存档，目击街坊记仇，交还赃款会撤回一队增援', () => {
  const b = store(17)
  const g = place(b, 0)
  g.people.push({ id: 0, x: g.x + 2, z: g.z, r: 0.4 })
  assert.ok(enter(g))
  rob(g, b, true)
  assert.ok(!g.inside)
  assert.equal(g.heat, 3)
  assert.ok(tension(g, 0))
  assert.equal(history(g, 1).log[0].kind, '家信')
  const copy = JSON.parse(JSON.stringify(g))
  restoreStreet(copy)
  assert.ok(copy.patrol.loot > 0)
  dropLoot(copy)
  assert.equal(copy.heat, 2)
  assert.equal(copy.patrol.backup.length, 1)
  assert.equal(copy.patrol.loot, 0)
  const rep = copy.rep
  dropLoot(copy)
  assert.equal(copy.rep, rep)
  surrender(copy)
  assert.ok(!offer(copy, b).available)
  copy.minutes += 1440
  assert.ok(offer(copy, b).available)
})
test('营业、店铺所有权与距离限制，抢店后驾车逃离才入账', () => {
  const b = store(8)
  const g = place(b)
  assert.ok(!offer(g, store(16)).available)
  g.block.shop = {}
  assert.ok(!offer(g, store(20)).available)
  g.block.shop = null
  rob(g, store(2))
  assert.ok(!g.patrol)
  const { small } = offer(g, b)
  g.car = { x: g.x, z: 6, angle: Math.PI / 2 }
  rob(g, b)
  assert.ok(changeSeat(g))
  update(g, 1, 0, 3)
  assert.equal(g.cash, 18)
  assert.ok(g.patrol.lost > 0)
  assert.match(update(g, 0, 0, 6), /摆脱/)
  assert.equal(g.cash, 18 + small)
  assert.equal(offer(g, store(2)).level, 2)
})
test('车身护杠与夹克独立减免撞击损伤', () => {
  const g = begin(1)
  g.people = []
  g.traffic = []
  g.gear = { wear: { motor: 'guard', coat: 'jacket' } }
  update(g, 1, 1, 6) // Diagonal into a block. The old eastern edge is now a through road.
  assert.equal(g.hp, 91)
  assert.equal(g.condition, 84)
})
