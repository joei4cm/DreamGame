// A practice bout is local to the player. No copied snapshots of real NPCs
// and no reference cycles in saves. Both sides use the town simulation clock.
import { alarm } from './safety.js'
import { blocked, walker, solid, overlap, taxi } from './life.js'
import { gunSound } from './siren.js'
import { getMotion } from './motion.js'

const gap = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const facing = (a, b) => Math.atan2(b.x - a.x, b.z - a.z)
const units = (g) => (g.patrol ? [g.patrol, ...(g.patrol.backup || [])] : [])
const blows = ['jab', 'cross', 'hook']
const durations = [0.36, 0.415, 0.58]
const damage = [12, 16, 24]
const paused = (g) =>
  g.drive ||
  g.inside ||
  g.block?.boat ||
  g.arms?.drawn ||
  g.hp <= 0 ||
  ['act', 'chase'].includes(g.duty?.phase)
const grounded = (g) => !getMotion(g).vault && getMotion(g).height <= 0.05
const alive = (g, p) => !p.cruiser && !(p.restUntil > g.time || p.arrival > g.time)
const state = (g) => (g.boxing ??= { stamina: 100, last: -10, chain: 0, lock: 0, cueUntil: 0 })
function pose(p, move = 'guard', duration = 1, side = 1) {
  p.brawl = { move, phase: 0, side, duration }
}
function cue(g, text, duration = 1.1) {
  const b = state(g)
  b.cue = text
  b.cueUntil = g.time + duration
}
function clear(g) {
  g.spar = null
  g.brawl = null
  if (g.boxing) {
    g.boxing.queue = false
    g.boxing.chain = 0
    g.boxing.counter = 0
  }
  for (const p of units(g)) p.brawl = null
}
export function leaveBout(g) {
  if (g.spar || g.brawl) clear(g)
}
// Sample the actual swept arc against buildings, rails, stalls and car bodies.
function sight(g, p, walkable) {
  const n = Math.max(1, Math.ceil(gap(g, p) / 0.12))
  const parked = units(g)
    .map((q) => q.parked)
    .filter(Boolean)
    .map((q) => taxi(q))
  for (let i = 1; i < n; i++) {
    const k = i / n,
      x = g.x + (p.x - g.x) * k,
      z = g.z + (p.z - g.z) * k
    const h = walker({ x, z }, 0.07)
    if (
      !walkable(x, z) ||
      solid(h) ||
      overlap(h, taxi(g.car)) ||
      parked.some((c) => overlap(c, h)) ||
      g.parked?.some((c) => overlap(c, h)) ||
      g.traffic.some((c) => overlap(c, h))
    )
      return false
  }
  return true
}
function candidate(g, walkable, range = 1.24) {
  const targets = g.spar ? [g.spar] : units(g)
  return targets
    .filter((p) => alive(g, p) && gap(g, p) < range && sight(g, p, walkable))
    .sort((a, b) => gap(g, a) - gap(g, b))[0]
}
function practice(g, walkable, yaw) {
  if (g.spar) {
    clear(g)
    return '收拳 · 对练结束'
  }
  if (g.heat || paused(g) || !grounded(g) || g.z >= 128) return '先在安全的街面站稳'
  // Prefer a three-quarter side view so both hands remain visible.
  for (const offset of [1.88, -1.88, 1.47, -1.47, 2.39, -2.39, 0.99, -0.99, Math.PI, 0]) {
    const h = yaw + offset
    const q = { x: g.x + 1.13 * Math.sin(h), z: g.z + 1.13 * Math.cos(h) }
    if (!walkable(q.x, q.z) || blocked(g, walker(q)) || !sight(g, q, walkable)) continue
    g.spar = {
      ...q,
      angle: facing(q, g),
      next: g.time + 2.1,
      health: 100,
      guard: 100,
      step: 0,
      pace: 0,
      round: 0,
    }
    g.angle = facing(g, q)
    const b = state(g)
    b.stamina = 100
    b.lock = 0
    b.last = -10
    b.chain = 0
    pose(g)
    pose(g.spar)
    cue(g, '红圈收紧时格挡', 2)
    gunSound('bell')
    return '厂队陪练 · 连按出拳，红圈格挡'
  }
  return '找一处空地对练'
}

function strike(g, b, p) {
  const n = g.time - b.last < 0.92 ? b.chain % 3 : 0
  const cost = 10 + n * 4
  if (b.stamina < cost) {
    cue(g, '体力不足')
    return
  }
  b.queue = false
  b.last = g.time
  b.chain = n + 1
  b.stamina -= cost
  pose(g, blows[n], durations[n], n === 1 ? 1 : -1)
  g.angle = facing(g, p)
  gunSound('swish')
}

