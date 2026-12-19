import { create, moves, act, active, finish, bot } from './rules.js'

export const botNames = ['奥托', '阿黛尔', '路易', '伊莎贝尔']
export function nickname(name, id) {
  return (
    String(name ?? '')
      .replace(/[^\p{L}\p{N}_-]/gu, '')
      .slice(0, 6) || (id == null ? '' : '领主' + (id + 1))
  )
}

export function newRoom(name, limit) {
  if (![2, 3, 4].includes(limit)) throw Error('无效人数')
  return { limit, seats: [{ name: nickname(name, 0), online: true }], version: 0, game: null }
}

// Rejoin tokens stay between each guest and the host. Only the connection owns a seat.
export function join(room, token, name) {
  if (typeof token !== 'string' || !/^[a-f0-9]{32}$/.test(token)) return -1
  let id = room.seats.findIndex((s) => s.token === token)
  if (id < 0) {
    if (room.game) return -1
    id = room.seats.findIndex((s) => !s.online)
    if (id < 0) id = room.seats.length
    if (id >= room.limit) return -1
    room.seats[id] = { token, name: nickname(name, id) }
  }
  room.seats[id].online = true
  return id
}

export function begin(room) {
  if (room.game) return
  // A vacancy must never renumber the connected seats after it.
  room.seats = Array.from({ length: room.limit }, (_, id) =>
    room.seats[id]?.online ? room.seats[id] : { name: botNames[id], ai: true },
  )
  room.game = create(room.limit)
  room.starts = room.seats.map((s) => (s.ai ? 18 : null))
  room.version++
}

function reveal(room) {
  if (room.starts.includes(null)) return
  act(room.game, { op: 'start', i: room.starts[0] })
  for (const p of room.game.players) {
    p.board.fill(null)
    p.board[room.starts[p.id]] = { k: 0 }
  }
}

export function replaceOffline(room, id) {
  const seat = room.seats[id]
  if (!id || !room.game || !seat || seat.online || seat.ai) return
  room.seats[id] = { ai: true, name: botNames[id] }
  if (room.game.setup) {
    room.starts[id] ??= 18
    reveal(room)
  }
}

export function snapshot(room, id) {
  const { game, seats, version, limit, starts } = room
  const { deck, stock, ...visible } = game ?? {}
  return {
    id,
    limit,
    version,
    game: game ? visible : null,
    seats: seats.map((s, i) => ({
      name: s.name,
      online: !!s.online,
      ai: !!s.ai,
      ready: starts?.[i] != null,
    })),
  }
}

// Guests send a legal-move index, never a mutated board or a dice result.
export function applyAction(room, id, packet) {
  const { game: g, seats } = room
  if (!g || g.over || !seats[id]?.online || packet?.version !== room.version) return false
  const { index, discard = 0 } = packet
  if (!Number.isInteger(index) || !Number.isInteger(discard) || discard < 0 || discard > 2) return false
  if (g.setup) {
    const m = moves(g)[index]
    if (!m || room.starts[id] !== null) return false
    room.starts[id] = m.i
    reveal(room)
    // All players choose concurrently against the same revision.
    if (g.setup) return true
  } else {
    if (active(g).id !== id) return false
    if (index === -1) {
      if (g.bonus || active(g).dice.some(Boolean)) return false
      finish(g)
    } else {
      const move = moves(g)[index]
      if (!move) return false
      act(g, move, discard)
    }
  }
  room.version++
  return true
}
export function playAI(room) {
  const g = room.game
  if (!g || g.over || g.setup || !room.seats[active(g).id].ai) return false
  bot(g)
  room.version++
  return true
}
