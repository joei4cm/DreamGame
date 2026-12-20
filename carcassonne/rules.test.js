import assert from 'node:assert/strict'
import test from 'node:test'
import {
  ai,
  forecast,
  followers,
  newGame,
  placements,
  play,
  shape,
  supply,
  tileIds,
  riverTiles,
} from './rules.js'

function tile(id, x, z, r = 0, player, index = 0) {
  const t = { id, x, z, r }
  if (player != null) t.pawn = { player, index }
  return t
}

function setup(board, current, deck = []) {
  const g = newGame(2, false, 1)
  Object.assign(g, { board, current, deck })
  for (const t of board) if (t.pawn) g.left[t.pawn.player]--
  return g
}

test('经典 72 张，四向旋转，每个非城边的两半恰好各属于一处农田', () => {
  assert.equal(supply.length, 72)
  assert.equal(new Set(supply).size, 24)
  assert.equal(supply.filter((s) => s === 'D').length, 4)
  assert.equal(riverTiles.length, 12)
  assert.deepEqual(newGame(3, true, 7), newGame(3, true, 7))
  for (const id of tileIds)
    for (let r = 0; r < 4; r++) {
      const { edges, features } = shape(id, r)
      for (let p = 0; p < 8; p++) {
        const fields = features.filter((f) => f.type === 'F' && f.sides.includes(p))
        assert.equal(fields.length, edges[Math.floor(p / 2)] === 'C' ? 0 : 1, id)
        for (const f of fields) for (const i of f.cities) assert.equal(features[i].type, 'C')
      }
      for (const f of features)
        if (f.type !== 'F') for (const side of f.sides) assert.equal(edges[side], f.type)
    }
})

test('拒绝只接角、重叠、错边和重复认领，不改变原局。路另一边的田垄可派随从', () => {
  const g = setup([tile('D', 0, 0, 0, 0, 2)], 'U')
  const before = structuredClone(g)
  for (const m of [
    { x: 1, z: 1, r: 1 },
    { x: 0, z: 0, r: 1 },
    { x: 1, z: 0, r: 0 },
  ])
    assert.throws(() => play(g, m))
  const east = { x: 1, z: 0, r: 1 }
  assert.deepEqual(followers(g, east), [0, 1])
  assert.throws(() => play(g, east, 2))
  assert.deepEqual(g, before)
  g.left[0] = 0
  assert.deepEqual(followers(g, east), [])
  assert.throws(() => play(g, east, 0))
})

test('新派骑士完成两块小城，当回合计两分并归队，弃置无合法位置的牌再抽', () => {
  const g = setup([tile('E', 0, 0)], 'E', ['C', 'A'])
  const events = play(g, { x: 0, z: -1, r: 2 }, 0)
  assert.equal(events[0].points, 2)
  assert.equal(g.left[0], 7)
  assert.equal(g.current, 'A')
  assert.deepEqual(g.discarded, ['C'])
})

test('双城合并后平分名次，城徽与三块地合计八分，两人各得全额', () => {
  const g = setup([tile('E', 0, -1, 2, 0), tile('E', 0, 1, 0, 1)], 'F')
  const m = { x: 0, z: 0, r: 0 }
  assert.ok(!followers(g, m).includes(0))
  const events = play(g, m)
  assert.equal(events[0].type, 'C')
  assert.deepEqual(g.scores, [8, 8])
  assert.deepEqual(g.left, [7, 7])
})

test('同一路口外绕回来的两条路段在同一条路上只算一块地', () => {
  const g = setup([tile('X', 0, 0, 0, 1, 1), tile('V', 1, 0), tile('V', 0, 1, 2)], 'V')
  assert.equal(play(g, { x: 1, z: 1, r: 1 })[0].points, 4)
  assert.deepEqual(g.scores, [0, 4])
})

test('修道院检查八邻含斜角，终局另结未完工道路、城徽与修道院', () => {
  const board = []
  for (let x = -1; x <= 1; x++)
    for (let z = -1; z <= 1; z++)
      if (x !== 1 || z !== 1) board.push(x === 0 && z === 0 ? tile('B', 0, 0, 0, 1) : tile('B', x, z))
  const g = setup(board, 'B', ['B'])
  assert.equal(play(g, { x: 1, z: 1, r: 0 })[0].points, 9)
  const h = setup([tile('F', 0, 0, 0, 0), tile('A', 1, 0, 0, 1)], 'U')
  const events = play(h, { x: 1, z: 1, r: 0 }, 0)
  assert.deepEqual(
    events.map((e) => [e.type, e.points]),
    [
      ['C', 2],
      ['M', 3],
      ['R', 2],
    ],
  )
})

