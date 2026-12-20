import { nodes, edges, tiles, goods, lands } from './board.js'
export const tribes = ['犹大', '以法莲', '便雅悯', '拿弗他利']
export const cards = [
  '祭司',
  '商队',
  '迦勒的祝福',
  '可拉的背叛',
  '先知',
  '基便人的伎俩',
  '底波拉之歌',
  '富饶之地',
  '不断进步',
  '新贸易之路',
  '丰收',
  '神圣的指引',
  '逃城',
  '十诫',
  '天梯',
]
export const effects = [
  '迁移瘟疫，随机抽取邻近对手一张资源',
  '以两张相同资源换任意另一张',
  '指定一种资源，每位持有者给你一张',
  '让一位对手将打出的祭司洗回牌库',
  '掷骰前直接指定本轮点数',
  '查看对手发展卡并拿一张，包括已亮出的牌',
  '所有人任选一张资源',
  '任选两张资源',
  '用两铁矿和一石头升级城市',
  '免费修建两条道路',
  '每座临麦田的村庄和城市获得两张粮食',
]
export const costs = {
  road: [1, 0, 0, 1, 0],
  village: [1, 1, 1, 1, 0],
  city: [0, 0, 0, 2, 3],
  wall: [0, 0, 0, 1, 1],
  buy: [0, 1, 1, 0, 1],
  improve: [0, 0, 0, 1, 2],
}
export const sum = (h) => h.reduce((s, n) => s + n, 0)
const die = () => 1 + Math.floor(Math.random() * 6)
const types = [0, 1, 2, 3, 4]
const shuffle = (a) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
export const task = (g) => g.queue[0]?.kind || g.phase
export const active = (g) => g.ps[g.queue[0]?.id ?? g.turn]
export const has = (p, c) => c.every((n, i) => n <= p.h[i])
const pay = (p, c) => c.forEach((n, i) => (p.h[i] -= n))
export const owns = (g, i) => nodes.filter((n) => g.houses[n.id]?.id === i)
const log = (g, m) => {
  g.log.unshift(m)
  g.log.length = Math.min(g.log.length, 30)
}
export function create(count, options = {}) {
  const ps = Array.from({ length: count }, (_, id) => ({
    id,
    h: types.map(() => 0),
    hand: [],
    up: [],
    wall: 0,
    road: 0,
    score: count === 2 ? 3 : 2,
    rate: types.map(() => 4),
    start: die() + die(),
  }))
  let contenders = ps
  while (contenders.length > 1) {
    const best = Math.max(...contenders.map((p) => p.start))
    contenders = contenders.filter((p) => p.start === best)
    if (contenders.length > 1) for (const p of contenders) p.start = die() + die()
  }
  const first = options.lesson ? 0 : contenders[0].id
  const order = ps.map((p) => (first + p.id) % count)
  const setup =
    count === 2 ? [first, ...Array(3).fill(order[1]), first, first] : order.concat([...order].reverse())
  const deck = shuffle([
    ...Array(14).fill(0),
    ...cards.slice(1).flatMap((_, i) => (i < 10 ? [i + 1, i + 1] : [i + 1])),
  ])
  return {
    remaining: deck.length,
    ps,
    first,
    turn: first,
    phase: 'village',
    queue: [],
    setup,
    order,
    deck,
    lesson: !!options.lesson,
    seq: 0,
    round: 1,
    used: false,
    houses: {},
    roads: {},
    plague: -1,
    wall: [],
    leaders: [-1, -1, -1],
    log: [options.lesson ? '教学局由你先手' : tribes[first] + ' 掷骰胜出，率先选址'],
    over: false,
  }
}
export function longest(g, id) {
  const used = new Set()
  function visit(v) {
    const n = nodes[v]
    if (used.size && g.houses[v] && g.houses[v].id !== id) return 0
    let best = 0
    for (const i of n.es)
      if (g.roads[i] === id && !used.has(i)) {
        used.add(i)
        best = Math.max(best, 1 + visit(edges[i].a === v ? edges[i].b : edges[i].a))
        used.delete(i)
      }
    return best
  }
  return Math.max(...nodes.map((n) => visit(n.id)))
}
export function wallAccess(g, id) {
  const seen = new Set(owns(g, id).map((n) => n.id))
  for (const v of seen)
    for (const i of nodes[v].es)
      if (g.roads[i] != null) {
        seen.add(edges[i].a)
        seen.add(edges[i].b)
      }
  const players = [
    ...new Set([...seen].filter((v) => nodes[v].holy && g.houses[v]).map((v) => g.houses[v].id)),
  ]
  return players.includes(id) ? [id] : players
}
export function score(g) {
  const leader = (values, min) => {
    const max = Math.max(...values)
    return max >= min && values.indexOf(max) === values.lastIndexOf(max) ? values.indexOf(max) : -1
  }
  const crown = g.leaders[2]
  g.leaders = [
    leader(
      g.ps.map((p) => (p.road = longest(g, p.id))),
      5,
    ),
    leader(
      g.ps.map((p) => p.up.filter((c) => c === 0).length),
      3,
    ),
    leader(
      g.ps.map((p) => p.wall),
      1,
    ),
  ]
  if (crown !== g.leaders[2]) {
    g.bonus = null
    if (g.leaders[2] >= 0) g.queue.push({ kind: 'bless', id: g.leaders[2] })
  }
  for (const p of g.ps) {
    const vs = owns(g, p.id)
    p.score = g.setup.length
      ? g.ps.length === 2
        ? 3
        : 2
      : sum(vs.map((n) => g.houses[n.id].level)) +
        p.up.filter((c) => c >= 11).length +
        2 * g.leaders.filter((i) => i === p.id).length
    p.rate = types.map((i) =>
      vs.some((n) => n.port === i) || (g.leaders[2] === p.id && g.bonus === i)
        ? 2
        : vs.some((n) => n.port === -1)
          ? 3
          : 4,
    )
  }
  if (g.setup.length || g.phase === 'supply') return
  if (g.wall.length >= 28) {
    const [a, b] = [...g.ps].sort((a, b) => b.score - a.score || b.wall - a.wall)
    if (a.score !== b.score || a.wall !== b.wall) {
      g.over = true
      g.winner = a.id
    }
  } else if (g.ps[g.turn].score >= 12) {
    g.over = true
    g.winner = g.turn
  }
}
function roadSpots(g, id) {
  if (Object.values(g.roads).filter((i) => i === id).length >= 15) return []
  return edges.filter(
    (e) =>
      g.roads[e.id] == null &&
      [e.a, e.b].some((v) =>
        g.phase === 'road'
          ? v === g.last
          : g.houses[v]
            ? g.houses[v].id === id
            : nodes[v].es.some((i) => g.roads[i] === id),
      ),
  )
}
const allCards = (p) => [...p.hand.map((c) => c.type), ...p.up]
export function moves(g) {
  if (g.over) return []
  const p = active(g),
    id = p.id,
    k = task(g),
    q = g.queue[0],
    a = []
  const others = g.ps.filter((o) => o.id !== id)
  const select = (name, arr) => arr.map((i) => [name, i])
  const exchange = (name) =>
    types.flatMap((i) =>
      types.filter((j) => i !== j && p.h[i] >= (name === 'bank' ? p.rate[i] : 2)).map((j) => [name, i, j]),
    )
  const vs = owns(g, id),
    villages = vs.filter((n) => g.houses[n.id].level === 1)
  const canUpgrade = vs.length - villages.length < 4
  const spots = () =>
    nodes
      .filter(
        (n) =>
          !g.houses[n.id] &&
          n.ns.every((v) => !g.houses[v]) &&
          (g.phase === 'village' ? !n.holy : n.es.some((e) => g.roads[e] === id)),
      )
      .map((n) => n.id)
  if (k === 'village') return select(k, spots())
  if (k === 'road' || k === 'free')
    return select(
      'road',
      roadSpots(g, id).map((e) => e.id),
    )
  if (k === 'supply')
    return select(
      k,
      vs.map((n) => n.id),
    )
  if (['pick', 'bless', 'demand'].includes(k)) return select(k, types)
  if (k === 'discard')
    return select(
      k,
      types.filter((i) => p.h[i]),
    )
  if (k === 'plague')
    return select(
      k,
      tiles.filter((t) => t.id !== g.plague).map((t) => t.id),
    )
  if (k === 'steal') return select(k, q.targets)
  if (k === 'revolt')
    return select(
      k,
      others.filter((o) => o.up.includes(0)).map((o) => o.id),
    )
  if (k === 'spy') return others.flatMap((o) => allCards(o).map((c, i) => [k, o.id, i]))
  if (k === 'prophet')
    return select(
      k,
      Array.from({ length: 11 }, (_, i) => i + 2),
    )
  if (k === 'caravan') return exchange(k)
  if (k === 'improve')
    return select(
      k,
      villages.map((n) => n.id),
    )
  if (k === 'reply') return has(p, q.want) ? [['accept'], ['reject']] : [['reject']]
  for (const [i, c] of p.hand.entries()) {
    const n = c.type
    if (n < 11 && (g.used || c.fresh)) continue
    if (
      (n === 1 && !exchange('caravan').length) ||
      (n === 3 && !others.some((o) => o.up.includes(0))) ||
      (n === 4 && k !== 'roll') ||
      (n === 5 && !others.some((o) => o.up.length + o.hand.length)) ||
      (n === 8 && (!has(p, costs.improve) || !canUpgrade || !villages.length)) ||
      (n === 9 && !roadSpots(g, id).length)
    )
      continue
    a.push(['play', i])
  }
  if (k === 'roll') return [...a, ['roll']]
  if (k === 'trade') a.push(...exchange('bank'), ['build'])
  if (has(p, costs.road))
    a.push(
      ...select(
        'road',
        roadSpots(g, id).map((e) => e.id),
      ),
    )
  if (has(p, costs.village) && villages.length < 5) a.push(...select('village', spots()))
  if (has(p, costs.city) && canUpgrade)
    a.push(
      ...select(
        'city',
        villages.map((n) => n.id),
      ),
    )
  if (has(p, costs.buy) && g.remaining) a.push(['buy'])
  if (has(p, costs.wall) && g.wall.length < 28)
    for (const owner of wallAccess(g, id)) {
      if (owner === id) a.push(['wall', id])
      else for (const i of types) if (p.h[i] > costs.wall[i]) a.push(['wall', owner, i])
    }
  return [...a, ['end']]
}
function grant(g, id, t, count = 1) {
  if (t.type === 5) g.queue.push({ kind: 'pick', id, count })
  else g.ps[id].h[t.type] += count
}
function produce(g, total) {
  log(g, tribes[g.turn] + ' 掷出 ' + total + (total === 7 ? ' · 瘟疫来袭' : ''))
  g.phase = 'trade'
  if (total === 7) {
    if (g.wall.length < 28) g.wall.push(-1)
    for (const p of g.ps)
      if (sum(p.h) > 7) g.queue.push({ kind: 'discard', id: p.id, count: Math.floor(sum(p.h) / 2) })
    g.queue.push({ kind: 'plague', id: g.turn })
  } else
    for (const t of tiles)
      if (t.num === total && g.plague !== t.id)
        for (const i of t.vs) {
          const h = g.houses[i]
          if (h) grant(g, h.id, t, h.level)
        }
}
function play(g, p, index) {
  const c = p.hand.splice(index, 1)[0].type
  log(g, tribes[p.id] + ' 打出「' + cards[c] + '」')
  if (c >= 11) {
    p.up.push(c)
    return
  }
  g.used = true
  if (c === 0) p.up.push(0)
  if (c === 6) for (const o of g.ps) g.queue.push({ kind: 'pick', id: o.id, count: 1 })
  else if (c === 10) {
    for (const v of owns(g, p.id)) if (v.ts.some((i) => tiles[i].type === 2)) p.h[2] += 2
  } else
    g.queue.push({
      kind: ['plague', 'caravan', 'demand', 'revolt', 'prophet', 'spy', null, 'pick', 'improve', 'free'][c],
      id: p.id,
      count: c === 7 || c === 9 ? 2 : 1,
    })
}
function validOffer(g, [, i, give, want]) {
  const basket = (a) =>
    Array.isArray(a) &&
    a.length === 5 &&
    a.every((v) => Number.isInteger(v) && v >= 0 && v < 100) &&
    sum(a) > 0
  return (
    task(g) === 'trade' &&
    Number.isInteger(i) &&
    !!g.ps[i] &&
    i !== g.turn &&
    basket(give) &&
    basket(want) &&
    has(active(g), give) &&
    !give.some((n, j) => n && want[j])
  )
}
export function act(g, packet) {
  if (g.over || !Array.isArray(packet)) return false
  const [name, x, y, z] = packet
  if (
    name === 'offer'
      ? !validOffer(g, packet)
      : !moves(g).some((a) => a.length === packet.length && a.every((v, i) => v === packet[i]))
  )
    return false
  const p = active(g),
    id = p.id,
    title = tribes[id],
    q = g.queue[0],
    opening = g.setup.length > 0
  if (q && (!q.count || --q.count === 0)) g.queue.shift()
  const note = (m) => log(g, title + ' ' + m)
  if (!opening && !q && Object.hasOwn(costs, name)) {
    pay(p, costs[name])
    g.phase = 'build'
  }
  switch (name) {
    case 'village':
      g.houses[x] = { id, level: 1 }
      g.last = x
      note('建立村庄')
      if (opening) g.phase = 'road'
      break
    case 'road':
      g.roads[x] = id
      note('铺设道路')
      if (opening) {
        g.setup.shift()
        g.turn = g.setup[0] ?? g.first
        g.phase = g.setup.length ? 'village' : 'supply'
      } else if (q && !roadSpots(g, id).length && g.queue[0] === q) g.queue.shift()
      break
    case 'supply':
      for (const i of nodes[x].ts) grant(g, id, tiles[i])
      g.order.shift()
      g.turn = g.order[0] ?? g.first
      if (!g.order.length) g.phase = 'roll'
      note('领取起始资源')
      break
    case 'city':
    case 'improve':
      if (q) pay(p, costs.improve)
      g.houses[x].level = 2
      note('扩建城市')
      break
    case 'wall':
      if (x !== id) {
        p.h[y]--
        g.ps[x].h[y]++
        note('付给' + tribes[x] + '一份' + goods[y])
      }
      g.wall.push(id)
      p.wall++
      note('献上圣石')
      break
    case 'buy':
      p.hand.push({ type: g.deck.pop(), fresh: true })
      g.remaining = g.deck.length
      note('抽取发展卡')
      break
    case 'roll':
      g.dice = [die(), die()]
      produce(g, sum(g.dice))
      break
    case 'prophet':
      g.dice = [Math.floor(x / 2), Math.ceil(x / 2)]
      produce(g, x)
      break
    case 'play':
      play(g, p, x)
      break
    case 'pick':
      p.h[x]++
      break
    case 'bless':
      g.bonus = x
      note('受到国王祝福 · ' + goods[x] + ' 2∶1')
      break
    case 'discard':
      p.h[x]--
      break
    case 'plague': {
      g.plague = x
      note('迁移瘟疫至 ' + tiles[x].num + ' 号' + lands[tiles[x].type])
      const targets = g.ps
        .filter((o) => o.id !== id && sum(o.h) && tiles[x].vs.some((i) => g.houses[i]?.id === o.id))
        .map((o) => o.id)
      if (targets.length) g.queue.unshift({ kind: 'steal', id, targets })
      break
    }
    case 'steal': {
      const h = g.ps[x].h
      let r = Math.random() * sum(h)
      const i = h.findIndex((n) => (r -= n) < 0)
      h[i]--
      p.h[i]++
      note('从' + tribes[x] + '抽走一张资源')
      break
    }
    case 'demand':
      for (const o of g.ps)
        if (o !== p && o.h[x]) {
          o.h[x]--
          p.h[x]++
        }
      break
    case 'revolt':
      g.ps[x].up = g.ps[x].up.filter((c) => {
        if (c === 0) g.deck.push(0)
        return c !== 0
      })
      shuffle(g.deck)
      g.remaining = g.deck.length
      break
    case 'spy': {
      const o = g.ps[x]
      const type = y < o.hand.length ? o.hand.splice(y, 1)[0].type : o.up.splice(y - o.hand.length, 1)[0]
      p.hand.push({ type, fresh: true })
      break
    }
    case 'bank':
    case 'caravan': {
      const n = q ? 2 : p.rate[x]
      p.h[x] -= n
      p.h[y]++
      note('用' + n + goods[x] + '换取' + goods[y])
      break
    }
    case 'offer':
      g.queue.push({ kind: 'reply', id: x, give: y, want: z })
      break
    case 'accept':
      pay(p, q.want)
      pay(g.ps[g.turn], q.give)
      types.forEach((i) => {
        p.h[i] += q.give[i]
        g.ps[g.turn].h[i] += q.want[i]
      })
      note('与' + tribes[g.turn] + '达成交易')
      break
    case 'reject':
      note('婉拒交易')
      break
    case 'build':
      g.phase = 'build'
      break
    case 'end':
      for (const c of p.hand) c.fresh = false
      g.turn = (id + 1) % g.ps.length
      g.phase = 'roll'
      g.used = false
      g.dice = null
      if (g.turn === g.first) g.round++
      break
  }
  g.seq++
  g.event = [name, x, id]
  score(g)
  return true
}
const best = (list, fn) =>
  list.map((a) => [a, fn(a) + Math.random() * 0.01]).sort((a, b) => b[1] - a[1])[0]?.[0]
