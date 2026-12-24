// A salon style is one opaque instanced mesh, including its silhouette wisps.
// Control points are millimetres relative to the ear line. The B channel runs
// across each lock so the fibre highlights bend with its path, even on the bun.
import * as T from 'three'
const { PI, sin, cos, max, min, sqrt, exp } = Math
const tau = PI * 2
export function haircut(style) {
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
        const fringe = 0.76 * min(1, max(0, (z - 43) * 0.036)) * min(1, max(0, (y - 62) * 0.026))
        const depth = z - (z - zFront) * fringe
        p.push(x * 0.001, 1.6 + y * 0.001, depth * 0.001)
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
  sweep(15, 48, (t, a) => {
    const f = cos(a),
      h = sin(a),
      front = max(f, 0),
      back = max(-f, 0)
    const ridge = exp(-((h - part) ** 2) / 0.008) * front
    const flow = a + 0.08 * t * (h - part) + 0.035 * sin(7 * a + 2 * t)
    const volume = cos(flow * 26) + 0.44 * sin(flow * 37)
    const bottom =
      54 +
      38 * front -
      (bob ? 194 : bun ? 59 : 91) * back -
      38 * exp(-((f - 0.36) ** 2) / 0.012) +
      4 * h +
      volume * 1.8
    const hairline = bob ? 1 : 1 - 0.276 * min(1, back * 1.8) * max(0, 1 - 4.2 * t)
    const level = bottom + ((cap ? 156 : long ? 173 : 164) - bottom) * sin(t * PI * 0.5)
    const r = sqrt(max(0, 1 - (max(0, level - 59) / (cap ? 97 : long ? 114 : 105)) ** 2))
    const shape = hairline * (1 + 0.018 * volume + 0.018 * sin(4 * a + 2 * t) - 0.039 * ridge) * r
    const volumeBack = bob ? 24 : 0
    return [
      (long ? 90 : 86) * h * shape + 5 * t * part,
      level - ridge * 7 * sin(t * PI),
      -14 + f * (f > 0 ? 110 : long ? 114 : 110) * shape - back * volumeBack * (1 - t),
      (0.89 + 0.19 * volume - 0.42 * ridge) * (0.56 + 0.44 * min(1, t * 7)),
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
        bright * (0.72 + 0.51 * cos(a) + 0.12 * cos(a * 3 + phase)) * (0.78 + 0.22 * sin(t * PI)),
        phase + w * sin(a) + sin(5 * t + phase) * 0.45,
      ]
    })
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
  if (!cap) {
    const side = part < 0 ? 1 : -1,
      fringe = style === 'bob'
    for (let i = 0; i < 6; i++) {
      const z = 1.6 * i,
        y = 5.3 * i,
        low = fringe ? 22 : style === 'part' ? 11 : 0
      lock(
        [
          [-side * 39, 109 + y, 60 - z],
          [side * -19, 110 + y - low * 0.81, 92 - z],
          [side * 32, 94 + y - low, 96 - z],
          [side * 68, 77 + y - low * 0.52, 64 - z],
          [side * 84, 55 + y, 3],
        ],
        11 + i,
        5.7,
        1.1 + 0.13 * cos(i * 2),
      )
    }
    for (let i = 0; i < 4; i++) {
      lock(
        [
          [-side * 38, 103 + 7 * i, 59],
          [-side * 54, 97 + 7 * i, 84 - 4 * i],
          [-side * 74, 79 + 6 * i, 57 - 2 * i],
          [-side * 88, 40 + 9 * i, 9],
        ],
        11,
        6,
        1.06,
      )
    }
    if (fringe || style === 'part') {
      for (let i = 0; i < 5; i++) {
        lock(
          [
            [-side * (38 - i * 3), 113, 71],
            [side * (-19 + 5 * i), 94, 92 + i],
            [side * (1 + i * 9), 76, 94 - i * 2],
            [side * (32 + i * 7), 54 + i * 2, 89 - i * 6],
          ],
          0.8 + i * 0.28,
          1.1,
          1.43,
        )
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(c, 3))
  geo.setIndex(ind)
  geo.computeVertexNormals()
  return geo
}
