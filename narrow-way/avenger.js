// Apollyon at the narrow pass. The ribs articulate with a tensioned, scalloped wing.
import * as T from 'three'
import { group, mesh, ball, line, cloth, bake } from './forms.js'
import { finish } from './materials.js'
const soot = 0x241a22,
  scale = 0x342935,
  bone = 0xc59865,
  iron = 0x564349
const sides = [-1, 1],
  { sin, cos, PI } = Math
function horn(p, knots, start, c = bone) {
  const curve = new T.CatmullRomCurve3(knots.map((k) => new T.Vector3(...k)))
  const g = new T.TubeGeometry(curve, 13, start, 8, false)
  const pos = g.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const u = Math.floor(i / 9) / 13,
      center = curve.getPointAt(u)
    const v = new T.Vector3().fromBufferAttribute(pos, i).lerp(center, u * 0.99)
    pos.setXYZ(i, v.x, v.y, v.z)
  }
  g.computeVertexNormals()
  g.userData.wrap = true
  finish(mesh(p, g, c, 0, 0, 0), 7, 0.63, 6.4)
}
function wing(body, side) {
  const p = group(body, side * 0.255, 1.56, -0.33)
  const shoulder = [0.32, 0.51, -0.46],
    wrist = [1.29, 1.176, 0.038]
  const ends = [
    [3.26, 0.13, -0.266],
    [2.56, -0.38, -0.28],
    [1.76, -0.701, -0.44],
    [0.911, -0.823, -0.56],
    [0.147, -0.567, -0.338],
  ]
  line(p, iron, [0, 0, 0], shoulder, 0.152, 0.089)
  line(p, iron, shoulder, wrist, 0.087, 0.067)
  horn(p, [wrist, [1.47, 1.44, -0.06], [1.399, 1.68, 0.02]], 0.09)
  const point = (k, t) => {
    const tip = ends[k]
    return new T.Vector3(...wrist)
      .lerp(new T.Vector3(...tip), t)
      .add(new T.Vector3(0.136 * sin(PI * t), (0.31 - k * 0.062) * sin(PI * t), -0.17 * sin(PI * t)))
  }
  for (let k = 0; k < ends.length; k++) {
    const joints = Array.from({ length: 6 }, (_, j) => point(k, j / 5).toArray())
    horn(p, joints, k ? 0.042 : 0.099, iron)
    const tip = joints.at(-1)
    horn(p, [joints.at(-2), tip, [tip[0] + 0.049, tip[1] - 0.139, tip[2] + 0.083]], 0.032)
    if (!k) continue
    const patch = new T.PlaneGeometry(1, 1, 12, 14)
    const pos = patch.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const u = (i % 13) / 12,
        t = (Math.floor(i / 13) + 0.01) / 14
      const m = point(k - 1, t).lerp(point(k, t), u)
      const curve = sin(PI * u)
      pos.setXYZ(i, m.x, m.y + curve * 0.192 * t * t, m.z - 0.192 * curve * sin(PI * t))
    }
    patch.computeVertexNormals()
    patch.userData.wrap = true
    finish(mesh(p, patch, 0xfa6247, 0, 0, 0), 8, 0.72, 2.89)
    for (let j = 1; j < 6; j++) {
      const u = j / 6
      const knots = [0.1, 0.39, 0.68, 0.94].map((t) => {
        const m = point(k - 1, t).lerp(point(k, t), u + 0.035 * sin(t * 33 + j))
        m.y += sin(PI * u) * 0.192 * t * t
        m.z += 0.009 - 0.192 * sin(PI * u) * sin(PI * t)
        return m.toArray()
      })
      horn(p, knots, 0.014, 0x841e15)
    }
  }
  bake(p, 0.18)
  p.scale.x = side
  return p
}
export function apollyon() {
  const root = group(),
    body = group(root),
    torso = group(body),
    head = group(body, 0, 1.887, 0.28)
  const wings = sides.map((i) => wing(body, i))
  finish(
    cloth(
      torso,
      0x786262,
      [
        [0.51, 0.157],
        [0.746, 0.278],
        [0.99, 0.269],
        [1.286, 0.425],
        [1.594, 0.573],
        [1.75, 0.373],
        [1.86, 0.269, 1, 0.113],
      ],
      0.055,
      37,
    ),
    8,
    0.516,
    2.9,
  )
  // Imbricated scales grow in staggered rings down the breast.
  for (let j = 0; j < 12; j++) {
    const r = 0.276 + Math.max(0, j - 3) * 0.032
    for (let k = 0; k < 16; k++) {
      const a = ((k + j * 0.5) * PI) / 8
      const o = mesh(
        torso,
        'gem',
        [0x503b37, iron, 0x362830][(j + k) % 3],
        sin(a) * r,
        0.779 + j * 0.082,
        cos(a) * r * 0.78,
        r * 0.228,
        0.123,
        0.051,
      )
      o.rotation.order = 'YXZ'
      o.rotation.set(-0.274, a, 0)
    }
  }
  for (let i = 0; i < 7; i++)
    horn(
      torso,
      [
        [0, 1.434 + i * 0.062, -0.23],
        [0, 1.54 + i * 0.064, -0.46],
        [0, 1.623 + i * 0.083, -0.726],
      ],
      0.116,
      iron,
    )
  for (let i = 0; i < 9; i++) {
    const f = i / 9
    line(
      torso,
      scale,
      [0, 0.86 - 0.635 * f, -0.13 - 1.58 * f],
      [0, 0.79 - 0.635 * f, -0.32 - 1.58 * f],
      0.18 - 0.15 * f,
      0.166 - 0.15 * f,
    )
  }
  bake(torso, 0.38)
  // Lion jaws, brow ridges and recurved horns.
  ball(head, scale, 0, 0, 0, 0.333, 0.333, 0.341)
  ball(head, soot, 0, -0.14, 0.29, 0.215, 0.201, 0.161)
  ball(head, 0xe94c18, 0, -0.153, 0.401, 0.129, 0.112, 0.054)
  ball(head, soot, 0, 0.003, 0.478, 0.129, 0.065, 0.07)
  for (const i of sides) {
    for (let j = 0; j < 19; j++) {
      const a = j * 2.4
      horn(
        head,
        [
          [i * (0.177 + 0.079 * cos(a)), 0.194 - j * 0.021, 0.14],
          [i * (0.35 + 0.05 * sin(a)), 0.267 - j * 0.032, -0.04],
          [i * (0.566 + 0.105 * cos(a)), 0.304 - j * 0.054, -0.28 + 0.096 * sin(a)],
        ],
        0.086,
        j % 2 ? 0x482326 : soot,
      )
    }
    horn(
      head,
      [
        [i * 0.135, 0.191, 0.009],
        [i * 0.302, 0.34, -0.069],
        [i * 0.449, 0.49, -0.31],
        [i * 0.42, 0.715, -0.41],
        [i * 0.314, 0.831, -0.35],
      ],
      0.145,
    )
    horn(
      head,
      [
        [i * 0.023, 0.118, 0.331],
        [i * 0.15, 0.178, 0.274],
        [i * 0.34, 0.24, 0.026],
      ],
      0.072,
      iron,
    )
    ball(head, 0xff730f, i * 0.125, 0.087, 0.271, 0.091, 0.029, 0.061).rotation.z = i * 0.38
    ball(head, 0x703e31, i * 0.095, -0.05, 0.376, 0.116, 0.084, 0.125)
    horn(
      head,
      [
        [i * 0.141, -0.067, 0.435],
        [i * 0.176, -0.181, 0.432],
        [i * 0.129, -0.283, 0.472],
      ],
      0.041,
    )
    for (let j = 0; j < 4; j++)
      line(
        head,
        bone,
        [i * (0.022 + 0.028 * j), -0.098, 0.475],
        [i * (0.022 + 0.028 * j), -0.16, 0.47],
        0.016,
        0.001,
      )
  }
  for (const sign of sides) {
    // Alternating rows of horn scales grow outward along the cheek.
    for (let j = 0; j < 6; j++)
      for (let i = 0; i < 4; i++) {
        const v = 0.135 - i * 0.081
        const tooth = mesh(
          head,
          'gem',
          j % 2 ? 0x92644c : 0x57444a,
          sign * (0.183 + 0.032 * j),
          v + 0.037 * j,
          0.281 - 0.036 * j,
          0.059,
          0.111,
          0.045,
        )
        tooth.rotation.set(-0.25, 0.24 * sign, sign * (0.75 + j * 0.057))
      }
    for (let j = 0; j < 9; j++) {
      const x = sign * (0.052 + 0.018 * j),
        z = 0.503 - 0.0021 * j * j
      line(head, soot, [x, -0.048, z], [x + sign * 0.013, -0.042, z + 0.008], 0.006)
    }
  }
  for (const part of head.children) {
    if (part.geometry.type === 'SphereGeometry' && part.material.color.r < 0.9) finish(part, 7, 0.32, 6.5)
  }
  bake(head, 0.143)
  root.userData.muzzle = group(head, 0, -0.164, 0.511)
  const jaw = group(head, 0, -0.199, 0.124)
  ball(jaw, iron, 0, -0.038, 0.194, 0.192, 0.094, 0.203)
  for (const i of sides)
    horn(
      jaw,
      [
        [i * 0.115, -0.03, 0.31],
        [i * 0.117, 0.02, 0.333],
        [i * 0.11, 0.115, 0.376],
      ],
      0.034,
    )
  finish(jaw.children[0], 7, 0.33, 6)
  bake(jaw)
  const limbs = []
  for (const i of sides) {
    const arm = group(body, i * 0.493, 1.536, 0)
    ball(arm, scale, 0, -0.052, 0, 0.246, 0.279, 0.24)
    for (let j = 0; j < 4; j++)
      horn(
        arm,
        [
          [0, 0.024, 0.074 - j * 0.069],
          [i * 0.208, 0.159, -j * 0.069],
          [i * (0.36 + 0.075 * j), 0.422, -0.19 - j * 0.064],
        ],
        0.096,
        iron,
      )
    line(arm, iron, [0, 0, 0], [i * 0.17, -0.503, -0.069], 0.162, 0.103)
    line(arm, scale, [i * 0.17, -0.448, -0.078], [i * 0.227, -0.883, 0.304], 0.176, 0.096)
    for (let j = 0; j < 4; j++) {
      const x = i * (0.094 + j * 0.093)
      horn(
        arm,
        [
          [i * 0.218, -0.82, 0.253],
          [x, -0.953, 0.383],
          [x, -1.157, 0.489],
        ],
        0.083,
        iron,
      )
      horn(
        arm,
        [
          [x, -1.042, 0.413],
          [x, -1.144, 0.493],
          [x - i * 0.026, -1.19, 0.644],
        ],
        0.037,
      )
    }
    for (let j = 0; j < 9; j++)
      for (let row = 0; row < 4; row++) {
        const a = j * 0.36 - 1.3
        const plate = mesh(
          arm,
          'gem',
          row % 2 ? 0x654e4a : 0x413031,
          i * (0.014 * row + 0.242 * sin(a)),
          0.036 - 0.081 * row,
          0.243 * cos(a),
          0.069,
          0.104,
          0.041,
        )
        plate.rotation.set(0.17, i * a, i * 0.21)
        finish(plate, 7, 0.275, 6.2)
      }
    finish(arm.children[0], 7, 0.518, 6.4)
    bake(arm, 0.235)
    const leg = group(root, i * 0.176, 0.828, 0)
    line(leg, scale, [0, 0, 0], [i * 0.108, -0.391, 0.103], 0.186, 0.124)
    line(leg, iron, [i * 0.108, -0.353, 0.108], [i * 0.108, -0.704, -0.067], 0.129, 0.113)
    ball(leg, soot, i * 0.112, -0.71, 0.079, 0.191, 0.127, 0.289)
    for (let j = -2; j <= 2; j++)
      horn(
        leg,
        [
          [i * 0.107 + j * 0.067, -0.701, 0.162],
          [i * 0.107 + j * 0.069, -0.682, 0.334],
          [i * 0.107 + j * 0.076, -0.775, 0.427],
        ],
        0.051,
      )
    bake(leg)
    limbs.push({ leg, arm, i })
  }
  root.scale.setScalar(1.38)
  root.userData.pose = (
    t,
    walk = 0,
    attack = 0,
    guard = 0,
    hurt = 0,
    talk,
    { intent, buildup = 0, voice } = {},
  ) => {
    const lift = intent === 2 ? buildup : 0,
      breathe = intent === 1 ? buildup : 0
    const lunge = intent === 3 ? buildup : 0,
      claw = intent === 0 ? buildup : 0
    const wave = sin(t * 3.4),
      swing = sin(attack * PI)
    body.position.set(0, 0.079 + 0.071 * wave + lift * 0.59 - lunge * 0.12, -0.15 + 0.125 * swing)
    body.rotation.set(
      0.18 * swing - hurt * 0.189 + lunge * 0.35 - breathe * 0.14,
      swing * 0.197 - claw * 0.48,
      0.022 * wave,
    )
    head.rotation.x = 0.099 + 0.12 * wave + 0.217 * hurt
    head.rotation.y = 0.122 * cos(t * 1.7)
    jaw.rotation.x = (voice?.pose[0] || 0) * 0.5 + 0.112 + 0.36 * swing + 0.085 * wave + breathe * 0.49
    wings.forEach((w, i) => {
      w.rotation.y = (i ? 1 : -1) * (0.32 + 0.274 * wave + lunge * 0.79)
      w.rotation.z = (i ? 1 : -1) * (0.14 * cos(t * 3.4) + swing * 0.33 + lift * 0.61)
    })
    for (const { leg, arm, i } of limbs) {
      leg.rotation.x = walk * 0.32 * sin(t * 7) * i
      arm.rotation.x = -0.24 + 0.165 * wave - swing * (i > 0 ? 1.87 : 1.294)
      arm.rotation.z = i * (0.159 + 0.22 * swing + lift * 0.57 + (i > 0 ? claw * 0.97 : 0))
    }
  }
  return root
}
