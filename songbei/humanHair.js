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
    ind = [],
    distant = []
  function sweep(n, m, at, keep = true) {
    const first = ind.length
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
    if (keep) for (let i = first; i < ind.length; i++) distant.push(ind[i])
  }
  const bob = style === 'bob',
    bun = style === 'bun',
    cap = style === 'cap'
  const long = bob || bun
  const part = style === 'part' ? 0.36 : bun ? -0.12 : -0.38
  // Forehead, temples, sideburns and neckline.
  sweep(30, 112, (t, a) => {
    const f = cos(a),
      h = sin(a),
      front = max(f, 0),
      back = max(-f, 0)
    const ridge = exp(-((h - part) ** 2) / 0.008) * front
    const flow = a + 0.24 * t * (h - part) + 0.048 * sin(5 * a + 3 * t) + 0.15 * t * t
    const volume = cos(flow * 26) + 0.44 * sin(flow * 37)
    const bottom =
      43 +
      (long ? 55 : 50) * front -
      (bob ? 173 : bun ? 59 : 87) * back -
      22 * exp(-((f - 0.49) ** 2) / 0.022) +
      4 * h +
      volume * 1.6
    const hairline = bob ? 1 : 1 - (0.095 + 0.21 * min(1, back * 2.1)) * max(0, 1 - 5 * t)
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
      (0.92 + scalp[at + 1] * 0.0013 + 0.081 * volume - 0.42 * ridge) * (0.56 + 0.44 * min(1, t * 7)),
      flow * 125,
    ]
  })
  let seed = 1
  // Flattened locks, oriented using the radial normal of the skull.
  function lock(points, w, h = 0.56 * w, bright = 1, n = 8) {
    const spline = new T.CatmullRomCurve3(points.map((v) => new T.Vector3(...v)))
    const phase = seed++ * 37
    let q, normal, side, k, at
    sweep(
      n,
      w < 3 ? 5 : 8,
      (t, a) => {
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
      },
      w > 5 || (bob && w > 3 && seed % 2 === 0),
    )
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
      if (k % 3 === 0 && !bun && bob)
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
    for (let j = 0; j < 22; j++) {
      const spread = j / 21
      const d = spread * 1.7
      const phase = sin(j * 3.44)
      const fall = short ? 3 : bob ? 11 : bun ? 5 : 6
      const lift = short ? 9 : bun ? 10 : 13
      const points = [
        [-s * (31 + 6 * cos(d)), 105 + spread * 38, 73 - 81 * spread],
        [-s * 8, 102 - fall + lift + spread * 41 + 2 * phase, 102 - 61 * spread],
        [s * (38 + 16 * spread), 91 - fall + spread * 53 + phase * 4, 93 - 77 * spread],
        [s * (74 + 6 * spread), 69 - fall * 0.63 + spread * 47 + phase * 3, 54 - 74 * spread],
        [s * (78 - 10 * spread), 26 + spread * 49 + phase * 8, 8 - 75 * spread],
      ]
      lock(points, 5.6 + 1.5 * cos(j * 6.93), 2.6, 1.03 + 0.23 * phase, 14)
      if (j < 8) {
        const ends = points.map(([x, y, z], k) => [
          x + sin(j * 3 + k) * 3,
          y - 3 - 3 * cos(k * 0.7 + j * 5),
          z + 4,
        ])
        lock(ends, 0.6 + 0.29 * phase, 0.4, 1.47, 14)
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
      const w = 0.32 + 0.11 * cos(27 * t),
        h = bob ? 9 : 16
      lock(
        [
          [-s * (32 - 8 * t), 105, 79],
          [s * (-24 + 11 * t), 84 + h + 15 * t, 99 + 2 * cos(i * 3)],
          [s * (2 + 39 * t), 65 + h + 17 * t + sin(t * 19) * 4, 99 - 6 * t],
          [s * (13 + 55 * t), 61 + h + 8 * t + 6 * cos(i * 2.1), 96 - 31 * t * t],
        ],
        w,
        0.31,
        1.2 + 0.25 * sin(i),
        14,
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
  }
  // Comb an irregular curtain from the parietal ridge down past the ears.
  // Each strand follows a curved parting and curls in at its own length.
  // Fine outer fibres share the same sweep, so tips never float free.
  if (!cap) {
    // Wisps between the parting and temples soften the cap at the roots.
    for (const dir of [-1, 1])
      for (let i = 0; i < 31; i++) {
        const a = i / 30,
          r = cos(i * 7.2),
          h = sin(4.173 * i)
        const x = dir * (6 + 63 * a)
        const y = 93 - 33 * a * a + 3 * r
        const z = 94 - 32 * a * a
        lock(
          [
            [x * 0.86, y + 20, z - 8],
            [x, y + 3, z + 1.9 * h],
            [x + dir * (4 + 5 * a), y - 3 + 3 * h, z - 2 * a],
            [x + dir * (12 - 5 * a), y - 7 - 7 * a + 3 * h, z - 6 - 9 * a],
          ],
          0.34 + 0.17 * r,
          0.35,
          1.48 + 0.26 * h,
          6,
        )
      }
  }
  if (bob) {
    for (let i = -67; i <= 67; i++) {
      const theta = i * 0.0178
      const u = sin(theta),
        v = cos(theta)
      const f = sin(i * 71.93),
        g = cos(i * 2.82),
        h = sin(i * 0.46)
      const a = theta * 1.62
      const xx = sin(a),
        zz = cos(a)
      const side = Math.sign(i),
        curl = sin(i * 0.18 + 2)
      const width = 93 + 3 * h + 1.6 * f
      const len = -108 + 7 * h + 4 * curl + 10 * f + 8 * zz
      const path = [
        [53 * xx + 1, 134, -13 - 56 * zz],
        [85 * xx, 94, -13 - 102 * zz],
        [width * xx, 48, -10 - 121 * zz],
        [(width + 4) * xx + side * h, -16, -16 - 130 * zz],
        [(width + 1) * sin(a - 0.055 * side) + 4 * curl, -72 + 7 * g, -21 - 131 * cos(a - 0.055 * side)],
        [(width - 10 + 6 * g) * sin(a - 0.115 * side) + 4 * curl, len, -29 - 118 * cos(a - 0.12 * side)],
      ]
      // Bring a few lengths forward over the temples.
      if (Math.abs(i) > 54)
        for (let k = 1; k < 6; k++) path[k][2] += (Math.abs(i) - 54) * (k === 1 ? 0.9 : 1.58)
      lock(path, 5.2 + f, 1.8 + 0.44 * g, 1.23 + 0.21 * h + 0.28 * f, 13)
      if (i % 2)
        lock(
          path.map(([x, y, z], j) => [x + (3 + j * 0.52) * xx, y + 2 - j * 1.56, z - (4 + j * 0.49) * zz]),
          0.37 + 0.18 * f,
          0.32,
          1.42 + 0.24 * g,
          14,
        )
    }
  }
  if (!cap && !bun && !bob) {
    // Stagger the nape. Layers follow the occipital curve, with sides
    // clipped closer than the crown and an angled sweep at the back.
    for (let i = -53; i <= 53; i++) {
      const a = i * 0.026,
        f = sin(i * 42.56),
        g = cos(i * 13.55)
      const h = -52 + 53 * sin(a) ** 2 + f * 5
      const path = [
        [41 * sin(a - 0.26), 147, -15 - 53 * cos(a - 0.26)],
        [75 * sin(a - 0.21), 117, -17 - 92 * cos(a - 0.21)],
        [87 * sin(a - 0.15), 63, -16 - 111 * cos(a - 0.15)],
        [86 * sin(a - 0.04), 24 + 10 * g, -13 - 111 * cos(a - 0.04)],
        [77 * sin(a + 0.04), h + 18, -13 - 96 * cos(a + 0.04)],
        [66 * sin(a + 0.08), h, -9 - 84 * cos(a + 0.08)],
      ]
      lock(path, 3.1 + 1.04 * f, 1.31 + 0.42 * g, 1.18 + 0.25 * f, 12)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(c, 3))
  geo.setIndex(ind)
  geo.computeVertexNormals()
  // Use a subset of the same locks in the distance without another VBO.
  const far = new T.BufferGeometry()
  for (const [k, v] of Object.entries(geo.attributes)) far.setAttribute(k, v)
  far.setIndex(distant)
  geo.distant = far
  return geo
}
