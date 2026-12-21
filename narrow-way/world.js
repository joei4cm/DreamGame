import { allStops, availableStop, done, unfinished } from './tales.js'
import { road } from './story.js'

// Saves and the story keep coordinates relative to the CURRENT STORY chapter.
// Adding c*span recovers the absolute northing even while retracing the road.
export const span = 144,
  edge = 128,
  width = 54
export const region = (s, d = s.d) =>
  Math.min(road.length - 1, Math.max(0, s.c + Math.floor((d + span - edge) / span)))
export const offset = (s, c) => span * (c - s.c)
export const locate = (s, p) => ({ ...p, d: p.d + offset(s, p.c) })
export const local = (s) => {
  const c = region(s)
  if (c === s.c) return s
  return {
    ...s,
    source: s,
    c,
    d: s.d - offset(s, c),
    i: c < s.c ? road[c].steps.length : -1,
    footing: 0,
    detour: false,
  }
}
export const bounds = (s) => [-14 - s.c * span, 104 + (road.length - 1 - s.c) * span]
export const west = (c, d) => -31 + 7 * Math.sin((d + span * c) * 0.064)
export const east = (c, d) => 30 + 9 * Math.cos((d + span * c) * 0.059)
export const dyes = [
  ['原色', null],
  ['茜草红', 0xa3392b],
  ['靛青', 0x194f7f],
  ['木犀黄', 0xb37925],
  ['鼠尾草绿', 0x326754],
  ['浆果紫', 0x65345b],
]
const validDye = (i) => Number.isInteger(i) && i >= 0 && i < dyes.length
export const names = {
  dye: '染制披风',
  vine: '采摘葡萄',
  ore: '采集露矿',
  spring: '饮用泉水',
  bench: '长椅小憩',
  wood: '拾取木料',
  herb: '采集药草',
  grain: '收取麦穗',
  oven: '面包炉',
  bell: '敲响铜钟',
  chest: '旅人遗物',
  camp: '营火',
  bridge: '修复栈桥',
  mill: '风车磨坊',
  fruit: '摘取野果',
}
export const symbols = {
  dye: '◈',
  vine: '✿',
  tale: '✧',
  ore: '◆',
  spring: '◉',
  bench: '☽',
  wood: 'Ⅱ',
  herb: '✤',
  grain: '♧',
  oven: '♨',
  bell: '♢',
  chest: '✦',
  camp: '△',
  bridge: '≋',
  mill: '✣',
  fruit: '●',
}
export const sites = []
function add(c, kind, x, d) {
  sites.push({ c, kind, x, d, id: sites.length, name: names[kind] })
}
// Each district has a different supply mix. Both sides of the road connect
// to a continuous pair of trails beyond the valley, market and fortress.
for (let c = 0; c < road.length; c++) {
  const side = c % 2 ? -1 : 1
  const camp = [
    [6, 31],
    [-12, 35],
    [13, 56],
    [-10, 38],
    [5, 58],
    [-3, 71],
    [8, 32],
    [-10, 49],
    [5, 67],
    [5, 72],
    [14, 49],
    [-11, 24],
  ][c]
  add(c, 'camp', ...camp)
  add(
    c,
    'wood',
    ...[
      [3.33, 2.9],
      [8, 28],
      [-9, 12],
      [7, 49],
      [-5, 26],
      [4, 19],
      [-8, 25],
      [4, 70],
      [-5, 15],
      [-5, 34],
      [-7, 51],
      [6, 23],
    ][c],
  )
  const b = [36, 64, 12, 42, 76, 26, 53, 98, 61, 25, 82, 34][c]
  const v = [78, 35, 70, 90, 19, 95, 48, 32, 67, 57, 52, 76][c]
  const flip = [2, 3, 6, 7, 9, 11].includes(c)
  add(c, 'bell', flip ? Math.max(27, east(c, b)) : Math.min(-27, west(c, b)), b)
  add(c, 'chest', flip ? Math.min(-28, west(c, v)) : Math.max(c === 0 ? 25 : 28, east(c, v)), v)
  if (c !== 0) add(c, c % 2 ? 'herb' : 'grain', side > 0 ? east(c, 31) : west(c, 82), side > 0 ? 31 : 82)
  if (c % 3 === 0) add(c, 'mill', west(c, 67), 67)
  if ([1, 3, 6, 9, 11].includes(c)) add(c, 'oven', east(c, 100), 100)
}
add(0, 'fruit', -3.17, 8.12)
add(0, 'grain', -13, 33)
add(0, 'herb', 15, 28)
add(0, 'bridge', 12, 39)
add(0, 'wood', -8, 26)
add(0, 'oven', -3.97, 1)
for (const [c, area] of road.entries()) {
  for (const q of area.steps) {
    if (q.kind === 'spring' || q.kind === 'bench') add(c, q.kind, q.x, q.d)
  }
}
// Append only. Older saves store numeric site IDs.
for (const [c, x, d] of [
  [0, 3, 8],
  [0, -6, 27],
  [1, 9, 19],
  [2, 6, 51],
  [3, -6, 32],
  [4, 8, 57],
  [5, -6, 70],
  [6, 3, 29],
  [7, -4, 44],
  [8, 6, 63],
  [9, 9, 67],
  [10, 10, 43],
  [11, -6, 22],
])
  add(c, 'ore', x, d)
