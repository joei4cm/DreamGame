import test from 'node:test'
import assert from 'node:assert/strict'
import { promo, recruit, selectReplacements, closingBonus, release } from './promos.mjs'
import { assistantsFor, resolveMove } from './assistants.mjs'
const [a, b, c] = assistantsFor(0),
  [d, e] = assistantsFor(1)
const w = { owner: 0, role: 'worker', id: 0 },
  v = { owner: 1, role: 'worker', id: 0 }
const base = Array.from({ length: 18 }, (_, i) => ({ type: i % 3, notation: Math.floor(i / 3) }))
test('每类替换一人，记谱互异，无法满足时不死循环', () => {
  for (let i = 0; i < 120; i++) {
    const { removed, kept } = selectReplacements(base, () => i / 120)
    assert.equal(kept.length, 15)
    for (const key of ['type', 'notation']) assert.equal(new Set(removed.map((t) => t[key])).size, 3)
  }
  assert.throws(() => selectReplacements(base.map((t) => ({ ...t, notation: 1 }))))
})
test('Marina 要先付费再返两元，重新登榜后能力恢复且保留名气', () => {
  const m = promo('marina')
  assert.throws(() => recruit({ money: 1 }, m, 2))
  const r = recruit({ money: 2 }, m, 2)
  assert.equal(r.money, 2)
  assert.equal(r.slot.fame, 2)
  assert(r.slot.spent)
  assert.throws(() => recruit(r, promo('joao'), 1))
  const again = recruit({ money: 5 }, release({ ...r.slot, fame: 4 }), 4)
  assert.equal(again.money, 3)
  assert.equal(again.slot.fame, 4)
})
test('João 可在离任当轮有评论家时额外移走一枚声望方块，不能重复', () => {
  const { slot } = recruit({ money: 3 }, promo('joao'), 2)
  assert.throws(() => closingBonus(slot, { prestigeCubes: 1 }))
  const ctx = { critic: true, prestigeCubes: 1 }
  const used = closingBonus(slot, ctx)
  assert.equal(used.extraCubes, 1)
  assert.throws(() => closingBonus(used.slot, ctx))
  assert(!release(used.slot).spent)
})
test('Vital 初始名气三，两个自由颜色掌声仅供升级', () => {
  const { slot } = recruit({ money: 3 }, promo('vital'), 3)
  assert.equal(slot.fame, 3)
  assert.deepEqual(closingBonus(slot, { colors: [0, 0] }).fameOnlyApplause, [0, 0])
  assert.throws(() => closingBonus(slot, { colors: [0] }))
})
test('首次放置不能留助手，离开主格可以从供应区或场上留人', () => {
  assert.throws(() => resolveMove([[null, null]], w, 0, { leave: 0 }))
  const before = [
    [w, null],
    [null, null],
  ]
  const after = resolveMove(before, w, 1, { leave: 0 })
  assert.deepEqual(after.rows, [
    [a, null],
    [w, null],
  ])
  assert.deepEqual(before, [
    [w, null],
    [null, null],
  ])
  assert.deepEqual(
    resolveMove(
      [
        [w, a],
        [null, b],
      ],
      w,
      1,
      { leave: 1 },
    ).rows,
    [
      [b, a],
      [w, null],
    ],
  )
})
test('己方助手可以互换或回供应区，不触发奖励', () => {
  const board = [
    [w, null],
    [b, a],
  ]
  assert.deepEqual(resolveMove(board, w, 1, { leave: 1 }), {
    rows: [
      [b, null],
      [w, a],
    ],
    benefit: null,
    returned: null,
  })
  assert.deepEqual(resolveMove(board, w, 1).returned, b)
})
test('对方选择挤出奖励，等待选择时原盘不变', () => {
  const board = [[d, null, null]]
  assert.deepEqual(resolveMove(board, w, 0), { decision: 'seat', owner: 1, options: [1, 2] })
  assert.equal(board[0][0], d)
  const outcome = resolveMove(board, w, 0, { seat: 2 })
  assert.deepEqual(outcome.rows, [[w, null, d]])
  assert.deepEqual(outcome.benefit, { owner: 1, area: 0, seat: 2 })
})
test('满位优先清己方助手，否则清对方助手，员工受保护', () => {
  assert.deepEqual(resolveMove([[d, e, c]], w, 0), { decision: 'clear', owner: 0, options: [2] })
  assert.throws(() => resolveMove([[d, e, c]], w, 0, { clear: 1 }))
  assert.deepEqual(resolveMove([[d, e, c]], w, 0, { clear: 2 }).rows, [[w, e, d]])
  assert.deepEqual(resolveMove([[d, e, v]], w, 0, { clear: 1 }).rows, [[w, d, v]])
  assert.throws(() => resolveMove([[d, e, v]], w, 0, { clear: 2 }))
  assert.throws(() => resolveMove([[d, v]], w, 0))
})
test('己方员工在主格或挤出位时均不可进入，多个同色助手允许共处', () => {
  for (const row of [
    [w, null],
    [null, w],
  ])
    assert.throws(() => resolveMove([row], { ...w, id: 1 }, 0))
  assert.deepEqual(resolveMove([[null, a, b, c]], w, 0).rows, [[w, a, b, c]])
})
