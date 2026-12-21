// Compact chart. Absolute northing keeps both halves of a district seam visible.
import { span, local } from './world.js'
export const vistas = [
  [0, -8, -10, '将亡城 · 旧井广场', 'water'],
  [0, 8, -10, '将亡城 · 染布市', 'cloth'],
  [0, -13, 31, '城外麦场', 'sheaves'],
  [1, 10, 43, '果园藤架', 'vines'],
  [2, -8, 38, '坡下羊圈', 'flock'],
  [3, 9, 67, '石砌哨所', 'tower'],
  [4, -7, 34, '谷中残墙', 'ruin'],
  [5, 4, 84, '幽谷石堆', 'cairn'],
  [6, -8, 17, '浮华织市', 'cloth'],
  [7, -6, 55, '河岸葡萄园', 'vines'],
  [8, -6, 35, '地牢断柱', 'ruin'],
  [9, -6, 44, '牧人草场', 'flock'],
  [10, 6, 65, '暮色麦田', 'sheaves'],
  [11, 8, 17, '王的葡萄架', 'vines'],
].map(([c, x, d, name, kind], id) => ({ c, x, d, name, kind, id }))
export function restoreSurvey(s) {
  if (!s.chart) s.chart = { path: [], found: [] }
  return (
    [s.chart.path, s.chart.found].every(
      (a) => Array.isArray(a) && new Set(a).size === a.length && a.every(Number.isInteger),
    ) &&
    s.chart.path.every((i) => i >= 0 && i < 18 * 24 * 12) &&
    s.chart.found.every((i) => i >= 0 && i < vistas.length)
  )
}
export function survey(s) {
  if (!s.chart) restoreSurvey(s)
  const { c, x, d } = local(s)
  const cell = Math.floor((d + 16 + c * span) / 6) * 18 + Math.min(17, Math.floor((x + 54) / 6))
  if (!s.chart.path.includes(cell)) s.chart.path.push(cell)
  const found = vistas.find(
    (p) => c === p.c && !s.chart.found.includes(p.id) && Math.hypot(x - p.x, d - p.d) < 7,
  )
  if (found) s.chart.found.push(found.id)
  return found
}
export function explored(s, c, x, d) {
  return s.chart?.path.some(
    (i) => Math.hypot((i % 18) * 6 - 51 - x, Math.floor(i / 18) * 6 - 13 - c * span - d) < 21,
  )
}
export function veil(s, c) {
  const paper = document.createElement('canvas')
  paper.width = 216
  paper.height = 288
  const ctx = paper.getContext('2d')
  ctx.fillStyle = 'rgba(57,39,23,.78)'
  ctx.fillRect(0, 0, 216, 288)
  ctx.globalCompositeOperation = 'destination-out'
  for (const i of s.chart.path) {
    const x = (i % 18) * 12 + 6,
      y = 282 - 12 * (Math.floor(i / 18) - 24 * c)
    if (y < -48 || y > 336) continue
    const g = ctx.createRadialGradient(x, y, 28, x, y, 48)
    g.addColorStop(0, 'black')
    g.addColorStop(1, 'transparent')
    ctx.fillStyle = g
    ctx.fillRect(x - 48, y - 48, 96, 96)
  }
  ctx.globalCompositeOperation = 'source-over'
  ctx.fillStyle = '#aa4317'
  for (const i of s.chart.path) {
    if (Math.floor(i / 432) !== c) continue
    ctx.beginPath()
    ctx.arc((i % 18) * 12 + 6, 282 - 12 * (Math.floor(i / 18) - 24 * c), 1.33, 0, Math.PI * 2)
    ctx.fill()
  }
  return paper.toDataURL()
}
