import * as T from 'three'
// Batch repeated shapes into a small number of draws, with a separate moving layer.
export function batch(scene, capacity, luminous = false) {
  const meshes = {},
    matrix = new T.Matrix4(),
    quat = new T.Quaternion(),
    rot = new T.Euler(),
    position = new T.Vector3(),
    scale = new T.Vector3(),
    color = new T.Color()
  const shapes = {
    box: new T.BoxGeometry(),
    rock: new T.DodecahedronGeometry(0.5),
    pole: new T.CylinderGeometry(0.5, 0.5, 1, 8),
    tip: new T.ConeGeometry(0.5, 1, 7),
    wheel: new T.TorusGeometry(0.42, 0.08, 5, 14),
  }
  function put(type, x, y, z, w, h, d, c, ry = 0, rz = 0, rx = 0) {
    let m = meshes[type]
    if (!m) {
      m = meshes[type] = new T.InstancedMesh(
        shapes[type],
        luminous ? new T.MeshBasicMaterial() : new T.MeshLambertMaterial({ flatShading: true }),
        capacity,
      )
      scene.add(m)
      m.frustumCulled = false
      m.count = 0
      m.castShadow = m.receiveShadow = !luminous
    }
    if (m.count === capacity) throw Error('模型数量超出上限 ' + type)
    matrix.compose(
      position.set(x, y, z),
      quat.setFromEuler(rot.set(rx, ry, rz, 'YXZ')),
      scale.set(w, h, d),
    )
    m.setMatrixAt(m.count, matrix)
    m.setColorAt(m.count++, color.set(c))
  }
  return {
    put,
    reset() {
      for (const m of Object.values(meshes)) m.count = 0
    },
    flush() {
      for (const m of Object.values(meshes)) {
        upload(m.instanceMatrix, m.count)
        upload(m.instanceColor, m.count)
      }
    },
  }
}
export function randomSequence(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

// A bright core and two moving tongues keep the silhouette readable from both cameras.
export function flame(batch, x, y, z, t, size) {
  const sway = Math.sin(t * 7.1 + x * 3)
  const h = size * (1 + 0.21 * Math.cos(t * 9 + z))
  batch.put('rock', x, y + h * 0.19, z, size * 0.43, h * 0.57, size * 0.43, 0xff7518)
  batch.put(
    'tip',
    x + sway * size * 0.087,
    y + h * 0.47,
    z,
    size * 0.32,
    h * 0.87,
    size * 0.32,
    0xffb32b,
    0,
    -sway * 0.34,
  )
  batch.put(
    'tip',
    x + size * 0.075,
    y + h * 0.25,
    z,
    size * 0.37,
    h * 0.54,
    size * 0.41,
    0xffed88,
    0,
    sway * 0.41,
  )
  batch.put(
    'tip',
    x - size * 0.17,
    y + h * 0.41,
    z,
    size * 0.17,
    h * 0.49,
    size * 0.24,
    0xff9321,
    0,
    0.23,
  )
}

// Instanced battalions keep their maximum allocation between frames. Only upload
// the active prefix as units come into view or disappear.
export function upload(attribute, count) {
  if (!count) return
  attribute.clearUpdateRanges()
  attribute.addUpdateRange(0, count * attribute.itemSize)
  attribute.needsUpdate = true
}

// Faceted cross-sections along the +Y axis, usable for fluted cloth, blades
// and the stepped profiles of helmets. Leave the ends open under adjoining pieces.
export function profile(rows, n = 8, pleats = 0) {
  const vertices = [], ix = []
  for (let l = 0; l < rows.length; l++) {
    const [h, rx, rz, dx = 0] = rows[l]
    for (let i = 0; i < n; i++) {
      const a = ((i + 0.5) * Math.PI * 2) / n,
        f = 1 + (i % 2 ? 1 : -1) * pleats
      vertices.push(Math.cos(a) * rx * f + dx, h, Math.sin(a) * rz * f)
      if (l > 0) {
        const u = n * (l - 1) + i,
          v = n * (l - 1) + ((i + 1) % n)
        ix.push(u, u + n, v, v, u + n, v + n)
      }
    }
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  geometry.setIndex(ix)
  geometry.computeVertexNormals()
  return geometry
}

// A closed metal plate with a narrow bevel. The outline is in the XY plane.
export function plate(points, thickness, bevel = 0.1) {
  const vertices = [], ix = [], n = points.length
  const cx = points.reduce((s, p) => s + p[0], 0) / n
  const cy = points.reduce((s, p) => s + p[1], 0) / n
  for (const sign of [-1, 1]) {
    const offset = vertices.length / 3
    vertices.push(cx, cy, sign * thickness * 0.64)
    for (const f of [1 - bevel, 1])
      for (const [x, y] of points)
        vertices.push(cx + (x - cx) * f, cy + (y - cy) * f, f === 1 ? 0 : sign * thickness * 0.5)
    const face = (a, b, c) => sign > 0 ? ix.push(a, b, c) : ix.push(a, c, b)
    for (let i = 0; i < n; i++) {
      const a = offset + 1 + i, b = offset + 1 + ((i + 1) % n)
      face(offset, a, b)
      face(a, a + n, b + n)
      face(a, b + n, b)
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  g.setIndex(ix)
  g.computeVertexNormals()
  return g
}