test('按城比较所有供田的农夫，分离农田平手各四分，隔路不供粮', () => {
  const both = setup([tile('D', 0, 0, 0, 0, 2), tile('E', 0, -1, 2, 1, 1)], 'B')
  play(both, { x: 0, z: 1, r: 0 })
  assert.deepEqual(both.scores, [4, 4])
  assert.deepEqual(both.left, [6, 6])
  const far = setup([tile('D', 0, 0, 0, 0, 3), tile('E', 0, -1, 2, 1, 1)], 'B')
  play(far, { x: 0, z: 1, r: 0 })
  assert.deepEqual(far.scores, [0, 4])
  const merged = setup(
    [tile('E', 0, 0, 1, 0, 1), tile('E', 1, 0, 3, 1, 1), tile('B', -2, 0, 0, 0, 1)],
    'B',
  )
  play(merged, { x: -1, z: 0, r: 0 })
  assert.deepEqual(merged.scores, [4, 0])
})

test('50 局河流继续延伸，无连续同向折返，不能占水，最后落湖', () => {
  for (let seed = 0; seed < 50; seed++) {
    const g = newGame(4, true, seed)
    for (let i = 0; i < 11; i++) {
      const moves = placements(g)
      const m = moves[(i + seed) % moves.length]
      assert.ok(m)
      assert.ok(!followers(g, m).includes(0))
      const bend = g.bend
      play(g, m)
      if (bend) assert.notEqual(g.bend, bend)
    }
    assert.equal(g.board[11].id, 'Lake')
    assert.equal(g.deck.length, 70)
    assert.deepEqual(g.discarded, [])
  }
})

test('经典与河流完整局，预览和 AI 不改原局，存读档后仍可继续，计分与随从守恒', () => {
  for (const [count, river, seed] of [
    [2, false, 31],
    [4, true, 40],
    [5, true, 99],
  ]) {
    let g = newGame(count, river, seed)
    const scores = g.scores.slice()
    while (!g.over) {
      const before = JSON.stringify(g)
      const m = ai(g)
      const estimate = forecast(g, m, m.index)
      assert.equal(JSON.stringify(g), before)
      if (g.board.length === 24) g = JSON.parse(before)
      const events = play(g, m, m.index)
      if (!g.over) assert.deepEqual(estimate, events)
      for (const e of events) for (const p of e.players) scores[p] += e.points
      assert.deepEqual(g.scores, scores)
      g.left.forEach((n, p) => assert.equal(n + g.board.filter((t) => t.pawn?.player === p).length, 7))
    }
    assert.equal(g.board.length + g.discarded.length, river ? 83 : 72)
    assert.equal(ai(g), null)
    assert.deepEqual(placements(g), [])
  }
})
test('最后一手按全桌终局实分争夺领先，考虑占领、合并与未完工的分数', () => {
  const g = setup(
    [
      tile('D', 0, 0),
      tile('J', 1, 0, 1, 0),
      tile('L', -1, 0, 0, 1, 4),
      tile('B', 0, 1, 0, 0),
      tile('E', 1, -1, 0, 1),
      tile('N', 0, -1, 2, 0),
      tile('V', 1, 1, 2, 1),
    ],
    'H',
  )
  g.scores = [0, 4]
  const before = structuredClone(g)
  const move = ai(g)
  assert.deepEqual(g, before)
  const difference = (m, i) => {
    const h = structuredClone(g)
    play(h, m, i)
    return h.scores[0] - h.scores[1]
  }
  const best = Math.max(
    ...placements(g).flatMap((m) => [-1, ...followers(g, m)].map((i) => difference(m, i))),
  )
  assert.equal(best, 1)
  assert.equal(difference(move, move.index), best)
})

test('公开牌面只预估当回合得分，不抽牌、不收随从或提前结算农田', () => {
  const g = setup([tile('D', 0, 0, 0, 1, 2), tile('B', 0, 1, 0, 0)], 'E')
  const move = { x: 0, z: -1, r: 2 }
  const { deck, seed, ...visible } = structuredClone(g)
  const before = structuredClone(visible)
  const preview = forecast(visible, move, 0)
  assert.deepEqual(visible, before)
  assert.deepEqual(forecast(visible, move), [])
  assert.deepEqual(
    preview.map(({ type, points, players }) => [type, points, players]),
    [['C', 2, [0]]],
  )
  const events = play(g, move, 0)
  assert.deepEqual(events.slice(0, 1), preview)
  assert.deepEqual(
    events.map((e) => e.type),
    ['C', 'M', 'F'],
  )
})
test('合城预览会返回两位并列赢家，棋子在确认后才归还', () => {
  const g = setup([tile('E', 0, -1, 2, 0), tile('E', 0, 1, 0, 1)], 'F', ['E'])
  const move = { x: 0, z: 0, r: 0 }
  const before = structuredClone(g)
  const events = forecast(g, move)
  assert.deepEqual(g, before)
  assert.deepEqual(events[0].players, [0, 1])
  assert.deepEqual(play(g, move), events)
  assert.deepEqual(g.left, [7, 7])
})
