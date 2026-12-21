import * as T from 'three'
import { palms } from './actingMesh.js'

// Four poses share topology. Mirror the whole surface, winding included,
// so backface culling and the normal orientation stay correct for both hands.
function hands() {
  const data = new DataView(Uint8Array.from(atob(palms), (c) => c.charCodeAt(0)).buffer)
  const n = data.getUint16(0, true)
  const offset = 2 + n * 24
  const out = {}
  for (const side of [-1, 1]) {
    const faces = []
    for (let i = offset; i < data.byteLength; i += 6) {
      faces.push(...(side === 1 ? [0, 2, 4] : [0, 4, 2]).map((j) => data.getUint16(i + j, true)))
    }
    for (const [pose, key] of ['spread', 'rest', 'fist', 'grip'].entries()) {
      const g = new T.BufferGeometry(),
        xyz = [],
        color = []
      for (let i = 0; i < n; i++) {
        const j = 2 + (i + pose * n) * 6
        const x = data.getInt16(j, true) / 20000
        const y = data.getInt16(j + 2, true) / 20000
        const z = data.getInt16(j + 4, true) / 20000
        xyz.push(x * side, y, z)
        const shade = 0.9 + 0.15 * Math.tanh(39 * x) - 0.28 * T.MathUtils.smoothstep(y, -0.02, 0.02)
        color.push(shade, shade, shade)
      }
      g.setAttribute('position', new T.Float32BufferAttribute(xyz, 3))
      g.setAttribute('color', new T.Float32BufferAttribute(color, 3))
      g.setIndex(faces)
      g.computeVertexNormals()
      out[key + (side === 1 ? 'L' : 'R')] = g
    }
  }
  return out
}
export const handShapes = hands()
