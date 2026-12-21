import { doorLimits } from './boardingHinge.js'
import * as T from 'three'

// Coordinates in metres, looking down +Z. The beltline, glass, rubber,
// pillars and roof all use one set of hard points per vehicle. Window rake
// is independent at the A and C/D pillars. The wheel cutouts follow the
// individual axle spacing, within the common street collision footprint.
export const shells = {
  sedan: {
    base: 0.884,
    roof: 1.431,
    rear: -1.598,
    front: 1.173,
    back: -1.038,
    top: 0.49,
    track: 1.401,
    r: 0.317,
    taper: 0.142,
    posts: [-0.176],
  },
  wagon: {
    base: 0.922,
    roof: 1.5,
    rear: -2.138,
    front: 1.169,
    back: -1.918,
    top: 0.52,
    track: 1.401,
    r: 0.325,
    taper: 0.134,
    posts: [-1.17, -0.151],
  },
  coupe: {
    base: 0.834,
    roof: 1.29,
    rear: -1.863,
    front: 1.167,
    back: -0.83,
    top: 0.393,
    track: 1.275,
    r: 0.325,
    taper: 0.18,
    posts: [-0.542],
  },
  pickup: {
    base: 1.032,
    roof: 1.719,
    rear: -0.353,
    front: 1.379,
    back: -0.257,
    top: 0.904,
    track: 1.48,
    r: 0.364,
    taper: 0.106,
    posts: [],
  },
  van: {
    base: 1.111,
    roof: 1.975,
    rear: -2.16,
    front: 2.096,
    back: -2.04,
    top: 1.717,
    track: 1.285,
    r: 0.327,
    taper: 0.068,
    posts: [-1.003, 0.327],
  },
}
const mix = (a, b, t) => a + (b - a) * t
const tau = Math.PI * 2,
  sides = [-1, 1]

// Indexed patches. Split at hard edges and keep normals continuous within
// each pressing. Every model is instanced, including the glass and chrome.
function press() {
  const p = [],
    i = [],
    colors = [],
    uv = []
  function skin(rows, reverse = false) {
    const start = p.length / 3,
      stride = rows[0].length
    rows.forEach((row, j) =>
      row.forEach(([x, y, z, c], k) => {
        p.push(x, y, z)
        if (c != null) colors.push(...new T.Color(c).toArray())
        uv.push(k / (stride - 1), j / (rows.length - 1))
        if (!k || !j) return
        const a = start + j * stride + k - stride - 1,
          b = a + 1,
          d = a + stride,
          e = d + 1
        if (reverse) i.push(a, b, d, b, e, d)
        else i.push(a, d, b, b, d, e)
      }),
    )
  }
  function cap(row, end) {
    // The shoulder rolls back inward. Triangulate the outline instead of
    // projecting each vertex to a baseline, which would fold those faces.
    const start = p.length / 3
    const outline = row.map(([x, y, z]) => {
      p.push(x, y, z)
      uv.push(0.5 + x / 2, y)
      return new T.Vector2(x, y)
    })
    for (const [a, b, c] of T.ShapeUtils.triangulateShape(outline, [])) {
      i.push(start + a, start + (end > 0 ? b : c), start + (end > 0 ? c : b))
    }
  }
  function finish() {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    if (colors.length) g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    g.setIndex(i)
    g.computeVertexNormals()
    return g
  }
  return { skin, cap, finish }
}
const black = 0x121621,
  nickel = 0xb4b3a6
