import { liveFixtures, tendShop } from './shopRoutine.js'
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
  // Lay out each business around a clear route from the threshold to the
  // host and evidence. Collision, cutaway and floor plan consume these poses.
  if (b.kind === '饭馆') {
    for (const o of objects.slice(1, 3)) {
      o.x = Math.sign(o.x) * 2.68
      o.z = Math.sign(o.x) === side ? 0.52 : 1.12
      o.l = 1.22
    }
  } else if (b.kind === '商店' || b.kind === '书店' || b.kind === '诊室') {
    objects[1].x = -3.08
    objects[1].z = 1.32
    objects[1].l = 0.62
    objects[2].x = 2.56
    objects[2].z = 0.19
    objects[2].l = 0.79
  } else if (b.kind === '车间' || b.kind === '电话局') {
    objects[1].z = 1.44
    objects[2].z = 0.22
  } else if (b.kind === '候车室' || b.kind === '剧场' || b.kind === '影厅') {
    objects[1].z = objects[2].z = 1.23
    objects[1].x = -2.59
    objects[2].x = 2.59
  }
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
const roomSpeed = 2.41
export function moveRoom(g, dx, dz, dt) {
  const p = g.inside,
    room = layout(g, roomOf[p.key])
  const open = floorSpace(g, room)
  p.clock += dt
  const speed = Math.hypot(dx, dz)
  p.moving = false
  const oldWalk = p.walk
  const absorb = () => {
    p.pace = (p.pace || 0) * Math.exp(-20 * dt)
  }
  if (speed < 0.01) return absorb()
  const diff = Math.atan2(dx, dz) - p.angle
  p.angle += Math.atan2(Math.sin(diff), Math.cos(diff)) * (1 - Math.exp(-17 * dt))
  for (let time = dt; time > 0; time -= 0.035) {
    const oldX = p.x,
      oldZ = p.z
    const d = (roomSpeed * Math.min(0.035, time)) / Math.max(1, speed)
    for (const [key, v] of [
      ['x', dx],
      ['z', dz],
    ]) {
      if (!v) continue
      const next = walker(p)
      next[key] += v * d
      if (!open(next)) continue
      p.moving = true
      p[key] = next[key]
    }
    p.walk += Math.hypot(p.x - oldX, p.z - oldZ)
  }
  absorb()
  p.pace += Math.min(1, (p.walk - oldWalk) / Math.max(0.001, dt * 1.87)) * (1 - Math.exp(-20 * dt))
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

// Tap routing is transient. Saves and changes of room can't carry a pending
// interaction to a different host. The grid is rebuilt only on a tap.
function floorSpace(g, room) {
  const obstacles = [...room.objects, ...occupants(g)]
  const { driver, patron, diner, host } = liveFixtures(buildings[g.inside.key], room, g.inside)
  if (driver) obstacles.push(driver, patron)
  if (diner) obstacles.push(diner)
  if (!homeRoom(g) || g.inside.guest != null) obstacles.push(host)
  return (p) => Math.abs(p.x) <= 4.54 && Math.abs(p.z) <= 3.54 && !obstacles.some((o) => overlap(p, o))
}
const trips = new WeakMap()
export function walkToCounter(g, choice) {
  const p = g.inside
  trips.delete(p)
  const room = layout(g, roomOf[p.key])
  const target = liveFixtures(buildings[p.key], room, p)[choice]
  if (!target) return false
  const open = floorSpace(g, room)
  const queue = [{ x: p.x, z: p.z, i: 0, j: 0 }]
  const seen = new Set([0])
  for (let k = 0; k < queue.length; k++) {
    const node = queue[k]
    if (within(node, target, choice === 'host' ? 1.48 : choice === 'focus' ? 1.83 : 1.64)) {
      const route = []
      for (let u = node; u.parent; u = u.parent) route.push(u)
      trips.set(p, { route, target, choice })
      return true
    }
    for (const [a, b] of [
      [0, -1],
      [-1, 0],
      [1, 0],
      [0, 1],
    ]) {
      const i = node.i + a,
        j = node.j + b,
        key = i * 100 + j
      if (seen.has(key)) continue
      seen.add(key)
      const x = p.x + i * 0.24,
        z = p.z + j * 0.24
      if (open(walker({ x, z }))) queue.push({ x, z, i, j, parent: node })
    }
  }
  return false
}
export function approachCounter(g, x, z, dt, inspecting) {
  const p = g.inside
  const trip = trips.get(p)
  tendShop(buildings[p.key], roomOf[p.key], p, dt, inspecting || trip?.target, !!trip)
  if (!trip || x || z) {
    trips.delete(p)
    moveRoom(g, x, z, dt)
    return
  }
  while (trip.route.length && dt > 0.00001) {
    const node = trip.route.at(-1),
      dx = node.x - p.x,
      dz = node.z - p.z
    const duration = Math.hypot(dx, dz) / roomSpeed
    if (duration < 0.00001) {
      trip.route.pop()
      continue
    }
    const step = Math.min(duration, dt)
    moveRoom(g, dx / (duration * roomSpeed), dz / (duration * roomSpeed), step)
    if (!p.moving) {
      trips.delete(p)
      return
    }
    if (step >= duration) trip.route.pop()
    dt -= step
  }
  if (!trip.route.length) {
    trips.delete(p)
    p.moving = false
    p.pace = 0
    p.angle = Math.atan2(trip.target.x - p.x, trip.target.z - p.z)
    if (within(p, trip.target)) return trip.choice
  }
}
