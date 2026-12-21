import { frontierArmy, assign, isCarrier, hq, vision, seen } from './frontier.js'
import { active } from './command.js'
import { weatherAt } from './weather.js'
import { setup, strategy } from './strategy.js'
import { initCampaign, stepCampaign } from './campaign.js'
import { chapters } from './chapters.js'
import { height, wet, mobility, width, clamp } from './terrain.js'
export { clamp }
export const troop = {
  carrier: {
    name: '辎重',
    hp: 95,
    range: 0,
    power: 0,
    speed: 4.5,
    count: 6,
    tip: '点田庄或林场，自动往返采集。',
  },
  scout: {
    name: '斥候',
    hp: 73,
    range: 7,
    power: 3.8,
    speed: 5.8,
    count: 8,
    shot: 'dart',
    tip: '快速探索，侦察范围 26。',
  },
  spear: {
    name: '长矛',
    hp: 166,
    range: 4.8,
    power: 6,
    speed: 2.5,
    count: 40,
    tip: '克制战车。坚守时抵御冲锋。',
  },
  guard: {
    name: '盾卫',
    hp: 214,
    range: 4.2,
    power: 5,
    speed: 2.25,
    count: 36,
    tip: '大盾抵挡箭雨。坚守时减伤。',
  },
  bow: {
    name: '弓手',
    hp: 98,
    range: 15,
    power: 7,
    speed: 2.75,
    count: 32,
    tip: '高处射程更远。小心近身战。',
    shot: 'arrow',
  },
  sling: {
    name: '投石',
    hp: 107,
    range: 12,
    power: 6.2,
    speed: 3.4,
    count: 30,
    tip: '机动投石，能猛击重盾。',
    shot: 'stone',
  },
  axe: {
    name: '斧兵',
    hp: 145,
    range: 4.1,
    power: 8,
    speed: 2.9,
    count: 35,
    tip: '劈开盾阵，擅长近身作战。',
  },
  javelin: {
    name: '标枪',
    hp: 132,
    range: 9,
    power: 8,
    speed: 3.15,
    count: 30,
    tip: '中距投矛，近战仍能守住阵线。',
    shot: 'dart',
  },
  cart: {
    name: '战车',
    hp: 170,
    range: 5.4,
    power: 9,
    speed: 5.5,
    count: 5,
    tip: '直线冲锋重击步兵。避开长矛与泥地。',
  },
  torch: {
    name: '持炬',
    hp: 198,
    range: 4.7,
    power: 9,
    speed: 4.1,
    count: 48,
    tip: '贴近营地，火把亮起时震慑近敌。',
  },
}
export const flag = (s) => ({ x: s ? 31 : -31, z: 0 })
export const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
export const ranks = [
  [
    ['spear', 'guard', 'javelin', 'bow', 'sling', 'spear'],
    ['cart', 'guard', 'cart', 'bow', 'axe', 'javelin'],
  ],
  [
    ['torch', 'torch', 'torch'],
    ['spear', 'guard', 'bow', 'axe', 'javelin'],
  ],
  [
    ['sling', 'spear', 'guard', 'bow', 'javelin', 'axe'],
    ['guard', 'guard', 'spear', 'bow', 'axe', 'sling'],
  ],
]
function contingent(id, s, kind, x, z) {
  const cfg = troop[kind]
  return {
    ...cfg,
    id,
    s,
    kind,
    x,
    z,
    max: cfg.hp,
    angle: s ? Math.PI : 0,
    walk: 0,
    charge: 0,
    stun: 0,
    retreat: 0,
    cool: 0,
    order: null,
    attackTime: -9,
    hit: -9,
    death: null,
  }
}
function reinforce(g, s, kind, x, z) {
  const u = contingent(g.units.length, s, kind, x, z)
  u.order = { type: 'hold' }
  g.units.push(u)
  effect(g, 'rally', u)
  return u
}
export function create(side = 0, rng = Math.random, chapter = 0, options = null) {
  const skirmish = options?.frontier ? frontierArmy() : options?.skirmish
  const units = []
  for (const [s, kinds] of (skirmish || chapters[chapter].ranks || ranks[chapter]).entries())
    for (const [i, kind] of kinds.entries()) {
      const dir = s ? -1 : 1
      let x = -dir * (i < 3 ? 18 : 27),
        z = [-13, 0, 13, -7, 5, 16][i]
      if (!skirmish && chapter === 1) {
        x = s ? 8 + (i % 2) * 7 : -20 + Math.abs(i - 1) * 8
        z = s ? (i - 2) * 6 : (i - 1) * 17
      }
      if (!skirmish && chapter === 26 && !s) {
        x = i < 3 ? -4 : -10
        z = [-9, 0, 9, -6, 5, 14][i]
      }
      if (!skirmish && chapter === 2) {
        x = -dir * [14, 22, 19, 27, 26, 24][i]
        z = [0, -8, 6, -16, 15, 0][i]
      }
      const u = contingent(units.length, s, kind, x, z)
      u.cool = i * 0.08
      if (!skirmish && chapter === 1) {
        if (!s) {
          u.name = ['左翼', '基甸', '右翼'][i]
          u.order = { type: 'move', x: i === 1 ? 1 : 8, z: (i - 1) * 16 }
        } else u.order = { type: 'hold' }
      }
      if (!skirmish && chapter === 2 && !i) {
        Object.assign(
          u,
          s
            ? { name: '歌利亚', power: 49, speed: 4.8, range: 3.6 }
            : { name: '大卫', stones: 5, power: 245, speed: 4.3, range: 12 },
        )
        u.hero = true
        u.count = 1
      }
      units.push(u)
    }
  const g = {
    chapter,
    side,
    units,
    time: 0,
    storm: chapter === 0 ? 13 + rng() * 8 : Infinity,
    flood: 0,
    horn: 7,
    signal: false,
    winner: null,
    arrows: [],
    capture: [0, 0],
    skirmish,
    duel: !skirmish && chapter === 2,
    events: [],
    effects: [],
    fervor: [0, 0],
    ability: [0, 0],
  }
  if (options) setup(g, options)
  if (skirmish) {
    g.events.push({
      id: 0,
      title: g.frontier ? '拓营争霸' : '自由遭遇战',
      desc: g.frontier ? '辎重已出发，建造兵营并派斥候探路。' : '攻占田庄和林场，开设兵营并扩军。',
      quote: '',
      ref: '',
      time: 0,
    })
  } else {
    if (chapter >= 3) initCampaign(g)
    event(g, 0)
  }
  return g
}
function event(g, id, detail) {
  const [title, desc, quote, ref] = chapters[g.chapter].events[id]
  g.events.push({ id, title, desc: detail || desc, quote, ref, time: g.time })
}
function effect(g, kind, u) {
  g.effects.push({
    kind,
    x: u.x,
    z: u.z,
    time: g.time,
    angle: u.angle || 0,
    id: u.structure ? -1 : u.id,
  })
}
function hurt(g, v, power, kind) {
  if (v.hp <= 0) return
  if (!v.structure && !g.duel) power *= (active(g, v.s, 'screen') ? 0.6 : 1) * (v.shield > g.time ? 0.7 : 1)
  v.hp = Math.max(
    0,
    v.hp - power * (v.order?.type === 'hold' && ['guard', 'spear'].includes(v.kind) ? 0.77 : 1),
  )
  v.hit = g.time
  effect(g, kind, v)
  if (!v.hp) {
    v.death = g.time
    effect(g, 'fall', v)
  }
}
export function command(g, ids, order) {
  if (g.winner !== null) return
  const army = g.units.filter(
    (u) => u.s === g.side && u.hp > 0 && ids.includes(u.id) && (!g.duel || u.hero),
  )
  // Put ranged units behind the first rank. Flank columns and wedges turn toward their destination.
  if (order?.type === 'move') army.sort((a, b) => (a.shot ? 1 : 0) - (b.shot ? 1 : 0))
  const n = army.length
  const center = army.reduce((p, u) => ({ x: p.x + u.x / n, z: p.z + u.z / n }), { x: 0, z: 0 })
  army.forEach((u, i) => {
    if (isCarrier(u)) {
      if (order?.type === 'gather') {
        assign(g, u, g.sites[order.id])
        return
      }
      if (!order || !['move', 'hold'].includes(order.type) || order.raid) return
      u.resource = null
    } else if (order?.type === 'gather') return
    const append = order?.append && u.order?.type === 'move'
    if (!append) u.route = []
    if (order?.type !== 'move') {
      u.order = order
      return
    }
    if (order.raid) {
      const a = (i * Math.PI * 2) / army.length
      u.order = { type: 'move', x: order.x + 4 * Math.cos(a), z: order.z + 4 * Math.sin(a), raid: true }
      return
    }
    const columns =
      g.formation === 'column' ? 2 : g.formation === 'wedge' ? 1 : Math.min(5, Math.ceil(n / 2) + 1)
    const row = Math.floor(i / columns),
      len = Math.min(columns, n - row * columns)
    const wedge = g.formation === 'wedge'
    const back = wedge ? Math.ceil(i / 2) * 4.4 : row * 5.6
    const wing = wedge ? Math.ceil(i / 2) * (i % 2 ? -3.8 : 3.8) : ((i % columns) - (len - 1) / 2) * 5.8
    const angle = Math.atan2(order.z - center.z, order.x - center.x)
    const next = {
      type: 'move',
      x: clamp(order.x - back * Math.cos(angle) - wing * Math.sin(angle), -36, 36),
      z: clamp(order.z - back * Math.sin(angle) + wing * Math.cos(angle), -20, 20),
      fight: !!order.fight,
    }
    if (append) {
      if (u.route.length < 12) u.route.push(next)
    } else u.order = next
  })
}
export function rally(g, s = g.side) {
  if (g.ability[s] > g.time || g.duel || g.winner !== null) return false
  g.ability[s] = g.time + 27
  g.fervor[s] = g.time + 7
  for (const u of g.units.filter((u) => u.s === s && u.hp > 0)) {
    u.stun *= 0.4
    u.retreat = 0
    effect(g, 'rally', u)
  }
  return true
}
export function blowHorn(g) {
  if (g.chapter !== 1 || g.side || g.signal || g.time < 2 || g.time >= g.horn || g.winner !== null)
    return false
  g.horn = g.time
  return true
}
// The defender can break the sling's predicted line while the stone is airborne.
export function dodge(g) {
  const a = g.arrows.find((a) => a.hero)
  if (!g.duel || g.side !== 1 || !a || a.dodged) return false
  const u = a.v
  const dir = u.z > 0 ? -1 : 1
  u.order = { type: 'move', x: u.x - 2, z: u.z + dir * 4.6 }
  a.dodged = true
  u.sprint = g.time + 1.5
  return true
}
function story(g, living, dt) {
  if (g.chapter >= 3) {
    stepCampaign(g, dt, { event, effect, hurt })
    return
  }
  const t = g.time - g.storm
  g.flood = clamp(Math.min(t / 5, (34 - t) / 8), 0, 1)
  if (!g.chapter) {
    if (t >= 0 && !g.signal) {
      g.signal = true
      event(g, 1)
    }
    if (t >= 5 && g.events.length === 2) {
      event(g, 2)
      for (const u of living)
        if (wet(0, u.x, u.z) < width(0, 1) + 2) {
          const cart = u.kind === 'cart'
          u.stun = cart ? 5 : 1.4
          hurt(g, u, cart ? 39 : 8, 'splash')
        }
    }
  }
  if (g.chapter === 1) {
    if (g.time >= g.horn && !g.signal) {
      g.signal = true
      event(g, 1)
      for (const u of living) {
        if (!u.s) {
          effect(g, 'fire', u)
          if (u.order?.type === 'move') u.order = null
          continue
        }
        if (u.order?.type === 'hold') u.order = null
        const nearby = living.filter((v) => !v.s && distance(v, u) < 13).length
        if (nearby) {
          u.stun = 3.5
          u.panic = true
          hurt(g, u, u.max * (nearby > 1 ? 0.46 : 0.29), 'hit')
        }
      }
    }
    if (g.time >= g.horn + 4 && g.events.length === 2) {
      event(g, 2, living.some((u) => u.panic) ? null : '米甸军避开了火把，尚能维持阵线。')
      for (const u of living)
        if (u.panic) {
          u.retreat = 3
          if (living.some((v) => v !== u && v.s === 1 && distance(v, u) < 9)) hurt(g, u, 25, 'hit')
        }
    }
  }
  if (g.duel) {
    if (g.time >= 3 && g.events.length === 1) {
      event(g, 1)
      g.signal = true
    }
    const lost = g.units.find((u) => u.hero && !u.hp)
    if (lost || g.time >= 18) {
      g.duel = false
      g.units[0].power = 7
      g.units.find((u) => u.hero && u.s).power = 11
      event(g, 2, lost ? lost.name + '倒下，部众溃退。两军开始交锋。' : '勇士未分胜负，双方主力开始交锋。')
      if (!lost || !lost.s) {
        g.events.at(-1).quote = '因为争战的胜败全在乎耶和华。'
        g.events.at(-1).ref = '撒母耳记上 17:47'
      }
      if (lost)
        for (const u of living.filter((u) => u.s === lost.s)) {
          u.retreat = 3
          hurt(g, u, u.max * 0.23, 'hit')
        }
    }
  }
}
function strike(g, u, v, d) {
  const shot = u.shot && (!u.hero || u.stones > 0) && d > 3.4
  u.cool = shot ? (u.hero ? 2.5 : u.kind === 'javelin' ? 1.62 : 1.38) : 1.13
  if (shot && u.quiver > g.time) u.cool /= 1.5
  u.attackTime = g.time
  u.firing = !!shot
  const counter = u.hero
    ? 1
    : u.kind === 'spear' && v.kind === 'cart'
      ? 1.88
      : v.kind === 'guard'
        ? { bow: 0.45, axe: 1.56, sling: 1.32 }[u.kind] || 1
        : 1
  // A flank is exposed only if its defender is facing away from the attacker.
  const back = (v.x - u.x) * Math.cos(v.angle || 0) - (v.z - u.z) * Math.sin(v.angle || 0) > d * 0.52
  const flank = g.stores && !v.structure && !u.hero && !shot && back
  const highGround =
    g.stores && !u.hero
      ? clamp((height(g.chapter, u.x, u.z) - height(g.chapter, v.x, v.z)) * 0.09, -0.24, 0.32)
      : 0
  const charge = u.kind === 'cart' && u.charge > 6
  const power =
    (u.hero && !u.s && !shot ? 5 : u.power) *
    counter *
    (shot ? (active(g, u.s, 'volley') ? 1.2 : 1) : active(g, u.s, 'ambush') ? 1.4 : 1) *
    (1 + highGround) *
    (flank ? 1.38 : 1) *
    (u.shot && !shot && !u.hero && u.kind !== 'javelin' ? 0.48 : 1) *
    (u.kind === 'cart' && wet(g.chapter, u.x, u.z) < 5 ? 1 - 0.69 * g.flood : 1) *
    (0.55 + (0.45 * u.hp) / u.max) *
    (g.time < g.fervor[u.s] ? 1.35 : 1)
  if (shot) {
    const predict = u.hero && g.duel && v.order?.type !== 'hold' ? 4.75 : 0
    g.arrows.push({
      x: u.x,
      z: u.z,
      v,
      time: g.time,
      duration: u.hero ? 1.12 : 0.4 + d * 0.033,
      power,
      shot: u.shot,
      hero: u.hero,
      aim: u.hero ? { x: v.x + Math.cos(v.angle) * predict, z: v.z - Math.sin(v.angle) * predict } : null,
    })
    if (u.hero && --u.stones === 0) {
      u.range = 3.5
      u.power = 5
    }
  } else {
    if (charge && v.kind === 'spear') hurt(g, u, 16, 'hit')
    hurt(g, v, power * (charge && v.kind !== 'spear' ? 2.2 : 1), 'hit')
  }
  u.charge = 0
}
export function tick(g, dt) {
  if (g.winner !== null) return
  g.time += dt
  const living = g.units.filter((u) => u.hp > 0)
  g.effects = g.effects.filter((e) => g.time - e.time < 1.4)
  if (!g.skirmish) story(g, living, dt)
  if (g.winner !== null) return
  if (g.stores) strategy(g, dt, living, reinforce, rally)
  const weather = weatherAt(g)
  const sight = g.frontier && [vision(g, 0), vision(g, 1)]
  for (const u of living) {
    u.moving = false
    if (!u.hp || (g.duel && !u.hero)) continue
    u.cool -= dt
    u.stun = Math.max(0, u.stun - dt)
    u.retreat = Math.max(0, u.retreat - dt)
    if (u.stun > 0) continue
    const enemies = living.filter(
      (v) => v.hp > 0 && v.s !== u.s && (!g.duel || v.hero) && (!sight || seen(sight[u.s], v)),
    )
    if (!enemies.length && !g.frontier) continue
    const threatened =
      u.s !== g.side &&
      !g.duel &&
      distance(u, flag(u.s)) < 21 &&
      enemies.some((v) => distance(v, flag(u.s)) < 11)
    const order = threatened ? null : u.order
    const locked = order?.type === 'attack' && enemies.find((v) => v.id === order.id)
    const siege = order?.type === 'siege' && g.sites?.[order.id]
    const structure = siege?.hp && siege.structure && siege.s !== u.s ? siege : null
    const priority = threatened ? flag(u.s) : u
    const nearest = enemies.reduce(
      (a, b) => (a && distance(priority, a) < distance(priority, b) ? a : b),
      null,
    )
    const works =
      g.frontier &&
      g.sites
        .filter((p) => p.structure && p.hp && p.s !== u.s && seen(sight[u.s], p))
        .sort((a, b) => distance(a, u) - distance(b, u))[0]
    const target =
      structure ||
      locked ||
      (nearest && distance(u, nearest) < u.range + 4 ? nearest : works || nearest) ||
      hq(g, 1 - u.s)
    if (isCarrier(u) && order?.type !== 'move') continue
    const d = distance(u, target)
    const ground = height(g.chapter, u.x, u.z)
    u.bonus =
      u.shot && !u.hero
        ? clamp(
            (ground - height(g.chapter, target.x, target.z)) * (g.stores ? 1.2 : 0.87),
            -2.2,
            g.stores ? 5 : 4,
          )
        : 0
    const range =
      (u.range + u.bonus) * (u.shot && !u.hero ? weather.range : 1) +
      (u.shot && active(g, u.s, 'volley') ? 3 : 0)
    const move = order?.type === 'move' && (isCarrier(u) || !order.fight || d > range)
    const closing = g.duel && g.time < 3
    const ambush = !g.skirmish && g.chapter === 1 && !g.signal && u.s && order?.type === 'hold'
    if (!u.retreat && !move && d <= range && !closing && (!ambush || d < 6)) {
      u.angle = Math.atan2(u.z - target.z, target.x - u.x)
      if (u.cool <= 0) strike(g, u, target, d)
    } else if (u.retreat || move || order?.type !== 'hold') {
      const goal = u.retreat ? flag(u.s) : move ? order : target
      const dist = distance(u, goal)
      if (dist < (g.stores ? 1.35 : 0.38)) {
        u.order = u.route?.shift() || (order?.raid || (move && g.stores) ? { type: 'hold' } : null)
        continue
      }
      const dx = (goal.x - u.x) / dist,
        dz = (goal.z - u.z) / dist
      const speed =
        u.speed *
        (g.duel ? 1 : weather.speed) *
        (active(g, u.s, 'march') ? 1.5 : 1) *
        (g.chapter === 26 && u.x < -12 && u.x > -27 && Math.abs(u.z) > 4 ? 0.24 : 1) *
        (u.sprint > g.time ? 1.95 : 1) *
        mobility(g.chapter, u.x, u.z, dx, dz, u.kind, g.flood) *
        (closing ? 0.37 : 1) *
        (!g.skirmish && !g.chapter && !u.s && g.time < 7 ? 1.14 : 1) *
        (g.time < g.fervor[u.s] ? 1.25 : 1)
      const step = Math.min(speed * dt, dist)
      u.angle = Math.atan2(-dz, dx)
      u.x += step * dx
      u.z += step * dz
      u.walk += step
      u.charge += step
      u.moving = true
    }
    for (const v of living) {
      const a = distance(u, v)
      const gap = isCarrier(u) || isCarrier(v) ? 2.1 : u.s === v.s ? 5.4 : 3.55
      if (a < gap && a > 0.01) {
        const push = ((gap - a) * dt * 1.2) / a
        u.x += (u.x - v.x) * push
        u.z += (u.z - v.z) * push
      }
    }
    u.x = clamp(u.x, -37, 37)
    u.z = clamp(u.z, -21, 21)
  }
  g.arrows = g.arrows.filter((a) => {
    if (g.time - a.time < a.duration) return true
    if (a.aim && distance(a.aim, a.v) > 2.2) return false
    hurt(g, a.v, a.power, 'hit')
    return false
  })
  if (g.frontier) {
    for (const s of [0, 1])
      if (hq(g, s).hp <= 0) {
        g.winner = 1 - s
        g.result = '攻破大营'
        break
      }
    return
  }
  if (g.chapter === 26 && !g.skirmish) {
    if (!g.units.some((u) => u.hp && !u.s)) {
      g.winner = 1
      g.result = '岸防溃散'
    }
    return
  }
  for (const s of [0, 1]) {
    const near = living.filter((u) => u.hp && distance(u, flag(1 - s)) < 6)
    g.capture[s] = clamp(g.capture[s] + (near.length && near.every((u) => u.s === s) ? dt : -dt), 0, 8)
    if (g.capture[s] >= 8 || !g.units.some((u) => u.hp && u.s !== s)) {
      g.winner = s
      break
    }
  }
}
