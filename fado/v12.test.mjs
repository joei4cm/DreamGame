import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { act, bot, create, choices, results, adScore, sum } from './rules.js'
import { setupAlfama, alfamaAction, alfamaMove } from './alfama.js'
import { tuning, symbols } from './balance.js'
import { records, sampleCues } from './recordings.js'
import { pieces } from './coins.js'

function play(g, ...packet) {
  assert.ok(act(g, packet), g.phase + ' · ' + JSON.stringify(packet))
}
const auto = () => create(2, { solo: true })
const artist = (type, fame) => ({ type, fame, name: 'Test', notation: 1 })
const faceCount = (g) => g.stock.map((v, i) => v + sum(g.ps.map((p) => p.notes[i])))
test('v12 pp.2–5 · 硬币面额、牌组、开局谱号与乐手赠送符号', () => {
  const g = create(4),
    deck = [...g.deck, ...g.songs]
  assert.deepEqual(
    [3, 5, 7].map((points) => deck.filter((s) => s.points === points).length),
    [6, 4, 8],
  )
  assert.deepEqual(
    g.market.map((a) => a.map((m) => m.notation)),
    [
      [2, 0, 1, 3, 1, 0],
      [1, 0, 2, 3, 2, 0],
      [0, 1, 0, 2, 3, 3],
    ],
  )
  assert.deepEqual(
    symbols,
    g.market.map((a) => a.map((m) => m.notation)),
  )
  assert.deepEqual(faceCount(g), tuning.noteCopies)
  assert.equal(sum(faceCount(g)), 33)
  assert.ok(pieces(173).every((n) => [1, 5, 10].includes(n)))
  assert.ok(create().awards.some((a) => String(a) === '12,6'))
  for (const [name, need] of Object.entries({
    Menor: [0, 1, 2, 2],
    Corrido: [0, 1, 1, 3],
    Cravo: [0, 1, 2, 3],
    Lopes: [0, 1, 2],
    Mouraria: [0, 1, 3],
  }))
    assert.deepEqual(deck.find((s) => s.name === name).need, need)
})
test('p.4 · 可仅派遣，不能回原处或进入己方挤出位所在区域', () => {
  const g = create()
  play(g, 'place', 5)
  play(g, 'end')
  play(g, 'place', 5)
  play(g, 'resolve', 1)
  play(g, 'skip')
  play(g, 'end')
  assert.equal(act(g, ['place', 5]), false)
  play(g, 'place', 0)
  play(g, 'end')
  assert.equal(g.ps[0].money, 5)
})
test('pp.7–9 · 音符按种类取还，耗尽不能选，堆顶不可抢选', () => {
  const g = create()
  g.songs[0] = { name: 'Lopes', points: 3, need: [0, 1, 2] }
  const top = g.deck[0]
  for (const i of [1, 2]) {
    g.ps[0].notes[i]++
    g.stock[i]--
  }
  play(g, 'place', 4)
  assert.equal(act(g, ['compose', 4]), false)
  play(g, 'compose', 0)
  assert.equal(g.songs[0], top)
  assert.equal(g.ps[0].points, 3)
  assert.deepEqual(faceCount(g), tuning.noteCopies)
  play(g, 'place', 4)
  play(g, 'resolve', 1)
  play(g, 'skip')
  g.stock[2] = 0
  assert.equal(act(g, ['note', 2]), false)
})
test('p.9 · 看板挤出接客可选对应两侧，吧台不接受评论家', () => {
  for (const r of [5, 6]) {
    const g = create()
    g.street.forEach((s) => (s.people = [1, 1]))
    play(g, 'place', r)
    play(g, 'end')
    play(g, 'place', r)
    play(g, 'resolve', 3)
    assert.deepEqual(
      choices(g)
        .filter((o) => o.action[0] === 'bar')
        .map((o) => o.action[1]),
      [r - 5, r - 4],
    )
    play(g, 'bar', r - 5, 1, 0)
    assert.deepEqual(g.ps[0].bar, [1])
  }
})
test('pp.10–13 · 书中关店例完整结算', () => {
  const g = create(),
    p = g.ps[0]
  p.track = 3
  p.critic = true
  p.criticAt = 0
  g.street[1].critic = false
  p.tables = [{ table: 1, people: [2, 1, 2] }]
  p.bar = [0, 2]
  p.band = [artist(0, 1), artist(1, 2), artist(2, 3)]
  play(g, 'place', 7)
  play(g, 'close')
  assert.equal(p.money, 11)
  play(g, 'clap', 0, 2)
  play(g, 'clap', 2, 2, 2)
  play(g, 'clap', 1, 0, 1)
  assert.equal(g.applause.length, 0)
  play(g, 'done')
  play(g, 'dismiss', 0)
  play(g, 'renew')
  play(g, 'return', 1)
  assert.equal(p.points, 2)
  assert.equal(p.track, 5)
  assert.deepEqual(
    p.band.map((m) => m?.fame ?? 0),
    [0, 3, 4],
  )
  assert.equal(p.tables.length + p.bar.length, 0)
  assert.ok(g.street[1].critic)
})
test('p.14 · 名次并列、零方块和乐谱封顶', () => {
  const g = create(4),
    a = [3, 2, 2, 0]
  assert.deepEqual(
    a.map((_, i) => adScore(a, [14, 8, 5], i)),
    [14, 6, 6, 0],
  )
  g.ps[0].sheets = Array(6).fill({})
  assert.equal(results(g)[0].parts[4], 15)
})
test('p.15 · 重复掷六跨到西街、西市。人类挤出 Alfama 无奖励，反向照常选', () => {
  const g = create()
  setupAlfama(g, () => 6)
  assert.deepEqual(
    [4, 2, 0].map((r) => g.board[r][0].id),
    [0, 1, 2],
  )
  play(g, 'place', 4)
  assert.equal(g.phase, 'action')
  play(g, 'note', 1)
  assert.equal(alfamaMove(g).worker.id, 1)
  assert.deepEqual(bot(g), ['place', 1])
  play(g, ...bot(g))
  play(g, ...bot(g))
  assert.equal(g.ps[1].money, 0)
  assert.equal(sum(g.ps[1].notes), 2)
  const h = create()
  setupAlfama(h, () => 1)
  play(h, 'place', 4)
  play(h, 'end')
  assert.deepEqual(bot(h), ['place', 4])
  play(h, ...bot(h))
  assert.equal(h.actor, 0)
  play(h, 'resolve', 1)
  play(h, 'cash', 2)
  assert.equal(h.ps[0].money, 7)
})
test('p.15 · 乐手先左、高名气、同级取左上，街头同数优先中组，先灰再棕', () => {
  const g = auto()
  g.market[0][1].fame = g.market[0][2].fame = 4
  g.market[1][0].fame = 5
  assert.deepEqual(alfamaAction(g, 0).action, ['hire', 0, 1])
  g.ps[1].band[0] = artist(0, 2)
  assert.deepEqual(alfamaAction(g, 0).action, ['hire', 1, 0])
  g.street[1].people = [1, 1, 2, 0]
  assert.deepEqual(alfamaAction(g, 2).action, ['seat', 1, 0, 0, 2])
})
test('p.16 · 关店跟随，不动工人，按桌数全体升名气，空店移方块', () => {
  for (const empty of [true, false]) {
    const g = auto(),
      p = g.ps[1]
    p.band = [artist(0, 4), artist(1, 1), null]
    if (!empty)
      p.tables = [
        { table: 0, people: [1] },
        { table: 1, people: [2, 0] },
      ]
    play(g, 'place', 7)
    play(g, 'close')
    play(g, 'done')
    play(g, 'renew')
    const board = structuredClone(g.board)
    play(g, ...bot(g))
    assert.deepEqual(g.board, board)
    assert.equal(p.money, 0)
    assert.equal(p.track, empty ? 1 : 0)
    assert.equal(p.points, empty ? 0 : 9)
    assert.equal(p.band[1].fame, empty ? 1 : 3)
    assert.equal(g.turn, 0)
  }
})
test('p.16 · 整圈无合法行动时回店，下一轮优先从店里出发', () => {
  const g = create()
  setupAlfama(g, () => 4)
  const p = g.ps[1]
  p.band = [0, 1, 2].map((i) => artist(i, 1))
  p.tables = [
    { table: 0, people: [1] },
    { table: 1, people: [1] },
  ]
  const move = alfamaMove(g)
  assert.deepEqual(move.action, ['place', 8])
  g.actor = g.turn = 1
  play(g, 'place', 8)
  play(g, 'autoClose')
  g.alfama.anchor = 4
  assert.equal(alfamaMove(g).worker.id, move.worker.id)
  assert.deepEqual(alfamaMove(g).action, ['place', 2])
})
test('p.16 · 万能音符取堆顶、宣传优先最高名气，平手看板 Alfama 先得高分', () => {
  const g = auto(),
    p = g.ps[1]
  const top = g.deck[0],
    available = [...g.songs]
  p.notes = [top.need.length, 0, 0, 0]
  g.phase = 'action'
  g.destination = 4
  g.turn = g.actor = 1
  play(g, 'write')
  assert.equal(p.sheets[0], top)
  assert.deepEqual(g.songs, available)
  p.band = [artist(0, 2), artist(1, 4), null]
  assert.deepEqual(alfamaAction(g, 5).action, ['post', 1])
  g.ads[0] = [2, 2]
  for (const row of results(g)) assert.equal(row.parts[3], g.awards[0][1 - row.id])
})
test('Alfama 全局含序列化，现金、客人和音符守恒', () => {
  for (let seed = 1; seed <= 4; seed++) {
    const old = Math.random
    let x = seed
    try {
      Math.random = () => (x = (Math.imul(x, 1664525) + 1013904223) >>> 0) / 2 ** 32
      let g = auto()
      while (!g.over && g.seq < 1200) {
        play(g, ...bot(g))
        if (g.seq % 13 === 0) g = JSON.parse(JSON.stringify(g))
        assert.equal(g.ps[1].money, 0)
        assert.deepEqual(faceCount(g), tuning.noteCopies)
        assert.ok(g.stock.every((n) => n >= 0))
        assert.equal(
          g.bag.length +
            g.discard.length +
            sum(g.street.map((s) => s.people.length)) +
            sum(g.ps.map((p) => p.bar.length + sum(p.tables.map((t) => t.people.length)))),
          18,
        )
      }
      assert.ok(g.over)
    } finally {
      Math.random = old
    }
  }
})
test('两张历史唱片的前奏闭口，开唱后嘴形变化，跳转后按播放位置恢复', () => {
  for (const track of records.filter((t) => !t.instrumental)) {
    const data = readFileSync(new URL('./' + track.stem + '.bin', import.meta.url))
    assert.equal(sampleCues(data, 5).voice, 0)
    const frames = Array.from({ length: 100 }, (_, i) => sampleCues(data, track.entry + i / 30))
    assert.ok(frames.some((f) => f.voice > 0.5))
    assert.ok(frames.some((f) => f.pick > 0.5))
    assert.equal(sampleCues(data, 2).voice, 0)
  }
})
test('p.9 · 推广必须有空位，六级乐手占榜后不可换、不可签', () => {
  const g = create(4)
  g.ads[0] = [4, 2, 3, 1]
  g.ps[0].band[0] = artist(0, 3)
  g.bill[1] = artist(1, 6)
  g.ps[0].money = 40
  play(g, 'place', 5)
  assert.equal(act(g, ['post', 0]), false)
  assert.equal(act(g, ['sign', 1]), false)
  g.ads[0][1]--
  play(g, 'post', 0)
  assert.equal(g.ps[0].points, 3)
  assert.equal(sum(g.ads[0]), 10)
})
test('p.12 · 两位非首位登顶的乐手在掌声之后依次决定去留', () => {
  const g = create(),
    p = g.ps[0]
  p.band = [artist(0, 5), artist(1, 5), null]
  p.tables = [
    { table: 0, people: [0, 1] },
    { table: 1, people: [2, 2, 1] },
  ]
  p.bar = [0]
  g.milestones[0] = g.milestones[1] = 1
  play(g, 'place', 7)
  play(g, 'close')
  play(g, 'clap', 0, 0, 2, 2)
  play(g, 'clap', 1, 0, 1, 1)
  play(g, 'done')
  play(g, 'retire')
  play(g, 'retain')
  assert.equal(p.points, 6)
  assert.equal(g.phase, 'renew')
  assert.equal(p.band[1].fame, 6)
  play(g, 'renew')
})

test('器乐唱片具有真实起音，歌手全程闭口', () => {
  const t = records.find((a) => a.instrumental)
  const data = readFileSync(new URL('./' + t.stem + '.bin', import.meta.url))
  assert.ok(Math.abs(data.length / 120 - 183) < 0.1)
  assert.ok(data.every((v, i) => i % 4 !== 0 || v === 0))
  assert.ok(data.some((v, i) => i % 4 === 3 && v > 160))
})
