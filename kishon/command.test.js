import test from 'node:test'
import assert from 'node:assert/strict'
import { create, tick } from './battle.js'
import { income, invest } from './strategy.js'
import { invoke, active, manufacture, equip, depot } from './command.js'
import { weatherAt } from './weather.js'
const make = (chapter, side = 0) => create(side, () => 0.5, chapter, { difficulty: 1 })
const run = (g, steps) => {
  for (let i = 0; i < steps; i++) tick(g, 0.05)
}
test('两条生产线同时运作，军需品入库、发放与到期按模拟时间处理', () => {
  const g = make(26)
  const a = g.stores[0]
  const d = depot(a)
  const [f, w] = income(g, 0)
  d.focus = 1
  assert(income(g, 0)[0] > f && income(g, 0)[1] < w)
  assert.equal(manufacture(g, 0, 'arrows'), '')
  assert.equal(manufacture(g, 0, 'balm'), '工坊忙碌')
  assert.equal(invest(g, 0, 'spear'), '')
  run(g, 141)
  assert.equal(d.stock.arrows, 1)
  assert(a.queue[0].left < 2)
  assert(equip(g, 0, 'arrows', [0, 6]))
  assert.equal(d.stock.arrows, 1)
  assert.equal(equip(g, 0, 'arrows', [3, 6]), '')
  assert(g.units[3].quiver > g.time && !g.units[6].quiver)
  assert.equal(d.stock.arrows, 0)
  run(g, 282)
  assert(g.units[3].quiver < g.time)
  assert(g.units.some((u) => u.id >= 12 && !u.s))
})
test('摩西的掩护和法老的疾行独立冷却，旧存档按需初始化', () => {
  const g = make(26)
  assert(invoke(g, 0) && invoke(g, 1))
  assert(active(g, 0, 'screen') && active(g, 1, 'march'))
  assert(!invoke(g, 0))
  run(g, 165)
  assert(!active(g, 0, 'screen'))
  assert(!invoke(g, 0))
  const d = make(2)
  assert(!invoke(d, 0))
  assert(manufacture(d, 0, 'shield'))
})
test('按时段形成天气阵面，移动与射程均有明确上下限', () => {
  for (let chapter = 0; chapter < 27; chapter++) {
    let peak = 0
    for (let time = 0; time < 100; time++) {
      const w = weatherAt({ chapter, time })
      peak = Math.max(peak, w.intensity)
      assert(w.range >= 0.82 && w.range <= 1 && w.speed >= 0.9 && w.speed <= 1)
    }
    assert.equal(peak > 0, chapter !== 0 && chapter !== 26)
  }
})
