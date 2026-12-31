import * as T from 'three'

// Eight gores with a slight scallop between the wire ribs. The y origin
// is the ferrule so that the complete prop can hinge around the palm.
function canopy() {
  const geometry = new T.BufferGeometry(),
    vertices = [],
    colors = [],
    indices = []
  for (let j = 0; j <= 9; j++)
    for (let i = 0; i <= 80; i++) {
      const a = (i * Math.PI) / 40,
        u = j / 9
      const span = Math.sin((Math.PI * (i % 10)) / 10)
      const r = u * (0.77 - 0.046 * span * u)
      vertices.push(r * Math.sin(a), -0.262 * u * u - 0.072 * u + 0.036 * span * u * u, r * Math.cos(a))
      const shade = (i % 10 === 0 ? 0.48 : 0.89 + span * 0.14) * (j === 9 ? 0.56 : 1)
      colors.push(shade, shade, shade)
      const k = j * 81 + i
      if (i && j) indices.push(k - 82, k - 81, k, k - 82, k, k - 1)
    }
  geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}
function turned(profile) {
  return new T.LatheGeometry(
    profile.map(([r, h]) => new T.Vector2(r, h)),
    32,
  )
}
function dumpling() {
  const g = new T.SphereGeometry(0.5, 36, 22),
    v = g.attributes.position
  for (let i = 0; i < v.count; i++) {
    let x = v.getX(i),
      y = v.getY(i),
      z = v.getZ(i)
    const ridge = Math.exp(-Math.pow((y - 0.41) * 6, 2))
    const pleat = ridge * Math.sin(49 * x)
    v.setXYZ(i, x, y + 0.037 * pleat - 0.21 * x * x, z * (1 - ridge * 0.79) + 0.97 * x * x + 0.053 * pleat)
  }
  g.computeVertexNormals()
  return g
}
function apron() {
  const g = new T.PlaneGeometry(1, 1, 28, 24),
    v = g.attributes.position
  for (let i = 0; i < v.count; i++) {
    const u = v.getX(i) * 2,
      h = 0.5 - v.getY(i)
    const flare = T.MathUtils.smoothstep(h, 0.49, 0.59)
    const a = u * (0.67 + flare * 0.96)
    const seam = 0.005 * Math.cos(16 * u) + 0.006 * Math.sin(23 * u + 4 * h) * flare
    v.setXYZ(i, (0.247 + seam) * Math.sin(a), 1.337 - 0.557 * h, (0.201 + seam + 0.027 * h * h) * Math.cos(a))
  }
  g.computeVertexNormals()
  return g
}
export const props = {
  silk: turned(
    Array.from({ length: 25 }, (_, i) => {
      const a = (i / 24 - 0.5) * 2.62
      return [0.51 * Math.cos(a) ** 0.73, 0.49 * Math.sin(a)]
    }),
  ),
  apron: apron(),
  parasol: canopy(),
  jiaozi: dumpling(),
  dish: turned([
    [0, 0],
    [0.14, 0],
    [0.146, 0.012],
    [0.22, 0.058],
    [0.224, 0.067],
    [0.215, 0.071],
    [0.148, 0.036],
    [0, 0.034],
  ]),
  flask: turned([
    [0, 0],
    [0.046, 0],
    [0.054, 0.013],
    [0.054, 0.211],
    [0.051, 0.236],
    [0.03, 0.278],
    [0.022, 0.281],
    [0.022, 0.355],
    [0.028, 0.36],
    [0.028, 0.375],
    [0, 0.375],
  ]),
  shadeLamp: turned([
    [0, 0.25],
    [0.048, 0.245],
    [0.067, 0.17],
    [0.119, 0.11],
    [0.275, 0.046],
    [0.299, 0],
    [0.294, -0.016],
    [0.277, -0.01],
    [0.102, 0.086],
    [0.036, 0.11],
    [0, 0.11],
  ]),
}
