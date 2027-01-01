import { decodeBytes } from './bytes.js'
import * as T from 'three'
import { palms } from './actingMesh.js'

// Four poses share topology. Mirror the whole surface, winding included,
// so backface culling and the normal orientation stay correct for both hands.
function hands() {
  const data = new DataView(decodeBytes(palms).buffer)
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
        // Keep the wrist fixed while relaxing the fingers toward a loose curl.
        const axis = (offset) => {
          const from = data.getInt16(j + offset, true)
          if (key !== 'rest') return from / 20000
          const closed = data.getInt16(j + offset + n * 6, true)
          return (0.69 * from + 0.31 * closed) / 20000
        }
        const x = axis(0),
          y = axis(2),
          z = axis(4)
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
  for (const side of ['L', 'R']) {
    const curled = out['rest' + side].clone()
    // Keep the fingers relaxed in a sprint, clearing the hip on recovery.
    const p = curled.attributes.position.array,
      q = out['fist' + side].attributes.position.array
    for (let i = 0; i < p.length; i++) p[i] += 0.63 * (q[i] - p[i])
    curled.computeVertexNormals()
    out['jog' + side] = curled
  }
  return out
}
export const handShapes = hands()
