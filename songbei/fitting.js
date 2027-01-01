import { decodeBytes } from './bytes.js'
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
  const bytes = decodeBytes(encoded)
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
  // Raise the shell at the gathered hem, cuffs and knees. Fold depth is
  // measured across the garment, independent of triangle count or UV splits.
  const pos = mesh.attributes.position
  const { sin, exp } = Math
  const ridge = (x) => exp(-x * x)
  const size = panel < 20 ? 0.0068 : panel < 30 ? 0.041 : 0.034
  const bias = (panel % 10) * 1.79
  for (let i = 0; i < count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i)
    if (panel < 20) {
      const hem = y - 0.936 - 0.041 * sin(16 * x + bias) - 0.13 * z
      const broad = sin(85 * hem + 0.4 * sin(27 * x)) + 0.51 * sin(128 * hem + bias)
      const dart = sin(63 * y + 16 * x + 3 * sin(23 * x) + bias)
      const pleat = size * (broad * ridge(hem / 0.097) + 0.69 * dart * ridge((y - 1.16) / 0.134))
      const amount = 1 + pleat / 0.177
      pos.setXYZ(i, x * amount, y, z * amount)
      tint[3 * i] *= 1 + pleat * 16
    } else {
      const arc = y + 0.153 * x + 0.07 * sin(6 * z + bias)
      const seam = sin(arc * 27 + bias) + 0.41 * sin(45 * arc + 1.25)
      const stack = sin(y * 39 + 3 * z + bias) + 0.42 * sin(53 * y + 4 * x)
      const fold = size * (seam * ridge((arc + 0.11) / 0.254) + stack * ridge((y + 0.71) / 0.154))
      pos.setXYZ(i, x * (1 + fold), y, z * (1 + fold))
      tint[3 * i] *= 1 + 2.74 * fold
    }
  }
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
