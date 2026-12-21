import { local } from './geometry.js'
import { person } from './models.js'
import { landmarks } from './outskirts.js'
import { streetTarget } from './streetStories.js'

const brass = 0xe0ac53,
  iron = 0x242734,
  birch = 0xe7ddbe,
  dark = 0x503727
function depotBell(p, t) {
  for (const dir of [-1, 1]) p('box', 0.51 * dir, 1, 0, 0.12, 2, 0.12, dark)
  p('box', 0, 1.93, 0, 1.2, 0.19, 0.19, dark)
  const b = 0.09 * Math.sin(t * 2)
  p('pole', 0, 1.71, 0, 0.066, 0.36, 0.066, iron)
  p('ball', b, 1.51, 0, 0.53, 0.47, 0.53, brass)
  p('pole', b, 1.36, 0, 0.73, 0.071, 0.73, brass)
  p('ball', b * 1.5, 1.26, 0, 0.118, 0.16, 0.118, iron)
  p('box', 0, 0.95, 0, 0.065, 0.61, 0.064, 0xc54033, 0, -b * 2)
  p('tip', 0, 0.61, 0, 0.128, 0.27, 0.128, 0xc54033)
  for (const dir of [-1, 1]) p('box', dir * 0.5, 0.15, 0, 0.24, 0.23, 0.66, 0x62626b)
}
function lights(p, lit, t) {
  p('pole', 0, 1.9, 0, 0.12, 3.8, 0.12, iron)
  for (let i = 0; i < 4; i++) p('pole', 0, 0.16 + 0.22 * i, 0, 0.15, 0.18, 0.15, i % 2 ? iron : brass)
  p('round', 0, 2.96, 0, 0.69, 1.7, 0.32, 0x3b434c)
  for (let i = 0; i < 3; i++) {
    const y = 3.45 - i * 0.51
    const on = lit === 3 ? Math.floor(t * 2) % 5 === i : i < lit
    p('tyre', 0, y, 0.17, 0.46, 0.168, 0.46, iron, 0, 0, Math.PI / 2)
    p(on ? 'glow' : 'ball', 0, y, 0.255, 0.34, 0.34, 0.117, on ? (i === 2 ? 0xffeda2 : 0xfc3723) : 0x531c21)
  }
  p('round', 0, 0.96, 0.14, 0.73, 0.83, 0.4, 0x546b5b)
  for (let i = 0; i < 3; i++)
    p(
      'box',
      0.16 * i - 0.16,
      1.02,
      0.36,
      0.07,
      0.28,
      0.09,
      i === 2 ? birch : 0xb73c27,
      0,
      0,
      i < lit ? 0.4 : -0.4,
    )
}
function cargo(p, sign) {
  for (let i = -1; i <= 1; i++) {
    const c = local(p, i * 1.26, 0, -0.22 * Math.abs(i))
    c('box', 0, 0.46, 0, 1.18, 0.87, 0.91, 0xb38248)
    for (const side of [-1, 1]) {
      c('box', 0, 0.46 + 0.375 * side, 0.47, 1.18, 0.094, 0.047, dark)
      c('box', side * 0.36, 0.46, 0, 0.064, 0.904, 0.942, i ? 0x972524 : birch)
    }
    sign(c, '17', 0, 0.47, 0.51, 0.52, 0.35, '#ead2a1', '#352315')
  }
}
function keyTree(p, t, taken) {
  p('pole', 0, 1.98, 0, 0.19, 4, 0.19, birch)
  for (let i = 0; i < 10; i++)
    p('box', i % 2 ? 0.043 : -0.04, 0.31 + i * 0.382, 0.078, 0.101, 0.064, 0.031, iron, 0, 0.22 * i)
  p('pole', 0.63, 2.99, 0, 0.099, 1.51, 0.099, birch, 0, -1.35)
  for (let i = 0; i < 3; i++) p('rock', i * 0.5 - 0.38, 3.65 + Math.cos(i), 0, 1.31, 1.12, 0.98, 0x526346)
  if (taken) return
  const x = 1.2 + 0.055 * Math.sin(3 * t)
  p('box', 1.2, 2.89, 0, 0.026, 0.53, 0.03, 0xdc3029, 0, 0.11 * Math.sin(3 * t))
  p('wheel', x, 2.58, 0, 0.28, 0.28, 1.6, 0xffbf31)
  p('glow', x, 2.3, 0, 0.053, 0.39, 0.052, 0xf9bd30)
  p('glow', x + 0.051, 2.12, 0, 0.119, 0.066, 0.066, 0xf9bd30)
}

// Street tableaux use the ordinary actor rig and the town's dynamic mesh batch.
// Their small props sit at the verge so a stopped car does not swallow the people.
export function streetSet(g, put, sign, t) {
  if (!g.streetJobs || g.inside) return
  const target = streetTarget(g)
  const m = g.streetJobs.active
  const near = (p) => Math.hypot(g.x - p.x, g.z - p.z) < 34
  if (g.streetJobs.endings[0] === 1 && near(landmarks[4]))
    depotBell(local(put, landmarks[4].x, landmarks[4].z - 5.8, 0), t)
  if (g.streetJobs.endings[1] === 0 && near(landmarks[0]))
    lights(local(put, landmarks[0].x - 5.8, landmarks[0].z, Math.PI / 2), 3, t)
  if (!target || !near(target)) return
  // Place the scene on the same side of the road as the district landmark.
  const yaw = target.arrivalYaw
  const [dx, dz, dir] =
    yaw != null
      ? [-Math.sin(yaw) * 5.8, -Math.cos(yaw) * 5.8, yaw]
      : m.step
        ? [1, -0.32, 0]
        : [-1.42, 0.55, Math.PI]
  const x = target.x + dx,
    z = target.z + dz
  const p = local(put, x, z, dir)
  if (m.id === 0 && m.step) depotBell(p, t)
  if (m.id === 1) m.step ? lights(p, m.lamps || 0, t) : keyTree(p, t, m.key)
  if (m.id === 2) cargo(p, sign)
  // Don't show the same resident twice during a scheduled outing.
  const who = [3, 1, 0][m.id]
  const exists = g.people.some((n) => n.id === who && !n.hidden && near(n))
  const gap = m.id === 2 ? 2.28 : 1.13
  const px = x + Math.cos(dir) * gap,
    pz = z - Math.sin(dir) * gap
  if (!exists)
    person(put, px, pz, Math.atan2(g.x - px, g.z - pz), 3 + (who % 3), 0, t, true, 0, false, who + 1)
  const pulse = Math.sin(t * 4)
  p('glow', gap, 2.49 + 0.064 * pulse, 0, 0.083, 0.35, 0.083, brass)
  p('glow', gap, 2.18 + 0.064 * pulse, 0, 0.101, 0.101, 0.101, brass)
}
