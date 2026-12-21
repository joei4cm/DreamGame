// 2012 Chinese player aid, three sheets. Keep printed board configuration
// separate: some fee circles are not legible in the supplied scan.
export const GOODS = [
  { name: '豆蔻', color: '#ac6740', fees: [2, 3, 4], pay: 24 },
  { name: '丝绸', color: '#407ac8', fees: [3, 4, 5], pay: 30 },
  { name: '人参', color: '#e3bd67', fees: [1, 2, 3], pay: 18 },
  { name: '玉石', color: '#30a878', fees: [3, 4, 5, 5], pay: 36 },
]
export const DOCK = [
  { fee: 4, pay: 6 },
  { fee: 3, pay: 8 },
  { fee: 2, pay: 15 },
]
export const REPAIR = [
  { fee: 4, pay: 6 },
  { fee: 3, pay: 8 },
  { fee: 2, pay: 15 },
]
export const PILOT = [
  { fee: 2, pay: 0 },
  { fee: 5, pay: 0 },
]
export const PIRATE = [
  { fee: 5, pay: 0 },
  { fee: 5, pay: 0 },
]
export const PRICES = [0, 5, 10, 20, 30]
const sum = (a) => a.reduce((x, y) => x + y, 0)
const kinds = [0, 1, 2, 3]
const stockName = (i) => GOODS[i].name
const boatName = (g, i) => stockName(g.boats[i].good)
const workers = (g) => (g.count === 3 ? 4 : 3)
const maxBid = (p) => p.cash + sum(p.shares) * 12
const afloat = (b) => b.dock == null && b.repair == null
const seatName = (i) => i + 1 + ' 号'
const fee = (g, i) => Math.max(5, g.prices[i])
const label = (i) => 'ABC'[i]
function random(g) {
  g.rng = (Math.imul(1664525, g.rng) + 1013904223) >>> 0
  return g.rng / 4294967296
}
function log(g, text) {
  g.log.push(text)
}
// Optional Guild rules. A, B and C follow the order of the loaded ships, not
// the goods left on shore. Dice always show natural values, even on a calm roll.
const notices = [
  '顺风 · 首段全船 +1',
  '逆风 · 首段全船 −1',
  '横风 · 首段 A +1 / C −1',
  '回流 · 首段 C +1 / A −1',
  '赶集 · 港口工位 +4',
  '船坞节 · 修船工位 +4',
]
const winds = [
  [1, 1, 1],
  [-1, -1, -1],
  [1, 0, -1],
  [-1, 0, 1],
]
export const forecast = (g) => (g?.advanced ? notices[g.weather] : '')
export const wind = (g, i) => (g.advanced ? (winds[g.weather]?.[i] ?? 0) : 0)
const currentWind = (g, i) => (g.leg === 1 ? wind(g, i) : 0)
export const premium = (g, bay) => (g.advanced && g.weather === (bay === 'dock' ? 4 : 5) ? 4 : 0)
const deposit = 2
export function contractLabel(g, seat) {
  const c = g?.contracts?.[seat]
  return c ? stockName(c.good) + ' · 合约 +' + c.reward : ''
}
function commission(g, i) {
  const signed = g.contracts.filter((c) => c?.boat === i).length
  return Math.max(4, 12 - g.boats[i].pos - signed)
}
function settleGuild(g) {
  // This precedes the voyage reset and final crew removal. Check actual crew
  // after pirate boarding, including replacements under the optional variant.
  g.lastContracts = g.contracts.map((c, seat) => {
    if (!c) return null
    const b = g.boats[c.boat]
    const fulfilled = b.dock != null && !b.looted && b.crew.includes(seat)
    if (fulfilled) g.players[seat].cash += c.reward
    log(g, seatName(seat) + ' · ' + stockName(c.good) + (fulfilled ? ' 履约 +' + c.reward : ' 合约落空'))
    return { ...c, fulfilled }
  })
}
function voyage(g) {
  Object.assign(g, {
    round: g.round + 1,
    leg: 1,
    bid: 0,
    bidder: null,
    passed: [],
    phase: 'auction',
    turn: g.master,
    boats: [],
    dock: [null, null, null],
    repair: [null, null, null],
    pilots: [null, null],
    pirates: [null, null],
    insurer: null,
    dice: [0, 0, 0],
    placement: 0,
    boardQueue: [],
    lootQueue: [],
    pilotIndex: 0,
    redemption: [],
  })
  if (g.advanced) {
    // No identical notices on consecutive voyages. The host draws before
    // anyone bids and exposes only this result in the public snapshot.
    const pick = Math.floor(random(g) * (notices.length - (g.weather == null ? 0 : 1)))
    g.weather = g.weather != null && pick >= g.weather ? pick + 1 : pick
    g.contracts = Array(g.count).fill(null)
    log(g, forecast(g))
  }
  for (const p of g.players) p.workers = workers(g)
  log(g, '第 ' + g.round + ' 航次，' + seatName(g.turn) + ' 率先竞价。')
}
export function createGame({
  count = 3,
  first = 0,
  variant = false,
  advanced = false,
  seed = Math.floor(Math.random() * 2 ** 32),
} = {}) {
  if (!Number.isInteger(count) || count < 3 || count > 5) throw Error('需 3 至 5 名玩家')
  const g = {
    count,
    rng: seed >>> 0,
    variant: !!variant,
    advanced: !!advanced,
    round: 0,
    master: Number.isInteger(first) && first >= 0 && first < count ? first : 0,
    prices: [0, 0, 0, 0],
    stock: [5, 5, 5, 5],
    players: [],
    seq: 0,
    ledger: [],
    log: [],
    event: null,
    winners: [],
  }
  const deck = [...kinds, ...kinds, ...kinds]
  for (let i = 0; i < count; i++) {
    const p = {
      cash: 30,
      shares: [0, 0, 0, 0],
      loans: [0, 0, 0, 0],
      shareCount: 2,
      loanCount: 0,
      score: null,
    }
    for (let j = 0; j < 2; j++) {
      const [a] = deck.splice(Math.floor(random(g) * deck.length), 1)
      p.shares[a]++
      g.stock[a]--
    }
    g.players.push(p)
  }
  voyage(g)
  g.hint = hint(g)
  return g
}
function hint(g) {
  switch (g.phase) {
    case 'auction':
      return g.bid ? '出价超过 ' + g.bid + '，或退出本次竞价' : '竞选船长，最低出价 1'
    case 'buy':
      return '船长可按市价购入一股，最低 5 元'
    case 'load':
      return '指定一种货物留在岸上，余下三种装船'
    case 'start':
      return '分配 9 步，每船起点为 0 至 5'
    case 'contract':
      return '签金 2 元，派自己的船员随船平安进港才有奖金'
    case 'place':
      return '第 ' + (Math.floor(g.placement / g.count) + 1) + ' 次派工，选择一个空位或跳过'
    case 'roll':
      return '船长掷骰，航行第 ' + g.leg + ' 段'
    case 'board':
      return '海盗可登上停在 13 的船，或留在海盗船'
    case 'pilot':
      return '领航员可移动 ' + (g.pilotIndex + 1) + ' 步，停在 13 即可进港'
    case 'plunder':
      return '海盗船长决定' + boatName(g, g.lootQueue[0]) + '船的去向'
    case 'pay':
      return '结算薪水、卸货费、修理费和股价'
    case 'redeem':
      return '终局计分前可用现金赎回抵押股票'
    case 'end':
      return '黑市价格达到 30，航季结束'
  }
}
const act = (id, label, data = {}) => ({ id, label, ...data })
function placements(g) {
  const out = [],
    p = g.players[g.turn]
  const job = (id, name, cost) => out.push(act(id, name, { fee: cost }))
  for (const [i, b] of g.boats.entries()) {
    const { fees, pay, name } = GOODS[b.good]
    if (afloat(b) && b.crew.length < fees.length)
      job('boat:' + i, name + '船 · 分 ' + pay, fees[b.crew.length])
  }
  const bays = (key, table, positions, bay, name) =>
    table.forEach(({ fee, pay }, i) => {
      if (positions[i] == null && !g.boats.some((b) => b[bay] === i))
        job(key + ':' + i, name + ' ' + label(i) + ' · 赚 ' + (pay + premium(g, bay)), fee)
    })
  bays('dock', DOCK, g.dock, 'dock', '港口')
  bays('repair', REPAIR, g.repair, 'repair', '修船')
  for (const [i, s] of g.pilots.entries())
    if (s == null) job('pilot:' + i, '领航 ±' + (i + 1), PILOT[i].fee)
  const pirate = g.pirates.indexOf(null)
  if (pirate !== -1) job('pirate', pirate ? '海盗船尾' : '海盗船长', PIRATE[pirate].fee)
  const poor = out.length > 0 && Math.min(...out.map((a) => a.fee)) > maxBid(p)
  for (const a of out) {
    if (poor) {
      a.fee = maxBid(p)
      a.stowaway = true
    }
    a.label += (poor ? ' · 盲人旅客' : '') + '　−' + a.fee
  }
  if (g.insurer == null) job('insurance', '保险公司 · 先收 10，承担修理费', -10)
  out.push(act('skip', '本次不派工'))
  return out.filter((a) => a.fee == null || a.fee <= maxBid(p))
}
function pilots(g) {
  const out = [act('skip', '放弃领航')]
  const add = (moves) => {
    const names = moves.map((m, i) => (m ? boatName(g, i) + (m > 0 ? ' +' : ' ') + m : '')).filter(Boolean)
    out.push(act('pilotMove:' + moves.join(':'), names.join(' · '), { moves }))
  }
  for (let a = -2; a <= 2; a++)
    for (let b = -2; b <= 2; b++)
      for (let c = -2; c <= 2; c++) {
        const moves = [a, b, c],
          n = sum(moves.map(Math.abs))
        if (!n || n > g.pilotIndex + 1) continue
        if (moves.every((m, i) => !m || (afloat(g.boats[i]) && g.boats[i].pos + m >= 0))) add(moves)
      }
  return out
}
function choices(g, p) {
  const out = []
  switch (g.phase) {
    case 'auction':
      for (let i = g.bid + 1; i <= maxBid(p); i++) out.push(act('bid:' + i, '出价 ' + i, { amount: i }))
      out.push(act('pass', '退出竞价'))
      break
    case 'buy':
      for (const i of kinds)
        if (g.stock[i] && maxBid(p) >= fee(g, i))
          out.push(act('buy:' + i, '买' + stockName(i) + '股　−' + fee(g, i)))
      out.push(act('skip', '不买股票'))
      break
    case 'load':
      return kinds.map((i) => act('load:' + i, stockName(i) + '留岸'))
    case 'start':
      for (let x = 0; x <= 5; x++)
        for (let y = 0; y <= 5; y++) {
          const z = 9 - x - y
          if (z < 0 || z > 5) continue
          out.push(
            act(
              'start:' + x + ':' + y + ':' + z,
              [x, y, z].map((n, i) => boatName(g, i) + ' ' + n).join(' · '),
              { positions: [x, y, z] },
            ),
          )
        }
      break
    case 'contract':
      if (p.cash >= deposit) {
        g.boats.forEach((b, i) => {
          const reward = commission(g, i)
          out.push(
            act('contract:' + i, label(i) + ' ' + stockName(b.good) + ' · −2 / +' + reward, {
              boat: i,
              reward,
              fee: deposit,
            }),
          )
        })
      }
      out.push(act('skip', '不签约'))
      break
    case 'place':
      return placements(g)
    case 'roll':
      return [act('roll', '掷骰航行')]
    case 'board':
      g.boats.forEach((b, i) => {
        if (!afloat(b) || b.pos !== 13) return
        if (b.crew.length < GOODS[b.good].fees.length)
          out.push(act('board:' + i, '登上' + boatName(g, i) + '船'))
        else if (g.variant)
          b.crew.forEach((s, j) => {
            if (j !== b.protected)
              out.push(act('board:' + i + ':' + j, '挤下' + boatName(g, i) + '船 ' + seatName(s) + '船员'))
          })
      })
      out.push(act('skip', '留在海盗船'))
      break
    case 'pilot':
      return pilots(g)
    case 'plunder':
      return [act('send:0', '送入港口'), act('send:1', '送去修船')]
    case 'pay':
      return [act('pay', '分红结算')]
    case 'redeem':
      return [act('skip', '结束赎回')]
  }
  return out
}
export function actions(g, seat = g.turn) {
  if (g.phase === 'end' || seat !== g.turn || !g.players[seat]?.shares) return []
  const p = g.players[seat],
    out = choices(g, p)
  for (const i of kinds) {
    if (p.shares[i] && g.phase !== 'redeem') out.push(act('mortgage:' + i, '抵押' + stockName(i) + '　+12'))
    if (p.loans[i] && p.cash >= 15) out.push(act('redeem:' + i, '赎回' + stockName(i) + '　−15'))
  }
  return out
}
export function hidden(g, seat) {
  const view = structuredClone(g)
  delete view.rng
  for (const [i, p] of view.players.entries()) {
    if (seat !== i && g.phase !== 'end') {
      p.shares = null
      p.loans = null
    }
  }
  view.actions = actions(g, seat ?? -1)
  return view
}

