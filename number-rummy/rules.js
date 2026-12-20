// Each physical tile has a unique id. The second set repeats the same 52 faces.
export const wild = (id) => id >= 104
export const color = (id) => Math.floor((id % 52) / 13)
export const number = (id) => (id % 13) + 1
export const points = (hand) => hand.reduce((sum, id) => sum + (wild(id) ? 30 : number(id)), 0)
export const palette = (a, b) =>
  wild(a) || wild(b) ? a - b : color(a) - color(b) || number(a) - number(b) || a - b
export const ranks = (a, b) => (wild(a) || wild(b) ? a - b : number(a) - number(b) || palette(a, b))
export function meld(group) {
  if (
    !Array.isArray(group) ||
    group.length < 3 ||
    group.length > 13 ||
    group.some((id) => !Number.isInteger(id) || id < 0 || id >= 106) ||
    new Set(group).size !== group.length
  )
    return null
  const natural = group.filter((id) => !wild(id)).sort(ranks)
  const jokers = group.filter(wild)
  if (!natural.length) return null
  const first = natural[0],
    value = number(first)
  const options = []
  if (
    group.length <= 4 &&
    natural.every((id) => number(id) === value) &&
    new Set(natural.map(color)).size === natural.length
  ) {
    options.push({ type: '同点', value: value * group.length, group: natural.concat(jokers) })
  }
  const end = Math.min(13, value + group.length - 1)
  if (
    natural.every((id) => color(id) === color(first) && number(id) <= end) &&
    new Set(natural.map(number)).size === natural.length
  ) {
    let start = end - group.length + 1
    const sequence = Array.from(
      { length: group.length },
      (_, i) => natural.find((id) => number(id) === start + i) ?? jokers.shift(),
    )
    options.push({ type: '顺子', value: ((start + end) * group.length) / 2, group: sequence })
  }
  return options.sort((a, b) => b.value - a.value)[0] || null
}

