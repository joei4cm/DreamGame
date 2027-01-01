import { dedications } from './cassette.js'
import { business } from './clock.js'
import { buildings } from './addresses.js'
import { local } from './geometry.js'
import { person } from './models.js'
import { landmarks } from './outskirts.js'
import { streetTarget } from './streetStories.js'

const kiosk = buildings.find((b) => b.id === 10)
const kitchen = buildings.find((b) => b.id === 8),
  hall = buildings.find((b) => b.id === 0)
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
  if (g.inside) return
  corners(g, put, sign, t)
  if (!g.streetJobs) return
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

// Three real rendezvous spots, all on the building side of the pavement.
// Storefronts keep their normal doorways and opening hours.
function counter(p, paint) {
  p('shade', 0, 0.028, 0, 2.4, 1.08, 1, 0x201c25, 0, 0, -Math.PI / 2)
  p('box', 0, 0.78, 0, 1.72, 0.09, 0.71, birch)
  for (const s of [-1, 1]) {
    p('box', s * 0.67, 0.41, 0, 0.09, 0.79, 0.5, dark)
    p('box', s * 0.66, 0.53, 0.318, 0.062, 0.6, 0.042, birch)
  }
  p('box', 0, 0.52, 0.29, 1.64, 0.56, 0.05, paint)
}

function supper(p, sign, t, open) {
  counter(p, 0x942623)
  sign(p, '老 王 家', 0, 0.53, 0.325, 0.88, 0.29, '#922720', '#ffe4a4')
  for (let i = 0; i < 3; i++) {
    const y = 0.892 + i * 0.136
    p('pole', -0.365, y, 0, 0.56, 0.14, 0.56, 0xb27032)
    p('pole', -0.365, y + 0.059, 0, 0.57, 0.021, 0.57, brass)
  }
  if (!open) {
    p('tip', -0.365, 1.336, 0, 0.61, 0.21, 0.61, 0x905933)
    return
  }
  for (let i = 0; i < 7; i++) {
    const a = (i * Math.PI) / 3
    p(
      'ball',
      -0.365 + 0.166 * Math.cos(a),
      1.25,
      i === 6 ? 0 : 0.166 * Math.sin(a),
      0.122,
      0.098,
      0.099,
      0xffebc3,
      a,
    )
  }
  for (let i = 0; i < 6; i++) {
    const k = (t * 0.47 + i / 6) % 1
    p(
      'mist',
      -0.365 + 0.13 * Math.sin(t * 1.8 + i) - 0.12 * k,
      1.34 + k * 0.7,
      0,
      0.11 + 0.23 * k,
      0.23 + 0.17 * k,
      1,
      0xffebcd,
    )
  }
  for (let i = 0; i < 4; i++) {
    p('pole', 0.24, 0.88 + 0.044 * i, 0.09, 0.238, 0.081, 0.238, 0xe5dfce)
    p('pole', 0.24, 0.914 + 0.044 * i, 0.09, 0.244, 0.016, 0.244, 0x23446a)
  }
  p('pole', 0.61, 0.93, 0.1, 0.163, 0.215, 0.163, 0xa0241f)
  for (let i = 0; i < 6; i++)
    p(
      'pole',
      0.61 + 0.014 * (i - 3),
      1.116,
      0.1 + 0.041 * Math.sin(i),
      0.018,
      0.31,
      0.018,
      birch,
      0,
      0.083 * (3 - i),
    )
  p('glow', -0.36, 0.535, -0.09, 0.37, 0.15, 0.015, 0xff9944)
  p('pool', 0, 0.047, 0.8, 2.5, 2.5, 1, 0xf4b55b, 0, 0, -Math.PI / 2)
}

