import { newGame, actions, apply, chooseAI, scores } from './rules.js'
export const guides = ['奥利维', '阿黛尔', '雨果', '西蒙', '埃莉诺']
export function nickname(value, id = 0) {
  return (
    Array.from(String(value ?? '').replace(/[^\p{L}\p{N}_-]/gu, ''))
      .slice(0, 8)
      .join('') || '旅人' + (id + 1)
  )
}
export function newRoom(name, limit, settings = {}) {
  if (!Number.isInteger(limit) || limit < 2 || limit > 4) throw RangeError('需要 2 至 4 席')
  return {
    limit,
    settings,
    seats: [{ name: nickname(name), online: true }],
    revision: 0,
    game: null,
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
  room.seats = Array.from({ length: room.limit }, (_, id) =>
    room.seats[id]?.online ? room.seats[id] : { name: guides[id], ai: true },
  )
  room.game = newGame({ ...room.settings, count: room.limit, solo: false })
  room.revision++
  return true
}
export function replaceOffline(room, id) {
  const seat = room.seats[id]
  if (!room.game || room.game.over || !seat || !id || seat.online || seat.ai) return false
  room.seats[id] = { name: guides[id], ai: true }
  return true
}
// Use a public projection. An opponent cannot inspect decks, unchosen cards or a payment in progress.
export function snapshot(room, id) {
  const { limit, revision, seats, game: g, settings } = room
  const state = {
    limit,
    revision,
    settings,
    seat: id,
    seats: seats.map(({ name, online, ai }) => ({ name, online: !!online, ai: !!ai })),
    game: null,
    choices: [],
  }
  if (!g) return state
  const {
    turn,
    round,
    step,
    phase,
    over,
    advanced,
    side,
    board,
    display,
    quests,
    log,
    prompt,
    seq,
    winners,
  } = g
  const event = g.event && {
    kind: g.event.kind,
    seat: g.event.seat,
    from: g.event.from,
    pos: g.event.pos,
    bird: g.event.bird,
    text: g.event.text,
    card: g.event.private && id !== g.event.seat ? null : g.event.card,
  }
  const players = g.players.map(
    (
      {
        id: i,
        role,
        name,
        pos,
        bird,
        leader,
        party,
        hand,
        retired,
        used,
        reserve,
        done,
        clovers,
        journey,
        visited,
        trips,
        quills,
      },
      idx,
    ) => ({
      id: i,
      role,
      name,
      pos,
      bird,
      leader,
      party,
      hand: idx === id || over ? hand : Array(hand.length).fill(null),
      retired,
      used,
      reserve,
      done,
      clovers,
      journey,
      visited,
      trips,
      quills,
    }),
  )
  state.game = {
    turn,
    round,
    step,
    phase,
    over,
    advanced,
    side,
    board,
    display,
    quests,
    log: log.slice(-80),
    event,
    prompt: id === turn ? prompt : '正在思考下一步',
    seq,
    winners,
    players,
    totals: scores(g),
  }
  if (!over && turn === id) state.choices = actions(g)
  return state
}
export function applyAction(room, id, packet) {
  const g = room.game
  if (
    !g ||
    g.over ||
    id !== g.turn ||
    !room.seats[id]?.online ||
    packet?.revision !== room.revision ||
    !Number.isInteger(packet.action)
  )
    return false
  if (packet.action < 0 || packet.action >= actions(g).length || !apply(g, packet.action)) return false
  room.revision++
  return true
}
export function playAI(room) {
  const g = room.game
  if (!g || g.over || !room.seats[g.turn].ai || !apply(g, chooseAI(g))) return false
  room.revision++
  return true
}
