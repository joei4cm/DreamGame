import { crownOffset } from './fibreShape.js'
// A salon style is one opaque instanced mesh, including its silhouette wisps.
// Control points are millimetres relative to the ear line. The B channel runs
// across each lock so the fibre highlights bend with its path, even on the bun.
import { comb } from './combData.js'
import { scalp } from './bodyPanels.js'
import * as T from 'three'
const { PI, sin, cos, max, min, sqrt, exp } = Math
const tau = PI * 2
export function haircut(style, tucked = false, cut = '') {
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
          depth * fit * 0.001 -
            (long || tucked || cap
              ? 0
              : crownOffset(x * 0.001, 1.6 + (y - max(0, y - 95) * 0.22) * 0.001, depth * 0.001)),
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
  const part = cut === 'driver' ? -0.21 : style === 'part' ? 0.36 : bun ? -0.12 : -0.38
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
      42 +
      (long ? 57 : 53) * front -
      (bob ? 173 : bun ? 59 : 78) * back -
      22 * exp(-((f - 0.49) ** 2) / 0.022) +
      4 * h +
      volume * 1.6
    const hairline = 1 - (bob ? 0.095 * front : 0.102 + 0.21 * min(1, back * 2.1)) * max(0, 1 - 7 * t)
    const level = bottom + ((cap ? 156 : long ? 173 : 164) - bottom) * sin(t * PI * 0.5)
    const r = sqrt(max(0, 1 - (max(0, level - 59) / (cap ? 97 : long ? 114 : 105)) ** 2))
    const crown = Math.min(21, Math.round(t * 21))
    const u = Math.round((a * 40) / tau) % 40
    const at = 2 * (40 * crown + u)
    // Scanned crown registered to the meridians of the skull. The lower
    // curls, glued fringe and the brim of a cap have their own silhouette.
    const row = Math.round(30 * t)
    const column = (Math.round((112 * a) / tau) + (cut === 'driver' ? 0 : 6)) % 112
    const roll = long || cap || tucked ? 0 : comb[row * 112 + column] * 0.001
    const relief = 1 + scalp[at] * 0.00052 + roll
    const shape = relief * hairline * (1 + 0.01 * volume + 0.018 * sin(4 * a + 2 * t) - 0.039 * ridge) * r
    const volumeBack = bob ? 24 : 0
    return [
      (long ? 90 : 86) * h * shape + 5 * t * part,
      level + 73 * t * roll - ridge * 7 * sin(t * PI),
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
      const fall = short ? -2 : bob ? 4 : bun ? -2 : 0
      const lift = short ? 9 : bun ? 10 : 13
      const points = [
        [-s * (31 + 6 * cos(d)), 105 + spread * 38, 73 - 81 * spread],
        [-s * 8, 102 - fall + lift + spread * 41 + 4.5 * phase, 102 - 61 * spread],
        [s * (38 + 16 * spread), 91 - fall + spread * 53 + phase * 4, 93 - 77 * spread],
        [s * (74 + 6 * spread), 69 - fall * 0.63 + spread * 47 + phase * 3, 54 - 74 * spread],
        [s * (78 - 10 * spread), 26 + spread * 49 + phase * 8, 8 - 75 * spread],
      ]
      lock(points, 5.3 + 1.1 * cos(j * 6.93), 1.52, 0.87 + 0.21 * phase, 14)
      // Fine loose hairs break the parallel sheen on the swept part.
      if (cut === 'driver' || short) {
        for (let v = 0; v < 3; v++) {
          const strand = points.map(([x, y, z], i) => [
            x + s * (sin(5 * j + v * 1.3 + i) * 3 + 2),
            y + 3.1 * sin(j * 1.4 + i + v * 2) + i * 0.7,
            z + 4.4 * cos(i * 1.6 + j - v) + 1.8,
          ])
          lock(strand, 0.47 + 0.15 * phase, 0.37, 0.93 + 0.39 * cos(j + v), 10)
        }
      }
      if (j < 4) {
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
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < (cap ? 5 : 9); i++) {
      const t = i / 8
      lock(
        [
          [s * 66, 87, 46],
          [s * (71 + 7 * t), 66, 55 - 14 * t],
          [s * (69 + 6 * t), 44, 46 - 14 * t],
          [s * (66 + 7 * t), (cap ? 36 : 24) + sin(23 * t) * 5 + 12 * t, 37 - 8 * t],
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
    // Sweep from a soft hairline towards the crown instead of drawing
    // several parallel strands down across the brow.
    for (const dir of [-1, 1])
      for (let i = 0; i < 49; i++) {
        const f = i / 49,
          j = sin(31 * i),
          d = dir * (f * 69 + j * 2)
        const y = 99 - 36 * f ** 2 + 2 * sin(8 * f) + 2 * j
        const z = 89 - 35 * f ** 2
        lock(
          [
            [d, y, z - 6],
            [d + dir * 2, y + 6, z + 4],
            [d + dir * (8 + 3 * j), y + 17, z + 1],
            [d * 0.88 + dir * 14, y + 36, z - 15],
          ],
          0.49 + 0.22 * j,
          0.44,
          1.19 + 0.38 * j,
          9,
        )
      }
  }
  if (bob) {
    // A curved underlayer keeps highlights on the outer locks separated
    // without exposing the background between them at oblique angles.
    sweep(16, 100, (t, a) => {
      const angle = 1.84 * sin(a),
        edge = 1 - 0.12 * max(0, cos(a))
      const curl = 0.2 * (1 - t) ** 3
      const rad = edge * (1 - 0.28 * t ** 3 - 0.096 * (1 - t) ** 3)
      const y = -117 + 224 * t + 5 * cos(7 * a) + 11 * Math.abs(sin(angle)) * (1 - t)
      const bend = angle * (1 - 0.12 * (1 - t) ** 3) + 0.039 * sin(t * 6 + angle)
      return [
        89 * rad * sin(bend),
        y,
        -16 - 123 * rad * cos(bend) - curl * 94 + 0.016 * y,
        0.56 + 0.16 * sin(22 * bend + 2 * t),
        112 * bend + 3 * t,
      ]
    })
    for (let i = -67; i <= 67; i++) {
      const theta = i * 0.0178
      const f = sin(i * 71.93),
        g = cos(i * 2.82),
        h = sin(i * 0.46)
      const a = theta * 1.62
      const xx = sin(a),
        zz = cos(a)
      const side = Math.sign(i),
        curl = sin(i * 0.18 + 2)
      const width = 90 + 3 * h + 1.6 * f
      const len = -126 + 7 * h + 6 * curl + 7 * f + 6 * zz + 24 * Math.abs(i / 67) ** 6
      const path = [
        [53 * xx + 1, 134, -13 - 56 * zz],
        [85 * xx, 94, -13 - 102 * zz],
        [width * xx, 48, -10 - 121 * zz],
        [(width + 4) * xx + side * h, -16, -7 - 130 * zz + 6 * curl],
        [
          (width + 2) * sin(a - 0.15 * side) + 5 * curl,
          -72 + 7 * g,
          -12 - 131 * cos(a - 0.145 * side) + 6 * h,
        ],
        [
          (width - 12 + 6 * g) * sin(a - 0.19 * side) + 5 * curl,
          len,
          -15 - 117 * cos(a - 0.225 * side) + 10 * curl,
        ],
      ]
      // Bring a few lengths forward over the temples.
      if (Math.abs(i) > 54)
        for (let k = 1; k < 6; k++) path[k][2] += (Math.abs(i) - 54) * (k === 1 ? 0.9 : 1.58)
      lock(path, 6.4 + f, 2.7 + 0.44 * g, 1.23 + 0.21 * h + 0.28 * f, 13)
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
  if (!bun && !bob) {
    // Stagger the nape. Layers follow the occipital curve, with sides
    // clipped closer than the crown and an angled sweep at the back.
    for (let i = -53; i <= 53; i++) {
      const a = i * 0.026,
        f = sin(i * 42.56),
        g = cos(i * 13.55)
      // Taper the driver's cut at the nape. Leave a broken, asymmetric
      // transition around the crown instead of a hard horizontal shelf.
      const sweepBack = cut === 'driver' ? 1 - sin(a) ** 2 : 0
      const wisp = sweepBack * (4.5 * sin(19 * a + 0.7) + 2.9 * f + 1.7 * g)
      const h = -42 + 34 * sin(a) ** 4 + f * 2 + 3 * g - 12 * sweepBack + wisp
      const path = [
        [41 * sin(a - 0.26), 147, -15 - 53 * cos(a - 0.26)],
        [75 * sin(a - 0.21), 117 + wisp, -17 - (92 + wisp * 0.47) * cos(a - 0.21)],
        [83 * sin(a - 0.15), 64, -16 - (106 + wisp) * cos(a - 0.15)],
        [86 * sin(a - 0.04), 24 + 10 * g, -13 - 111 * cos(a - 0.04)],
        [77 * sin(a + 0.04), h + 18, -13 - 96 * cos(a + 0.04)],
        [68 * sin(a + 0.08), h, -12 - (78 - wisp) * cos(a + 0.08)],
      ]
      // Under a uniform cap only the hair below the band is exposed.
      lock(cap ? path.slice(2) : path, 3.1 + 1.04 * f, 1.31 + 0.42 * g, 1.18 + 0.25 * f, cap ? 6 : 12)
    }
  }
  // Break up the straight cut above the ears with tapered temple locks.
  // The tapered hairs stay out of the low-detail street mesh.
  if (!long)
    for (const side of [-1, 1])
      for (let k = 0; k < 24; k++) {
        const u = k / 24,
          bend = sin(2.72 * k + side)
        const z = 35 - 53 * u
        lock(
          [
            [side * 72, 79, z + 9],
            [side * (81 + 2 * bend), 53, z + 5],
            [side * (80 + 2 * bend), 32, z - 3],
            [side * (77 + 3 * bend), 6 + 17 * u + 8 * bend, z - 4],
          ],
          1.35,
          0.8,
          0.99 + 0.22 * bend,
          6,
        )
      }
  // The nape and sideburns stay visible in the chase camera. Clip the
  // officer's neckline, leave curls outside the mechanic's cap, and
  // feather the older conductor's silver temples.
  if (cap) {
    // Blend the temple into the area above the ear under a peaked cap.
    for (const side of [-1, 1])
      for (let j = 0; j < 26; j++) {
        const t = j / 25,
          h = sin(j * 5.22)
        lock(
          [
            [side * 66, 93, 36 - 91 * t],
            [side * 78, 74, 42 - 102 * t],
            [side * (81 + 3 * h), 48, 39 - 104 * t],
            [side * (79 - 5 * t), 22 + 6 * h, 34 - 102 * t],
            [side * 74, 12 + 7 * h - 14 * t, 29 - 99 * t],
          ],
          3.9,
          2.2,
          1 + 0.32 * h,
          10,
        )
      }
  }
  if (cap && cut && cut !== 'uniform') {
    for (let j = -32; j <= 32; j++) {
      const a = j * 0.045,
        bend = sin(j * 3.17 + 1),
        tip = cos(j * 1.74)
      const reach = cut === 'garage' ? 14 : 5
      const point = (r, y, t) => [r * sin(a + t) * 0.77, y, -14 - r * cos(a + t)]
      lock(
        [
          point(94, 56, 0),
          point(111, 27, 0.05 * bend),
          point(103, 2, 0.08 * bend),
          point(95, -14 + 19 * sin(a) ** 2, 0.11 * bend),
          point(91 + tip * reach, -34 + 34 * sin(a) ** 2 + tip * reach, 0.04 * bend),
        ],
        2.6 + 0.65 * tip,
        1.7,
        cut === 'silver' ? 1.32 + 0.55 * tip : 1.12 + 0.32 * bend,
        9,
      )
    }
  }
  // Broken hairline and independent tapered sideburns. Keep the shorter
  // temple hairs beneath the caps and let a few strands clear the ear.
  for (const side of [-1, 1]) {
    for (let i = 0; i < 32; i++) {
      const f = i / 32,
        j = sin(i * 45 + side),
        h = cap ? 56 : 71
      const x = side * (68 + f * 12 + 2 * j)
      const depth = 47 - f * 51
      lock(
        [
          [x, h + 6, depth],
          [x + side * 5, h - 7, depth + 3],
          [x + side * (4 + 2 * j), h - 24, depth + 9],
          [x + side * 1.6, h - 37 + j * 9, depth + 12 + 4 * j],
        ],
        0.56 + 0.24 * j,
        0.37,
        1.22 + 0.28 * j,
        5,
      )
    }
    if (!cap)
      for (let i = 0; i < 34; i++) {
        const u = 0.47 + 0.51 * (0.5 + 0.5 * sin(i * 78.47)),
          j = sin(i * 23 + side),
          x = side * (u * 66 + 2 * j)
        const y = 97 - 34 * u * u + 4 * j
        const z = 88 - 35 * u * u
        lock(
          [
            [x * 0.86, y + 24, z - 12],
            [x + 3 * side, y + 12, z + 4],
            [x + 2 * j, y - 1, z + 3],
            [x + side * (6 + j * 3), y - 3 + j * 6, z - 6],
          ],
          0.32,
          0.26,
          1.06 + 0.41 * j,
          5,
        )
      }
  }
  for (let i = 0; i < p.length; i += 3) {
    const x = p[i],
      y = p[i + 1] - 1.6,
      z = p[i + 2]
    const neck = min(1, max(0, (0.053 - y) * 12))
    if (cut === 'uniform') {
      p[i] *= 1 - 0.066 * neck
      p[i + 1] += 0.019 * neck
      p[i + 2] *= 1 - 0.082 * neck
    } else if (cut === 'silver') {
      c[i] *= 1 + max(0, (Math.abs(x) - 0.045) * 14) * (0.72 + 0.34 * sin(c[i + 2]))
      p[i + 1] -= 0.011 * neck
    } else if (cut === 'garage') {
      p[i + 2] += neck * 0.005 * sin(213 * x + 71 * y)
      p[i + 1] -= 0.009 * neck
    } else if (cut === 'driver') {
      const brow = max(0, min(1, z * 17)) * max(0, min(1, (0.144 - y) * 16))
      p[i + 1] += 0.014 * brow * (0.44 + sin(x * 29) ** 2)
      // Break up the straight neckline visible from the rear street camera.
      const nape = neck * min(1, max(0, (-z - 0.017) * 24))
      p[i + 1] -= nape * (0.021 + 0.004 * sin(168 * x) + 0.003 * sin(407 * x + 32 * z))
      p[i + 2] += nape * 0.008
      p[i] += 0.005 * sin(z * 27) * neck
      c[i] *= 1.19 + 0.13 * sin(c[i + 2] * 2)
    } else if (bob && y < 0.012) {
      const ends = min(1, (0.012 - y) * 6.8)
      p[i + 1] += ends * (tucked ? 0.048 : 0.014 * sin(x * 21))
      p[i] *= 1 + ends * (tucked ? -0.06 : 0.048)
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