export const bridge = sites.find((p) => p.kind === 'bridge')
// Append after the original site IDs so old pins and collected items remain valid.
for (const encounter of allStops) sites.push({ ...encounter, id: sites.length })
// The water here is drawn from the well built by scenery.js.
add(0, 'spring', -8, -10)
add(0, 'dye', 8, -10)
add(6, 'dye', -8, 17)
for (const [c, x, d] of [
  [1, 10, 43],
  [7, -6, 55],
  [11, 8, 17],
])
  add(c, 'vine', x, d)
export const inDistrict = road.map((_, i) => sites.filter((p) => p.c === i))
export const supplies = ['wood', 'herb', 'grain', 'flour']
export function expedition() {
  return { wood: 0, herb: 0, grain: 0, flour: 0, used: [], pin: null, quiet: false }
}
export function waypoint(c, u, v) {
  return {
    c,
    x: Math.min(52, Math.max(-52, u * 108 - 54)),
    d: Math.min(c === 11 ? 104 : 126, Math.max(-14, 128 - 144 * v)),
  }
}
function validPoint(p) {
  return (
    p == null ||
    (Number.isInteger(p.c) &&
      road[p.c] &&
      Number.isFinite(p.x) &&
      Math.abs(p.x) <= 52 &&
      Number.isFinite(p.d) &&
      p.d >= -14 &&
      p.d <= (p.c === 11 ? 104 : 126))
  )
}
export function validPack(pack) {
  return (
    !!pack &&
    validPoint(pack.point) &&
    (pack.dye === undefined || validDye(pack.dye)) &&
    supplies.every((k) => Number.isInteger(pack[k]) && pack[k] >= 0 && pack[k] <= 100) &&
    Array.isArray(pack.used) &&
    new Set(pack.used).size === pack.used.length &&
    pack.used.every((i) => Number.isInteger(i) && sites[i] && sites[i].kind !== 'tale') &&
    (pack.pin === null || (Number.isInteger(pack.pin) && !!sites[pack.pin])) &&
    typeof pack.quiet === 'boolean'
  )
}
export const used = (s, p) =>
  p.kind === 'tale' ? Object.hasOwn(s.memories, p.key) : s.pack.used.includes(p.id)
export function answer(s, p, n, witness) {
  if (
    !p ||
    p.kind !== 'tale' ||
    s.battle ||
    s.dead ||
    s.finished ||
    nearest(s) !== p ||
    used(s, p) ||
    !Number.isInteger(n) ||
    !p.answers[n]
  )
    return false
  if (p.tale.parallel && unfinished(s, p.tale).length === 1 && witness !== 'pickthank') return false
  s.memories[p.key] = n
  if (s.pack.pin === p.id) s.pack.pin = null
  if (done(s, p.tale)) {
    s.sp = 100
    s.hp = Math.min(capacity(s), s.hp + 20)
  }
  return true
}
export const single = (p) =>
  ['vine', 'wood', 'grain', 'herb', 'fruit', 'chest', 'bridge', 'ore'].includes(p.kind)
