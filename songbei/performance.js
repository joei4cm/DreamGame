import { brisk, dash, sit, stand, settle } from './performanceData.js'

function track(data, f, loop = false) {
  const t = loop ? (f - Math.floor(f)) * data.length : Math.min(1, Math.max(0, f)) * (data.length - 1)
  const i = Math.floor(t),
    j = (i + 1) % data.length
  return (k) => (data[i][k] + (data[j][k] - data[i][k]) * (t - i)) * 0.001
}

// The heel clock controls world travel. Shoulder and hand motion follow
// the second capture, with softer weight changes on the smaller frames.
export function strideLayer(g, step, run, side, id) {
  const t = step / (2 * Math.PI) - 0.25
  const walk = track(brisk, t, true),
    fast = track(dash, t, true)
  const k = side > 0 ? 3 : 7
  const style = [0.9, 1.07, 1.04, 0.97, 1.02, 1.09, 0.87, 0.95][id % 8]
  const read = (i) => style * (walk(i) * (1 - run) + fast(i) * run)
  g.lean = read(0)
  g.nod = read(1)
  g.shoulder = read(k)
  g.elbow = read(k + 3)
  g.bob = 0.68 * g.bob + 0.32 * read(2)
  const y = -0.538 + run * 0.214 + read(k + 1),
    z = 0.036 + run * 0.161 + read(k + 2) * 1.28
  const ratio = Math.min(1, 0.573 / Math.hypot(g.armX, y, z))
  g.armY = 0.42 * g.armY + 0.58 * ratio * y
  g.armZ = 0.42 * g.armZ + 0.58 * ratio * z
  return g
}

export function carTransfer(enter, phase) {
  const read = track(enter ? sit : stand, (phase - 0.314) / 0.577)
  return { weight: read(0), fold: read(1), handLift: read(2), handPush: read(3) }
}
export function shotLayer(kick) {
  const read = track(settle, 1 - kick)
  return { lift: read(0), drift: read(1), elbow: read(2), shoulder: read(3) }
}
