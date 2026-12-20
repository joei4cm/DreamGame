import test from 'node:test'
import assert from 'node:assert/strict'
import { newGame, actions, apply, chooseAI, scores } from './rules.js'
import { ITEMS, COMPANIONS, ADVENTURES, QUESTS, JOURNEYS, SOLO, CAMPS } from './cards.js'
const clone = structuredClone
const fresh = (settings = {}) => newGame({ seed: 7, ...settings })
const at = (kind, pos) => (a) => a.kind === kind && a.pos === pos
function take(g, match) {
  const list = actions(g)
  const index = list.findIndex(typeof match === 'string' ? (a) => a.kind === match : match)
  assert.ok(
    index >= 0,
    'missing ' + String(match) + ' in ' + g.phase + ' / ' + list.map((a) => a.label).join(','),
  )
  assert.ok(apply(g, index))
  return list[index]
}
function start(settings) {
  const g = fresh(settings)
  while (g.phase === 'corner') take(g, 'corner')
  return g
}
function force(g, phase) {
  g.phase = phase
  g.jobs = [{ phase }]
  return g.players[g.turn]
}
function inventory(g) {
  const cards = [...g.items, ...g.discard, ...g.companions, ...g.board.filter(Boolean)]
  for (const p of g.players) {
    cards.push(
      ...p.hand,
      ...p.party,
      ...p.retired,
      ...[p.leader, ...p.party].map((x) => x?.held).filter(Boolean),
    )
    assert.ok(p.clovers >= 0)
    assert.equal(p.quills + g.quests.filter((c) => c.signers.includes(p.id)).length, 2)
    if (p.role !== 4)
      assert.ok(p.party.length <= 3 + p.done.filter((c) => c.effects.includes('party')).length)
  }
  for (const job of g.jobs) {
    if (job.incoming) cards.push(job.incoming)
    if (job.phase === 'ability' && job.options) cards.push(...job.options)
  }
  assert.equal(cards.length, 96)
  assert.equal(new Set(cards.map((c) => c.id)).size, 96)
  assert.equal(
    [
      ...g.decks[1],
      ...g.decks[2],
      ...g.display.filter(Boolean),
      ...g.players.flatMap((p) => p.done.concat(p.reserve)),
    ].length,
    37,
  )
}
test('组件、篝火、任务位费用、逆序选角和非法行动', () => {
  for (const [deck, count] of [
    [ITEMS, 64],
    [COMPANIONS, 32],
    [ADVENTURES, 37],
    [QUESTS, 12],
    [JOURNEYS, 18],
    [SOLO, 12],
  ]) {
    assert.equal(deck.length, count)
    assert.equal(new Set(deck.map((c) => c.id)).size, count)
  }
  const g = fresh({ count: 4, roles: [2, 1, 3, 0] })
  assert.deepEqual(
    g.players.map((p) => p.role),
    [2, 1, 3, 0],
  )
  assert.deepEqual(
    g.board.flatMap((c, i) => (c.kind === 'companion' ? [i] : [])),
    CAMPS,
  )
  assert.deepEqual(g.quests.map((c) => c.letter).sort(), ['A', 'B', 'C'])
  assert.deepEqual(
    g.quests.map((c) => c.cost.join()),
    ['red,red,red', 'blue,blue,blue', 'green,green,green'],
  )
  const before = clone(g)
  for (const index of [4, -1, '0', null, 0.5]) assert.equal(apply(g, index), false)
  assert.deepEqual(g, before)
  for (let i = 3; i >= 0; i--) {
    assert.equal(actions(g).length, i + 1)
    assert.equal(g.turn, i)
    take(g, 'corner')
    assert.equal(g.players[i].hand.length, 2)
  }
  assert.equal(g.turn, 0)
  assert.equal(g.phase, 'move')
  inventory(g)
})
test('中心四种走法可旋转、只拿终点、占据同格则盲抽并按格序补牌', () => {
  const g = start(),
    p = g.players[0]
  p.pos = 12
  const destinations = (mode) =>
    actions(g)
      .filter((a) => a.mode === mode)
      .map((a) => a.pos)
      .sort((a, b) => a - b)
  assert.deepEqual(destinations('horse'), [1, 3, 5, 9, 15, 19, 21, 23])
  assert.deepEqual(destinations('cart'), [2, 7, 10, 11, 13, 14, 17, 22])
  assert.deepEqual(destinations('bird'), [0, 4, 6, 8, 16, 18, 20, 24])
  assert.deepEqual(destinations('walk'), [6, 7, 8, 11, 13, 16, 17, 18])
  const middle = g.board[6]
  const first = g.items[0]
  take(g, at('move', 0))
  assert.equal(g.board[6], middle)
  assert.equal(p.hand.at(-1), first)
  assert.ok(!g.event.text.includes(first.name))
  assert.deepEqual(p.used, ['bird'])
  take(g, 'clover')
  take(g, 'skip')
  assert.equal(g.board[0], null)
  assert.ok(g.board[4])
})
test('激活后可先预留再移动，装备替换并在本回合结束补齐', () => {
  const g = start()
  const p = force(g, 'activate')
  g.jobs.push({ phase: 'adventure' })
  p.hand = [clone(ITEMS[0])]
  const old = (p.leader.held = clone(ITEMS[1]))
  p.clovers = 1
  const target = g.display[0]
  take(g, (a) => a.target === p.leader.id)
  assert.equal(p.clovers, 0)
  assert.equal(p.leader.held.art, 0)
  assert.ok(g.discard.includes(old))
  take(g, (a) => a.kind === 'reserve' && a.card === target)
  assert.equal(g.display[0], null)
  assert.equal(p.reserve[0], target)
  take(g, 'move')
  assert.equal(g.phase, 'adventure')
  take(g, 'skip')
  assert.ok(g.display[0])
})
test('V17 第10页最高的山，先用装备再退役，仅参与者可退役', () => {
  const g = start(),
    p = force(g, 'adventure')
  const [howler, smith] = (p.party = clone([COMPANIONS[2], COMPANIONS[7]]))
  howler.held = clone(ITEMS[10])
  smith.held = clone(ITEMS[8])
  p.leader.held = clone(ITEMS[3])
  p.hand = clone([ITEMS[1], ITEMS[2], ITEMS[24]])
  p.clovers = 0
  const goal = clone(ADVENTURES[22])
  g.display = [goal]
  take(g, 'adventure')
  assert.ok(!actions(g).some((a) => a.card === howler))
  take(g, (a) => a.card === p.hand[0])
  take(g, 'cancel')
  assert.equal(p.hand.length, 3)
  take(g, 'adventure')
  take(g, (a) => a.card === smith)
  take(g, (a) => a.card === p.hand[0])
  take(g, (a) => a.confirm)
  assert.equal(p.done[0], goal)
  assert.equal(p.clovers, 1)
  assert.deepEqual(p.retired, [smith])
  assert.equal(p.hand[0].name, '木杖')
  assert.equal(g.discard.length, 5)
  assert.equal(p.party[0].held, null)
})
test('多类型伙伴不能一人兼两角；幸运草转换同伴与多件折扣叠加', () => {
  const g = start(),
    p = force(g, 'adventure')
  const goal = { ...ADVENTURES[22], needs: ['wanderer', 'noble'], retire: 1 }
  g.display = [goal]
  p.done = clone([ADVENTURES[3], ADVENTURES[4], ADVENTURES[19], ADVENTURES[27]])
  p.party = clone([COMPANIONS[6]])
  p.hand = clone([ITEMS[0]])
  p.clovers = 3
  const find = () => actions(g).find((a) => a.kind === 'adventure')
  assert.equal(find(), undefined)
  p.party.push(clone(COMPANIONS[2]))
  assert.equal(find().cost, 3)
  p.clovers = 2
  assert.equal(find(), undefined)
  p.hand = [clone(ITEMS[12])]
  assert.equal(find().cost, 2)
  take(g, 'adventure')
  take(g, (a) => a.confirm)
  assert.equal(p.clovers, 1)
  assert.equal(p.hand.length, 0)
})
test('超过队伍上限先退役旧伙伴，丢弃其装备，公共任务仍计其类型', () => {
  const g = start(),
    p = g.players[0]
  p.party = clone([COMPANIONS[4], COMPANIONS[7], COMPANIONS[2]])
  const old = p.party[0]
  old.held = clone(ITEMS[5])
  const newcomer = g.board[3]
  take(g, at('move', 3))
  assert.equal(g.phase, 'retire')
  assert.ok(actions(g).every((a) => a.card !== newcomer))
  take(g, (a) => a.card === old)
  assert.equal(p.retired[0], old)
  assert.equal(old.held, null)
  assert.ok(p.party.includes(newcomer))
  g.quests = [{ ...QUESTS[1], signers: [0] }]
  assert.ok(scores(g)[0].quests >= 3)
})
test('旅程须先离开再重访，完成后立即领奖换卡，未完成按已访问格数计分', () => {
  const g = start({ advanced: true })
  const p = g.players[0]
  g.jobs[0].options[0].spots = [p.pos, 3, 7]
  take(g, 'journey')
  take(g, 'journey')
  assert.deepEqual(p.visited, [])
  p.visited = [3, 7]
  p.pos = 9
  assert.equal(scores(g)[0].journeys, 2)
  const old = p.journey
  take(g, at('move', 4))
  assert.equal(g.phase, 'journey')
  assert.equal(p.trips[0], old)
  take(g, 'journey')
  assert.equal(g.phase, 'activate')
  assert.equal(scores(g)[0].journeys, old.vp)
})
test('驯鹰人按图优先移动，立刻用两草抽牌，按箭头跳过无法完成的牌并保留万能牌', () => {
  const g = start({ solo: true, difficulty: 'hardcore', advanced: false })
  g.turn = 1
  const p = g.players[1]
  p.bird = 24
  p.clovers = 1
  g.jobs = [
    { phase: 'falcon', part: 'bird' },
    { phase: 'falcon', part: 'hunter' },
    { phase: 'falcon', part: 'resolve' },
  ]
  g.soloDeck = clone([SOLO[6], SOLO[3]])
  take(g, 'falcon')
  assert.equal(p.bird, 19)
  assert.equal(p.clovers, 0)
  assert.equal(p.hand.length, 4)
  take(g, 'falcon')
  assert.equal(p.pos, 10)
  p.hand = clone([ITEMS[5], ITEMS[6], ITEMS[7], ITEMS[15]])
  g.display = clone([ADVENTURES[21], ADVENTURES[1], ADVENTURES[0]])
  take(g, 'falcon')
  assert.equal(p.done[0].art, 1)
  assert.equal(p.hand[0].color, 'gold')
  assert.equal(scores(g)[1].items, 1)
})
test('公开任务报名上限、计分封顶，退役纳入、领袖与预留不计', () => {
  const g = start(),
    p = force(g, 'adventure')
  g.quests = [
    { ...QUESTS[1], signers: [1, 2, 3] },
    { ...QUESTS[10], signers: [0] },
    { ...QUESTS[5], signers: [1, 0] },
  ]
  p.quills = 0
  p.done = clone(ADVENTURES.slice(20, 23))
  p.reserve = [clone(ADVENTURES[23])]
  p.retired = clone([0, 1, 7, 10, 17].map((i) => COMPANIONS[i]))
  assert.equal(scores(g)[0].quests, 2 + 4 + 1 + 6)
  assert.ok(!actions(g).some((a) => a.kind === 'quest'))
})
test('四人数、两面角色、标准与进阶和四种猎人难度完整对局，保存恢复后动作不变', () => {
  for (let n = 0; n < 24; n++) {
    const count = 1 + (n % 4),
      difficulty = ['easy', 'medium', 'hard', 'hardcore'][Math.floor(n / 4) % 4]
    let g = fresh({
      count,
      difficulty,
      advanced: !!(Math.floor(n / 4) % 2),
      side: n % 3 ? 'A' : 'B',
      seed: n,
    })
    const seats = g.players.length
    let moved = 0
    if (count === 1) assert.equal(g.soloDeck.length, 6)
    while (!g.over && g.seq < 600) {
      const index = chooseAI(g)
      const a = actions(g)[index]
      if (g.seq === 12) {
        g = JSON.parse(JSON.stringify(g))
        assert.deepEqual(actions(g)[index].label, a.label)
      }
      if ((g.phase === 'move' && a.kind === 'move') || (g.phase === 'falcon' && a.bird)) moved++
      assert.ok(apply(g, index))
      inventory(g)
    }
    assert.equal(moved, seats * 12)
    assert.equal(g.phase, 'end')
    assert.ok(g.winners.length)
    assert.equal(chooseAI(g), -1)
    assert.deepEqual(actions(g), [])
    if (count === 1) assert.equal(scores(g)[1].journeys, g.advanced ? 5 : 0)
  }
})
test('第 20 页步行叠加、骑马前交换、途经拿取与角落触发', () => {
  const g = start(),
    p = g.players[0]
  p.pos = 12
  p.done = clone([ADVENTURES[0], ADVENTURES[15]])
  assert.ok(actions(g).some((a) => a.mode === 'walk' && a.pos === 0))
  p.done = clone([ADVENTURES[5], ADVENTURES[30]])
  take(g, (a) => a.kind === 'ability' && a.mode === 'horse')
  const before = g.board.slice()
  const pair = take(g, 'ability')
  assert.equal(before[pair.pos], g.board[pair.to])
  assert.ok(actions(g).every((a) => a.mode === 'horse'))
  const old = p.clovers
  const move = take(g, 'move')
  const pickup = take(g, 'take')
  assert.ok(move.path.slice(0, -1).includes(pickup.pos))
  assert.equal(g.board[pickup.pos], null)
  take(g, 'ability')
  assert.equal(p.clovers, old + 1)
  assert.equal(g.phase, 'activate')
})
test('先用奖励幸运草抽取刚弃掉的物品，再补牌；私密物品不写入日志', () => {
  const g = start(),
    p = force(g, 'adventure')
  const goal = clone(ADVENTURES[2])
  g.display = [goal]
  p.hand = clone([ITEMS[8], ITEMS[9], ITEMS[7]])
  p.party = clone([COMPANIONS[1]])
  p.clovers = 0
  g.items = []
  take(g, 'adventure')
  take(g, (a) => a.confirm)
  assert.equal(p.clovers, 2)
  take(g, 'draw')
  assert.equal(p.clovers, 0)
  assert.equal(g.event.private, true)
  assert.equal(g.log.at(-1).includes(p.hand[0].name), false)
  assert.equal(g.turn, 1)
})
test('第二天结束调整中央牌位；同分比手中物品，仍平则共享胜利', () => {
  const g = start(),
    mid = g.display[2]
  g.turn = 1
  g.round = 2
  g.step = 3
  force(g, 'adventure')
  take(g, 'skip')
  assert.equal(g.round, 3)
  assert.deepEqual(
    g.display.map((c) => c.level),
    [1, 1, 2, 2, 2],
  )
  assert.equal(g.decks[1].at(-1), mid)
  g.turn = 1
  g.round = 4
  g.step = 3
  force(g, 'adventure')
  const other = clone(g)
  take(g, 'skip')
  assert.deepEqual(g.winners, [0, 1])
  other.players[0].hand.pop()
  take(other, 'skip')
  assert.deepEqual(other.winners, [1])
})
