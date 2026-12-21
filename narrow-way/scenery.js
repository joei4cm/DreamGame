// Small, batched tableaux. Leave lanes open so the city square is explorable on foot.
import { mesh, group, box, ball, rod, line, bake } from './forms.js'
import { finish } from './materials.js'
import { vistas } from './survey.js'
import { cottage } from './borough.js'
const wood = 0x966748,
  iron = 0x453b3a,
  rock = 0xe0c9aa
function beam(p, ...a) {
  return finish(box(p, wood, ...a), 1, 1.3)
}
function stone(p, ...a) {
  return finish(box(p, rock, ...a), 10, 1.8)
}
function canopy(p, stall) {
  for (const i of [-1, 1])
    for (const j of [-1, 1]) {
      beam(p, i * 1.82, 1.19, j * 1.13, 0.115, 3.19, 0.115)
      beam(p, i * 1.82, 2.69, 0, 0.13, 0.12, 2.86)
      beam(p, 0, 2.56, j * 1.13, 4.39, 0.17, 0.17)
    }
  for (let i = 0; i < 16; i++) {
    const x = (i - 7.5) * 0.275
    if (stall) {
      const col = i % 4 < 2 ? 0x20706d : 0xffd596
      finish(box(p, col, x, 2.68, 0, 0.276, 0.06, 3.2), 9, 1.1).rotation.x = 0.14
      finish(box(p, col, x, 2.32, 1.56, 0.275, 0.35, 0.06), 9)
      const cloth = [0x722631, 0x425d89, 0xc88736, 0x326758][i % 4]
      const y = 1.02 + 0.064 * Math.cos(i * 3)
      const roll = group(p, x, y, 0.45)
      roll.rotation.x = Math.PI / 2
      finish(rod(roll, cloth, 0, 0, 0, 0.13, 1.6), 9, 0.46)
      rod(roll, wood, 0, 0, 0, 0.028, 1.65)
      for (let j = 1; j <= 4; j++)
        mesh(roll, 'ring', j === 4 ? 0xe9c797 : cloth, 0, 0.804, 0, j * 0.031).rotation.x = Math.PI / 2
      for (const z of [-0.51, 0.33, 0.59, 0.65])
        rod(roll, i % 3 ? 0xd4ab69 : 0xdcd0a4, 0, z, 0, 0.133, z === 0.59 ? 0.061 : 0.017)
      if (i % 2 === 1) {
        const z = -1.17
        const length = 1.42 + 0.23 * Math.sin(i)
        for (let k = 0; k < 9; k++) {
          const a = x - 0.22 + 0.055 * k,
            b = z + 0.067 * Math.sin(k * 1.9)
          finish(box(p, cloth, a, 2.64 - length / 2, b, 0.061, length, 0.058), 9, 0.41)
          for (let j = 0; j < 2; j++)
            box(p, 0xe0bd78, a, 2.7 - length + j * 0.08, b + 0.035, 0.061, 0.019, 0.008)
        }
      }
    } else {
      beam(p, x, 2.77, 0, 0.12, 0.08, 2.82)
      for (let j = 0; j < 4; j++)
        mesh(
          p,
          'rock',
          j % 2 ? 0x506227 : 0x61752d,
          x,
          2.96 + 0.15 * Math.sin(i * 3 + j),
          j * 0.84 - 1.25,
          0.41,
          0.31,
          0.52,
        )
      if (i % 2)
        for (let j = 0; j < 9; j++)
          ball(
            p,
            0x462a51,
            x + 0.09 * Math.cos(j * 2),
            2.66 - j * 0.048,
            Math.sin(i) * 1.1 + 0.08 * Math.sin(j * 2),
            0.074,
          )
    }
  }
  if (stall) beam(p, 0, 0.64, 0.47, 4, 0.79, 1.37)
}
function well(p) {
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 14; i++) {
      const a = ((i + j * 0.5) * Math.PI) / 7
      stone(p, Math.sin(a) * 1.1, 0.15 + j * 0.29, Math.cos(a) * 1.1, 0.5, 0.284, 0.28).rotation.y = a
    }
  rod(p, 0x195459, 0, 0.69, 0, 1, 0.04)
  for (const side of [-1, 1]) {
    beam(p, side * 1.26, 1.3, 0, 0.16, 3.36, 0.18)
    finish(box(p, 0x813c34, 0, 2.93, side * 0.67, 3.61, 0.18, 1.7), 2, 1.5).rotation.x = side * 0.53
  }
  finish(rod(p, wood, 0, 1.98, 0, 0.138, 3.23), 1, 0.8).rotation.z = Math.PI / 2
  for (let i = 0; i < 11; i++)
    mesh(p, 'ring', 0xdbc28a, (i - 5) * 0.045, 1.98, 0, 0.17).rotation.y = Math.PI / 2
  rod(p, wood, 0.18, 1.58, 0.15, 0.022, 0.88)
  finish(rod(p, wood, 0.18, 1.02, 0.15, 0.21, 0.35), 1, 0.43)
  rod(p, 0x302119, 0.18, 1.201, 0.15, 0.182, 0.014)
  mesh(p, 'ring', iron, 0.18, 1.18, 0.15, 0.214)
  for (let j = 0; j < 9; j++)
    mesh(p, 'ring', 0x326667, 0.14, 0.714, 0.12, 0.11 + j * 0.076, 0.11 + j * 0.076, 0.045).rotation.x =
      Math.PI / 2
  for (const h of [0.9, 1.15]) mesh(p, 'ring', iron, 0.18, h, 0.15, 0.215).rotation.x = Math.PI / 2
}
function landmark(p, kind) {
  if (kind === 'water') return well(p)
  if (['cloth', 'vines'].includes(kind)) return canopy(p, kind === 'cloth')
  if (kind === 'flock') {
    for (let i = 0; i < 6; i++) {
      const sheep = group(p, Math.cos(i * 2.4) * 1.55, 0.67, Math.sin(i * 2.4) * 1.43)
      sheep.rotation.y = i * 1.71
      for (const x of [-0.16, 0.16])
        for (const z of [-0.33, 0.33]) rod(sheep, iron, x, -0.38, z, 0.043, 0.64)
      ball(sheep, 0xe8ded1, 0, 0, 0, 0.38, 0.35, 0.62)
      ball(sheep, iron, 0, 0.09, 0.56, 0.19, 0.21, 0.23)
      for (const j of [-1, 1]) ball(sheep, iron, j * 0.21, 0.17, 0.52, 0.11, 0.051, 0.04)
    }
    for (let i = -2; i <= 2; i++) beam(p, i, 0.48, -2.3, 0.1, 1.37, 0.1)
    for (const h of [0.45, 0.91]) beam(p, 0, h, -2.3, 4.36, 0.09, 0.08)
  } else if (kind === 'sheaves') {
    for (let j = 0; j < 5; j++) {
      const sheaf = group(p, Math.sin(j * 5) * 1.7, 0, Math.cos(j * 5))
      for (let i = 0; i < 15; i++) {
        const a = i * 2.4
        line(
          sheaf,
          0xd9a44a,
          [0.45 * Math.sin(a), 0, 0.45 * Math.cos(a)],
          [0, 1.76 + 0.15 * Math.sin(i), 0],
          0.106,
          0.055,
        )
      }
      mesh(sheaf, 'ring', wood, 0, 0.76, 0, 0.33).rotation.x = Math.PI / 2
    }
  } else if (kind === 'cairn') {
    for (let i = 0; i < 8; i++)
      finish(
        mesh(p, 'rock', rock, 0, 0.17 + i * 0.32, 0, 1.18 - i * 0.117, 0.24, 1 - i * 0.09),
        7,
      ).rotation.y = i
  } else {
    const h = kind === 'tower' ? 9 : 4
    for (const j of [-1, 1]) {
      const y = j === 1 && h === 4 ? 1.97 : h
      stone(p, j * 1.5, y / 2, 0, 0.94, y + 0.42, 1.82)
      stone(p, j * 1.5, y, 0, 1.17, 0.48, 2.05)
    }
    if (h === 9) {
      stone(p, 0, 8, 0, 5, 2.5, 3)
      for (let i = -2; i <= 2; i++) stone(p, i, 9.67, 1, 0.64, 0.93, 0.73)
      for (let i = -1; i <= 1; i++) box(p, iron, i, 8.2, 1.51, 0.24, 0.87, 0.08)
    } else
      for (let j = 0; j < 9; j++)
        stone(p, Math.sin(j * 7) * 2, 0.23, Math.cos(j * 7) * 1.5, 0.79, 0.56, 0.59).rotation.y = j
  }
}
export function places(root, c, ground, seed) {
  const pieces = vistas
    .filter((v) => v.c === c)
    .map((v) => {
      const o = group(root, v.x, ground(c, v.x, v.d), -v.d)
      if (v.kind === 'cloth' && c === 0) o.rotation.y = -Math.PI / 2
      landmark(o, v.kind)
      bake(o)
      return { o, v }
    })
  if (c === 0) {
    const ward = group(root)
    for (let i = -2; i <= 2; i++) {
      const house = group(ward, i * 7, -0.1, 19)
      house.rotation.y = Math.PI
      cottage(house, seed)
    }
    for (const i of [-1, 1]) {
      const house = group(ward, 17 * i, 0, 10)
      house.rotation.y = (-i * Math.PI) / 2
      cottage(house, seed)
      for (let j = 0; j < 5; j++) {
        const barrel = group(ward, i * (12.7 - (j % 2) * 0.8), 0.57, 8.2 + j * 1.16)
        finish(rod(barrel, wood, 0, 0, 0, 0.44, 1.13), 1, 0.86)
        for (const h of [-0.4, 0, 0.4]) mesh(barrel, 'ring', iron, 0, h, 0, 0.446).rotation.x = Math.PI / 2
      }
    }
    for (const d of [-3, 6, 12]) {
      for (let j = -7; j < 7; j++) {
        const y = 5.37 + j * j * 0.015,
          x = j * 0.73
        line(ward, iron, [x, y, -d], [x + 0.73, 5.37 + (j + 1) ** 2 * 0.015, -d], 0.017)
        if (j % 2 === 0) continue
        mesh(
          ward,
          'cone',
          [0xb87b32, 0x883642, 0x215653][(j + 7) % 3],
          x,
          y - 0.26,
          -d,
          0.187,
          0.57,
        ).rotation.z = Math.PI
      }
    }
    bake(ward)
  }
  return (d) => {
    for (const { o, v } of pieces) o.visible = Math.abs(v.d - d) < 108
  }
}