const yieldAt = (i) =>
  sum(nodes[i].ts.map((t) => (6 - Math.abs(7 - tiles[t].num)) * (tiles[t].type === 5 ? 1.8 : 1)))
export function bot(g) {
  const a = moves(g),
    p = active(g),
    id = p.id,
    h = p.h,
    k = task(g)
  const options = (s) => a.filter((m) => m[0] === s)
  const choose = (s) => options(s)[0]
  const site = (i) => yieldAt(i) + (nodes[i].holy ? 3 : 0) + (nodes[i].port != null ? 1 : 0)
  if (choose('supply')) return best(a, ([, i]) => site(i))
  if (choose('village'))
    return best(
      options('village'),
      ([, i]) =>
        site(i) +
        sum(
          nodes[i].ts.map((t) =>
            owns(g, id).some((v) => v.ts.some((j) => tiles[j].type === tiles[t].type)) ? 0 : 3,
          ),
        ),
    )
  if (choose('play')) return best(options('play'), ([, i]) => (p.hand[i].type >= 11 ? 5 : 1))
  if (choose('city') || choose('improve'))
    return best(options(choose('city') ? 'city' : 'improve'), ([, i]) => yieldAt(i))
  if (choose('wall') && p.wall <= Math.max(...g.ps.filter((o) => o !== p).map((o) => o.wall)) + 1)
    return choose('wall')
  if (choose('buy')) return choose('buy')
  const value = (i) =>
    Math.max(
      ...tiles
        .filter((t) => t.num === i)
        .map((t) =>
          sum(t.vs.map((v) => (!g.houses[v] ? 0 : (g.houses[v].id === id ? 2 : -1) * g.houses[v].level))),
        ),
    )
  if (k === 'prophet') return best(a, ([, i]) => (i === 7 ? -2 : value(i)))
  if (k === 'plague')
    return best(
      a,
      ([, i]) =>
        sum(tiles[i].vs.map((v) => (!g.houses[v] ? 0 : g.houses[v].id === id ? -5 : 2))) *
        (6 - Math.abs(7 - tiles[i].num)),
    )
  if (k === 'reply')
    return (sum(g.queue[0].give) >= sum(g.queue[0].want) && choose('accept')) || choose('reject')
  if (k === 'discard' || k === 'bless') return best(a, ([, i]) => h[i])
  if (k === 'pick') return best(a, ([, i]) => -h[i] + [0.2, 0.3, 0.4, 0.6, 0.5][i])
  if (k === 'spy') return best(a, ([, i, j]) => allCards(g.ps[i])[j])
  if (k === 'caravan') return best(a, ([, i, j]) => h[i] - h[j])
  if (
    choose('road') &&
    (k === 'road' ||
      k === 'free' ||
      Object.values(g.roads).filter((i) => i === id).length < 8 ||
      sum(h) > 7)
  ) {
    return best(options('road'), ([, i]) =>
      Math.max(
        ...[edges[i].a, edges[i].b].map((v) =>
          g.houses[v]
            ? -20
            : nodes[v].ns.some((w) => g.houses[w])
              ? Math.max(...nodes[v].ns.map((w) => site(w))) - 10
              : site(v),
        ),
      ),
    )
  }
  if (choose('bank')) {
    const target = best(
      [costs.city, costs.village, costs.buy],
      (c) => -sum(c.map((n, i) => Math.max(n - h[i], 0))),
    )
    const trade = best(
      options('bank').filter(([, i, j]) => h[j] < target[j] && h[i] - p.rate[i] >= target[i]),
      ([, i]) => h[i],
    )
    if (trade) return trade
  }
  return choose('wall') || choose('end') || a[0]
}
