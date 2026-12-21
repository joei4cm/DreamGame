import { finish, temper } from './materials.js'
import { apollyon } from './avenger.js'
import { pilgrim } from './tailor.js'
import * as T from 'three'
import { group, box, ball, rod, line, mesh, cloth, bake } from './forms.js'
const brass = 0xe5ac51,
  silver = 0xb6cad4,
  hide = 0x4e291e,
  iron = 0x344456
const sides = [-1, 1]
function badge(p, x, y, z, r) {
  ball(p, brass, x, y, z, r, r, r * 0.34)
  ball(p, 0x3c7180, x, y, z + 0.015, r * 0.66, r * 0.66, r * 0.31)
}
export function equip(p, id, kit) {
  const w = group(p)
  if (!id) {
    // Worn bronze shoe, crook with an inset stone and a bound leather grip.
    const crook = new T.CatmullRomCurve3(
      [
        [0.012, 1.38, 0],
        [0.062, 1.51, 0],
        [0.014, 1.591, 0],
        [-0.092, 1.56, 0],
        [-0.092, 1.481, 0],
        [-0.055, 1.49, 0],
      ].map((a) => new T.Vector3(...a)),
    )
    finish(mesh(w, new T.TubeGeometry(crook, 36, 0.029, 10), 0xedbf96, 0, 0, 0), 1, 0.31, 2.3)
    badge(w, -0.049, 1.492, 0.004, 0.034)
    for (let j = 0; j < 6; j++)
      rod(w, j % 2 ? brass : hide, 0.012, 1.327 + j * 0.012, 0, 0.044 - j * 0.002, 0.012)
    for (let j = 0; j < 17; j++) rod(w, j % 7 ? hide : brass, 0.003, -0.154 + j * 0.019, 0, 0.038, 0.017)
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
      .forEach((v, i) => finish(line(w, 0xffdfba, nodes[i], v, 0.031, 0.033 + i * 0.003), 1, 0.193, 2.12))
    for (let i = 0; i < 15; i++) {
      const a = i * 2.4
      line(
        w,
        i % 3 ? hide : brass,
        [0.034 * Math.sin(a), 0.76 + i * 0.011, 0.034 * Math.cos(a)],
        [0.034 * Math.sin(a + 0.3), 0.765 + i * 0.011, 0.034 * Math.cos(a + 0.3)],
        0.003,
      )
    }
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
    // Hollow-ground blade. Separate facets keep bright edges visible
    // against the fuller at glancing angles.
    const profile = [
      [-1, 0],
      [-0.79, 0.56],
      [-0.26, 1],
      [-0.18, 0.53],
      [0.18, 0.53],
      [0.26, 1],
      [0.79, 0.56],
      [1, 0],
    ]
    const widths = [
      [0.19, 0.062],
      [0.297, 0.062],
      [0.346, 0.052],
      [1.07, 0.036],
      [1.32, 0.0001],
    ]
    for (const sign of sides) {
      for (let j = 0; j < 7; j++) {
        const verts = [],
          indices = []
        for (let i = 0; i < widths.length; i++) {
          const [y, wid] = widths[i]
          for (const k of [j, j + 1])
            verts.push(profile[k][0] * wid, y, sign * 0.018 * profile[k][1] * Math.min(1, wid * 26))
          if (i > 0) {
            const n = i * 2
            indices.push(n - 2, n - 1, n, n, n - 1, n + 1)
          }
        }
        const geo = new T.BufferGeometry()
        geo.setAttribute('position', new T.Float32BufferAttribute(verts, 3))
        geo.setIndex(sign > 0 ? indices : indices.reverse())
        geo.computeVertexNormals()
        mesh(w, geo, [0xf6faff, 0xb6d1e1, 0x6b8095, 0x394758, 0x70859a, 0xcfe1ec, 0xffffff][j], 0, 0, 0)
      }
      for (let i = 0; i < 6; i++)
        mesh(w, 'gem', brass, 0, 0.326 + i * 0.076, 0.012 * sign, 0.005, 0.016, 0.002)
      for (const j of sides) {
        mesh(w, 'ring', brass, 0.21 * j, 0.132, 0.004 * sign, 0.032)
        line(w, brass, [0, 0.242, 0], [j * 0.128, 0.126, 0.008 * sign], 0.012, 0.004)
      }
    }
    badge(w, 0, 0.154, 0.028, 0.065)
  } else {
    w.rotation.x = -0.47
    for (const side of sides) {
      for (const t of sides) {
        const a = group(w, side * 0.132, t * 0.172, 0.065)
        box(a, brass, 0, 0, 0, 0.052, 0.051, 0.007)
        ball(a, iron, 0, 0, 0.006, 0.011)
      }
      for (let i = 0; i < 5; i++) box(w, brass, side * 0.15, 0.13 - i * 0.065, 0.014, 0.026, 0.019, 0.105)
      mesh(w, 'ring', brass, 0, side * 0.006, 0.069, 0.095, 0.133, 0.011)
    }
    box(w, 0xb3251c, 0.048, -0.219, -0.05, 0.034, 0.11, 0.009)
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
  if (id === 0 && kit?.staff) {
    for (const y of [1.16, 0.74, 0.44, -0.39]) {
      rod(w, iron, 0, y, 0, 0.049, 0.135)
      for (const d of [-1, 1]) rod(w, brass, 0, y + d * 0.062, 0, 0.052, 0.014)
    }
    if (kit.socket === 1)
      for (const z of [-1, 1]) {
        ball(w, brass, 0.002, 1.16, 0.044 * z, 0.048, 0.07, 0.012)
        mesh(w, 'gem', 0x18f8f0, 0.002, 1.16, 0.053 * z, 0.041, 0.06, 0.032)
      }
  }
  const metal = bake(w, id === 1 ? 0.5 : 0.16)
  if (id === 1) temper(metal.material)
  const scale = [
    [0.84, 0.82, 0.84],
    [0.57, 0.69, 0.72],
    [0.69, 0.69, 0.69],
  ][id]
  w.scale.set(...scale)
  return w
}
export function shield(p) {
  const h = group(p)
  for (const [c, r, z] of [
    [brass, 0.39, 0],
    [iron, 0.36, 0.02],
    [0x275066, 0.305, 0.034],
  ])
    mesh(h, new T.CylinderGeometry(r, r, 0.047, 48), c, 0, 0, z).rotation.x = Math.PI / 2
  for (let i = 0; i < 18; i++)
    ball(h, brass, Math.cos(i * 0.349) * 0.337, Math.sin(i * 0.349) * 0.337, 0.054, 0.014)
  box(h, brass, 0, 0, 0.062, 0.042, 0.56, 0.023)
  box(h, brass, 0, 0.072, 0.063, 0.39, 0.045, 0.024)
  badge(h, 0, 0.06, 0.075, 0.06)
  for (let j = 0; j < 32; j++) {
    const a = (j * Math.PI) / 16
    const r = j % 2 ? 0.234 : 0.213
    mesh(
      h,
      'gem',
      j % 2 ? 0xbe8537 : 0xe2ba6f,
      Math.cos(a) * r,
      Math.sin(a) * r,
      0.065,
      0.009,
      0.292 - r,
      0.007,
    ).rotation.z = a - Math.PI / 2
    if (j % 2 === 0) ball(h, brass, 0.329 * Math.cos(a), 0.329 * Math.sin(a), -0.032, 0.012)
  }
  for (const r of [0.29, 0.3, 0.143, 0.132]) mesh(h, 'ring', brass, 0, 0, 0.065, r, r, 0.089)
  for (let i = -4; i <= 4; i++) {
    const y = i * 0.077
    finish(box(h, 0xb5855b, 0, y, -0.029, 2 * Math.sqrt(0.35 ** 2 - y * y), 0.073, 0.017), 1, 0.44, 1.46)
  }
  for (const x of [-0.145, 0.145]) {
    line(h, hide, [x, -0.17, -0.05], [x, 0.17, -0.05], 0.029)
    for (const y of [-0.16, 0.16]) ball(h, brass, x, y, -0.077, 0.018)
  }
  bake(h, 0.38)
  h.scale.setScalar(0.84)
  return h
}
export function gauntlet(parent, armored = false, kit) {
  const palm = group(parent)
  finish(ball(palm, 0xf3dbcb, 0.048, -0.097, 0.032, 0.066, 0.095, 0.068), 8, 0.16, 1.7)
  for (let i = 0; i < 4; i++) {
    const y = -0.043 - i * 0.032
    for (const [x, z, dx, dz] of [
      [0.056, 0.079, 0.003, 0.092],
      [0.003, 0.092, -0.034, 0.067],
      [-0.034, 0.067, -0.032, 0.036],
    ]) {
      finish(line(palm, 0xf7d8be, [x, y, z], [dx, y - 0.007, dz], 0.021, 0.018), 8, 0.139, 1.77)
      finish(ball(palm, 0xf7d8be, x, y, z, 0.021), 8, 0.139, 1.77)
    }
    line(palm, 0x8f6646, [0.056, y + 0.012, 0.096], [0.011, y + 0.006, 0.108], 0.0017)
  }
  finish(line(palm, 0xffe5bb, [0.064, -0.078, 0.021], [-0.024, 0.004, 0.036], 0.032, 0.017), 8, 0.143)
  finish(line(palm, 0xfadcb8, [0.061, -0.14, 0.025], [0.224, -0.419, 0.222], 0.058, 0.096), 8, 0.234)
  for (let i = 0; i < 3; i++) {
    const n = i * 0.013
    line(
      palm,
      i === 1 ? hide : brass,
      [0.084 + n, -0.184 - n * 1.4, 0.057 + n],
      [0.09 + n, -0.193 - n * 1.4, 0.062 + n],
      0.073,
    )
  }
  if (armored) {
    for (let i = 0; i < 4; i++) {
      const y = -0.043 - i * 0.032
      ball(palm, iron, 0.031, y, 0.098, 0.038, 0.016, 0.013)
      ball(palm, brass, 0.048, y, 0.109, 0.005)
      ball(palm, silver, 0.0, y - 0.004, 0.104, 0.013, 0.014, 0.005)
    }
    for (let i = 0; i < 5; i++) {
      const center = new T.Vector3(0.12, -0.228, 0.089)
      const delta = new T.Vector3(0.43, -0.75, 0.53)
      center.addScaledVector(delta, i * 0.043)
      const radius = 0.08 + i * 0.004
      line(
        palm,
        iron,
        center.toArray(),
        center.clone().addScaledVector(delta, 0.048).toArray(),
        radius,
        radius + 0.004,
        22,
      )
      line(
        palm,
        brass,
        center.toArray(),
        center.clone().addScaledVector(delta, 0.005).toArray(),
        radius + 0.002,
        radius + 0.002,
        22,
      )
    }
  }
  if (kit?.socket === 2) mesh(palm, 'gem', 0x21e1cc, 0.136, -0.206, 0.175, 0.03, 0.041, 0.022)
  const glove = bake(palm, armored ? 0.35 : 0.063)
  if (armored) temper(glove.material, true)
}
function wing(parent, i) {
  const a = group(parent, i * 0.15, 1.39, -0.11)
  for (let j = 0; j < 32; j++) {
    const v = j / 32
    const q = mesh(
      a,
      new T.SphereGeometry(1, 12, 9),
      j % 2 ? 0xffedc2 : 0xf1d796,
      0.29 + 0.237 * v,
      0.54 - 1.03 * v,
      -0.12 - 0.07 * v,
      0.062,
      0.765 - v * 0.32,
      0.034,
    )
    q.rotation.z = -0.457 - 0.758 * v
  }
  bake(a)
  a.scale.x = i
  return a
}
function specter(kind) {
  const root = group(),
    body = group(root),
    robe = group(body),
    head = group(body, 0, 1.64, 0.023)
  const shade = kind === 'shade' ? 0x213542 : 0x372749
  finish(
    cloth(
      robe,
      shade,
      [
        [0.072, 0.106],
        [0.45, 0.28],
        [0.81, 0.255],
        [1.05, 0.221],
        [1.366, 0.421],
        [1.48, 0.209],
        [1.569, 0.121],
      ],
      0.124,
      43,
    ),
    6,
    0.527,
    1.6,
  )
  for (let i = 0; i < 7; i++) {
    const y = 1.06 + i * 0.053
    for (const sign of sides)
      line(robe, iron, [0, y, 0.199], [sign * (0.231 + 0.024 * i), y + 0.186, 0], 0.028, 0.012)
  }
  ball(head, 0x0e0b16, 0, 0, 0, 0.182, 0.221, 0.196)
  cloth(
    head,
    shade,
    [
      [-0.247, 0.275, 0.81, -0.08],
      [0.109, 0.224, 0.94, -0.03],
      [0.19, 0.167, 1, 0.011],
      [0.29, 0.024, 1, 0.038],
    ],
    0.073,
  )
  for (const i of sides) {
    line(head, iron, [0, 0.113, 0.199], [0.171 * i, 0.174, 0.103], 0.022, 0.053)
    for (let j = 0; j < 4; j++)
      line(
        head,
        iron,
        [i * 0.148, 0.088, -0.051 + j * 0.021],
        [i * (0.18 + j * 0.048), 0.348 - j * 0.067, -0.048],
        0.056,
        0.001,
      )
  }
  bake(robe, 0.27)
  bake(head)
  const arms = sides.map((sign) => {
    const a = group(body, sign * 0.344, 1.382, 0)
    line(a, shade, [0, 0, 0], [0.119 * sign, -0.43, 0.068], 0.144, 0.082)
    line(a, shade, [0.119 * sign, -0.43, 0.068], [0.187 * sign, -0.696, 0.339], 0.086, 0.17)
    for (let j = -2; j <= 2; j++) {
      line(a, iron, [0.18 * sign, -0.63, 0.289], [0.18 * sign + j * 0.049, -0.743, 0.436], 0.034, 0.021)
      line(
        a,
        silver,
        [0.18 * sign + j * 0.049, -0.743, 0.436],
        [0.18 * sign + j * 0.064, -0.89, 0.514],
        0.02,
        0.003,
      )
    }
    bake(a)
    return a
  })
  root.scale.setScalar(kind === 'wraith' ? 1.47 : 1.25)
  root.userData.pose = (t, walk, attack = 0, guard, hurt = 0, talk, { intent, buildup = 0, web } = {}) => {
    const gathering = kind === 'wraith' && intent === 2 ? buildup : 0
    const snare = web ? buildup : 0
    const whisper = !web && kind === 'shade' ? buildup : 0
    body.rotation.y = snare * 0.42 * Math.sin(t * 6) - whisper * 0.41
    head.rotation.z = whisper * 0.39

    body.position.y = 0.17 + 0.121 * Math.sin(t * 3.18) + gathering * 0.37
    body.rotation.x = 0.097 + attack * 0.33 - hurt * 0.32
    head.rotation.y = 0.106 * Math.sin(t)
    arms.forEach((a, i) => {
      a.rotation.x = -0.43 - attack * 2.1 + 0.224 * Math.cos(t * 3 + i)
      a.rotation.x -= gathering * 1.47 + snare * (i ? 0.86 : 1.14) + (i ? whisper * 1.44 : 0)
      a.rotation.z = (i ? 1 : -1) * (0.49 + gathering * 0.98 + snare * 0.61 * Math.sin(t * 6 + i))
    })
  }
  return root
}
export function actor(role, armor = false, burden = false, weapon = 0, state) {
  if (role === 'fiend') return apollyon()
  if (role === 'wraith' || role === 'shade') return specter(role)
  return pilgrim(role, armor, burden, weapon, { equip, shield, wing }, state)
}
