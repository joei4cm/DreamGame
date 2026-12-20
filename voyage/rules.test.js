import test from 'node:test'
import assert from 'node:assert/strict'
import { cities, links, neighbors, route } from './cities.js'
import {
  create,
  active,
  act,
  bot,
  preview,
  actions,
  rank,
  winners,
  collection,
  geography,
} from './rules.js'
import { newRoom, join, begin, snapshot, replaceOffline, applyAction, playAI } from './room.js'

const fixed = () => 0
test('六大洲的 24 城均连通，过境不计访问，包机不可透支', () => {
  assert.equal(cities.length, 24)
  const reached = new Set([0])
  for (const i of reached) for (const n of neighbors[i]) reached.add(n)
  assert.equal(reached.size, 24)
  assert.equal(new Set(links.map((pair) => pair.slice().sort().join())).size, links.length)
  assert.deepEqual(route(0, 1), [0, 1])
  assert.deepEqual(route(0, 23), [0, 1, 23])
  assert.deepEqual(route(0, 20), [0, null, 20])
  const g = create(1, fixed)
  assert.equal(act(g, 20), false)
  assert.equal(act(g, 0), false)
  assert.equal(act(g, 23), true)
  assert.deepEqual(active(g).visited, [0, 23])
  assert.equal(active(g).tickets, 0)
})
test('先到先得，第二位仍可拿主题分。跨天轮换先手并补充委托', () => {
  const g = create(2, fixed)
  const id = g.stars[0]
  g.sky[0] = cities[id].theme
  assert.equal(preview(g, id, true).points, 9)
  assert(act(g, id, true))
  assert.equal(g.players[0].tickets, 2)
  assert.equal(g.players[0].stars, 1)
  assert.equal(g.stars.length, 2)
  assert.equal(preview(g, id).points, 4)
  assert(act(g, id))
  assert.equal(active(g).id, 1)
  assert.equal(g.day, 2)
  assert.equal(g.stars.length, 3)
  assert(!g.stars.includes(id))
  assert.equal(preview(g, 0).points, 0)
  assert(act(g, 0))
  assert.equal(g.players[1].tickets, 2)
})
test('收藏、寄出、六洲、整套奖励和票数上限', () => {
  const g = create(1, fixed),
    p = active(g)
  p.at = 20
  p.visited = [0, 4, 9, 14, 20]
  p.kept = [4, 9, 14]
  p.tickets = 3
  assert(!preview(g, 21, true).legal)
  assert.equal(geography(p), 5)
  const keep = preview(g, 19),
    send = preview(g, 19, true)
  assert(keep.set)
  assert(keep.details.some(([label, v]) => label === '六大洲' && v === 6))
  assert.equal(keep.points - send.points, 5)
  assert(act(g, 19))
  assert.equal(geography(p), 6)
  assert.equal(p.sets, 1)
  assert.deepEqual(collection(p.kept), [1, 1, 1, 1])
  assert(!preview(g, 18).details.some(([k]) => k === '六大洲'))
})
test('1–6 人均能完成 12 天，计分等于行动日志，终局拒绝行动', () => {
  for (let n = 1; n <= 6; n++) {
    const g = create(n, () => 0.28)
    for (let i = 0; i < 12 * n; i++) {
      const a = bot(g, fixed)
      assert(a.legal && act(g, a.to, a.send))
      assert(g.stars.length <= 3)
    }
    assert(g.over)
    assert.equal(actions(g).length, 0)
    assert(!act(g, 12))
    for (const p of g.players) {
      const history = g.log.filter((a) => a.id === p.id)
      assert.equal(history.length, 12)
      assert(history.every((a, i) => a.day === i + 1 && a.tickets >= 0 && a.tickets <= 3))
      assert.equal(
        p.score,
        history.reduce((s, a) => s + a.points, 0),
      )
      assert.equal(p.visited.length, p.sent.length + p.kept.length + 1)
    }
    assert(winners(g).includes(rank(g)[0]))
  }
})
test('同分看星标再看城市数，完全相同共享第一', () => {
  const g = create(3)
  assert.equal(winners(g).length, 3)
  g.players[1].visited.push(99)
  assert.equal(winners(g)[0].id, 1)
  g.players[2].stars++
  assert.equal(winners(g)[0].id, 2)
})
test('房主验证座位、轮次和航班，快照不含牌库和重连凭证', () => {
  const room = newRoom('甲', 2)
  const token = 'a'.repeat(32)
  assert.equal(join(room, token, '乙'), 1)
  assert.equal(join(room, 'b'.repeat(32), '丙'), -1)
  begin(room)
  const packet = { version: room.version, to: room.game.stars[0], send: true }
  assert(!applyAction(room, 1, packet))
  assert(!applyAction(room, 0, { ...packet, to: 58 }))
  assert(applyAction(room, 0, packet))
  assert(!applyAction(room, 1, packet))
  assert(!JSON.stringify(snapshot(room, 1)).includes(token))
  assert(!('deck' in snapshot(room, 0).game))
  room.seats[1].online = false
  assert.equal(join(room, token, '改名'), 1)
  assert.equal(room.seats[1].name, '乙')
  room.seats[1].online = false
  replaceOffline(room, 1)
  assert.equal(join(room, token, '乙'), -1)
  assert(playAI(room))
})
test('六人满局快照在传输限制内，空位自动补电脑', () => {
  const room = newRoom('主机', 6)
  begin(room)
  while (!room.game.over) {
    if (active(room.game).id === 0) {
      const a = bot(room.game)
      assert(applyAction(room, 0, { version: room.version, to: a.to, send: a.send }))
    } else assert(playAI(room))
  }
  assert(Buffer.byteLength(JSON.stringify(snapshot(room, 0))) < 150000)
})
