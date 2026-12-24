import { streetSet } from './streetSet.js'
import { local } from './geometry.js'
import { person, sedan } from './models.js'
import { active, file, scene, points, range } from './police.js'

const brass = 0xe7b260,
  ink = 0x202633,
  ivory = 0xffebc1
function exhibit(put, kind, elevation = 0) {
  const p = elevation ? (type, x, y, ...rest) => put(type, x, y + elevation, ...rest) : put
  if (!elevation) p('shade', 0, 0.024, 0, 0.98, 0.64, 1, 0x181620, 0, 0, -Math.PI / 2)
  if (kind === 'tape') {
    p('box', 0, 0.07, 0, 0.66, 0.107, 0.39, ink)
    p('box', 0, 0.129, 0.124, 0.53, 0.009, 0.056, ivory)
    for (const s of [-1, 1]) {
      p('pole', s * 0.152, 0.133, -0.027, 0.18, 0.019, 0.18, 0x697582)
      p('pole', s * 0.152, 0.149, -0.027, 0.092, 0.012, 0.092, ivory)
      p('pole', s * 0.152, 0.156, -0.027, 0.043, 0.012, 0.043, ink)
    }
  } else if (kind === 'case') {
    p('round', 0, 0.198, 0, 0.83, 0.37, 0.5, 0x693927)
    p('box', 0, 0.21, 0, 0.84, 0.027, 0.51, brass)
    for (const s of [-1, 1]) {
      p('box', s * 0.25, 0.2, 0, 0.059, 0.38, 0.518, ink)
      p('box', s * 0.25, 0.225, 0.266, 0.081, 0.075, 0.04, brass)
    }
    p('round', 0, 0.207, 0.293, 0.234, 0.043, 0.065, brass)
  } else if (kind === 'wire') {
    for (let j = 0; j < 6; j++)
      p('wheel', 0, 0.046 + j * 0.052, 0, 0.48, 0.48, 0.83, j % 2 ? 0xb76c41 : 0xdc944f, 0, 0, Math.PI / 2)
    p('box', 0.29, 0.055, 0.21, 0.36, 0.05, 0.055, 0xb76c41)
  } else if (kind === 'key') {
    p('wheel', -0.16, 0.073, 0, 0.25, 0.25, 1.3, brass, 0, 0, Math.PI / 2)
    p('box', 0.123, 0.073, 0, 0.39, 0.044, 0.066, brass)
    for (let i = 0; i < 3; i++) p('box', 0.16 + i * 0.069, 0.073, 0.06, 0.043, 0.043, 0.105, brass)
  } else if (kind === 'watch') {
    p('pole', 0, 0.09, 0, 0.44, 0.12, 0.44, brass)
    p('pole', 0, 0.16, 0, 0.365, 0.028, 0.365, ivory)
    p('box', 0.038, 0.18, -0.05, 0.02, 0.013, 0.16, ink, -0.6)
    p('box', 0, 0.182, 0.062, 0.019, 0.014, 0.124, ink)
    for (const s of [-1, 1]) p('box', 0, 0.068, 0.32 * s, 0.18, 0.047, 0.28, 0x6b4431)
  } else {
    p('box', 0, 0.055, 0, 0.48, 0.039, 0.651, ivory)
    for (let j = 0; j < 6; j++) p('box', 0, 0.08, j * 0.055 - 0.19, 0.36 - j * 0.016, 0.009, 0.017, ink)
    p('pole', 0.092, 0.08, 0.202, 0.12, 0.015, 0.12, 0xb33627)
  }
}

