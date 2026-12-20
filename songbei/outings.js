import { note } from './residents.js'
import { days, dateOf, page, season, weather, frozen, openWater } from './seasons.js'
import { identity } from './life.js'
import { remember, at, homeRoom } from './living.js'

export const titles = { meal: '一起吃饭', visit: '来家串门', fish: '江边钓鱼', snow: '打雪仗' }
export const letters = {
  meal: '我在老王家占了个窗边的座。刚出锅的饺子，来一盘？',
  visit: '刚烙了几张糖饼，还冒热气呢。我给你送到家，顺便唠会儿？',
  snow: '冰场边上堆好了雪墙。你带手套，我带一兜雪球，敢不敢来？',
  fish: '我带了两副竿子。桥洞边那片水里全是鱼，咱俩试试？',
}
export const events = {
  0: [
    0,
    '除夕 · 守岁烟花',
    '文化宫门前，新年钟声就快敲响。给松北的夜空选一种颜色。',
    ['金色麦穗', '红梅报春', '蓝色冰花'],
  ],
  1: [
    8,
    '春节 · 年夜饺子',
    '王大娘揉着面团，问你想把什么祝福包进今年第一锅。',
    ['白菜 · 百财', '韭菜 · 长久', '芹菜 · 勤快'],
  ],
  3: [
    0,
    '元宵 · 猜灯谜',
    '一张小小四方桌，东南西北各一角。白天不见客，夜里提着走。猜一件应节物件。',
    ['风筝', '灯笼', '月饼'],
    1,
  ],
  8: [
    21,
    '端午 · 裹粽子',
    '韩叔把箬叶卷成漏斗，里头装好糯米和枣。下锅前还缺哪道工序？',
    ['用棉线扎紧', '剥掉箬叶', '碾成粉'],
    0,
  ],
  14: [
    11,
    '中秋 · 楼院赏月',
    '家属院摆开长桌。月亮圆了，哪句诗最应景？',
    ['千山鸟飞绝', '春眠不觉晓', '千里共婵娟'],
    2,
  ],
}
export function celebrate(g, index) {
  const b = g.block,
    d = dateOf(g),
    event = events[page(g)]
  if (!event || !at(g, event[0]) || !event[3][index] || b.celebrated === d) return false
  if (event[4] != null && event[4] !== index) return false
  b.celebrated = d
  b.fireworks = { at: g.time, palette: index }
  g.rep += 2
  g.cash += 12
  record(g, event[3][index])
  return true
}
function record(g, msg) {
  const notes = (g.block.notes ??= [])
  notes.unshift(days[page(g)] + '　' + msg)
  notes.length = Math.min(notes.length, 10)
}
export function meet(g, kind) {
  const b = g.block,
    i = b.invite
  if (!i?.accepted || i.kind !== kind || i.day !== dateOf(g) || !at(g, i.place)) return false
  if (kind === 'visit') {
    if (!homeRoom(g) || (g.inside.guest != null && g.inside.guest !== i.id)) return false
    g.inside.guest = i.id
  }
  if (kind === 'meal' || kind === 'visit') g.hp = 100
  remember(g, i.id, 2)
  note(g, i.id, '赴约', '那次约你' + titles[kind] + '，你果然来了。')
  g.rep++
  record(g, identity(i) + ' · ' + titles[kind] + ' · 交情 ＋2')
  delete b.invite
  return true
}
export function outing(g, kind, points) {
  const b = g.block
  if (kind === 'fish') {
    if (!openWater(g) || (!b.boat && !at(g, 21)) || points < 1) return
  } else if (kind !== 'snow' || !frozen(g) || !at(g, 19) || points < 3) return
  const day = dateOf(g)
  const fish = ['鲫鱼', '鲤鱼', '鳊鱼', '鲶鱼']
  const money = b.shifts[kind] === day ? 0 : kind === 'fish' ? 12 + points * 3 : 18
  b.shifts[kind] = day
  g.cash += money
  const msg =
    kind === 'fish'
      ? '钓到一尾' + fish[(season(g) + day + points) % 4] + '，重 ' + points + ' 斤'
      : '雪仗获胜，命中 ' + points + ' 次'
  record(g, msg)
  const friend = b.invite
  const together = meet(g, kind)
  return (
    msg +
    (money ? '　＋' + money + ' 元' : '　今日已领赏') +
    (together
      ? '\n' +
        identity(friend) +
        (kind === 'fish' ? '「今晚就拿这条鱼炖豆腐！」' : '「下回我可要搬救兵了！」') +
        '\n交情 ＋2，人缘 ＋1。'
      : '')
  )
}
export const biteWindow = (g) => (weather(g) === '雨' ? 0.24 : 0.17)
