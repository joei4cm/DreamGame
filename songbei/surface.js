import { BufferGeometry, BufferAttribute } from 'three'

// One Loop refinement. Never weld by distance: lids, eyeballs and the two
// edges of the mouth must remain independent even when they coincide.
const refined = new WeakMap()
const topologies = new WeakMap()
function stencil(template) {
  const count = template.attributes.position.count
  const edges = new Map(),
    ring = Array.from({ length: count }, () => [])
  const tris = []
  function edge(a, b, c) {
    const key = Math.min(a, b) * count + Math.max(a, b)
    let e = edges.get(key)
    if (!e) {
      e = { a, b, p: count + edges.size, opposite: [] }
      edges.set(key, e)
      ring[a].push(b)
      ring[b].push(a)
    }
    e.opposite.push(c)
    return e.p
  }
  const idx = template.index.array
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i],
      b = idx[i + 1],
      c = idx[i + 2]
    const ab = edge(a, b, c),
      bc = edge(b, c, a),
      ca = edge(c, a, b)
    tris.push(a, ab, ca, b, bc, ab, c, ca, bc, ab, bc, ca)
  }
  const border = new Set()
  for (const { a, b, opposite } of edges.values())
    if (opposite.length !== 2) {
      border.add(a)
      border.add(b)
    }
  const weights = [],
    vertices = [],
    rows = [0]
  for (let i = 0; i < count; i++) {
    const near = ring[i]
    const amount = border.has(i) || !near.length ? 0 : near.length === 3 ? 0.5625 : 0.375
    vertices.push(i)
    weights.push(1 - amount)
    if (amount)
      for (const j of near) {
        vertices.push(j)
        weights.push(amount / near.length)
      }
    rows.push(vertices.length)
  }
  for (const { a, b, opposite: o } of edges.values()) {
    vertices.push(a, b)
    if (o.length === 2) {
      vertices.push(...o)
      weights.push(0.375, 0.375, 0.125, 0.125)
    } else weights.push(0.5, 0.5)
    rows.push(vertices.length)
  }
  return {
    index: new BufferGeometry().setIndex(tris).index,
    rows: new Uint32Array(rows),
    weights: new Float32Array(weights),
    vertices: new Uint32Array(vertices),
    attributes: new WeakMap(),
  }
}
export function refine(template) {
  if (refined.has(template)) return refined.get(template)
  if (!topologies.has(template.index)) topologies.set(template.index, stencil(template))
  const { index, rows, weights, vertices, attributes } = topologies.get(template.index)
  const mesh = new BufferGeometry().setIndex(index)
  // Reuse the same affine weights and shared muscle channels across actors.
  for (const [key, attr] of Object.entries(template.attributes)) {
    if (key === 'normal') continue
    if (!attributes.has(attr)) {
      const n = attr.itemSize,
        src = attr.array,
        out = new Float32Array((rows.length - 1) * n)
      for (let i = 0; i < rows.length - 1; i++)
        for (let k = 0; k < n; k++) {
          let v = 0
          for (let j = rows[i]; j < rows[i + 1]; j++) v += weights[j] * src[n * vertices[j] + k]
          out[i * n + k] = v
        }
      attributes.set(attr, new BufferAttribute(out, n))
    }
    mesh.setAttribute(key, attributes.get(attr))
  }
  mesh.computeVertexNormals()
  refined.set(template, mesh)
  return mesh
}
