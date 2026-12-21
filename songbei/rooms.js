import { layout, occupants } from './decor.js'
import { homeRoom } from './living.js'
import { business } from './clock.js'
import { buildings, doorway } from './addresses.js'
import { overlap, walker } from './life.js'

// Furniture positions drive rendering, map symbols and collision together.
const layouts = {
  剧场: ['幕布', '座椅', '座椅', '放映机'],
  影厅: ['幕布', '座椅', '书架', '放映机'],
  商店: ['货架', '货架', '柜台', '汽水'],
  学校: ['黑板', '书架', '课桌', '书堆'],
  书店: ['书架', '书架', '柜台', '书堆'],
  车间: ['工具墙', '油桶', '轮胎', '机床'],
  值班室: ['档案柜', '长椅', '书架', '台灯'],
  候车室: ['时刻表', '长椅', '长椅', '时钟'],
  诊室: ['药柜', '病床', '长椅', '药箱'],
  饭馆: ['菜牌', '餐桌', '餐桌', '灶台'],
  电话局: ['档案柜', '柜台', '长椅', '电话'],
  民居: ['窗户', '沙发', '床铺', '收音机'],
  浴池: ['窗户', '浴池', '长椅', '水管'],
}
export const roomOf = buildings.map((b) => {
  const [back, left, right, item] = b.furniture ?? layouts[b.kind]
  const side = b.key % 2 ? 1 : -1
  const host = { x: side * 1.06, z: -2.29, r: 0.43 }
  const prop = (kind, x, z, w, l) => ({ kind, x, z, w, l, angle: 0 })
  const objects = [
    prop(back, 0, -3.55, 2.85, 0.45),
    prop(left, -2.84, 0.78, 1.39, 1.06),
    prop(right, 2.84, 0.78, 1.39, 1.06),
    prop(item, -side * 2.94, -1.94, 1.19, 0.652),
    prop('暖炉', side * 4.19, -2.983, 0.54, 0.561),
  ]
  if (b.outer) {
    const offset = (b.key % 4) * 0.14
    objects[1].z += offset
    objects[2].z += 0.45 - offset
    if (b.key % 3 === 0) [objects[1].x, objects[2].x] = [objects[2].x, objects[1].x]
    host.x += side * offset
    host.z += offset
  }
  return { host, objects, focus: objects[3] }
})

export function enter(g) {
  const b = doorway(g)
  if (!b || g.heat || !business(g, b).open) return false
  g.inside = { key: b.key, x: 0, z: 2.975, angle: Math.PI, walk: 0, clock: 0 }
  if (!g.visited.includes(b.key)) g.visited.push(b.key)
  return true
}
export function leave(g) {
  if (!g.inside) return
  const b = buildings[g.inside.key]
  g.angle = b.angle ?? (b.face === 1 ? 0 : Math.PI)
  g.inside = null
}
export function moveRoom(g, dx, dz, dt) {
  const p = g.inside,
    room = layout(g, roomOf[p.key])
  p.clock += dt
  const speed = Math.hypot(dx, dz)
  p.moving = false
  if (speed < 0.01) return
  p.angle = Math.atan2(dx, dz)
  for (let time = dt; time > 0; time -= 0.035) {
    const d = (3.92 * Math.min(0.035, time)) / speed
    for (const [key, v] of [
      ['x', dx],
      ['z', dz],
    ]) {
      if (!v) continue
      const next = walker(p)
      next[key] += v * d
      if (
        Math.abs(next.x) > 4.54 ||
        Math.abs(next.z) > 3.54 ||
        ((!homeRoom(g) || p.guest != null) && overlap(next, room.host)) ||
        occupants(g).some((o) => overlap(next, o)) ||
        room.objects.some((o) => overlap(next, o))
      )
        continue
      p.walk += Math.abs(v * d)
      p.moving = true
      p[key] = next[key]
    }
  }
}
export function within(p, q, r = 2.62) {
  return Math.hypot(p.x - q.x, p.z - q.z) < r
}
export function inspect(g) {
  const p = g.inside
  if (!p || !within(p, roomOf[p.key].focus)) return
  if (!g.memories.includes(p.key)) {
    g.memories.push(p.key)
    g.rep++
  }
  p.active = !p.active
  if (p.active) p.started = p.clock
  return buildings[p.key].line
}