function radioTable(p, t, open) {
  counter(p, 0x31605d)
  p('round', 0, 1.104, 0, 1.27, 0.56, 0.354, iron)
  for (const s of [-1, 1]) {
    p('tyre', s * 0.375, 1.1, 0.183, 0.39, 0.065, 0.39, 0x101620, 0, 0, Math.PI / 2)
    p('wheel', s * 0.375, 1.1, 0.217, 0.364, 0.364, 0.2, 0x75716f)
    p('ball', s * 0.375, 1.1, 0.222, 0.127, 0.127, 0.036, 0x555665)
  }
  p('box', 0, 1.024, 0.193, 0.312, 0.194, 0.026, 0x847464)
  for (const s of [-1, 1]) p('tyre', s * 0.066, 1.024, 0.216, 0.061, 0.025, 0.061, birch, 0, 0, Math.PI / 2)
  p('box', 0, 1.236, 0.181, 0.3, 0.104, 0.04, 0x11161b)
  if (!open) return
  for (let j = 0; j < 7; j++) {
    const d = 0.021 + Math.abs(Math.sin(9 * t + j * 0.81)) * 0.069
    p('glow', j * 0.036 - 0.108, 1.19 + d * 0.5, 0.211, 0.023, d, 0.014, j > 4 ? 0xf5b82b : 0x8adc63)
  }
  p('pole', -0.391, 1.733, 0, 0.02, 0.91, 0.02, 0xbdbac3, 0, -0.38)
  p('ball', -0.223, 2.155, 0, 0.055, 0.055, 0.055, 0xbdbac3)
}

function bike(p) {
  for (const s of [-1, 1]) {
    p('wheel', s * 0.54, 0.329, 0, 0.652, 0.652, 0.43, iron)
    p('wheel', s * 0.54, 0.329, 0, 0.575, 0.575, 0.21, 0xa1968c)
    for (let i = 0; i < 5; i++)
      p('box', s * 0.54, 0.329, 0, 0.011, 0.56, 0.012, 0x877b71, 0, (i * Math.PI) / 5)
    p('ball', s * 0.54, 0.329, 0, 0.075, 0.075, 0.075, iron)
  }
  const bar = (x, y, u, v, c = 0x1e463f) =>
    p(
      'pole',
      (x + u) / 2,
      (y + v) / 2,
      0,
      0.048,
      Math.hypot(u - x, v - y),
      0.048,
      c,
      0,
      -Math.atan2(u - x, v - y),
    )
  bar(-0.54, 0.325, -0.21, 0.838)
  bar(-0.54, 0.325, 0, 0.33)
  bar(-0.23, 0.89, 0, 0.33)
  bar(-0.21, 0.83, 0.37, 0.83)
  bar(0, 0.33, 0.37, 0.83)
  bar(0.54, 0.325, 0.326, 0.996)
  bar(0.326, 0.996, 0.185, 0.964, iron)
  bar(-0.78, 0.707, -0.239, 0.707, iron)
  p('round', -0.24, 0.93, 0, 0.26, 0.068, 0.142, dark)
  p('wheel', 0, 0.328, 0.035, 0.253, 0.253, 0.37, iron)
  p('box', 0.189, 0.967, 0, 0.053, 0.057, 0.456, iron)
  p('ball', 0.19, 1.02, 0.107, 0.081, 0.082, 0.082, brass)
}
function corners(g, put, sign, t) {
  const near = (x, z) => Math.hypot(g.x - x, g.z - z) < 29
  // Listener requests hang from string under the newsstand's awning.
  if (dedications(g) && near(kiosk.x, kiosk.z)) {
    const p = local(put, kiosk.x, kiosk.z - 1.19, Math.PI)
    for (const side of [-1, 1]) {
      const offset = side * 2.27
      p('box', offset, 2.22, 0, 2.71, 0.025, 0.025, dark)
      for (let i = -3; i <= 3; i++) {
        const x = offset + i * 0.36
        const tilt = Math.sin(t * 1.7 + side + i * 0.71) * 0.092
        const y = 2.038 - 0.039 * Math.cos(i + side)
        p('box', x, y, 0, 0.312, 0.414, 0.019, [0xf5deb4, 0xf2ad85, 0xd1d7b8][(i + 4 + side) % 3], 0, tilt)
        p('box', x, 2.22, 0.017, 0.048, 0.118, 0.046, brass)
        for (let j = 0; j < 3; j++)
          p('box', x, y + 0.042 - j * 0.068, 0.013, j === 2 ? 0.146 : 0.218, 0.013, 0.009, dark, 0, tilt)
      }
    }
    sign(p, '松北点播台', 0, 2.28, 0.02, 1.7, 0.39, '#752f24', '#fff0b8')
  }
  if (near(12.8, 10.86)) supper(local(put, 12.8, 10.86, Math.PI), sign, t, business(g, kitchen).open)
  if (near(12.8, -10.86)) radioTable(local(put, 12.8, -10.86), t, business(g, hall).open)
  if (near(12.8, -29.14)) bike(local(put, 12.8, -29.14, Math.PI))
}