function mortgage(p, i) {
  p.shares[i]--
  p.loans[i]++
  p.cash += 12
  p.shareCount--
  p.loanCount++
}
// To settle a compulsory charge (winning bid, insurance), pledge the lowest
// valued free certificates first. Voluntary pledges remain selectable.
function debit(g, seat, n) {
  const p = g.players[seat]
  if (n > p.cash) {
    const order = [...kinds].sort((a, b) => g.prices[a] - g.prices[b])
    const before = p.loanCount
    for (const i of order) while (n > p.cash && p.shares[i] > 0) mortgage(p, i)
    if (before !== p.loanCount) log(g, seatName(seat) + ' 自动抵押 ' + (p.loanCount - before) + ' 股。')
  }
  const paid = Math.min(n, p.cash)
  p.cash -= paid
  if (paid < n) log(g, '银行代付 ' + (n - paid) + ' 元修理费。')
  return paid
}
function auction(g, type, n) {
  if (type === 'pass') g.passed.push(g.turn)
  else {
    g.bid = n
    g.bidder = g.turn
  }
  do {
    g.turn = (g.turn + 1) % g.count
  } while (g.passed.includes(g.turn))
  if (g.passed.length === g.count - 1) {
    g.master = g.turn
    debit(g, g.master, g.bid)
    g.phase = 'buy'
    log(g, seatName(g.master) + ' 成为船长，支付 ' + g.bid + ' 元。')
  }
}
function assign(g, type, i, a) {
  if (type !== 'skip') {
    debit(g, g.turn, a.fee)
    if (type === 'boat') g.boats[i].crew.push(g.turn)
    else if (type === 'pirate') g.pirates[g.pirates.indexOf(null)] = g.turn
    else if (type === 'insurance') g.insurer = g.turn
    else if (type === 'pilot') g.pilots[i] = g.turn
    else g[type][i] = g.turn
    g.players[g.turn].workers--
  }
  g.placement++
  g.turn = (g.turn + 1) % g.count
  if (g.placement === g.count * (workers(g) - 3 + g.leg)) {
    if (g.leg === 3) return nextPilot(g)
    g.turn = g.master
    g.phase = 'roll'
  }
}
function berth(g, b, repair = false) {
  const key = repair ? 'repair' : 'dock'
  const i = g.boats.filter((q) => q[key] != null).length
  b[key] = i
  if (!repair) b.pos = 13
  log(g, stockName(b.good) + '船进入' + (repair ? '修船区' : '港口') + label(i) + '。')
}
function nextPilot(g) {
  while (g.pilotIndex < 2) {
    const seat = g.pilots[g.pilotIndex]
    if (seat != null && g.boats.some(afloat)) {
      g.turn = seat
      g.phase = 'pilot'
      return
    }
    g.pilotIndex++
  }
  g.turn = g.master
  g.phase = 'roll'
}
function steer(g, a) {
  if (a.moves)
    a.moves.forEach((m, i) => {
      if (!m) return
      const b = g.boats[i]
      b.pos += m
      if (b.pos >= 13) berth(g, b)
    })
  g.pilotIndex++
  nextPilot(g)
}
function nextBoard(g) {
  const possible = g.boats.some(
    (b) => afloat(b) && b.pos === 13 && (g.variant || b.crew.length < GOODS[b.good].fees.length),
  )
  if (g.boardQueue.length && possible) {
    g.turn = g.pirates[g.boardQueue[0]]
    g.phase = 'board'
  } else {
    const left = g.pirates.filter((s) => s != null)
    g.pirates = [left[0] ?? null, left[1] ?? null]
    g.boardQueue = []
    g.leg = 3
    g.turn = g.master
    g.phase = 'place'
  }
}
function board(g, type, i, j) {
  const slot = g.boardQueue.shift()
  if (type === 'board') {
    const b = g.boats[i]
    if (j != null) {
      g.players[b.crew[j]].workers++
      b.crew[j] = g.turn
    } else b.crew.push(g.turn)
    if (slot === 0) b.protected = j ?? b.crew.length - 1
    g.pirates[slot] = null
    if (slot === 0 && g.pirates[1] != null) {
      g.pirates = [g.pirates[1], null]
      g.boardQueue = [0]
    }
  }
  nextBoard(g)
}
function nextLoot(g) {
  if (g.lootQueue.length) {
    g.turn = g.pirates[0]
    g.phase = 'plunder'
  } else {
    g.turn = g.master
    g.phase = 'pay'
  }
}
function roll(g) {
  const dice = g.boats.map((b) => (afloat(b) ? Math.floor(random(g) * 6) + 1 : 0))
  g.dice = dice
  const shift = dice.map((d, i) => (d ? currentWind(g, i) : 0))
  for (const [i, b] of g.boats.entries()) {
    if (!dice[i]) continue
    b.pos += dice[i] + shift[i]
    // An unopposed exact 13 arrives together with the other final-roll ships.
    if (b.pos > 13 || (g.leg === 3 && b.pos === 13 && g.pirates[0] == null)) berth(g, b)
  }
  if (g.leg === 1) {
    g.leg = 2
    g.turn = g.master
    g.phase = 'place'
  } else if (g.leg === 2) {
    g.boardQueue = [0, 1].filter((i) => g.pirates[i] != null)
    nextBoard(g)
  } else {
    const pirates = g.pirates.filter((s) => s != null)
    for (const [i, b] of g.boats.entries()) {
      if (!afloat(b)) continue
      if (b.pos < 13) berth(g, b, true)
      else {
        for (const seat of b.crew) g.players[seat].workers++
        b.crew = []
        b.looted = true
        g.lootQueue.push(i)
        const share = GOODS[b.good].pay / pirates.length
        for (const seat of pirates) g.players[seat].cash += share
        log(g, stockName(b.good) + '船在 13 遭劫，海盗各得 ' + share + ' 元。')
      }
    }
    nextLoot(g)
  }
  return dice
    .map(
      (d, i) => boatName(g, i) + ' ' + (d || '已靠岸') + (shift[i] > 0 ? '+1' : shift[i] < 0 ? '−1' : ''),
    )
    .join(' · ')
}
function final(g) {
  g.phase = 'end'
  const scores = g.players.map((p) => {
    p.score = p.cash + sum(p.shares.map((n, i) => n * g.prices[i])) - 15 * p.loanCount
    return p.score
  })
  const best = Math.max(...scores)
  g.winners = g.players.flatMap((p, i) => (p.score === best ? [i] : []))
  log(g, '航季结束，' + g.winners.map(seatName).join('、') + ' 获胜。')
}
function nextRedeem(g) {
  const seat = g.redemption[0]
  if (seat == null) return final(g)
  g.phase = 'redeem'
  g.turn = seat
}
function pay(g) {
  const before = g.players.map((p) => p.cash)
  let invoice = 0
  const rises = []
  for (const b of g.boats) {
    if (b.dock != null) {
      if (!b.looted && b.crew.length) {
        const wage = GOODS[b.good].pay / b.crew.length
        for (const s of b.crew) g.players[s].cash += wage
        log(
          g,
          stockName(b.good) + '船 · ' + b.crew.map(seatName).join('、') + ' 每名船员领 ' + wage + ' 元。',
        )
      }
      const harbor = g.dock[b.dock]
      if (harbor != null) {
        const unloading = DOCK[b.dock].pay + premium(g, 'dock')
        g.players[harbor].cash += unloading
        log(g, '港口 ' + label(b.dock) + ' · ' + seatName(harbor) + ' 领卸货费 ' + unloading + ' 元。')
      }
      g.prices[b.good] = PRICES[PRICES.indexOf(g.prices[b.good]) + 1]
      rises.push(stockName(b.good) + ' ' + g.prices[b.good])
    } else {
      const shipwright = g.repair[b.repair]
      const due = REPAIR[b.repair].pay
      invoice += due
      if (shipwright != null) {
        const income = due + premium(g, 'repair')
        g.players[shipwright].cash += income
        log(g, '修船区 ' + label(b.repair) + ' · ' + seatName(shipwright) + ' 领修理费 ' + income + ' 元。')
      }
    }
  }
  if (g.advanced) settleGuild(g)
  if (g.insurer != null && invoice) {
    debit(g, g.insurer, invoice)
    log(g, seatName(g.insurer) + ' 保险理赔 ' + invoice + ' 元。')
  }
  g.ledger = g.players.map((p, i) => p.cash - before[i])
  const delta = g.ledger.map((n, i) => seatName(i) + (n >= 0 ? ' +' : ' ') + n).join(' · ')
  log(g, delta)
  const result = rises.length ? '入港涨价　' + rises.join(' · ') : '无船进港，股价不变'
  if (g.prices.includes(30)) {
    // Ordinary voyages reset these in voyage(). On the last voyage the
    // ships remain in their berths, but everyone has finished working.
    for (const p of g.players) p.workers = workers(g)
    for (const b of g.boats) {
      b.crew = []
      delete b.protected
    }
    for (const slots of [g.dock, g.repair, g.pilots, g.pirates]) slots.fill(null)
    g.insurer = null
    g.redemption = g.players.flatMap((p, i) => (p.loanCount && p.cash >= 15 ? [i] : []))
    nextRedeem(g)
  } else voyage(g)
  return { delta, result }
}
export function apply(g, action, seat = g.turn) {
  const id = typeof action === 'string' ? action : action?.id
  if (typeof id !== 'string' || seat !== g.turn || g.phase === 'end') return false
  const a = actions(g, seat).find((x) => x.id === id)
  if (!a) return false
  const p = g.players[seat],
    phase = g.phase,
    round = g.round,
    leg = g.leg,
    logStart = g.log.length
  const [type, ...args] = id.split(':')
  const [i, j] = args.map(Number)
  let text = a.label,
    meta = {}
  if (type === 'mortgage') {
    mortgage(p, i)
    text = '抵押一股，获得 12 元'
  } else if (type === 'redeem') {
    p.cash -= 15
    p.loans[i]--
    p.shares[i]++
    p.shareCount++
    p.loanCount--
    text = '花 15 元赎回一股'
    if (phase === 'redeem' && (!p.loanCount || p.cash < 15)) {
      g.redemption.shift()
      nextRedeem(g)
    }
  } else
    switch (phase) {
      case 'auction':
        auction(g, type, i)
        break
      case 'buy':
        if (type === 'buy') {
          debit(g, seat, fee(g, i))
          g.stock[i]--
          p.shares[i]++
          p.shareCount++
        }
        g.phase = 'load'
        break
      case 'load':
        g.boats = kinds
          .filter((n) => n !== i)
          .map((good) => ({ good, pos: 0, crew: [], dock: null, repair: null, looted: false }))
        g.phase = 'start'
        break
      case 'start':
        g.boats.forEach((b, k) => (b.pos = a.positions[k]))
        g.phase = g.advanced ? 'contract' : 'place'
        break
      case 'contract':
        if (type === 'contract') {
          p.cash -= deposit
          g.contracts[seat] = { boat: i, good: g.boats[i].good, reward: a.reward }
        }
        g.turn = (g.turn + 1) % g.count
        if (g.turn === g.master) g.phase = 'place'
        break
      case 'place':
        assign(g, type, i, a)
        break
      case 'roll':
        text = roll(g)
        meta = { dice: g.dice }
        break
      case 'pilot':
        steer(g, a)
        break
      case 'board':
        board(g, type, i, j)
        break
      case 'plunder': {
        const b = g.boats[g.lootQueue.shift()]
        text = stockName(b.good) + '船' + a.label
        berth(g, b, !!i)
        nextLoot(g)
        break
      }
      case 'pay': {
        const { delta, result } = pay(g)
        text = result
        meta = g.advanced ? { delta, contracts: g.lastContracts } : { delta }
        break
      }
      case 'redeem':
        g.redemption.shift()
        nextRedeem(g)
        break
    }
  const eventType =
    type === 'mortgage' || type === 'redeem' || type === 'skip' || phase === 'auction' ? type : phase
  g.seq++
  g.event = { type: eventType, seat, text, round, leg, ...meta }
  // Record a command before its effects (especially the next auction or final score).
  g.log.splice(logStart, 0, seatName(seat) + ' · ' + text)
  if (g.log.length > 100) g.log.splice(0, g.log.length - 100)
  g.hint = hint(g)
  return true
}

