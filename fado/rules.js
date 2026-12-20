import { setupAlfama, alfamaAction, alfamaMove } from './alfama.js'
import { assistantsFor, resolveMove } from './assistants.mjs'
import { artists, promo, selectReplacements, recruit, closingBonus, release } from './promos.mjs'
import {
  tuning as cfg,
  notes,
  shades,
  instruments,
  names,
  symbols,
  scores,
  house,
  areas,
  rewards,
} from './balance.js'
const trio = [0, 1, 2],
  signs = [0, 1, 2, 3]
const shuffle = (a) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
export const active = (g) => g.ps[g.actor]
export const sum = (a) => a.reduce((s, n) => s + n, 0)
export const capacity = (p) => (p.track >= 5 ? 3 : 2)
export const totalGuests = (p) => sum(p.tables.map((a) => a.people.length))
export const title = (i) => areas[Math.min(7, i)]
const mark = (g, id, m) => {
  g.log.unshift(house(g, id) + ' · ' + m)
  g.log.length = Math.min(g.log.length, 36)
}
const station = (k) => (k === 0 ? '西侧' : k === 1 ? '中央' : '东侧')
const counts = (a, i) => a.filter((v) => v === i).length
const basePlayer = (id) => ({
  id,
  money: 5,
  book: { opening: 5, earned: 0, spent: 0, entries: [] },
  points: 0,
  track: 0,
  stars: [],
  band: [null, null, null],
  tables: [],
  bar: [],
  critic: false,
  notes: [1, 0, 0, 0],
  sheets: [],
  turns: 0,
})
const hasSpecial = (p) => p.band.some((m) => m?.id)
function songDeck(n) {
  return shuffle(
    scores
      .slice(0, n === 2 ? 12 : scores.length)
      .map(([name, points, ...need]) => ({ name, points, need: [0, ...need] })),
  )
}
function musicians(n, special) {
  const pool = trio.flatMap((type) =>
    symbols[type].map((notation, i) => ({ type, notation, name: names[type][i], fame: 1 })),
  )
  const removed = special ? selectReplacements(pool).removed : []
  return trio.map((t) => {
    const market = pool
      .filter((m) => m.type === t && !removed.includes(m))
      .slice(0, cfg.marketSize[n] - (special ? 1 : 0))
    if (special) {
      const id = cfg.promoByType[t]
      market.push({ ...promo(id), type: t, name: artists[id].name })
    }
    return market
  })
}
function refill(g) {
  for (const group of g.street)
    if (group.people.length < 2) {
      while (group.people.length < 4) {
        if (!g.bag.length) g.bag = shuffle(g.discard.splice(0))
        if (!g.bag.length) break
        group.people.push(g.bag.pop())
      }
    }
}
export function create(
  n = 2,
  { duo = false, special = false, lesson = false, first = 0, solo = false } = {},
) {
  if (![2, 3, 4].includes(n)) throw Error('需要 2 至 4 家餐厅')
  if (solo && (n !== 2 || first || duo || special)) throw Error('Alfama 使用基础双人配置，玩家先手')
  const deck = songDeck(n)
  const g = {
    stock: cfg.noteCopies.map((v, i) => (i === 0 ? v - n : v)),
    ps: Array.from({ length: n }, (_, i) => basePlayer(i)),
    first,
    turn: first,
    actor: first,
    round: 1,
    seq: 0,
    phase: 'place',
    over: false,
    duo: n === 2 && duo,
    special,
    lesson,
    board: Array.from({ length: 7 + n }, (_, i) => Array(i < 7 ? 4 : 1).fill(null)),
    bag: shuffle(Array.from({ length: n }, () => [0, 0, 1, 1, 1, 2, 2, 2, 2]).flat()),
    discard: [],
    street: trio.map((i) => ({ people: [], critic: n === 4 || (n === 3 ? i !== 1 : i === 1) })),
    market: musicians(n, special),
    deck,
    songs: deck.splice(0, 4),
    bill: [null, null, null],
    ads: trio.map(() => Array(n).fill(0)),
    awards: shuffle((n === 2 ? cfg.twoAwards : cfg.awards).map((a) => [...a])),
    milestones: [null, null, null, null, null],
    retired: [],
    log: ['里斯本入夜，餐厅开门了。'],
  }
  refill(g)
  if (solo) setupAlfama(g)
  return g
}
export function fame(m) {
  return m?.fame ?? artists[m?.id]?.start ?? 0
}
export function price(m, advert = false) {
  return cfg.hire[fame(m)] + (advert ? 0 : cfg.premium[m.type])
}
export function canHire(p, m, advert = false) {
  return (
    !!m && !p.band[m.type] && fame(m) < 6 && (!m.id || !hasSpecial(p)) && p.money >= price(m, advert)
  )
}
function canPost(g, p, t) {
  return (
    p.track < 8 &&
    sum(g.ads[t]) < cfg.billboardSlots &&
    fame(p.band[t]) >= 2 &&
    fame(p.band[t]) > fame(g.bill[t])
  )
}
const sides = (i) => [i % 2, 1 + (i % 2)]
const canSeat = (p) => p.tables.length + Number(p.critic) < capacity(p)
const writable = (p, s) => s && signs.every((i) => p.notes[i] >= counts(s.need, i))
const fits = (p, i) => i < capacity(p) && !p.tables.some((a) => a.table === i) && p.criticAt !== i
export const starCount = (g) => g.milestones.filter((n) => n !== null).length
function award(g, p, i) {
  if (g.milestones[i] !== null) return
  g.milestones[i] = p.id
  p.stars.push(i)
  mark(g, p.id, '获得星星 · ' + (instruments[i] || ['作曲家', '名店'][i - 3]))
}
function progress(g, p, n) {
  const old = p.track
  p.track = Math.min(8, p.track + n)
  if (old < 5 && p.track >= 5) mark(g, p.id, '开放四人桌')
  if (p.track === 8) award(g, p, 4)
}
function finish(g) {
  const p = g.ps[g.turn]
  if (g.alfama && p.id === 0) {
    g.alfama.mirror = g.event.k === 'close' || !!g.applause
    if (g.destination < 7) g.alfama.anchor = g.destination
  }
  p.turns++
  refill(g)
  for (const key of [
    'before',
    'move',
    'pending',
    'from',
    'destination',
    'hired',
    'benefit',
    'applause',
    'paidRate',
    'wild',
    'kept',
    'peaks',
    'decision',
  ])
    delete g[key]
  g.turn = (g.turn + 1) % g.ps.length
  g.actor = g.turn
  g.phase = 'place'
  if (g.turn === g.first) {
    if (starCount(g) >= 3) {
      g.over = true
      g.phase = 'over'
      g.results = results(g)
    } else g.round++
  }
}
function indicesOfWorkers(g, id) {
  const out = []
  for (const [r, row] of g.board.entries())
    for (const [s, m] of row.entries())
      if (m?.role === 'worker' && m.owner === id) out.push({ r, s, man: m })
  return out
}
function needValue(p, g, i) {
  return Math.max(
    0,
    ...g.songs
      .filter(Boolean)
      .map((s) =>
        counts(s.need, i) > p.notes[i]
          ? 6 - sum(signs.map((j) => Math.max(0, counts(s.need, j) - p.notes[j])))
          : 0,
      ),
  )
}
// Enumerate distinct colour multisets, not permutations of identical customers.
function baskets(people, min, max) {
  const found = new Map()
  for (let mask = 1; mask < 1 << people.length; mask++) {
    const a = people.filter((_, i) => mask & (1 << i)).sort()
    if (a.length >= min && a.length <= max) found.set(a.join(''), a)
  }
  return [...found.values()]
}
const peopleText = (a) => a.map((i) => shades[i] ?? '掌声').join('·')
function optionsAt(g, p, r, add) {
  if (r < 2)
    for (const t of sides(r))
      for (const [j, m] of g.market[t].entries()) {
        if (!canHire(p, m)) continue
        const info = m.id
          ? { joao: '有评论家时可多移一枚方块', marina: '付费后得 2 元', vital: '关店时可多用两个掌声' }[
              m.id
            ]
          : (g.stock?.[m.notation] === 0 ? '供应已空 · 无法附送 ' : '获得 ') + notes[m.notation]
        add(
          ['hire', t, j],
          m.name + '　' + price(m) + ' 元',
          instruments[t] + ' · 名气 ' + fame(m) + ' · ' + info,
          8 + fame(m) + (m.id ? 2 : 0) + (m.id ? 0 : needValue(p, g, m.notation) * 0.2),
        )
      }
  else if (r < 4) {
    for (const i of sides(r)) {
      const group = g.street[i]
      if (!canSeat(p)) continue
      const vacancies = trio.filter((j) => fits(p, j))
      const cost = cfg.critic[p.track]
      if (group.critic && !p.critic && p.money >= cost)
        for (const j of vacancies)
          add(
            ['critic', i, j],
            station(i) + '评论家 · ' + cost + ' 元',
            '独占 ' + cfg.tables[j] + ' 人桌',
            9 - j + (p.track >= 6 ? 7 : 0) + (p.money < cost + 1 ? -4 : 0),
          )
      for (const a of baskets(group.people, 1, 4))
        for (const j of vacancies.filter((j) => cfg.tables[j] >= a.length)) {
          add(
            ['seat', i, j, ...a],
            station(i) + ' · ' + a.length + ' 位入座',
            peopleText(a) +
              ' → ' +
              cfg.tables[j] +
              ' 人桌 · 待收 ' +
              a.length * cfg.dinner[p.track] +
              ' 元',
            a.length * 2 - j * 0.2 + (p.money < 4 ? 7 : 0) + counts(a, 0) * 0.42,
          )
        }
    }
  } else if (r === 4) {
    for (const [i, s] of g.songs.entries())
      if (writable(p, s))
        add(['compose', i], s.name + '　+' + s.points + ' 分', s.need.map((n) => notes[n]).join(' '), 17)
    for (const i of signs)
      if (!g.stock || g.stock[i])
        add(['note', i], notes[i] + '　取音符', '现有 ' + p.notes[i] + ' 枚', needValue(p, g, i) + 2)
  } else if (r < 7) {
    for (const t of sides(r - 5)) {
      const m = g.bill[t]
      if (canPost(g, p, t))
        add(
          ['post', t],
          '宣传 ' + p.band[t].name,
          '得 ' + fame(p.band[t]) + ' 分 · 名誉轨前进 1',
          g.milestones[t] === null && p.band[t].fame >= 3 ? 2 : 10 + fame(p.band[t]),
        )
      if (canHire(p, m, true))
        add(
          ['sign', t],
          '签约 ' + m.name,
          '名气 ' + m.fame + ' · 支付 ' + price(m, true) + ' 元',
          10 + m.fame,
        )
    }
  } else
    add(
      ['close'],
      '关店结算',
      '餐费 ' + totalGuests(p) * cfg.dinner[p.track] + ' 元 · 掌声 ' + (totalGuests(p) + p.bar.length),
      p.critic || totalGuests(p) || p.bar.length ? 10 + (p.critic ? 6 : 0) + totalGuests(p) : -1,
    )
}
function bonuses(g, p, add) {
  const { area: r, seat: s } = g.benefit
  if (s === 1) add(['cash', r >= 4 ? 2 : 1], rewards[r][0], '挤出奖励', 9)
  else if (r < 2 || (r >= 5 && s === 3)) {
    const fee = r < 2 ? s - 2 : 0
    if (p.money >= fee && p.bar.length < 2)
      for (const i of r < 2 ? sides(r) : sides(r - 5)) {
        for (const c of new Set(g.street[i].people))
          add(
            ['bar', i, c, fee],
            station(i) + ' · ' + shades[c] + '客人',
            '吧台 · ' + (fee ? '花 1 元' : '免费'),
            8,
          )
      }
  } else if (r === 4) {
    p.band.forEach((m, i) => {
      if (m && m.fame < 6 && p.money > m.fame)
        add(['raise', i], m.name + ' 名气 +1', '付 ' + (m.fame + 1) + ' 元', 10)
    })
  } else {
    const fee = r >= 5 ? 0 : s - 1
    if (p.money >= fee)
      for (const i of signs)
        if (!g.stock || g.stock[i])
          add(
            ['bonusNote', i, fee],
            notes[i] + '　取音符',
            fee ? '支付 ' + fee + ' 元' : '免费',
            5 + needValue(p, g, i),
          )
  }
  add(['skip'], '放弃奖励', '不支付费用', -1)
}
export function choices(g) {
  if (g.over) return []
  const p = active(g),
    id = p.id,
    a = []
  const add = (action, label, detail = '', weight = 0) => a.push({ action, label, detail, weight })
  if (g.alfama && id === 1) {
    if (g.phase === 'place') return [alfamaMove(g)]
    if (g.phase === 'action')
      return [
        alfamaAction(g, g.destination) ?? { action: ['end'], label: '没有可执行的行动', weight: 0 },
      ]
  }
  switch (g.phase) {
    case 'place': {
      const workers = indicesOfWorkers(g, id)
      for (let i = 0; i <= 7; i++) {
        const r = i === 7 ? 7 + id : i
        if (workers.some((w) => w.r === r)) continue
        const opts = []
        optionsAt(g, p, r, (_a, _b, _c, w) => opts.push(w))

        const occupant = g.board[r][0]
        const info = occupant
          ? '挤出 ' + house(g, occupant.owner) + (occupant.role === 'assistant' ? '的助手' : '的员工')
          : [
              '聘葡琴手或歌手',
              '聘歌手或古琴手',
              '西侧或中央客群',
              '中央或东侧客群',
              '取音符或写谱',
              '葡琴手或歌手',
              '歌手或古琴手',
              '收 ' + dinner(g, p).due + ' 元 · 分配掌声',
            ][i]
        add(
          ['place', r],
          title(r),
          opts.length ? info : '仅派遣 · 可放弃行动',
          Math.max(-8, ...opts) + (i < 2 && !p.band.some(Boolean) ? 5 : 0),
        )
      }
      break
    }
    case 'source':
      for (const { r, s, man } of indicesOfWorkers(g, id))
        add(
          ['source', man.id],
          title(r) + ' · ' + (s ? '挤出位 ' + s : '行动位'),
          '调往' + title(g.destination),
          r >= 7 ? 2 : s ? 1 : 0,
        )
      break
    case 'assistant': {
      add(['leave', -1], '不留助手', '空出原行动格')
      for (const { id: i } of assistantsFor(id)) {
        const r = g.board.findIndex((row) =>
          row.some((m) => m?.owner === id && m.role === 'assistant' && m.id === i),
        )
        add(
          ['leave', i],
          '留下助手 ' + (i + 1),
          r < 0 ? '从供应区派出' : '从' + title(r) + '调回',
          r < 0 ? 3 : 1,
        )
      }
      break
    }
    case 'decision':
      for (const i of g.decision.options) {
        const clear = g.decision.decision === 'clear'
        add(
          ['resolve', i],
          clear
            ? '撤回 ' + house(g, g.board[g.destination][i].owner) + '的助手'
            : rewards[g.destination][i - 1],
          title(g.destination) + ' · 挤出位 ' + i,
          i === 1 ? 3 : 1,
        )
      }
      break
    case 'reward':
      bonuses(g, p, add)
      break
    case 'action':
      optionsAt(g, p, g.destination, add)
      add(
        ['end'],
        g.hired ? '结束雇用' : '仅派遣，结束回合',
        g.hired ? '保留本次雇用' : '不执行地点行动',
        -5,
      )
      break
    case 'applause': {
      const vital = p.band.find((m) => m?.id === 'vital' && !m.spent)
      if (vital) add(['vital'], '使用 Vital 的掌声', '两个自选颜色的掌声，仅用于升级', 1)
      p.band.forEach((m, i) => {
        if (!m || m.fame >= 6) return
        const cost = cfg.applause[m.fame + 1],
          eligible = g.applause.filter((c) => cfg.fans[i].includes(c))
        for (const used of baskets([...eligible, ...Array(g.wild).fill(3)], cost, cost))
          add(
            ['clap', i, ...used],
            m.name + '　' + m.fame + ' → ' + (m.fame + 1),
            peopleText(used),
            8 + m.fame - counts(used, 3) + (g.milestones[i] === null ? 6 : 0),
          )
      })
      add(['done'], '结束掌声', '未使用的掌声不保留')
      break
    }
    case 'peak':
      add(['retire'], '谢幕 · +6 分', p.band[g.pending].name + ' 离开餐厅', 7)
      add(['retain'], '留在台上', '保留名气 6 的音乐家')
      break
    case 'renew':
      if (p.critic && p.track < 8 && p.band.some((m) => m?.id === 'joao' && !m.spent))
        add(['joao'], '使用 João 的能力', '评论家额外移除 1 枚方块', 9)
      p.band.forEach((m, i) => {
        if (m)
          add(
            ['dismiss', i],
            '解聘 ' + m.name,
            '保留名气回到市场 · +' + m.fame + ' 分',
            g.milestones[i] !== null && m.fame >= 4 ? 2 : -1,
          )
      })
      add(['renew'], '其余全部续约', p.critic ? '进入评论家审查' : '客人离场', 1)
      break
    case 'return':
      g.street.forEach((s, i) => {
        if (!s.critic) add(['return', i], station(i) + '客群', '送回评论家')
      })
      break
  }
  if (g.before && g.actor === g.turn) add(['undo'], '重新派遣', '退回选地点', -100)
  return a
}
function beginMove(g, man) {
  g.move = { man }
  const from = g.board.findIndex(
    (row) => row[0]?.role === 'worker' && row[0].id === man.id && row[0].owner === man.owner,
  )
  if (g.duo && from >= 0 && from < 7) g.phase = 'assistant'
  else completeMove(g)
}
function completeMove(g) {
  // A displaced Alfama moves aside without taking a benefit (p.15).
  if (g.alfama && g.turn === 0 && g.board[g.destination][0]?.owner === 1)
    g.move.seat = g.board[g.destination].findIndex((m, i) => i > 0 && !m)
  const next = resolveMove(g.board, g.move.man, g.destination, g.move)
  if (next.decision) {
    if (next.owner !== g.turn) delete g.before
    g.decision = next
    g.actor = next.owner
    g.phase = 'decision'
    return
  }
  g.board = next.rows
  mark(g, g.turn, '派员工前往' + title(g.destination))
  if (next.benefit && !(g.alfama && next.benefit.owner === 1)) {
    delete g.before
    g.actor = next.benefit.owner
    g.benefit = next.benefit
    g.phase = 'reward'
  } else {
    g.actor = g.turn
    g.phase = 'action'
  }
}
// The UI asks for a quote. Only act(), after validating a legal packet, posts
// it. No price, balance, or client-side animation is accepted over the wire.
export function dinner(g, p) {
  const paid = g.turn === p.id && Array.isArray(g.applause)
  const rate = paid ? (g.paidRate ?? cfg.dinner[p.track]) : cfg.dinner[p.track]
  const count = totalGuests(p)
  return { paid, rate, count, total: count * rate, due: paid ? 0 : count * rate }
}
export function quote(g, [k, x, y, z]) {
  const p = active(g)
  if (g.alfama && p.id === 1) return null
  let title,
    lines = [],
    slot
  switch (k) {
    case 'hire':
    case 'sign': {
      const sign = k === 'sign',
        m = sign ? g.bill[x] : g.market[x][y],
        cost = price(m, sign)
      title = (sign ? '签约 ' : '雇用 ') + m.name
      lines.push(['名气 ' + fame(m) + ' 级 · 基础价', -cfg.hire[fame(m)]])
      if (!sign) lines.push([instruments[x] + ' · 市集加价', -cfg.premium[x]])
      if (m.id) {
        const deal = recruit({ slot: p.band.find((b) => b?.id), money: p.money }, m, cost)
        slot = deal.slot
        const rebate = deal.money - (p.money - cost)
        if (rebate) lines.push(['Marina · 付款后返还', rebate])
      }
      break
    }
    case 'close': {
      title = '关店收款'
      const { rate } = dinner(g, p)
      for (const { table, people } of p.tables)
        lines.push([
          cfg.tables[table] + ' 人桌 · ' + people.length + ' 客 × ' + rate + ' 元',
          people.length * rate,
        ])
      if (p.critic) lines.push(['评论家 · 只做审查', 0])
      if (p.bar.length) lines.push(['吧台 ' + p.bar.length + ' 客 · 只鼓掌', 0])
      if (!lines.length) lines.push(['没有付费的客人', 0])
      break
    }
    case 'critic':
      title = '邀请评论家'
      lines = [['餐厅名誉 ' + p.track + ' · 邀请费', -cfg.critic[p.track]]]
      break
    case 'cash':
      title = '挤出奖励'
      lines = [[areas[g.benefit.area] + ' · 领取现金', x]]
      break
    case 'bar':
      title = '吧台接客'
      lines = [['挤出位 · 接客费', -z]]
      break
    case 'bonusNote':
      title = '购买音符'
      lines = [['挤出位 · ' + notes[x], -y]]
      break
    case 'raise':
      title = '提升名气'
      lines = [[p.band[x].name + ' · 升至 ' + (p.band[x].fame + 1) + ' 级', -(p.band[x].fame + 1)]]
      break
    default:
      return null
  }
  const spent = sum(lines.map(([, n]) => Math.max(0, -n)))
  const income = sum(lines.map(([, n]) => Math.max(0, n)))
  return { title, lines, spent, income, before: p.money, after: p.money - spent + income, slot }
}
function postReceipt(g, p, deal) {
  const { slot, ...receipt } = deal
  if (!receipt.spent && !receipt.income && g.event.k !== 'close') return
  const book = (p.book ??= { opening: p.money, earned: 0, spent: 0, entries: [] })
  book.earned += receipt.income
  book.spent += receipt.spent
  p.money = receipt.after
  const entry = { ...receipt, round: g.round, seq: g.seq }
  book.entries.unshift(entry)
  // Keep each online snapshot small even during a very long game.
  if (book.entries.length > 36) book.entries.pop()
  g.event.receipt = entry
  mark(
    g,
    p.id,
    receipt.title +
      ' · ' +
      (receipt.spent ? '付 ' + receipt.spent + ' 元 ' : '') +
      (receipt.income ? '收 ' + receipt.income + ' 元 ' : '') +
      '余 ' +
      receipt.after +
      ' 元',
  )
}
// Track the actual face even under a wild tile, so it can return to
// the right pile. Old saves without stock retain their existing supply.
function acquire(g, p, i) {
  if (g.alfama && p.id === 1) i = g.stock.indexOf(Math.max(...g.stock))
  if (g.stock) {
    if (!g.stock[i]) {
      mark(g, p.id, '该音符已取完')
      return
    }
    g.stock[i]--
  }
  p.notes[i]++
}
function write(g, p, s) {
  for (const face of s.need) {
    const i = g.alfama && p.id === 1 ? p.notes.findIndex((n) => n) : face
    p.notes[i]--
    if (g.stock) g.stock[i]++
  }
  p.sheets.push(s)
  p.points += s.points
  mark(g, p.id, '谱写《' + s.name + '》 · +' + s.points + ' 分')
  if (p.sheets.length === 3) award(g, p, 3)
}
function recruitOne(g, p, m, advert, slot) {
  if (m.id) p.band[m.type] = slot
  else {
    p.band[m.type] = m
    acquire(g, p, m.notation)
  }
  mark(g, p.id, (advert ? '签约 ' : '聘请 ') + m.name + ' · 名气 ' + fame(m))
}
function take(list, item) {
  list.splice(list.indexOf(item), 1)
}
function peak(g, p, t, closing) {
  const m = p.band[t]
  if (g.milestones[t] === null) {
    award(g, p, t)
    p.points += 6
    p.band[t] = null
    g.retired.push(m)
    mark(g, p.id, m.name + ' 登顶 · +6 分')
    return
  }
  if (closing) {
    // Defer optional retirements until every guest has had a chance
    // to applaud. A kick-out raise instead interrupts the main action.
    ;(g.peaks ??= []).push(t)
  } else {
    g.phase = 'peak'
    g.pending = t
    g.afterPeak = 'action'
  }
}
function nextPeak(g) {
  if (!g.peaks?.length) {
    g.phase = 'renew'
    return
  }
  g.pending = g.peaks.shift()
  g.phase = 'peak'
  g.afterPeak = 'renew'
}
function depart(g, p) {
  for (const a of p.tables) g.discard.push(...a.people)
  g.discard.push(...p.bar)
  p.tables = []
  p.bar = []
  finish(g)
}
function settle(g, p) {
  g.paidRate = cfg.dinner[p.track]
  g.applause = [...p.tables.flatMap((a) => a.people), ...p.bar]
  g.wild = 0
  g.peaks = []
  g.phase = 'applause'
}
export function act(g, packet) {
  if (!Array.isArray(packet) || g.over) return false
  // A direct drag may combine the destination and source. Validate both
  // against the pre-move board before committing a single network revision.
  const direct = packet[0] === 'place' && packet.length === 3
  const deployed = packet[0] === 'place' ? indicesOfWorkers(g, g.actor).map((w) => w.man.id) : []
  if (direct) {
    if (g.alfama && g.actor === 1) return false
    const movingWorker = active(g).turns >= 3
    if (![0, 1, 2].includes(packet[2]) || deployed.includes(packet[2]) !== movingWorker) return false
  }
  const request = direct ? packet.slice(0, 2) : packet
  const opt = choices(g).find(
    ({ action: a }) => a.length === request.length && a.every((n, i) => n === request[i]),
  )
  if (!opt) return false
  const [k, x, y, ...rest] = packet,
    p = active(g),
    id = p.id
  // Capture the seat and round before finish() advances them. A displaced
  // player's decisions belong to the active turn, even on the last seat.
  const history = (g.history ??= [])
  if (k === 'undo') {
    if (history.at(-1)?.round === g.round && history.at(-1).id === g.turn) history.pop()
  } else {
    if (!history.length || history.at(-1).round !== g.round || history.at(-1).id !== g.turn)
      history.push({ round: g.round, id: g.turn, steps: [] })
    const step =
      {
        place: (direct && p.turns >= 3 ? '调动员工 ' + (y + 1) : '派遣') + ' → ' + opt.label,
        source: '从' + opt.label + '调动员工',
        resolve: opt.detail,
        seat: opt.label + ' · ' + opt.detail,
        note: opt.label,
        compose: '写谱 · ' + opt.label,
        return: '评论家回到' + opt.label,
        clap: '提升名气 · ' + opt.label,
        hire: '雇用 ' + opt.label,
        critic: '邀请' + opt.label + ' · ' + opt.detail,
        close: '关店 · ' + opt.detail,
      }[k] ?? opt.label
    history.at(-1).steps.push([id, step])
    if (history.length > 400) history.shift()
  }
  g.seq++
  g.event = { id, k, text: opt.label, action: [...packet] }
  if (k === 'undo') {
    g.board = g.before.board
    g.log = g.before.log
    g.phase = 'place'
    for (const key of ['before', 'move', 'decision', 'destination']) delete g[key]
    return true
  }
  if (k === 'place') {
    // The board is replaced on each move. Roll back only until a reward
    // or an opponent's decision has been exposed.
    g.before = { board: g.board, log: [...g.log] }
    g.destination = x
    if (opt.worker) {
      delete g.before
      g.event.action.push(opt.worker.id)
      beginMove(g, opt.worker)
    } else if (direct) beginMove(g, { owner: id, id: y, role: 'worker' })
    else if (p.turns < 3)
      beginMove(g, { owner: id, id: [0, 1, 2].find((i) => !deployed.includes(i)), role: 'worker' })
    else g.phase = 'source'
    return true
  }
  if (k === 'source') {
    beginMove(g, { owner: id, id: x, role: 'worker' })
    return true
  }
  if (k === 'leave') {
    if (x !== -1) g.move.leave = x
    completeMove(g)
    return true
  }
  if (k === 'resolve') {
    g.move[g.decision.decision] = x
    completeMove(g)
    return true
  }
  delete g.before
  const deal = quote(g, packet)
  if (deal) postReceipt(g, p, deal)
  if (g.phase === 'reward') {
    if (k === 'bonusNote') {
      acquire(g, p, x)
    }
    if (k === 'bar') {
      take(g.street[x].people, y)
      p.bar.push(y)
    }
    if (k === 'raise') {
      p.band[x].fame++
    }
    mark(g, id, '挤出 · ' + opt.label)
    if (k === 'raise' && p.band[x].fame === 6) {
      peak(g, p, x, false)
      if (g.phase === 'peak') return true
    }
    g.phase = 'action'
    g.actor = g.turn
    return true
  }
  switch (k) {
    case 'hire': {
      const m = g.market[x].splice(y, 1)[0]
      recruitOne(g, p, m, false, deal?.slot)
      if (g.alfama && id === 1) break
      g.hired = true
      if (choices(g).some((o) => o.action[0] === 'hire')) return true
      break
    }
    case 'sign':
      recruitOne(g, p, g.bill[x], true, deal?.slot)
      g.bill[x] = null
      break
    case 'post': {
      const m = p.band[x]
      if (g.bill[x]) g.market[x].push(g.bill[x])
      g.bill[x] = m.id ? release(m) : m
      p.band[x] = null
      g.ads[x][id]++
      p.points += m.fame
      mark(g, id, '宣传 ' + m.name + ' · +' + m.fame + ' 分')
      progress(g, p, 1)
      break
    }
    case 'seat':
      rest.forEach((c) => take(g.street[x].people, c))
      p.tables.push({ table: y, people: rest })
      mark(g, id, '迎来 ' + rest.length + ' 位客人')
      break
    case 'critic':
      g.street[x].critic = false
      p.critic = true
      p.criticAt = y
      mark(g, id, '邀请评论家')
      break
    case 'note':
      acquire(g, p, x)
      mark(g, id, '收集 ' + notes[x])
      break
    case 'wild':
      acquire(g, p)
      break
    case 'write':
      write(g, p, g.deck.shift())
      break
    case 'compose':
      write(g, p, g.songs[x])
      g.songs[x] = g.deck.shift() ?? null
      break
    case 'autoClose': {
      const pts = totalGuests(p) * cfg.dinner[p.track]
      p.points += pts
      mark(g, id, '关店 · 餐费 +' + pts + ' 分')
      if (!p.tables.length || !p.band.some(Boolean)) progress(g, p, 1)
      else
        p.band.forEach((m, i) => {
          if (!m) return
          m.fame = Math.min(6, m.fame + p.tables.length)
          if (m.fame === 6 && g.milestones[i] === null) peak(g, p, i, true)
        })
      depart(g, p)
      return true
    }
    case 'close':
      settle(g, p)
      return true
    case 'vital': {
      const i = p.band.findIndex((m) => m?.id === 'vital')
      // Wildcard colours are assigned at the moment of spending.
      const b = closingBonus(p.band[i], { colors: ['wild', 'wild'] })
      p.band[i] = b.slot
      g.wild = b.fameOnlyApplause.length
      return true
    }
    case 'clap':
      for (const c of [y, ...rest]) {
        if (c === 3) g.wild--
        else take(g.applause, c)
      }
      mark(g, id, p.band[x].name + ' 名气升至 ' + ++p.band[x].fame)
      if (p.band[x].fame === 6) peak(g, p, x, true)
      return true
    case 'done':
      nextPeak(g)
      return true
    case 'retain':
    case 'retire':
      if (k === 'retire') {
        g.retired.push(p.band[g.pending])
        p.band[g.pending] = null
        p.points += 6
      }
      g.phase = g.afterPeak
      delete g.afterPeak
      if (g.phase === 'renew') nextPeak(g)
      if (g.phase === 'action') g.actor = g.turn
      return true
    case 'joao': {
      const i = p.band.findIndex((m) => m?.id === 'joao')
      const b = closingBonus(p.band[i], { critic: p.critic, prestigeCubes: 8 - p.track })
      p.band[i] = b.slot
      progress(g, p, b.extraCubes)
      return true
    }
    case 'dismiss': {
      const m = p.band[x]
      p.points += m.fame
      g.market[x].push(m.id ? release(m) : m)
      p.band[x] = null
      mark(g, id, '解聘 ' + m.name + ' · +' + m.fame + ' 分')
      return true
    }
    case 'renew':
      if (p.critic) {
        progress(g, p, 2)
        g.phase = 'return'
      } else depart(g, p)
      return true
    case 'return':
      p.critic = false
      delete p.criticAt
      g.street[x].critic = true
      mark(g, id, '评论家离席 · 名誉 ' + p.track + '/8')
      depart(g, p)
      return true
  }
  finish(g)
  return true
}
export function adScore(counts, awards, i) {
  const mine = counts[i]
  if (!mine) return 0
  const rank = counts.filter((n) => n > mine).length,
    tie = counts.filter((n) => n === mine).length
  return Math.floor(sum(awards.slice(rank, rank + tie)) / tie)
}
export function results(g) {
  const rows = g.ps.map((p) => {
    const parts = [
      p.points,
      sum(p.band.map(fame)),
      cfg.starTotals[p.stars.length],
      sum(
        g.ads.map((a, i) =>
          g.alfama && a[0] && a[0] === a[1] ? g.awards[i][1 - p.id] : adScore(a, g.awards[i], p.id),
        ),
      ),
      cfg.sheetTotals[Math.min(4, p.sheets.length)],
      Math.floor(p.money / 5),
    ]
    return { id: p.id, parts, total: sum(parts) }
  })
  const compare = (a, b) => {
    const p = g.ps[a.id],
      q = g.ps[b.id]
    return (
      b.total - a.total ||
      q.stars.length - p.stars.length ||
      q.sheets.length - p.sheets.length ||
      q.money - p.money
    )
  }
  rows.sort(compare)
  return rows.map((r) => ({ ...r, win: !compare(r, rows[0]) }))
}
export function bot(g) {
  const os = choices(g)
  return os.map((o) => ({ ...o, rank: o.weight + Math.random() * 2 })).sort((a, b) => b.rank - a.rank)[0]
    ?.action
}
