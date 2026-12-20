import {
  CAMPS,
  MOVES,
  WORDS,
  EFFECT,
  ITEMS,
  COMPANIONS,
  ADVENTURES,
  JOURNEYS,
  QUESTS,
  SOLO,
  LEADERS,
} from './cards.js'

const corners = [0, 4, 20, 24],
  levels = { easy: 'AB', medium: 'BC', hard: 'AD', hardcore: 'CD' }
const sum = (a) => a.reduce((v, n) => v + n, 0)
const active = (g) => g.players[g.turn]
const team = (p) => (p.leader ? [p.leader, ...p.party] : [])
const goods = (p) => [
  ...team(p)
    .map((c) => c.held)
    .filter(Boolean),
  ...p.hand,
]
const passive = (p, e) => p.done.filter((c) => c.trigger === 'always' && c.effects.includes(e)).length
const triggered = (p, ...keys) =>
  p.done.filter((c) => keys.includes(c.trigger)).flatMap((c) => c.effects)
const at = (pos, dx, dy) => {
  const x = (pos % 5) + dx,
    y = Math.floor(pos / 5) + dy
  return x >= 0 && x < 5 && y >= 0 && y < 5 ? x + 5 * y : -1
}
const ortho = [
    [0, -1],
    [1, 0],
    [0, 1],
    [-1, 0],
  ],
  diags = [
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ],
  around = ortho.concat(diags)
const square = (i) => 'ABCDE'[i % 5] + (1 + Math.floor(i / 5))
const occupied = (g, i) => g.players.some((p) => p.pos === i || p.bird === i)
const offers = (g, p) => [
  ...p.reserve,
  ...g.display.filter(Boolean),
  ...g.quests.filter((q) => p.quills && q.signers.length < 3 && !q.signers.includes(p.id)),
]
function shuffle(g, deck) {
  for (let i = deck.length - 1; i > 0; i--) {
    g.rng = (Math.imul(1664525, g.rng) + 1013904223) >>> 0
    const j = Math.floor((g.rng / 4294967296) * (i + 1))
    ;[deck[j], deck[i]] = [deck[i], deck[j]]
  }
  return deck
}
function item(g) {
  if (!g.items.length) g.items = shuffle(g, g.discard.splice(0))
  return g.items.shift() ?? null
}
function draw(g, p) {
  const card = item(g)
  if (card) p.hand.push(card)
  return card
}
function luck(g, p, n) {
  p.clovers += n
  if (p.role === 4) while (p.clovers >= 2 && draw(g, p)) p.clovers -= 2
}
function fill(g) {
  for (let i = 0; i < 25; i++)
    if (!g.board[i] && !occupied(g, i))
      g.board[i] = CAMPS.includes(i) ? (g.companions.shift() ?? null) : item(g)
  for (let i = 0; i < 5; i++)
    if (!g.display[i]) {
      const lev = i < (g.round <= 2 ? 3 : 2) ? 1 : 2
      g.display[i] = g.decks[lev].shift() ?? g.decks[3 - lev].shift() ?? null
    }
}
function journal(g, text) {
  g.log.push(text)
  if (g.log.length > 140) g.log.shift()
}
function note(g, text, card) {
  g.event.text = text
  if (card) {
    g.event.card = card
    if (card.kind === 'item' && g.event.kind !== 'corner') g.event.private = true
  }
  journal(g, active(g).name + ' · ' + text)
}
function start(g) {
  g.activated = []
  if (active(g).role === 4)
    g.jobs = [
      { phase: 'falcon', part: 'bird' },
      { phase: 'falcon', part: 'hunter' },
      { phase: 'falcon', part: 'resolve' },
    ]
  else g.jobs = [{ phase: 'move' }, { phase: 'activate' }, { phase: 'adventure' }]
}
function finishTurn(g) {
  fill(g)
  g.turn = (g.turn + 1) % g.players.length
  if (!g.turn && ++g.step > 3) {
    g.step = 1
    for (const p of g.players) p.used = []
    if (g.round === 4) {
      g.step = 3
      g.over = true
      g.phase = 'end'
      const list = scores(g)
      const best = Math.max(...list.map((x) => x.total))
      const winners = g.players.filter((p) => list[p.id].total === best)
      const most = Math.max(...winners.map((p) => p.hand.length))
      g.winners = winners.filter((p) => p.hand.length === most).map((p) => p.id)
      g.prompt = g.winners.map((i) => g.players[i].name).join('、') + '获胜 · ' + best + ' 分'
      journal(g, g.prompt)
      return
    }
    if (++g.round === 3 && g.display[2]?.level === 1) {
      g.decks[1].push(g.display[2])
      g.display[2] = null
      fill(g)
    }
    if (g.solo) g.soloDeck = shuffle(g, g.soloDiscard.splice(0))
    journal(g, '第 ' + g.round + ' 天 · 所有移动标记已收回')
  }
  start(g)
}
function journey(g, isSetup = false) {
  const options = g.journeys.splice(0, 2)
  if (options.length) g.jobs.unshift({ phase: 'journey', options, isSetup })
}
export function newGame({
  count = 2,
  solo = false,
  difficulty = 'medium',
  advanced = false,
  side = 'A',
  seed = Math.floor(Math.random() * 4294967296),
  roles = [0, 1, 2, 3],
} = {}) {
  solo = !!solo || count === 1
  if (solo) count = 2
  if (!Number.isInteger(count) || count < 2 || count > 4) throw RangeError('人数应为 1–4')
  if (typeof difficulty === 'number') difficulty = Object.keys(levels)[difficulty]
  if (!Object.hasOwn(levels, difficulty) || !['A', 'B'].includes(side))
    throw RangeError('难度或角色面无效')
  const g = {
    turn: solo ? 0 : count - 1,
    step: 1,
    round: 1,
    solo,
    advanced,
    side,
    difficulty,
    rng: seed >>> 0,
    seq: 0,
    event: null,
    log: [],
    winners: [],
    over: false,
    board: Array(25).fill(null),
    display: Array(5).fill(null),
    players: [],
    jobs: [{ phase: 'corner' }],
    discard: [],
    soloDiscard: [],
    falconCard: null,
  }
  const pile = (cards) => shuffle(g, structuredClone(cards))
  g.items = pile(ITEMS)
  g.companions = pile(COMPANIONS)
  g.decks = { 1: pile(ADVENTURES.slice(0, 20)), 2: pile(ADVENTURES.slice(20)) }
  g.quests = shuffle(
    g,
    ['A', 'B', 'C'].map((letter) => pile(QUESTS.filter((c) => c.letter === letter))[0]),
  )
  g.quests.forEach((c, i) => (c.cost = Array(3).fill(['red', 'blue', 'green'][i])))
  g.journeys = advanced ? pile(JOURNEYS) : []
  g.soloDeck = solo ? pile(SOLO.filter((c) => levels[difficulty].includes(c.letter))) : []
  fill(g)
  const available = [0, 1, 2, 3]
  for (let i = 0; i < count; i++) {
    const falcon = solo && i === 1
    const role = falcon ? 4 : available.splice(Math.max(0, available.indexOf(roles[i])), 1)[0]
    const leader = falcon ? null : structuredClone(LEADERS[side][role])
    const p = {
      id: i,
      role,
      name: leader?.name ?? '驯鹰人',
      leader,
      pos: falcon ? 12 : -1,
      bird: falcon ? 12 : -1,
      party: [],
      retired: [],
      used: [],
      hand: [],
      reserve: [],
      done: [],
      quills: 2,
      clovers: falcon ? 0 : 1,
      journey: null,
      visited: [],
      trips: [],
    }
    if (falcon) {
      p.hand.push(g.board[12])
      g.board[12] = null
    }
    draw(g, p)
    g.players.push(p)
  }
  journal(g, '启程 · 从末席起逆序选择角落')
  ready(g)
  return g
}