function stamp(type, s) {
  const body = press(),
    trim = press(),
    glass = press()
  const { r, track, base, roof, front, rear, back, top, taper } = s
  const sport = type === 'coupe',
    van = type === 'van',
    truck = type === 'pickup'
  const arch = r + 0.062
  const archX = [
    -2.233, -2.214, -2.174, -2.09, -1.979, -0.91, -0.47, 0, 0.43, 0.886, 1.915, 2.045, 2.143, 2.2, 2.222,
  ]
  for (const sign of sides) {
    for (let j = 0; j <= 14; j++) archX.push(sign * track + arch * Math.cos((j * Math.PI) / 14))
    for (const end of sides) archX.push(sign * track + end * (arch + 0.059))
  }
  const shellRows = [],
    mouldRows = []
  for (const z of archX.sort((a, b) => a - b)) {
    const dz = Math.abs(Math.abs(z) - track)
    const cut = dz <= arch + 0.0001
    const well = cut
      ? r + Math.sqrt(Math.max(0, arch * arch - dz * dz))
      : 0.218 + (van || truck ? 0.089 : 0)
    const lip = Math.max(0, 1 - (dz - arch) / 0.069)
    const tail = Math.max((Math.abs(z) - 2.001) / 0.238, 0)
    const round = tail ** 3
    const w = 0.908 - round * 0.16 + Math.min(lip, 1) * 0.022
    const bonnet = Math.max(z - front, 0) / (2.24 - front)
    const deck = Math.max(rear - z, 0) / Math.max(0.21, 2.24 + rear)
    const edge =
      base -
      (sport ? 0.176 : van ? 0.04 : 0.11) * bonnet ** 1.7 -
      (truck ? 0.043 : 0.056) * deck * deck -
      round * 0.056
    const beat = well + 0.027,
      middle = mix(beat, edge, 0.45)
    const arc = (x, y) => [x, y, z]
    const half = [
      arc(0.585, well + 0.012),
      arc(w - 0.022, well),
      arc(w, well + 0.014),
      arc(w + 0.005, beat),
      arc(w - 0.009, middle),
      arc(w - 0.009, mix(middle, edge, 0.72)),
      arc(w - 0.015, edge - 0.018),
      arc(w - 0.046, edge + 0.009),
      arc(w - 0.127, edge + 0.022),
      arc(w * 0.694, edge + 0.025),
      arc(w * 0.635, edge + 0.034),
      arc(w * 0.51, edge + 0.035),
    ]
    const row = [...half.map(([x, y, z]) => [-x, y, z]), arc(0, edge + 0.043), ...half.reverse()]
    shellRows.push(row)
    if (cut) mouldRows.push({ z, well, w })
  }
  body.skin(shellRows)
  for (const [j, end] of sides.entries()) {
    const topRow = j ? shellRows.at(-1) : shellRows[0]
    body.cap(topRow, end)
    for (const side of sides) {
      const rows = mouldRows.filter((row) => Math.sign(row.z) === end)
      const opening = rows.map(({ z, well, w }) => {
        const cos = (z - end * track) / arch,
          sin = (well - r) / arch
        return [
          [side * 0.574, well - 0.004, z, black],
          [side * (w + 0.009), well - 0.004, z, black],
          [side * (w + 0.012), well + 0.024 * sin, z + 0.024 * cos, 0x343135],
          [side * (w - 0.001), well + 0.029 * sin, z + 0.029 * cos, black],
        ]
      })
      trim.skin(opening, side > 0)
      // Flat dark inner liner seals the well behind the rolling tyre.
      trim.skin(
        rows.map(({ z, well }) => [
          [side * 0.581, 0.204, z, black],
          [side * 0.581, well + 0.006, z, black],
        ]),
        side > 0,
      )
      if (end === 1) {
        const line = [1.213, 1.393, 1.691, 1.903, 2.04, 2.09]
        if (!van)
          trim.skin(
            line.map((z) => {
              const x = (0.613 + (z - 1.271) * 0.037) * side
              const y =
                base + 0.035 - (sport ? 0.176 : 0.11) * (Math.max(z - front, 0) / (2.24 - front)) ** 1.7
              return [
                [x - 0.003, y, z, 0x342620],
                [x + 0.003, y, z, 0x342620],
              ]
            }),
          )
      }
    }
  }
  // Windshields bow in plan; the side window corners have a small radiused reveal.
  const levels = [0, 0.028, 0.055, 0.092, 0.26, 0.6, 0.884, 0.938, 0.975, 1]
  const width = (t) => 0.866 - taper * t + 0.016 * Math.sin(t * Math.PI)
  const level = (t) => mix(base + 0.004, roof - 0.018, t)
  const ends = (side, t) => (side === 1 ? mix(front, top, t) : mix(rear, back, t))
  const wind = (side, u, t) => [
    u * width(t),
    level(t) + 0.035 * (1 - u * u),
    ends(side, t) + side * (1 - u * u) * (side === 1 ? 0.075 : 0.05),
  ]
  const curve = [-1, -0.95, -0.865, -0.705, -0.45, 0, 0.45, 0.705, 0.865, 0.95, 1]
  for (const end of sides) {
    glass.skin(
      levels.map((t) => curve.map((u) => wind(end, u, t))),
      end > 0,
    )
    for (const strip of [
      [0, 0.072],
      [0.935, 1],
    ]) {
      trim.skin(
        strip.map((t) =>
          curve.map((u) => {
            const [x, y, z] = wind(end, u, t)
            return [x, y, z + 0.005 * end, black]
          }),
        ),
        end > 0,
      )
    }
  }
  for (const side of sides) {
    const pillar = (z, t, pad, c) => [(width(t) + pad) * side, level(t), z, c]
    const pane = (z, t, c) => pillar(z, t, 0.009, c)
    glass.skin(
      levels.map((t) => [pillar(ends(-1, t), t, 0), pillar(ends(1, t), t, 0)]),
      side < 0,
    )
    for (const end of sides) {
      const size = end === 1 ? 0.076 : van || type === 'wagon' ? 0.135 : sport ? 0.235 : 0.192
      trim.skin(
        levels.map((t) => {
          const z = ends(end, t)
          return [
            pane(z - end * (size + 0.026), t, black),
            pane(z, t, black),
            [(width(t) - 0.084) * side, level(t), z + end * 0.017, black],
          ]
        }),
        end * side < 0,
      )
      body.skin(
        levels.map((t) => {
          const z = ends(end, t)
          return [
            pillar(z - end * size, t, 0.018),
            pillar(z, t, 0.022),
            [(width(t) - 0.011) * side, level(t) + 0.004, z + end * 0.019],
            [(width(t) - 0.062) * side, level(t) + 0.006, z + end * 0.017],
          ]
        }),
        end * side < 0,
      )
    }
    for (const z of s.posts) {
      trim.skin(
        levels.map((t) => [-0.059, -0.035, 0.035, 0.059].map((d) => pane(z + d - 0.05 * t, t, black))),
        side < 0,
      )
    }
    const spans = (t) => mix(ends(-1, t), ends(1, t), 0.5)
    for (const [a, b, c] of [
      [0, 0.048, black],
      [0.048, 0.065, sport ? black : nickel],
      [0.927, 0.973, black],
      [0.973, 1, nickel],
    ]) {
      trim.skin(
        [a, b].map((t) => [ends(-1, t), spans(t), ends(1, t)].map((z) => pane(z, t, c))),
        side < 0,
      )
    }
  }
  // Rolled roof panel with an inset drip line. Side rails sit above the same curve.
  const lid = [0, 0.016, 0.055, 0.155, 0.45, 0.765, 0.93, 0.982, 1].map((t) =>
    curve.map((u) => {
      const belt = Math.sin(Math.PI * t) ** 0.55
      return [
        u * (width(1) + 0.03 - 0.024 * (1 - belt)),
        roof - 0.026 + 0.062 * (1 - u ** 6) + 0.045 * belt,
        mix(back - 0.024, top + 0.024, t) + (2 * t - 1) * 0.055 * (1 - u * u),
      ]
    }),
  )
  body.skin(lid)
  for (const s of sides) {
    const row = s === 1 ? lid.at(-1) : lid[0]
    body.skin([curve.map((u) => wind(s, u, 1)), row], s > 0)
    body.skin(
      lid.map((points) => {
        const point = s === 1 ? points.at(-1) : points[0]
        return [[s * width(1), roof - 0.027, point[2]], point]
      }),
      s > 0,
    )
  }
  return {
    ['press_' + type]: body.finish(),
    ['tint_' + type]: glass.finish(),
    ['seal_' + type]: trim.finish(),
  }
}

