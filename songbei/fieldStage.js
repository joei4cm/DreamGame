import * as T from 'three'
import { local } from './geometry.js'
import { person, statureOf } from './models.js'
import { strips } from './echo.js'
const cast = [
  [9, 5],
  [8, 4],
  [11, 3],
  [2, 4],
  [7, 3],
  [4, 4],
  [12, 3],
  [5, 5],
]
const { PI, cos, sin } = Math
const brass = 0xcb9f54,
  ink = 0x17202a,
  red = 0xb33228,
  cream = 0xf1deb1
function props(p, view, t, print) {
  const {
    place: { kind },
    mode,
    g,
  } = view
  const box = (...v) => p('box', ...v)
  const disc = (x, y, z, r, c) => p('pole', x, y, z, r, 0.022, r, c, 0, 0, PI / 2)
  for (const s of [-1, 1]) {
    box(0.48 * s, 0.46, 0, 0.055, 0.88, 0.43, 0x332a26)
    box(0.48 * s, 0.05, 0, 0.11, 0.066, 0.58, ink)
  }
  box(0, 0.9, 0, 1.18, 0.085, 0.59, 0x673829)
  box(0, 0.936, 0, 1.2, 0.012, 0.61, 0xc78d5d)
  if (kind === 'tape' || kind === 'screen') {
    p('round', 0, 1.24, -0.08, 0.96, 0.57, 0.24, 0x293034)
    box(0, 1.24, 0.051, 0.91, 0.53, 0.024, 0x977e62)
    for (const s of [-1, 1]) {
      for (const [z, r, c] of [
        [0.07, 0.355, ink],
        [0.09, 0.324, 0x372720],
        [0.11, 0.276, 0xab9576],
        [0.12, 0.08, ink],
      ])
        disc(s * 0.23, 1.308, z, r, c)
      for (let i = 0; i < 3; i++) {
        const a = s * t * 1.84 + (i * 2 * PI) / 3
        disc(s * 0.23 + 0.082 * cos(a), 1.308 + 0.082 * sin(a), 0.14, 0.075, ink)
      }
    }
    for (let i = 0; i < 12; i++)
      box(-0.415 + i * 0.075, 1.051, 0.092, 0.059, 0.046, 0.023, i < 7 ? ink : i === 9 ? red : cream)
    if (mode === 'tape') {
      const data = strips(g.echo)
      for (let j = 0; j < 2; j++)
        for (let i = 0; i < 8; i++)
          p(
            'glow',
            -0.36 + 0.102 * i,
            1.29 - j * 0.136,
            0.184,
            0.057,
            0.014 * data[j][i],
            0.01,
            j ? 0xffb535 : 0x6df5dc,
          )
    }
  } else if (kind === 'phone') {
    p('round', 0, 1.32, -0.05, 0.78, 0.73, 0.32, 0x196468)
    box(0.04, 1.48, 0.115, 0.32, 0.081, 0.03, ink)
    for (let i = 0; i < 12; i++)
      box(
        -0.04 + (i % 3) * 0.081,
        1.372 - Math.floor(i / 3) * 0.076,
        0.132,
        0.061,
        0.052,
        0.04,
        i === 10 ? red : cream,
      )
    for (const a of [-1, 1]) p('round', -0.256, 1.33 + a * 0.202, 0.168, 0.143, 0.157, 0.148, ink)
    p('round', -0.256, 1.33, 0.196, 0.083, 0.423, 0.074, 0x192636)
    for (let i = 0; i < 24; i++)
      p(
        'ball',
        -0.274 + 0.062 * cos(i * 0.22),
        1.102 - i * 0.012,
        0.209 + 0.021 * sin(i * 1.68),
        0.041,
        0.026,
        0.03,
        ink,
      )
    for (let i = 0; i < 2; i++)
      box(0.271 + i * 0.043, 1.288, 0.145, 0.019, 0.235, 0.022, i ? red : brass, 0.1, (-1) ** i * 0.128)
  } else if (kind === 'switch') {
    box(0, 1.26, -0.08, 0.89, 0.64, 0.22, 0x445548)
    for (let i = 0; i < 3; i++) {
      disc(i * 0.245 - 0.245, 1.46, 0.053, 0.125, ink)
      disc(i * 0.245 - 0.245, 1.46, 0.073, 0.083, i === 1 ? cream : brass)
      box(i * 0.245 - 0.245, 1.19, 0.125, 0.051, 0.311, 0.041, ink, 0, 0, -0.47)
      box(i * 0.245 - 0.245, 1.31, 0.205, 0.146, 0.062, 0.073, red)
    }
  } else if (kind === 'film') {
    box(0, 1.32, -0.17, 0.066, 0.75, 0.078, ink)
    p('round', 0, 1.665, 0.01, 0.351, 0.225, 0.348, 0x382d2c)
    p('pole', 0, 1.529, 0.07, 0.173, 0.127, 0.173, ink)
    p('glow', 0, 1.46, 0.07, 0.142, 0.012, 0.142, 0xff533b)
    box(0, 0.961, 0, 0.78, 0.026, 0.496, 0x362422)
    box(0, 0.982, 0, 0.66, 0.011, 0.422, 0xe1b594)
    for (let i = 0; i < 9; i++) {
      const c = g.series.light === g.series.target ? ink : 0xb47e67
      const x = (i - 4) * 0.067
      p('ball', x, 0.995, -0.05, 0.043, 0.012, 0.055, c)
      box(x, 0.995, 0.057, 0.054, 0.01, 0.126, c)
    }
  } else {
    for (let j = 0; j < 3; j++) {
      const x = (j - 1) * 0.344
      box(x, 0.97 + j * 0.009, 0.01, 0.312, 0.042, 0.457, cream)
      for (let k = 0; k < 7; k++) box(x, 0.994 + j * 0.009, -0.16 + k * 0.054, 0.24, 0.003, 0.008, ink)
      p('pole', x + 0.051, 1.001 + j * 0.009, 0.097, 0.112, 0.008, 0.112, red)
    }
  }
  if (mode === 'tape') {
    const ready = view.labels[0] === '封存录音'
    for (const side of [-1, 1]) {
      const x = side * 0.23
      print(p, side === -1 ? '◀' : '▶', x, 1.046, 0.188, 0.17, 0.119, '#0d2128', '#ffdaa1')
      view.hotspots.push({
        point: { x: view.place.x + x * view.place.sign, z: view.place.z + view.place.sign * 0.188 },
        h: 1.176,
        r: Math.min(72, innerHeight * 0.11),
        i: (ready ? 1 : 0) + (side > 0 ? 1 : 0),
      })
    }
  }
  if (['pulse', 'film', 'register', 'stub', 'stamp', 'call'].includes(mode)) {
    const n = mode === 'stub' ? 4 - (g.series.i || 0) : mode === 'call' ? 2 : 3
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) * 0.5) * 0.263
      p('round', x, 1.031, 0.281, 0.229, 0.113, 0.104, mode === 'film' && i === 1 ? red : ink)
      const label = view.labels[i]
        .replace('东行 · ', '→')
        .replace('西行 · ', '←')
        .replace('追问 ', '')
        .replace('◉  ', '')
      print(p, label, x, 1.034, 0.34, 0.225, 0.11, '#102631', '#ffe9b5')
      view.hotspots.push({
        point: { x: view.place.x + x * view.place.sign, z: view.place.z + view.place.sign * 0.338 },
        h: 1.03,
        r: Math.min(42, innerHeight * 0.058),
        i,
      })
    }
  }
}
export function fileStage(scene) {
  const key = new T.PointLight(0xffddb8, 0, 5.4)
  const rim = new T.PointLight(0x93d8ff, 0, 4.2)
  scene.add(key, rim)
  return (put, camera, g, v, t, print) => {
    key.visible = rim.visible = !!v?.place
    if (v?.raid && ['box', 'done'].includes(v.raid.phase)) {
      key.visible = rim.visible = true
      key.color.set(0xffe1bf)
      key.position.set(25.76, 2.11, -40.64)
      key.intensity = 2.24
      rim.position.set(24.61, 2.12, -39.5)
      rim.intensity = 1.96
      return
    }
    if (v?.exhibit) {
      const { x, z, slot, side } = v.exhibit
      const talking = slot >= 3
      const narrow = camera.aspect < 0.86
      const eyes = talking ? 1.62 * statureOf(slot + g.duty.id * 3) : 0.15
      key.visible = rim.visible = true
      key.color.set(0xffdfc2)
      key.intensity = talking ? 2.32 : 2.85
      key.position.set(x - 0.68, eyes + 0.71, z + 0.72 * side)
      rim.position.set(x + 0.53, eyes + 0.45, z - 0.49 * side)
      rim.intensity = 1.43
      const d = talking ? (narrow ? 1.26 : 0.98) : narrow ? 1.36 : 0.85
      camera.position.set(x - 0.194 * side, eyes + (talking ? 0.038 : narrow ? 2.26 : 1.21), z + d * side)
      camera.lookAt(x - (narrow ? 0 : 0.15) * side, eyes - (talking ? 0.13 : 0), z)
      return { hide: true }
    }
    if (v?.portrait) {
      key.visible = rim.visible = true
      key.position.set(0.64, 2.17, 0.73)
      rim.position.set(-0.57, 2.13, -0.42)
      key.intensity = 1.37
      rim.intensity = 2.52
      key.color.set(0xffdfb2)
      return
    }
    if (!key.visible) return
    const {
      place: { x, z, sign, kind },
      pose,
      reading,
      actor,
      mode,
    } = v
    const yaw = sign === 1 ? 0 : PI
    v.hotspots = []
    const p = local(put, x, z, yaw)
    props(p, v, t, print)
    const [id, role] = cast[actor] || cast[1]
    const npcX = x + sign * 0.91,
      npcZ = z - sign * 0.142
    const face = reading && !mode
    const acting = face ? pose : { ...pose, speaking: false, gesture: 0, nod: 0.117 + 0.044 * sin(t) }
    person(
      put,
      npcX,
      npcZ,
      yaw - 0.294,
      role,
      0,
      t,
      true,
      { run: 0, acting, gesture: face ? '' : kind === 'phone' ? 'call' : 'read' },
      false,
      id,
    )
    key.color.set(kind === 'film' && !face ? 0xff7755 : 0xffe2c5)
    key.intensity = face ? 2.15 : 6.8
    key.position.set(npcX - 0.69 * sign, face ? 2.04 : 2.45, npcZ + sign * 0.88)
    rim.position.set(npcX + 0.62 * sign, 2.04, npcZ - sign * 0.47)
    rim.intensity = face ? 2.39 : 3
    if (!reading) return
    const narrow = camera.aspect < 0.87
    const look = (a, b, c) => camera.lookAt(x + a * sign, b, z + c * sign)
    if (face) {
      const d = narrow ? 1.24 : 1.09
      const eyes = statureOf(id) * 1.624
      camera.position.set(npcX - sign * (0.38 + 0.038 * sin(t * 0.73)), eyes + 0.056, npcZ + sign * d)
      look(narrow ? 0.88 : 0.68, eyes - (narrow ? 0.105 : 0.13), -0.07)
    } else {
      const overhead = kind === 'film' || kind === 'register'
      camera.position.set(x - sign * 0.093, overhead ? 2.48 : 1.73, z + sign * (narrow ? 2.62 : 1.57))
      look(0, overhead ? 0.85 : 1.09, 0)
    }
    return { hide: true }
  }
}