// Pay only for missing symbols. Each selected item is a real physical
// card. Fixed-color discounts are not interchangeable with clovers.
function itemPlan(p, card, chosen = []) {
  const pile = goods(p)
  const cost = card.cost.slice()
  if (p.role !== 4)
    for (const c of p.done)
      if (c.trigger === 'always') {
        const i = cost.indexOf(c.effects[0])
        if (i >= 0) cost.splice(i, 1)
      }
  const flexible = p.role === 4 ? 0 : passive(p, 'gold')
  const size = Math.max(0, cost.length - flexible)
  if (size > pile.length || chosen.length > size) return null
  const selected = chosen.map((id) => pile.find((c) => c.id === id))
  const match = (c) => {
    const i = cost.indexOf(c.color)
    if (i < 0) return false
    cost.splice(i, 1)
    return true
  }
  let convert = 0
  for (const c of selected) if (c.color !== 'gold' && !match(c)) convert++
  for (const mode of ['match', 'wild', 'convert']) {
    for (const c of pile) {
      if (selected.length === size) break
      if (selected.includes(c)) continue
      if (mode === 'match' && !match(c)) continue
      if (mode === 'wild' && c.color !== 'gold') continue
      if (mode === 'convert') convert++
      selected.push(c)
    }
  }
  return { items: selected, convert }
}
// Enumerate distinct participants to avoid using a dual-type companion twice.
// Retiring imposes a constraint on who must participate, not just a headcount.
function plan(p, card, chosen = [], leaving = []) {
  const bill = itemPlan(p, card, chosen)
  if (!bill) return null
  if (p.role === 4) return bill.convert ? null : { ...bill, retired: [], cost: 0 }
  const needs = card.needs ?? [],
    retire = card.retire ?? 0
  if (needs.length > p.party.length || retire < leaving.length || bill.convert > p.clovers) return null
  let best = null
  function find(members, cost) {
    if (cost > p.clovers || (best && cost >= best.cost)) return
    if (members.length === needs.length) {
      if (!leaving.every((id) => members.some((c) => c.id === id))) return
      const retired = members
        .slice()
        .sort((a, b) => rank(b) - rank(a))
        .slice(0, retire)
      function rank(c) {
        return leaving.includes(c.id) ? 5 : !c.held || bill.items.includes(c.held) ? 1 : 0
      }
      best = { ...bill, cost, retired }
      return
    }
    const type = needs[members.length]
    for (const c of p.party)
      if (!members.includes(c))
        find([...members, c], cost + (type === 'any' || c.types.includes(type) ? 0 : 2))
  }
  find([], bill.convert)
  return best
}
function retire(g, p, c) {
  if (c.held) {
    g.discard.push(c.held)
    c.held = null
  }
  p.party.splice(p.party.indexOf(c), 1)
  p.retired.push(c)
}
function insertEffects(g, effects, path = []) {
  if (effects.length) g.jobs.unshift({ phase: 'ability', effects, path })
}
function pay(g, p, card, bill) {
  p.clovers -= bill.cost
  for (const c of bill.items) {
    const source = team(p).find((x) => x.held === c)
    if (source) source.held = null
    else p.hand.splice(p.hand.indexOf(c), 1)
    g.discard.push(c)
  }
  for (const c of bill.retired) retire(g, p, c)
  if (card.kind === 'quest') {
    p.quills--
    card.signers.push(p.id)
    if (card.letter === 'C') luck(g, p, 1)
    note(g, '签下「' + card.name + '」 · 羽毛笔 +' + (3 - card.signers.length) + ' 分', card)
  } else {
    if (p.role !== 4) insertEffects(g, triggered(p, 'complete'))
    if (p.reserve.includes(card)) p.reserve.splice(p.reserve.indexOf(card), 1)
    else g.display[g.display.indexOf(card)] = null
    p.done.push(card)
    luck(g, p, card.clovers)
    note(
      g,
      '完成「' +
        card.name +
        '」 · +' +
        card.vp +
        ' 分' +
        (bill.retired.length ? ' · 告别' + bill.retired.map((c) => c.name).join('、') : ''),
      card,
    )
  }
}
function details(p, bill) {
  const parts = bill.items.map((c) => {
    const owner = team(p).find((x) => x.held === c)
    return (owner ? owner.name : '手中') + '的' + c.name
  })
  if (bill.retired.length) parts.push('告别' + bill.retired.map((c) => c.name).join('、'))
  if (bill.cost) parts.push('花费 ' + bill.cost + ' 幸运草')
  return parts.join('、') || '无需支付'
}
const act = (kind, label, data = {}) => ({ kind, label, ...data })
function paymentOptions(g, p, job) {
  const { chosen, leaving } = job
  const card = offers(g, p).find((c) => c.id === job.target)
  const bill = plan(p, card, chosen, leaving)
  const out = [
    act('pay', card.kind === 'quest' ? '确认报名' : '确认冒险', {
      card,
      desc: details(p, bill),
      cost: bill.cost,
      confirm: true,
    }),
  ]
  if (chosen.length < bill.items.length)
    for (const c of goods(p)) {
      if (chosen.includes(c.id)) continue
      if (!plan(p, card, [...chosen, c.id], leaving)) continue
      const source = team(p).find((x) => x.held === c)
      out.push(
        act('pay', '指定 ' + c.name + ' · ' + (source?.name || '手牌 ' + (p.hand.indexOf(c) + 1)), {
          card: c,
          desc: c.desc + ' · 保留其他选择并更新推荐',
        }),
      )
    }
  if (leaving.length < bill.retired.length)
    for (const c of p.party) {
      if (!leaving.includes(c.id) && plan(p, card, chosen, [...leaving, c.id]))
        out.push(
          act('pay', '指定告别 ' + c.name, {
            card: c,
            desc: c.held ? '未用于支付的' + c.held.name + '也将弃置' : '该同伴参与后退休',
          }),
        )
    }
  out.push(act('cancel', '取消支付', { desc: '返回冒险选择，不扣牌' }))
  return out
}