export function crimeScene(g, put, sign, t, view) {
  streetSet(g, put, sign, t)
  if (!active(g)) return
  const d = g.duty,
    site = scene(g),
    f = file(g)
  if (d.phase === 'call') return
  const car = d.fugitive
  if (car) {
    sedan(put, sign, car.x, car.z, car.angle, f.color, false, d.phase === 'act')
    const p = local(put, car.x, car.z, car.angle)
    sign(p, f.car, 0, 0.497, -2.306, 0.67, 0.181, '#14477c', '#f6faff', Math.PI)
    p('box', 0, 1.55, -0.39, 1.21, 0.05, 1.42, ink)
    for (const s of [-1, 1]) p('box', s * 0.52, 1.626, -0.39, 0.052, 0.095, 1.42, 0xb2bcc3)
    p('pool', 0, 0.052, 0, 4.4, 6, 1, 0xfa4318, 0, 0, -Math.PI / 2)
  }
  if (range(g, site) > 38) return
  const side = Math.sign(site.z - Math.round(site.z / 40) * 40)
  if (d.phase === 'act') {
    const run = Math.max(0, (d.elapsed - 1.46) / 3.14)
    const x = site.x + (car ? car.x - site.x : 8) * run
    const z = site.z + (car ? car.z - site.z : 0) * run * 0.88
    const heading = run
      ? Math.atan2(car ? car.x - site.x : 8, car ? car.z - site.z : 0)
      : side > 0
        ? 0
        : Math.PI
    person(put, x, z, heading, 6, t * 13, t, true, run ? 1 : 0.14)
    const p = local(put, x, z, heading)
    if (car) {
      const h = 0.79 + 0.24 * Math.sin(Math.min(1, d.elapsed / 1.46) * Math.PI)
      if (d.id === 0) {
        p('round', 0.34, h, 0.317, 0.58, 0.246, 0.38, ink)
        p('box', 0.34, h + 0.05, 0.51, 0.36, 0.042, 0.02, 0x777888)
        for (let j = 0; j < 3; j++)
          p('glow', 0.25 + j * 0.08, h - 0.042, 0.513, 0.051, 0.028, 0.034, j ? 0x8acc92 : 0xfe3718)
      } else if (d.id === 1) {
        exhibit(local(p, 0.34, 0.3), 'case', h - 0.294)
      } else if (d.id === 3) {
        exhibit(local(p, 0.34, 0.3), 'wire', h - 0.176)
      } else {
        for (let i = 0; i < 5; i++)
          p('box', 0.34, h + i * 0.048, 0.3, 0.521, 0.042, 0.42, i % 2 ? ivory : 0xdfd7bc)
        p('box', 0.34, h + 0.09, 0.3, 0.036, 0.249, 0.43, 0xa47539)
      }
    } else if (d.elapsed < 1.5) {
      const a = d.elapsed / 1.5
      put(
        'box',
        x + a * 1.5,
        1 - a * a * 0.93,
        z + a * 0.49,
        0.249,
        0.049,
        0.209,
        d.id === 2 ? brass : ivory,
        t * 6,
        t * 4,
      )
    }
  }
  const field = points(g)
  for (const point of field) {
    const i = point.slot
    if (view?.exhibit && view.exhibit.slot !== i) continue
    if (i > 2) {
      const inFrame = view?.exhibit?.slot === i
      person(
        put,
        point.x,
        point.z,
        inFrame ? (side === 1 ? Math.PI : 0) - 0.162 : Math.atan2(g.x - point.x, g.z - point.z),
        i === 3 ? 4 : 5,
        0,
        t,
        true,
        inFrame ? { run: 0, acting: { ...view.pose, mood: d.revised ? 6 : d.asked.includes(i) ? 4 : 0 } } : 0,
        false,
        i + d.id * 3,
      )
      continue
    }
    const p = local(put, point.x, point.z, side === -1 ? -0.2 : Math.PI + 0.25)
    exhibit(p, f.items[i][0])
    if (d.phase !== 'act') {
      const color = d.seen.includes(i) ? 0x369b91 : 0xffbc28
      for (const s of [-1, 1]) p('box', -0.57, 0.181, 0.076 * s, 0.34, 0.365, 0.027, color, 0, 0, s * 0.43)
      sign(
        p,
        '' + (i + 1),
        -0.57,
        0.193,
        0.132,
        0.214,
        0.234,
        d.seen.includes(i) ? '#328c7a' : '#ffb629',
        '#17222e',
      )
      p('pool', 0, 0.03, 0, 1.8, 1.6, 1, color, 0, 0, -Math.PI / 2)
    }
  }
  if (d.phase === 'act') return
  // Striped tape behind the exhibits leaves the player's path clear.
  const p = local(put, site.x, site.z + side * 1.85, side > 0 ? Math.PI : 0)
  for (const s of [-1, 1]) {
    p('box', 3.75 * s, 0.071, 0, 0.49, 0.128, 0.49, ink)
    p('pole', 3.75 * s, 0.52, 0, 0.084, 0.99, 0.084, 0xc14a27)
    p('ball', 3.75 * s, 1.05, 0, 0.14, 0.14, 0.14, brass)
  }
  for (let j = 0; j < 2; j++) {
    const y = 0.94 - j * 0.32
    p('box', 0, y, 0, 7.5, 0.115, 0.015, 0xffbe30)
    for (let k = 0; k < 24; k++) p('box', -3.53 + k * 0.307, y, 0, 0.112, 0.147, 0.026, ink, 0, -0.59)
  }
}
