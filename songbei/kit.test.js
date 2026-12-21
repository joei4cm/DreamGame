import { test } from 'node:test'
import assert from 'node:assert/strict'
import { begin, restoreStreet } from './town.js'
import { buildings } from './addresses.js'
import {
  stock,
  belt,
  bindItem,
  initGear,
  salvage,
  grantItem,
  spendItem,
  owned,
  applyGear,
  purchase,
  assemble,
  startRoam,
} from './garage.js'
import { illustration } from './kitArt.js'
import { phrasebook } from '../languages/core.mjs'
import { loadRows } from '../languages/build.mjs'
function driver() {
  const g = begin(1)
  startRoam(g)
  initGear(g)
  restoreStreet(g)
  return g
}
test('快捷带兼容旧档，重排会交换原槽且不会影响其他角色', () => {
  const g = driver()
  assert.deepEqual(belt(g), ['kits', 'wrench', 'brew', 'ammo'])
  assert.equal(bindItem(g, 3, 'kits'), true)
  assert.equal(bindItem(g, 4, 'wind'), true)
  assert.equal(bindItem(g, 2, 'tape'), false)
  assert.equal(bindItem(g, 1, 'cell'), false)
  assert.equal(bindItem(g, 1, 'parts'), false)
  assert.equal(bindItem(g, 0, 'wrench'), false)
  const saved = JSON.parse(JSON.stringify(g))
  restoreStreet(saved)
  assert.deepEqual(belt(saved), ['brew', 'wrench', 'kits', 'wind'])
  assert.equal(belt(driver())[3], 'ammo')
  applyGear(saved, belt(saved)[3])
  assert.equal(saved.gear.wear.coat, 'wind')
})
test('物证独占，误用不丢失。只有任务可消耗，商店拒绝物证交易', () => {
  const g = driver()
  assert.ok(grantItem(g, 'tape'))
  assert.ok(!purchase(g, 'tape'))
  assert.ok(!grantItem(g, 'tape'))
  assert.ok(purchase(g, 'cell'))
  assert.equal(g.cash, 37)
  for (const id of ['tape', 'cell']) {
    applyGear(g, id)
    assert.equal(owned(g, id), 1)
    assert.equal(spendItem(g, id, 2), false)
    assert.ok(spendItem(g, id))
    assert.equal(owned(g, id), 0)
  }
  for (const n of [0, -1, NaN, 3.5]) assert.ok(!grantItem(g, 'cell', n))
  assert.ok(!spendItem(g, 'wrench', -1))
  assert.ok(!purchase(g, '__proto__'))
  assert.ok(!grantItem(g, 'bad'))
})
test('车旁工台要求停车，耗材、成品和组装条件同步校验', () => {
  const g = driver()
  assert.equal(owned(g, 'parts'), 2)
  g.speed = 8
  assert.ok(!assemble(g, 'wrench'))
  g.speed = 0
  g.heat = 1
  assert.ok(!assemble(g, 'wrench'))
  g.heat = 0
  assert.ok(!assemble(g, 'guard'))
  assert.equal(owned(g, 'parts'), 2)
  assert.ok(assemble(g, 'wrench'))
  assert.equal(owned(g, 'wrench'), 2)
  assert.equal(owned(g, 'parts'), 0)
  assert.ok(grantItem(g, 'parts', 8))
  assert.ok(!assemble(g, 'race'))
  assert.equal(owned(g, 'parts'), 8)
  assert.ok(grantItem(g, 'cell', 2))
  assert.ok(assemble(g, 'race'))
  assert.equal(owned(g, 'parts') + owned(g, 'cell'), 0)
  assert.ok(grantItem(g, 'parts', 8))
  assert.ok(grantItem(g, 'cell', 2))
  assert.ok(!assemble(g, 'race'))
  assert.equal(owned(g, 'parts') + owned(g, 'cell'), 10)
  g.drive = false
  g.x += 20
  assert.ok(!assemble(g, 'guard'))
})
test('车间每日领料一次，容量不足保留资格，两家共用额度', () => {
  const g = driver()
  assert.match(salvage(g), /领取/)
  g.drive = false
  g.inside = { key: buildings.find((b) => b.id === 3).key }
  grantItem(g, 'parts', 6)
  assert.match(salvage(g), /空出/)
  assert.ok(assemble(g, 'guard'))
  salvage(g)
  assert.equal(owned(g, 'parts'), 4)
  g.inside.key = buildings.find((b) => b.id === 7).key
  assert.match(salvage(g), /已领完/)
  g.minutes += 1440
  salvage(g)
  assert.equal(owned(g, 'parts'), 6)
})
test('每件物品均有独立配图和本地化说明', () => {
  const b = phrasebook(loadRows('.'))
  for (const [id, [label, , , hint]] of Object.entries(stock)) {
    const svg = illustration(id, 'test')
    assert.doesNotMatch(svg, /undefined|NaN/)
    assert.match(svg, /<path|<rect|<circle/)
    for (const lang of ['en', 'pt', 'es']) {
      b.select(lang)
      assert.doesNotMatch(b.t(label), /[一-龥]/)
      assert.doesNotMatch(b.t(hint), /[一-龥]/)
    }
  }
})
