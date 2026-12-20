// Public itinerary only. No nickname, invitation, hand or room credentials.
export function arrivalFrame(g, p, to, now = Date.now()) {
  const trail = (g.trail ??= [])
  // Even rapid automatic moves get distinct, stable keys on all clients.
  const taken = Math.max(now, (trail.at(-1)?.[4] ?? 0) + 1)
  const guests = g.players.reduce(
    (mask, o) => (o.id !== p.id && o.at === to ? mask | (1 << o.id) : mask),
    0,
  )
  trail.push([p.id, p.at, to, g.round, taken, guests])
}
export function picture([id, from, to, round, taken, guests]) {
  return { id, from, to, round, taken, ...(guests ? { guests } : {}) }
}
export const features = (photo, seat) => photo.id === seat || !!(photo.guests & (1 << seat))
export function itinerary(trail, seat) {
  const shots = trail.map(picture).filter((p) => features(p, seat))
  if (!shots.length) return
  const route = shots.filter((p) => p.id === seat)
  const start = route[0]?.from ?? shots[0].to
  return {
    seat,
    shots,
    route,
    start,
    end: shots.at(-1).to,
    places: new Set([start, ...route.map((p) => p.to)]).size,
  }
}

// A compact, versioned URL fragment reconstructs the film locally, without uploading the video.
export function encodeFilm({ seat, shots }) {
  const data = new Uint8Array(shots.length * 12)
  const view = new DataView(data.buffer)
  shots.forEach(({ id, from, to, round, taken, guests = 0 }, i) => {
    const k = i * 12
    data.set([id, from, to, guests], k)
    view.setUint16(k + 4, round)
    view.setUint16(k + 6, Math.floor(taken / 2 ** 32))
    view.setUint32(k + 8, taken)
  })
  let s = ''
  for (const byte of data) s += String.fromCharCode(byte)
  return '1.' + seat + '.' + btoa(s).replaceAll('+', '-').replaceAll('/', '_')
}
export function decodeFilm(value) {
  if (
    typeof value !== 'string' ||
    value.length > 65540 ||
    !/^1\.[0-5]\.[\w-]+$/.test(value) ||
    value.length % 16 !== 4
  )
    return
  const seat = Number(value[2])
  const data = Uint8Array.from(atob(value.slice(4).replaceAll('-', '+').replaceAll('_', '/')), (s) =>
    s.charCodeAt(0),
  )
  const view = new DataView(data.buffer)
  const trail = []
  let position,
    time = 0,
    lastRound = 0
  for (let k = 0; k < data.length; k += 12) {
    const id = data[k],
      from = data[k + 1],
      to = data[k + 2],
      guests = data[k + 3]
    const round = view.getUint16(k + 4),
      taken = view.getUint16(k + 6) * 2 ** 32 + view.getUint32(k + 8)
    if (
      id > 5 ||
      from < 1 ||
      from > 84 ||
      to < 1 ||
      to > 84 ||
      guests > 63 ||
      guests & (1 << id) ||
      !features({ id, guests }, seat) ||
      !round ||
      round < lastRound ||
      taken <= time ||
      (position != null && position !== (id === seat ? from : to))
    )
      return
    trail.push([id, from, to, round, taken, guests])
    position = to
    time = taken
    lastRound = round
  }
  return itinerary(trail, seat)
}
const library = 'voyage.cinema.1'
let recent
export function films() {
  if (!recent) {
    try {
      recent = JSON.parse(localStorage.getItem(library)).map(decodeFilm).filter(Boolean)
    } catch {
      recent = []
    }
  }
  return recent
}
export function archive(game, seats, localId) {
  if (!game.over || game.practice || !game.trail?.length) return
  const additions = seats
    .flatMap((s, i) => ((localId == null ? !s.ai : localId === i) ? [itinerary(game.trail, i)] : []))
    .filter(Boolean)
  const list = films().filter(
    (f) => !additions.some((a) => a.seat === f.seat && a.shots[0].taken === f.shots[0].taken),
  )
  recent = [...additions, ...list].slice(0, 12)
  try {
    localStorage.setItem(library, JSON.stringify(recent.map(encodeFilm)))
  } catch {
    /* available this session */
  }
}
