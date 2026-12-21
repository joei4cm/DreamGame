// The inventory uses the same camera pipeline's WebGL context and actual equipped meshes.
import * as T from 'three'
import { actor, equip, shield } from './actors.js'
import { group, mesh, bake, clear, box, ball, rod, line, cloth } from './forms.js'
const brass = 0xe1a950,
  blue = 0x185567,
  paper = 0xffdda4,
  wax = 0x9f241b
function supply(p, leaf) {
  const o = group(p)
  if (leaf) {
    for (const side of [-1, 0, 1]) {
      const stem = group(o, 0, -0.36, 0)
      stem.rotation.z = side * 0.57
      stem.rotation.y = side * 0.45
      for (let i = 0; i < 6; i++) {
        const y = 0.12 + i * 0.09
        const z = Math.sin(i * 0.8) * 0.026
        const w = 0.145 * Math.sin((i + 1) * 0.436)
        const blade = ball(stem, i % 2 ? 0x4a9951 : 0x327246, side * 0.025, y + 0.061, z, w, 0.137, 0.019)
        blade.rotation.z = 0.19 * side
        for (const d of [-1, 1])
          line(stem, 0xa4c159, [0, y, z + 0.017], [d * w * 0.75, y + 0.087, z + 0.017], 0.003)
      }
      line(stem, 0xc0a054, [0, 0, 0.046], [0, 0.691, 0.046], 0.013, 0.003)
    }
  } else {
    ball(o, 0xaa5423, 0, 0, 0, 0.43, 0.245, 0.293)
    for (let j = -2; j <= 2; j++) {
      const h = Math.sqrt(1 - j * j * 0.114)
      const crust = ball(o, 0xe49545, j * 0.143, 0.041, 0.014, 0.124, 0.212 * h, 0.29 * h)
      crust.rotation.z = -0.24
    }
    for (let i = 0; i < 49; i++) {
      const a = i * 2.4,
        x = 0.057 * Math.sqrt(i) * Math.cos(a),
        z = 0.035 * Math.sqrt(i) * Math.sin(a)
      ball(
        o,
        0xffda93,
        x,
        0.048 + 0.211 * Math.sqrt(1 - (x / 0.43) ** 2 - (z / 0.29) ** 2),
        z,
        0.006,
        0.004,
        0.014,
      ).rotation.y = a
    }
    o.rotation.x = 0.7
  }
  bake(o)
  return o
}
function relic(p, id) {
  if (id === 4) return shield(p)
  const o = group(p)
  if (id === 1) {
    cloth(
      o,
      blue,
      [
        [-0.36, 0.14],
        [-0.31, 0.21],
        [-0.13, 0.27],
        [0.025, 0.253],
        [0.124, 0.17],
        [0.17, 0.085],
        [0.29, 0.085],
        [0.3, 0.107],
      ],
      0,
      48,
    )
    for (const [y, r] of [
      [-0.34, 0.18],
      [-0.21, 0.26],
      [-0.175, 0.267],
      [0.055, 0.237],
      [0.08, 0.216],
      [0.18, 0.096],
      [0.292, 0.111],
    ]) {
      mesh(o, new T.CylinderGeometry(r, r, 0.018, 48), brass, 0, y, 0, 1, 1, 0.8)
    }
    rod(o, 0x864929, 0, 0.35, 0, 0.075, 0.09)
    for (const side of [-1, 1]) mesh(o, 'ring', brass, side * 0.171, 0.076, 0, 0.11, 0.142, 0.4)
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6
      mesh(o, 'gem', brass, 0.267 * Math.sin(a), -0.055, 0.205 * Math.cos(a), 0.046, 0.083, 0.046)
    }
  } else if (id === 5) {
    for (const r of [0.125, 0.104]) mesh(o, 'ring', brass, 0, 0.26, 0, r, r, 0.26)
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2
      mesh(o, 'ring', brass, 0.048 * Math.cos(a), 0.26 + 0.048 * Math.sin(a), 0, 0.045, 0.045, 0.087)
    }
    mesh(o, 'gem', blue, 0, 0.26, 0, 0.037, 0.055, 0.027)
    rod(o, brass, 0, -0.12, 0, 0.026, 0.52)
    for (const y of [0.12, 0.09, -0.21, -0.36]) rod(o, brass, 0, y, 0, 0.042, 0.026)
    for (const [x, y, w, h] of [
      [0.06, -0.276, 0.109, 0.029],
      [0.1, -0.297, 0.03, 0.088],
      [0.057, -0.24, 0.03, 0.065],
      [0.06, -0.334, 0.109, 0.023],
    ])
      box(o, brass, x, y, 0, w, h, 0.039)
  } else {
    box(o, paper, 0, 0, 0, 0.46, 0.55, 0.015)
    for (const sign of [-1, 1]) {
      rod(o, 0x6c4128, 0, sign * 0.272, 0, 0.024, 0.57).rotation.z = Math.PI / 2
      rod(o, paper, 0, sign * 0.272, 0, 0.048, 0.48).rotation.z = Math.PI / 2
      for (const side of [-1, 1]) ball(o, brass, side * 0.28, sign * 0.272, 0, 0.029)
      box(o, 0xb08044, sign * 0.207, 0, 0.01, 0.004, 0.48, 0.005)
    }
    if (id === 6) {
      let last
      for (let i = 0; i < 30; i++) {
        const at = [0.102 * Math.sin(i * 0.39), -0.22 + i * 0.015, 0.012]
        if (last) line(o, blue, last, at, 0.004)
        if (i % 7 === 0) ball(o, wax, ...at, 0.015)
        last = at
      }
    } else {
      for (let i = 0; i < 14; i++)
        box(o, 0x945733, -0.006, 0.17 - i * 0.022, 0.01, 0.246 + 0.08 * Math.sin(i * 5), 0.007, 0.003)
      if (id === 3) {
        box(o, wax, 0, -0.147, 0.012, 0.058, 0.345, 0.008)
        for (const [r, c, z] of [
          [0.082, wax, 0.02],
          [0.063, brass, 0.035],
          [0.053, wax, 0.039],
        ])
          rod(o, c, 0, -0.098, z, r, 0.016).rotation.x = Math.PI / 2
        box(o, brass, 0, -0.098, 0.048, 0.009, 0.08, 0.005)
        box(o, brass, 0, -0.085, 0.048, 0.055, 0.009, 0.005)
      }
    }
  }
  bake(o, 0.34)
  return o
}
export function showcase(renderer) {
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(29, 1, 0.04, 20),
    pivot = group(scene)
  scene.add(new T.HemisphereLight(0xffefd8, 0x97abc7, 1.45))
  for (const [c, i, x, y, z] of [
    [0xffe4c2, 2.25, -3, 4, 3],
    [0xb8dbff, 1.6, 4, 2, 1],
    [0xffbb64, 4, 1, 3, -3],
  ]) {
    const light = new T.DirectionalLight(c, i)
    light.position.set(x, y, z)
    scene.add(light)
  }
  const disc = group(scene, 0, 0.04, -0.83)
  for (const r of [0.91, 0.936, 0.768]) mesh(disc, new T.TorusGeometry(r, 0.002, 5, 160), 0xa57a40, 0, 0, 0)
  for (let i = 0; i < 64; i++) {
    const a = (i * Math.PI) / 32
    box(
      disc,
      0xb2884b,
      0.844 * Math.sin(a),
      0.844 * Math.cos(a),
      0,
      0.004,
      i % 4 ? 0.035 : 0.123,
      0.002,
    ).rotation.z = -a
  }
  bake(disc)
  const dots = new T.BufferGeometry()
  dots.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      Array.from({ length: 300 }, () => Math.random() * 2.9 - 1.45),
      3,
    ),
  )
  const sparks = new T.Points(
    dots,
    new T.PointsMaterial({ color: 0xffcd7d, size: 0.009, opacity: 0.64, transparent: true }),
  )
  scene.add(sparks)
  let key = '',
    root,
    t = 0,
    age = 0,
    width = 1
  return (s, dt, id, angle, rect) => {
    const close = id === 'Face',
      k = [
        id,
        s.weapon,
        s.freed,
        s.bag.includes(4),
        s.look[0],
        s.pack.dye,
        s.kit.staff,
        s.kit.armor,
        s.kit.socket,
      ].join()
    const person = close || id === 'Dye' || id === 'Hero' || id === 'R2'
    if (key !== k) {
      key = k
      age = 0
      clear(pivot)
      const holder = group(pivot)
      if (person) {
        root =
          id !== 'R2'
            ? actor('hero', s.bag.includes(4), !s.freed, s.weapon, s)
            : actor('hero', false, false, 0, s)
        holder.add(root)
        root.userData.pose(t)
      } else {
        const n = Number(id[1])
        root =
          id[0] === 'W' ? equip(holder, n, s.kit) : id[0] === 'S' ? supply(holder, n) : relic(holder, n)
        root.rotation.set(id === 'S0' ? 0.7 : 0, 0, id === 'W1' || id === 'W0' ? -0.35 : -0.09)
      }
      const bounds = new T.Box3().setFromObject(holder),
        size = bounds.getSize(new T.Vector3())
      const scale = (person ? 1.94 : 1.63) / size.y
      width = Math.max(size.x, size.z) * scale
      holder.scale.setScalar(scale)
      holder.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-scale)
      if (id === 'Dye') {
        holder.scale.setScalar(1.58)
        holder.position.set(0, -1.14 * 1.58, 0)
        width = 1.36
        root.userData.weapon.visible = false
        if (root.userData.shield) root.userData.shield.visible = false
      }
      if (close) {
        holder.scale.setScalar(4.65)
        holder.position.set(0, -1.638 * 4.65, 0)
        width = 1.04
        root.userData.weapon.visible = false
        if (root.userData.shield) root.userData.shield.visible = false
      }
    }
    t += dt
    age += dt
    if (person) {
      root.userData.customize(s.look)
      root.userData.pose(t)
    }
    pivot.rotation.y = angle - 0.25 + 0.45 * Math.exp(-age * 9) + Math.sin(t * 0.58) * 0.14
    pivot.rotation.x = person ? 0 : 0.095 * Math.cos(t)
    pivot.position.y = person ? 0 : 0.033 * Math.sin(t * 1.5)
    sparks.rotation.z = t * 0.041
    cam.aspect = rect.width / rect.height
    cam.position.z = Math.max(4.78, (width * 2.34) / cam.aspect)
    cam.updateProjectionMatrix()
    const viewport = [rect.left, innerHeight - rect.bottom, rect.width, rect.height]
    renderer.setViewport(...viewport)
    renderer.setScissor(...viewport)
    renderer.setScissorTest(true)
    renderer.render(scene, cam)
    renderer.setScissorTest(false)
    renderer.setViewport(0, 0, innerWidth, innerHeight)
  }
}