export function box(g, action, walkable, yaw = g.angle) {
  if (paused(g)) return
  if (action === 'spar') return practice(g, walkable, yaw)
  if (!grounded(g) || g.spar?.finished) return
  const b = state(g)
  const p = candidate(g, walkable, 2.15)
  if (!p) return '靠近对手'
  if (b.lock > g.time || g.brawl?.move === 'hit') return
  if (action === 'block') {
    if (b.blockUntil > g.time || b.stamina < 8) return
    b.queue = false
    b.stamina -= 8
    b.blockUntil = g.time + 0.8
    pose(g, 'block', 0.59)
    g.angle = facing(g, p)
  } else if (action === 'punch') {
    const a = g.brawl
    if (blows.includes(a?.move)) {
      if (a.phase > 0.22) b.queue = true
    } else strike(g, b, p)
  }
}
function contact(g, p, kind, loss) {
  const b = state(g)
  b.event = { x: p.x, z: p.z, time: g.time, kind, loss }
  gunSound(kind)
}
function connect(g, a, walkable) {
  const p = candidate(g, walkable)
  const b = g.boxing
  if (!p || Math.cos(g.angle - facing(g, p)) < 0.44) {
    b.chain = 0
    cue(g, '落空')
    return
  }
  if (p !== g.spar && !g.patrol.resisted) {
    g.patrol.resisted = true
    alarm(g, 1, '抗拒抓捕')
    g.rep -= 3
  }
  const counter = b.counter > g.time
  if (p === g.spar && p.brawl?.move === 'block' && !counter) {
    b.chain = 0
    b.queue = false
    contact(g, p, 'parry', 0)
    cue(g, '对方抱架 · 等待反击', 0.68)
    return
  }
  const i = blows.indexOf(a.move)
  const loss = Math.min(p.health ?? 100, damage[i] + (counter ? 18 : 0))
  b.counter = 0
  p.health = (p.health ?? 100) - loss
  p.impact = g.time
  p.aim = null
  if (p.arms) p.arms.drawn = false
  if (p !== g.spar) g.patrol.hold = 0
  contact(g, p, i === 2 || counter ? 'heavy' : 'thud', loss)
  cue(g, counter ? '反击命中' : ['左刺拳', '右直拳', '左摆拳'][i], 0.62)
  // The coach will complete a telegraphed attack through a light hit.
  if (p !== g.spar || !p.health || counter || i === 2 || p.brawl?.move !== 'windup') {
    pose(p, 'hit', i === 2 ? 0.47 : 0.29, -a.side)
    if (p !== g.spar) p.next = g.time + 0.55
  }
  if (p.health === 0) {
    if (g.spar) {
      g.sparWins = (g.sparWins || 0) + 1
      cue(g, '对练胜利', 3)
      g.spar.finished = g.time + 0.6
      gunSound('bell')
    } else {
      p.restUntil = g.time + 6
      p.arms = { drawn: false, down: true, kick: 0 }
      p.brawl = null
      cue(g, '巡警暂时失去行动力')
    }
  }
}

function incoming(g, p, walkable) {
  const b = g.boxing
  if (gap(g, p) > 1.25 || !sight(g, p, walkable) || !grounded(g)) return
  if (g.brawl?.move === 'block' && Math.cos(facing(g, p) - g.angle) > 0.35) {
    b.counter = g.time + 0.85
    b.stamina = Math.min(100, b.stamina + 18)
    pose(p, 'hit', 0.38)
    p.next = g.time + 0.95
    contact(g, g, 'parry', 0)
    cue(g, '格挡成功 · 反击', 0.83)
    return
  }
  const loss = p === g.spar ? 21 : 8
  if (p === g.spar) {
    p.guard = Math.max(0, p.guard - loss)
    if (!p.guard) {
      p.finished = g.time + 0.6
      cue(g, '对练惜败', 3)
      gunSound('bell')
    }
  } else {
    g.hp = Math.max(0, g.hp - loss)
    g.hit = g.time
  }
  b.queue = false
  b.chain = 0
  b.lock = g.time + 0.28
  pose(g, 'hit', 0.28, -p.brawl.side)
  contact(g, g, 'thud', loss)
}

