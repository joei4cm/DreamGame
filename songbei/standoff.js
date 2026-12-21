import { getMotion } from './motion.js'
// Timers use the town clock. Pause, save and reload all preserve a confrontation.
import { alarm } from './safety.js'
import { gunSound } from './siren.js'

const weapons = {
  pistol: { name: '手枪', capacity: 8, range: 25, cooldown: 0.31, reload: 1.23 },
  coach: { name: '双管猎枪', capacity: 2, range: 17, cooldown: 0.56, reload: 1.75 },
}
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const bearing = (a, b) => Math.atan2(b.x - a.x, b.z - a.z)
const units = (g) => (g.patrol ? [g.patrol, ...(g.patrol.backup ?? [])] : [])
const armed = (g) => g.gear?.wear?.weapon
const canDraw = (g) => !g.drive && !g.inside && !g.block?.boat && !['act', 'chase'].includes(g.duty?.phase)
const info = (g) => weapons[armed(g)]
const angle = (g, p) => (p ? bearing(g, p) : g.angle)

export function initArms(g) {
  if (!g.gear || g.arms) return
  g.gear.items.pistol = 1
  g.gear.wear.weapon = 'pistol'
  if (g.role === 0) {
    g.gear.items.vest = 1
    g.gear.wear.armor = 'vest'
  }
  g.arms = {
    drawn: false,
    angle: g.angle,
    armor: 70,
    reserve: 16,
    clips: { pistol: 8, coach: 2 },
    reload: 0,
    kick: 0,
    vest: g.gear.wear.armor === 'vest',
  }
}

export function clearShot(a, b, walkable) {
  const n = Math.ceil(distance(a, b) * 3)
  for (let i = 1; i < n; i++)
    if (!walkable(a.x + ((b.x - a.x) * i) / n, a.z + ((b.z - a.z) * i) / n)) return false
  return true
}

function candidates(g, walkable) {
  const range = info(g)?.range
  if (!range) return []
  return units(g)
    .filter(
      (p) =>
        !(p.arrival > g.time || p.restUntil > g.time) &&
        distance(g, p) <= range &&
        clearShot(g, p, walkable),
    )
    .sort((a, b) => distance(g, a) - distance(g, b))
}
const locked = (g, list) => list.find((p) => p === units(g)[g.arms.lock]) ?? list[0] ?? null
export function statusArms(g, walkable) {
  const a = g.arms,
    w = info(g),
    p = g.patrol
  const drawn = !!a?.drawn && canDraw(g)
  const target = drawn ? locked(g, candidates(g, walkable)) : null
  const ammo = a?.clips[armed(g)] || 0
  const reloading = a?.loadUntil > g.time
  const label = reloading
    ? '换弹中'
    : p?.challenge > g.time && !p.hostile && drawn
      ? '放下武器'
      : a?.messageUntil > g.time
        ? a.message
        : drawn
          ? !ammo
            ? '弹匣已空'
            : target
              ? target.cruiser
                ? '锁定警车'
                : '锁定巡警'
              : p
                ? '目标不在射程内'
                : '鸣枪会报警'
          : p?.hostile
            ? '巡警追击中'
            : ''
  return {
    drawn,
    ammo,
    reserve: a?.reserve ?? 0,
    armor: g.gear?.wear.armor === 'vest' ? (a?.armor ?? 0) : 0,
    weapon: w?.name ?? '徒手',
    reloading,
    label,
    target,
    threat: !!p?.hostile,
    capacity: w?.capacity ?? 0,
  }
}

