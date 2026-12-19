import * as T from 'three'
import { batch, randomSequence } from './geometry.js'
import { height, wet, river, flag, clamp } from './battle.js'
export function field(canvas) {
  const r = new T.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true }),
    scene = new T.Scene(),
    camera = new T.OrthographicCamera(-42, 42, 27, -27, 0.1, 250)
  const gl = r.getContext(),
    debug = gl.getExtension('WEBGL_debug_renderer_info'),
    software = debug && /swiftshader|llvmpipe/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))
  r.setPixelRatio(software ? 0.8 : Math.min(devicePixelRatio, 1.6))
  r.shadowMap.enabled = !software
  r.shadowMap.type = T.PCFSoftShadowMap
  scene.background = new T.Color('#c8c9b6')
  scene.fog = new T.Fog('#ffedc8', 99, 163)
  const light = new T.DirectionalLight('#fff0c5', 2.45)
  light.position.set(-42, 57, 24)
  light.castShadow = true
  Object.assign(light.shadow.camera, { left: -54, right: 54, bottom: -54, top: 54, far: 155 })
  light.shadow.mapSize.set(2048, 2048)
  light.shadow.normalBias = 0.035
  scene.add(light, new T.HemisphereLight('#d6ebff', '#ecc280', 1.48))
  const rand = randomSequence(43),
    still = batch(scene, 10000),
    moving = batch(scene, 3500),
    put = still.put
  const H = (x, z) =>
    height(x, z) +
    Math.max(0, Math.abs(z) - 25) * (0.45 + Math.sin(x * 0.2) * 0.19) +
    Math.max(0, Math.abs(x) - 39) * 0.56
  const land = new T.PlaneGeometry(155, 127, software ? 105 : 220, software ? 92 : 180).rotateX(
      -Math.PI / 2,
    ),
    v = land.attributes.position,
    colors = []
  for (let i = 0; i < v.count; i++) {
    const x = v.getX(i),
      z = v.getZ(i),
      d = wet(x, z),
      h = H(x, z)
    v.setY(i, h + (rand() - 0.5) * (h > 7 ? 0.99 : 0.25))
    const trail = Math.abs(z - 1.4 * Math.sin(x * 0.31))
    const c = new T.Color(
      d < 3.3
        ? '#9d9268'
        : trail < 1.35
          ? '#d9b170'
          : d < 6
            ? '#899749'
            : h > 6
              ? '#94785c'
              : Math.sin(x * 0.34 + z * 0.14) + Math.sin(z * 0.5) > 0.3
                ? '#c39f4b'
                : '#aeab58',
    )
    c.multiplyScalar(0.84 + 0.27 * rand())
    colors.push(c.r, c.g, c.b)
  }
  land.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  land.computeVertexNormals()
  const ground = new T.Mesh(land, new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }))
  ground.receiveShadow = true
  scene.add(ground)
  const stream = new T.PlaneGeometry(1, 120, 4, 160).rotateX(-Math.PI / 2)
  const water = new T.Mesh(
    stream,
    new T.MeshPhongMaterial({
      color: '#369a9d',
      flatShading: true,
      shininess: 22,
      transparent: true,
      opacity: 0.9,
      side: T.DoubleSide,
    }),
  )
  scene.add(water)
  stream.computeBoundingSphere()
  water.frustumCulled = false
  const w = stream.attributes.position,
    base = w.array.slice()
  for (let i = 0; i < (software ? 1500 : 4300); i++) {
    const x = rand() * 108 - 54,
      z = rand() * 83 - 41,
      h = H(x, z),
      d = wet(x, z)
    if (d < 2.6 || Math.abs(z - 1.4 * Math.sin(x * 0.31)) < 1.2) continue
    if (i < (software ? 240 : 600) && (Math.abs(z) > 19 || Math.abs(x) > 35 || rand() < 0.13)) {
      const l = 0.8 + rand() * 1.6
      put('pole', x, h + l * 0.5, z, 0.2, l, 0.2, 0x65402b)
      if (rand() < 0.45) put('tip', x, h + l * 1.44, z, l * 0.7, l * 2, l * 0.7, 0x365638)
      else
        for (let j = 0; j < 4; j++)
          put(
            'rock',
            x + (rand() - 0.5) * l,
            h + l * 1.17 + rand() * 0.6,
            z + (rand() - 0.5) * l,
            l,
            l * 0.79,
            l,
            [0x4b682e, 0x7d8b39, 0x62793e][i % 3],
          )
    } else if (i < 1800) {
      const a = (0.16 + rand() * 0.66) * (Math.abs(z) > 22 || Math.abs(x) > 36 ? 4 : 1)
      put('rock', x, h, z, a * 1.5, a, a, rand() < 0.44 ? 0xa28665 : 0xc3ab87, rand() * 4)
    } else
      for (let k = 0; k < 3; k++)
        put(
          'tip',
          x + k * 0.12,
          h + 0.13,
          z,
          0.14,
          rand() * 0.53 + 0.18,
          0.13,
          rand() < 0.5 ? 0xe9bf59 : 0x7a8837,
          0,
          0.4 - rand() * 0.8,
        )
  }
  for (const s of [0, 1]) {
    const { x, z } = flag(s),
      y = H(x, z)
    put('pole', x, y + 3, z, 0.18, 6, 0.18, 0x543521)
    put('tip', x, y + 6.3, z, 0.47, 0.78, 0.47, 0xffd660)
    for (let j = 0; j < 6; j++) {
      const a = x + (s ? 1 : -1) * (4 + (j % 2) * 2.5),
        b = z + (Math.floor(j / 2) - 1) * 5,
        h = H(a, b)
      put('box', a, h + 0.6, b, 2.7, 1.8, 2.9, 0xb99263)
      put('box', a, h + 1.6, b, 3, 0.26, 3.2, 0xf4d49e)
      put('box', a, h + 0.54, b + 1.46, 0.7, 1.24, 0.1, 0x38221a)
    }
  }
  still.flush()
  const drops = new T.BufferGeometry(),
    xyz = new Float32Array(850 * 6)
  drops.setAttribute('position', new T.BufferAttribute(xyz, 3))
  const rain = new T.LineSegments(
    drops,
    new T.LineBasicMaterial({ color: 0xd2edff, transparent: true, opacity: 0.5 }),
  )
  rain.frustumCulled = false
  scene.add(rain)
  const blue = 0x15508a,
    red = 0xad2c1b,
    gold = 0xfad375,
    skin = 0xb76d42
  function soldier(u, x, z, t, j) {
    const angle = u.angle,
      c = Math.cos(angle),
      s = Math.sin(angle),
      cart = u.kind === 'cart',
      cloth = u.s ? red : blue
    const y = height(x, z) + 0.06
    function part(shape, X, Y, Z, W, L, D, C, tilt = 0, turn = 0) {
      moving.put(shape, x + X * c + Z * s, y + Y, z + Z * c - X * s, W, L, D, C, angle + turn, tilt)
    }
    const foot = cart ? 0.54 : u.hero && u.s ? 0.32 : 0,
      step = Math.sin(u.walk * 4 + j * 3) * 0.43
    if (cart) {
      part('box', 0, 0.6, 0, 1.5, 0.4, 1.55, 0x633822)
      part('box', 0.6, 1, 0, 0.2, 0.73, 1.55, gold)
      for (const k of [-1, 1]) {
        part('wheel', 0, 0.6, k * 0.87, 1.39, 1.39, 1.39, 0x39261b)
        for (let n = 0; n < 3; n++)
          part('box', 0, 0.6, k * 0.87, 1.27, 0.09, 0.08, gold, (n * Math.PI) / 3 - u.walk)
        const hair = j % 2 ? 0x673d2b : 0x4e3022
        part('rock', 1.86, 1, k * 0.56, 1.77, 0.92, 0.65, hair)
        part('box', 2.49, 1.48, k * 0.56, 0.47, 1.15, 0.48, hair, 0.39)
        part('rock', 2.86, 1.91, k * 0.56, 0.88, 0.54, 0.51, hair, -0.35)
        part('box', 2.63, 1.97, k * 0.56, 0.11, 0.52, 0.53, gold)
        part('box', 1.31, 1.24, k * 0.56, 2.45, 0.1, 0.14, 0x2b201b)
        for (const l of [-1, 1])
          for (const m of [-1, 1])
            part('box', 1.85 + l * 0.53, 0.5, k * 0.56 + 0.17 * m, 0.18, 1, 0.17, hair, step * l * m)
      }
    }
    for (const k of [-1, 1]) {
      part('box', 0, 0.29 + foot, k * 0.14, 0.19, 0.6, 0.19, 0x503426, k * step)
      part(
        'box',
        0.05,
        0.97 + foot,
        k * 0.37,
        0.25,
        0.6,
        0.2,
        skin,
        0.4 + Number(u.fighting) * Math.sin(t * 8) * 0.74,
      )
    }
    part('pole', 0, 0.86 + foot, 0, 0.76, 0.84, 0.66, cloth)
    part('pole', 0, 0.75 + foot, 0, 0.79, 0.12, 0.69, gold)
    part('rock', 0, 1.49 + foot, 0, 0.55, 0.58, 0.53, skin)
    part('pole', 0, 1.7 + foot, 0, 0.58, 0.21, 0.56, u.s ? 0xc89054 : 0xf2e7c4)
    part('tip', 0, 1.86 + foot, 0, 0.5, 0.25, 0.52, u.s ? 0x925e34 : 0xebe1b6)
    if (u.hero && !u.s) {
      part('wheel', 0.31, 1.32, 0.42, 0.3, 0.56, 0.3, 0x4a291a)
    } else if (u.kind === 'bow') {
      part('wheel', 0.46, 1.14, 0.35, 0.65, 1.44, 0.6, 0x57291d)
    } else {
      const lean = u.fighting ? -1.1 + Math.sin(t * 6) * 0.18 : -0.33
      part('pole', 0.41, 1.38 + foot, -0.42, 0.065, 2.73, 0.065, 0x452819, lean)
      part(
        'tip',
        0.41 - Math.sin(lean) * 1.53,
        1.38 + foot + Math.cos(lean) * 1.53,
        -0.42,
        0.2,
        0.48,
        0.2,
        0xe2e2c9,
        lean,
      )
      if (!cart) {
        const d = u.kind === 'guard' ? 1.17 : 0.83
        part('pole', 0.36, 0.92, 0.4, d, 0.14, d, gold, 1.57)
        part('pole', 0.46, 0.92, 0.4, d * 0.84, 0.12, d * 0.84, cloth, 1.57)
        part('rock', 0.55, 0.92, 0.4, 0.23, 0.32, 0.32, gold)
      }
    }
  }
  function flagCloth(x, y, z, side, t) {
    for (let k = 0; k < 8; k++)
      moving.put(
        'box',
        x + 0.16 + k * 0.28,
        y - k * 0.025,
        z + Math.sin(t * 3 - k * 0.48) * 0.18,
        0.33,
        1.47,
        0.12,
        k === 2 ? gold : side ? red : blue,
      )
  }
  function spanForView() {
    return innerWidth < innerHeight
      ? Math.max(39, (19 * innerHeight) / innerWidth)
      : Math.max(26, (42 * innerHeight) / innerWidth)
  }
  function draw(g, cx, cz, zoom) {
    const t = g.time,
      f = g.flood,
      night = g.chapter === 1
    const span = spanForView() / zoom
    const half = (span * innerWidth) / innerHeight
    Object.assign(camera, { left: -half, right: half, top: span, bottom: -span })
    if (innerWidth < innerHeight) camera.position.set(cx - 80, 80, cz)
    else camera.position.set(cx, 80, cz + 80)
    camera.lookAt(cx, 0, cz)
    camera.updateProjectionMatrix()
    light.intensity = 2.45 - 1.87 * f + (f > 0.6 && t % 6 < 0.14 ? 3 : 0)
    light.color.set('#fff0c5').lerp(new T.Color('#9fb9da'), f)
    scene.fog.color.set('#ffedc8').lerp(new T.Color('#657994'), f)
    scene.fog.near = 99 - 14 * f
    water.visible = !night
    scene.children.find((n) => n.isHemisphereLight).color.set(night ? 0x778ed5 : 0xd6ebff)
    if (night) {
      scene.fog.color.set('#162242')
      light.color.set('#7781aa')
      light.intensity = 0.78
    }
    for (let i = 0; i < w.count; i++) {
      const z = base[3 * i + 2],
        x = river(z) + base[3 * i] * (g.chapter === 2 ? 1.9 : 4.6 + 5 * f)
      w.setXYZ(i, x, H(x, z) + 0.19 + 0.2 * f + 0.06 * Math.sin(t * 3 + z * 5 + x * 2), z)
    }
    w.needsUpdate = true
    stream.computeVertexNormals()
    rain.visible = f > 0
    if (f) {
      for (let i = 0; i < xyz.length; i += 6) {
        const y = 25 - ((t * 27 + i * 1.08) % 26)
        xyz[i] = ((i * 11.13) % 86) - 43 + y * 0.3
        xyz[i + 1] = y
        xyz[i + 2] = ((i * 1.78) % 70) - 35
        xyz[i + 3] = xyz[i] - 0.4
        xyz[i + 4] = y - 1.4
        xyz[i + 5] = xyz[i + 2]
      }
      drops.attributes.position.needsUpdate = true
      rain.material.opacity = 0.51 * f
    }
    moving.reset()
    for (let s = 0; s < 2; s++) {
      const { x, z } = flag(s)
      flagCloth(x, height(x, z) + 5, z, s, t)
    }
    for (const u of g.units) {
      if (u.hp <= 0) continue
      const cart = u.kind === 'cart',
        n = u.hero ? 1 : Math.ceil(((cart ? 3 : 14) * u.hp) / u.max)
      for (let j = 0; j < n; j++) {
        const x = u.x + (cart ? 0 : ((j % 3) - 1) * 1.16),
          z = u.z + (cart ? (j - 1) * 2.43 : (Math.floor(j / 3) - 2) * 1.17)
        soldier(u, u.hero ? u.x : x, u.hero ? u.z : z, t, j)
        if (night && g.signal && !u.s) {
          moving.put('pole', x + 0.4, height(x, z) + 1.6, z, 0.09, 2, 0.09, 0x452716)
          moving.put(
            'tip',
            x + 0.4,
            height(x, z) + 2.9,
            z,
            0.45,
            1 + 0.45 * Math.sin(t * 7 + j),
            0.46,
            0xffd547,
          )
        }
      }
      if (u.hero) continue
      const y = height(u.x, u.z)
      moving.put('pole', u.x, y + 1.8, u.z, 0.08, 3.6, 0.08, 0x4d311b)
      flagCloth(u.x, y + 3.3, u.z, u.s, t)
    }
    for (const a of g.arrows) {
      const q = a.age / 0.62,
        v = a.aim || a.v,
        x = a.x + (v.x - a.x) * q,
        z = a.z + (v.z - a.z) * q
      if (a.aim) moving.put('rock', x, height(x, z) + 1.25 + q * (1 - q) * 18, z, 0.55, 0.55, 0.55, gold)
      else
        for (let i = -2; i <= 2; i++)
          moving.put(
            'box',
            x,
            height(x, z) + 1.25 + q * (1 - q) * 18,
            z + i * 0.77,
            1,
            0.09,
            0.09,
            0xfff0a4,
            Math.atan2(a.z - a.v.z, a.v.x - a.x),
          )
    }
    moving.flush()
    r.render(scene, camera)
  }
  function screen(x, z, h = 0) {
    const p = new T.Vector3(x, height(x, z) + h, z).project(camera)
    return [((p.x + 1) * innerWidth) / 2, ((1 - p.y) * innerHeight) / 2]
  }
  function point(x, y) {
    const ray = new T.Raycaster()
    ray.setFromCamera({ x: (x / innerWidth) * 2 - 1, y: 1 - (y / innerHeight) * 2 }, camera)
    const a = ray.intersectObject(ground)[0]?.point
    return a && { x: a.x, z: a.z }
  }
  return {
    span: spanForView,
    software,
    draw,
    screen,
    point,
    resize: () => r.setSize(innerWidth, innerHeight),
  }
}