function progress(p, dt) {
  const a = p.brawl
  if (!a) return
  a.phase = Math.min(1, a.phase + dt / a.duration)
  if (a.move === 'guard' && a.phase >= 1) a.phase = 0
  return a
}
function opponent(g, p, dt, walkable) {
  if (!alive(g, p)) {
    p.brawl = null
    return
  }
  const d = gap(g, p)
  if (p === g.spar || (p.brawl?.move === 'windup' && d < 1.58)) {
    p.angle = facing(p, g)
    const amount = Math.max(-dt * 2.5, Math.min(dt * 2.45, d - 1.1))
    const next = { x: p.x + amount * Math.sin(p.angle), z: p.z + amount * Math.cos(p.angle) }
    p.pace = 0
    if (
      Math.abs(amount) > 0.006 &&
      walkable(next.x, next.z) &&
      !blocked(g, walker(next)) &&
      sight(g, next, walkable)
    ) {
      Object.assign(p, next)
      p.step = (p.step || 0) + amount * 4.1
      p.pace = 0.8
    }
  }
  // This opponent was struck during the current step. Advancing its new
  // recoil by the entire step would put the head behind the fist at contact.
  if (p.impact === g.time && p.brawl?.move === 'hit') return
  const a = progress(p, dt)
  if (a?.move === 'windup' && a.phase === 1) {
    pose(p, 'cross', 0.41, a.side)
    gunSound('swish')
  } else if (a?.move === 'cross' && !a.contact && a.phase >= 0.45) {
    a.contact = true
    incoming(g, p, walkable)
  } else if (a?.move === 'hit' && a.phase === 1 && p === g.spar && p.health <= 50 && !p.covered) {
    p.covered = true
    p.next = g.time + 0.7
    pose(p, 'block', 0.7)
  } else if (!a || a.phase === 1) pose(p)
  if (p.brawl.move !== 'guard' || d > 1.45 || p.next > g.time || !sight(g, p, walkable)) return
  p.round = (p.round || 0) + 1
  pose(p, 'windup', p.round % 2 ? 0.61 : 0.48, p.round % 2 ? 1 : -1)
  p.next = g.time + 1.83
}

// While engaged, a foot patrol can counter before returning to the pursuit.
// Never freeze arrest progress for attacks against a wall or a distant target.
export function parrying(g, p, d, visible, walkable) {
  return !!(
    p.brawl &&
    g.brawl &&
    visible &&
    !p.cruiser &&
    !paused(g) &&
    d < 1.62 &&
    sight(g, p, walkable) &&
    (p.brawl.move === 'hit' ||
      p.brawl.move === 'windup' ||
      p.brawl.move === 'cross' ||
      g.brawl.move === 'block')
  )
}

export function advanceBoxing(g, dt, walkable) {
  if (!g.brawl && !g.spar) {
    if (g.boxing && g.boxing.stamina < 100) g.boxing.stamina = Math.min(100, g.boxing.stamina + dt * 30)
    return
  }
  const b = state(g)
  if (paused(g) || (g.spar && (g.heat || gap(g, g.spar) > 5 || g.spar.finished <= g.time))) return clear(g)
  b.stamina = Math.min(100, b.stamina + dt * (g.time - b.last > 0.67 ? 30 : 6))
  const a = progress(g, dt)
  if (g.spar?.finished) return
  const p = candidate(g, walkable, 2.2)
  if (!p && !g.spar) return clear(g)
  if (p && grounded(g)) g.angle = facing(g, p)
  // Take a short step into range while winding up, never through scenery.
  if (
    p &&
    grounded(g) &&
    gap(g, p) > 1.12 &&
    gap(g, p) < 1.67 &&
    a?.phase < 0.45 &&
    blows.includes(a.move)
  ) {
    const k = Math.min(3.5 * dt, gap(g, p) - 1.12)
    const step = { x: g.x + k * Math.sin(g.angle), z: g.z + k * Math.cos(g.angle) }
    if (walkable(step.x, step.z) && !blocked(g, walker(step))) {
      Object.assign(g, step)
      g.walk += k
    }
  }
  if (blows.includes(a?.move) && !a.contact && a.phase >= 0.45) {
    a.contact = true
    connect(g, a, walkable)
  }
  if (g.spar?.finished) return
  if (a?.phase === 1) {
    pose(g)
    if (b.queue && p) strike(g, b, p)
    b.queue = false
  }
  if (g.spar) opponent(g, g.spar, dt, walkable)
  else {
    for (const q of units(g)) {
      if (q !== p || q.arms?.drawn || !alive(g, q)) q.brawl = null
      else opponent(g, q, dt, walkable)
    }
  }
}

export function boxingHUD(g) {
  const b = g.boxing
  const p = g.spar || units(g).find((q) => q.brawl)
  const cue = b?.cueUntil > g.time ? b.cue : null
  const telegraph = p?.brawl?.move === 'windup'
  return { p, cue: telegraph ? '格挡！' : cue, stamina: Math.round(b?.stamina ?? 100), telegraph }
}
