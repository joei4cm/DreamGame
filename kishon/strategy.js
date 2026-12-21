import { isCarrier, encamp, assign, haul, frontierOnly, hq, vision, seen } from './frontier.js'
import { supplyStep, warCouncil } from './command.js'
// The same costs, training queue and construction restrictions apply to both armies.
import { clamp, height, wet, width } from './terrain.js'
export const projects = {
  carrier: [35, 0, 7],
  scout: [31, 0, 6],
  storehouse: [0, 30, 7],
  stable: [25, 48, 9],
  spear: [44, 0, 9],
  sling: [38, 8, 8],
  javelin: [50, 12, 10],
  guard: [63, 14, 12],
  bow: [48, 24, 11],
  axe: [58, 18, 10],
  cart: [79, 36, 15],
  barracks: [0, 42, 8],
  tower: [10, 55, 10],
}
export const structures = {
  hq: '大营',
  storehouse: '粮仓',
  stable: '马厩',
  farm: '田庄',
  timber: '林场',
  tower: '箭塔',
  barracks: '兵营',
}
export const maxArmy = 11
export const capacity = (g) => (g.frontier ? 14 : maxArmy)
const d = (p, q) => Math.hypot(p.x - q.x, p.z - q.z)
const camp = (s) => ({ x: s ? 31 : -31, z: 0 })
const army = (g, s) => g.units.filter((u) => u.s === s && u.hp > 0)
export const built = (g, s, kind) => g.sites.filter((p) => p.s === s && p.hp && p.kind === kind)
const certified = (g, s) => built(g, s, 'barracks').filter((p) => p.progress >= 1)
export const isResource = (p) => p.kind === 'farm' || p.kind === 'timber'
export function setup(g, options) {
  g.difficulty = options.difficulty ?? 1
  g.stores = [0, 1].map(() => ({ food: 98, wood: 64, queue: [], point: null, report: '', revision: 0 }))
  g.sites = []
  for (const sign of [-1, 1]) {
    for (const [kind, z] of [
      ['farm', -17],
      ['timber', 16],
    ]) {
      let x = sign * 11
      while (wet(g.chapter, x, z) < width(g.chapter, 1) + 2 && Math.abs(x) < 21) x += sign
      g.sites.push({ kind, x, z, id: g.sites.length, s: null, captor: null, progress: 0, hp: 1, max: 1 })
    }
  }
  if (options.frontier) encamp(g)
  g.nextPlan = [9, 3, 1][g.difficulty]
  g.round = 0
  g.formation = 'line'
  for (const u of g.units) if (!u.hero && !u.order) u.order = { type: 'hold' }
}
export function income(g, s) {
  const focus = g.stores[s].depot?.focus || 0
  if (g.frontier)
    return [
      (1.1 + 0.24 * built(g, s, 'farm').length) * (1 + 0.35 * focus),
      (0.55 + 0.15 * built(g, s, 'timber').length) * (1 - 0.35 * focus),
    ]
  return [
    (1.55 + 1.45 * built(g, s, 'farm').length) * (1 + 0.35 * focus),
    (0.8 + 1.05 * built(g, s, 'timber').length) * (1 - 0.35 * focus),
  ]
}
function report(g, s, text) {
  const a = g.stores[s]
  a.report = text
  a.revision++
}
export function valid(g, s, kind, at) {
  const a = g.stores[s]
  if (g.winner !== null || !projects[kind]) return '不可用'
  if (!g.frontier && frontierOnly.includes(kind)) return '不可用'
  if (g.frontier) {
    if (!['carrier', 'scout', 'barracks', 'tower', 'storehouse'].includes(kind) && !certified(g, s).length)
      return '需建成兵营'
    if (kind === 'cart' && !built(g, s, 'stable').some((p) => p.progress === 1)) return '需建成马厩'
    if (kind === 'carrier' && army(g, s).filter(isCarrier).length + a.queue.filter(isCarrier).length >= 4)
      return '已达征调上限'
  }
  if (g.duel) return '勇士对阵结束后可调度'
  const [food, wood] = projects[kind]
  if (structures[kind]) {
    if (built(g, s, kind).length >= (kind === 'tower' ? 3 : 2)) return '已达建造上限'
    if (at) {
      if (!Number.isFinite(at.x + at.z) || Math.abs(at.x) > 36 || Math.abs(at.z) > 20)
        return '请在战场内选址'
      if (g.chapter === 26 && at.x < -12 && at.x > -27) return '河道内无法施工'
      if (wet(g.chapter, at.x, at.z) < width(g.chapter, 1) + 1.5) return '河道内无法施工'
      if (d(at, camp(1 - s)) < 11 || d(at, camp(s)) < 4 || g.sites.some((p) => p.hp && d(p, at) < 5))
        return '靠营旗或其他据点太近'
      if (d(at, camp(s)) > 14 && !army(g, s).some((u) => d(at, u) <= 7)) return '需要靠近己方部队或营地'
    }
  } else {
    if (!['carrier', 'scout', 'spear', 'sling', 'javelin'].includes(kind) && !certified(g, s).length)
      return '需建成兵营'
    if (army(g, s).length + a.queue.length >= capacity(g)) return '军队已满'
    if (a.queue.length >= 4) return '征募队列已满'
  }
  return a.food < food ? '粮草不足' : a.wood < wood ? '木材不足' : ''
}
export function invest(g, s, kind, at) {
  const reason = valid(g, s, kind, at)
  if (reason) return reason
  if (structures[kind] && !at) return '请选择位置'
  const a = g.stores[s],
    [food, wood, total] = projects[kind]
  a.food -= food
  a.wood -= wood
  if (structures[kind]) {
    const max = kind === 'tower' ? 118 : 172
    g.sites.push({
      x: at.x,
      z: at.z,
      s,
      kind,
      id: g.sites.length,
      structure: true,
      hp: max,
      max,
      progress: 0,
      cool: 0,
    })
  } else a.queue.push({ kind, total, left: total })
  return ''
}
export function cancel(g, s, i) {
  const a = g.stores[s],
    item = a.queue[i]
  if (!item || g.winner !== null) return
  const [food, wood] = projects[item.kind],
    unused = item.left / item.total
  a.queue.splice(i, 1)
  a.food += food * unused
  a.wood += wood * unused
}
function supply(g, s, dt, spawn) {
  const a = g.stores[s],
    [food, wood] = income(g, s)
  a.food += food * dt
  a.wood += wood * dt
  const elapsed = supplyStep(g, s, dt)
  const line = certified(g, s)
  const task = a.queue[0]
  if (!task) return
  if (
    g.frontier &&
    !['scout', 'carrier'].includes(task.kind) &&
    (!line.length || (task.kind === 'cart' && !built(g, s, 'stable').some((p) => p.progress === 1)))
  )
    return
  task.left -= elapsed * (1 + line.length * 0.32)
  if (task.left > 0) return
  a.queue.shift()
  const at =
    isCarrier(task) || task.kind === 'scout'
      ? camp(s)
      : g.frontier && task.kind === 'cart'
        ? built(g, s, 'stable').find((p) => p.progress === 1)
        : line.at(-1) || camp(s)
  const u = spawn(g, s, task.kind, at.x + (s ? -1 : 1) * 2, at.z)
  if (isCarrier(u)) {
    const loads = army(g, s)
      .filter(isCarrier)
      .map((v) => g.sites[v.resource]?.kind)
    assign(
      g,
      u,
      loads.filter((k) => k === 'farm').length > loads.filter((k) => k === 'timber').length
        ? 'timber'
        : 'farm',
    )
  } else if (a.point) u.order = { type: 'move', ...a.point }
  report(g, s, u.name + '到达战场')
}
function develop(g, p, dt, active) {
  if (!p.hp) return
  if (isResource(p)) {
    let present = 0
    for (const u of active) if (u.hp && d(u, p) < 5.6) present |= 1 << u.s
    if (present === 3) return
    const who = present ? present - 1 : null
    if (who === null || who === p.s) {
      if (p.captor !== null) {
        p.progress = Math.max(0, p.progress - dt / 4)
        if (!p.progress) {
          p.captor = null
          p.progress = p.s === null ? 0 : 1
        }
      }
      return
    }
    if (p.captor !== who) {
      p.progress = 0
      p.captor = who
    }
    p.progress += dt / 4
    if (p.progress >= 1) {
      if (p.s !== null) report(g, p.s, '失守 · ' + structures[p.kind])
      p.s = who
      p.progress = 1
      p.captor = null
      report(g, p.s, '已占领' + structures[p.kind] + ' · ' + (p.kind === 'farm' ? '获得粮草' : '获得木材'))
      g.effects.push({ kind: 'rally', x: p.x, z: p.z, time: g.time })
    }
    return
  }
  if (p.progress < 1) {
    p.progress = Math.min(1, p.progress + dt / projects[p.kind][2])
    if (p.progress === 1) report(g, p.s, structures[p.kind] + '已建成')
    return
  }
  if (p.kind === 'tower' && (p.cool -= dt) <= 0) {
    const enemies = active.filter(
      (u) =>
        u.hp &&
        u.s !== p.s &&
        d(u, p) < 13 + clamp(height(g.chapter, p.x, p.z) - height(g.chapter, u.x, u.z), -2, 4),
    )
    if (!enemies.length) return
    const v = enemies.sort((a, b) => d(p, a) - d(p, b))[0]
    g.arrows.push({
      v,
      x: p.x,
      z: p.z,
      time: g.time,
      duration: 0.65,
      power: v.kind === 'guard' ? 4 : 9,
      shot: 'arrow',
    })
    p.cool = 1.55
  }
}
const moveTo = (u, p) => {
  u.order = { type: 'move', x: p.x, z: p.z }
}
function frontierPlan(g, s, rally) {
  const a = g.stores[s],
    p = g.difficulty,
    sign = s ? 1 : -1
  const home = hq(g, s),
    workers = army(g, s).filter(isCarrier)
  const field = army(g, s).filter((u) => !isCarrier(u))
  const lights = vision(g, s)
  const foes = army(g, 1 - s)
    .filter((u) => seen(lights, u))
    .sort((a, b) => d(a, home) - d(b, home))
  const threat = foes.find((u) => d(u, home) < 19)
  g.round++
  g.nextPlan = g.time + [6, 4, 3][p]
  const construct = (kind, x, z) => {
    if (built(g, s, kind).length) return
    for (const point of [
      { x: x * sign, z },
      { x: x * sign, z: -z },
      { x: 32 * sign, z },
      { x: 32 * sign, z: -6 },
      { x: 31 * sign, z: 13 },
    ])
      if (!invest(g, s, kind, point)) break
  }
  construct('barracks', 26, 8)
  if (!a.queue.length) {
    if (workers.length < 2 || (workers.length < 3 && p && field.length >= 2)) invest(g, s, 'carrier')
    else if (certified(g, s).length) {
      const desired = foes.some((u) => u.kind === 'cart')
        ? 'spear'
        : ['spear', 'bow', 'guard', 'axe', 'cart', 'javelin'][field.length % 6]
      if (invest(g, s, desired)) invest(g, s, 'spear')
    }
  }
  if (g.time > 22) construct('tower', 21, -4)
  if (g.time > 34) construct('storehouse', 21, 12)
  if (g.time > 40) construct('stable', 31, -8)
  if (p && a.food > 100 && a.wood > 40) warCouncil(g, s, field, foes)
  if (foes.length && p) rally(g, s)
  if (g.time >= [88, 60, 44][p] && field.length >= [3, 3, 2][p]) a.offensive = true
  if (!field.length) a.offensive = false
  for (const [i, u] of field.entries()) {
    if (threat) {
      u.order = { type: 'attack', id: threat.id }
      continue
    }
    if (a.offensive) {
      const post = g.sites.find((p) => p.structure && p.hp && p.s !== s && d(u, p) < 10)
      const foe = foes.find((v) => d(v, u) < 13)
      u.order = foe ? { type: 'attack', id: foe.id } : { type: 'siege', id: (post || hq(g, 1 - s)).id }
    } else if (u.kind === 'scout' && g.time > 18) {
      const v = g.sites.find((v) => isResource(v) && v.s !== s && v.x * sign < 0 && v.kind === 'farm')
      if (v) u.order = { type: 'move', x: v.x, z: v.z, fight: true }
    } else if (u.order?.type !== 'move' && d(home, u) > 17) moveTo(u, home)
    else if (g.round === 1 || d(home, u) < 5) moveTo(u, { x: sign * 22, z: i % 2 ? 6 : -6 })
  }
}
function think(g, s, rally) {
  if (g.frontier) return frontierPlan(g, s, rally)
  const troops = army(g, s),
    foes = army(g, 1 - s),
    post = camp(s),
    threats = foes.filter((v) => d(v, post) < 13)
  if (!troops.length || !foes.length) return
  const policy = g.difficulty
  g.nextPlan = g.time + [8, 5, 3.6][policy]
  const n = g.round++
  const a = g.stores[s]
  if (g.chapter === 26 && !g.skirmish && a.point === null) a.point = { x: -6, z: 0 }
  if (!built(g, s, 'barracks').length)
    invest(g, s, 'barracks', { x: g.chapter === 26 && !s ? -30 : post.x * 0.84, z: 10 })
  if (!a.queue.length && (policy || n % 2 === 0)) {
    const kind =
      foes.some((v) => v.kind === 'cart') && !troops.some((u) => u.kind === 'spear')
        ? 'spear'
        : ['javelin', 'bow', 'guard', 'axe', 'cart', 'sling'][n % 6]
    if (invest(g, s, kind) && !troops.some((u) => u.kind === 'spear')) invest(g, s, 'spear')
  }
  const towers = built(g, s, 'tower')
  if (policy && a.wood >= 55 && towers.length < (policy === 2 ? 2 : 1))
    invest(g, s, 'tower', { x: post.x * 0.7, z: towers.length ? 5 : -4 })
  if (!g.skirmish && g.chapter === 1 && !g.signal) return
  if ((threats.length || g.time > 18) && policy) rally(g, s)
  if (policy) warCouncil(g, s, troops, foes)
  const reserves = troops.slice()
  function dispatch(p) {
    reserves.sort((a, b) => d(a, p) - d(b, p))
    return reserves.shift()
  }
  if (threats.length) {
    for (const v of threats) {
      for (let i = 0; i < 2 && reserves.length; i++) dispatch(v).order = { type: 'attack', id: v.id }
    }
  }
  if (!threats.length)
    for (const zone of g.mission?.zones || []) {
      if (reserves.length < 2) break
      const u = dispatch(zone)
      if (d(u, zone) < zone.r * 0.8) u.order = { type: 'hold' }
      else moveTo(u, zone)
    }
  const nodes = g.sites.filter((p) => isResource(p) && p.s !== s).sort((a, b) => d(a, post) - d(b, post))
  if (!threats.length) {
    for (const p of nodes.slice(0, policy === 2 ? 3 : 2)) {
      if (reserves.length <= 2) break
      if (d(post, p) > 34 && policy !== 2) continue
      const u = dispatch(p)
      if (d(p, u) < 5) u.order = { type: 'hold' }
      else moveTo(u, p)
    }
  }
  const surge = g.time >= [31, 23, 16][policy] || foes.length <= 3 || (!g.skirmish && g.chapter === 1)
  const vulnerable = foes.filter((v) => v.hp < 0.5 * v.max)
  const siege = built(g, 1 - s, 'tower')
  for (const u of reserves) {
    if (policy === 2 && u.hp < 0.22 * u.max && reserves.length > 3 && !threats.length && d(u, post) < 19) {
      moveTo(u, post)
      continue
    }
    const target = siege.find((p) => d(p, u) < 14)
    if (target) {
      u.order = { type: 'siege', id: target.id }
      continue
    }
    if (
      surge &&
      policy &&
      (g.skirmish || g.chapter !== 26) &&
      troops.length >= foes.length + 2 &&
      u === reserves.at(-1)
    ) {
      u.order = { type: 'move', ...camp(1 - s), raid: true }
    } else if (policy && vulnerable.length && d(u, vulnerable[0]) < 13)
      u.order = { type: 'attack', id: vulnerable[0].id }
    else if (surge || foes.some((v) => d(v, u) < 10)) u.order = null
    else if (n === 0) moveTo(u, { x: post.x * 0.48, z: u.z })
    else if (!u.order || u.order.type !== 'move') u.order = { type: 'hold' }
  }
}
export function strategy(g, dt, active, spawn, rally) {
  if (g.duel) return
  for (const p of g.sites) develop(g, p, dt, active)
  if (g.frontier) for (const u of active) haul(g, u, dt)
  for (const s of [0, 1]) supply(g, s, dt, spawn)
  if (g.nextPlan <= g.time) think(g, 1 - g.side, rally)
  for (const u of active)
    if (u.hp && !u.hero && !u.moving && g.time - u.hit > 6 && d(camp(u.s), u) < 7)
      u.hp = Math.min(u.max, u.hp + dt * 3)
}
