import { balcony, telhado, tile } from './lisboa.js'
import { tempo } from './audio.js'
import * as T from 'three'
import { group, box, bar, oval, brass, wood, ivory, black, pi, batch } from './models.js'
export const nights = [
  {
    name: '圣安东尼节',
    song: '阿尔法玛的游行',
    desc: '六月的老街挂起彩旗，铜铃伴着吉他，邻居们走上街头。',
    color: 0xff8836,
  },
  {
    name: '法朵之夜',
    song: '河岸的回声',
    desc: '蓝灯点亮老剧院。轻声的三重奏，献给从特茹河出发的人。',
    color: 0x59cfff,
  },
  {
    name: '跨年夜',
    song: '午夜十二响',
    desc: '金色礼花越过屋顶，乐队用升调和鸣迎接新年。',
    color: 0xffde79,
  },
]
export const festivalFor = (round) => Math.floor((round - 1) / 3) % nights.length

// The upper terrace is a destination for the performance, outside worker placement.
export function terrace(world, land, plaque, figure, targets) {
  const p = group(land, 0, 2.1, -5.12)
  box(p, 0x723c39, 0, -1.3, 0, 11.5, 2.6, 3)
  const lamp = new T.MeshBasicMaterial({ color: 0xffdb85 })
  const tiles = tile(7, 15)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 2; i++) {
      const x = s * (3.2 + i * 1.57),
        h = 2.3 + i * 0.64
      box(p, i ? tiles : s === 1 ? 0xdda552 : 0xd78a76, x, h / 2, 0, 1.52, h, 2.25)
      telhado(group(p, x, 0, 0), 1.59, h, 1.17, i + 1)
      balcony(p, x, 1.49, 1.35, 1.33, true)
      for (let row = 0; row < 3; row++)
        for (const d of [-1, 1]) {
          box(p, wood, x + d * 0.34, 0.42 + row * 0.706, 1.16, 0.46, 0.6, 0.08)
          box(p, lamp, x + d * 0.34, 0.42 + row * 0.706, 1.23, 0.36, 0.51, 0.08)
          box(p, wood, x + d * 0.34, 0.42 + row * 0.706, 1.29, 0.043, 0.51, 0.05)
        }
    }
    for (let i = 0; i < 5; i++)
      box(p, ivory, s * (2.1 + i * 0.036), 0.09 + i * 0.075, 1.2 - i * 0.14, 0.4, 0.15, 0.3)
  }
  box(p, 0xd3b696, 0, 1.54, 0, 4.59, 3.1, 2.39)
  for (const x of [-2, -1.45, 1.45, 2]) {
    bar(p, ivory, x, 1.29, 1.19, 0.141, 2.55)
    for (const y of [0.19, 2.49]) bar(p, brass, x, y, 1.19, 0.21, 0.19)
  }
  box(p, ivory, 0, 2.64, 0, 4.82, 0.21, 2.82)
  for (let j = -1; j <= 1; j++) box(p, 0x701a32, j * 0.785, 0.876, 1.203, 0.657, 1.746, 0.077)
  balcony(p, 0, 1.42, 1.34, 2.59)
  for (const s of [-1, 1]) box(p, ivory, s * 1.13, 3.283, 1.32, 2.58, 0.207, 0.196, -0.437 * s)
  for (let i = 0; i < 8; i++)
    box(p, i % 2 ? 0xc66a3f : 0xca7542, 0, 2.87 + i * 0.12, 0, 4.82 - i * 0.55, 0.14, 2.62)
  for (let i = -7; i <= 7; i++) oval(p, lamp, i * 0.278, 2.65, 1.43, 0.067, 0.066, 0.07)
  const marquee = plaque(world, 0, 4.12, -3.69, 2.56, 0.83)
  const target = new T.Mesh(new T.BoxGeometry(4.63, 2.92, 2.26))
  target.position.set(0, 4.2, -5.14)
  target.updateMatrixWorld()
  target.userData.id = 'theatre'
  targets.push(target)
  const festival = group(world)
  const garlands = nights.map((night, k) => {
    const row = group(festival)
    for (const side of [-1, 1])
      for (let i = 0; i < 12; i++) {
        const x = (i * 0.443 + 0.13) * side,
          y = 4.54 + 0.27 * ((i - 5) / 6) ** 2
        const color = [night.color, 0xffb210, k === 1 ? 0x288cdc : 0xd32742, 0x299687][i % 4]
        box(row, brass, x, y + 0.22, 0.12, 0.451, 0.022, 0.028)
        if (k === 0) {
          const mesh = new T.Mesh(
            new T.ConeGeometry(0.202, 0.41, 4),
            new T.MeshStandardMaterial({ color }),
          )
          mesh.position.set(x, y, 0.12)
          mesh.rotation.x = pi
          row.add(mesh)
        } else if (k === 1) {
          oval(
            row,
            new T.MeshBasicMaterial({ color: i % 2 ? 0xffd89c : night.color }),
            x,
            y,
            0.12,
            0.127,
            0.19,
            0.127,
          )
        } else {
          box(row, brass, x, y, 0.12, 0.19, 0.19, 0.19, 0.79)
        }
      }
    batch(row)
    return row
  })
  const parade = Array.from(
    { length: 9 },
    (_, i) => figure(world, 0, 3.57, [0x257989, 0x923449, ivory, 0xb88a23][i % 4]).f,
  )
  const bursts = []
  for (let side of [-1, 1]) {
    const coords = new Float32Array(3 * 70)
    const geom = new T.BufferGeometry()
    geom.setAttribute('position', new T.BufferAttribute(coords, 3))
    const dots = new T.Points(
      geom,
      new T.PointsMaterial({ size: 0.091, color: side === 1 ? 0xffda75 : 0xff91aa }),
    )
    dots.frustumCulled = false
    dots.position.set(3.96 * side, 5.93, -5.32)
    world.add(dots)
    bursts.push(dots)
  }
  let night = 0
  return {
    set(i) {
      night = i
      marquee('大剧院', true)
      garlands.forEach((row, j) => (row.visible = i === j))
      parade.forEach((p) => (p.visible = i === 0))
      bursts.forEach((b) => (b.visible = i === 2))
    },
    animate(t) {
      festival.rotation.z = 0.015 * Math.sin(t * 1.6)
      if (night === 0)
        parade.forEach((p, i) => {
          p.position.x = ((t * 0.85 + i * 1.17) % 10.6) - 5.25
          p.rotation.z = 0.14 * Math.sin(t * 8 + i)
          p.position.y = 0.1 * Math.abs(Math.sin(t * 5 + i))
        })
      if (night === 2)
        bursts.forEach((b, i) => {
          const a = b.geometry.attributes.position,
            u = (t * 0.52 + 0.39 + i * 0.25) % 1
          for (let j = 0; j < a.count; j++) {
            const r = u * 2.32 * (0.55 + (j % 4) * 0.15),
              theta = pi * j * 0.5729
            a.setXYZ(j, Math.cos(theta) * r, Math.sin(theta) * r - u * u * 0.84, (j % 5) * 0.05)
          }
          a.needsUpdate = true
          b.material.size = 0.145 * (1 - u)
        })
    },
  }
}
export function auditorium(scene, portrait, figure) {
  const world = group(scene),
    land = group(world)
  box(land, 0x3d1021, 0, 2, -2, 11.6, 6, 0.39)
  box(land, wood, 0, 0.1, -0.13, 11.65, 0.4, 4)
  const lamp = new T.MeshBasicMaterial({ color: 0xffedb2 })
  for (let i = 0; i < 4; i++)
    bar(land, i % 2 ? brass : 0x7b1536, 0, 0.3 + i * 0.066, -0.27, 4.02 - i * 0.26, 0.086)
  for (let i = -11; i <= 11; i++) {
    const x = i * 0.43
    bar(land, i % 2 ? 0x641235 : 0x901434, x, 2.2, -1.56, 0.312, 4.56)
    oval(land, lamp, x, 4.38 - 0.66 * Math.cos(x * 0.84), -1.17, 0.082, 0.082, 0.082)
  }
  for (let s of [-1, 1]) {
    for (const j of [0, 1, 2]) {
      const x = (4.61 + 0.34 * j) * s
      bar(land, j === 1 ? ivory : brass, x, 2.57, 0.51, 0.166, 5.31)
      for (const y of [0.58, 4.55]) bar(land, brass, x, y, 0.51, 0.228, 0.19)
    }
    for (let i = 0; i < 7; i++)
      oval(land, 0xa41b36, s * (i * 0.67 + 0.39), 4.75 + 0.34 * Math.cos(i), 0.07, 0.85, 0.53, 0.5)
  }
  const seats = []
  for (let r = 0; r < 2; r++)
    for (let i = 0; i < 12 - r; i++) {
      const x = (i - 5.5 + r * 0.5) * 0.86,
        z = 2.36 + r * 0.92
      box(land, 0x69162b, x, 0.1, z, 0.77, 0.42, 0.62)
      const f = figure(world, x, z, [0x10415e, wood, black, 0x45665c][i % 4]).f
      f.rotation.y = pi
      f.position.y = 0.22
      f.scale.setScalar(1.23)
      seats.push(f)
    }
  batch(land)
  const trio = ['joao', 'vital', 'marina'].map((id, i) => {
    const m = portrait(world, id)
    m.root.position.set((i - 1) * 2.26, 0.54, i === 1 ? 0.3 : -0.32)
    m.root.scale.setScalar(1.16)
    return m
  })
  const beams = []
  for (const x of [-2.28, 0, 2.28]) {
    const cone = new T.Mesh(
      new T.ConeGeometry(1.34, 4.74, 26),
      new T.MeshBasicMaterial({
        transparent: true,
        opacity: 0.104,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
    )
    cone.position.set(x, 2.9, 0)
    world.add(cone)
    beams.push(cone)
  }
  const curtains = [-1, 1].map((s) => {
    const panel = group(world)
    for (let i = 0; i < 14; i++)
      bar(panel, i % 2 ? 0xae1e38 : 0x78122d, s * (i * 0.4 + 0.15), 2.67, 1.31, 0.29, 4.79)
    batch(panel)
    return panel
  })
  return {
    world,
    update(g, p, ready, night) {
      beams.forEach((b) => b.material.color.setHex(nights[night].color))
    },
    animate(t, elapsed) {
      const u = Math.min(1, elapsed * 1.15)
      curtains.forEach((p, i) => (p.position.x = (i ? 1 : -1) * 4.22 * (1 - (1 - u) ** 3)))
      seats.forEach((p, i) => (p.rotation.z = 0.084 * Math.sin(t * 2.5 + i)))
      trio.forEach((m, i) => {
        m.arm.rotation.z = Math.sin(tempo() * t) * (i === 1 ? 0.16 : 0.23)
        m.body.rotation.z = 0.049 * Math.sin(t * 2.5 + i)
        m.head.rotation.y = 0.14 * Math.sin(t * 1.5 + i)
        beams[i].rotation.z = 0.18 * Math.sin(t + i)
      })
    },
  }
}
