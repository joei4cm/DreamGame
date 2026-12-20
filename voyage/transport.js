import { cities } from './cities.js'
export const colors = ['#ee5131', '#327cd2', '#a459cd', '#199e71', '#e48921', '#df4485']
export const vehicles = ['小怪兽', '蒸汽列车', '敞篷车', '渡轮', '双翼飞机', '热气球', '雪橇']
const sea = new Set(
  '3-71 10-72 30-40 35-43 44-45 46-47 48-49 51-53 62-64 2-7 34-41 42-43 45-48 1-73 37-39 40-45 41-42 44-46 47-49 50-52 64-65 78-79 1-72 1-24 38-39 37-41 52-53 2-6 38-40 37-42 45-46 47-48 64-66'.split(
    ' ',
  ),
)
export function transport(from, to) {
  const a = Math.min(from, to),
    b = Math.max(from, to)
  if (a >= 82) return 6
  const dx = Math.abs(cities[a].x - cities[b].x)
  const distance = Math.hypot(Math.min(dx, 2040 - dx), cities[b].y - cities[a].y)
  if (distance > 243 || b >= 82) return 4
  if (sea.has(a + '-' + b)) return 3
  if ((a * 13 + b) % 6 === 0) return 5
  return distance < 102 ? 2 : 1
}
