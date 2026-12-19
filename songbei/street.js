import * as T from 'three'
import { batch, randomSequence } from './geometry.js'
import { clamp, pins, target, dist } from './town.js'
export function street(canvas) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(48, 1, 0.1, 180)
  const r = new T.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true })
  const gl = r.getContext(),
    debug = gl.getExtension('WEBGL_debug_renderer_info'),
    software = debug && /swiftshader|llvmpipe/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))
  r.setPixelRatio(software ? 0.85 : Math.min(devicePixelRatio, 1.65))
  scene.background = new T.Color('#6f849e')
  scene.fog = new T.FogExp2('#6e779b', 0.019)
  const sun = new T.DirectionalLight('#f9cdac', 1.5)
  sun.position.set(-38, 53, 14)
  scene.add(sun, new T.HemisphereLight('#d1e2ff', '#897989', 1.55))
  const stat = batch(scene, 7300),
    moving = batch(scene, 1350),
    put = stat.put,
    rand = randomSequence(73)
  const snow = 0xd9e6f6,
    iron = 0x243145,
    brick = 0x9a5547,
    cream = 0xe8d4a4
  const box = (x, y, z, w, h, d, c, a = 0) => put('box', x, y, z, w, h, d, c, a)
  box(0, -0.26, 0, 202, 0.4, 202, snow)
  const lightTexture = document.createElement('canvas')
  lightTexture.width = lightTexture.height = 96
  const l = lightTexture.getContext('2d'),
    gr = l.createRadialGradient(48, 48, 0, 48, 48, 48)
  gr.addColorStop(0, '#fffcd7')
  gr.addColorStop(0.28, '#ffb12b77')
  gr.addColorStop(1, '#ff8e0000')
  l.fillStyle = gr
  l.fillRect(0, 0, 96, 96)
  const glow = new T.SpriteMaterial({
    map: new T.CanvasTexture(lightTexture),
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
  })
  const pool = new T.MeshBasicMaterial({
    map: glow.map,
    transparent: true,
    depthWrite: false,
    opacity: 0.5,
    blending: T.AdditiveBlending,
  })
  function halo(x, y, z, w, flat = false) {
    const m = flat ? new T.Mesh(new T.PlaneGeometry(1, 1), pool) : new T.Sprite(glow)
    if (flat) m.rotation.x = -Math.PI / 2
    m.position.set(x, y, z)
    m.scale.set(w, w, 1)
    scene.add(m)
  }
  function sign(text, x, y, z, yaw, c) {
    const board = document.createElement('canvas')
    board.width = 512
    board.height = 104
    const b = board.getContext('2d')
    b.fillStyle = c
    b.fillRect(0, 0, 512, 104)
    b.lineWidth = 4
    b.strokeStyle = '#f4cb7e'
    b.strokeRect(5, 5, 502, 94)
    b.fillStyle = '#fff2b9'
    b.font = 'bold 61px sans-serif'
    b.textAlign = 'center'
    b.fillText(text, 256, 74, 475)
    const tex = new T.CanvasTexture(board)
    tex.colorSpace = T.SRGBColorSpace
    const m = new T.Mesh(new T.PlaneGeometry(7.3, 1.51), new T.MeshBasicMaterial({ map: tex }))
    m.rotation.y = yaw
    m.position.set(x, y, z)
    scene.add(m)
  }
  for (let i = -2; i <= 2; i++) {
    const a = i * 40
    box(a, 0, 0, 15, 0.1, 192, 0x485261)
    box(0, 0, a, 192, 0.1, 15, 0x485261)
    for (let j = -20; j <= 20; j++) {
      box(a, 0.065, j * 4, 0.1, 0.03, 1.7, cream)
      box(j * 4, 0.065, a, 1.7, 0.03, 0.1, cream)
    }
    for (const k of [-1, 1]) {
      box(a + 3 * k, 0.06, 0, 0.39, 0.012, 185, 0x414c5a)
      box(0, 0.06, a + k * 3, 185, 0.012, 0.39, 0x414c5a)
      box(a + 6.9 * k, 0.06, 0, 0.37, 0.025, 185, 0x9dacc0)
      box(0, 0.06, a + 6.9 * k, 185, 0.025, 0.37, 0x9dacc0)
    }
  }
  const labels = [
    '工 友 饭 店',
    '百 货 商 店',
    '旱 冰 场',
    '北 方 书 店',
    '照 相 馆',
    '劳 保 用 品',
    '二 厂 招 待 所',
    '红 梅 发 廊',
    '冰 棍 批 发',
    '中 国 邮 政',
  ]
  for (const ax of [-60, -20, 20, 60])
    for (const az of [-60, -20, 20, 60]) {
      box(ax, 0.075, az, 25, 0.22, 25, snow)
      for (const i of [-1, 1])
        for (const k of [-1, 1]) {
          const x = ax + i * 4.35,
            z = az + k * 4.35,
            h = 5.3 + Math.floor(rand() * 3) * 2.73
          const near = pins.findIndex((p) => Math.abs(p.x - x) < 6.9 && Math.abs(p.z - z) < 6.9)
          const wall = [brick, 0x9c7166, 0xab8568, 0x887876][Math.floor(rand() * 4)]
          box(x, h / 2, z, 8.46, h, 8.46, wall)
          box(x, h + 0.03, z, 8.86, 0.42, 8.86, snow)
          box(x + 2, h + 0.8, z + 2, 1, 1.4, 1, brick)
          box(x + 2, h + 1.55, z + 2, 1.16, 0.16, 1.15, snow)
          for (const a of [k > 0 ? 0 : Math.PI, i > 0 ? Math.PI * 0.5 : -Math.PI * 0.5]) {
            const s = Math.sin(a),
              c = Math.cos(a)
            function panel(dx, y, d, w, l, b, color) {
              box(x + s * d + c * dx, y, z + c * d - s * dx, w, l, b, color, a)
            }
            const main =
              near >= 0 &&
              Math.abs(pins[near].x - x) * Math.abs(s) + Math.abs(pins[near].z - z) * Math.abs(c) > 5
            const label = main ? pins[near].sign : labels[Math.floor(rand() * labels.length)]
            if (Math.abs(x) < 47 && Math.abs(z) < 48)
              sign(
                label,
                x + 4.38 * s,
                3.26,
                z + 4.38 * c,
                a,
                ['#ac2821', '#134652', '#1d4276', '#832626'][Math.floor(rand() * 4)],
              )
            panel(0, 4.14, 4.48, 8.4, 0.15, 0.74, snow)
            panel(0, 1.25, 4.28, 1.27, 2.5, 0.2, iron)
            for (let j = -1; j <= 1; j++) {
              for (let y = 5.02; y < h - 0.32; y += 2.7) {
                panel(j * 2.65, y, 4.25, 1.63, 1.4, 0.1, iron)
                panel(j * 2.65, y, 4.32, 1.43, 1.18, 0.1, rand() > 0.52 ? 0xffc373 : 0x48536b)
                panel(j * 2.65, y, 4.38, 0.09, 1.25, 0.09, iron)
                panel(j * 2.65, y - 0.73, 4.41, 1.76, 0.1, 0.22, snow)
              }
              if (j) {
                panel(j * 2.34, 1.43, 4.26, 2.43, 1.58, 0.1, 0xffc26b)
                panel(j * 2.34, 1.43, 4.35, 0.12, 1.69, 0.14, iron)
                panel(j * 2.34, 1.99, 4.35, 2.46, 0.13, 0.14, iron)
              }
            }
          }
        }
      // Tram wires, red lanterns and paired lamp posts at the old factory crossing.
      for (const d of [-1, 1]) {
        box(ax + 11 * d, 6.23, az, 0.055, 0.055, 40, iron)
        const X = ax + 11 * d,
          Z = az + 8 * d
        put('pole', X, 4.95, Z, 0.045, 2.6, 0.045, iron)
        put('rock', X, 3.85, Z, 0.96, 1.17, 0.96, 0xd13316)
        put('pole', X, 3.18, Z, 0.15, 0.33, 0.15, 0xf6ab24)
        put('pole', X, 4.42, Z, 0.44, 0.11, 0.44, 0xeaac4d)
        halo(X, 3.85, Z, 2.2)
      }
      if (Math.abs(ax) > 25 || Math.abs(az) > 25) {
        put('pole', ax, 9, az, 2, 23, 2, brick)
        for (let j = 0; j < 3; j++) put('pole', ax, 19 - j * 1.6, az, 2.05, 0.67, 2.05, cream)
      }
      for (const m of [-1, 1]) {
        const x = ax + m * 11,
          z = az + m * 11
        put('pole', x, 2.9, z, 0.2, 6, 0.2, iron)
        box(x, 5.8, z, 2, 0.2, 0.22, iron)
        box(x + m, 5.66, z, 0.72, 0.26, 0.56, 0xffd880)
        halo(x + m, 5.54, z, 4.72)
        halo(x + 2 * m, 0.24, z, 11, true)
        const a = ax - 10.5 * m,
          b = az + 4 * m
        put('pole', a, 1.5, b, 0.47, 3, 0.47, 0x513a39)
        for (let n = 0; n < 3; n++) {
          put('tip', a, 2.6 + n * 1.14, b, 3.8 - n * 0.72, 3.8, 3.8 - n * 0.72, 0x244843)
          put('tip', a, 2.96 + n * 1.14, b, 3.38 - n * 0.72, 3.42, 3.38 - n * 0.72, snow)
        }
      }
    }
  for (let j = -1; j <= 1; j++)
    for (let k = -1; k <= 1; k++)
      for (let i = -3; i <= 3; i++)
        for (const d of [-8, 8]) {
          box(j * 40 + i, 0.096, k * 40 + d, 0.56, 0.02, 1.78, 0xb2bdc5)
          box(j * 40 + d, 0.096, k * 40 + i, 1.78, 0.02, 0.56, 0xb2bdc5)
        }
  stat.flush()
  function person(x, z, a, t, type, player = false) {
    const c = [0x223b49, 0x915431, 0x314d70, 0x7f302d, 0x336458][type]
    const step = Math.sin(t * 3.7) * 0.44
    const part = (X, Y, Z, w, h, d, col, rx = 0) =>
      moving.put(
        'box',
        x + X * Math.cos(a) + Z * Math.sin(a),
        Y,
        z + Z * Math.cos(a) - X * Math.sin(a),
        w,
        h,
        d,
        col,
        a,
        0,
        rx,
      )
    const y = 0.45 + Math.abs(step) * 0.1
    for (const m of [-1, 1]) {
      part(m * 0.19, y, 0, 0.28, 0.8, 0.36, iron, m * step)
      part(m * 0.41, y + 0.74, 0, 0.21, 0.76, 0.4, c, -m * step)
    }
    part(0, y + 0.69, 0, 0.76, 0.88, 0.56, c)
    part(0, y + 0.51, 0, 0.8, 0.15, 0.6, 0x241b1a)
    part(0, y + 1.36, 0, 0.52, 0.48, 0.52, 0xe7ac7d)
    part(0, y + 1.61, 0, 0.64, 0.25, 0.64, type === 0 ? iron : 0x50362f)
    part(0, y + 1.47, 0.27, 0.6, 0.12, 0.19, iron)
    if (player) part(0, y + 1.13, 0, 0.82, 0.17, 0.69, 0xfec346)
  }
  function car(x, z, a, col, taxi) {
    const part = (X, Y, Z, w, h, d, c) =>
      moving.put(
        'box',
        x + X * Math.cos(a) + Z * Math.sin(a),
        Y,
        z + Z * Math.cos(a) - X * Math.sin(a),
        w,
        h,
        d,
        c,
        a,
      )
    part(0, 0.72, 0, 2.33, 0.87, 4.9, col)
    part(0, 1.44, -0.22, 2, 0.8, 2.64, 0x233847)
    part(0, 1.91, -0.24, 2.14, 0.14, 2.76, col)
    if (taxi) part(0, 2.15, 0, 0.78, 0.36, 0.55, 0xffefb1)
    for (const m of [-1, 1]) {
      part(0.74 * m, 0.88, 2.48, 0.56, 0.32, 0.13, 0xffeb9b)
      part(0.77 * m, 0.93, -2.48, 0.5, 0.27, 0.13, 0xeb3425)
      part(0, 0.42, 2.53 * m, 2.35, 0.18, 0.17, iron)
      part(1.01 * m, 1.45, 0, 0.1, 0.85, 0.2, col)
      for (const j of [-1, 1])
        moving.put(
          'pole',
          x + m * 1.12 * Math.cos(a) + j * 1.52 * Math.sin(a),
          0.53,
          z - m * 1.12 * Math.sin(a) + j * 1.52 * Math.cos(a),
          0.92,
          0.28,
          0.92,
          0x1d2936,
          a,
          Math.PI / 2,
        )
    }
  }
  const dots = new Float32Array(900 * 3)
  const flake = new T.BufferGeometry()
  flake.setAttribute('position', new T.BufferAttribute(dots, 3))
  const shower = new T.Points(
    flake,
    new T.PointsMaterial({ size: 0.116, color: 0xffffff, transparent: true, opacity: 0.85 }),
  )
  scene.add(shower)
  shower.frustumCulled = false
  function draw(g) {
    moving.reset()
    const t = g.time
    for (const x of [-60, -20, 20, 60])
      for (const z of [-60, -20, 20, 60]) {
        if (Math.abs(x) < 25 && Math.abs(z) < 25) continue
        for (let j = 0; j < 6; j++) {
          const q = (t * 1.35 + j * 1.63) % 10,
            l = 1.7 + q * 0.36
          moving.put('rock', x + q * 0.73, 21 + q, z + Math.sin(q), l * 1.4, l, l, 0x949ab0)
        }
      }
    for (let i = 0; i < 18; i++) {
      const d = ((i * 16 + t * 1.3) % 108) - 54,
        x = ((i % 3) - 1) * 40 + (i % 2 ? -9 : 9)
      person(x, d, 0, t * 1.5 + i, (i % 4) + 1)
    }
    for (let i = 0; i < 7; i++) {
      const x = ((i % 3) - 1) * 40,
        dir = i % 2 ? 1 : -1,
        z = (((t * 5 + i * 17) % 128) - 64) * dir
      if (i % 2 === 0) car(x + 3 * dir, z, dir > 0 ? 0 : Math.PI, i % 3 ? 0x923226 : 0x3c526c)
      else car(z, x - 3 * dir, (dir * Math.PI) / 2, i === 1 ? 0x549f83 : cream)
    }
    if (g.patrol)
      person(g.patrol.x, g.patrol.z, Math.atan2(g.x - g.patrol.x, g.z - g.patrol.z), t * 4, 0)
    if (!g.drive) person(g.x, g.z, g.angle, g.walk, g.role, true)
    car(g.car.x, g.car.z, g.car.angle || 0, 0xffaf24, true)
    moving.flush()
    for (let i = 0; i < dots.length; i += 3) {
      dots[i] = g.x + ((i * 3.37) % 70) - 35 + Math.sin(t * 0.7 + i)
      dots[i + 1] = 26 - ((t * 1.75 + i * 2.75) % 26)
      dots[i + 2] = g.z + ((i * 3.137) % 65) - 30
    }
    flake.attributes.position.needsUpdate = true
    const elevate = clamp((Math.abs(g.x - Math.round(g.x / 40) * 40) - 4) * 1.2, 0, 10)
    camera.position.set(g.x + 3, 21 + elevate, g.z + 16 - elevate)
    camera.lookAt(g.x, 0, g.z - 1.6)
    r.render(scene, camera)
  }
  function project(p, h = 2.5) {
    const v = new T.Vector3(p.x, h, p.z).project(camera)
    return [((v.x + 1) * innerWidth) / 2, ((1 - v.y) * innerHeight) / 2]
  }
  return {
    draw,
    project,
    software,
    resize() {
      camera.aspect = innerWidth / innerHeight
      camera.updateProjectionMatrix()
      r.setSize(innerWidth, innerHeight)
    },
  }
}