function refresh(g, walkable) {
  const a = g.arms
  if (!canDraw(g) || !info(g)) a.drawn = false
  a.vest = g.gear.wear.armor === 'vest'
  a.long = armed(g) === 'coach'
  const selected = a.drawn ? locked(g, candidates(g, walkable)) : null
  if (!selected) a.lock = null
  a.target = selected ? units(g).indexOf(selected) : -1
  a.angle = angle(g, selected)
  return selected
}
function cue(g, message, seconds = 1.1) {
  g.arms.message = message
  g.arms.messageUntil = g.time + seconds
  return message
}
function reload(g) {
  const a = g.arms,
    w = info(g)
  if (a.loadUntil > g.time) return ''
  if (!a.reserve) return '请从背包补充弹药'
  if (a.clips[armed(g)] >= w.capacity) return '弹匣已满'
  a.loadUntil = g.time + w.reload
  gunSound('load')
  return '换弹中'
}
export function advanceArms(g, dt, walkable) {
  const a = g.arms
  if (!a) return
  refresh(g, walkable)
  a.kick = Math.max(0, a.kick - 5 * dt)
  if (!a.drawn) {
    a.loadUntil = 0
    a.lock = null
  }
  if (a.loadUntil && g.time >= a.loadUntil) {
    const count = Math.min(a.reserve, info(g).capacity - a.clips[armed(g)])
    a.clips[armed(g)] += count
    a.reserve -= count
    a.loadUntil = 0
    gunSound('ready')
  }
  a.reload = a.loadUntil ? 1 - (a.loadUntil - g.time) / info(g).reload : 0
  if (g.traces?.length) g.traces = g.traces.filter((r) => r.time > g.time - 0.53)
  for (const p of units(g)) {
    if (!p.arms) continue
    p.arms.kick = Math.max(0, p.arms.kick - dt * 5)
  }
}
function trace(g, actor, x, z, y, hit) {
  const a = actor.arms
  const length = a.long ? 1.1 : 0.78
  const s = Math.sin(a.angle),
    c = Math.cos(a.angle)
  const src = {
    x: actor.x + c * 0.08 + s * length,
    y: 1.38 + getMotion(actor).height,
    z: actor.z - s * 0.08 + c * length,
  }
  const effects = (g.traces ??= [])
  effects.push({ time: g.time, src, x, z, y, enemy: actor !== g, hit, long: a.long })
  if (effects.length > 12) effects.shift()
  a.shot = g.time
  a.kick = 1
  gunSound(a.long ? 'coach' : actor === g ? 'pistol' : 'reply')
}
function stray(g, w, walkable) {
  const s = Math.sin(g.angle),
    c = Math.cos(g.angle)
  let d = 1
  while (d < w.range && walkable(g.x + d * s, g.z + d * c)) d += 0.35
  trace(g, g, g.x + d * s, g.z + d * c, 1.3, d < w.range)
}
export function fight(g, action, walkable) {
  if (!canDraw(g)) return g.drive ? '请先下车' : '回到街面再使用武器'
  if (!g.arms) initArms(g)
  const a = g.arms,
    w = info(g)
  if (!a || !w) return '请从背包装备武器'
  if (action === 'draw') {
    a.drawn = !a.drawn
    a.lock = null
    a.messageUntil = 0
    if (!a.drawn) {
      a.loadUntil = 0
      a.reload = 0
    }
    refresh(g, walkable)
    gunSound('ready')
    return a.drawn ? '已拔枪' : '已收枪'
  }
  if (!['fire', 'cycle', 'reload'].includes(action)) return ''
  a.drawn = true
  const target = refresh(g, walkable)
  if (action === 'cycle') {
    const list = candidates(g, walkable)
    if (!list.length) return '目标不在射程内'
    a.lock = units(g).indexOf(list[(list.indexOf(target) + 1) % list.length])
    refresh(g, walkable)
    return '切换目标'
  }
  if (a.loadUntil > g.time) return ''
  if (action === 'reload' || !a.clips[armed(g)]) return reload(g)
  if (a.next > g.time) return ''
  a.next = g.time + w.cooldown
  a.clips[armed(g)]--
  const first = !g.patrol
  if (!target) {
    stray(g, w, walkable)
    if (first) {
      alarm(g, 1, '街头鸣枪')
      g.rep -= 2
      return cue(g, '巡警出动')
    }
    g.crime = g.time
    return cue(g, '未命中')
  }
  if (!g.patrol.hostile) {
    g.rep -= 4
    alarm(g, 2, '武装对峙')
    g.patrol.hostile = true
  }
  const d = distance(g, target)
  const damage = a.long ? (d <= 8 ? 105 : 58) : d < 13 ? 40 : 34
  trace(g, g, target.x, target.z, 1.18, true)
  target.impact = g.time
  target.health = Math.max(0, (target.health ?? 100) - damage)
  target.next = Math.max(target.next || 0, g.time + 0.54)
  target.aim = null
  if (!target.health) {
    target.restUntil = g.time + 11
    if (target.cruiser) {
      target.parked = { x: target.x, z: target.z, angle: target.angle }
      target.cruiser = false
    }
    target.arms = { down: true, drawn: false, kick: 0 }
    refresh(g, walkable)
    return cue(g, '巡警暂时失去行动力')
  }
  return cue(g, '命中 −' + damage, 0.67)
}

// The officer sights a point first. Sidestepping during the visible wind-up evades the shot.
export function exchangeFire(g, p, d, visible, walkable) {
  const lead = g.patrol,
    a = g.arms
  if (!a) return false
  const ready = visible && d < 21 && (lead.hostile || a.drawn) && !p.cruiser
  if (!ready) {
    if (p.arms) p.arms.drawn = false
    p.aim = null
    return false
  }
  p.arms ??= { kick: 0 }
  p.arms.drawn = true
  p.arms.angle = bearing(p, g)
  if (!lead.hostile) {
    lead.challenge ??= g.time + 4.2
    if (g.time < lead.challenge) return true
    lead.hostile = true
  }
  const hold = d < 11.5 && !g.drive
  if (!p.aim) {
    if (!(p.next > g.time)) {
      const delay = 0.82 + units(g).indexOf(p) * 0.23
      p.aim = { x: g.x, z: g.z, start: g.time, fire: g.time + delay }
    }
    return hold
  }
  const aim = p.aim
  p.arms.angle = bearing(p, aim)
  if (aim.fire > g.time) return hold
  p.aim = null
  p.next = g.time + 1.15
  if (!clearShot(p, aim, walkable)) return hold
  const hit = distance(g, aim) < (g.drive ? 1.8 : 1.07)
  trace(g, p, aim.x, aim.z, g.drive ? 1.21 : 1.09, hit)
  if (!hit) return hold
  g.hit = g.time
  if (g.drive) {
    const damage = g.gear.wear.motor === 'guard' ? 4 : 9
    g.condition = Math.max(0, g.condition - damage)
    cue(g, '车况 −' + damage)
    if (g.condition > 0) return hold
  }
  const damage = d > 14 ? 10 : 14
  const absorbed = a.vest ? Math.min(a.armor, Math.ceil(damage * 0.8)) : 0
  a.armor -= absorbed
  g.hp = Math.max(0, g.hp - damage + absorbed)
  cue(g, (absorbed ? '护甲 −' + absorbed + ' · ' : '') + '健康 −' + (damage - absorbed))
  return hold
}
