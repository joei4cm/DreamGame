import test from 'node:test'
import assert from 'node:assert/strict'
import { act, create, choices } from './rules.js'
import { applyAction, begin, newRoom, view } from './room.js'
import { layout, drop, motionPath, party } from './gestures.js'

const planFor = (g) => layout(structuredClone(view(g)))
const pick = (plan, key) => plan.pieces.find((p) => p.key === key)
test('拖动待命工人保留身份，列表派遣不会重复使用已上岗者', () => {
  const g = create()
  const plan = planFor(g)
  const action = drop(plan, [pick(plan, 'w2')], 4)
  assert.ok(act(g, action))
  assert.equal(g.board[4][0].id, 2)
  assert.equal(motionPath(plan, g.event).pieces[0].key, 'w2')
  act(g, ['note', 1])
  act(g, ['place', 2])
  act(g, choices(g).find((o) => o.action[0] === 'seat').action)
  assert.equal(g.turn, 0)
  assert.equal(act(g, ['place', 0, 2]), false)
  assert.ok(act(g, ['place', 0]))
  assert.equal(g.board[0][0].id, 0)
})
test('调岗由房主原子核验，一次同步，可在执行前撤回', () => {
  const room = newRoom('蓝瓷', 3)
  begin(room)
  const g = room.game
  g.ps[0].turns = 3
  ;[0, 4, 7].forEach((r, id) => (g.board[r][0] = { owner: 0, id, role: 'worker' }))
  const plan = planFor(g),
    initial = structuredClone(g),
    version = room.version
  for (const action of [
    ['place', 0, 0],
    ['place', 2, 4],
    ['place', 2, '1'],
    ['place', 2, -1],
    ['place', 2, null],
  ]) {
    assert.equal(applyAction(room, 0, { version, action }), false)
    assert.deepEqual(g, initial)
  }
  const action = drop(plan, [pick(plan, 'w1')], 2)
  assert.ok(applyAction(room, 0, { version, action }))
  assert.equal(applyAction(room, 0, { version, action }), false)
  assert.equal(g.seq, 1)
  assert.equal(g.phase, 'action')
  assert.equal(g.board[4][0], null)
  assert.equal(g.board[2][0].id, 1)
  assert.equal(motionPath(plan, view(g).event).pieces[0].from, 4)
  assert.ok(act(g, ['undo']))
  assert.deepEqual(g.board, initial.board)
})
test('乐手只能放入相应空位，按报价支付，可以直接结束雇用', () => {
  const g = create(4)
  act(g, ['place', 0])
  const plan = planFor(g),
    musician = pick(plan, 'm0-0')
  assert.equal(drop(plan, [musician], 1), undefined)
  assert.equal(g.ps[0].money, 5)
  assert.ok(act(g, drop(plan, [musician], 0)))
  assert.equal(g.ps[0].money, 3)
  assert.equal(motionPath(plan, g.event).pieces[0].label, g.ps[0].band[0].name)
  const next = planFor(g)
  assert.equal(drop(next, [pick(next, 'm0-0')], 0), undefined)
  assert.ok(act(g, drop(next, [], 0)))
  assert.equal(g.turn, 1)
})
test('客群不能跨排、重复或超员，回放能分开两枚同色棋子', () => {
  const g = create(4)
  g.street[0].people = [2, 0, 0, 2]
  act(g, ['place', 2])
  const plan = planFor(g)
  const [a, b, c, d, critic, other] = plan.pieces
  assert.deepEqual(party(plan, [a], other), [other])
  assert.deepEqual(party(plan, [a], critic), [critic])
  for (const group of [
    [a, b, c],
    [b, b],
    [a, critic],
    [c, other],
  ])
    assert.equal(drop(plan, group, 0), undefined)
  assert.equal(drop(plan, [a, b, c, d], 2), undefined)
  assert.ok(act(g, drop(plan, [c, a, b], 1)))
  assert.equal(g.ps[0].tables[0].people.length, 3)
  const path = motionPath(plan, g.event)
  assert.equal(path.to, 1)
  assert.equal(new Set(path.pieces).size, 3)
})
test('评论家单独入座并付费，入座后切换下一玩家', () => {
  const g = create(4)
  act(g, ['place', 3])
  const plan = planFor(g)
  const critic = plan.pieces.find((p) => p.critic)
  assert.ok(act(g, drop(plan, [critic], 0)))
  assert.equal(g.ps[0].money, 2)
  assert.equal(g.ps[0].criticAt, 0)
  assert.equal(g.actor, 1)
  assert.equal(motionPath(plan, g.event).pieces[0], critic)
})
