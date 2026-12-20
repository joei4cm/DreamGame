import { act, active, bot, create } from './rules.js'

export const guides = ['亚设', '米迦', '约珥', '以斯拉']
export function nickname(name, id = 0) {
  return (
    String(name ?? '')
      .replace(/[^\p{L}\p{N}_-]/gu, '')
      .slice(0, 8) || '族长' + (id + 1)
  )
}
export function newRoom(name, limit, options = {}) {
  if (!Number.isInteger(limit) || limit < 2 || limit > 4) throw Error('无效人数')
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
  room.game = create(room.limit, room.options)
  room.version++
}
export function replaceOffline(room, id) {
  const s = room.seats[id]
  if (!room.game || room.game.over || !id || !s || s.online || s.ai) return
  room.seats[id] = { name: guides[id], ai: true }
}
export function snapshot(room, id) {
  const { limit, version } = room
  const publicGame = room.game ? view(room.game, id) : null
  return {
    id,
    limit,
    version,
    options: room.options,
    seats: room.seats.map((s) => ({ name: s.name, online: !!s.online, ai: !!s.ai })),
    game: room.game ? publicGame : null,
  }
}
export function applyAction(room, id, packet) {
  const g = room.game
  if (!g || g.over || active(g).id !== id || !room.seats[id]?.online || packet?.version !== room.version)
    return false
  if (!act(g, packet.action)) return false
  room.version++
  return true
}
export function playAI(room) {
  const g = room.game
  if (!g || g.over || !room.seats[active(g).id].ai) return false
  const a = bot(g)
  if (!act(g, a)) return false
  room.version++
  return true
}
export function view(g, id) {
  const { deck, ...data } = g
  const spy = g.queue[0]?.kind === 'spy' && active(g).id === id
  return {
    ...data,
    ps: g.ps.map((p) =>
      p.id === id
        ? p
        : {
            ...p,
            h: null,
            total: p.h.reduce((a, b) => a + b, 0),
            hand: spy ? p.hand : Array(p.hand.length).fill(null),
          },
    ),
  }
}
