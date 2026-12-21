import { buildings } from './addresses.js'
import { spec } from './vehicles.js'
// Equipment belongs to the save, including in the workshop and after an arrest.
// Medical supplies share the existing hospital/radio counter.
export const stock = {
  kits: ['急救包', '补给', 6, '健康 +35'],
  wrench: ['随车工具', '补给', 9, '车旁修车 +40'],
  brew: ['桔子汽水', '补给', 3, '20 秒步行提速'],
  pistol: ['手枪', 'weapon', 0, '八发 · 轻便'],
  coach: ['双管猎枪', 'weapon', 26, '近距离威力大 · 两发'],
  ammo: ['弹药盒', '补给', 5, '备用弹药 +12'],
  vest: ['防弹背心', 'armor', 19, '吸收枪伤 · 护甲 70'],
  plates: ['护甲衬板', '补给', 7, '修补护甲 +40'],
  wind: ['运动服', 'coat', 14, '跑速 +22%'],
  jacket: ['皮夹克', 'coat', 29, '碰撞受伤减半'],
  guard: ['防撞梁', 'motor', 26, '车损减半'],
  race: ['高流量进气', 'motor', 39, '车速上限 +18%'],
  wheels: ['雪地胎', 'tires', 22, '雨天不减速，刹停更快'],
  cell: ['干电池', 'material', 3, '给录音机供电，也可装配进气套件'],
  tape: ['夜班磁带', 'clue', 0, '铸造车间的录音，带去红星录像厅'],
  parts: ['机修零件', 'material', 3, '在停车处或车间打开工台'],
  slick: ['红旗竞赛胎', 'tires', 0, '转向更灵活 · 三赛道奖励'],
}
export const slots = { weapon: '武器', armor: '防具', coat: '穿戴', motor: '改装', tires: '轮胎' }
// Start in the curb lane, far enough from the lamp posts for the front
// bumper to clear them. The passenger door still opens onto the restaurant.
export function startRoam(g) {
  Object.assign(g, { free: true, drive: true, x: 16, z: 5.45, angle: Math.PI / 2, cash: 40 })
  g.block.car = 1
  g.block.garage[1] = 100
  g.car = { x: g.x, z: g.z, angle: g.angle }
}
export function initGear(g) {
  g.gear ??= { wear: {}, items: { wrench: 1, brew: 1, wind: 1, parts: 2 }, records: {} }
  g.speed = 0
}
export const owned = (g, id) => (id === 'kits' ? g.kits : g.gear.items[id] || 0)
function add(g, id, n) {
  if (id === 'kits') g.kits += n
  else g.gear.items[id] = owned(g, id) + n
}
const known = (id) => Object.hasOwn(stock, id)
const limit = (id) => (slots[stock[id][1]] || id === 'tape' ? 1 : 9)
const validAmount = (n) => Number.isSafeInteger(n) && n > 0
export function grantItem(g, id, n = 1) {
  if (!known(id) || !validAmount(n) || owned(g, id) + n > limit(id)) return false
  add(g, id, n)
  return true
}
export function spendItem(g, id, n = 1) {
  if (!known(id) || !validAmount(n) || slots[stock[id][1]] || owned(g, id) < n) return false
  add(g, id, -n)
  return true
}
export function purchase(g, id) {
  if (!known(id)) return false
  const price = stock[id][2]
  if (!price || g.heat || g.cash < price || !grantItem(g, id)) return false
  g.cash -= price
  return true
}
export function applyGear(g, id) {
  if (!known(id)) return ''
  const [name, kind] = stock[id]
  if (!owned(g, id)) return '背包里没有' + name
  if (kind === 'material' || kind === 'clue') return stock[id][3]
  if (slots[kind]) {
    const worn = g.gear.wear[kind] === id
    g.gear.wear[kind] = worn ? null : id
    if (kind === 'weapon' && g.arms) {
      g.arms.drawn = false
      g.arms.loadUntil = 0
      g.arms.reload = 0
    }
    return (worn ? '已卸下' : '已装备') + name
  }
  if (id === 'ammo') {
    if (!g.arms || g.arms.reserve >= 60) return '备用弹药已满'
    g.arms.reserve = Math.min(60, g.arms.reserve + 12)
  } else if (id === 'plates') {
    if (!owned(g, 'vest')) return '需要防弹背心'
    if (!g.arms || g.arms.armor >= 100) return '护甲完好'
    g.arms.armor = Math.min(100, g.arms.armor + 40)
  } else if (id === 'kits') {
    if (g.hp >= 100) return '健康已满'
    g.hp = Math.min(100, g.hp + 35)
  } else if (id === 'wrench') {
    if (g.inside || (!g.drive && Math.hypot(g.x - g.car.x, g.z - g.car.z) > 4)) return '请靠近车再维修'
    if (Math.abs(g.speed) > 0.2) return '停车后再维修'
    if (g.condition >= 100) return '车况完好'
    g.condition = Math.min(100, g.condition + 40)
  } else if (id === 'brew') {
    if (g.gear.rush > g.time) return '汽水还在起效'
    g.gear.rush = g.time + 20
  }
  add(g, id, -1)
  return name + ' · ' + stock[id][3]
}
// Assigning an item already on the belt swaps the two positions.
const preset = Object.freeze(['kits', 'wrench', 'brew', 'ammo'])
export const belt = (g) => g.gear.quick || preset
export function bindItem(g, key, id) {
  const i = key - 1
  if (
    !Number.isInteger(key) ||
    i < 0 ||
    i >= preset.length ||
    !known(id) ||
    !owned(g, id) ||
    ['clue', 'material'].includes(stock[id][1])
  )
    return false
  const next = [...belt(g)],
    j = next.indexOf(id)
  if (j !== -1) next[j] = next[i]
  next[i] = id
  g.gear.quick = next
  return true
}
export const recipes = {
  wrench: { parts: 2 },
  plates: { parts: 2 },
  guard: { parts: 6 },
  race: { parts: 8, cell: 2 },
}
function workshop(g) {
  return [3, 7].includes(buildings[g.inside?.key]?.id)
}
export function salvage(g) {
  if (!workshop(g) || g.heat) return '到修车铺或铸造车间内领取零件'
  const today = Math.floor(g.minutes / 1440)
  if (g.gear.scrapDay === today) return '今天的零件已领完'
  if (!grantItem(g, 'parts', 2)) return '零件栏需空出两格'
  g.gear.scrapDay = today
  return '机修零件 +2'
}
export function benchBlock(g, id) {
  if (!Object.hasOwn(recipes, id)) return '未解锁'
  if (g.heat) return '先摆脱追捕'
  if (!workshop(g)) {
    if (g.inside || g.block.boat || (!g.drive && Math.hypot(g.x - g.car.x, g.z - g.car.z) > 4))
      return '请靠近车或进入车间'
    if (Math.abs(g.speed) > 0.2) return '请先停车'
  }
  if (owned(g, id) >= limit(id)) return '已备齐'
  for (const [item, amount] of Object.entries(recipes[id])) {
    if (owned(g, item) < amount) return '材料不足'
  }
  return ''
}
export function assemble(g, id) {
  if (benchBlock(g, id) || !grantItem(g, id)) return false
  for (const [item, n] of Object.entries(recipes[id])) spendItem(g, item, n)
  return true
}
export const circuits = [
  [
    '厂前短道',
    26,
    17,
    [
      [0, 0],
      [40, 0],
      [40, 40],
      [0, 40],
      [0, 0],
    ],
  ],
  [
    '红旗折返',
    38,
    26,
    [
      [0, 0],
      [0, -40],
      [-40, -40],
      [-40, 40],
      [0, 40],
      [0, 0],
    ],
  ],
  [
    '松花江大环',
    51,
    39,
    [
      [0, 0],
      [40, 0],
      [40, 80],
      [-40, 80],
      [-40, -40],
      [0, -40],
      [0, 0],
    ],
  ],
]
export function checkpoint(g) {
  const r = g.circuit
  if (!r) return null
  const [name, , , points] = circuits[r.track],
    [x, z] = points[r.next]
  return {
    name: r.next === 0 ? '计时起点' : r.next === points.length - 1 ? '冲线' : name + ' · ' + r.next,
    x,
    z,
  }
}
export function raceTick(g) {
  const r = g.circuit
  if (!r) return
  const [name, limit, prize, points] = circuits[r.track]
  const flag = checkpoint(g)
  if (!g.drive || g.heat || g.time - r.start > limit) {
    delete g.circuit
    return name + ' · ' + (!g.drive ? '已下车' : g.heat ? '被巡警叫停' : '超时') + '，挑战中止'
  }
  if (Math.hypot(g.x - flag.x, g.z - flag.z) > 6.6) return
  if (!r.next) r.start = g.time
  if (++r.next < points.length)
    return r.next === 1 ? '开始计时！跟着金标前进' : '过旗 ' + (r.next - 1) + ' · ' + name
  const time = g.time - r.start,
    records = g.gear.records
  const best = !records[r.track] || time < records[r.track]
  const gain = best ? prize : Math.ceil(prize / 3)
  if (best) records[r.track] = time
  g.cash += gain
  delete g.circuit
  const unlock = !owned(g, 'slick') && circuits.every((_, i) => records[i])
  if (unlock) add(g, 'slick', 1)
  return (
    (best ? '新纪录 ' : '完赛 ') +
    time.toFixed(2) +
    ' 秒 · +¥' +
    gain +
    (unlock ? ' · 红旗竞赛胎已入包' : '')
  )
}
export function topSpeed(g, rain, speed) {
  if (g.condition < 70) return !g.condition ? 4 : g.condition < 40 ? 9 : 13
  const wear = g.gear?.wear
  const max = g.car?.style ? spec(g).speed : speed
  return max * (rain && wear?.tires !== 'wheels' ? 0.74 : 1) * (wear?.motor === 'race' ? 1.18 : 1)
}
export { drive as wheel } from './motion.js'
