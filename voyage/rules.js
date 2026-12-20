import { arrivalFrame } from './journey.js'
import { cities, ids, graph, place, tickets, regionColor, regions } from './cities.js'

export const events = {
  plague: [
    '疫情',
    '在抽中的地点引发疫情。回合末先相邻扩散一处，当前玩家若处在疫区，失去一半票，向上取整。掷出一个万能面清一处，两个清全部。',
  ],
  nuclear: ['核污染', '抽中的地点和相邻地点受污染。本回合经过或停留在污染区，额外弃一张票。'],
  conflict: ['冲突', '弃掉所有与抽中地点同洲的公开牌，再补满四张。'],
  fire: ['野火', '抽中的地点封闭，不能经过或停留。'],
  storm: ['气象灾害', '进入抽中的地点要付两张对应颜色的票。'],
  invasion: ['物种入侵', '位于抽中地点所在洲的每位旅客各弃一张票。'],
  ice: ['南极探险', '在南极的旅客可按顺序免费前往任意开放地点。'],
  protest: ['抗议游行', '人数最多的洲里每人各弃一张票。若并列，由翻牌者选一洲。'],
  go: ['出发吧', '每位旅客沿事件指定颜色的路线免费走一步，无路可走则跳过。'],
  prosperity: ['繁荣复兴', '位于抽中地点所在洲的每位旅客各得一张该洲对应色的票。'],
}
export const eventDeck = [
  ...Object.keys(events).slice(0, 8),
  ...tickets.map((_, i) => 'go' + i),
  ...Array(5).fill('prosperity'),
]
export const total = (arr) => arr.reduce((a, b) => a + b, 0)
// Twelve cards each still fit the 81-place deck with six home cards.
export const goals = Array.from({ length: 7 }, (_, i) => 6 + i)
export const quota = (g) => (goals.includes(g?.quota) ? g.quota : 6)
export const active = (g) => g.players[g.task?.id ?? g.turn]
export const phase = (g) => (g.over ? 'over' : (g.task?.type ?? g.step))
const shuffled = (arr, rng) => {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
export const hand = () => tickets.map(() => 0)
export function create(n, options = {}, rng = Math.random) {
  if (!Number.isInteger(n) || n < 1 || n > 6) throw Error('人数须为 1 至 6')
  const deck = shuffled(ids.slice(0, 81), rng)
  const players = Array.from({ length: n }, (_, id) => {
    const home = deck.pop()
    return { id, home, at: home, cards: [], hand: hand() }
  })
  const first = Number.isInteger(options.first) && players[options.first] ? options.first : 0
  const g = {
    players,
    deck: options.events ? shuffled([...deck, ...eventDeck], rng) : deck,
    discard: [],
    quota: quota(options),
    market: !!options.market,
    traffic: !!options.traffic,
    events: !!options.events,
    board: [],
    bank: hand().map(() => 20),
    plague: [],
    nuclear: [],
    storm: [],
    fire: [],
    dice: [],
    wild: 0,
    turn: first,
    round: 1,
    first,
    step: 'roll',
    moved: false,
    exposed: false,
    visitors: [],
    reports: [],
    sequence: 0,
    over: false,
    log: [],
    alerts: [],
    queue: [],
    task: null,
    flight: null,
    trail: [],
  }
  while (g.board.length < 4) {
    const card = g.deck.pop()
    if (typeof card === 'number') g.board.push(card)
    else g.deck.unshift(card)
  }
  return g
}
function log(g, text, id = g.turn) {
  g.log.unshift({ id, text, round: g.round })
  g.log.length = Math.min(90, g.log.length)
}
function give(g, p, c, n = 1) {
  const count = Math.min(g.bank[c], n)
  g.bank[c] -= count
  p.hand[c] += count
  if (!count) log(g, tickets[c] + '票暂缺', p.id)
}
function spend(g, p, c, n = 1) {
  p.hand[c] -= n
  g.bank[c] += n
}
const colorOk = (c) => Number.isInteger(c) && c >= 0 && c < 5
const inRegion = (p) => cities[p.at].region
export function open(g, p, to) {
  return (
    ids.includes(to) &&
    !g.fire.includes(to) &&
    (!g.traffic || !g.players.some((o) => o.id !== p.id && o.at === to))
  )
}
export function roads(g, p = active(g), at = p.at) {
  return graph[at].map(({ to, color }) => {
    const cost = g.storm.includes(to) ? 2 : 1
    const blocked = !open(g, p, to)
    return { to, color, cost, blocked, legal: !blocked && p.hand[color] >= cost }
  })
}
export const spread = (g) =>
  [...new Set(g.plague.flatMap((i) => graph[i].map((e) => e.to)))].filter((i) => !g.plague.includes(i))
export function choices(g) {
  const p = active(g)
  switch (phase(g)) {
    case 'clear':
      return g.plague
    case 'spread':
      return spread(g)
    case 'ice':
      return ids.filter((i) => open(g, p, i))
    case 'go':
      return roads(g, p)
        .filter((e) => !e.blocked && e.color === g.task.color)
        .map((e) => e.to)
    case 'protest':
      return g.task.regions
    case 'lose':
      return tickets.map((_, i) => i).filter((i) => p.hand[i])
    case 'wild':
      return tickets.map((_, i) => i).filter((i) => g.bank[i])
    default:
      return []
  }
}
function relocate(g, p, to) {
  if (p.at !== to) arrivalFrame(g, p, to)
  g.flight = { id: p.id, from: p.at, to }
  // Ticket moves, group moves and polar jumps share one exposure ledger per turn.
  if (g.nuclear.includes(to)) {
    if (p.id === g.turn) g.exposed = true
    else if (!(g.visitors ??= []).includes(p.id)) g.visitors.push(p.id)
  }
  p.at = to
  log(g, '抵达' + place(to), p.id)
  if (p.cards.length >= quota(g) && p.at === p.home) {
    g.over = true
    g.winner = p.id
    log(g, '集齐地点牌并回家！', p.id)
  }
}
const order = (g) => g.players.map((_, i) => g.players[(i + g.turn) % g.players.length])
function lose(g, p, count, reason) {
  if (count && total(p.hand)) g.queue.push({ type: 'lose', id: p.id, count, reason })
}
function regionEffect(g, region, type) {
  log(g, regions[region] + ' · ' + events[type][0])
  const alert = g.alerts.at(-1)
  alert.region = region
  alert.people = []
  if (type === 'protest') alert.detail = events[type][0] + ' · ' + regions[region]
  for (const p of order(g).filter((p) => inRegion(p) === region)) {
    if (type === 'prosperity') {
      const color = regionColor[region]
      if (g.bank[color]) {
        alert.people.push(p.id)
        log(g, '繁荣复兴 · 领取一张' + tickets[color] + '票', p.id)
      }
      give(g, p, color)
    } else if (total(p.hand)) {
      alert.people.push(p.id)
      lose(g, p, 1, events[type][0])
    }
  }
}
function draw(g) {
  // Preserve the public supply in unusually long games by recycling spent locations only.
  if (!g.deck.length && g.discard.some(Number.isInteger)) {
    g.deck = shuffled(g.discard.filter(Number.isInteger), Math.random)
    g.discard = g.discard.filter((x) => !Number.isInteger(x))
  }
  return g.deck.pop()
}
function resolve(g, card) {
  const kind = card.startsWith('go') ? 'go' : card
  const name = events[kind][0]
  g.sequence = (g.sequence ?? 0) + 1
  const alert = { kind, detail: name, round: g.round, sequence: g.sequence }
  g.alerts.push(alert)
  g.discard.push(card)
  if (kind === 'go' || kind === 'ice') {
    const color = kind === 'go' ? Number(card[2]) : null
    alert.detail = name + (color === null ? '' : ' · ' + tickets[color] + '色路线')
    alert.color = color
    alert.people = []
    log(g, alert.detail)
    for (const p of order(g))
      if (kind === 'go' || inRegion(p) === 6) g.queue.push({ type: kind, id: p.id, color })
    return
  }
  if (kind === 'protest') {
    const counts = regions.map((_, i) => g.players.filter((p) => inRegion(p) === i).length)
    const tied = counts.flatMap((n, i) => (n === Math.max(...counts) ? [i] : []))
    if (tied.length === 1) regionEffect(g, tied[0], kind)
    else {
      alert.detail = name + ' · 人数并列'
      log(g, alert.detail)
      g.queue.push({ type: kind, id: g.turn, regions: tied })
    }
    return
  }
  let loc = draw(g)
  while (typeof loc === 'string') {
    g.discard.push(loc)
    loc = draw(g)
  }
  if (!loc) return
  g.discard.push(loc)
  alert.loc = loc
  const r = cities[loc].region
  alert.detail = name + ' · ' + place(loc)
  log(g, alert.detail)
  if (kind === 'conflict') {
    alert.removed = g.board.filter((i) => cities[i].region === r)
    g.discard.push(...alert.removed)
    g.board = g.board.filter((i) => cities[i].region !== r)
  } else if (kind === 'invasion' || kind === 'prosperity') regionEffect(g, r, kind)
  else {
    const sites = kind === 'nuclear' ? [loc, ...graph[loc].map((e) => e.to)] : [loc]
    g[kind] = [...new Set([...g[kind], ...sites])]
  }
}
// All decisions are resumable, including after a reload in another player's event.
function advance(g) {
  const p = g.players[g.turn]
  while (!g.over && !g.task) {
    if (g.queue.length) {
      g.task = g.queue.shift()
      if (choices(g).length) return
      g.task = null
      continue
    }
    if (g.step === 'refill') {
      if (g.board.length < 4) {
        const card = draw(g)
        if (typeof card === 'string') resolve(g, card)
        else if (card) g.board.push(card)
        else g.step = 'hazards'
        continue
      }
      g.step = 'hazards'
    } else if (g.step === 'hazards') {
      g.step = 'infection'
      if (g.exposed || g.nuclear.includes(p.at)) lose(g, p, 1, '核污染')
      for (const id of g.visitors ?? []) lose(g, g.players[id], 1, '核污染')
      g.visitors = []
      if (g.plague.length) g.queue.push({ type: 'spread', id: p.id })
    } else if (g.step === 'infection') {
      g.step = 'next'
      if (g.plague.includes(p.at)) lose(g, p, Math.ceil(total(p.hand) / 2), '疫情')
    } else if (g.step === 'next') {
      g.turn = (g.turn + 1) % g.players.length
      if (g.turn === g.first) g.round++
      g.step = 'roll'
      g.dice = []
      g.moved = false
      g.exposed = false
    } else return
  }
}
function roll(g, p, rng) {
  g.dice = [Math.floor(rng() * 6), Math.floor(rng() * 6)]
  g.wild = g.dice.filter((x) => x === 5).length
  log(g, '掷出 ' + g.dice.map((c) => tickets[c] ?? '万能').join('、'))
  for (const c of g.dice) if (c !== 5) give(g, p, c)
  if (g.wild === 2 && g.plague.length) {
    g.plague = []
    log(g, '双万能 · 疫情全部解除')
  }
  g.step = g.wild && total(g.bank) ? 'wild' : 'move'
  if (g.wild === 1 && g.plague.length) g.task = { type: 'clear', id: p.id }
}
const validBundle = (h, a) =>
  Array.isArray(a) &&
  a.length === 5 &&
  a.every((n, i) => Number.isInteger(n) && n >= 0 && n <= h[i]) &&
  total(a) > 0
function trade(g, p, a) {
  const other = Number.isInteger(a.to) ? g.players[a.to] : null
  if (a.type === 'exchange') {
    const { from, color } = a
    if (!colorOk(from) || !colorOk(color) || from === color || p.hand[from] < 3 || !g.bank[color])
      return false
    spend(g, p, from, 3)
    give(g, p, color)
    log(g, '用三张' + tickets[from] + '票换一张' + tickets[color] + '票')
  } else {
    if (!other || other === p || !validBundle(p.hand, a.give) || !validBundle(other.hand, a.want))
      return false
    g.task = { type: 'trade', id: a.to, give: [...a.give], want: [...a.want] }
    log(g, '向旅客 ' + (a.to + 1) + ' 提出交易')
  }
  return true
}
function decide(g, p, a) {
  const t = g.task
  if (t.type === 'trade') {
    if (!['accept', 'decline'].includes(a.type)) return false
    if (a.type === 'accept')
      t.give.forEach((n, i) => {
        p.hand[i] += n - t.want[i]
        g.players[g.turn].hand[i] += t.want[i] - n
      })
    log(g, a.type === 'accept' ? '同意交易' : '拒绝交易', p.id)
  } else if (t.type === 'ice' && a.type === 'skip') {
    log(g, '留在南极', p.id)
  } else {
    const n = a.value
    if (a.type !== 'choose' || !choices(g).includes(n)) return false
    switch (t.type) {
      case 'go':
      case 'ice':
        g.alerts.at(-1)?.people?.push(p.id)
        relocate(g, p, n)
        break
      case 'protest':
        regionEffect(g, n, 'protest')
        break
      case 'clear':
        g.plague = g.plague.filter((i) => i !== n)
        log(g, '解除疫情 · ' + place(n))
        break
      case 'spread':
        g.plague.push(n)
        log(g, '疫情扩散 · ' + place(n))
        break
      case 'lose':
        spend(g, p, n)
        log(g, t.reason + ' · 弃一张' + tickets[n] + '票', p.id)
        if (--t.count && total(p.hand)) return true
    }
  }
  g.task = null
  advance(g)
  return true
}
export function act(g, a, rng = Math.random) {
  if (!a || g.over) return false
  const p = active(g)
  if (g.task) return decide(g, p, a)
  if (g.step === 'roll' && a.type === 'roll') {
    roll(g, p, rng)
    return true
  }
  if (g.step === 'wild' && a.type === 'choose' && choices(g).includes(a.value)) {
    give(g, p, a.value)
    log(g, '万能面选取' + tickets[a.value] + '票')
    if (!--g.wild || !total(g.bank)) g.step = 'move'
    return true
  }
  if (g.step !== 'move') return false
  if (g.market && !g.moved && ['exchange', 'offer'].includes(a.type)) return trade(g, p, a)
  if (a.type === 'move') {
    const e = roads(g, p).find((e) => e.to === a.to && e.legal)
    if (!e) return false
    spend(g, p, e.color, e.cost)
    g.moved = true
    relocate(g, p, e.to)
  } else if (a.type === 'end') {
    if (!g.moved) log(g, '原地停留')
    // Archive only public outcomes, after tie breaks and free journeys have resolved.
    g.reports = [...(g.reports ?? []), ...g.alerts].slice(-10)
    g.alerts = []
    if (g.board.includes(p.at)) {
      p.cards.push(p.at)
      g.board.splice(g.board.indexOf(p.at), 1)
      log(g, '收集 ' + place(p.at) + ' · ' + p.cards.length + ' / ' + quota(g))
    }
    g.step = 'refill'
    advance(g)
  } else return false
  return true
}

// Prefer a payable route over a shorter route that needs more tickets.
export function routes(g, p = active(g)) {
  const best = []
  const start = { to: p.at, path: [], needs: hand(), missing: 0, weight: 0 }
  best[p.at] = start
  const queue = [start]
  while (queue.length) {
    queue.sort((a, b) => b.weight - a.weight)
    const r = queue.pop()
    if (best[r.to] !== r) continue
    for (const e of roads(g, p, r.to)) {
      if (e.blocked) continue
      const needs = [...r.needs]
      needs[e.color] += e.cost
      const missing = total(needs.map((n, i) => Math.max(0, n - p.hand[i])))
      // Prefer lower-risk routes at comparable ticket cost, charging pollution once.
      const pollution = r.pollution || (!g.exposed && g.nuclear.includes(e.to))
      const infection = g.plague.includes(e.to)
        ? Math.ceil(Math.max(0, total(p.hand) - total(needs)) / 2)
        : 0
      const weight = missing * 5 + total(needs) + Number(pollution) + infection
      if (best[e.to]?.weight <= weight) continue
      const next = { to: e.to, path: [...r.path, e], needs, missing, weight, pollution }
      queue.push(next)
      best[e.to] = next
    }
  }
  return best
}
export function goal(g, p = active(g)) {
  const plans = routes(g, p)
  return (p.cards.length >= quota(g) ? [p.home] : g.board)
    .map((i) => plans[i])
    .filter(Boolean)
    .sort((a, b) => a.weight - b.weight)[0]
}
export function bot(g) {
  const p = active(g),
    type = phase(g)
  if (type === 'roll') return { type }
  if (type === 'trade') return { type: total(g.task.give) >= total(g.task.want) ? 'accept' : 'decline' }
  const available = choices(g)
  let value = available[0]
  if (type === 'wild' || type === 'move' || type === 'lose') {
    const plan = goal(g, p),
      edge = plan?.path[0]
    const need = plan?.needs ?? hand()
    const surplus = hand().map((_, i) => p.hand[i] - need[i])
    const ordered = hand()
      .map((_, i) => i)
      .sort((a, b) => surplus[b] - surplus[a])
    const color =
      edge && !edge.legal && g.bank[edge.color]
        ? edge.color
        : ordered
            .slice()
            .reverse()
            .find((i) => g.bank[i])
    if (type === 'move') {
      if (!edge) return { type: 'end' }
      if (edge.legal) return { type: 'move', to: edge.to }
      if (!g.moved && g.market && surplus[ordered[0]] >= 3 && g.bank[edge.color])
        return { type: 'exchange', from: ordered[0], color: edge.color }
      return { type: 'end' }
    }
    value = type === 'wild' ? color : ordered.find((i) => p.hand[i])
  } else if (type === 'clear' && available.includes(p.at)) value = p.at
  else if (type === 'spread')
    value =
      available.find((i) => i !== p.at && g.players.some((o) => o.at === i)) ??
      available.find((i) => i !== p.at) ??
      value
  else if (type === 'protest') value = available.find((i) => i !== inRegion(p)) ?? value
  else if (type === 'ice' || type === 'go') {
    const score = (i) => goal(g, { ...p, at: i })?.weight ?? Infinity
    value = available.sort((a, b) => score(a) - score(b))[0]
  }
  return { type: 'choose', value }
}

// A practice position just before collecting Beijing. Build from the normal deck
// so the remainder is a playable solo game and no destination occurs twice.
export function drill() {
  const g = create(1, { events: true }, () => 0.37)
  const p = g.players[0]
  const cards = [...g.deck, ...g.board, p.home]
  const take = (card) => {
    const index = cards.indexOf(card)
    if (index < 0) throw Error('演练牌组缺少 ' + card)
    return cards.splice(index, 1)[0]
  }
  p.home = p.at = take(33)
  g.board = [34, 37, 36, 32].map(take)
  const opening = ['fire', 43, 'storm', 35, 'plague', 41, 'nuclear', 20, 42].map(take)
  g.deck = cards.concat(opening.reverse())
  g.practice = true
  // Two rounds saving tickets, then a red route from Xi'an to Beijing.
  for (const value of [0.02, 0.34]) {
    act(g, { type: 'roll' }, () => value)
    act(g, { type: 'end' })
  }
  act(g, { type: 'roll' }, () => 0.72)
  act(g, { type: 'move', to: 34 })
  return g
}
