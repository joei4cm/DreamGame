import { gathering, residents } from './residents.js'
import { season, frozen, weather } from './seasons.js'
import { garage, meals } from './night.js'
import { buildings } from './addresses.js'

// Two in-game minutes per outdoor second. Keep absolute minutes across midnight.
export const minute = (g) => Math.floor(g.minutes) % 1440
export const hour = (g) => minute(g) / 60
const pad = (n) => String(n).padStart(2, '0')
export const clock = (g) => pad(Math.floor(hour(g))) + ':' + pad(minute(g) % 60)
export const daylight = (g) => {
  const extra = [0, 1, 2, 0.6][season(g)]
  return Math.max(0, Math.min(1, (hour(g) - 5.5 + extra) / 2, (18.5 + extra - hour(g)) / 2))
}
export const period = (g) =>
  ['夜班', '早市', '白班', '晚市', '夜班'][[5, 9, 16, 21, 24].findIndex((h) => hour(g) < h)]
const hours = {
  影厅: [12, 24],
  剧场: [9, 23],
  饭馆: [5, 23],
  商店: [6, 22],
  书店: [6, 21],
  浴池: [10, 23],
  车间: [7, 21],
  电话局: [7, 21],
}
export function business(g, b) {
  if (b.id >= 14) {
    if (b.id === 16) return { open: hour(g) >= 5 && hour(g) < 11, start: 5, text: '早市 05–11 时' }
    if (b.id === 15) return { open: hour(g) >= 8 && hour(g) < 17, start: 8, text: '学校 08–17 时' }
    return { open: true, text: b.kind === '民居' ? '住家' : '全天开放' }
  }
  if ((b.id === 3 && garage(g)) || (b.id === 8 && meals(g))) return { open: true, text: '彻夜营业' }
  const range = [4, 5, 6, 7, 9, 12].includes(b.id) ? null : hours[b.kind]
  if (!range) return { open: true, text: b.kind === '民居' ? '住家' : '全天值班' }
  const [start, end] = range
  const open = hour(g) >= start && hour(g) < end
  return { open, start, text: (open ? '营业' : '打烊') + ' ' + pad(start) + '–' + pad(end) + ' 时' }
}
const roster = buildings.filter((b) => b.kind === '民居')
const byId = (id) => buildings.find((b) => b.id === id)
const cafes = buildings.filter((b) => b.kind === '饭馆')
const shifts = [5, 7, 6, 5, 8, 7, 8, 7, 7, 9, 6, 12]
const jobs = [10, 7, 8, 12, 7, 9, 2, 6, 11, 0, 7, 1].map(byId)
const errands = [12, 11, 7, 5, 2, 10, 9, 6, 0, 4, 13, 8].map(byId)
export function routine(n, g) {
  const i = n.id,
    job = i % 12,
    late = i >= 24 && job % 2 === 0
  const start = late ? 19 : shifts[job] + (i >= 12 ? 2 : 0)
  const elapsed = (hour(g) + 24 - start - ((i * 7) % 31) / 60) % 24
  const home = roster[i % roster.length],
    work = jobs[job]
  const road = (b, verb) => ({ key: b.key, verb, indoors: false })
  const inside = (b, verb) => ({ key: b.key, verb, indoors: true })
  const call = g.block?.invite
  if (call?.accepted && call.id === i && call.day === Math.floor(g.minutes / 1440)) {
    return road(byId(call.place), '去和你赴约')
  }
  const date = gathering(g, i)
  if (date)
    return road(byId(date.place), '和' + residents[i === date.a ? date.b : date.a].name + date.what)
  if (g.block?.family?.id === i && g.block.family.married != null && (hour(g) >= 18 || hour(g) < 7))
    return inside(byId(g.block.home), '回家等你')
  if (i >= 24) {
    const h = hour(g)
    if (h >= 5 && h < 10 && i % 3 === 0) return road(byId(16), '去早市赶集')
    if (h >= 8 && h < 16 && i % 3 === 1) return road(byId(15), '去学校帮忙')
    if (h >= 16 && h < 21 && i % 3 === 2)
      return frozen(g)
        ? road(byId(19), '去江边滑冰')
        : weather(g) === '雷雨'
          ? inside(home, '在家躲雨')
          : road(byId(21), '去江边散步')
  }
  if (elapsed < 2) return road(work, '赶去上班')
  if (elapsed < 4) return road(errands[job], '出门办事')
  if (elapsed < 5.5) return road(cafes[i % cafes.length], '去吃饭')
  if (elapsed < 7.5 && job % 3 === 1) return inside(work, '当班')
  if (elapsed < 9) return road(work, '赶去交班')
  if (elapsed < 11) return road(errands[(job + 5) % 12], '下班串门')
  if (elapsed < 13 && !late) return road(byId(i % 2 ? 0 : 13), i % 2 ? '去看电影' : '去洗澡')
  return inside(home, '回家歇着')
}
