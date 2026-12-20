import { pins } from './addresses.js'
import { files } from './cases.js'
import { blocked, overlap, taxi, walker } from './life.js'

export const stopRange = 13
export const stopDuration = 1.8
export const file = (g) => files[g.duty?.id]
export const scene = (g) => pins[file(g)?.pin]
export const range = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
export const active = (g) => !!g.duty && !g.duty.closed && g.role === 0
export const chasing = (g) => active(g) && g.duty.phase === 'chase'
export function initPolice(g) {
  if (g.role !== 0) return
  g.records ??= {}
  if (!g.duty) openCase(g, 0, false)
}
export function openCase(g, id, pinned = true) {
  if (g.role !== 0 || g.heat || !files[id] || g.duty?.phase === 'act' || chasing(g)) return false
  if (g.duty) g.records[g.duty.id] = g.duty
  g.duty = g.records[id] ?? {
    id,
    phase: 'call',
    seen: [],
    asked: [],
    revised: false,
    errors: 0,
    tries: 0,
  }
  // Only keep one copy in the serialized save.
  delete g.records[id]
  g.duty.pinned = pinned
  return true
}
export function points(g) {
  const p = scene(g)
  if (!p) return []
  const dir = Math.sign(p.z - Math.round(p.z / 40) * 40)
  return [
    [-2.6, 0.5],
    [0, -1.35],
    [2.7, 0.35],
    [-4.45, -0.9],
    [4.5, -0.8],
  ].map(([dx, dz], i) => ({
    x: p.x + dx,
    z: p.z + dir * dz,
    frontX: p.x + dx,
    name: exhibitName(g, i),
    slot: i,
  }))
}
export const exhibitName = (g, i) =>
  i < 3 ? file(g).items[i][1] : i < 5 ? file(g).people[i - 3][0] : '车内笔录'
export function note(g, i) {
  const d = g.duty,
    f = file(g)
  if (!d.seen.includes(i)) return ''
  if (i === 5) return f.driver
  if (i < 3) return f.items[i][3]
  const [, line, , more, key, revision] = f.people[i - 3]
  return (
    line +
    (d.asked.includes(i) ? ' ' + more : '') +
    (key != null && d.revised ? '\n补充笔录　' + revision : '')
  )
}
export const onSite = (g) =>
  active(g) &&
  !g.heat &&
  !g.inside &&
  !g.drive &&
  range(scene(g), g) < 8.5 &&
  !['call', 'act', 'chase'].includes(g.duty.phase)
export function examine(g, i, op, shown) {
  const d = g.duty
  if (!onSite(g) || !points(g)[i] || range(g, points(g)[i]) > 3.25) return '请下车走近目标。'
  if (op === 'collect') {
    if (!d.seen.includes(i)) d.seen.push(i)
    return note(g, i)
  }
  if (i < 3 || !d.seen.includes(i)) return '先了解现场情况。'
  const person = file(g).people[i - 3]
  if (op === 'ask') {
    if (!d.asked.includes(i)) d.asked.push(i)
    return person[3]
  }
  if (!d.asked.includes(i) || !d.seen.includes(shown)) return '先追问并收集相关物证。'
  if (person[4] !== shown) return '「这个我解释不了。」这件物证和刚才的话对不上，请先核对记录。'
  d.revised = true
  return person[5]
}
export function missing(g) {
  const d = g.duty
  if (d.phase === 'call' || d.phase === 'act') return '先到现场观察案发经过'
  if (![0, 1, 2].every((i) => d.seen.includes(i))) return '现场还有未检验的物件'
  if (d.asked.length < 2) return '两名证人都要追问'
  if (!d.revised) return '向有疑点的证人出示相关物证，取得补充笔录'
  if (file(g).car && !d.seen.includes(5)) return '还需截停车辆，核实司机说法'
  return ''
}
export function resolve(g, who, a, b) {
  if (!active(g) || g.heat || missing(g)) return false
  const d = g.duty,
    f = file(g)
  if (who !== f.answer || a === b || ![a, b].every((i) => f.proof.includes(i))) {
    d.errors++
    return false
  }
  d.closed = true
  d.pinned = false
  d.reward = Math.max(16, 36 - d.errors * 4 - (d.tries > 1 ? 4 : 0))
  g.cash += d.reward
  g.rep += 5
  return true
}

