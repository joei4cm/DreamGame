import targets from './features.bin'
import * as T from 'three'
const data = new Int8Array(targets.buffer, targets.byteOffset, targets.byteLength)
export function expressionKeys(count) {
  const size = count * 3
  if (data.length !== size * 6) throw Error('Head topology mismatch')
  return Array.from(
    { length: 6 },
    (_, k) =>
      new T.Float32BufferAttribute(
        Float32Array.from(data.subarray(k * size, (k + 1) * size), (v) => v * 0.000114),
        3,
      ),
  )
}
export function express(face, look, acting, pose, kind, ready, power, t) {
  const m = face.morphTargetInfluences
  for (let i = 0; i < 3; i++) m[i] = pose?.[i] || 0
  const { emphasis, strain, blink, phase } = acting
  m[0] += strain * 0.52 + power * 0.24
  m[3] = (look?.[1] || 0) * 0.01
  m[4] = (look?.[2] || 0) * 0.016
  m[5] = (look?.[3] || 0) * 0.01
  m[6] =
    (look?.[4] || 0) * 0.005 +
    strain * 0.45 +
    ready * 0.24 +
    power * 0.27 -
    0.27 * emphasis * Math.sin(t * 4 + phase)
  m[7] =
    (kind === 'hope' || kind === 'friend' ? 0.53 : kind === 'rich' ? 0.32 : 0.12) * emphasis -
    0.55 * strain -
    0.19 * ready
  m[8] = blink * 3.6 + strain * 0.6
}
