import * as T from 'three'
import scans from './scanData.js'
import { portraits } from './cast.js'
const patterns = portraits.map((_, id) => ({
  id,
  ...Object.fromEntries(
    ['denimCalf', 'denimThigh', 'parka', 'overcoat', 'sleeve', 'upperArm'].map((k) => [k, k + '_' + id]),
  ),
}))
export function costume(v, role) {
  const id = v ? portraits.findIndex(([n]) => n === v) : role
  return v || role < 3 ? patterns[id] : undefined
}
// Scan patches already contain their own triangle lists and joint weights.
// No template deformation or network request is needed to enter a street.
function decode([count, encoded], source, panel) {
  const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0))
  const xyz = new Int16Array(bytes.buffer, 0, count * 3)
  const tint = new Float32Array(count * 3),
    bind = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    const j = 6 * count + 2 * i
    tint[i * 3] = bytes[j] / 159.375
    tint[i * 3 + 1] = panel < 20 ? 4 : 5
    tint[i * 3 + 2] = panel
    bind[i] = bytes[j + 1] / 255
  }
  const mesh = new T.BufferGeometry()
  mesh.setAttribute(
    'position',
    new T.BufferAttribute(
      Float32Array.from(xyz, (x) => x / 16000),
      3,
    ),
  )
  mesh.setAttribute('color', new T.BufferAttribute(tint, 3))
  if (panel >= 20) mesh.setAttribute('proximal', new T.BufferAttribute(bind, 1))
  mesh.setIndex(new T.BufferAttribute(new Uint16Array(bytes.buffer, 8 * count), 1))
  mesh.userData.scan = source
  mesh.computeVertexNormals()
  return mesh
}
export function fitGarments(shapes) {
  for (const { id, denimCalf, sleeve, parka, overcoat } of patterns) {
    const [key, body, trousers, arm] = scans[id]
    shapes[denimCalf] = decode(trousers, key, 30 + id)
    shapes[sleeve] = decode(arm, key, 20 + id)
    shapes[parka] = shapes[overcoat] = decode(body, key, 10 + id)
  }
}
