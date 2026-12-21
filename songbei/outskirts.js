// Coordinates in metres, north is -Z. Append stops without changing legacy store IDs.
export const landmarks = [
  [-158, -34, '西山煤场'],
  [0, -163, '白桦岭'],
  [162, -26, '东郊货站'],
  [143, 99, '老船坞'],
  [-149, 102, '西江渡口'],
].map(([x, z, name], id) => ({ x, z, name, id, frontX: x }))
export const bounds = { west: -208, east: 208, north: -196, south: 155 }
const splines = [
  // The haul road follows the mountain's foot and returns along both wharves.
  [
    [-80, 120],
    [-113, 119],
    [-149, 102],
    [-174, 81],
    [-175, 54],
    [-145, 9],
    [-158, -34],
    [-181, -71],
    [-161, -108],
    [-117, -124],
    [-88, -154],
    [-54, -145],
    [0, -163],
    [41, -174],
    [83, -145],
    [126, -138],
    [156, -106],
    [146, -70],
    [162, -26],
    [181, 13],
    [167, 42],
    [146, 64],
    [143, 99],
    [118, 117],
    [80, 120],
  ],
  [
    [-80, 80],
    [-100, 80],
    [-121, 94],
    [-149, 102],
  ],
  [
    [-80, 40],
    [-110, 40],
    [-134, 55],
    [-175, 54],
  ],
  [
    [-80, -40],
    [-107, -40],
    [-132, -30],
    [-158, -34],
  ],
  [
    [-80, 0],
    [-113, 0],
    [-145, 9],
  ],
  [
    [-80, -80],
    [-112, -80],
    [-139, -65],
    [-181, -71],
  ],
  [
    [-80, -80],
    [-80, -98],
    [-115, -123],
  ],
  [
    [-40, -80],
    [-40, -116],
    [-54, -145],
  ],
  [
    [0, -80],
    [0, -104],
    [13, -132],
    [0, -163],
  ],
  [
    [40, -80],
    [40, -107],
    [64, -127],
    [83, -145],
  ],
  [
    [80, -80],
    [107, -80],
    [130, -90],
    [156, -106],
  ],
  [
    [80, -40],
    [104, -40],
    [139, -25],
    [162, -26],
  ],
  [
    [80, 0],
    [109, 0],
    [147, 17],
    [181, 13],
  ],
  [
    [80, 40],
    [107, 40],
    [125, 56],
    [146, 64],
  ],
  [
    [80, 80],
    [106, 80],
    [128, 65],
    [143, 99],
  ],
  [
    [-161, -108],
    [-139, -65],
    [-128, -29],
    [-145, 9],
    [-118, 41],
    [-121, 94],
  ],
  [
    [-80, -98],
    [-40, -116],
    [0, -104],
    [40, -107],
    [75, -105],
    [107, -80],
    [104, -40],
    [109, 0],
    [107, 40],
    [106, 80],
    [118, 117],
  ],
]
function spline(points) {
  const out = []
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i - 1] || points[i],
      b = points[i],
      c = points[i + 1],
      d = points[i + 2] || c
    const n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / 4)
    for (let j = 0; j < n; j++) {
      const t = j / n
      out.push(
        b.map(
          (v, k) =>
            v +
            0.5 *
              t *
              (c[k] - a[k] + t * (2 * a[k] - 5 * v + 4 * c[k] - d[k] + t * (3 * (v - c[k]) + d[k] - a[k]))),
        ),
      )
    }
  }
  return out.concat([points.at(-1)])
}
export const roads = splines.map(spline)
const grid = new Map()
const cell = (n) => Math.floor(n / 16)
for (const line of roads) {
  for (let i = 1; i < line.length; i++) {
    const [x, z] = line[i - 1],
      [u, v] = line[i],
      dx = u - x,
      dz = v - z
    const segment = { x, z, dx, dz, n: dx * dx + dz * dz }
    for (let k = cell(Math.min(x, u) - 17); k <= cell(Math.max(x, u) + 17); k++) {
      for (let j = cell(Math.min(z, v) - 17); j <= cell(Math.max(z, v) + 17); j++) {
        const id = k * 100 + j
        if (!grid.has(id)) grid.set(id, [])
        grid.get(id).push(segment)
      }
    }
  }
}
export function roadDistance(x, z) {
  let r = Infinity
  const list = grid.get(cell(x) * 100 + cell(z))
  if (list)
    for (const s of list) {
      const u = x - s.x,
        v = z - s.z
      const q = Math.max(0, Math.min(1, (u * s.dx + v * s.dz) / s.n))
      r = Math.min(r, (u - s.dx * q) ** 2 + (v - s.dz * q) ** 2)
    }
  return Math.sqrt(r)
}
export function outdoor(x, z, driving = false) {
  if (Math.abs(x) >= bounds.east || z <= bounds.north || z >= (driving ? 126 : bounds.south)) return false
  if (Math.abs(x) <= 80 && z >= -80) {
    const axis = (v) => Math.abs(v - Math.round(v / 40) * 40)
    const limit = driving ? 8.48 : 11.5
    return z >= 120 || axis(x) < limit || axis(z) < limit
  }
  if (z > 127) return false
  if (roadDistance(x, z) < (driving ? 7.5 : 10.45)) return true
  if (driving) return false
  // Narrow paved walks connect each threshold to the verge, never through walls.
  return (
    footpaths.get(cell(x) * 100 + cell(z))?.some((p) => {
      const u = x - p.x,
        v = z - p.z
      const across = u * p.cos - v * p.sin,
        along = u * p.sin + v * p.cos
      return Math.abs(across) < 1.75 && along > 0.47 && along < 7.4
    }) ?? false
  )
}
// Building centres, off the through lanes. The camera faces the named landmark on arrival.
export const yards = [
  [-180, -34],
  [0, -185],
  [184, -26],
  [165, 99],
  [-149, 80],
].map(([x, z], i) => {
  const p = landmarks[i]
  const angle = Math.atan2(p.x - x, p.z - z)
  p.arrivalYaw = angle
  return { x, z, angle }
})
// Stable addresses. Coordinates follow the local road normal rather than world axes.
// Append lots instead of reordering them: the index is part of the save format.
export const lots = [
  [-111, -58, 0.2],
  [-108, 18, -3.065],
  [47, -138, 0.606],
  [133, 32, 2.765],
  [130, -112, 2.365],
  [-98, 61, 0.111],
  [-117, -98, 0.263],
  [-66, -128, -4.184],
  [29, -155, 3.481],
  [-107, -21, -2.709],
  [-6, -132, -4.524],
  [130, -49, -0.46],
  [-135, -99, -1.081],
  [-23, -135, 3.502],
  [142, -6, 3.055],
  [189, 44, -2.186],
  [31, -132, 4.699],
  [-196, 74, -4.564],
  [90, -119, -0.468],
  [-113, -157, 0.898],
  [106, -108, -0.655],
  [-97, 100, -2.473],
  [199, 6, -1.343],
  [76, -173, -0.719],
  [-163, 3, -4.652],
  [-85, -126, -0.594],
  [-71, -170, -0.402],
  [-180, -115, 0.832],
  [-28, -172, 0.373],
  [-194, 54, 1.288],
  [-196, -57, -4.294],
  [-199, -76, 1.472],
  [174, -96, -1.77],
  [116, -122, 2.801],
  [-184, 99, -3.979],
  [165, 69, -2.406],
  [168, -59, -1.205],
  [117, -159, -0.125],
  [-170, 111, -3.747],
  [-49, -165, 0.271],
  [159, -135, -0.832],
  [-127, -140, 0.57],
  [-185, 34, 0.932],
  [168, -80, -2.038],
  [128, -68, 3.601],
  [97, -161, -0.102],
  [-93, -172, 0.293],
].map(([x, z, angle]) => ({ x, z, angle }))
const footpaths = new Map()
export const entrances = [...yards, ...lots].map((place, i) => {
  const gate = i < yards.length,
    sin = Math.sin(place.angle),
    cos = Math.cos(place.angle)
  const forward = (distance) => ({ x: place.x + sin * distance, z: place.z + cos * distance })
  const path = { ...forward(gate ? 9.84 : 4.58), sin, cos }
  for (let dx = -1; dx <= 1; dx++)
    for (let dz = -1; dz <= 1; dz++) {
      const id = (cell(path.x) + dx) * 100 + cell(path.z) + dz
      if (!footpaths.has(id)) footpaths.set(id, [])
      footpaths.get(id).push(path)
    }
  return {
    ...path,
    gate,
    bx: place.x,
    bz: place.z,
    angle: place.angle,
    porch: forward(gate ? 12.5 : 9.05),
  }
})
// Both the overhead survey and the asphalt texture follow the drivable centreline.
export function roadInk(c, asphalt, verge, scale = 1) {
  c.save()
  c.lineCap = 'round'
  c.lineJoin = 'round'
  function stroke(width, colour) {
    c.beginPath()
    for (const path of roads) {
      c.moveTo(...path[0])
      for (let i = 1; i < path.length; i++) c.lineTo(...path[i])
    }
    c.lineWidth = width
    c.strokeStyle = colour
    c.stroke()
  }
  for (const { x, z, angle } of entrances) {
    c.save()
    c.translate(x, z)
    c.rotate(-angle)
    c.fillStyle = '#998c70'
    c.fillRect(-1.82, 0, 3.64, 6)
    c.fillStyle = '#c7baa0'
    for (let j = 0; j < 6; j++) c.fillRect(-1.65, j + 0.06, 3.3, 0.88)
    c.restore()
  }
  stroke(20.8, verge)
  stroke(15.8, '#18252e')
  stroke(15.4, asphalt)
  stroke(13.9, '#dce8dc9c')
  stroke(13.6 - 0.2 * scale, asphalt)
  c.setLineDash([3.4, 2.3])
  stroke(0.22 * scale, '#fac05e')
  c.restore()
}
