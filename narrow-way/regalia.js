import * as T from 'three'
import { box, ball, mesh, line, cloth, group, bake } from './forms.js'
import { finish } from './materials.js'
const gold = 0xe7b961,
  hide = 0x543322
// Raised embroidery follows the drape. The shoulder clasp, scabbard
// and travelling kit sit on the torso, independently of the mantle.
export function insignia(coat, role, armor, burden) {
  const hero = role === 'hero'
  const tint = role === 'hope' ? 0x38b9a2 : role === 'friend' ? 0x469bde : 0x962720
  if (hero || role === 'hope' || role === 'friend') {
    const bag = group(coat, 0.193, 0.89, -0.021)
    finish(box(bag, 0xc79971, 0, 0, 0, 0.127, 0.164, 0.186), 8, 0.19, 2.3)
    finish(box(bag, 0xc39259, 0.022, 0.039, 0, 0.128, 0.107, 0.192), 8, 0.18, 2.4)
    for (const z of [-0.049, 0.049]) {
      box(bag, hide, 0.086, -0.003, z, 0.012, 0.155, 0.026)
      ball(bag, gold, 0.096, 0.004, z, 0.008)
    }
    bag.rotation.z = 0.17
    if (armor) {
      const sheath = group(coat, 0.203, 0.957, -0.03)
      sheath.rotation.x = 0.76
      finish(box(sheath, 0x925432, 0, -0.5, 0, 0.078, 1.03, 0.105), 8, 0.31, 1.9)
      for (const y of [-0.039, -0.13, -0.966, -1.02]) box(sheath, gold, 0, y, 0, 0.084, 0.034, 0.114)
    }
  }
  if (role === 'sage' || role === 'friend') {
    const book = group(coat, 0.258, 0.92, 0.073)
    book.rotation.set(-0.22, 0.89, 0.14)
    box(book, 0xe8c790, 0, 0, 0, 0.148, 0.214, 0.041)
    for (const z of [-0.025, 0.025]) box(book, hide, 0, 0, z, 0.16, 0.224, 0.013)
    box(book, gold, 0, 0.016, 0.036, 0.082, 0.009, 0.007)
    box(book, gold, 0, 0, 0.036, 0.008, 0.13, 0.007)
  }
  if (role === 'hope') {
    const flask = group(coat, -0.208, 0.922, 0.024)
    ball(flask, 0x67988b, 0, 0, 0, 0.073, 0.105, 0.072)
    for (const h of [0.036, 0.086, 0.125])
      mesh(flask, 'pole', gold, 0, h, 0, h < 0.07 ? 0.075 : 0.039, 0.019)
  }
  if (role === 'rich') {
    for (let i = 0; i < 25; i++) {
      const x = i / 12 - 1
      ball(coat, gold, x * 0.147, 1.225 + 0.16 * x * x, 0.192 - 0.04 * x * x, 0.011)
    }
  }
  if (burden || role === 'giant') return
  const clasp = group(coat, 0, 1.313, armor ? 0.229 : 0.19)
  for (let i = 0; i < 8; i++) {
    const r = (i * Math.PI) / 4
    mesh(
      clasp,
      'gem',
      gold,
      0.036 * Math.sin(r),
      0.036 * Math.cos(r),
      0,
      0.009,
      i % 2 ? 0.02 : 0.035,
      0.008,
    ).rotation.z = -r
  }
  ball(clasp, gold, 0, 0, 0.009, 0.032, 0.032, 0.009)
  ball(clasp, tint, 0, 0, 0.017, 0.022, 0.022, 0.012)
}
// A split travelling cloak with a double selvedge and an embroidered sunburst.
export function mantle(cape, color, armor, burden) {
  const grid = new T.PlaneGeometry(1, 1, 36, 24)
  const at = (u, v) => {
    const hem = 0.95 + 0.081 * Math.cos(u * 3.1) - 0.055 * Math.exp(-u * u * 430)
    const drop = v * (burden ? 0.87 : hem)
    const fold = 0.036 * Math.cos(13 * u + 0.6 * v) + 0.012 * Math.sin(27 * u)
    return [
      u * (0.208 + 0.136 * v) + 0.018 * Math.sin(v * 3),
      0.019 - drop,
      -0.085 - 0.168 * v - 0.078 * Math.sin(v * 2.7) + fold * (0.38 + v) + 0.12 * u * u,
    ]
  }
  const pos = grid.attributes.position
  for (let i = 0; i < pos.count; i++) pos.setXYZ(i, ...at((i % 37) / 18 - 1, Math.floor(i / 37) / 24))
  grid.computeVertexNormals()
  finish(mesh(cape, grid, color, 0, 0, 0), 9, 0.81, 1.63)
  function stitch(u, v, x, y, r, c = gold) {
    const point = (a, b) => {
      const p = at(a, b)
      p[2] -= 0.009
      return p
    }
    line(cape, c, point(u, v), point(x, y), r)
  }
  for (const v of [0.908, 0.945]) {
    for (let j = 0; j < 36; j++) stitch(j / 18 - 1, v, (j + 1) / 18 - 1, v, 0.004, burden ? 0x986337 : gold)
    for (let j = 0; j < 19; j++)
      for (const sign of [-1, 1]) stitch(sign * v, j / 20, sign * v, (j + 1) / 20, 0.004)
  }
  if (armor) {
    for (let j = 0; j < 16; j++) {
      const r = (j * Math.PI) / 8,
        x = Math.sin(r),
        y = Math.cos(r),
        k = j % 2 ? 0.44 : 0.62
      for (let i = 0; i < 6; i++)
        stitch(
          x * (0.23 + ((k - 0.23) * i) / 6),
          0.39 + y * (0.23 + ((k - 0.23) * i) / 6) * 0.31,
          x * (0.23 + ((k - 0.23) * (i + 1)) / 6),
          0.39 + y * (0.23 + ((k - 0.23) * (i + 1)) / 6) * 0.31,
          0.0045,
        )
    }
    stitch(0, 0.295, 0, 0.609, 0.012, 0xffedbc)
    for (let j = -4; j < 4; j++) stitch(j * 0.07, 0.39, (j + 1) * 0.07, 0.39, 0.01, 0xffedbc)
  }
  bake(cape)
}
