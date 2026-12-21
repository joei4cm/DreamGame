// The economy game shares the same units, weather, terrain and damage model as the chapters.
export const frontierOnly = ['carrier', 'scout', 'storehouse', 'stable']
export const isCarrier = (u) => u.kind === 'carrier'
export const hq = (g, s) => g.sites.find((p) => p.kind === 'hq' && p.s === s)
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const nearest = (origin, sites) =>
  sites.reduce((a, b) => (!a || dist(origin, b) < dist(origin, a) ? b : a), null)
export const frontierArmy = () => [0, 1].map(() => ['carrier', 'carrier', 'scout'])
export function encamp(g) {
  g.frontier = true
  for (const s of [0, 1]) {
    const sign = s ? 1 : -1
    const a = g.stores[s]
    Object.assign(a, { food: 145, wood: 108, deliveries: 0 })
    g.sites.push({
      id: g.sites.length,
      x: sign * 31,
      z: 0,
      s,
      kind: 'hq',
      hp: 355,
      max: 355,
      progress: 1,
      structure: true,
    })
    const own = g.units.filter((u) => u.s === s)
    for (const [i, u] of own.entries()) {
      u.x = sign * (i === 2 ? 21 : 27)
      u.z = [-5, 5, 0][i]
    }
    assign(g, own[0], 'farm')
    assign(g, own[1], 'timber')
  }
}
// Cargo is never income until it reaches a live drop-off. Retasking a loaded
// caravan cannot change its cargo, and destroying the outpost diverts it home.
export function assign(g, u, task) {
  if (!isCarrier(u) || !u.hp) return false
  const a =
    typeof task === 'string'
      ? nearest(
          u,
          g.sites.filter((p) => p.kind === task),
        )
      : task
  if (!a || !['farm', 'timber'].includes(a.kind)) return false
  u.resource = a.id
  u.work = 0
  u.route = []
  u.order = { type: 'hold' }
  return true
}
export function haul(g, u, dt) {
  const node = g.sites[u.resource]
  if (!isCarrier(u) || !node || !u.hp || u.stun > 0) return
  const goal = u.cargo
    ? nearest(
        u,
        g.sites.filter(
          (p) => p.s === u.s && p.hp && p.progress === 1 && ['hq', 'storehouse'].includes(p.kind),
        ),
      )
    : node
  if (!goal) return
  if (dist(goal, u) > 3.24) {
    u.order = { type: 'move', x: goal.x, z: goal.z }
    return
  }
  u.order = { type: 'hold' }
  if (!u.cargo) {
    if (node.s !== u.s || node.captor !== null) return
    u.work = (u.work || 0) + dt
    if (u.work >= 2.5) {
      u.work = 0
      u.cargo = node.kind === 'farm' ? 'food' : 'wood'
    }
    return
  }
  const a = g.stores[u.s],
    grain = u.cargo === 'food'
  const n = Math.round((grain ? 51 : 34) * (1 + (grain ? 0.35 : -0.35) * (a.depot?.focus || 0)))
  a[u.cargo] += n
  a.deliveries++
  g.effects.push({ kind: 'drop', cargo: u.cargo, n, x: goal.x, z: goal.z, time: g.time })
  u.cargo = null
}
export function vision(g, s) {
  const lamps = []
  for (const u of g.units)
    if (u.hp && u.s === s)
      lamps.push({ x: u.x, z: u.z, r: u.kind === 'scout' ? 26 : isCarrier(u) ? 10 : u.shot ? 20 : 15 })
  for (const p of g.sites)
    if (p.hp && p.s === s && p.structure)
      lamps.push({ x: p.x, z: p.z, r: p.kind === 'hq' || p.kind === 'tower' ? 19 : 11 })
  return lamps
}
export const seen = (lamps, p) => lamps.some((q) => (p.x - q.x) ** 2 + (p.z - q.z) ** 2 <= q.r ** 2)
// Stationary landmarks remain on the map, but no enemy model, attack trace,
// selection pin or minimap dot may act as a scout.
export function scouting(g) {
  if (!g.frontier || g.winner !== null) return g
  const lamps = vision(g, g.side)
  const hidden = (p) => p.s !== g.side && !seen(lamps, p)
  return {
    ...g,
    lamps,
    units: g.units.map((u) => (hidden(u) ? { ...u, hp: 0, death: -100 } : u)),
    sites: g.sites.map((p) =>
      hidden(p) && p.kind !== 'hq'
        ? p.structure
          ? { ...p, hp: 0 }
          : { ...p, s: null, captor: null, progress: 0 }
        : p,
    ),
    effects: g.effects.filter((e) => seen(lamps, e)),
    arrows: g.arrows.filter((a) => seen(lamps, a) || seen(lamps, a.v)),
  }
}
export function shade(ctx, lamps, point, scale, portrait = false, overhead = false) {
  const w = ctx.canvas.width,
    h = ctx.canvas.height
  ctx.save()
  ctx.fillStyle = 'rgba(6,15,30,.59)'
  ctx.fillRect(0, 0, w, h)
  ctx.globalCompositeOperation = 'destination-out'
  for (const l of lamps) {
    const [x, y] = point(l),
      r = l.r * scale
    ctx.save()
    ctx.translate(x, y)
    if (!overhead) ctx.scale(1, 0.76)
    const gradient = ctx.createRadialGradient(0, 0, r * 0.74, 0, 0, r * 1.16)
    gradient.addColorStop(0, 'black')
    gradient.addColorStop(1, 'transparent')
    ctx.fillStyle = gradient
    ctx.fillRect(-r * 1.2, -r * 1.2, r * 2.4, r * 2.4)
    ctx.restore()
  }
  ctx.restore()
}