// A lathed tyre has a rounded shoulder, tread channels and a rolled steel lip.
// Model the tyre and hub together so steering rotates the whole contact patch.
function tyre() {
  const g = press()
  const rings = [
    [-0.305, 0.21, black],
    [-0.305, 0.87, black],
    [-0.278, 0.966, 0x23252a],
    [-0.218, 0.998, 0x25262a],
    [-0.1, 1, 0x25262a],
    [-0.094, 0.978, black],
    [-0.075, 0.978, black],
    [-0.065, 1, 0x25262a],
    [0.065, 1, 0x25262a],
    [0.075, 0.978, black],
    [0.094, 0.978, black],
    [0.1, 1, 0x25262a],
    [0.22, 0.998, 0x26272a],
    [0.28, 0.962, 0x222328],
    [0.299, 0.919, 0x171920],
    [0.31, 0.81, 0x202226],
    [0.298, 0.677, 0x17191f],
    [0.279, 0.645, 0x10151a],
    [0.304, 0.633, 0xb8b5a7],
    [0.317, 0.6, 0xf8f4e6],
    [0.241, 0.529, 0x87847d],
    [0.223, 0.495, 0x222328],
    [0.223, 0.04, 0x15181b],
  ]
  g.skin(
    rings.map(([x, r, c]) =>
      Array.from({ length: 29 }, (_, k) => [
        x,
        r * Math.cos((k * tau) / 28),
        r * Math.sin((k * tau) / 28),
        c,
      ]),
    ),
    true,
  )
  return g.finish()
}
export const vehicleShapes = Object.assign(
  { rubberRing: tyre() },
  ...Object.entries(shells).map(([type, s]) => stamp(type, s)),
)
// Slice a real moving panel out of the same paint, tint and seal meshes as
// the closed car. Clip at the sill, latch side, A pillar and glass reveal.
// Interpolating the original normals and UVs preserves the reflections.
function cutDoor(source, type) {
  const { roof, base, front, top } = shells[type]
  const [rear, hinge] = doorLimits(type)
  const roofSlope = (front - top) / (roof - base)
  const cuts = [
    ([x, y]) => x - 0.762 + Math.max(0, y - base) * 0.23,
    ([, y]) => y - 0.319,
    ([, y]) => roof - 0.052 - y,
    ([, , z]) => z - rear,
    ([, , z]) => hinge - z,
    ([, y, z]) => front - 0.097 - (y - base) * roofSlope - z,
  ]
  const attrs = Object.entries(source.attributes)
  const vertices = Array.from({ length: source.attributes.position.count }, (_, n) => {
    const data = []
    for (const [, a] of attrs) for (let j = 0; j < a.itemSize; j++) data.push(a.array[n * a.itemSize + j])
    return data
  })
  function part() {
    const points = new Map(),
      indices = []
    function append(v) {
      if (!points.has(v)) points.set(v, points.size)
      indices.push(points.get(v))
    }
    function fan(poly) {
      for (let j = 2; j < poly.length; j++) {
        const a = poly[0],
          b = poly[j - 1],
          c = poly[j]
        const abx = b[0] - a[0],
          aby = b[1] - a[1],
          abz = b[2] - a[2],
          acx = c[0] - a[0],
          acy = c[1] - a[1],
          acz = c[2] - a[2]
        if (Math.hypot(aby * acz - abz * acy, abz * acx - abx * acz, abx * acy - aby * acx) < 2e-7) continue
        append(a)
        append(b)
        append(c)
      }
    }
    function done(side) {
      const geo = new T.BufferGeometry()
      let offset = 0
      for (const [id, a] of attrs) {
        const data = []
        for (const v of points.keys()) {
          for (let k = 0; k < a.itemSize; k++)
            data.push(v[offset + k] * (!k && (id === 'position' || id === 'normal') ? side : 1))
        }
        geo.setAttribute(id, new T.Float32BufferAttribute(data, a.itemSize))
        offset += a.itemSize
      }
      geo.setIndex(side === 1 ? indices : indices.slice().reverse())
      return geo
    }
    return { fan, done }
  }
  const body = part(),
    door = part()
  const index = source.index.array
  for (let i = 0; i < index.length; i += 3) {
    let poly = [vertices[index[i]], vertices[index[i + 1]], vertices[index[i + 2]]]
    // Remove the simplified occlusion deck that ordinary closed cars use
    // under their seats. A lower floor replaces it while the door is open.
    if (
      poly.every(
        ([x, y, z]) =>
          Math.abs(x) < 0.796 &&
          y >= base - 0.02 &&
          y <= base + 0.06 &&
          z > rear - 0.98 &&
          z < front + 0.15,
      )
    )
      continue
    for (const plane of cuts) {
      const inside = [],
        outside = []
      let a = poly.at(-1),
        da = plane(a)
      for (const b of poly) {
        const db = plane(b)
        if (da < 0 !== db < 0) {
          const k = da / (da - db)
          const cross = a.map((v, j) => mix(v, b[j], k))
          inside.push(cross)
          outside.push(cross)
        }
        if (db < 0) outside.push(b)
        else inside.push(b)
        a = b
        da = db
      }
      body.fan(outside)
      poly = inside
      if (poly.length < 3) break
    }
    door.fan(poly)
  }
  return { openL: body.done(1), openR: body.done(-1), leafL: door.done(1), leafR: door.done(-1) }
}

for (const type of Object.keys(shells)) {
  for (const prefix of ['press_', 'seal_', 'tint_']) {
    const name = prefix + type
    for (const [suffix, g] of Object.entries(cutDoor(vehicleShapes[name], type)))
      vehicleShapes[name + suffix] = g
  }
}
