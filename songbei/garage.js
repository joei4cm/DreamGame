// Equipment belongs to the save, including in the workshop and after an arrest.
// Medical supplies share the existing hospital/radio counter.
export const stock = {
  kits: ['急救包', '补给', 6, '健康 +35', 'M4 9h24v18H4zM11 9V5h10v4M16 12v12M10 18h12'],
  wrench: [
    '随车工具',
    '补给',
    9,
    '车旁修车 +40',
    'M21 4a8 8 0 0 0-9 10L3 23l6 6 9-10a8 8 0 0 0 10-9l-6 5-5-5Z',
  ],
  brew: ['桔子汽水', '补给', 3, '20 秒步行提速', 'M13 3h6v7l4 6v13H9V16l4-6ZM9 18h14M9 24h14M12 6h8'],
  wind: [
    '运动服',
    'coat',
    14,
    '跑速 +22%',
    'M12 4 3 9v14h5V14v14h16V14v9h5V9l-9-5-4 4ZM16 8v20M9 13l7 4 7-4',
  ],
  jacket: [
    '皮夹克',
    'coat',
    29,
    '碰撞受伤减半',
    'M11 4 3 9v15h5V14v14h16V14v10h5V9l-8-5-5 5ZM16 9v19M10 5l2 9 4 2 4-2 2-9',
  ],
  guard: ['防撞梁', 'motor', 26, '车损减半', 'M3 12h26v9H3zM7 7v19M25 7v19M11 16h10'],
  race: [
    '高流量进气',
    'motor',
    39,
    '车速上限 +18%',
    'M25 16a9 9 0 1 1-9-9h13v6H16a3 3 0 1 0 3 3ZM23 7V3M23 13v4',
  ],
  wheels: [
    '雪地胎',
    'tires',
    22,
    '雨天不减速，刹停更快',
    'M29 16a13 13 0 1 1-26 0 13 13 0 1 1 26 0M23 16a7 7 0 1 0-14 0 7 7 0 1 0 14 0M16 3v6M16 23v6M3 16h6M23 16h6',
  ],
  slick: [
    '红旗竞赛胎',
    'tires',
    0,
    '转向更灵活 · 三赛道奖励',
    'M3 5v24M3 6h25v15H3ZM10 6v15M20 6v15M3 13h25',
  ],
}
export const slots = { coat: '穿戴', motor: '改装', tires: '轮胎' }
// Start in the curb lane, far enough from the lamp posts for the front
// bumper to clear them. The passenger door still opens onto the restaurant.
export function startRoam(g) {
  Object.assign(g, { free: true, drive: true, x: 16, z: 5.45, angle: Math.PI / 2, cash: 40 })
  g.block.car = 1
  g.block.garage[1] = 100
  g.car = { x: g.x, z: g.z, angle: g.angle }
}
export function initGear(g) {
  g.gear ??= { wear: {}, items: { wrench: 1, brew: 1, wind: 1 }, records: {} }
  g.speed = 0
}
export const owned = (g, id) => (id === 'kits' ? g.kits : g.gear.items[id] || 0)
function add(g, id, n) {
  if (id === 'kits') g.kits += n
  else g.gear.items[id] = owned(g, id) + n
}
export function purchase(g, id) {
  const [, kind, price] = stock[id]
  if (!price || g.heat || g.cash < price || owned(g, id) >= (slots[kind] ? 1 : 9)) return false
  g.cash -= price
  add(g, id, 1)
  return true
}
export function applyGear(g, id) {
  const [name, kind] = stock[id]
  if (!owned(g, id)) return '背包里没有' + name
  if (slots[kind]) {
    const worn = g.gear.wear[kind] === id
    g.gear.wear[kind] = worn ? null : id
    return (worn ? '已卸下' : '已装备') + name
  }
  if (id === 'kits') {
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
  return speed * (rain && wear?.tires !== 'wheels' ? 0.74 : 1) * (wear?.motor === 'race' ? 1.18 : 1)
}
// Angles in town coordinates. Negative velocity backs up without flipping the car.
export function wheel(g, input, dt, max) {
  const { gas, turn, brake } = input
  const old = g.speed || 0
  const target = brake ? 0 : gas > 0 ? max * gas : max * gas * 0.42
  const slowing = old * gas < 0 || brake
  const change =
    dt * (slowing ? (brake ? 30 : 20) * (g.gear?.wear.tires === 'wheels' ? 1.32 : 1) : gas ? 10 : 6)
  g.speed = Math.max(-max, Math.min(max, old + Math.max(-change, Math.min(change, target - old))))
  const v = Math.abs(g.speed)
  const steer =
    2.46 * Math.min(1, v / 2.3) * (brake ? 1.36 : 1) * (g.gear?.wear.tires === 'slick' ? 1.17 : 1)
  const yaw = g.angle - (turn * dt * steer * Math.sign(g.speed)) / (1 + v * 0.029)
  return { dx: Math.sin(yaw) * g.speed, dz: Math.cos(yaw) * g.speed, yaw }
}
