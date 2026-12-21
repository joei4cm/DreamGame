// Story-specific props share the chapter's scene lifetime.
import { cloth, group, line, mesh, box, bake, ball, rod } from './forms.js'
import { finish } from './materials.js'
import { fire } from './fire.js'
const { sin, cos, PI } = Math
export function snare(parent) {
  const net = group(parent)
  const point = (a, h) => [(1.7 - 0.24 * h) * cos(a), h, (1.7 - 0.24 * h) * sin(a)]
  for (let j = 0; j < 18; j++)
    for (let i = 0; i < 8; i++) {
      const a = (j * PI) / 9 + i * 0.18,
        h = i * 0.364
      for (const sign of [-1, 1]) line(net, 0x985d34, point(a, h), point(a + sign * 0.18, h + 0.368), 0.012)
    }
  bake(net)
  return net
}
export function carriage(p) {
  const o = group(p)
  const frame = group(o)
  finish(box(frame, 0xe7b56f, 0, 0.126, 0, 1.9, 0.225, 1.36), 1, 1.5, 2.9)
  for (const s of [-1, 1]) {
    const wheel = group(frame, 1.02 * s, 0.157, 0)
    wheel.rotation.y = PI / 2
    mesh(wheel, 'ring', 0xffbe53, 0, 0, 0, 0.68)
    for (let i = 0; i < 8; i++) box(wheel, 0xffca76, 0, 0, 0, 0.039, 1.32, 0.042).rotation.z = (i * PI) / 8
    for (let j = 0; j < 7; j++)
      line(
        frame,
        0xe2ac47,
        [s * 0.893, 0.19, 0.54 - j * 0.18],
        [s * 0.936, 0.62 + j * 0.109, 0.54 - j * 0.21],
        0.034,
      )
    fire(o, s * 0.991, -0.35, 0, 2.5)
  }
  bake(frame, 0.32)
  return o
}
export function lions(root, ground) {
  const pride = [-1, 1].map((s) => {
    const beast = group(root, s * 4.47, ground(3, 4.47, 85), -85)
    beast.rotation.y = (-s * PI) / 2
    const body = group(beast)
    const coat = 0xcd8a42
    ball(body, coat, 0, 0.864, 0, 0.402, 0.427, 0.923)
    for (const x of [-0.243, 0.243])
      for (const z of [-0.596, 0.596]) {
        ball(body, coat, x, 0.733, z, 0.192, 0.442, 0.277)
        line(body, coat, [x, 0.69, z], [x, 0.171, z + 0.133], 0.129, 0.087)
        ball(body, 0xc5905f, x, 0.118, z + 0.199, 0.141, 0.089, 0.188)
      }
    for (let j = 0; j < 9; j++)
      line(
        body,
        coat,
        [0.385 * sin(j * 0.44), 0.954 - 0.06 * j, -0.73 - j * 0.099],
        [0.385 * sin((j + 1) * 0.44), 0.894 - 0.06 * j, -0.829 - j * 0.099],
        0.036,
      )
    for (let j = 0; j < 18; j++)
      mesh(body, 'ring', 0x4b4037, 0, 1.1 - j * 0.066, -j * 0.181, 0.136).rotation.y = j % 2 ? 1.57 : 0
    rod(body, 0x593b2a, 0, 0.33, -3.23, 0.164, 1.16)
    bake(body)
    const head = group(beast, 0, 1.22, 0.891)
    for (let j = 0; j < 57; j++) {
      const a = j * 2.4
      const lock = ball(
        head,
        [0x6c391b, 0x834621, 0x95522a][j % 3],
        0.404 * sin(a),
        0.388 * cos(a) - 0.094,
        -0.267 + 0.068 * (j % 6),
        0.111,
        0.212,
        0.139,
      )
      lock.rotation.z = -a + 0.16
    }
    ball(head, coat, 0, 0.007, 0.052, 0.38, 0.356, 0.291)
    for (const sign of [-1, 1]) {
      ball(head, coat, sign * 0.276, 0.263, 0.017, 0.089, 0.111, 0.052)
      ball(head, 0x392015, sign * 0.148, 0.063, 0.328, 0.052, 0.022, 0.019).rotation.z = sign * 0.27
      ball(head, 0xe6bc82, sign * 0.078, -0.129, 0.308, 0.119, 0.092, 0.123)
    }
    ball(head, 0x382219, 0, -0.063, 0.404, 0.077, 0.046, 0.043)
    bake(head)
    return { beast, head, s }
  })
  return (t, d) =>
    pride.forEach(({ beast, head, s }) => {
      const alert = Math.max(0, 1 - Math.abs(d - 85) / 11)
      beast.position.x = s * (4.47 - 0.492 * alert * (1 + sin(4 * t)))
      head.rotation.y = s * 0.41 * cos(1.64 * t)
      head.rotation.x = 0.056 * sin(5 * t) - alert * 0.142
    })
}
export function oilVessel(p) {
  const vessel = group(p, -0.028, 1.357, -1.542)
  vessel.rotation.z = -1.94
  finish(
    cloth(
      vessel,
      0xffb06c,
      [
        [-0.231, 0.102, 1],
        [-0.201, 0.14, 1],
        [-0.134, 0.172, 1],
        [-0.012, 0.194, 1],
        [0.067, 0.172, 1],
        [0.16, 0.071, 1],
        [0.239, 0.06, 1],
        [0.25, 0.081, 1],
        [0.277, 0.084, 1],
        [0.28, 0.053, 1],
      ],
      0.002,
      32,
    ),
    6,
    0.425,
    1.43,
  )
  for (const [h, r] of [
    [-0.114, 0.183],
    [-0.079, 0.191],
    [0.218, 0.067],
    [0.256, 0.087],
  ])
    rod(vessel, 0x90612a, 0, h, 0, r, 0.014)
  mesh(vessel, 'ring', 0xbf7b36, -0.143, 0.124, 0, 0.086, 0.123, 0.091)
  line(p, 0xd4ac62, [0.233, 1.261, -1.54], [0.239, 0.26, -1.542], 0.009)
  const elbow = [-0.79, 1.52, -1.622],
    wrist = [-0.284, 1.463, -1.548]
  line(p, 0x705e50, [-0.98, 2.17, -1.335], elbow, 0.18, 0.112)
  finish(line(p, 0xf8ead1, elbow, wrist, 0.134, 0.091), 6, 0.47)
  line(p, 0xd4af70, [-0.356, 1.467, -1.548], wrist, 0.106, 0.099)
  ball(p, 0xb3784d, -0.213, 1.451, -1.566, 0.122, 0.078, 0.074)
  for (let j = 0; j < 4; j++) {
    const y = 1.506 - j * 0.033
    line(p, 0xcd9566, [-0.232, y, -1.586], [-0.111, y, -1.633], 0.021, 0.017)
    line(p, 0xcd9566, [-0.111, y, -1.633], [-0.069, y - 0.009, -1.621], 0.017, 0.013)
  }
}
