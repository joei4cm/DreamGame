// A salon style is one opaque instanced mesh, including its silhouette wisps.
// Control points are millimetres relative to the ear line. The B channel runs
// across each lock so the fibre highlights bend with its path, even on the bun.
import { scalp } from './bodyPanels.js'
import * as T from 'three'
const { PI, sin, cos, max, min, sqrt, exp } = Math
const tau = PI * 2
export function haircut(style, tucked = false) {
  const p = [],
    c = [],
    ind = []
  function sweep(n, m, at) {
    const start = p.length / 3
    for (let j = 0; j <= n; j++)
      for (let i = 0; i < m; i++) {
        const [x, y, z, shade, flow] = at(j / n, (tau * i) / m)
        // Lay the fringe onto the forehead, remove the hard rim at the nape.
        const upper = max(0, y - 66)
        const dome = max(0, 1 - (x / 98) ** 2 - (upper / 119) ** 2)
        const zFront = 105 * sqrt(dome) - 9
        const fringe = 0.36 * min(1, max(0, (z - 43) * 0.036)) * min(1, max(0, (y - 62) * 0.026))
        const depth = z - (z - zFront) * fringe
        // Compress only the crown under a knitted hat. Leave the locks
        // beside the cheeks and below the ears outside the ribbed band.
        const fit = tucked ? 1 - 0.32 * min(1, max(0, (y - 53) / 25)) : 1
        p.push(
          x * fit * 0.001,
          1.6 + (y - max(0, y - 95) * (tucked ? 0.38 : 0.22)) * 0.001,
          depth * fit * 0.001,
        )
        c.push(shade, 3, flow)
        if (!j) continue
        const a = start + (j - 1) * m + i,
          b = start + (j - 1) * m + ((i + 1) % m)
        ind.push(a, b, a + m, b, b + m, a + m)
      }
  }
  const bob = style === 'bob',
    bun = style === 'bun',
    cap = style === 'cap'
  const long = bob || bun
  const part = style === 'part' ? 0.36 : bun ? -0.12 : -0.38
  // Forehead, temples, sideburns and neckline.
  sweep(16, 70, (t, a) => {
    const f = cos(a),
      h = sin(a),
      front = max(f, 0),
      back = max(-f, 0)
    const ridge = exp(-((h - part) ** 2) / 0.008) * front
    const flow = a + 0.08 * t * (h - part) + 0.035 * sin(7 * a + 2 * t)
    const volume = cos(flow * 26) + 0.44 * sin(flow * 37)
    const bottom =
      40 +
      58 * front -
      (bob ? 194 : bun ? 59 : 91) * back -
      22 * exp(-((f - 0.49) ** 2) / 0.022) +
      4 * h +
      volume * 1.6
    const hairline = bob ? 1 : 1 - 0.276 * min(1, back * 1.8) * max(0, 1 - 4.2 * t)
    const level = bottom + ((cap ? 156 : long ? 173 : 164) - bottom) * sin(t * PI * 0.5)
    const r = sqrt(max(0, 1 - (max(0, level - 59) / (cap ? 97 : long ? 114 : 105)) ** 2))
    const crown = Math.min(21, Math.round(t * 21))
    const u = Math.round((a * 40) / tau) % 40
    const at = 2 * (40 * crown + u)
    const relief = 1 + scalp[at] * 0.00052
    const shape = relief * hairline * (1 + 0.01 * volume + 0.018 * sin(4 * a + 2 * t) - 0.039 * ridge) * r
    const volumeBack = bob ? 24 : 0
    return [
      (long ? 90 : 86) * h * shape + 5 * t * part,
      level - ridge * 7 * sin(t * PI),
      -14 + f * (f > 0 ? 110 : long ? 114 : 110) * shape - back * volumeBack * (1 - t),
      (0.92 + scalp[at + 1] * 0.0013 + 0.157 * volume - 0.42 * ridge) * (0.56 + 0.44 * min(1, t * 7)),
      flow * 94,
    ]
  })
  let seed = 1
  // Flattened locks, oriented using the radial normal of the skull.
  function lock(points, w, h = 0.56 * w, bright = 1, n = 8) {
    const spline = new T.CatmullRomCurve3(points.map((v) => new T.Vector3(...v)))
    const phase = seed++ * 37
    let q, normal, side, k, at
    sweep(n, w < 3 ? 5 : 8, (t, a) => {
      if (t !== at) {
        at = t
        q = spline.getPoint(t)
        const dir = spline.getTangent(t)
        normal = q.clone()
        normal.y = (normal.y - 65) * 0.56
        normal.z += 13
        side = dir.clone().cross(normal).normalize()
        normal = side.clone().cross(dir).normalize()
        k = 0.014 + 0.986 * Math.pow(sin(PI * t), 0.58)
      }
      const dx = sin(a) * k * w,
        dz = cos(a) * k * h
      const point = q.clone().addScaledVector(side, dx).addScaledVector(normal, dz)
      return [
        point.x,
        point.y,
        point.z,
        bright * (0.79 + 0.37 * cos(a) + 0.12 * cos(a * 3 + phase)) * (0.78 + 0.22 * sin(t * PI)),
        phase + w * sin(a) * 2.1 + sin(5 * t + phase) * 0.45,
      ]
    })
  }
  if (!cap) {
    for (let k = 0; k < 24; k++) {
      const side = k % 2 === 0 ? 1 : -1
      const d = sin(3.67 * k),
        a = cos(k * 0.87)
      const u = side * (69 + 12 * a)
      lock(
        [
          [u * 0.81, 126 + 6 * d, 52 - 8 * a],
          [u, 105 + d * 5, 58 - 12 * a],
          [side * (82 + 6 * a), 73 + d * 12, 34 - 13 * a],
          [side * (86 + 5 * a), 35 + d * 16 - (bob ? 49 : 0), 20 - 20 * a],
        ],
        1.03 + 0.38 * d,
        0.96,
        1.22 + 0.29 * a,
        6,
      )
      if (k % 3 === 0 && !bun)
        lock(
          [
            [u * 0.57, 99, -104],
            [u * 0.78, 70, -105],
            [u, 35, -84],
            [u * 0.88, 1 + 13 * d - (bob ? 62 : 0), -66],
          ],
          1.51,
          1.05,
          1.28,
          5,
        )
    }
  }
  for (const s of [-1, 1]) {
    // Loose lengths curl back behind the ears.
    if (bob) {
      for (let i = 0; i < 6; i++) {
        const z = 37 - i * 23,
          x = 91 - max(0, i - 2) ** 2 * 3
        lock(
          [
            [s * 56, 127, z * 0.59],
            [s * x, 68, z],
            [s * (x + 4), 0, z - 11],
            [s * (x + 4 * cos(i)), -76, z - 19],
            [s * (x - 24), -124 + 11 * cos(i * 4), z - 32],
          ],
          19,
          9,
          0.94 + 0.16 * sin(i * 8),
        )
      }
    }
    if (!cap) {
      lock(
        [
          [s * 58, 105, 39],
          [s * 77, 68, 51],
          [s * 78, 35, 42],
          [s * 76, 15, 39],
        ],
        6,
        4,
      )
      lock(
        [
          [s * 61, 87, 33],
          [s * 77, 54, 50],
          [s * 79, 33, 36],
          [s * 75, 9, 28],
        ],
        1.6,
      )
    }
    if (bun) {
      for (let i = 0; i < 6; i++) {
        const y = 127 - i * 19
        lock(
          [
            [s * 16, 120 - i * 10, 59 - i * 5],
            [s * (57 + i * 7), y, 9],
            [s * 51, y + 7, -85],
            [s * 26, 92, -129],
          ],
          14,
          9,
          1 + 0.13 * cos(i * 5),
        )
      }
      lock(
        [
          [s * 64, 99, 42],
          [s * 86, 53, 54],
          [s * 78, -10, 50],
          [s * 84, -44, 31],
        ],
        3.8,
      )
    }
  }
  if (bun) {
    for (let i = 0; i < 8; i++) {
      const angle = (tau * i) / 8
      const path = []
      for (let j = 0; j <= 7; j++) {
        const t = j / 7,
          b = angle + t * 2.54,
          r = 44 * sin(t * PI)
        path.push([sin(b) * r, 90 + cos(b) * r, -105 - 85 * t])
      }
      lock(path, 24, 12, 1)
    }
  }
  // Combed bands follow the crown and part. Each band ends in a separate
  // tapered point so the hairline holds up in side views and backlight.
  if (!cap) {
    const s = part < 0 ? 1 : -1,
      short = style === 'short'
    for (let j = 0; j < 16; j++) {
      const spread = j / 15
      const d = spread * 1.7
      const phase = sin(j * 3.44)
      const fall = short ? 5 : bob ? 21 : bun ? 8 : 14
      const lift = short ? 9 : bun ? 10 : 13
      const points = [
        [-s * (31 + 6 * cos(d)), 105 + spread * 38, 73 - 81 * spread],
        [-s * 8, 102 - fall + lift + spread * 41 + 2 * phase, 102 - 61 * spread],
        [s * (38 + 16 * spread), 91 - fall + spread * 53 + phase * 4, 93 - 77 * spread],
        [s * (74 + 6 * spread), 69 - fall * 0.63 + spread * 47 + phase * 3, 54 - 74 * spread],
        [s * (78 - 10 * spread), 26 + spread * 49 + phase * 8, 8 - 75 * spread],
      ]
      lock(points, 6 + 2 * cos(j * 6.93), 4.3, 1.03 + 0.18 * phase)
      if (j < 8) {
        const ends = points.map(([x, y, z], k) => [
          x + sin(j * 3 + k) * 3,
          y - 7 - 5 * cos(k * 0.7 + j * 5),
          z + 4,
        ])
        lock(ends, 1.07 + 0.4 * phase, 0.9, 1.62)
      }
    }
    for (let j = 0; j < 10; j++) {
      let f = j / 9
      lock(
        [
          [-s * 35, 106 + 39 * f, 68 - 75 * f],
          [-s * 60, 99 + 32 * f, 74 - 63 * f],
          [-s * 79, 66 + 49 * f, 42 - 54 * f],
          [-s * 85, 27 + 60 * f + sin(f * 40) * 7, -69 * f],
        ],
        6.2,
        4,
        1 + 0.18 * sin(j),
      )
    }
    // Thin asymmetric wavy fringe over the temples.
    for (let i = 0; i < (bun ? 0 : 10); i++) {
      const t = i / 10
      const w = 0.51 + 0.17 * cos(27 * t),
        h = short ? 9 : 4
      lock(
        [
          [-s * (32 - 8 * t), 105, 79],
          [s * (-24 + 11 * t), 84 + h + 15 * t, 99 + 2 * cos(i * 3)],
          [s * (2 + 39 * t), 65 + h + 17 * t + sin(t * 19) * 4, 99 - 6 * t],
          [s * (13 + 55 * t), 61 + h + 8 * t + 6 * cos(i * 2.1), 96 - 31 * t * t],
        ],
        w,
        0.86,
        1.2 + 0.25 * sin(i),
      )
    }
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < (cap ? 5 : 9); i++) {
      const t = i / 8
      lock(
        [
          [s * 66, 87, 46],
          [s * (73 + 8 * t), 66, 60 - 14 * t],
          [s * (72 + 6 * t), 44, 51 - 14 * t],
          [s * (70 + 8 * t), 23 + sin(23 * t) * 6, 41 - 8 * t],
        ],
        2.4,
        1.25,
        0.84 + 0.29 * sin(4 * i),
      )
    }
    if (bob)
      for (let i = 0; i < 12; i++) {
        const f = i / 11
        lock(
          [
            [s * 53, 92, 59],
            [s * (74 + 8 * f), 56, 61 - 16 * f],
            [s * (83 + f * 11), -22, 58 - 28 * f],
            [s * (76 + 12 * f), -87 + 6 * cos(i), 56 - f * 23],
            [s * (63 + 13 * f), -114 + 17 * sin(i * 4), 43 - 31 * f],
          ],
          2.9 + 1.5 * sin(i),
          2,
          1.18 + 0.39 * sin(i),
        )
      }
  }
  // Taper locks behind the crown into the nape. These remain attached to
  // the scalp on head turns, with an uneven, side-swept lower edge.
  if (!cap && !bun) {
    for (let i = -14; i <= 14; i++) {
      const a = i * 0.074,
        r = sin(a),
        d = cos(a),
        jitter = sin(i * 21.71)
      const h = (bob ? -139 : -50) + 37 * r * r + 5 * jitter
      const rear = bob ? -150 : -121
      lock(
        [
          [r * 42, 149, -52 * d - 10],
          [r * 74 + 5, 118, -94 * d - 17],
          [r * 86 + 3, 58, -113 * d - 15],
          [r * (bob ? 88 : 80), 11, rear * d - 11 * r * r],
          [r * (bob ? 90 : 63) + jitter * 2, h, (bob ? -151 : -94) * d - 13 * r * r],
        ],
        3.8 + 1.6 * jitter,
        2.1,
        1.05 + 0.22 * cos(i * 10),
        9,
      )
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(c, 3))
  geo.setIndex(ind)
  geo.computeVertexNormals()
  return geo
}
