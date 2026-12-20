import * as T from 'three'
import { group, box, ball, rod, line, mesh, cloth, bake } from './forms.js'
const brass = 0xe5ac51,
  silver = 0xb6cad4,
  hide = 0x4e291e,
  iron = 0x344456,
  coal = 0x171621
const colors = {
  hero: 0x971f1b,
  angel: 0xffedbb,
  friend: 0x31586a,
  hope: 0x256c65,
  rich: 0x731647,
  sage: 0x395276,
  keeper: 0x8c5621,
  giant: 0x573930,
}
const sides = [-1, 1]
function badge(p, x, y, z, r) {
  ball(p, brass, x, y, z, r, r, r * 0.34)
  ball(p, 0x3c7180, x, y, z + 0.015, r * 0.66, r * 0.66, r * 0.31)
}
export function equip(p, id) {
  const w = group(p)
  if (!id) {
    const nodes = [
      [0, -0.53, 0],
      [0.015, 0.18, 0],
      [-0.01, 0.71, 0],
      [0.018, 1.04, 0],
      [-0.035, 1.27, 0],
      [0.012, 1.4, 0],
    ]
    nodes
      .slice(1)
      .forEach((v, i) => line(w, i === 0 ? hide : 0x93502b, nodes[i], v, 0.031, 0.033 + i * 0.003))
    for (let i = 0; i < 15; i++)
      rod(w, i === 0 || i === 14 ? brass : 0x633023, 0.01, 0.16 + i * 0.014, 0, 0.036, 0.012)
    for (const y of [-0.48, 1, 1.04]) rod(w, brass, 0.014, y, 0, 0.042, 0.024)
  } else if (id === 1) {
    rod(w, hide, 0, 0, 0, 0.027, 0.43)
    for (let i = 0; i < 14; i++) rod(w, i % 5 ? iron : brass, 0, -0.149 + 0.022 * i, 0, 0.03, 0.009)
    badge(w, 0, -0.22, 0, 0.061)
    for (const i of sides) {
      line(w, brass, [0, 0.15, 0], [0.205 * i, 0.1, 0], 0.038, 0.019)
      line(w, brass, [0.205 * i, 0.1, 0], [0.245 * i, 0.15, 0], 0.022, 0.011)
    }
    badge(w, 0, 0.158, 0, 0.057)
    line(w, 0xe6f3ff, [0, 0.196, 0], [0, 1.12, 0], 0.069, 0.041, 4).scale.z = 0.023
    line(w, silver, [0, 1.12, 0], [0, 1.32, 0], 0.041, 0.0001, 4).scale.z = 0.023
    box(w, iron, 0, 0.61, 0, 0.02, 0.807, 0.044)
    for (let i = 0; i < 5; i++) mesh(w, 'gem', brass, 0, 0.298 + i * 0.058, 0.024, 0.011, 0.024, 0.005)
  } else {
    w.rotation.x = -0.47
    box(w, hide, 0, 0, 0, 0.32, 0.41, 0.09)
    box(w, 0x782c20, 0, 0, 0.037, 0.3, 0.388, 0.026)
    box(w, brass, 0, 0, 0.052, 0.021, 0.242, 0.01)
    box(w, brass, 0, 0.045, 0.053, 0.142, 0.023, 0.009)
    for (const i of sides) {
      box(w, brass, i * 0.14, 0, 0.052, 0.007, 0.372, 0.006)
      box(w, brass, 0, i * 0.18, 0.052, 0.285, 0.008, 0.007)
    }
    for (let i = 0; i < 12; i++)
      box(w, i % 4 ? 0xffdf99 : hide, 0, 0, -0.045 - i * 0.003, 0.297, 0.38, 0.003)
  }
  bake(w, 0.32)
  return w
}
export function shield(p) {
  const h = group(p)
  for (const [c, r, z] of [
    [brass, 0.39, 0],
    [iron, 0.36, 0.02],
    [0x275066, 0.305, 0.034],
  ])
    rod(h, c, 0, 0, z, r, 0.047).rotation.x = Math.PI / 2
  for (let i = 0; i < 18; i++)
    ball(h, brass, Math.cos(i * 0.349) * 0.337, Math.sin(i * 0.349) * 0.337, 0.054, 0.014)
  box(h, brass, 0, 0, 0.062, 0.042, 0.56, 0.023)
  box(h, brass, 0, 0.072, 0.063, 0.39, 0.045, 0.024)
  badge(h, 0, 0.06, 0.075, 0.06)
  bake(h, 0.38)
  return h
}
function face(p, role) {
  const pale = role === 'angel',
    skin = pale ? 0xefbc91 : role === 'hope' ? 0x945231 : 0xd39264
  const hair = role === 'sage' ? 0xd9cfad : pale ? 0xc58a39 : 0x35211a
  const hood = role === 'hero' || role === 'friend' || role === 'hope'
  ball(p, skin, 0, 0, 0.01, 0.123, 0.16, 0.129)
  ball(p, skin, 0, -0.053, 0.042, 0.105, 0.105, 0.096)
  line(p, skin, [0, 0.033, 0.116], [0, -0.023, 0.16], 0.014, 0.022)
  for (const i of sides) {
    ball(p, skin, 0.12 * i, -0.012, 0, 0.019, 0.036, 0.021)
    ball(p, 0xffebcf, 0.046 * i, 0.008, 0.13, 0.024, 0.009, 0.009)
    ball(p, coal, 0.044 * i, 0.009, 0.139, 0.008, 0.01, 0.005)
    line(p, hair, [i * 0.019, 0.028, 0.141], [i * 0.087, 0.04, 0.116], 0.011, 0.006)
    ball(p, hair, 0.094 * i, -0.066, 0.071, 0.027, 0.074, 0.039)
    ball(p, hair, 0.032 * i, -0.049, 0.134, 0.036, 0.013, 0.014).rotation.z = -i * 0.21
  }
  line(p, 0x763731, [-0.035, -0.067, 0.135], [0.035, -0.067, 0.135], 0.005)
  for (let i = -5; i <= 5; i++) {
    const x = i * 0.016
    line(
      p,
      hair,
      [x, -0.064, 0.105 - Math.abs(x) * 0.15],
      [x * 0.62, -0.185 + Math.abs(x) * 0.7 - (role === 'sage' ? 0.093 : 0), 0.103],
      0.034,
      0.012,
    )
  }
  ball(p, hair, 0, 0.068, -0.018, 0.132, 0.122, 0.14)
  if (hood) {
    cloth(p, colors[role], [
      [-0.17, 0.192, 0.92, -0.05],
      [-0.08, 0.166, 1, -0.061],
      [0.11, 0.169, 1, -0.033],
      [0.19, 0.145, 1, 0.008],
      [0.213, 0.025, 1, 0.034],
    ])
    for (const i of sides) {
      line(p, colors[role], [i * 0.148, -0.158, 0.104], [i * 0.128, 0.115, 0.119], 0.041, 0.039)
      line(p, colors[role], [i * 0.128, 0.115, 0.119], [0, 0.155, 0.17], 0.04)
    }
  } else {
    for (let i = -4; i <= 4; i++)
      ball(p, hair, i * 0.023, 0.127 - Math.abs(i) * 0.009, 0.077, 0.036, 0.041, 0.043)
    if (role === 'keeper' || role === 'rich') {
      rod(p, colors[role], 0, 0.137, 0, 0.214, 0.027)
      rod(p, colors[role], 0, 0.206, 0, 0.149, 0.121)
      rod(p, brass, 0, 0.17, 0, 0.151, 0.026)
    }
  }
  if (pale) mesh(p, 'ring', brass, 0, 0.265, 0, 0.186).rotation.x = 1.16
}
function wing(parent, i, dark) {
  const a = group(parent, i * 0.12, 1.34, -0.126)
  if (dark) {
    const nodes = [
      [0, 0, 0],
      [0.68, 0.96, -0.16],
      [1.18, 0.75, -0.17],
      [1.63, 0.43, -0.08],
      [1.9, -0.17, 0.026],
      [1.36, 0.05, 0.04],
      [1.18, -0.48, 0.02],
      [0.78, -0.23, 0.04],
      [0.54, -0.71, -0.08],
      [0, -0.22, 0],
    ]
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(nodes.flat(), 3))
    geo.setIndex([0, 1, 7, 7, 1, 5, 5, 1, 2, 2, 3, 5, 3, 4, 5, 5, 6, 7, 7, 8, 0, 8, 9, 0])
    geo.computeVertexNormals()
    mesh(a, geo, 0x76202a, 0, 0, 0)
    for (const [u, v] of [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [1, 6],
      [1, 8],
      [1, 5],
    ])
      line(a, coal, nodes[u], nodes[v], u === 0 ? 0.08 : 0.042, 0.019)
    line(a, 0xe2ac78, nodes[1], [0.76, 1.18, -0.19], 0.075, 0.003)
  } else
    for (let j = 0; j < 14; j++) {
      const v = j / 14
      ball(
        a,
        j % 2 ? 0xfff5cb : 0xffdc8a,
        0.29 + 0.21 * v,
        0.54 - 1.03 * v,
        -0.09,
        0.097,
        0.64 - v * 0.21,
        0.051,
      ).rotation.z = -0.57 - v * 0.68
    }
  bake(a)
  a.scale.x = i
  return a
}
export function actor(role, armor = false, burden = false, weapon = 0) {
  const root = group(),
    body = group(root),
    base = group(body),
    head = group(body, 0, 1.64, 0.023)
  const evil = !colors[role],
    boss = role === 'fiend',
    hero = role === 'hero',
    giant = role === 'giant'
  const c = colors[role] || (role === 'wraith' ? 0x412962 : boss ? 0x381f1a : 0x152f49)
  const skin = evil ? coal : 0xd7905e,
    band = evil ? 0xc27333 : brass
  cloth(
    base,
    c,
    [
      [0.46, 0.335],
      [0.49, 0.337],
      [0.953, 0.219],
      [1.23, 0.282],
      [1.391, 0.294],
      [1.472, 0.146],
    ],
    0.065,
  )
  cloth(base, band, [
    [0.48, 0.342],
    [0.502, 0.343],
    [0.51, 0.333],
  ])
  cloth(base, hide, [
    [0.921, 0.245],
    [1.024, 0.229],
  ])
  box(base, band, 0, 0.969, 0.187, 0.094, 0.075, 0.016)
  if (armor || evil) {
    for (let j = 0; j < 5; j++)
      cloth(base, j % 2 ? iron : 0x586879, [
        [1.01 + j * 0.067, 0.256 + j * 0.014],
        [1.09 + j * 0.067, 0.222 + j * 0.015],
      ])
    for (const i of sides) line(base, band, [0, 1.09, 0.197], [i * 0.201, 1.38, 0.189], 0.018)
  } else line(base, hide, [-0.181, 1.44, 0.139], [0.19, 0.986, 0.188], 0.041)
  cloth(
    base,
    c,
    [
      [1.283, 0.345, 0.69],
      [1.434, 0.26, 1],
      [1.496, 0.159, 1],
    ],
    0.082,
  )
  badge(base, 0, 1.345, 0.255, 0.042)
  if (burden) {
    ball(base, 0x976437, 0, 1.163, -0.37, 0.411, 0.426, 0.28)
    for (const i of sides) {
      mesh(base, 'ring', hide, i * 0.161, 1.163, -0.377, 0.268, 0.389, 0.273).rotation.y = 1.57
      line(base, hide, [i * 0.213, 1.41, -0.303], [i * 0.192, 1.426, 0.168], 0.03)
      line(base, hide, [i * 0.192, 1.426, 0.168], [i * 0.144, 1.03, 0.145], 0.029)
    }
    for (let j = 0; j < 5; j++) {
      ball(
        base,
        j % 2 ? 0x815632 : 0x865634,
        0.24 * Math.sin(1.28 * j),
        1.16 + 0.24 * Math.cos(j * 1.28),
        -0.466,
        0.185,
        0.199,
        0.186,
      )
    }
    for (const i of sides) line(base, 0xc48a53, [i * 0.21, 1.48, -0.595], [-i * 0.23, 0.857, -0.583], 0.016)
    for (const y of [1.19, 1.15])
      mesh(base, 'ring', 0xc59554, 0, y, -0.37, 0.422, 0.286, 0.37).rotation.x = 1.57
  }
  const wings = evil || role === 'angel' ? sides.map((i) => wing(body, i, evil)) : []
  if (!evil) face(head, role)
  else {
    ball(head, coal, 0, 0.017, 0, 0.173, 0.18, 0.185)
    ball(head, 0x59362e, 0, -0.064, 0.15, 0.117, 0.099, 0.113)
    ball(head, coal, 0, -0.027, 0.243, 0.073, 0.044, 0.031)
    for (const i of sides) {
      line(head, 0x8c6551, [0.123 * i, 0.12, 0], [0.244 * i, 0.288, -0.043], 0.075, 0.04)
      line(head, 0xe5c585, [0.244 * i, 0.288, -0.043], [0.18 * i, 0.436, 0.034], 0.042, 0.002)
      ball(head, 0xff4a11, 0.079 * i, 0.056, 0.164, 0.056, 0.018, 0.021).rotation.z = i * 0.4
      line(head, 0xffddad, [0.079 * i, -0.054, 0.212], [0.072 * i, -0.179, 0.221], 0.023, 0.002)
      for (let j = 0; j < 5; j++)
        line(
          base,
          0x522e36,
          [i * 0.24, 1.32 - j * 0.064, 0],
          [i * (0.48 - j * 0.03), 1.59 - j * 0.097, -0.05],
          0.073,
          0.001,
        )
    }
    for (let j = 0; j < 4; j++)
      ball(base, 0xee5821, 0, 1.1 + j * 0.06, 0.217, 0.028 + j * 0.012, 0.026, 0.026)
  }
  if (evil) {
    for (const i of sides) {
      for (let j = 0; j < 6; j++)
        line(
          head,
          j % 2 ? 0x633443 : 0x271922,
          [0.115 * i, 0.13 - j * 0.041, 0.046],
          [i * (0.26 - j * 0.014), 0.145 - j * 0.085, -0.043],
          0.073,
          0.004,
        )
      for (let j = 0; j < 3; j++)
        line(
          head,
          0xffc164,
          [0.045 * i, -0.051, 0.24 - j * 0.022],
          [0.064 * i, -0.123, 0.24 - j * 0.022],
          0.011,
          0.001,
        )
      for (let j = 0; j < 6; j++)
        line(
          base,
          0x912815,
          [0.095 * i, 1.01 - j * 0.06, 0.15],
          [i * 0.32, 1.09 - j * 0.06, -0.011],
          0.062,
          0.006,
        )
    }
    for (let j = 0; j < 4; j++)
      line(head, 0x6e5044, [0, 0.116, 0.123 - j * 0.068], [0, 0.28, 0.06 - j * 0.072], 0.043, 0.002)
    head.scale.setScalar(boss ? 1.51 : 1.21)
  } else head.scale.setScalar(1.08)
  if (hero || armor) {
    for (const i of sides) {
      line(base, band, [i * 0.185, 1.428, 0.16], [i * 0.134, 1.02, 0.157], 0.014)
      for (let j = 0; j < 4; j++) ball(base, band, i * 0.188, 1.15 + j * 0.076, 0.177, 0.014)
      line(base, band, [i * 0.21, 1.31, -0.236], [i * 0.29, 0.302, -0.401], 0.009)
      box(base, hide, i * 0.214, 0.917, -0.116, 0.139, 0.142, 0.093)
      ball(base, brass, i * 0.214, 0.927, -0.166, 0.024)
    }
  }
  bake(base, 0.12)
  bake(head)
  const arms = [],
    legs = []
  for (const i of sides) {
    const a = group(body, 0.325 * i, 1.375, 0),
      l = group(root, 0.122 * i, 0.819, 0)
    ball(a, armor ? iron : c, 0, -0.068, 0, 0.128, 0.137, 0.146)
    line(a, c, [0, -0.08, 0], [0.012 * i, -0.345, 0.023], 0.094, 0.078)
    line(a, armor ? iron : hide, [0.012 * i, -0.32, 0.014], [0, -0.538, 0.217], 0.084, 0.059)
    for (let j = 0; j < 3; j++)
      line(
        a,
        band,
        [0, -0.36 - j * 0.069, 0.053 + j * 0.065],
        [0, -0.374 - j * 0.069, 0.065 + j * 0.065],
        0.085 - j * 0.008,
      )
    ball(a, skin, 0, -0.584, 0.252, 0.064, 0.078, 0.076)
    if (evil) {
      ball(a, 0x462330, 0, -0.59, 0.24, 0.143, 0.154, 0.166)
      for (let j = -2; j <= 2; j++)
        line(a, 0xefcb9d, [0.052 * j, -0.66, 0.29], [0.067 * j, -0.843, 0.432], 0.034, 0.002)
    }
    if (evil)
      for (let j = -1; j <= 1; j++)
        line(a, 0xead8bc, [j * 0.045, -0.59, 0.26], [j * 0.068, -0.793, 0.342], 0.024, 0.002)
    bake(a, 0.18)
    line(l, iron, [0, 0, 0], [0.024 * i, -0.41, 0.035], 0.113, 0.087)
    line(l, hide, [0.024 * i, -0.4, 0.035], [0, -0.73, 0], 0.098, 0.065)
    rod(l, band, 0.02 * i, -0.456, 0.032, 0.096, 0.025)
    ball(l, hide, 0, -0.731, 0.056, 0.092, 0.08, 0.163)
    box(l, coal, 0, -0.794, 0.064, 0.167, 0.04, 0.266)
    if (evil) {
      ball(l, coal, 0, -0.7, 0.065, 0.157, 0.113, 0.216)
      for (let k = -1; k <= 1; k++)
        line(l, 0xf3d197, [k * 0.087, -0.72, 0.197], [0.103 * k, -0.802, 0.342], 0.044, 0.001)
    }
    bake(l)
    arms.push(a)
    legs.push(l)
  }
  const cape = group(body, 0, 1.33, -0.17)
  cloth(
    cape,
    c,
    [
      [-1.09, 0.45, 0.19, -0.202],
      [-0.96, 0.424, 0.17, -0.191],
      [-0.59, 0.339, 0.23, -0.141],
      [-0.17, 0.29, 0.22, -0.101],
      [0.08, 0.24, 0.35, -0.022],
    ],
    0.146,
  )
  bake(cape)
  if (hero || role === 'sage' || role === 'friend' || role === 'hope' || role === 'keeper') {
    const w = equip(arms[0], hero ? weapon : role === 'friend' ? 1 : 0)
    w.position.set(0, -0.584, 0.274)
    w.rotation.x = hero && weapon === 2 ? 0.16 : 0.41
    if (!hero || !weapon) w.position.y = -0.34
  }
  if (armor) shield(arms[1]).position.set(0.03, -0.43, 0.329)
  const scale = giant ? 2.63 : boss ? 1.58 : evil ? 1.27 : 1
  root.scale.setScalar(scale)
  root.userData.pose = (t, walk = 0, attack = 0, guard = 0, hurt = 0) => {
    const step = Math.sin(t * 9) * walk
    legs[0].rotation.x = step * 0.54
    legs[1].rotation.x = -step * 0.54
    arms[0].rotation.x = -0.19 - step * 0.19 - Math.sin(attack * Math.PI) * 1.58
    arms[0].rotation.z = -0.072 - attack * 0.61
    arms[1].rotation.x = step * 0.31 - guard * 0.98
    arms[1].rotation.z = 0.09 - guard * 0.48
    body.position.y =
      Math.sin(t * 2.2) * 0.012 + Math.abs(step) * 0.057 + (evil ? 0.13 + 0.09 * Math.sin(3 * t) : 0)
    body.rotation.x = 0.04 + (burden ? 0.149 : 0) - hurt * 0.28 + attack * 0.19
    body.rotation.y = 0.042 * Math.sin(t * 1.16) + attack * 0.63
    head.rotation.x = 0.024 * Math.sin(t * 1.85) - (burden ? 0.11 : 0)
    head.rotation.y = 0.082 * Math.sin(t * 1.24)
    cape.rotation.x = 0.12 + walk * 0.33 + Math.cos(t * 3) * 0.073
    wings.forEach((w, i) => (w.rotation.y = (i ? 1 : -1) * (0.51 + 0.316 * Math.sin(t * 3))))
  }
  return root
}