// Paths retain intermediate squares so riding over another player and
// collecting an object along the route can trigger different effects.
function paths(origin, mode, extra) {
  const results = []
  function line(dirs, lengths) {
    for (const [dx, dy] of dirs) {
      const path = []
      for (let i = 1; i <= Math.max(...lengths); i++) {
        const pos = at(origin, dx * i, dy * i)
        if (pos < 0) break
        path.push(pos)
        if (lengths.includes(i)) results.push(path.slice())
      }
    }
  }
  if (mode === 'cart') line(ortho, [1, 2])
  if (mode === 'bird') line(diags, [1, 2])
  if (mode === 'walk' || mode === 'stride') line(around, [1])
  if (mode === 'step') line(ortho, [1])
  if (mode === 'diag') line(diags, [1])
  if (mode === 'jump') line(diags, [2])
  if (['hop', 'leap', 'passMove'].includes(mode)) line(ortho, [2])
  if (mode === 'far') line(ortho, [2, 3])
  if (['horse', 'ride', 'leap'].includes(mode)) {
    for (const [x, y] of ortho) {
      const mid = at(origin, x * 2, y * 2)
      if (mid < 0) continue
      for (const sign of [-1, 1]) {
        const dest = at(mid, sign * y, sign * x)
        if (dest >= 0) results.push([at(origin, x, y), mid, dest])
      }
    }
  }
  for (let n = 0; n < extra; n++) {
    for (const path of results.slice()) {
      for (const [dx, dy] of around) {
        const pos = at(path.at(-1), dx, dy)
        if (pos >= 0 && pos !== origin && !path.includes(pos)) results.push([...path, pos])
      }
    }
  }
  return results
}
function movement(g, p, mode, standard) {
  const extras = standard ? triggered(p, mode) : []
  const title = MOVES.find((m) => m.id === mode)?.name ?? '再走'
  const destinations = new Map()
  for (const path of paths(p.pos, mode, extras.filter((k) => k === 'extend').length)) {
    const pos = path.at(-1)
    const card = g.board[pos]
    const through = path.slice(0, -1)
    const passing = through.filter((i) => !CAMPS.includes(i) && !!g.board[i]).length
    const weight =
      passing * Number(extras.includes('pass')) +
      Number(path.some((i) => occupied(g, i))) * triggered(p, 'other').length
    if (destinations.has(pos) && destinations.get(pos).weight >= weight) continue
    const desc =
      (card?.name ?? (CAMPS.includes(pos) ? '盲抽同伴' : '盲抽物品')) +
      (through.length ? ' · 途经 ' + through.map(square).join('、') : '')
    destinations.set(
      pos,
      act('move', title + ' · ' + square(pos), { pos, mode, path, card, desc, weight }),
    )
  }
  return [...destinations.values()]
}
function collect(g, p, c) {
  if (!c) return
  if (c.kind === 'item') p.hand.push(c)
  else if (p.role === 4) {
    p.party.push(c)
    luck(g, p, 1)
  } else if (p.party.length < 3 + passive(p, 'party')) p.party.push(c)
  else g.jobs.unshift({ phase: 'retire', incoming: c })
}
function relocate(g, p, a) {
  const { pos, mode, path, bird } = a
  const key = bird ? 'bird' : 'pos'
  const publicCard = g.board[pos]
  const c = publicCard ?? (CAMPS.includes(pos) ? g.companions.shift() : item(g))
  g.board[pos] = null
  const from = p[key]
  Object.assign(g.event, { from, pos, bird: !!bird })
  const meeting = path.some((i) => g.players.some((q) => q !== p && (q.pos === i || q.bird === i)))
  p[key] = pos
  let text =
    (bird ? '猎鹰飞往' : '来到') +
    ' ' +
    square(pos) +
    (publicCard
      ? ' · 获得' + c.name
      : c
        ? ' · 从牌堆抽取' + (c.kind === 'item' ? '物品' : '同伴')
        : ' · 牌堆已空')
  if (p.role !== 4) {
    const effects = triggered(
      p,
      mode,
      meeting ? 'other' : null,
      corners.includes(pos) ? 'corner' : null,
    ).filter((k) => k !== 'swap' && k !== 'extend')
    if (mode === 'passMove') effects.push('pass')
    insertEffects(g, effects, path.slice(0, -1))
    if (p.journey?.spots.includes(pos) && !p.visited.includes(pos)) {
      p.visited.push(pos)
      if (p.visited.length === 3) {
        const trip = p.journey
        p.trips.push(trip)
        p.journey = null
        p.visited = []
        text += ' · 完成' + trip.name + ' +' + trip.vp + ' 分'
        luck(g, p, trip.clovers)
        if (trip.draw) draw(g, p)
        journey(g)
      } else text += ' · 旅程 ' + p.visited.length + '/3'
    }
  }
  collect(g, p, c)
  note(g, text, c)
  if (publicCard) delete g.event.private
}
function activations(g, p) {
  const out = []
  for (const character of team(p)) {
    if (g.activated.includes(character.id)) continue
    const seen = new Set()
    for (const card of p.hand) {
      if (seen.has(card.art)) continue
      seen.add(card.art)
      const exact = character.symbols.includes(card.symbol)
      if (!exact && !p.clovers) continue
      for (const symbol of exact ? [card.symbol] : character.symbols) {
        const cost = exact ? 0 : 1
        const replaced = character.held ? ' · 弃掉' + character.held.name : ''
        out.push(
          act(
            'activate',
            card.name + ' → ' + character.name + (cost ? '（改作' + WORDS[symbol] + '）' : ''),
            { card, target: character.id, symbol, cost, desc: character.desc + replaced },
          ),
        )
      }
    }
  }
  return out
}
function swaps(g) {
  const pairs = []
  for (const [i, c] of g.board.entries())
    if (c?.kind === 'item') {
      for (const [dx, dy] of [
        [1, 0],
        [0, 1],
      ]) {
        const j = at(i, dx, dy)
        if (g.board[j]?.kind === 'item') pairs.push([i, j])
      }
    }
  return pairs
}
function effects(g, p, job) {
  const out = []
  const add = (type, label, data) => out.push(act(type, label, { ...data, effect: k }))
  let k
  for (k of new Set(job.effects)) {
    if (['step', 'diag', 'far', 'hop', 'jump', 'leap', 'ride', 'stride', 'passMove'].includes(k)) {
      for (const m of movement(g, p, k, false)) add('move', m.label, m)
    } else if (k === 'reserve') {
      const replace = p.reserve.length >= 1 + passive(p, 'shelf') ? p.reserve : [null]
      for (const old of replace) {
        const suffix = old ? ' · 替换' + old.name : ''
        for (const c of g.display.filter(Boolean))
          add('reserve', '预留 ' + c.name + suffix, { card: c, target: old?.id, desc: c.desc })
        for (const level of [1, 2])
          if (g.decks[level].length)
            add('reserve', '盲抽 ' + level + ' 级冒险' + suffix, { level, target: old?.id })
      }
    } else if (k.startsWith('near') || k.startsWith('take') || k === 'pass') {
      const positions =
        k === 'pass'
          ? job.path
          : k.startsWith('near')
            ? ortho.map(([x, y]) => at(p.pos, x, y))
            : g.board.map((_, i) => i)
      for (const pos of positions) {
        const c = g.board[pos]
        if (pos < 0 || CAMPS.includes(pos)) continue
        if (k === 'pass' ? !c && !occupied(g, pos) : c?.color !== k.slice(4).toLowerCase()) continue
        add('take', '拿取 ' + (c?.name ?? '盲抽物品') + ' · ' + square(pos), {
          pos,
          card: c,
          desc: EFFECT[k],
        })
      }
    } else {
      const cost = k.startsWith('paid') ? 1 : 0
      if (p.clovers < cost) continue
      if (k === 'recruit' && !g.companions.length) continue
      if (['pick', 'draw', 'paidDraw'].includes(k) && !g.items.length && !g.discard.length) continue
      if (
        ['again', 'paidAgain'].includes(k) &&
        !activations(g, p).some((a) => a.cost + cost <= p.clovers)
      )
        continue
      add('ability', EFFECT[k], { cost })
    }
  }
  return out
}
function resolveEffect(g, p, a, job) {
  job.effects.splice(job.effects.indexOf(a.effect), 1)
  if (!job.effects.length) g.jobs.shift()
  p.clovers -= a.cost || 0
  if (a.kind === 'move') {
    relocate(g, p, a)
    return
  }
  if (a.kind === 'take') {
    const c = g.board[a.pos] ?? item(g)
    if (c) p.hand.push(c)
    g.board[a.pos] = null
  } else if (a.kind === 'reserve') {
    if (a.target) {
      const [old] = p.reserve.splice(
        p.reserve.findIndex((c) => c.id === a.target),
        1,
      )
      g.decks[old.level].push(old)
    }
    const c = a.card ?? g.decks[a.level].shift()
    if (a.card) g.display[g.display.indexOf(c)] = null
    p.reserve.push(c)
    note(g, '预留「' + c.name + '」', c)
    return
  } else if (a.effect === 'clover') luck(g, p, 1)
  else if (['pick', 'recruit'].includes(a.effect)) {
    const options = a.effect === 'pick' ? [item(g), item(g)].filter(Boolean) : g.companions.splice(0, 2)
    g.jobs.unshift({ phase: 'ability', options })
  } else if (['again', 'paidAgain'].includes(a.effect))
    g.jobs.unshift({ phase: 'activate', extra: true })
  else draw(g, p)
  note(g, a.label, a.card)
}
function falconActions(g, p, job) {
  if (job.part === 'resolve') {
    const available = offers(g, p)
    const pick = (cards) => (g.falconCard.arrow === 1 ? cards : cards.reverse()).find((c) => plan(p, c))
    const card =
      pick(available.filter((c) => c.kind === 'adventure')) ??
      pick(available.filter((c) => c.kind === 'quest'))
    return [
      act('falcon', card ? '选中' + card.name : '没有可完成的目标', { card, desc: g.falconCard.desc }),
    ]
  }
  const bird = job.part === 'bird'
  const top = g.soloDeck[0]
  const pos = top.offsets.map(([x, y]) => at(bird ? p.bird : p.pos, x, y)).find((i) => i >= 0)
  return [
    act('falcon', (bird ? '猎鹰' : '驯鹰人') + '前往 ' + square(pos), {
      bird,
      pos,
      card: top,
      desc: top.desc,
    }),
  ]
}
function phaseActions(g, p, job) {
  switch (job.phase) {
    case 'corner':
      return corners
        .filter((i) => g.board[i])
        .map((pos) =>
          act('corner', '从 ' + square(pos) + ' 出发', {
            pos,
            card: g.board[pos],
            desc: g.board[pos].name,
          }),
        )
    case 'journey':
      return job.options.map((card) =>
        act('journey', card.name, { card, desc: card.spots.map(square).join(' · ') + '　' + card.desc }),
      )
    case 'retire':
      return p.party.map((card) =>
        act('retire', '告别 ' + card.name, {
          card,
          desc: card.held ? '同时弃掉' + card.held.name : card.desc,
        }),
      )
    case 'move': {
      if (job.swap)
        return [
          ...swaps(g).map(([pos, to]) =>
            act('ability', square(pos) + ' ↔ ' + square(to), {
              pos,
              to,
              desc: g.board[pos].name + '与' + g.board[to].name + '交换',
            }),
          ),
          act('cancel', '取消交换'),
        ]
      const out = []
      for (const mode of MOVES) {
        if (p.used.includes(mode.id) || (job.lock && job.lock !== mode.id)) continue
        out.push(...movement(g, p, mode.id, true))
        if (!job.lock && triggered(p, mode.id).includes('swap') && swaps(g).length)
          out.push(act('ability', mode.name + '前交换物品', { mode: mode.id }))
      }
      return out
    }
    case 'activate':
      return [
        ...activations(g, p),
        job.extra
          ? act('skip', '放弃额外激活')
          : act('clover', '领取 1 幸运草', { desc: '跳过角色激活，进入冒险' }),
      ]
    case 'ability': {
      if (job.bank) return [act('skip', '结束回合', { desc: '保留幸运草，补齐地图与冒险牌' })]
      if (job.options)
        return job.options.map((card) => act('take', '留下 ' + card.name, { card, desc: card.desc }))
      const out = effects(g, p, job)
      if (out.length && out.every((a) => a.cost)) out.push(act('skip', '保留幸运草'))
      return out
    }
    case 'adventure': {
      const out = []
      for (const card of offers(g, p)) {
        const bill = plan(p, card)
        if (bill)
          out.push(
            act(card.kind, (card.kind === 'quest' ? '报名 ' : '完成 ') + card.name, {
              card,
              cost: bill.cost,
              desc: details(p, bill),
            }),
          )
      }
      out.push(act('skip', '结束回合', { desc: '补齐地图与冒险牌' }))
      return out
    }
    case 'pay':
      return paymentOptions(g, p, job)
    case 'falcon':
      return falconActions(g, p, job)
  }
}
export function actions(g) {
  if (g.over) return []
  const p = active(g),
    job = g.jobs[0]
  const out = phaseActions(g, p, job)
  if (
    ['move', 'activate', 'ability', 'adventure', 'retire'].includes(job.phase) &&
    !job.options &&
    p.clovers >= 2 &&
    (g.items.length || g.discard.length)
  ) {
    out.push(act('draw', '抽 1 件物品', { cost: 2, desc: '花费 2 幸运草，不结束当前阶段' }))
  }
  return out
}
function ready(g) {
  while (!g.over) {
    if (!g.jobs.length) {
      finishTurn(g)
      continue
    }
    const job = g.jobs[0]
    if (job.phase === 'ability' && !job.options) {
      const possible = job.bank
        ? active(g).clovers >= 2 && (g.items.length || g.discard.length)
        : effects(g, active(g), job).length
      if (!possible) {
        g.jobs.shift()
        continue
      }
    }
    g.phase = job.phase
    g.prompt = {
      corner: '选择一处角落，带走这里的物品',
      journey: '挑选一条旅程，前往三个标记地点',
      move: job.swap ? '交换相邻两件物品' : '选择移动方式和目的地',
      activate: job.extra ? '激活另一名角色' : '使用物品激活角色，或领取幸运草',
      ability: job.bank
        ? '回合结束前，可用幸运草抽取物品'
        : job.options
          ? '选择一张牌，另一张放回牌堆底'
          : '使用能力，可自行决定顺序',
      retire: '邀请' + job.incoming?.name + '前，先与一位老友告别',
      adventure: '完成一项冒险、报名公共任务或结束回合',
      pay: '确认推荐支付，或指定物品和告别同伴',
      falcon:
        job.part === 'bird' ? '猎鹰探路' : job.part === 'hunter' ? '驯鹰人出发' : '驯鹰人检查冒险与任务',
    }[job.phase]
    return
  }
}
export function apply(g, index) {
  if (!Number.isInteger(index) || g.over) return false
  const a = actions(g)[index]
  if (!a) return false
  const p = active(g),
    job = g.jobs[0]
  g.seq++
  g.event = { kind: a.kind, seat: g.turn, text: '' }
  if (a.kind === 'draw') {
    p.clovers -= 2
    note(g, '花 2 幸运草抽取 1 件物品', draw(g, p))
  } else
    switch (job.phase) {
      case 'corner': {
        p.pos = a.pos
        p.hand.push(a.card)
        g.board[a.pos] = null
        g.event.pos = a.pos
        note(g, '从 ' + square(a.pos) + ' 出发 · ' + a.card.name, a.card)
        if (!g.turn) {
          start(g)
          if (g.advanced) journey(g, true)
        } else g.turn--
        break
      }
      case 'journey': {
        g.jobs.shift()
        p.journey = a.card
        g.journeys.push(...job.options.filter((c) => c !== a.card))
        note(g, '踏上旅程「' + a.card.name + '」', a.card)
        if (job.isSetup && !g.solo) {
          g.turn = (g.turn + 1) % g.players.length
          if (g.turn) journey(g, true)
        }
        break
      }
      case 'move': {
        if (a.kind === 'cancel') {
          delete job.swap
          break
        }
        if (a.kind === 'ability') {
          if (job.swap) {
            const old = g.board[a.pos]
            g.board[a.pos] = g.board[a.to]
            g.board[a.to] = old
            job.lock = job.swap
            delete job.swap
            note(g, '交换 ' + a.label + ' 的物品')
          } else job.swap = a.mode
          break
        }
        g.jobs.shift()
        p.used.push(a.mode)
        relocate(g, p, a)
        break
      }
      case 'retire':
        g.jobs.shift()
        retire(g, p, a.card)
        p.party.push(job.incoming)
        note(g, '告别' + a.card.name + '，邀请' + job.incoming.name, job.incoming)
        break
      case 'activate': {
        g.jobs.shift()
        if (a.kind === 'clover') {
          luck(g, p, 1)
          note(g, a.label)
          break
        }
        if (a.kind === 'skip') {
          note(g, a.label)
          break
        }
        const c = team(p).find((x) => x.id === a.target)
        p.clovers -= a.cost
        g.activated.push(c.id)
        if (c.held) g.discard.push(c.held)
        c.held = a.card
        p.hand.splice(p.hand.indexOf(a.card), 1)
        insertEffects(g, [...c.effects, ...triggered(p, a.card.color, a.symbol)])
        note(g, a.label, c)
        break
      }
      case 'ability':
        if (a.kind === 'skip') {
          g.jobs.shift()
          note(g, a.label)
        } else if (job.options) {
          g.jobs.shift()
          const companions = a.card.kind === 'companion'
          ;(companions ? g.companions : g.items).push(...job.options.filter((c) => c !== a.card))
          collect(g, p, a.card)
          note(g, companions ? '选择了' + a.card.name : '选取 1 件物品', a.card)
        } else resolveEffect(g, p, a, job)
        break
      case 'adventure':
        if (a.kind === 'skip') {
          g.jobs.shift()
          note(g, '休整，结束回合')
        } else g.jobs.unshift({ phase: 'pay', target: a.card.id, chosen: [], leaving: [] })
        break
      case 'pay':
        if (a.kind === 'cancel') g.jobs.shift()
        else if (a.confirm) {
          g.jobs.splice(0, 2)
          // A reward can put the pilgrim over the two-clover threshold,
          // even on the final turn. Allow drawing before replenishment.
          g.jobs.unshift({ phase: 'ability', bank: true })
          g.event.kind = a.card.kind
          pay(g, p, a.card, plan(p, a.card, job.chosen, job.leaving))
        } else {
          const selection = a.card.kind === 'item' ? job.chosen : job.leaving
          selection.push(a.card.id)
        }
        break
      case 'falcon':
        g.jobs.shift()
        if (job.part === 'resolve') {
          if (a.card) pay(g, p, a.card, plan(p, a.card))
          else note(g, a.label)
        } else {
          const card = g.soloDeck.shift()
          g.falconCard = card
          g.soloDiscard.push(card)
          if (card.reward === 'draw') draw(g, p)
          if (card.reward === 'clover') luck(g, p, 1)
          relocate(g, p, { ...a, path: [a.pos] })
        }
        break
    }
  ready(g)
  return true
}
function countGoal(p, q) {
  const pals = p.party.concat(p.retired)
  if (q.letter === 'A') return pals.filter((c) => c.types.includes(q.goal)).length
  if (q.letter === 'B') return pals.filter((c) => c.symbols.includes(q.goal)).length
  return p.done.filter((c) => {
    if (q.goal === 'reward') return c.clovers > 0
    if (q.goal === 'high') return c.level === 2
    if (q.goal === 'transport') return MOVES.some((m) => m.id === c.trigger)
    return c.trigger === 'always' && ['red', 'blue', 'green', 'gold'].includes(c.effects[0])
  }).length
}
const reward = (n) => [0, 1, 2, 4, 6][Math.min(n, 4)]
export function scores(g) {
  return g.players.map((p) => {
    const falcon = p.role === 4
    const adventures = sum(p.done.map((c) => c.vp))
    const clovers = falcon ? 0 : Math.floor(p.clovers / 3)
    const items = falcon ? p.hand.length : 0
    const journeys = falcon ? (g.advanced ? 5 : 0) : sum(p.trips.map((c) => c.vp)) + p.visited.length
    const quests = sum(
      g.quests
        .filter((q) => q.signers.includes(p.id))
        .map((q) => 2 - q.signers.indexOf(p.id) + reward(countGoal(p, q))),
    )
    return {
      adventures,
      clovers,
      items,
      journeys,
      quests,
      total: adventures + clovers + items + journeys + quests,
    }
  })
}

