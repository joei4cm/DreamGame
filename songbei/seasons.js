// A page is a representative day, not a Gregorian date. The town clock is the
// only source of time, including waits, old saves and crossing midnight.
export const seasons = ['冬', '春', '夏', '秋']
export const days = [
  '除夕',
  '春节',
  '走亲日',
  '元宵节',
  '开江',
  '春分',
  '谷雨',
  '踏青',
  '端午节',
  '小暑',
  '盛夏',
  '立秋前',
  '白露',
  '秋分',
  '中秋节',
  '霜降',
]
export const dateOf = (g) => Math.floor(g.minutes / 1440)
export const page = (g) => dateOf(g) % 16
export const season = (g) => Math.floor(page(g) / 4)
export const frozen = (g) => season(g) === 0
const forecast = [
  ['雪', '晴', '雪', '雪'],
  ['晴', '雪', '晴', '晴'],
  ['雪', '阴', '雪', '晴'],
  ['阴', '雪', '晴', '晴'],
  ['雾', '晴', '阴', '晴'],
  ['晴', '晴', '雨', '阴'],
  ['雨', '雨', '晴', '雾'],
  ['雾', '晴', '晴', '晴'],
  ['晴', '晴', '晴', '晴'],
  ['雨', '晴', '雷雨', '雨'],
  ['晴', '阴', '雨', '晴'],
  ['雾', '雷雨', '晴', '晴'],
  ['晴', '雾', '晴', '晴'],
  ['阴', '晴', '雨', '雾'],
  ['雾', '晴', '晴', '晴'],
  ['雾', '阴', '晴', '阴'],
]
export const weather = (g) => forecast[page(g)][Math.floor(g.minutes / 360) % 4]
export const nextWeather = (g) => weather({ minutes: g.minutes + 360 })
export const festival = (g) => ([0, 1, 3, 8, 14].includes(page(g)) ? days[page(g)] : '')
export const openWater = (g) => !frozen(g) && weather(g) !== '雷雨'
export const dayTitle = (g) => seasons[season(g)] + ' · ' + days[page(g)] + '　' + weather(g)
export function moor(g) {
  if (!g.block.boat) return
  delete g.block.wake
  delete g.block.boat
  Object.assign(g, { x: 60, z: 127, angle: Math.PI, runup: 0 })
}
export function board(g) {
  if (
    g.inside ||
    g.drive ||
    g.heat ||
    !openWater(g) ||
    g.block.boat ||
    Math.hypot(g.x - 60, g.z - 111) > 9
  )
    return false
  g.block.boat = true
  g.block.arrival = g.time
  Object.assign(g, { x: 57, z: 137, angle: -Math.PI / 2, runup: 0 })
  return true
}
export function sail(g, dx, dz, dt) {
  const dir = Math.hypot(dx, dz)
  if (!dir) return
  g.block.wake = g.time
  g.angle = Math.atan2(dx, dz)
  const speed = weather(g) === '雾' ? 6 : 10
  g.x = Math.max(-74, Math.min(74, g.x + (speed * dt * dx) / dir))
  g.z = Math.max(131, Math.min(154, g.z + (speed * dt * dz) / dir))
}
export function checkRiver(g) {
  if (g.block.boat && !openWater(g)) {
    moor(g)
    return '江面停航，船家送你回了岸边。'
  }
  if (!frozen(g)) {
    delete g.block.race
    if (g.z >= 128 && !g.block.boat) {
      g.z = 127
      return '江面解冻，已回到岸边。'
    }
  }
}
export function invite(g) {
  const day = dateOf(g),
    b = g.block
  if (b.invite?.day !== day) delete b.invite
  if (
    b.invite ||
    b.called === day ||
    g.minutes % 1440 < 420 ||
    g.minutes % 1440 >= 1320 ||
    g.heat ||
    g.inside ||
    (g.drive && g.duty?.signal) ||
    b.race ||
    b.boat ||
    ['act', 'chase'].includes(g.duty?.phase)
  )
    return
  // Occasionally put a new neighbour in touch, even after the first friendship.
  const neighbours = [0, 1, 8, 3, 6, 11, 4, 9]
  const id =
    g.met.length && day % 4 !== 2 ? g.met[day % g.met.length] : neighbours[day % neighbours.length]
  if (b.history?.[id]?.upset) return
  const family = b.family?.married != null && b.family.id === id
  const kind = family ? 'meal' : ['meal', 'visit', frozen(g) ? 'snow' : 'fish'][day % 3]
  b.invite = { day, id, kind, place: { meal: 8, visit: b.home, snow: 19, fish: 21 }[kind] }
  b.called = day
  return b.invite
}