// Distribution of future dice sums; no access to the host random stream.
const sums = [[0]]
for (let n = 1; n <= 3; n++) sums.push(sums[n - 1].flatMap((x) => [1, 2, 3, 4, 5, 6].map((y) => x + y)))
function expected(b, leg, move = 0) {
  if (!afloat(b)) return Number(b.dock != null)
  const sumsLeft = sums[4 - leg]
  return sumsLeft.filter((x) => x + b.pos + move >= 13).length / sumsLeft.length
}
function chanceCount(probs) {
  let p = [1]
  for (const chance of probs) {
    p = Array.from(
      { length: p.length + 1 },
      (_, i) => (p[i] || 0) * (1 - chance) + (p[i - 1] || 0) * chance,
    )
  }
  return p
}
function raidChance(g, b, move = 0) {
  if (g.pirates[0] == null || !afloat(b)) return 0
  const future = sums[4 - g.leg]
  const drift = currentWind(g, g.boats.indexOf(b))
  return future.filter((d) => b.pos + move + drift + d === 13).length / future.length
}
function jobsValue(g, a, probs, counts) {
  const [type, id] = a.id.split(':'),
    i = Number(id)
  const p = g.players[g.turn]
  let reward = 0
  if (type === 'insurance') {
    // Existing repair jobs pay even if we decline the policy. The marginal
    // cost of taking insurance includes ALL claims, including our own.
    for (let n = 0; n <= 3; n++) reward -= counts[n] * sum(REPAIR.slice(0, 3 - n).map((v) => v.pay))
  } else if (type === 'dock') reward = (DOCK[i].pay + premium(g, 'dock')) * sum(counts.slice(i + 1))
  else if (type === 'repair') reward = (REPAIR[i].pay + premium(g, 'repair')) * sum(counts.slice(0, 3 - i))
  else if (type === 'boat') {
    const b = g.boats[i],
      goods = GOODS[b.good],
      crew = b.crew.length
    const crowd = Math.min(goods.fees.length, crew + 1 + 0.5 * (3 - g.leg))
    const mine = b.crew.filter((s) => s === g.turn).length
    const without = Math.min(goods.fees.length, crew + 0.5 * (3 - g.leg))
    const safe = probs[i] - raidChance(g, b)
    reward = safe * goods.pay * ((mine + 1) / crowd - (mine ? mine / without : 0))
    const c = g.contracts?.[g.turn]
    if (!mine && c?.boat === i) reward += safe * c.reward
  } else if (type === 'pilot') {
    reward = sum(
      g.boats.map((b, j) => {
        const investment = p.shares[b.good] * 2 + b.crew.filter((s) => s === g.turn).length * 4
        return afloat(b) && probs[j] < 1 ? investment * 0.5 * (i + 1) : 0
      }),
    )
  } else if (type === 'pirate') {
    reward = sum(
      g.boats.map((b) => {
        if (!afloat(b)) return 0
        const future = sums[4 - g.leg]
        const hit =
          future.filter((d) => b.pos + d + currentWind(g, g.boats.indexOf(b)) === 13).length / future.length
        return (hit * GOODS[b.good].pay) / (g.pirates[0] == null ? 1.3 : 2)
      }),
    )
  }
  const cost = a.fee || 0
  return reward - cost - (cost > p.cash ? 6 : 0)
}
function pick(g) {
  const p = g.players[g.turn]
  const options = g.actions.filter((a) => !/^(redeem|mortgage):/.test(a.id))
  const action = (id) => g.actions.find((a) => a.id === id)
  function best(list, score) {
    let choice,
      value = -Infinity
    for (const a of list) {
      const v = score(a)
      if (v > value) {
        value = v
        choice = a
      }
    }
    return choice
  }
  if (g.phase === 'redeem')
    return best(g.actions, (a) => (a.id === 'skip' ? -1 : g.prices[+a.id.split(':')[1]]))
  if (g.phase === 'auction') {
    const cap = Math.min(p.cash - 7, 3 + Math.max(...p.shares) + ((g.round + g.turn) % 3))
    return g.bid >= cap ? action('pass') : (action('bid:' + (g.bid + 1)) ?? action('pass'))
  }
  if (g.phase === 'buy') {
    const buys = options.filter((a) => a.id !== 'skip' && p.cash >= fee(g, +a.id.split(':')[1]) + 5)
    return (
      best(buys, (a) => {
        const i = +a.id.split(':')[1]
        return g.prices[i] * 0.36 - p.shares[i] + g.stock[i] * 0.08
      }) ?? action('skip')
    )
  }
  if (g.phase === 'load') {
    return best(options, (a) => {
      const i = +a.id.split(':')[1]
      return -p.shares[i] * 20 + (5 - g.stock[i]) * 2 + (g.prices[i] || 0) * 0.1
    })
  }
  if (g.phase === 'start') {
    return best(options, (a) =>
      sum(
        g.boats.map((b, i) => {
          const gain = p.shares[b.good] * 9 + GOODS[b.good].pay / 22
          return gain * expected({ ...b, pos: a.positions[i] }, 1, wind(g, i))
        }),
      ),
    )
  }
  if (g.phase === 'contract') {
    return best(options, (a) => {
      if (a.id === 'skip') return 0
      const b = g.boats[a.boat]
      const prior = g.contracts.filter((c) => c?.boat === a.boat).length
      const fees = GOODS[b.good].fees
      if (prior >= fees.length || p.cash < deposit + fees[prior]) return -1
      return expected(b, 1, wind(g, a.boat)) * a.reward - deposit - prior * 0.45
    })
  }
  if (g.phase === 'place') {
    const probs = g.boats.map((b, i) => expected(b, g.leg, currentWind(g, i)))
    const counts = chanceCount(probs)
    return best(options, (a) => jobsValue(g, a, probs, counts))
  }
  if (g.phase === 'board') {
    return best(options, (a) => {
      if (a.id === 'skip') return 1
      const [, i, j] = a.id.split(':'),
        b = g.boats[+i]
      if (j != null && b.crew[+j] === g.turn) return 0
      const c = g.contracts?.[g.turn]
      const bonus = c?.boat === +i && !b.crew.includes(g.turn) ? c.reward : 0
      return bonus + GOODS[b.good].pay / Math.min(GOODS[b.good].fees.length, b.crew.length + 1)
    })
  }
  if (g.phase === 'pilot') {
    // A pilot can protect a crew by moving directly to 13, set up a raid,
    // or steer to protect a port, shipyard, or insurance investment.
    const pirates = g.pirates.filter((s) => s != null)
    const pirateShare = pirates.length ? pirates.filter((s) => s === g.turn).length / pirates.length : 0
    return best(options, (a) => {
      let value = 0
      const probabilities = g.boats.map((b, i) => {
        const move = a.moves?.[i] ?? 0
        const raid = raidChance(g, b, move)
        const safe = expected(b, 3, move) - raid
        // The captain chooses the fate of plundered ships. Treat an
        // unknown decision as equally likely to lead to either berth.
        const docking = safe + raid * 0.5
        const wage = GOODS[b.good].pay
        const crewShare = b.crew.length
          ? sum(b.crew.map((s) => (s === g.turn ? 1 : -0.25))) / b.crew.length
          : 0
        const price = g.prices[b.good]
        value += docking * p.shares[b.good] * (PRICES[PRICES.indexOf(price) + 1] - price)
        value += wage * (safe * crewShare + raid * pirateShare)
        const c = g.contracts?.[g.turn]
        if (c?.boat === i && b.crew.includes(g.turn)) value += safe * c.reward
        return docking
      })
      const counts = chanceCount(probabilities)
      for (let i = 0; i < 3; i++) {
        if (g.dock[i] === g.turn) value += (DOCK[i].pay + premium(g, 'dock')) * sum(counts.slice(i + 1))
        const due = REPAIR[i].pay * sum(counts.slice(0, 3 - i))
        if (g.repair[i] === g.turn) value += due + premium(g, 'repair') * sum(counts.slice(0, 3 - i))
        if (g.insurer === g.turn) value -= due
      }
      return value
    })
  }
  if (g.phase === 'plunder') {
    const b = g.boats[g.lootQueue[0]]
    const d = g.boats.filter((x) => x.dock != null).length,
      r = g.boats.filter((x) => x.repair != null).length
    const dock = p.shares[b.good] * 6 + (g.dock[d] === g.turn ? DOCK[d].pay + premium(g, 'dock') : 0)
    const repair =
      1 +
      (g.repair[r] === g.turn ? REPAIR[r].pay + premium(g, 'repair') : 0) -
      (g.insurer === g.turn ? REPAIR[r].pay : 0)
    return action(dock >= repair ? 'send:0' : 'send:1')
  }
  return options[0]
}
export function ai(g) {
  if (g.phase === 'end' || !g.players[g.turn]?.shares) return null
  // Restrict the bot to exactly the same view as an online player.
  return pick(hidden(g, g.turn))
}
