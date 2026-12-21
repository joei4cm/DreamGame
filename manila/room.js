import { createGame, apply, hidden, ai } from './rules.js'

export const guides = ['阿岚', '米洛', '小夏', '乔伊', '诺拉', '里奥']
export function nickname(name, id = 0) {
  return (
    String(name ?? '')
      .replace(/[^\p{L}\p{N}_-]/gu, '')
      .slice(0, 8) || '海商' + (id + 1)
  )
}
export function newRoom(name, limit, options = {}) {
  if (!Number.isInteger(limit) || limit < 3 || limit > 5) throw Error('无效人数')
  return { limit, options, seats: [{ name: nickname(name), online: true }], version: 0, game: null }
}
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
  room.seats = Array.from({ length: room.limit }, (_, i) =>
    room.seats[i]?.online ? room.seats[i] : { name: guides[i], ai: true },
  )
  room.game = createGame({ ...room.options, count: room.limit })
  room.version++
}
export function replaceOffline(room, id) {
  const s = room.seats[id]
  if (!room.game || room.game.phase === 'end' || !id || !s || s.online || s.ai) return
  room.seats[id] = { name: guides[id], ai: true }
}
export function snapshot(room, id) {
  const { limit, version } = room

  return {
    seat: id,
    limit,
    revision: version,
    advanced: !!room.options.advanced,
    options: {
      first: room.options.first,
      variant: !!room.options.variant,
      advanced: !!room.options.advanced,
    },
    seats: room.seats.map((s) => ({ name: s.name, online: !!s.online, ai: !!s.ai })),
    game: room.game ? hidden(room.game, id) : null,
  }
}
export function applyAction(room, id, packet) {
  const g = room.game
  if (!g || g.phase === 'end' || !room.seats[id]?.online || packet?.revision !== room.version) return false
  if (!apply(g, packet.action, id)) return false
  room.version++
  return true
}
export function playAI(room) {
  const g = room.game
  if (!g || g.phase === 'end' || !room.seats[g.turn]?.ai) return false
  if (!apply(g, ai(g), g.turn)) return false
  room.version++
  return true
}
