import test from 'node:test'
import assert from 'node:assert/strict'
import { active, moves, results } from './rules.js'
import { newRoom, join, begin, applyAction, playAI, snapshot, replaceOffline } from './room.js'

const token = (i) => String(i).repeat(32)
const action = (room, id, index, version = room.version) => applyAction(room, id, { index, version })

test('房间上限、保密选址、拒绝越权与过期操作', () => {
  const r = newRoom('主', 4)
  for (let i = 1; i < 4; i++) assert.equal(join(r, token(i), '领主' + i), i)
  assert.equal(join(r, token(4), '第五人'), -1)
  begin(r)
  assert.equal(action(r, 1, 0), true)
  assert.equal(action(r, 1, 1), false)
  const view = snapshot(r, 2)
  assert(!view.game.deck && !view.game.stock && !view.starts)
  assert(!JSON.stringify(view).includes(token(1)))
  assert(view.game.players[1].board.every((x) => !x))
  for (const id of [3, 0, 2]) assert(action(r, id, id))
  assert(!r.game.setup)
  assert(r.game.players[1].board[1])
  assert(r.game.players[3].board[18])
  const v = r.version
  const work = moves(r.game).findIndex((m) => m.op === 'work')
  assert(!action(r, 1, work))
  assert(!action(r, 0, -1))
  assert(!action(r, 0, 999))
  assert(action(r, 0, work))
  assert(!action(r, 0, work, v))
  assert.equal(active(r.game).workers, 3)
})
test('离线保留原座位，AI 接管后无法冒领', () => {
  const r = newRoom('主', 3)
  join(r, token(1), '客')
  begin(r)
  action(r, 0, 3)
  r.seats[1].online = false
  assert(!action(r, 1, 0))
  assert.equal(join(r, token(2), '路人'), -1)
  assert.equal(join(r, token(1), '客'), 1)
  replaceOffline(r, 1)
  assert(!r.seats[1].ai)
  r.seats[1].online = false
  replaceOffline(r, 1)
  assert(r.seats[1].ai)
  assert(!r.game.setup)
  assert.equal(join(r, token(1), '客'), -1)
})
test('两位真人与两位 AI 对局至结算，各客户端使用相同合法行动序号', () => {
  const r = newRoom('甲', 4)
  join(r, token(1), '乙')
  begin(r)
  action(r, 1, 1)
  action(r, 0, 3)
  let count = 0
  while (!r.game.over && count++ < 800) {
    if (playAI(r)) continue
    const seat = active(r.game).id
    const view = JSON.parse(JSON.stringify(snapshot(r, seat)))
    const actions = moves(view.game)
    assert.deepEqual(JSON.parse(JSON.stringify(moves(r.game))), actions)
    const index = actions.findIndex((m) => m.op !== 'buy')
    assert(action(r, seat, index))
  }
  assert.equal(r.game.round, 25)
  assert.deepEqual(results(snapshot(r, 1).game), results(r.game))
})
test('等待中有人离开，后排玩家保留原座位', () => {
  const room = newRoom('主', 4)
  join(room, token(1), '甲')
  join(room, token(2), '乙')
  room.seats[1].online = false
  begin(room)
  assert(room.seats[1].ai)
  assert.equal(room.seats[2].name, '乙')
  assert(action(room, 2, 0))
  assert(action(room, 0, 3))
  assert(!room.game.setup)
})
