import { chapters } from './chapters.js'
export const troop = {
  spear: { name: '长矛队', hp: 150, range: 3.8, power: 5.5, speed: 3.2 },
  bow: { name: '弓手', hp: 86, range: 15, power: 5.9, speed: 3.6 },
  cart: { name: '战车', hp: 136, range: 4.3, power: 9, speed: 6.5 },
  guard: { name: '盾卫', hp: 192, range: 3.4, power: 5, speed: 2.9 },
}
export const river = (z) => 2 + 3.1 * Math.sin(z * 0.17) + 1.8 * Math.sin(z * 0.29)
export const wet = (x, z) => Math.abs(x - river(z))
export const height = (x, z) =>
  0.45 * Math.sin(x * 0.29 + z * 0.19) +
  0.22 * Math.cos(z * 0.42) +
  6 * Math.exp(-((x + 34) ** 2 + (z + 3) ** 2) / 245) +
  2.1 * Math.exp(-((x - 27) ** 2 + (z - 15) ** 2) / 117) -
  1.3 * Math.exp(-(wet(x, z) ** 2) / 12)
export const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
export const clamp = (x, l, r) => Math.max(l, Math.min(x, r))
export function create(side = 0, rng = Math.random, chapter = 0) {
  const armies = [
    ['spear', 'guard', 'bow', 'spear', 'bow'],
    ['cart', 'guard', 'bow', 'cart', 'spear'],
  ]
  if (chapter === 1)
    armies.splice(0, 2, ['spear', 'guard', 'spear'], ['spear', 'guard', 'bow', 'guard', 'spear'])
  if (chapter === 2)
    armies.splice(0, 2, ['bow', 'spear', 'bow', 'guard'], ['guard', 'guard', 'bow', 'spear'])
  let serial = 0
  const units = armies.flatMap((kinds, s) =>
    kinds.map((kind, i) => {
      const dir = s ? -1 : 1,
        x = -dir * (kind === 'bow' ? 27 : 18),
        z = [-12, 0, 8, 13, -7][i]
      return {
        id: serial++,
        s,
        kind,
        ...troop[kind],
        max: troop[kind].hp,
        x,
        z,
        angle: s ? Math.PI : 0,
        cool: i * 0.14,
        walk: 0,
        order: null,
        stun: 0,
      }
    }),
  )
  if (chapter === 1) {
    units.forEach((u) => {
      if (u.s) {
        u.x = 18 + (u.id % 2) * 6
        u.z = (u.id - 5) * 4
        u.order = { type: 'hold' }
      } else {
        u.x = -13
        u.z = (u.id - 1) * 13
        u.speed = 4.5
        u.order = { type: 'move', x: 12, z: u.z * 0.67 }
      }
    })
  }
  if (chapter === 2) {
    for (const u of units) {
      u.x = u.s ? 25 : -25
      u.z = ((u.id % 4) - 2) * 8
    }
    Object.assign(units[0], {
      hero: true,
      stones: 5,
      name: '大卫',
      x: -14,
      z: 0,
      range: 12,
      power: 230,
      speed: 5.4,
      cool: 0,
    })
    Object.assign(units[4], { hero: true, name: '歌利亚', x: 14, z: 0, power: 52, speed: 5.1 })
  }
  return {
    chapter,
    side,
    units,
    time: 0,
    storm: chapter ? Infinity : 13 + rng() * 10,
    flood: 0,
    signal: false,
    winner: null,
    arrows: [],
    capture: [0, 0],
    message: chapters[chapter].event,
    messageUntil: 5,
    duel: chapter === 2,
  }
}
export const flag = (s) => ({ x: s ? 31 : -31, z: 0 })
export function command(g, ids, order) {
  const army = g.units.filter((u) => u.s === g.side && u.hp > 0 && ids.includes(u.id))
  army.forEach((u, i) => {
    u.order =
      order?.type === 'move'
        ? {
            ...order,
            x: clamp(order.x, -36, 36),
            z: clamp(order.z + (i - (army.length - 1) / 2) * 5, -19, 19),
          }
        : order
  })
}
export function tick(g, dt) {
  if (g.winner !== null) return
  g.time += dt
  const t = g.time - g.storm
  g.flood = clamp(Math.min(t / 6, (38 - t) / 8), 0, 1)
  const living = g.units.filter((u) => u.hp > 0)
  if (t >= 0 && !g.signal) {
    g.signal = true
    g.message = '基顺河涨水 · 浅滩变泥，战车减速。高地弓手占优。'
    g.messageUntil = g.time + 7
  }
  if (g.chapter === 1 && !g.signal && g.time > 7) {
    g.signal = true
    g.message = '三队吹角，火把照亮营地！靠近火把的米甸人陷入惊乱。'
    g.messageUntil = g.time + 6
    for (const u of living.filter((a) => a.s)) {
      if (living.some((a) => !a.s && distance(a, u) < 14)) {
        u.stun = 6
        u.hp *= 0.46
      }
      if (u.order?.type === 'hold') u.order = null
    }
  }
  if (
    g.duel &&
    (!living.some((u) => u.hero && u.s === 0) || !living.some((u) => u.hero && u.s === 1) || g.time > 18)
  ) {
    g.duel = false
    g.units[0].power = 7
    const lost = g.units.find((u) => u.hero && u.hp <= 0)
    g.message = lost ? lost.name + '倒下了！其余部队士气动摇。' : '两军加入战场！'
    g.messageUntil = g.time + 6
    if (lost)
      for (const u of living.filter((a) => a.s === lost.s)) {
        u.hp *= 0.65
        u.stun = 3
      }
  }
  for (const u of living) {
    if (g.duel && !u.hero) continue
    const enemies = living
      .filter((v) => v.s !== u.s && (!g.duel || v.hero))
      .sort((a, b) => distance(u, a) - distance(u, b))
    const close = enemies[0]
    if (!close) continue
    const order = u.order
    const locked = order?.type === 'attack' ? enemies.find((v) => v.id === order.id) : null
    const move = order?.type === 'move'
    const target = locked || close
    const d = distance(u, target)
    const ground = height(u.x, u.z),
      mud = wet(u.x, u.z) < 6
    const range =
      u.range + (u.kind === 'bow' ? clamp((ground - height(target.x, target.z)) * 0.95, -2, 4) : 0)
    u.cool -= dt
    u.stun -= dt
    if (u.stun > 0) continue
    u.fighting = false
    if (!move && d <= range) {
      u.angle = Math.atan2(u.z - target.z, target.x - u.x)
      u.fighting = true
      if (u.cool <= 0) {
        u.cool = u.kind === 'bow' ? 1.4 : 1.05
        const bonus = u.hero
          ? 1
          : u.kind === 'spear' && target.kind === 'cart'
            ? 1.85
            : target.kind === 'guard' && u.kind === 'bow'
              ? 0.57
              : 1
        const power =
          u.power *
          bonus *
          (u.kind === 'cart' && mud ? 1 - 0.65 * g.flood : 1) *
          (0.55 + (0.45 * u.hp) / u.max)
        if (u.kind === 'bow' && u.range > 4) {
          // Lead the champion on his current heading. A change of direction can evade a stone.
          const predict = u.hero && g.duel && target.order?.type !== 'hold' ? 2.6 : 0
          const aim = u.hero
            ? {
                x: target.x + Math.cos(target.angle) * predict,
                z: target.z - Math.sin(target.angle) * predict,
              }
            : null
          g.arrows.push({ x: u.x, z: u.z, v: target, age: 0, power, aim })
          if (u.hero && --u.stones === 0) {
            u.range = 3.5
            u.power = 5
          }
        } else {
          target.hp -= power
          target.hit = g.time
        }
      }
    } else if (move || order?.type !== 'hold') {
      const goal = move ? order : target
      const dist = distance(u, goal)
      if (dist < 0.35) {
        u.order = null
        continue
      }
      const speed = u.speed * (mud ? (u.kind === 'cart' ? 1 - 0.9 * g.flood : 0.86 - 0.28 * g.flood) : 1)
      const s = Math.min(speed * dt, dist)
      u.angle = Math.atan2(u.z - goal.z, goal.x - u.x)
      u.x += s * Math.cos(u.angle)
      u.z -= s * Math.sin(u.angle)
      u.walk += s
    }
    for (const v of living) {
      const a = distance(u, v)
      if (v !== u && a < 4 && a > 0.01) {
        const push = ((4 - a) * dt * 1.65) / a
        u.x += (u.x - v.x) * push
        u.z += (u.z - v.z) * push
      }
    }
    u.x = clamp(u.x, -37, 37)
    u.z = clamp(u.z, -21, 21)
  }
  g.arrows = g.arrows.filter((a) => {
    a.age += dt
    if (a.age < 0.62) return true
    if (a.aim && distance(a.aim, a.v) > 2.8) return false
    a.v.hp -= a.power
    a.v.hit = g.time
    return false
  })
  for (const s of [0, 1]) {
    const near = living.filter((u) => u.hp > 0 && distance(u, flag(1 - s)) < 6)
    g.capture[s] = clamp(g.capture[s] + (near.length && near.every((u) => u.s === s) ? dt : -dt), 0, 8)
    if (g.capture[s] >= 8 || !g.units.some((u) => u.hp > 0 && u.s !== s)) g.winner = s
  }
}
