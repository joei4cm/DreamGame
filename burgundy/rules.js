export const types = ['城堡', '矿山', '船', '牧场', '城镇', '修道院']
export const buildings = ['仓库', '瞭望塔', '木工作坊', '教堂', '市场', '旅舍', '银行', '市政厅']
export const animals = ['牛', '猪', '绵羊', '山羊']
const effects = [
  '免费卖掉一种货物',
  '立即得 4 分',
  '免费拿一座建筑',
  '免费拿城堡、矿山或修道院',
  '免费拿船或动物',
  '获得 4 名工人',
  '获得 2 枚银币',
  '免费放置一块暂存板块',
]
const abbeys = [
  '',
  '城镇允许重复建筑',
  '每座矿山同时产出一名工人',
  '卖货得两枚银币',
  '卖货时加一名工人',
  '船可连取相邻港口',
  '可用银币购买编号仓库板块',
  '每次牧场计分额外加一分',
  '领工人多得两名',
  '放建筑免费调整一点',
  '放船或动物免费调整一点',
  '放城堡、矿山或修道院免费调整一点',
  '拿板块免费调整一点',
  '领工人时加一枚银币',
  '每名工人可调两点',
  '终局每种已售货物得 2 分',
  ...buildings.map((b) => '终局每座' + b + '得 4 分'),
  '终局每种动物得 4 分',
  '终局每件已售货物得 1 分',
  '终局每个颜色奖励得 3 分',
]
export function title(t) {
  return [types[0], types[1], types[2], animals[t.v] + ' × ' + t.n, buildings[t.v], '修道院 ' + t.v][t.k]
}
export function detail(t) {
  return [
    '任选点数再行动一次',
    '阶段末产出一枚银币',
    '任选港口取货，船轨前进一步',
    '本牧场内同种动物每只计一分',
    effects[t.v],
    abbeys[t.v],
  ][t.k]
}
const range = (n) => Array.from({ length: n }, (_, i) => i)
const roll = () => 1 + Math.floor(Math.random() * 6)
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
export const cells = [
  '36050453',
  '3231065544',
  '353443514243',
  '26212206252421',
  '424514434132',
  '4611524546',
  '13545143',
].flatMap((s, r) =>
  range(s.length / 2).map((i) => ({
    k: +s[i * 2],
    d: +s[i * 2 + 1],
    x: (i - s.length / 4 + 0.5) * Math.sqrt(3),
    z: (r - 3) * 1.5,
  })),
)
cells.forEach((a, i) => {
  a.i = i
  a.near = cells.flatMap((b, j) => (i !== j && Math.hypot(a.x - b.x, a.z - b.z) < 1.8 ? [j] : []))
})
for (const a of cells) {
  let group = new Set([a.i])
  for (const i of group) for (const j of cells[i].near) if (cells[j].k === a.k) group.add(j)
  a.group = [...group]
}
const goods = () => Array(7).fill(0)
export const total = (a) => a.reduce((s, n) => s + n, 0)
const kinds = (a) => a.filter(Boolean).length
const has = (p, v) => p.board.some((t) => t?.k === 5 && t.v === v)
const count = (p, k) => p.board.filter((t) => t?.k === k).length
export const active = (g) => g.players[g.order[g.turn]]
export function create(n = 2) {
  const stock = shuffle(range(42).map((i) => 1 + (i % 6)))
  const players = range(n).map((id) => {
    const cargo = goods()
    for (let j = 0; j < 3; j++) cargo[stock.pop()]++
    return {
      id,
      board: Array(37).fill(null),
      hand: [],
      cargo,
      sold: goods(),
      coins: 1,
      workers: id + 1,
      score: 0,
      awards: 0,
      stamp: -id,
    }
  })
  const deck = [
    ...range(16 - n).map(() => ({ k: 0 })),
    ...range(12).map(() => ({ k: 1 })),
    ...range(26).map(() => ({ k: 2 })),
    ...range(28).map((i) => ({ k: 3, v: i % 4, n: [2, 2, 3, 3, 3, 4, 4][Math.floor(i / 4)] })),
    ...range(56).map((i) => ({ k: 4, v: i % 8 })),
    ...range(26).map((i) => ({ k: 5, v: i + 1 })),
  ]
  const g = {
    players,
    deck: shuffle(deck),
    ports: range(6).map(goods),
    stock,
    round: 0,
    order: range(n),
    awards: range(6).fill(0),
    stamp: 0,
    log: [],
    setup: true,
  }
  newRound(g)
  return g
}
function newRound(g) {
  const n = g.players.length
  if (g.round % 5 === 0) {
    g.supply = range(7).map((i) => g.deck.splice(0, i === 6 ? n * 2 : n))
    g.queue = g.stock.splice(0, 5)
  }
  g.white = roll()
  g.delivery = g.queue.shift()
  g.ports[g.white - 1][g.delivery]++
  g.turn = 0
  for (const p of g.players) {
    p.dice = [roll(), roll()]
    p.bought = false
  }
  g.order.sort((a, b) => priority(g.players[a], g.players[b]))
}
function priority(a, b) {
  return count(b, 2) - count(a, 2) || b.stamp - a.stamp
}
export function finish(g) {
  if (g.setup || g.over || g.bonus || active(g).dice.some(Boolean)) return
  if (++g.turn < g.players.length) return
  if (++g.round % 5 === 0)
    for (const p of g.players) {
      p.coins += count(p, 1)
      if (has(p, 2)) p.workers += count(p, 1)
    }
  if (g.round === 25) {
    g.over = true
    g.turn = 0
    return
  }
  newRound(g)
}
export function results(g) {
  return g.players
    .map((p) => {
      let abbey = 0
      for (const t of p.board)
        if (t?.k === 5 && t.v >= 15) {
          abbey +=
            t.v === 15
              ? kinds(p.sold) * 2
              : t.v === 24
                ? new Set(p.board.filter((x) => x?.k === 3).map((x) => x.v)).size * 4
                : t.v === 25
                  ? total(p.sold)
                  : t.v === 26
                    ? p.awards * 3
                    : p.board.filter((x) => x?.k === 4 && x.v === t.v - 16).length * 4
        }
      const parts = [p.score, total(p.cargo), p.coins, Math.floor(p.workers / 2), abbey]
      return { p, parts, sum: total(parts) }
    })
    .sort((a, b) => b.sum - a.sum || kinds(a.p.board) - kinds(b.p.board) || priority(b.p, a.p))
}
export function legal(p, t, c) {
  return (
    !p.board[c.i] &&
    t.k === c.k &&
    c.near.some((i) => p.board[i]) &&
    (t.k !== 4 || has(p, 1) || !c.group.some((i) => p.board[i]?.v === t.v))
  )
}
function loadOptions(g, p, h) {
  const a = g.ports[h],
    old = [],
    fresh = []
  a.forEach((n, i) => {
    if (n) (p.cargo[i] ? old : fresh).push(i)
  })
  const out = []
  function choose(left, list) {
    if (list.length >= 3 - kinds(p.cargo) || !left.length) {
      const take = old.concat(list)
      if (take.length) out.push({ op: 'load', h, take, amount: total(take.map((i) => a[i])) })
      return
    }
    for (let i = 0; i <= Math.max(0, left.length - (3 - kinds(p.cargo) - list.length)); i++)
      choose(left.slice(i + 1), list.concat(left[i]))
  }
  choose(fresh, [])
  return out
}
// 所有可操作项和工人成本由同一个入口生成，供人类玩家和 AI 共用。
export function moves(g) {
  if (g.over) return []
  if (g.setup) return cells.filter((c) => !c.k).map((c) => ({ op: 'start', i: c.i }))
  const p = active(g),
    b = g.bonus,
    free = b === 'wild',
    out = []
  if (b === 'ship' || b === 'extra') {
    const options = g.ports.flatMap((_, h) =>
      b === 'extra' && ![1, 5].includes(Math.abs(h - g.from)) ? [] : loadOptions(g, p, h),
    )
    if (b === 'extra' || !options.length) options.push({ op: 'skip' })
    return options
  }
  function add(m, d, adjust = 0) {
    if (b) {
      out.push(m)
      return
    }
    p.dice.forEach((die, j) => {
      if (!die) return
      let diff = d ? Math.abs(die - d) : 0
      let cost = Math.max(0, Math.ceil((Math.min(diff, 6 - diff) - adjust) / (has(p, 14) ? 2 : 1)))
      if (cost <= p.workers) out.push({ ...m, j, cost })
    })
  }
  g.supply.forEach((row, h) =>
    row.forEach((t, i) => {
      if (!b && !p.bought && p.coins >= 2 && (h === 6 || has(p, 6))) out.push({ op: 'buy', h, i, t })
      if (h < 6 && (!b || free || b === 'take' + [3, 3, 4, 4, 2, 3][t.k]))
        add({ op: 'get', h, i, t }, h + 1, +has(p, 12))
    }),
  )
  if (!b || free || b === 'place')
    p.hand.forEach((t, s) => {
      for (const c of cells)
        if (legal(p, t, c))
          add({ op: 'place', s, t, i: c.i }, c.d, +has(p, [11, 11, 10, 10, 9, 11][t.k]))
    })
  if (!b || free || b === 'sell')
    p.cargo.forEach((n, i) => {
      if (n) add({ op: 'sell', i }, i)
    })
  if (!b || free) add({ op: 'work' })
  if (b) out.push({ op: 'skip' })
  return out
}
function place(g, p, m) {
  const { t, i, s } = m,
    c = cells[i]
  p.board[i] = p.hand.splice(s, 1)[0]
  if (c.group.every((j) => p.board[j])) {
    const n = c.group.length
    p.score += (n * (n + 1)) / 2 + 10 - 2 * Math.floor(g.round / 5)
    if (cells.every((a) => a.k !== c.k || p.board[a.i])) {
      const rank = g.awards[c.k]++
      if (rank < 2) {
        p.score += g.players.length + (rank ? 0 : 3)
        p.awards++
      }
    }
  }
  if (!t.k) g.bonus = 'wild'
  if (t.k === 2) {
    p.stamp = ++g.stamp
    g.bonus = 'ship'
  }
  if (t.k === 3)
    p.score += total(c.group.map((j) => (p.board[j]?.v === t.v ? p.board[j].n : 0))) + Number(has(p, 7))
  if (t.k === 4) {
    g.bonus = ['sell', null, 'take2', 'take3', 'take4', null, null, 'place'][t.v]
    if (t.v === 1) p.score += 4
    if (t.v === 5) p.workers += 4
    if (t.v === 6) p.coins += 2
  }
}
export function act(g, m, discard = 0) {
  const p = active(g),
    b = g.bonus,
    before = p.score
  g.bonus = null
  if (m.j != null) {
    p.dice[m.j] = 0
    p.workers -= m.cost
  }
  switch (m.op) {
    case 'start':
      g.setup = false
      for (const x of g.players) x.board[x.id ? 18 : m.i] = { k: 0 }
      break
    case 'buy':
      p.coins -= 2
      p.bought = true
    // fall through
    case 'get':
      if (p.hand.length === 3) p.hand.splice(discard, 1)
      p.hand.push(g.supply[m.h].splice(m.i, 1)[0])
      break
    case 'place':
      place(g, p, m)
      break
    case 'sell':
      p.score += p.cargo[m.i] * g.players.length
      p.sold[m.i] += p.cargo[m.i]
      p.cargo[m.i] = 0
      p.coins += has(p, 3) ? 2 : 1
      if (has(p, 4)) p.workers++
      break
    case 'work':
      p.workers += has(p, 8) ? 4 : 2
      if (has(p, 13)) p.coins++
      break
    case 'load':
      for (const i of m.take) {
        p.cargo[i] += g.ports[m.h][i]
        g.ports[m.h][i] = 0
      }
      if (b === 'ship' && has(p, 5)) {
        g.bonus = 'extra'
        g.from = m.h
      }
  }
  if (g.bonus && moves(g).every((x) => x.op === 'skip')) g.bonus = null
  const desc = {
    start: '奠基',
    buy: '购买',
    get: '拿取',
    place: '放置',
    sell: '出售 ' + m.i + ' 号货物',
    work: '招募工人',
    load: '从 ' + (m.h + 1) + ' 号港取货',
    skip: '跳过奖励',
  }
  g.log.unshift({
    ...(m.op === 'place' ? { cell: m.i } : {}),
    ...(['get', 'buy'].includes(m.op) ? { warehouse: m.h, slot: p.hand.length - 1 } : {}),
    r: g.round,
    id: p.id,
    text:
      (m.op === 'get' ? m.h + 1 + ' 号仓库 · ' : m.op === 'buy' && m.h === 6 ? '黑市 · ' : '') +
      desc[m.op] +
      (m.t ? title(m.t) : '') +
      (p.score > before ? '  +' + (p.score - before) + ' 分' : ''),
  })
}
export function bot(g) {
  const p = active(g)
  function value(m) {
    let v = 0
    if (m.op === 'place') {
      const region = cells[m.i].group
      v = 13 + [5, 3, 3, 4, 2, 1][m.t.k] + (region.every((i) => i === m.i || p.board[i]) ? 7 : 0)
    }
    if (m.op === 'get' || m.op === 'buy') {
      const spots = cells.filter((c) => legal(p, m.t, c))
      v = p.hand.length === 3 ? -2 : spots.length ? 7 : 1
      if (p.hand.some((t) => t.k === m.t.k)) v -= 4
      if (spots.some((c) => p.dice.some((d, j) => d === c.d && j !== m.j))) v += 3
      if (m.op === 'buy') v += 2
    }
    if (m.op === 'sell') v = 4 + p.cargo[m.i] * 2
    if (m.op === 'work') v = p.workers < 2 ? 5 : 2
    if (m.op === 'load') v = m.amount * 3
    return v - (m.cost || 0) * 1.3 + Math.random() * 0.5
  }
  let best = null,
    score = -Infinity
  for (const m of moves(g)) {
    const v = value(m)
    if (v > score && (m.op !== 'buy' || v > 3)) {
      best = m
      score = v
    }
  }
  if (best) act(g, best)
  else finish(g)
}
