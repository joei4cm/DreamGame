import * as T from 'three'
import { person } from './models.js'
import { clues, suspect, end, lookout, questioning } from './stationField.js'
import { signal } from './platform.js'

const { sin, cos, PI } = Math
const smooth = (x) => {
  x = Math.max(0, Math.min(1, x))
  return x * x * (3 - 2 * x)
}
function baggage(put, s, t) {
  for (const [i, { x, z }] of clues.entries()) {
    const leather = [0x8a4837, 0x405447, 0x6d4935][i]
    for (const a of [-1, 1]) {
      put('box', x + a * 0.48, 0.37, z, 0.085, 0.74, 0.52, 0x354350)
      put('box', x + a * 0.48, 0.06, z, 0.14, 0.07, 0.75, 0x252d34)
    }
    put('box', x, 0.74, z, 1.46, 0.1, 0.82, 0x694533)
    put('round', x, 0.95, z, 1.09, 0.31, 0.65, leather)
    put('box', x, 1.01, z, 1.11, 0.016, 0.66, 0x30282a)
    for (const a of [-1, 1]) {
      put('box', x + a * 0.375, 0.955, z, 0.079, 0.32, 0.67, 0x422e23)
      put('round', x + a * 0.375, 1.007, z + 0.34, 0.081, 0.087, 0.02, 0xecbe68)
      put('box', x + a * 0.1, 0.905, z + 0.355, 0.03, 0.042, 0.1, 0xe8b661)
    }
    put('round', x, 0.905, z + 0.4, 0.228, 0.044, 0.036, 0x251913)
    if (s.finds & (1 << i)) continue
    put('pool', x, 1.126, z, 1.22 + 0.09 * sin(t * 3), 1, 1, 0xffb444, 0, 0, -PI / 2)
    if (i === 2) {
      for (let k = 0; k < 15; k++)
        put(
          'ball',
          x - 0.15 + 0.076 * cos(k * 0.42),
          1.14,
          z + 0.076 * sin(k * 0.42),
          0.046,
          0.03,
          0.046,
          0xffdd72,
        )
      put('box', x + 0.05, 1.14, z, 0.31, 0.025, 0.035, 0xffdd72)
      for (let k = 0; k < 3; k++)
        put('box', x + 0.105 + 0.046 * k, 1.14, z + 0.026, 0.027, 0.025, 0.06 + k * 0.017, 0xffdd72)
    } else {
      put('box', x, 1.142, z, 0.48, 0.013, 0.29, i ? 0xe4dbc2 : 0xffc687)
      for (let k = 0; k < 4; k++)
        put('box', x - 0.065, 1.151, z + k * 0.05 - 0.08, 0.27, 0.004, 0.012, 0x54362d)
      put('box', x + 0.141, 1.152, z, 0.101, 0.005, 0.135, i ? 0x4f6477 : 0xb13c22, 0.2)
    }
  }
}
export function stationScene(scene) {
  const light = new T.PointLight(0xffd298, 0, 6)
  scene.add(light)
  return (put, camera, g, view, t, yaw) => {
    light.visible = !!view
    if (!view) return
    const { s, talk, face, reading } = view
    const portrait = camera.aspect < 0.86
    const evidence = s.phase === 'desk'
    const tail = s.phase === 'trail'
    const cue = tail && signal(s)
    const after = questioning(s)
    const lu = after ? end : tail ? suspect(s) : suspect({})
    const swap = !after && tail && s.metres >= 17
    const cycle = (s.clock || 0) % 5.6
    const turn = tail && !swap ? smooth((cycle - 3.28) / 0.82) - smooth((cycle - 5.04) / 0.56) : 0
    const still = after || swap || !tail
    const walk = still ? 0 : smooth((3.36 - cycle) / 0.22) * smooth(cycle / 0.16)
    const handoff = swap ? 1 : after ? smooth(1 - (g.time - view.shotAt) * 1.3) : 0
    const angle = Math.atan2(g.x - lu.x, g.z - lu.z)
    person(
      put,
      lu.x,
      lu.z,
      after ? angle : swap ? 0 : PI / 2 + turn * 2.84,
      3,
      (s.metres || 0) * 4.35,
      t,
      true,
      {
        run: walk,
        acting: talk
          ? face
          : {
              turn: -0.45 * Math.sin(turn * PI),
              mood: turn > 0.35 ? 4 : 0,
              nod: handoff * 0.18,
              exchange: handoff,
              passSide: -1,
            },
      },
      false,
      11,
    )
    const departure = after ? Math.min(13, Math.max(0, g.time - view.shotAt - 0.7) * 1.8) : 0
    if ((tail || after) && departure < 13) {
      person(
        put,
        82 + departure,
        -5.21,
        PI - (Math.min(1, departure * 2) * PI) / 2,
        3,
        departure * 4.55,
        t,
        true,
        { run: Math.min(departure * 2, 1), acting: { exchange: handoff, nod: 0.16 } },
        false,
        7,
      )
      if (handoff > 0.05) {
        const x = 81.8,
          y = 1.17 + 0.016 * sin(2 * t)
        put('round', x, y, -5.66, 0.033, 0.135, 0.224, 0xffc474, -0.12, -0.15, 0.11)
        put('box', x - 0.022, y, -5.66, 0.008, 0.119, 0.024, 0x91351f, -0.12, -0.15, 0.11)
        put('ball', x - 0.029, y, -5.66, 0.012, 0.034, 0.042, 0xd03121)
      }
    }
    baggage(put, s, t)
    signalBox(put, t)
    const q = !tail && !after && !evidence
    if (q) {
      put('pool', lookout.x, 0.05, lookout.z, 2.1, 2.1, 1, 0xffbf54, 0, 0, -PI / 2)
      person(
        put,
        lookout.x + 0.8,
        lookout.z - 0.87,
        -0.8,
        5,
        0,
        t,
        true,
        { run: 0, gesture: 'wave' },
        false,
        9,
      )
    }
    light.position.set(lu.x - 1.1, 2.31, lu.z + 0.68)
    light.intensity = 6
    if (talk) {
      const a = angle + 0.43
      const boom = (portrait ? 1.07 : 0.85) + (s.phase === 'swear' ? 0.17 : 0)
      camera.position.set(lu.x + sin(a) * boom, 1.655, lu.z + cos(a) * boom)
      camera.lookAt(lu.x, portrait ? 1.545 : 1.56, lu.z)
      light.position.set(lu.x + sin(angle - 0.64) * 0.87, 1.93, lu.z + cos(angle - 0.64) * 0.87)
      light.intensity = 2.15
    } else if (cue === 'photo') {
      camera.position.set(g.x, 1.59, g.z)
      camera.lookAt(lu.x, 1.17, lu.z + 0.44)
    } else if (
      s.phase === 'brief' &&
      Math.abs(yaw - (portrait ? -0.46 : PI / 2)) < 0.01 &&
      Math.abs(g.x - lookout.x) < 4
    ) {
      // Keep both the tipster and the player in frame across the row of street lamps.
      const mid = (g.z + lookout.z) / 2
      if (portrait) {
        const centre = (g.x + lookout.x + 0.8) * 0.5
        camera.position.set(centre - 2.5, 6.38, mid + 5)
        camera.lookAt(centre, 0.83, mid)
      } else {
        camera.position.set(g.x + 5.4, 4.32, mid)
        camera.lookAt(g.x - 0.68, 0.83, mid)
      }
    } else if (tail) {
      const d = portrait ? 4.15 : 3.3
      camera.position.set(g.x - d, 2.18, g.z + 0.92)
      camera.lookAt(lu.x, 0.82, lu.z)
    } else {
      const d = (portrait ? 5.45 : 4.47) * view.zoom
      camera.position.set(g.x + sin(yaw) * d, 1.4 + d * 0.56, Math.max(-9.2, g.z + cos(yaw) * d))
      camera.lookAt(g.x - sin(yaw) * 1.92, 0.86, g.z - cos(yaw) * 1.92)
      if (!after) {
        light.position.set(g.x - sin(yaw) * 1.6, 2.72, g.z - cos(yaw) * 1.6)
        light.intensity = 9
      }
    }
    if (tail && !swap && !walk) return { heading: angle + PI, gesture: '' }
    if (reading) return { heading: Math.atan2(reading.x - g.x, reading.z - g.z), gesture: 'read' }
    if (talk || cue === 'photo')
      return {
        heading: angle + PI,
        gesture: talk ? 'read' : 'camera',
        hide: cue === 'photo' || Math.hypot(g.x - lu.x, g.z - lu.z) < 1.57,
      }
  }
}
// The heated signal box sits past the crossing, behind the handoff.
function signalBox(put, t) {
  const x = 87,
    z = -11.9
  put('box', x, 1.42, z, 6, 2.84, 2.24, 0x325452)
  put('box', x, 2.96, z, 6.66, 0.21, 3.21, 0x2d333c)
  put('snowCap', x, 3.11, z, 6.78, 0.13, 3.26, 0xf7fcff)
  for (const a of [-1, 1]) {
    put('box', x + a * 3.01, 1.55, z, 0.05, 1.35, 1.81, 0xffc270)
    put('warm', x + a * 3.042, 1.55, z, 0.035, 1.24, 1.72, 0xffcb7f)
    for (let k = -1; k <= 1; k++) put('box', x + a * 3.08, 1.55, z + k * 0.82, 0.079, 1.34, 0.052, 0x243934)
    put('box', x + a * 3.08, 1.9, z, 0.079, 0.068, 1.7, 0x243934)
  }
  for (let i = -2; i <= 2; i++) {
    const u = x + i * 1.14
    put('box', u, 1.55, z + 1.13, 1.12, 1.36, 0.04, 0x203336)
    put('warm', u, 1.55, z + 1.16, 1.01, 1.23, 0.04, i === 1 ? 0x96703b : 0xffc578)
    put('box', u, 1.9, z + 1.19, 1.12, 0.059, 0.05, 0x223936)
    put('box', u, 1.55, z + 1.19, 0.056, 1.28, 0.05, 0x223936)
  }
  for (let k = 0; k < 7; k++) put('box', x, 0.08 + k * 0.109, z + 1.13, 5.92, 0.032, 0.058, 0x557472)
  put('box', x, 2.8, z + 1.49, 6.35, 0.075, 0.11, 0xdaa249)
  put('pool', x, 0.052, z + 1.68, 8, 3.51, 1, 0xffae4d, 0, 0, -PI / 2)
  for (const a of [0, 1]) {
    const u = 85 + a * 3.7
    put('pole', u, 1.37, -9.2, 0.071, 2.77, 0.071, 0x1b3231)
    put('glow', u, 2.7, -9.2, 0.24, 0.22, 0.24, 0xffc777)
    put('halo', u - 0.07, 2.7, -9.2, 1.5, 1.5, 1, 0xffbc73, -1.2)
  }
  for (let k = 0; k < 5; k++) {
    const u = (t * 0.55 + k / 5) % 1
    put('mist', 85.4 + u * 1.4, 3.42 + 1.95 * u, -12, 0.45 + 1.8 * u, 0.53 + u, 1, 0x858f9a, -1.1)
  }
  put('pole', 85.4, 3.33, -12, 0.32, 0.72, 0.32, 0x3e4249)
}