function fresh(n, rng) {
  const pool = Array.from({ length: 106 }, (_, i) => i)
  for (let i = 105; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  const hands = Array.from({ length: n }, () => pool.splice(0, 14).sort(palette))
  return {
    hands,
    pool,
    opened: hands.map(() => false),
    table: [],
    passes: 0,
    phase: 'play',
    moves: 0,
    last: null,
  }
}
export function createGame({ count = 2, rounds = 1, rng = Math.random } = {}) {
  if (!Number.isInteger(count) || count < 2 || count > 4 || ![1, 3, 5].includes(rounds))
    throw Error('人数或局数无效')
  return { ...fresh(count, rng), turn: 0, round: 1, rounds, history: [], totals: Array(count).fill(0) }
}
export function hidden(g, seat) {
  return {
    ...g,
    pool: g.pool.length,
    hands: g.hands.map((h, i) => (g.phase !== 'play' || i === seat ? h.slice() : h.length)),
  }
}
// The host verifies the entire proposed layout, never a client's idea of its score.
export function inspect(g, table) {
  const fail = (error) => ({ error })
  if (!Array.isArray(table) || table.length > 35) return fail('牌组数量无效')
  const old = g.table.flat(),
    hand = g.hands[g.turn]
  if (g.phase !== 'play' || !Array.isArray(hand)) return fail('请等待自己的回合')
  const allowed = new Set([...old, ...hand])
  const staged = [],
    used = new Set(),
    put = []
  const opening = !g.opened[g.turn]
  let value = 0
  for (const [i, tiles] of table.entries()) {
    if (!Array.isArray(tiles) || tiles.length < 3 || tiles.length > 13)
      return fail('每组需要 3 至 13 张牌')
    for (const id of tiles) {
      if (!allowed.has(id) || used.has(id)) return fail('牌张有误或重复')
      used.add(id)
      if (hand.includes(id)) put.push(id)
    }
    if (
      opening &&
      i < g.table.length &&
      (tiles.length !== g.table[i].length || !tiles.every((id) => g.table[i].includes(id)))
    )
      return fail('破冰前只能用手牌新建牌组')
    const result = meld(tiles)
    if (!result) return fail('请组成同色顺子或异色同点')
    staged.push(result.group)
    if (i >= g.table.length) value += result.value
  }
  if (old.some((id) => !used.has(id))) return fail('桌上的牌都要留在桌面')
  if (!put.length) return fail('至少打出一张手牌')
  if (opening && value < 30) return { error: '破冰还差 ' + (30 - value) + ' 点', value }
  return { table: staged, put, value, hand: hand.filter((id) => !used.has(id)) }
}
function settle(g) {
  const debts = g.hands.map(points),
    minimum = Math.min(...debts)
  const winners = debts.flatMap((v, i) => (v === minimum ? [i] : []))
  const diff = debts.map((v) => minimum - v)
  // A tied deadlock shares the pot. Rotate odd points in seating order from the dealer.
  const pot = -diff.reduce((s, v) => s + v, 0)
  const first = (g.round - 1) % debts.length
  const order = winners.filter((i) => i >= first).concat(winners.filter((i) => i < first))
  for (let i = 0; i < pot; i++) diff[order[i % order.length]]++
  g.totals = g.totals.map((t, i) => t + diff[i])
  g.history.push({ debts, diff, winners, empty: minimum === 0, turns: g.moves })
  g.phase = g.round < g.rounds ? 'between' : 'end'
}
export function apply(g, a, id, rng = Math.random) {
  if (!a || typeof a !== 'object' || g.phase === 'end') return false
  if (g.phase === 'between') {
    if (id !== 0 || a.kind !== 'next') return false
    Object.assign(g, fresh(g.hands.length, rng))
    g.turn = g.round++ % g.hands.length
    return true
  }
  if (id !== g.turn) return false
  if (a.kind === 'play') {
    const result = inspect(g, a.table)
    if (result.error) return false
    g.table = result.table
    g.hands[id] = result.hand
    g.last = { id, kind: g.opened[id] ? 'play' : 'open', put: result.put, value: result.value }
    g.opened[id] = true
    g.passes = 0
  } else if (a.kind === 'draw') {
    const card = g.pool.pop()
    if (card !== undefined) g.hands[id].push(card)
    else g.passes++
    g.last = { id, kind: card === undefined ? 'pass' : 'draw' }
  } else return false
  g.moves++
  if (!g.hands[id].length || g.passes === g.hands.length) settle(g)
  else g.turn = (g.turn + 1) % g.hands.length
  return true
}

// Generate runs, sets and joker substitutions directly instead of enumerating subsets.
function choices(hand) {
  const faces = new Map(hand.filter((id) => !wild(id)).map((id) => [id % 52, id]))
  const jokers = hand.filter(wild),
    candidates = []
  for (let value = 0; value < 13; value++) {
    const line = [0, 1, 2, 3].map((c) => faces.get(c * 13 + value)).filter((id) => id !== undefined)
    const possible = line.concat(jokers)
    if (possible.length < 3) continue
    for (let mask = 1; mask < 1 << possible.length; mask++) {
      const subset = possible.filter((_, i) => mask & (1 << i))
      if (subset.length === 3 || subset.length === 4) candidates.push(meld(subset))
    }
  }
  for (let c = 0; c < 4; c++)
    for (let from = 0; from < 11; from++) {
      const run = []
      let j = 0
      for (let v = from; v < 13; v++) {
        const id = faces.get(c * 13 + v) ?? jokers[j++]
        if (id === undefined) break
        run.push(id)
        if (run.length >= 3) candidates.push(meld(run))
      }
    }
  return candidates.sort((a, b) => b.value - a.value || b.group.length - a.group.length)
}

function compose(hand) {
  let best = [],
    max = 0,
    steps = 0
  const seen = new Map()
  function search(left, sets, total) {
    if (total > max) {
      max = total
      best = sets
    }
    if (++steps > 160 || left.length < 3) return
    const key = left.join(',')
    if (seen.get(key) >= total) return
    seen.set(key, total)
    for (const next of choices(left).slice(0, 14)) {
      search(
        left.filter((x) => !next.group.includes(x)),
        sets.concat([next.group]),
        total + next.value,
      )
      if (steps > 160) break
    }
  }
  search(hand, [], 0)
  return { best, max }
}

// Use a table joker immediately after replacing it. Neither the table nor the
// hand is changed until all resulting rows are known to be valid.
function rearrange(table, hand) {
  const spares = []
  for (const [i, row] of table.entries()) {
    for (const tile of row) {
      const rest = row.filter((x) => x !== tile)
      if (wild(tile)) {
        for (const id of hand) {
          const replacement = meld(rest.concat(id))
          if (!replacement) continue
          for (const [j, other] of table.entries()) {
            if (i === j) continue
            const extension = meld(other.concat(tile))
            if (!extension) continue
            table[i] = replacement.group
            table[j] = extension.group
            return id
          }
        }
      }
      const smaller = meld(rest)
      if (smaller) spares.push({ i, tile, group: smaller.group })
    }
  }
  // Borrow one end from each of two rows to build a new three-tile meld.
  for (const id of hand) {
    const fits = spares.filter(
      ({ tile }) =>
        wild(id) ||
        wild(tile) ||
        number(id) === number(tile) ||
        (color(id) === color(tile) && Math.abs(number(id) - number(tile)) <= 2),
    )
    for (const [k, a] of fits.entries()) {
      for (let j = 0; j < k; j++) {
        const b = fits[j]
        if (a.i === b.i) continue
        const extra = meld([a.tile, b.tile, id])
        if (!extra) continue
        table[a.i] = a.group
        table[b.i] = b.group
        table.push(extra.group)
        return id
      }
    }
  }
  return null
}
export function ai(g) {
  const me = g.turn
  if (g.phase !== 'play' || !Array.isArray(g.hands[me])) return null
  let hand = g.hands[me].slice().sort((a, b) => number(b) - number(a))
  const { best, max } = compose(hand)
  if (!g.opened[me] && max < 30) return { kind: 'draw' }
  const table = g.table.concat(best)
  if (g.opened[me]) {
    hand = hand.filter((id) => !best.flat().includes(id))
    // Try simple extensions first, then split a run or move one spare tile to a new meld.
    while (hand.length) {
      let changed = false
      outer: for (const id of hand)
        for (const [i, row] of table.entries()) {
          const extended = meld(row.concat(id))
          if (extended) {
            table[i] = extended.group
            hand = hand.filter((x) => x !== id)
            changed = true
            break outer
          }
          for (let n = 2; n <= row.length - 3; n++) {
            const a = meld(row.slice(0, n).concat(id)),
              b = meld(row.slice(n))
            if (a && b) {
              table[i] = a.group
              table.push(b.group)
              hand = hand.filter((x) => x !== id)
              changed = true
              break outer
            }
          }
        }
      if (!changed && hand.length >= 2) {
        shuffle: for (const [i, row] of table.entries())
          for (const spare of row) {
            const rest = meld(row.filter((x) => x !== spare))
            if (!rest) continue
            const extra = choices(hand.concat(spare)).find((a) => a.group.includes(spare))
            if (!extra) continue
            table[i] = rest.group
            table.push(extra.group)
            hand = hand.filter((x) => !extra.group.includes(x))
            changed = true
            break shuffle
          }
      }
      if (!changed) {
        const id = rearrange(table, hand)
        if (id == null) break
        hand = hand.filter((x) => x !== id)
      }
    }
  }
  return inspect(g, table).error ? { kind: 'draw' } : { kind: 'play', table }
}
