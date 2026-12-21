import { restoreSurvey } from './survey.js'
import { footprint, afflict, counter, family } from './adversary.js'
import { validMemories, availableStop } from './tales.js'
import { sites as journeySites } from './world.js'
import { defaults, kit, validEquipment, eat } from './craft.js'
import { contact } from './motion.js'
import {
  capacity,
  recovered,
  bounds,
  region,
  span,
  width,
  expedition,
  validPack,
  atBridge,
  local,
} from './world.js'
import { barrage, safe, trial, refuge, traverse, stray } from './trials.js'
import { road, foeTypes } from './story.js'
export const clamp = (a, b, c) => Math.max(b, Math.min(c, a))
export const distance = (a, b) => Math.hypot(a.x - b.x, a.d - b.d)
export const current = (s) => road[s.c].steps[s.i]
export const heading = (a, b) => Math.atan2(b.x - a.x, b.d - a.d)
export const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a))
export const shrine = (c) => ({
  x: c === 0 ? 3 : c === 5 ? 4 : c === 7 ? 7 : c % 2 ? -7 : 7,
  d: c === 1 ? 3 : 14,
})
export const power = (s) => Math.floor(s.seals.length / 2) + s.wins
export const maxHp = capacity
export const available = (s) => Math.floor(s.seals.length / 2) - s.gifts.reduce((a, b) => a + b, 0)
export function improve(s, i) {
  if (!Number.isInteger(i) || i < 0 || i > 2 || available(s) <= 0) return false
  s.gifts[i]++
  if (i === 0) heal(s, 8)
  return true
}
export const reach = [4.8, 3.7, 18]
export const skills = ['磐石震击', '信德迎击', '晨光祷告']
export const skillHints = ['震退攻势，恢复体力', '剑盾齐出，抵挡正面攻击', '远距驱散，恢复生命']
export const focus = (b) => b.focus ?? 3
function gain(b, n) {
  b.focus = Math.min(3, focus(b) + n)
}
export function start(turn = false, third = false) {
  return {
    version: 1,
    chart: { path: [], found: [] },
    memories: {},
    look: defaults(),
    kit: kit(),
    pack: expedition(),
    footing: 0,
    c: 0,
    i: 0,
    hp: 100,
    sp: 100,
    x: 0,
    d: 0,
    yaw: 0,
    pitch: 0,
    turn,
    third,
    bag: [0],
    bread: 2,
    leaves: 0,
    seals: [],
    gifts: [0, 0, 0],
    weapon: 0,
    freed: false,
    party: '',
    wins: 0,
    elapsed: 0,
    weatherTime: 0,
    dead: false,
    finished: false,
    battle: null,
    cd: 0,
    guard: 0,
    dash: 0,
    slow: 0,
  }
}
export function decode(raw) {
  const s = JSON.parse(raw)
  if (s?.version === 1) {
    if (s.memories === undefined) s.memories = {}
    if (s.kit === undefined) s.kit = kit()
    if (s.look === undefined) s.look = defaults()
  }
  if (s?.version === 1 && s.pack === undefined) s.pack = expedition()
  if (s?.version === 1 && s.gifts === undefined) s.gifts = [0, 0, 0]
  if (
    s?.version !== 1 ||
    !restoreSurvey(s) ||
    !Number.isInteger(s.c) ||
    !road[s.c] ||
    !Number.isInteger(s.i) ||
    !current(s) ||
    (s.detour !== undefined && (typeof s.detour !== 'boolean' || (s.detour && !trial(s)))) ||
    (s.footing !== undefined &&
      (!Number.isInteger(s.footing) || s.footing < 0 || s.footing > (trial(s)?.points.length || 0))) ||
    ![
      'x',
      'd',
      'hp',
      'sp',
      'yaw',
      'pitch',
      'elapsed',
      'weatherTime',
      'bread',
      'leaves',
      'wins',
      'cd',
      'guard',
      'dash',
      'slow',
    ].every((k) => Number.isFinite(s[k])) ||
    !validPack(s.pack) ||
    !validMemories(s) ||
    (journeySites[s.pack.pin]?.kind === 'tale' && !availableStop(s, journeySites[s.pack.pin])) ||
    !validEquipment(s) ||
    Math.abs(s.x) > width ||
    s.d < bounds(s)[0] ||
    s.d > bounds(s)[1] ||
    (s.battle &&
      (!Number.isInteger(s.battle.intent) ||
        s.battle.intent < 0 ||
        s.battle.intent > 3 ||
        ['bound', 'hushed', 'warned'].some(
          (k) => s.battle[k] !== undefined && typeof s.battle[k] !== 'boolean',
        ) ||
        (s.battle.bound && s.c !== 10) ||
        (s.battle.hushed && (s.c !== 5 || s.i !== 1)))) ||
    (s.battle && region(s) !== s.c) ||
    (s.battle?.challenged !== undefined &&
      (typeof s.battle.challenged !== 'boolean' ||
        (s.battle.challenged && (s.practice || current(s).kind !== 'fiend')))) ||
    (s.battle?.focus !== undefined &&
      (!Number.isInteger(s.battle.focus) || s.battle.focus < 0 || s.battle.focus > 3)) ||
    (s.battle?.windup !== undefined &&
      (!s.battle.windup ||
        s.turn ||
        !Object.hasOwn(contact, s.battle.windup.kind) ||
        !Number.isFinite(s.battle.windup.left) ||
        s.battle.windup.left < 0 ||
        s.battle.windup.left > contact[s.battle.windup.kind])) ||
    (s.battle?.aim && (!Number.isFinite(s.battle.aim.x) || !Number.isFinite(s.battle.aim.d))) ||
    (s.gateTime !== undefined && !Number.isFinite(s.gateTime)) ||
    s.dead ||
    s.hp <= 0 ||
    ![0, 1, 2].includes(s.weapon) ||
    !Array.isArray(s.gifts) ||
    s.gifts.length !== 3 ||
    s.gifts.some((n) => !Number.isInteger(n) || n < 0) ||
    !Array.isArray(s.bag) ||
    !Array.isArray(s.seals) ||
    s.seals.some((n) => !Number.isInteger(n) || n < 0 || n >= road.length) ||
    new Set(s.seals).size !== s.seals.length ||
    available(s) < 0 ||
    s.hp > maxHp(s) ||
    !['', 'friend', 'hope'].includes(s.party) ||
    s.bag.some((n) => !Number.isInteger(n) || n < 0 || n > 6) ||
    (s.battle &&
      (!foeTypes[current(s).kind] ||
        !['hp', 'x', 'd', 'timer', 'round', 'intent'].every((k) => Number.isFinite(s.battle[k]))))
  )
    throw Error('invalid save')
  return s
}
export function face(s, target = current(s)) {
  s.yaw = heading(s, target)
  s.pitch = 0
}
export function heal(s, n) {
  s.hp = Math.min(s.hp + n, maxHp(s))
}
export function hurt(s, n, emit) {
  s.hp = Math.max(0, s.hp - n)
  emit('hurt', n)
  if (!s.hp) {
    s.dead = true
    emit('death')
  }
}
export function takeSeal(s, emit) {
  const c = region(s)
  if (s.seals.includes(c) || distance(local(s), shrine(c)) > 3 || s.battle) return false
  s.seals.push(c)
  s.bread++
  heal(s, 20)
  emit('seal')
  return true
}
export function proceed(s, emit) {
  const q = current(s)
  if (q.effect === 'end') {
    s.finished = true
    emit('end')
    return
  }
  if (s.c === 1 && s.i === 0) s.gateTime = s.weatherTime
  s.detour = false
  s.footing = 0
  if (++s.i === road[s.c].steps.length) {
    s.c++
    s.i = 0
    s.d -= span
    s.weatherTime = s.slow = 0
    heal(s, 30)
    s.sp = 100
    emit('chapter')
  }
  face(s)
  emit('checkpoint')
}
export function resolve(s, emit, wrong = false, confess = false) {
  const q = current(s)
  if (s.finished || s.dead || s.battle || distance(s, q) > 4) return
  if (refuge(s)) return
  if (wrong) {
    if (stray(s)) {
      emit('checkpoint')
      return
    }
    hurt(s, 14, emit)
    return
  }
  const add = (n) => {
    if (!s.bag.includes(n)) s.bag.push(n)
  }
  switch (q.effect) {
    case 'duel': {
      const ready = s.c === 10 && !s.practice && s.memories.sincere === 0
      const challenged = confess && q.kind === 'fiend' && !s.practice
      const type = foeTypes[q.kind]
      s.battle = {
        hp: type.hp,
        x: q.x,
        d: q.d,
        round: 0,
        intent: challenged ? 1 : s.c === 5 ? (s.i === 1 ? 1 : 2) : 0,
        challenged,
        open: ready,
        timer: ready ? 3.6 : 2.3,
        disarmed: false,
        fallen: false,
      }
      s.cd = s.guard = s.dash = 0
      s.sp = 100
      face(s)
      emit('fight')
      return
    }
    case 'oil':
      add(1)
      break
    case 'free':
      s.freed = true
      add(2)
      heal(s, 100)
      emit('free')
      break
    case 'scroll':
      add(3)
      break
    case 'lost':
      s.bag = s.bag.filter((n) => n !== 3)
      break
    case 'armor':
      add(4)
      s.weapon = 1
      s.bread += 2
      emit('armor')
      break
    case 'prayer':
      s.weapon = 2
      break
    case 'leaves':
      s.leaves += 3
      heal(s, 100)
      break
    case 'faithful':
      s.party = 'friend'
      break
    case 'martyr':
      s.party = ''
      emit('martyr')
      break
    case 'hope':
      s.party = 'hope'
      break
    case 'key':
      add(5)
      break
    case 'unlock':
      if (!s.bag.includes(5)) return
      emit('unlock')
      break
    case 'map':
      add(6)
      break
    case 'heal':
    case 'hand':
    case 'home':
      heal(s, 160)
      break
    case 'bread':
      s.bread += 2
      break
    case 'storm':
      s.weatherTime = 34
      break
  }
  proceed(s, emit)
}
export function intent(s) {
  const b = s.battle
  return [0, 1, 2, 3][b.intent]
}
export function enemyHit(s, emit) {
  const b = s.battle,
    range = distance(s, b),
    k = intent(s)
  const hit =
    s.turn ||
    (range < (k === 2 && family(s) === 2 ? 22 : [4.6, 22, 6.6, 7.4][k]) &&
      footprint(s).some((p) => distance(s, p) < p.radius))
  b.warned = false
  if (b.aim || k === 2) emit('detonate', footprint(s))
  delete b.aim
  const watchful = s.c === 10 && !s.practice && s.memories.sincere === 1 && b.round === 0
  const parry = (watchful || s.guard > 0) && k !== 2,
    avoid = s.dash > 0
  emit('enemy', k)
  b.riposte = b.open = false
  if (hit && !avoid && !parry) {
    b.combo = 0
    const damage = Math.max(
      1,
      foeTypes[current(s).kind].power +
        (k === 2 ? 8 : 0) -
        (s.kit.armor ? 3 : 0) -
        (s.kit.socket === 2 ? 2 : 0),
    )
    if (s.party === 'hope' && !b.rescued && s.hp <= damage) {
      b.rescued = true
      heal(s, 38)
      emit('rescue')
    } else hurt(s, damage, emit)
    if (!s.dead) afflict(s)
  } else if (hit && parry && !avoid) {
    // A late catch cancels recovery and exposes the opponent to a riposte.
    b.riposte = !s.turn && !b.ward && s.guard >= 0.61 + 0.06 * s.gifts[1]
    if (b.riposte) s.cd = 0
    gain(b, b.riposte ? 2 : 1)
    emit(b.riposte ? 'perfect' : 'block')
    s.sp = clamp(s.sp + 40, 0, 100)
    b.open = true
  } else {
    if (avoid && hit) gain(b, 1)
    emit('evade')
  }
  b.round++
  const order =
    s.c === 10
      ? [0, 2, 3, 1]
      : current(s).kind === 'shade'
        ? [1, 3, 0, 2]
        : current(s).kind === 'wraith'
          ? [2, 3, 1, 2, 0]
          : [0, 1, 2, 3]
  b.intent = b.challenged
    ? (b.fallen ? [3, 2, 1, 0, 3] : [1, 0, 1, 3, 2])[b.round % 5]
    : order[b.round % order.length]
  b.timer = b.open ? 2.85 : current(s).kind === 'fiend' && b.hp < 110 ? 1.65 : 2.25
  if (s.turn) {
    s.guard = s.dash = 0
    s.sp = Math.min(100, s.sp + 28 + s.gifts[1] * 2)
  }
}
function costFor(w, a) {
  return a === 'skill' ? 0 : (a === 'heavy' ? 35 : 0) + (w === 2 ? 9 : 0)
}
// Live combat samples reach and facing at the moment of contact. Turn
// combat resolves atomically. A save during anticipation retains the action.
export function beginAction(s, a, emit) {
  const b = s.battle
  if (b?.windup) return
  if (!b || s.turn || b.disarmed || !Object.hasOwn(contact, a)) return act(s, a, emit)
  if (s.dead || s.finished || s.cd > 0) return
  if (a === 'skill' && focus(b) < 3) return emit('charging')
  if (s.sp < costFor(s.weapon, a)) return emit('tired')
  b.windup = { kind: a, left: contact[a] }
  emit('windup', a)
}
export function act(s, a, emit, prepared = false) {
  if (s.dead || s.finished) return
  const b = s.battle,
    tactical = b && s.turn
  if (b?.disarmed) {
    if (a === 'strike' || a === 'recover') {
      b.disarmed = false
      b.warned = false
      delete b.aim
      b.timer = 2.3
      if (b.challenged) {
        b.riposte = true
        b.focus = 3
        emit('perfect')
      }
      s.weapon = 1
      s.sp = 100
      emit('armor')
    }
    return
  }
  if (s.cd > 0 && !tactical) return
  if (a === 'soup') {
    if (!eat(s)) return
    emit('heal', 'bread')
    s.cd = 0.3
  } else if (a === 'bread' || a === 'leaves') {
    if (!s[a] || s.hp >= maxHp(s)) return
    s[a]--
    heal(s, a === 'bread' ? 38 : 75)
    emit('heal', a)
    s.cd = 0.3
  } else if (a === 'dash' || a === 'guard') {
    const cost = a === 'dash' ? (tactical ? 18 : 24) : 0
    if (s.sp < cost) {
      emit('tired')
      return
    }
    if (a === 'dash') {
      s.dash = 0.42
      s.cd = 0.6
      s.sp -= cost
    } else {
      if (b) delete b.ward
      s.guard = 0.85 + 0.06 * s.gifts[1]
      s.cd = 0.94
      s.sp = Math.min(100, s.sp + 16)
    }
    emit(a)
  } else if (a === 'strike' || a === 'heavy' || a === 'skill') {
    const big = a === 'heavy',
      special = a === 'skill',
      w = s.weapon,
      cost = costFor(w, a)
    if (special && !b) return
    if (special && focus(b) < 3) return emit('charging')
    if (s.sp < cost) {
      emit('tired')
      return
    }
    s.sp -= cost
    s.cd = (special ? 1 : big ? 0.94 : 0.48) + (w === 2 ? 0.16 : 0) - (prepared ? contact[a] : 0)
    if (!prepared) emit(a, w)
    if (!b) return
    const diff = Math.abs(wrap(s.yaw - heading(s, b)))
    if (
      !tactical &&
      (distance(s, b) > (special ? [6, 4.8, 22][w] : reach[w]) || diff > (w === 2 ? 0.52 : 1.08))
    ) {
      emit('miss')
      return
    }
    const combo = w === 1 && !tactical && s.elapsed - (b.lastSlash ?? -10) < 1.08 ? b.combo || 0 : 0
    if (special) {
      b.focus = 0
      if (w === 0) {
        delete b.aim
        b.timer += 1.45
        b.warned = false
        s.sp = 100
      } else if (w === 1) {
        b.ward = true
        s.guard = Math.max(s.guard, 1.15)
      } else heal(s, 27)
      emit('invoke', w)
    } else gain(b, 1)
    const finisher = combo === 2 && big
    b.combo = w === 1 && !big && !special ? Math.min(2, combo + 1) : 0
    b.lastSlash = s.elapsed
    if (finisher) emit('finishBlow')
    const ghost = s.c === 5
    const multiplier = ghost && w !== 2 ? 0.14 : w === 2 && ghost ? 1.36 : 1
    const damage = Math.round(
      ([14 + (s.kit.staff ? 5 : 0) + (s.kit.socket === 1 ? 3 : 0), 26, 23][w] +
        power(s) * 2 +
        s.gifts[2] * 2) *
        (special ? [2.5, 2.25, 1.95][w] : big ? 1.85 : 1) *
        multiplier *
        counter(s, a) *
        (b.riposte ? 2.18 : b.open ? 1.65 : 1) *
        (finisher ? 1.55 : 1),
    )
    b.hp -= damage
    b.riposte = b.open = false
    emit('hit', damage)
    if (ghost && w !== 2) emit('prayer')
    if (!b.fallen && current(s).kind === 'fiend' && b.hp <= 114) {
      b.hp = Math.max(38, b.hp)
      b.disarmed = b.fallen = true
      emit('fall')
      return
    }
    if (b.hp <= 0) {
      s.battle = null
      s.wins++
      s.sp = 100
      heal(s, 30)
      emit('won')
      if (s.practice) return
      proceed(s, emit)
      return
    }
    if (!tactical && w === 0) b.timer += 0.25
    // In the valley, the shadows retreat after a hit and strike from a new angle.
    if (!tactical && ghost && !b.aim) {
      b.x = clamp(s.x + (b.x <= s.x ? 3.6 : -3.6), -5, 5)
      b.d = clamp(s.d + 4.6, 0, 98)
    }
  } else return
  if (tactical && !(a === 'skill' && s.weapon === 0)) enemyHit(s, emit)
}
export function weather(s) {
  const initial = road[region(s)].weather
  const stage = Math.floor(s.weatherTime / 30) % 6
  if (region(s) === s.c && s.c === 3 && s.i === 1 && s.weatherTime < 30) return '夜雾'
  if (region(s) === s.c && s.detour && s.footing === 2) return '风暴'
  if (region(s) === s.c && s.c === 11 && s.i > 2) return '晨辉'
  if (!stage) return initial
  if (stage > 2) return ['夜雾', '晨辉', '晴光'][stage - 3]
  return stage === 2
    ? '暮色'
    : { 晴光: '暮色', 夕照: '雨幕', 雨幕: '风暴', 风暴: '雨幕', 夜雾: '风暴', 暮色: '晴光', 晨辉: '晴光' }[
        initial
      ]
}
export function peril(s) {
  const { x, d, c } = local(s)
  if (region(s) !== s.c || atBridge(s)) return ''
  if (s.detour && s.footing === 2) return trial(s).hint
  if (safe(s)) return ''
  if (c === 0 && d > 40 && d < 64 && Math.abs(x) > 2.5 && Math.abs(x) < 18) return '泥沼'
  const wave = barrage(s)
  if (
    wave &&
    Math.abs(d - wave.d) < 1.46 &&
    Math.abs(x + 2) < 5.96 &&
    wave.until <= 0 &&
    wave.until > -0.11
  )
    return '飞箭'
  if (c === 3 && d > 80 && d < 91 && Math.abs(x) > 2.3 && Math.abs(x) < 12) return '狮群'
  if (c === 5 && Math.abs(x) > 5 && Math.abs(x) < 16 && Math.min(Math.abs(d - 32), Math.abs(d - 78)) > 2)
    return '深渊'
  if (c === 8 && s.i === 4 && Math.abs(x) > 4 && Math.abs(x) < 8) return '巨人'
  if (c === 11 && (s.i === 2 || s.i === 3) && d > 38 && d < 65) return '河水'
  return ''
}
export function tick(s, dt, input, emit, canWalk = () => true) {
  if (s.dead || s.finished) return
  const b = s.battle
  s.elapsed += dt
  const before = barrage(s)
  s.weatherTime += dt
  if (before && before.until > 0.74 && before.until - dt <= 0.74) emit('arrows')
  if (b && (s.turn || b.disarmed)) return
  for (const k of ['cd', 'dash', 'guard', 'slow']) s[k] = Math.max(0, s[k] - dt)
  const danger = peril(s)
  if (danger && !s.slow && !s.dash) {
    s.slow = 1.35
    emit('danger', danger)
    hurt(s, danger === '河水' ? 6 : 9, emit)
    if (s.dead) return
  }
  const was = region(s)
  const run = input.run && s.sp > 1 && input.f
  let speed = (b?.bound ? 0.58 : 1) * (run ? 9 : s.freed ? 5.7 : 4.65) * (danger ? 0.55 : 1)
  let f = input.f,
    r = input.r
  if (s.dash > 0.14) {
    speed = 16
    if (!f && !r) f = b ? -1 : 1
  }
  const k = (speed * dt) / Math.max(1, Math.hypot(f, r))
  const a = s.yaw,
    x = clamp(s.x + k * (f * Math.sin(a) + r * Math.cos(a)), -width, width)
  const d = clamp(s.d + k * (f * Math.cos(a) - r * Math.sin(a)), ...(b ? [-8, 111] : bounds(s)))
  if (canWalk(x, s.d)) s.x = x
  if (canWalk(s.x, d)) {
    const q = current(s)
    // A closed door cannot be crossed with a dash, even on a slow frame.
    const closed = (q.kind === 'arch' || q.kind === 'lock') && Math.abs(s.x - q.x) < 3
    if (!closed || s.d >= q.d - 0.85 || d < q.d - 0.85) s.d = d
  }
  if (region(s) !== was) emit('border')
  if (region(s) === s.c) traverse(s, dt, emit, canWalk)
  s.sp = clamp(s.sp + dt * (run ? -13 + 0.6 * recovered(s) : s.cd > 0 ? 3 : 19 + s.gifts[1] * 3), 0, 100)
  if (b) {
    const type = foeTypes[current(s).kind],
      dist = distance(b, s)
    if (dist < 1.8) {
      const v = dist > 0.005 ? heading(b, s) : s.yaw + Math.PI
      b.x = s.x - Math.sin(v) * 1.8
      b.d = s.d - Math.cos(v) * 1.8
    } else if (dist > 2.62) {
      const v = Math.min(dist - 2.62, (dist > 9 ? 10 : type.pace) * dt)
      b.x += ((s.x - b.x) * v) / dist
      b.d += ((s.d - b.d) * v) / dist
    }
    if (!b.warned && b.timer <= 1.06) {
      b.warned = true
      emit('foretell', b.intent)
    }
    if (
      !b.aim &&
      (b.intent === 1 || b.intent === 3 || (family(s) === 2 && b.intent === 2)) &&
      b.timer < 0.79
    ) {
      b.aim = { x: s.x, d: s.d }
      emit('charge')
    }
    if (b.intent === 3 && b.aim && b.timer < 0.31) {
      const k = clamp(dt * 6, 0, 1)
      if (dist > 2) {
        b.x += (b.aim.x - b.x) * k
        b.d += (b.aim.d - b.d) * k
      }
    }
    if (b.windup && (b.windup.left -= dt) <= 0) {
      const { kind } = b.windup
      delete b.windup
      act(s, kind, emit, true)
      if (!s.battle || b.disarmed) return
    }
    if ((b.timer -= dt) <= 0) enemyHit(s, emit)
  }
}

// Rehearsals reuse the actual encounters, isolated from campaign progression.
export const encounters = road.flatMap((chapter, c) =>
  chapter.steps.flatMap((q, i) => (q.effect === 'duel' ? [{ c, i, name: q.name }] : [])),
)
export function rehearse(index, turn = false, third = true) {
  const { c, i } = encounters[index]
  const s = Object.assign(start(turn), {
    practice: true,
    third,
    c,
    i,
    weapon: c === 5 ? 2 : 1,
    freed: true,
    bag: [0, 1, 2, 3, 4],
    bread: 3,
    weatherTime: 14,
  })
  const q = current(s)
  s.x = q.x
  s.d = q.d - 3
  resolve(s, () => {})
  return s
}
