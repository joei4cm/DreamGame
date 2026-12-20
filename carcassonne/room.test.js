import test from 'node:test'
import assert from 'node:assert/strict'
import {
  nickname,
  newRoom,
  join,
  begin,
  snapshot,
  replaceOffline,
  preview,
  applyAction,
  playAI,
} from './room.js'
import { ai, placements } from './rules.js'
function full(river = false, n = 3) {
  const room = newRoom('城主', n, river)
  for (let i = 1; i < n; i++) assert.equal(join(room, String(i).repeat(32), '旅人' + i), i)
  begin(room)
  return room
}
test('私密房间只给本人回座，牌堆和私密凭据不进入公开视图', () => {
  const r = full(true, 5),
    s = snapshot(r, 0)
  assert.equal(nickname('<沈&城>'), '沈城')
  assert.equal(join(r, '7'.repeat(32), '后来者'), -1)
  assert.deepEqual(
    s.riverMoves.map(({ legal, ...m }) => m),
    placements(r.game),
  )
  assert.ok(!('deck' in s.game) && !('seed' in s.game))
  assert.ok(s.seats.every((x) => !('token' in x)))
  assert.ok(!snapshot(r, 1).riverMoves)
  r.seats[2].online = false
  assert.equal(join(r, '2'.repeat(32), '改名者'), 2)
  assert.equal(r.seats[2].name, '旅人2')
  assert.equal(replaceOffline(r, 2), false)
  r.seats[2].online = false
  assert.equal(replaceOffline(r, 2), true)
  assert.equal(join(r, '2'.repeat(32), '旅人2'), -1)
})
test('试放、非法随从、错序与旧包不可修改牌局', () => {
  const r = full(),
    packet = { revision: r.revision, rotation: 0, move: ai(r.game) },
    before = structuredClone(r)
  packet.rotation = packet.move.r
  assert.deepEqual(preview(r, 0, packet).move, packet.move)
  assert.equal(preview(r, 0, { ...packet, rotation: (packet.rotation + 1) % 4 }), undefined)
  assert.equal(preview(r, 1, packet), undefined)
  assert.equal(applyAction(r, 1, packet), false)
  for (const bad of [{ x: 100 }, { index: '0' }, { r: -1 }, { index: 34 }, { index: -2 }]) {
    const p = { ...packet, move: { ...packet.move, ...bad } }
    assert.equal(preview(r, 0, p), undefined)
    assert.equal(applyAction(r, 0, p), false)
  }
  assert.deepEqual(r, before)
  assert.equal(applyAction(r, 0, packet), true)
  assert.equal(applyAction(r, 0, packet), false)
  assert.equal(begin(r), false)
})
test('河流与经典局可由房主从存储恢复、电脑补位、完整计分、原桌再开', () => {
  for (const river of [false, true]) {
    let room = full(river)
    room.seats[1].online = false
    replaceOffline(room, 1)
    while (!room.game.over) {
      const t = room.game.turn
      if (t === 1) assert.ok(playAI(room))
      else assert.ok(applyAction(room, t, { revision: room.revision, move: ai(room.game) }))
      if (room.history.length === 12) room = JSON.parse(JSON.stringify(room))
    }
    const s = snapshot(room, 2)
    assert.equal(s.game.board.length + s.game.discarded.length, river ? 83 : 72)
    const sums = [0, 0, 0]
    for (const m of s.history) for (const a of m.awards) for (const i of a.players) sums[i] += a.points
    assert.deepEqual(sums, s.game.scores)
    assert.equal(begin(room), true)
    assert.equal(room.history.length, 0)
    assert.equal(room.seats[2].name, '旅人2')
  }
})
