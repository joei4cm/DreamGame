import assert from 'node:assert/strict'
import test from 'node:test'
import { begin, pins, action, restoreStreet } from './town.js'
import { buildings } from './addresses.js'
import { business } from './clock.js'
import { expose } from './camera.js'
import {
  tracks,
  done,
  selectPath,
  settleNight,
  solve,
  gridStart,
  toggle,
  score,
  programme,
  postcard,
  venueFor,
  collect,
} from './night.js'

function arrive(g, id) {
  const { x, z } = pins[typeof id === 'number' ? id : venueFor(g, id)]
  Object.assign(g, { x, z })
}
function path(g, id, branch = 0) {
  arrive(g, id)
  assert.ok(selectPath(g, id, branch))
  arrive(g, id)
  if (id === 'lamp') assert.ok(solve(g, id, 31))
  if (id === 'song') assert.ok(solve(g, id, [...score, 1, 3, 0, 2]))
  if (id === 'train') assert.ok(solve(g, id, '0007'))
}
function finish(g, id, choice = 0, branch = 0) {
  path(g, id, branch)
  assert.ok(settleNight(g, id, choice))
}
test('五条故事都有两条路线，三个角色可以走完普通结局，返场不重复领奖', () => {
  for (const role of [0, 1, 2])
    for (const branch of [0, 1]) {
      const g = begin(role)
      arrive(g, 0)
      assert.ok(!programme(g, 1))
      for (const t of tracks) {
        finish(g, t.id, branch, branch)
        const reward = g.cash
        assert.ok(!settleNight(g, t.id, branch))
        assert.equal(g.cash, reward)
        assert.equal(g.night.pages[t.id].end, branch)
      }
      arrive(g, 0)
      const cash = g.cash
      assert.ok(programme(g, 0) && programme(g, 1))
      assert.equal(g.cash, cash)
      assert.equal(done(g).length, 5)
      assert.match(postcard(g)[0], /第六个人/)
    }
})
test('旧存档、并行调查和交叉解锁，第三件纪念物就能返场', () => {
  const g = begin(0)
  delete g.night
  g.step = 2
  restoreStreet(g)
  path(g, 'print')
  assert.ok(!settleNight(g, 'print', 2))
  path(g, 'table')
  assert.ok(!settleNight(g, 'table', 2))
  finish(g, 'lamp')
  arrive(g, 'table')
  assert.ok(settleNight(g, 'table', 2))
  const saved = JSON.parse(JSON.stringify(g))
  restoreStreet(saved)
  assert.equal(saved.step, 2)
  arrive(saved, 'print')
  assert.ok(settleNight(saved, 'print', 2))
  arrive(saved, 0)
  assert.ok(programme(saved, 0))
  assert.equal(done(saved).length, 3)
  path(saved, 'train')
  assert.ok(!settleNight(saved, 'train', 2))
  finish(saved, 'song')
  arrive(saved, 'train')
  assert.ok(settleNight(saved, 'train', 2))
  assert.match(postcard(saved)[1], /燕子/)
  assert.equal(done(g).length, 2)
})
test('接线板存在两组解，录音与寄存箱支持重试，禁止远程推进和逃避警情', () => {
  const g = begin(1)
  let solutions = []
  for (let mask = 0; mask < 32; mask++) {
    let state = gridStart
    for (let i = 0; i < 5; i++) if (mask & (1 << i)) state = toggle(state, i)
    if (state === 31) solutions.push(mask)
  }
  assert.deepEqual(solutions, [14, 21])
  assert.ok(!selectPath(g, 'lamp', 0))
  for (const [id, answer] of [
    ['lamp', 30],
    ['train', '0700'],
    ['song', [...score, 2, 3, 0, 5]],
  ]) {
    arrive(g, id)
    g.heat = 1
    assert.ok(!selectPath(g, id, 1))
    g.heat = 0
    assert.ok(selectPath(g, id, 1))
    assert.ok(!solve(g, id, id === 'train' ? '0007' : 31))
    arrive(g, id)
    assert.ok(!solve(g, id, answer))
    assert.ok(!settleNight(g, id, 1))
  }
})
test('修车铺免单、饺子馆通宵留饭，夜摊和换票摊按游戏日分别收款', () => {
  const g = begin(0)
  finish(g, 'lamp')
  finish(g, 'table', 2)
  finish(g, 'train', 1)
  g.minutes = 1439
  g.hp = 52
  g.condition = 31
  g.cash = 0
  for (const id of [3, 8])
    assert.ok(
      business(
        g,
        buildings.find((b) => b.id === id),
      ).open,
    )
  arrive(g, 3)
  Object.assign(g.car, { x: g.x, z: g.z })
  action(g, 3, 'repair')
  assert.equal(g.condition, 100)
  arrive(g, 8)
  action(g, 8, 'eat')
  assert.equal(g.hp, 77)
  assert.equal(g.cash, 0)
  assert.equal(collect(g, 'table'), 8)
  assert.equal(collect(g, 'train'), 0)
  assert.equal(collect(g, 'table'), 0)
  g.minutes++
  assert.equal(collect(g, 'table'), 8)
  arrive(g, 5)
  assert.equal(collect(g, 'train'), 6)
  assert.equal(g.cash, 22)
})
test('街拍只收一次同一时段的稿件，日夜对照加人缘', () => {
  const g = begin(2)
  expose(g)
  assert.equal(g.cash, 18)
  arrive(g, 8)
  expose(g)
  expose(g)
  assert.equal(g.cash, 21)
  g.minutes = 1440 + 720
  expose(g)
  expose(g)
  assert.equal(g.cash, 30)
  assert.equal(g.rep, 1)
})