export const capacity = (s) => 100 + 5 * (Math.floor(s.seals.length / 2) + s.wins) + 8 * s.gifts[0]
const chests = sites.filter((p) => p.kind === 'chest')
export const recovered = (s) => chests.reduce((n, p) => n + Number(used(s, p)), 0)
export const lit = (s) => sites.filter((p) => p.kind === 'camp' && used(s, p))
export const nearest = (s) => {
  let best,
    radius = 2.83
  for (const p of inDistrict[region(s)]) {
    if (p.kind === 'tale' && !availableStop(s, p)) continue
    if (single(p) && used(s, p)) continue
    const dist = Math.hypot(s.x - p.x, s.d - p.d - offset(s, p.c))
    if (p.id === s.pack.pin && dist < 2.83) return p
    if (dist < radius) {
      best = p
      radius = dist
    }
  }
  return best
}
export const atBridge = (s) =>
  s.c === 0 && used(s, bridge) && Math.abs(s.x - 12) < 1.56 && s.d >= 38 && s.d <= 67
export function tracked(s) {
  if (s.pack.pin !== null) return locate(s, sites[s.pack.pin])
  const p = s.pack.point
  return p ? locate(s, { c: p.c, x: p.x, d: p.d, name: '自定路标' }) : null
}
export function interact(s, p, action = 'use') {
  if (!p || p.kind === 'tale' || s.battle || s.dead || s.finished || nearest(s) !== p) return
  const pack = s.pack
  const first = !used(s, p)
  let message
  switch (p.kind) {
    case 'dye':
      if (!validDye(action)) return
      pack.dye = action
      message = '披风已换色'
      break
    case 'vine':
      s.hp = Math.min(s.hp + 18, capacity(s))
      s.sp = 100
      message = '葡萄恢复生命与体力'
      break
    case 'ore':
      s.kit.iron += 3
      s.kit.raw++
      message = '铁料 +3 · 原石 +1'
      break
    case 'spring':
      s.hp = Math.min(s.hp + 30, capacity(s))
      s.sp = 100
      message = '泉水恢复生命'
      break
    case 'bench':
      s.weatherTime += 30
      s.sp = 100
      message = '时光流逝'
      break
    case 'fruit':
      s.bread++
      message = '获得口粮'
      break
    case 'wood':
      pack.wood += 2
      message = '木料 +2'
      break
    case 'grain':
      pack.grain += 2
      message = '麦穗 +2'
      break
    case 'herb':
      pack.herb++
      message = '药草 +1'
      break
    case 'bridge':
      if (pack.wood < 2) return '需要两份木料'
      pack.wood -= 2
      message = '栈桥已修好，可绕过泥沼'
      break
    case 'mill':
      if (!pack.grain) return '需要麦穗'
      pack.grain--
      pack.flour++
      message = '面粉 +1'
      break
    case 'oven':
      if (!pack.flour) return '需要面粉'
      pack.flour--
      s.bread += 3
      message = '面包 +3'
      break
    case 'camp':
      if (first) {
        if (!pack.wood) return '需要一份木料'
        pack.wood--
        message = '已点燃营火'
      } else if (action === 'brew') {
        if (!pack.herb) return '需要药草'
        pack.herb--
        s.leaves++
        message = '生命树叶 +1'
      } else if (action === 'rest') {
        s.weatherTime = (Math.floor(s.weatherTime / 180) + (s.weatherTime % 180 >= 120 ? 1 : 0)) * 180 + 120
        s.hp = capacity(s)
        s.sp = 100
        message = '休息至黎明'
      } else if (action?.kind === 'camp' && used(s, action) && sites[action.id] === action) {
        s.d = locate(s, action).d - 1.89
        s.x = action.x
        s.yaw = s.pitch = s.slow = s.dash = 0
        message = '抵达营地'
      } else return
      break
    case 'bell': {
      const chest = inDistrict[p.c].find((v) => v.kind === 'chest')
      if (!used(s, chest)) {
        pack.pin = chest.id
        pack.point = null
      }
      message = used(s, chest) ? '钟声响彻山谷' : '回声指向遗物'
      break
    }
    case 'chest':
      if (
        !used(
          s,
          inDistrict[p.c].find((v) => v.kind === 'bell'),
        )
      )
        return '先敲响本地铜钟'
      s.leaves++
      s.bread++
      message = '寻回旅人遗物 · 奔跑消耗降低'
      break
  }
  if (first) pack.used.push(p.id)
  if (pack.pin === p.id) pack.pin = null
  return message
}