// Flee along the centre of the connected streets. A stopped vehicle can
// also be intercepted. All positions and timers live in the role save.
function dispatch(g) {
  const d = g.duty,
    p = scene(g)
  d.elapsed = 0
  d.phase = 'act'
  d.pinned = true
  if (!file(g).car) return
  const z = Math.round(p.z / 40) * 40
  const dir = Math.abs(p.x) > 40 ? -1 : Math.sign(p.x)
  const xEnd = Math.abs(p.x) > 40 ? 40 : dir * 40
  const zEnd = z === 0 ? (d.id % 2 ? 40 : -40) : 0
  const path = [
    [xEnd, z],
    [xEnd, zEnd],
    [0, zEnd],
    [0, z],
    [xEnd, z],
  ]
  for (const shift of [6, 9, 3, 0, -3, -6, -9]) {
    const car = taxi({ x: p.x + shift * dir, z }, (dir * Math.PI) / 2)
    if (blocked(g, car) || overlap(car, g.drive ? taxi(g) : walker(g))) continue
    d.fugitive = { ...car, path, corner: 0 }
    d.tries++
    return
  }
  d.phase = 'call'
}
export function retry(g) {
  if (
    !active(g) ||
    g.heat ||
    g.inside ||
    !g.drive ||
    g.duty.phase !== 'lost' ||
    !g.duty.asked.length
  )
    return false
  g.duty.phase = 'call'
  return true
}
export function lose(g) {
  const d = g.duty
  d.phase = 'lost'
  d.route = null
  d.fugitive = null
  d.follow = false
  d.signal = false
}
export function signal(g) {
  if (!chasing(g) || !g.drive || g.heat) return false
  g.duty.signal = !g.duty.signal
  return true
}
export function patrolTick(g, dt, manual) {
  if (g.role !== 0 || g.inside || !g.duty) return
  // If not assigned to a particular call, walking past a fresh crime can
  // start it without a trip to the case menu. Never overwrite an investigation.
  if (!g.heat && manual && !g.duty.pinned && (g.duty.phase === 'call' || g.duty.closed)) {
    const i = files.findIndex(
      (f, i) => i !== g.duty.id && !g.records[i] && range(pins[f.pin], g) < 9,
    )
    if (i >= 0) openCase(g, i, false)
  }
  if (!active(g)) return
  const d = g.duty
  if (g.heat) {
    if (d.fugitive) lose(g)
    return
  }
  if (d.phase === 'call' && (d.pinned || manual) && range(scene(g), g) < 12) {
    dispatch(g)
    return
  }
  if (d.phase === 'act') {
    d.elapsed += dt
    if (d.elapsed < 4.6) return
    d.phase = d.fugitive ? 'chase' : 'scene'
    Object.assign(d, { elapsed: 0, lock: 0, gap: 0, follow: false, signal: false })
  }
  if (!chasing(g)) return
  d.elapsed += dt
  const c = d.fugitive
  const [x, z] = c.path[c.corner]
  const dist = Math.hypot(c.x - x, c.z - z)
  if (dist < 0.01) c.corner = c.corner === 4 ? 1 : c.corner + 1
  else {
    const angle = Math.atan2(x - c.x, z - c.z)
    const speed = dist < 4 ? 5 : 8.25 + Math.sin(d.elapsed * 1.19) * 1.55
    const step = Math.min(dist, speed * dt)
    const next = taxi({ x: c.x + Math.sin(angle) * step, z: c.z + Math.cos(angle) * step }, angle)
    if (!blocked(g, next, c) && !overlap(next, g.drive ? taxi(g) : walker(g)))
      Object.assign(c, next)
  }
  const gap = range(g, c)
  d.gap = gap > 44 ? d.gap + dt : 0
  if (!g.drive) d.signal = d.follow = false
  d.lock =
    d.signal && gap <= stopRange && d.elapsed > 1.6 ? d.lock + dt : Math.max(0, d.lock - dt * 1.5)
  if (d.lock >= stopDuration) {
    d.phase = 'scene'
    d.route = null
    d.seen.push(5)
    d.signal = d.follow = false
    d.fugitive = null
  } else if (d.gap > 3.6 || d.elapsed > 38) lose(g)
}
