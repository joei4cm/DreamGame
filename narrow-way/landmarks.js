import * as T from 'three'
import { box, mesh, line, rod, group, ball, bake, cloth } from './forms.js'
import { finish } from './materials.js'
import { fire } from './fire.js'
import { inDistrict, used, single } from './world.js'
const oak = 0xb78e62,
  brass = 0xdca955,
  iron = 0x433532
const plank = (p, ...size) => finish(box(p, oak, ...size), 1, 1.37, 3.4)
function windmill(root) {
  const p = group(root)
  finish(
    cloth(
      p,
      0xfdeacf,
      [
        [-1, 2.24, 1],
        [0.46, 2.21, 1],
        [6, 1.57, 1],
        [6.9, 1.58, 1],
      ],
      0.008,
      32,
    ),
    10,
    3,
    2.6,
  )
  finish(mesh(p, 'cone', 0xb37556, 0, 8.21, 0, 2.17, 3.2), 2, 2, 4)
  for (const y of [1, 4.3, 6.46]) rod(p, iron, 0, y, 0, 2.24 - y * 0.092, 0.14)
  for (const y of [1, 4]) {
    box(p, iron, 0, y, 2.27 - y * 0.09, 1, 1.95, 0.22)
    plank(p, 0, y, 2.37 - y * 0.09, 0.8, 1.81, 0.1)
  }
  const blades = group(root, 0, 5.91, 2.61)
  rod(blades, iron, 0, 0, 0, 0.29, 2.5).rotation.x = Math.PI / 2
  ball(blades, brass, 0, 0, 1.24, 0.19)
  for (let i = 0; i < 4; i++) {
    const wing = group(blades)
    wing.rotation.z = (i * Math.PI) / 2
    plank(wing, 0, 2.51, 0.14, 0.168, 5.13, 0.162)
    finish(box(wing, 0xffebbc, 0.57, 3.05, 0.04, 1.09, 3.72, 0.054), 6, 2, 2.33)
    for (let j = 0; j < 8; j++) plank(wing, 0.57, 1.17 + j * 0.54, 0.102, 1.18, 0.056, 0.088)
    plank(wing, 1.104, 3.05, 0.076, 0.073, 3.92, 0.06)
  }
  bake(p)
  bake(blades)
  return (t) => {
    blades.rotation.z = t * 0.38
  }
}
function beacon(root) {
  const p = group(root)
  for (const side of [-1, 1]) {
    plank(p, side * 0.76, 1.45, 0, 0.192, 3.21, 0.212)
    for (const j of [-1, 1]) line(p, oak, [side * 0.76, 1.28, 0], [side * 0.76, 0, j * 0.66], 0.07)
    for (const y of [0.19, 2.79]) box(p, iron, side * 0.76, y, 0, 0.23, 0.13, 0.24)
  }
  plank(p, 0, 3, 0, 2.16, 0.22, 0.36)
  for (const j of [-1, 1])
    finish(box(p, 0x8e4530, j * 0.63, 3.36, 0, 1.54, 0.132, 1.6), 2, 1.3, 4).rotation.z = -j * 0.45
  const bell = group(root, 0, 2.87, 0)
  rod(bell, iron, 0, -0.19, 0, 0.074, 0.5)
  cloth(
    bell,
    brass,
    [
      [-1.38, 0.55, 1],
      [-1.3, 0.55, 1],
      [-1.22, 0.43, 1],
      [-0.6, 0.294, 1],
      [-0.52, 0.268, 1],
      [-0.43, 0.002, 1],
    ],
    0.003,
    28,
  )
  ball(bell, iron, 0, -1.41, 0, 0.104)
  for (const y of [-0.71, -0.8, -1.27]) rod(bell, 0x835326, 0, y, 0, -y * 0.38 + 0.048, 0.053)
  line(p, oak, [0.37, 2.86, 0], [0.42, 0.67, 0], 0.021)
  bake(p)
  bake(bell, 0.61)
  let hit = -10,
    was = false
  return (t, on) => {
    if (on && !was) hit = t
    was = on
    bell.rotation.x = Math.sin((t - hit) * 6) * Math.exp(hit - t)
  }
}
function camp(root) {
  const p = group(root)
  for (let i = 0; i < 13; i++) {
    const a = (i * 2 * Math.PI) / 13
    mesh(p, 'rock', 0x817a72, 0.69 * Math.cos(a), 0.058, 0.69 * Math.sin(a), 0.202, 0.171, 0.182)
    if (i % 2 === 0) line(p, 0x563827, [0.56 * Math.cos(a), 0, 0.56 * Math.sin(a)], [0, 0.49, 0], 0.062)
  }
  for (const side of [-1, 1]) {
    const tarp = finish(box(p, 0xd1ac73, side * 0.793, 0.68, -2.37, 2.22, 0.077, 2.95), 6, 1, 2)
    tarp.rotation.z = -side * 0.784
    line(p, oak, [-1.64 * side, 0, -0.82], [0, 1.53, -0.82], 0.053)
  }
  plank(p, 0, 1.524, -2.36, 0.102, 0.121, 3.3)
  // Camp kitchen. The suspension loop is clear of the embers.
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3
    line(
      p,
      oak,
      [0.91 * Math.cos(a), 0, 0.91 * Math.sin(a)],
      [-0.07 * Math.cos(a), 1.54, -0.07 * Math.sin(a)],
      0.035,
    )
  }
  line(p, iron, [0, 1.4, 0], [0, 1.18, 0], 0.016)
  for (const side of [-1, 1]) line(p, iron, [0, 1.18, 0], [side * 0.255, 0.96, 0], 0.013)
  ball(p, iron, 0, 0.795, 0, 0.252, 0.156, 0.252)
  rod(p, iron, 0, 0.871, 0, 0.249, 0.172, 0.249)
  rod(p, brass, 0, 0.949, 0, 0.262, 0.027, 0.262)
  rod(p, 0xb4772d, 0, 0.966, 0, 0.231, 0.01, 0.231)
  const f = fire(root, 0, 0.11, 0, 1.52)
  bake(p)
  return (t, on) => {
    f.visible = on
  }
}
function bridge(root, c, ground) {
  const bridge = group(root)
  for (let i = 0; i < 61; i++) {
    const d = 38 + i * 0.459
    const y = deck(d, ground)
    plank(bridge, 0, y - 0.11, 39 - d, 2.98, 0.22, 0.448)
    if (i % 6 === 0)
      for (const sign of [-1, 1]) {
        const x = sign * 1.49
        plank(bridge, x, y - 1.36, 39 - d, 0.13, 4.4, 0.135)
        if (i < 60)
          line(
            bridge,
            oak,
            [x, y + 0.716, 39 - d],
            [x, deck(d + 2.754, ground) + 0.716, 39 - d - 2.754],
            0.037,
          )
      }
  }
  const supplies = group(root)
  for (let j = 0; j < 5; j++)
    plank(supplies, -0.45, 0.085 + j * 0.135, 0, 1.94, 0.13, 0.46).rotation.y = j * 0.19
  for (let j = 0; j < 4; j++) rod(supplies, iron, 0.61 + j * 0.12, 0.49, 0.31, 0.025, 0.18)
  bake(supplies)
  bake(bridge)
  let built = null,
    at = 0
  return (t, on) => {
    if (on && built === false) at = t
    built = on
    bridge.visible = on
    supplies.visible = !on
    bridge.position.y = at ? -1.73 * Math.max(0, 1 - (t - at) / 0.98) ** 2 : 0
  }
}
export function deck(d, ground) {
  const k = Math.min(1, Math.max(0, Math.min((d - 38) / 4, (65.54 - d) / 4)))
  return (1 - k) * ground(0, 12, d) + 0.05 + k * 0.98
}
function prop(root, site, halo) {
  const p = group(root)
  switch (site.kind) {
    case 'ore':
      for (let j = 0; j < 9; j++) {
        const a = j * 2.4
        const x = Math.cos(a) * j * 0.085,
          z = Math.sin(a) * j * 0.073
        finish(
          mesh(p, 'rock', 0x97867a, x, 0.08, z, 0.44, 0.54 - j * 0.033, 0.38),
          0,
          1.1,
          1.8,
        ).rotation.z = a * 0.16
        mesh(
          p,
          'gem',
          j % 3 ? 0xc69e66 : 0x57e1e2,
          x,
          0.564 - j * 0.031,
          z,
          0.086,
          0.215,
          0.09,
        ).rotation.z = 0.56 * Math.cos(a)
      }
      break
    case 'chest': {
      const lid = group(root, 0, 0.63, -0.39)
      plank(p, 0, 0.06, 0, 1.21, 0.12, 0.81)
      for (const side of [-1, 1]) {
        plank(p, 0.56 * side, 0.34, 0, 0.1, 0.56, 0.81)
        plank(p, 0, 0.34, 0.363 * side, 1.21, 0.56, 0.084)
        for (const end of [-1, 1]) box(p, iron, 0.43 * side, 0.318, 0.399 * end, 0.094, 0.61, 0.056)
      }
      for (let i = -5; i <= 5; i++) {
        const a = i * 0.252
        plank(lid, 0, 0.27 * Math.cos(a), 0.39 + 0.39 * Math.sin(a), 1.22, 0.084, 0.137).rotation.x = a
        for (const side of [-1, 1])
          box(
            lid,
            iron,
            side * 0.43,
            0.31 * Math.cos(a),
            0.39 + 0.427 * Math.sin(a),
            0.09,
            0.058,
            0.127,
          ).rotation.x = a
      }
      box(lid, brass, 0, 0.015, 0.832, 0.24, 0.27, 0.042)
      ball(lid, iron, 0, 0.01, 0.87, 0.045)
      bake(p)
      bake(lid)
      const shine = halo(root, 0, 0.66, 0, 1.9, 0xffb049)
      let was,
        at = -2
      return (t, on) => {
        if (was === false && on) at = t
        was = on
        const progress = on ? Math.min(1, (t - at) / 0.85) : 0
        lid.rotation.x = -1.91 * (1 - (1 - progress) ** 3)
        shine.position.y = 0.67 + progress
        shine.material.opacity = Math.sin(progress * Math.PI)
        shine.visible = progress > 0 && progress < 1
      }
    }
    case 'fruit':
      for (let i = 0; i < 14; i++) {
        const x = Math.cos(i * 3.7) * 0.29,
          z = Math.sin(i * 3.7) * 0.24
        ball(p, i % 3 === 1 ? 0xe0a62e : 0xa93417, x, 0.72 + 0.071 * Math.sin(i), z, 0.079)
        line(p, 0x4d652b, [x, 0.783, z], [x + 0.025, 0.87, z], 0.008)
      }
      break
    case 'herb':
      for (let i = 0; i < 19; i++) {
        const x = 0.28 * Math.sin(i * 13),
          z = 0.33 * Math.cos(i * 5),
          y = 0.49 + 0.22 * Math.cos(i * 9)
        line(p, 0x537036, [0, 0, 0], [x, y, z], 0.016)
        ball(p, 0x6ea34b, x * 0.7, y * 0.55, z, 0.053, 0.181, 0.059).rotation.z = x * 3
        ball(p, 0xae88db, x, y, z, 0.068, 0.107, 0.066)
      }
      break
    case 'wood':
      if (site.id === 1) break
      for (let i = 0; i < 6; i++)
        line(
          p,
          0x70442d,
          [-0.63, i * 0.087, 0.19 * Math.sin(i)],
          [0.74, 0.09 + i * 0.08, 0.17 * Math.sin(i)],
          0.107,
        )
      break
    case 'grain':
      for (let i = 0; i < 101; i++) {
        const x = Math.sin(i * 7.4) * 2.35,
          z = Math.cos(i * 4.64) * 1.21
        const y = 0.73 + 0.17 * Math.cos(i)
        line(p, 0xb98b39, [x, -0.4, z], [x + 0.117, y, z], 0.017)
        ball(p, 0xf6c658, x + 0.123, y, z, 0.041, 0.17, 0.048).rotation.z = -0.19
      }
      break
    case 'oven':
      finish(box(p, 0xd3ae8c, 0, 0.41, 0, 1.79, 1.08, 1.46), 10, 1.5, 3)
      finish(ball(p, 0xdbad8c, 0, 0.93, 0, 0.86, 0.78, 0.73), 0, 1.5, 3)
      ball(p, iron, 0, 0.99, 0.558, 0.51, 0.46, 0.219)
      finish(box(p, 0xe6caba, 0, 1.72, -0.33, 0.422, 1.17, 0.433), 10, 1.32, 3)
      fire(root, 0, 0.727, 0.724, 0.726)
      break
  }
  if (p.children.length) bake(p)
  return (t, on) => {
    p.visible = !(single(site) && on)
  }
}
export function landmarks(root, c, ground, halo) {
  const entries = inDistrict[c]
    .filter((p) => p.kind !== 'tale')
    .map((site) => {
      const { x, d, kind } = site
      const obj = group(root, x, kind === 'bridge' ? 0 : ground(c, x, d), -d)
      const action =
        kind === 'mill'
          ? windmill(obj)
          : kind === 'bell'
            ? beacon(obj)
            : kind === 'camp'
              ? camp(obj)
              : kind === 'bridge'
                ? bridge(obj, c, ground)
                : prop(obj, site, halo)
      const h =
        { camp: 1.27, bell: 1.28, chest: 1.24, mill: 2, wood: 1, oven: 1.42, bridge: 1.24, fruit: 1.24 }[
          kind
        ] ?? 1
      const star = halo(obj, 0, h, kind === 'mill' ? 2.55 : 0, 0.46, 0xffe697)
      return (s, t) => {
        const on = used(s, site)
        action(t, on)
        star.visible = !on && Math.hypot(s.x - x, s.d - d) < 25
        star.position.y = h + 0.1 * Math.sin(2.21 * t + site.id)
        star.material.opacity = 0.71 + 0.28 * Math.sin(t * 3.51)
      }
    })
  return (s, t) => entries.forEach((update) => update(s, t))
}