// The normal opponent evaluates visible landmarks, available missions and
// its own inventory. It never previews the order of a draw pile.
export function chooseAI(g) {
  const actionsNow = actions(g)
  if (!actionsNow.length) return -1
  if (actionsNow.length === 1 || g.phase === 'pay' || g.phase === 'falcon') return 0
  const p = active(g)
  const days = (4 - g.round) * 3 + 3 - g.step
  const choices = offers(g, p)
  const stock = goods(p)
  const signed = g.quests.filter((q) => q.signers.includes(p.id))
  const target = choices
    .filter((c) => c.kind === 'adventure')
    .sort((a, b) => priority(b) - priority(a))[0]
  function priority(c) {
    return (
      c.vp +
      (p.reserve.includes(c) ? 1 : 0) -
      Math.max(0, c.cost.length - stock.length) -
      2 * Math.max(0, c.needs.length - p.party.length)
    )
  }
  function itemValue(c) {
    if (c.color === 'gold') return 4
    const need = target?.cost.filter((x) => x === c.color).length ?? 0
    return (
      2 +
      Number(stock.filter((x) => x.color === c.color).length < need) +
      Number(team(p).some((x) => x.symbols.includes(c.symbol))) * 0.35
    )
  }
  function companionValue(c) {
    const utility = c.effects.some((k) =>
      ['draw', 'pick', 'recruit', 'stride', 'step', 'ride', 'passMove', 'again'].includes(k),
    )
      ? 0.7
      : 0
    return (
      utility +
      signed.filter((q) => c.types.includes(q.goal) || c.symbols.includes(q.goal)).length +
      Number(target?.needs.some((t) => c.types.includes(t))) * 1.2 +
      Number(p.hand.some((i) => c.symbols.includes(i.symbol))) * 0.5
    )
  }
  function evaluate(a) {
    const c = a.card
    switch (a.kind) {
      case 'corner':
        return itemValue(c)
      case 'journey':
        return (
          c.vp +
          c.spots.filter((i) => i !== p.pos).length +
          c.spots.filter((i) => CAMPS.includes(i)).length * 0.2
        )
      case 'move': {
        const visit = p.journey?.spots.includes(a.pos) && !p.visited.includes(a.pos)
        const seek = CAMPS.includes(a.pos)
        const worth = seek
          ? (p.party.length < 1 ? 5 : p.party.length < 2 ? 2.7 : p.party.length < 3 ? 1 : 0) +
            (c ? companionValue(c) : 0.25)
          : c
            ? itemValue(c)
            : 2.1
        return worth + (visit ? 3.6 : 0) + triggered(p, a.mode).length * 0.75 + a.weight * 0.4
      }
      case 'activate': {
        const agent = team(p).find((x) => x.id === a.target)
        const benefit = sum(
          agent.effects.map((k) =>
            k === 'reserve'
              ? 0.4
              : k === 'clover'
                ? 1
                : k === 'paidAgain'
                  ? 0
                  : k.startsWith('near')
                    ? 0.45
                    : 2,
          ),
        )
        return (
          benefit +
          triggered(p, c.color, a.symbol).length * 1.6 -
          a.cost * 1.15 -
          (agent.held ? 1.75 : 0) -
          (itemValue(c) - 2) * 0.09
        )
      }
      case 'clover':
        return 1.1
      case 'retire':
        return -companionValue(c) - (c.held ? 4 : 0)
      case 'take':
        return c ? (c.kind === 'item' ? itemValue(c) : companionValue(c)) : 1.3
      case 'ability':
        return a.mode ? -1 : 2 - (a.cost || 0) * 0.75
      case 'reserve': {
        if (!c) return -3
        const fee = plan(p, c)
        return priority(c) + (fee ? 2 : 0) - (p.reserve.find((t) => t.id === a.target)?.vp ?? 0)
      }
      case 'quest': {
        const count = countGoal(p, c)
        return (
          2 -
          c.signers.length +
          reward(count) +
          (days > 3 && count < 3 ? 1 : 0) +
          (c.letter === 'C' ? 0.5 : 0) -
          a.cost * 0.45
        )
      }
      case 'adventure':
        return (
          c.vp +
          0.4 * c.clovers +
          (days && c.improvement ? 1 : 0) -
          a.cost * 0.38 -
          (days > 1 ? c.retire * 0.46 : 0)
        )
      case 'draw':
        return g.jobs[0].bank
          ? !days && p.clovers % 3 === 2
            ? 1
            : -1
          : g.phase === 'adventure' &&
              !actionsNow.some((x) => x.card) &&
              stock.length < 5 &&
              p.clovers >= 2 &&
              (days || p.clovers % 3 === 2)
            ? 0.6
            : -30
      case 'skip':
        return 0
      default:
        return -20
    }
  }
  let best = 0,
    high = -Infinity
  for (const [i, a] of actionsNow.entries()) {
    const value = evaluate(a)
    if (value > high) {
      best = i
      high = value
    }
  }
  return best
}
