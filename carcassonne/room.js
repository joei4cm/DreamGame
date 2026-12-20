import { newGame, play, ai, shape, placements, followers } from './rules.js'

export const guides = ['奥利维', '阿黛尔', '雨果', '西蒙', '埃莉诺']
export function nickname(value, id = 0) {
  return (
    Array.from(String(value ?? '').replace(/[^\p{L}\p{N}_-]/gu, ''))
      .slice(0, 8)
      .join('') || '领主' + (id + 1)
  )
}
export function newRoom(name, limit, river = false) {
  if (!Number.isInteger(limit) || limit < 2 || limit > 5) throw RangeError('需要 2 至 5 席')
  return {
    limit,
    river: !!river,
    seats: [{ name: nickname(name), online: true }],
    revision: 0,
    game: null,
    history: [],
    events: [],
  }
}
export function join(room, token, name) {
  if (typeof token !== 'string' || !/^[a-f0-9]{32}$/.test(token)) return -1
  let id = room.seats.findIndex((s) => s.token === token)
  if (id < 0) {
    if (room.game) return -1
    id = room.seats.findIndex((s) => !s.online)
    if (id === -1) id = room.seats.length
    if (id >= room.limit) return -1
    room.seats[id] = { token, name: nickname(name, id) }
  }
  room.seats[id].online = true
  return id
}
export function begin(room) {
  if (room.game && !room.game.over) return false
  room.seats = Array.from({ length: room.limit }, (_, i) =>
    room.seats[i]?.online ? room.seats[i] : { name: guides[i], ai: true },
  )
  room.game = newGame(room.limit, room.river)
  room.revision++
  room.history = []
  room.events = []
  return true
}
export function replaceOffline(room, i) {
  const s = room.seats[i]
  if (!room.game || room.game.over || !s || !i || s.online || s.ai) return false
  room.seats[i] = { name: guides[i], ai: true }
  return true
}
// Only the active seat needs legal destinations. River lookahead uses the
// hidden deck, so send the permissible moves, never the seed or draw pile.
export function snapshot(room, seat) {
  const { limit, river, seats, revision, game, history, events } = room
  const view = {
    limit,
    river,
    revision,
    seat,
    history,
    events,
    game: null,
    seats: seats.map((s) => ({ name: s.name, ai: !!s.ai, online: !!s.online })),
  }
  if (game) {
    const { seed, deck, ...visible } = game
    view.game = { ...visible, remaining: deck.length }
    if (!game.over && game.turn === seat && game.current.length > 1) {
      view.riverMoves = placements(game).map((m) => ({ ...m, legal: followers(game, m) }))
    }
  }
  return view
}
export function preview(room, seat, packet) {
  const g = room.game
  if (!g || g.over || g.turn !== seat || !room.seats[seat].online || packet?.revision !== room.revision)
    return
  const { move, rotation } = packet
  if (!Number.isInteger(rotation) || rotation < 0 || rotation > 3) return
  const result = { preview: true, revision: room.revision, rotation, move: null }
  if (move === null) return result
  if (!move) return
  const { x, z, r, index } = move
  if (
    r !== rotation ||
    !Number.isInteger(index) ||
    !placements(g).some((m) => m.x === x && m.z === z && m.r === r)
  )
    return
  if (index !== -1 && !followers(g, move).includes(index)) return
  result.move = { x, z, r, index }
  return result
}
function commit(room, { x, z, r, index }) {
  const g = room.game,
    player = g.turn
  const kind = index === -1 ? null : shape(g.current, r).features[index]?.type
  const events = play(g, { x, z, r }, index)
  room.events = events
  room.history.push({
    x,
    z,
    player,
    index,
    kind,
    awards: events.map(({ type, players, points }) => ({ type, players, points })),
    names: room.seats.map((s) => s.name),
  })
  room.revision++
  return true
}
export function applyAction(room, seat, packet) {
  const g = room.game,
    move = packet?.move
  if (
    !g ||
    g.over ||
    seat !== g.turn ||
    !room.seats[seat]?.online ||
    room.revision !== packet?.revision ||
    !Number.isInteger(move?.index)
  )
    return false
  if (!placements(g).some((m) => m.x === move.x && m.z === move.z && m.r === move.r)) return false
  if (move.index !== -1 && !followers(g, move).includes(move.index)) return false
  return commit(room, move)
}
export function playAI(room) {
  const g = room.game
  if (!g || g.over || !room.seats[g.turn].ai) return false
  return commit(room, ai(g))
}
