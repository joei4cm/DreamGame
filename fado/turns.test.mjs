import test from 'node:test'
import assert from 'node:assert/strict'
import { create, act, choices } from './rules.js'
import { banner, order, timeline } from './turns.js'
import { optionFace } from './cashier.js'
import { notation } from './pieces.js'
import { view } from './room.js'
test('图标用于资源、取音符行动和经营记录，保留无障碍说明', () => {
  const g = create()
  act(g, ['place', 4])
  const all = choices(g).filter((o) => o.action[0] === 'note')
  assert.equal(all.length, 4)
  assert.equal(notation([0, 1, 2, 3]).match(/<svg/g).length, 4)
  for (const o of all) {
    const markup = optionFace(g, o.action, o.label, o.detail)
    assert.match(markup, /<svg .*aria-label=/)
    assert.doesNotMatch(markup.replace(/<[^>]+>/g, ''), /谱号|三连音|♩|♫/)
  }
  act(g, ['note', 3])
  assert.match(timeline(g, String), /tile-note n3/)
})
test('轮序从先手开始，最后一人行动后前进一轮，第三颗星后提示计分', () => {
  const g = create(3, { first: 2 })
  assert.deepEqual(order(g).ids, [2, 0, 1])
  for (const next of [0, 1, 2]) {
    assert.equal(order(g).next, next)
    assert(act(g, ['place', 7 + g.actor]))
    for (const k of ['close', 'done', 'renew']) assert(act(g, [k]))
  }
  assert.equal(g.round, 2)
  assert.equal(g.history.length, 3)
  g.milestones = [0, 1, 2, null, null]
  g.turn = g.actor = 1
  assert.equal(order(g).next, null)
  assert.match(banner(g), /末轮/)
})
test('撤回清除本回合记录，临时挤出保留回合归属和实际操作人', () => {
  const g = create()
  assert(act(g, ['place', 0]))
  assert(act(g, ['undo']))
  assert.deepEqual(g.history, [])
  for (const a of [
    ['place', 0],
    ['hire', 0, 0],
    ['hire', 1, 0],
    ['place', 0],
  ])
    assert(act(g, a))
  assert.equal(g.turn, 1)
  assert.equal(g.actor, 0)
  assert.match(banner(g), /石榴回合 · 蓝瓷/)
  assert(act(g, ['resolve', 1]))
  assert(act(g, ['cash', 1]))
  assert.equal(g.actor, 1)
  const v = JSON.parse(JSON.stringify(view(g)))
  assert.deepEqual(
    v.history[1].steps.map((step) => step[0]),
    [1, 0, 0],
  )
  assert.equal(v.history[1].id, 1)
  assert.equal(v.history[1].round, 1)
  assert.match(timeline(v, String), /挤出 · 蓝瓷/)
})
