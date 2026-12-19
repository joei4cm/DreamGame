import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { height } from './terrain.js'
import { batch, flame } from './geometry.js'
const gold = 0xeeb65a,
  bronze = 0xae6a33,
  iron = 0x939dae,
  linen = 0xffedc1,
  leather = 0x4b291d,
  wood = 0x6c3c20,
  skin = 0xc68453
const dyes = [
  [0x174a74, 0x3c9fbd],
  [0x8c1e25, 0xe55232],
]
// Build a single coloured model per regiment. The extra attribute marks groups of vertices
// that pivot around the hip, shoulder, axle or the mast in the shared vertex shader.
export function model(kind, side, hero, low) {
  const [cloth, trim] = dyes[side],
    parts = []
  const face = side ? 0x783c21 : skin
  function add(g, x, y, z, c, angle = 0, joint = 0, ry = 0, rx = 0) {
    if (g.index) g = g.toNonIndexed()
    g.rotateX(rx)
    g.rotateZ(angle)
    g.rotateY(ry)
    g.translate(x, y, z)
    g.deleteAttribute('uv')
    const n = g.attributes.position.count,
      colors = new Float32Array(n * 3),
      paint = new T.Color(c)
    for (let i = 0; i < n; i++) paint.toArray(colors, 3 * i)
    g.setAttribute('color', new T.BufferAttribute(colors, 3))
    g.setAttribute('joint', new T.BufferAttribute(new Float32Array(n).fill(joint), 1))
    parts.push(g)
  }
  const box = (x, y, z, w, h, d, ...a) => add(new T.BoxGeometry(w, h, d), x, y, z, ...a)
  const tube = (x, y, z, r, h, c, tilt = 0, j = 0, r2 = r, segments = low ? 5 : 8) =>
    add(new T.CylinderGeometry(r2, r, h, segments), x, y, z, c, tilt, j)
  const gem = (x, y, z, w, h, d, c, j = 0) =>
    add(new T.IcosahedronGeometry(0.5).scale(w, h, d), x, y, z, c, 0, j)
  const hoop = (x, y, z, r, b, c, j = 0) =>
    add(new T.TorusGeometry(r, b, 4, low ? 9 : 14), x, y, z, c, 0, j)
  if (kind === 'standard') {
    tube(0, 2.15, 0, 0.049, 4.3, leather)
    tube(0, 4.56, 0, 0.15, 0.56, gold, 0, 0, 0)
    gem(0, 4.19, 0, 0.32, 0.32, 0.32, gold)
    // Double-sided woven standard with gold hem and split tail.
    const flag = new T.PlaneGeometry(2.1, 1.23, 28, 16),
      v = flag.attributes.position
    for (let i = 0; i < v.count; i++) {
      const x = v.getX(i) + 1.05,
        y = v.getY(i)
      v.setXYZ(i, -x + Math.max(0, x - 1.5) * (0.82 - Math.abs(y) * 1.4), 3.36 + y, 0)
    }
    add(flag, 0, 0, 0, cloth, 0, 8)
    const col = parts.at(-1).attributes.color,
      pos = parts.at(-1).attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = -pos.getX(i),
        y = pos.getY(i) - 3.36
      if (x < 0.15 || Math.abs(y) > 0.55 || Math.abs(x - 0.86) + Math.abs(y) < 0.38)
        col.setXYZ(i, 1, 0.69, 0.21)
    }
  } else if (kind === 'cart') {
    box(-0.3, 0.68, 0, 1.55, 0.25, 1.72, wood)
    box(0.41, 1, 0, 0.2, 0.78, 1.71, cloth)
    for (const d of [-1, 1]) {
      box(-0.2, 1, d * 0.81, 1.4, 0.65, 0.13, bronze)
      box(-0.2, 1.34, d * 0.81, 1.5, 0.09, 0.19, gold)
      hoop(-0.28, 0.67, d * 0.99, 0.64, 0.094, leather, 6)
      for (let k = 0; k < 4; k++)
        box(-0.28, 0.67, d * 0.99, 1.27, 0.063, 0.085, bronze, (k * Math.PI) / 4, 6)
      gem(-0.28, 0.67, d * 1.03, 0.3, 0.3, 0.33, gold)
      const hair = d < 0 ? 0x4d2c22 : 0x8d4725,
        z = d * 0.64
      gem(1.93, 1.17, z, 2.33, 1.22, 0.87, hair)
      box(2.68, 1.78, z, 0.58, 1.39, 0.54, hair, -0.41)
      box(2.56, 2, z, 0.23, 1.25, 0.57, 0x281f1a, -0.45)
      gem(3.15, 2.3, z, 1.09, 0.68, 0.58, hair)
      box(3.48, 2.13, z, 0.47, 0.39, 0.47, hair, -0.31)
      tube(2.98, 2.68, z, 0.115, 0.42, hair, 0.28, 0, 0)
      box(3.29, 2.2, z, 0.08, 0.55, 0.58, gold, -0.37)
      box(1.62, 1.44, z, 1.04, 0.36, 0.93, cloth)
      box(1.05, 0.99, z, 0.17, 1.07, 0.88, gold)
      box(0.84, 1.1, z, 0.25, 1.2, 0.27, leather, 0.51)
      for (const k of [-1, 1])
        for (const m of [-1, 1]) {
          const joint = m * k === 1 ? 4 : -4
          box(1.9 + k * 0.63, 0.56, z + m * 0.19, 0.19, 1.16, 0.19, hair, k * 0.1, joint)
          box(1.9 + k * 0.67, 0.085, z + m * 0.19, 0.26, 0.17, 0.24, 0x211a18, 0, joint)
        }
      box(1.42, 1.71, z, 3.15, 0.046, 0.052, wood, 0.29)
      tube(-0.24, 1.41, d * 0.34, 0.27, 0.99, cloth, 0, 0, 0.34)
      gem(-0.24, 2.06, d * 0.34, 0.56, 0.62, 0.53, skin)
      tube(-0.24, 2.3, d * 0.34, 0.35, 0.31, bronze, 0, 0, 0.22)
      box(0.1, 1.84, d * 0.34, 0.81, 0.18, 0.19, skin)
    }
    tube(1.56, 0.88, 0, 0.076, 3.37, wood, 1.57)
    tube(-0.23, 2.27, -0.48, 0.044, 2.6, gold, -0.3)
  } else {
    const heavy = (hero && side) || kind === 'guard',
      armor = heavy || kind === 'axe'
    const hat = armor ? bronze : side ? iron : linen
    const range = ['sling', 'bow'].includes(kind)
    for (const s of [-1, 1]) {
      box(0, 0.397, 0.135 * s, 0.211, 0.74, 0.195, leather, 0, s)
      if (!low) {
        box(0.064, 0.084, 0.135 * s, 0.36, 0.15, 0.222, 0x2c201b, 0, s)
        box(0, 0.35, 0.135 * s, 0.217, 0.27, 0.212, armor ? bronze : 0x886042, 0, s)
      }
      box(0.067, 1.12, s * 0.347, 0.216, 0.56, 0.185, face, 0.2, s * 2)
      box(0.254, 0.945, 0.347 * s, 0.48, 0.173, 0.175, skin, 0, s * 2)
      if (!low) gem(0, 1.372, s * 0.315, 0.406, 0.351, 0.365, armor ? gold : trim, s * 2)
    }
    tube(0, 0.765, 0, 0.408, 0.48, cloth, 0, 0, 0.285)
    tube(0, 1.21, 0, 0.28, 0.52, armor ? bronze : cloth, 0, 0, 0.375)
    box(-0.462, 1.01, 0, 0.071, 1.04, 0.61, trim, -0.26, 7)
    if (!low) {
      tube(0, 0.945, 0, 0.347, 0.111, leather)
      box(0.341, 0.96, 0, 0.065, 0.116, 0.155, gold)
      tube(0, 0.55, 0, 0.413, 0.055, gold)
      tube(0, 1.45, 0, 0.376, 0.093, trim)
    }
    gem(0.018, 1.697, 0, 0.535, 0.644, 0.527, skin)
    tube(0.006, 1.852, 0, 0.311, 0.267, hat, 0, 0, 0.207)
    if (!low) {
      tube(0.01, 1.783, 0, 0.316, 0.062, armor ? gold : trim)
      box(0.192, 1.57, 0, 0.171, 0.213, 0.332, leather, -0.13)
      box(0.276, 1.683, 0, 0.063, 0.063, 0.332, 0x251a1a)
      box(0.3, 1.654, 0, 0.078, 0.114, 0.076, skin)
      if (armor) {
        box(-0.025, 2.071, 0, 0.51, 0.238, 0.112, cloth, 0.23)
        for (const s of [-1, 1]) box(0.12, 1.66, 0.217 * s, 0.21, 0.29, 0.06, bronze, -0.19)
      }
    }
    if (kind === 'torch') {
      // Curved ram's horn on the opposite arm.
      tube(0.46, 1.05, 0.36, 0.049, 0.6, linen, -1.42, 2, 0.103)
      tube(0.87, 1.21, 0.36, 0.094, 0.49, 0xe2b576, -0.71, 2, 0.158)
      tube(1.046, 1.38, 0.36, 0.165, 0.08, bronze, -0.71, 2, 0.165)
    } else if (!range) {
      const r = heavy ? 0.651 : 0.466,
        x = 0.494
      tube(x, 1, 0.31, r, 0.132, bronze, Math.PI / 2, 2, r, low ? 7 : 12)
      tube(x + 0.079, 1, 0.31, r * 0.878, 0.08, cloth, Math.PI / 2, 2, r * 0.878, low ? 7 : 12)
      gem(x + 0.147, 1, 0.31, 0.23, 0.316, 0.316, gold, 2)
      if (!low)
        for (let k = 0; k < 4; k++)
          box(
            x + 0.128,
            1 + Math.cos(k * 1.57) * r * 0.61,
            0.31 + Math.sin(k * 1.57) * r * 0.61,
            0.039,
            0.1,
            0.1,
            gold,
            0,
            2,
          )
    }
    if (kind === 'bow') {
      add(new T.TorusGeometry(0.511, 0.038, 4, 12, Math.PI), 0.47, 1.19, -0.315, wood, -Math.PI / 2, -2)
      box(0.47, 1.19, -0.315, 0.028, 1.03, 0.028, linen, 0, -2)
      tube(-0.31, 1.33, 0.23, 0.136, 0.8, leather, -0.26)
    } else if (kind === 'sling') {
      for (const j of [-1, 1])
        box(0.46 + j * 0.051, 1.47, -0.37, 0.032, 1.03, 0.037, leather, j * 0.056, 9)
      gem(0.46, 1.99, -0.37, 0.234, 0.126, 0.16, leather, 9)
      if (hero) tube(0.11, 1.05, 0.37, 0.042, 2.16, wood, 0.14, 2)
    } else if (kind === 'torch') {
      tube(0.391, 1.41, -0.36, 0.064, 1.27, wood, -0.21, -2)
      tube(0.52, 2, -0.36, 0.14, 0.36, bronze, 0, -2, 0.19)
    } else if (kind === 'axe') {
      tube(0.452, 1.42, -0.4, 0.051, 1.54, wood, -0.12, -2)
      box(0.665, 2.03, -0.4, 0.498, 0.338, 0.105, iron, -0.11, -2)
      box(0.888, 2.01, -0.4, 0.1, 0.425, 0.105, linen, -0.11, -2)
    } else {
      const length = kind === 'spear' || hero ? 3.23 : 2.47
      tube(0.53, length / 2 + 0.1, -0.409, 0.036, length, wood, -0.145, -2)
      tube(0.53 + length * 0.073, length + 0.2, -0.409, 0.116, 0.46, iron, -0.145, -2, 0)
    }
  }
  return mergeGeometries(parts)
}

export function battalions(scene, software) {
  const meshes = new Map(),
    tmp = new T.Object3D(),
    anim = { value: 0 },
    props = batch(scene, 1800),
    light = batch(scene, 550, true)
  const shadows = new T.InstancedMesh(
    new T.CircleGeometry(0.5, 10).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({ color: 0x251806, transparent: true, opacity: 0.29, depthWrite: false }),
    550,
  )
  shadows.frustumCulled = false
  scene.add(shadows)
  const material = new T.MeshLambertMaterial({
    vertexColors: true,
    flatShading: true,
    side: T.DoubleSide,
  })
  material.onBeforeCompile = (shader) => {
    shader.uniforms.seconds = anim
    shader.vertexShader =
      'uniform float seconds; attribute float joint; attribute vec3 action;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
  vec3 transformed=position;
  float j=abs(joint), ang=0.;
  vec2 pivot=vec2(0.,.73);
  if(j==1.)ang=joint*action.x;
  if(j==4.){pivot.x=position.x;ang=sign(joint)*action.x;}
  if(j==2.){pivot.y=1.26;ang=joint<0.?-1.21*action.y:.16*action.y; transformed.x+=action.y*.12;}
  if(j==9.){pivot=vec2(.46,.96);ang=-action.y*4.5;}
  if(j==6.){pivot=vec2(-.28,.67);ang=-action.z;}
  if(j==7.)transformed.x-=sin(seconds*3.+position.z*4.+action.z)*.07*(1.54-position.y);
  if(j==8.){transformed.z+=sin(seconds*3.1+position.x*3.+action.z)*position.x*.157;transformed.y+=position.x*(.056+.047*sin(seconds*4.+position.x));}
  transformed.xy=mat2(cos(ang),sin(ang),-sin(ang),cos(ang))*(transformed.xy-pivot)+pivot;
  `,
      )
  }
  function place(u, kind, x, y, z, size, yaw, phase, swing, fall, low = false) {
    const key = [kind, u.s, !!u.hero, low].join()
    let m = meshes.get(key)
    if (!m) {
      const geo = model(kind, u.s, u.hero, low)
      geo.setAttribute('action', new T.InstancedBufferAttribute(new Float32Array(3 * 180), 3))
      m = new T.InstancedMesh(geo, material, 180)
      m.count = 0
      m.castShadow = true
      m.frustumCulled = false
      scene.add(m)
      meshes.set(key, m)
    }
    tmp.position.set(x, y, z)
    tmp.rotation.set(0, yaw, fall, 'YXZ')
    tmp.scale.setScalar(size)
    tmp.updateMatrix()
    m.setMatrixAt(m.count, tmp.matrix)
    m.geometry.attributes.action.setXYZ(m.count++, phase, swing, u.walk * 1.54 + u.id)
  }
  return function (g, time, close, focus) {
    for (const m of meshes.values()) m.count = 0
    shadows.count = 0
    props.reset()
    light.reset()
    anim.value = time
    const H = (x, z) => height(g.chapter, x, z)
    for (const u of g.units) {
      const fall = u.hp > 0 ? 0 : Math.min(1, (g.time - u.death) / 0.75)
      if (fall === 1) continue
      const cart = u.kind === 'cart',
        count = u.hero ? 1 : Math.ceil(u.count * Math.max(0.04, u.hp / u.max))
      const cols = cart ? 2 : u.kind === 'torch' ? 6 : 5
      const low = !u.hero && (!close || Math.hypot(focus.x - u.x, focus.z - u.z) > 23)
      const stride = software && low && !cart ? 2 : 1
      const scale = u.hero ? (u.s ? 1.53 : 1.12) : cart ? 0.73 : 1
      const a = u.angle
      for (let j = 0; j < count; j += stride) {
        const row = Math.floor(j / cols),
          col = j % cols
        // Long ranks keep their lateral spacing while each soldier turns to face his target.
        const x =
          u.x + (u.hero ? 0 : (col - (cols - 1) / 2) * (cart ? 3.25 : 0.94) + 0.132 * Math.sin(j * 17))
        const z =
          u.z +
          (u.hero
            ? 0
            : (row - (Math.ceil(count / cols) - 1) / 2) * (cart ? 2.28 : 0.862) + 0.12 * Math.cos(j * 2))
        const phase = u.moving ? Math.sin(u.walk * 4 + j * 0.76) * 0.56 : 0
        const y = H(x, z) + 0.046 + Math.abs(phase) * 0.114
        const swing = Math.max(
          0,
          Math.sin(Math.PI * Math.min(1, Math.max(0, (g.time - u.attackTime - (j % 7) * 0.028) * 1.9))),
        )
        const s = scale * (1 + 0.055 * Math.sin(j * 34))
        place(u, u.kind, x, y, z, s, a, phase, swing, fall * 1.48, low)
        if (close || software) {
          tmp.position.set(x, H(x, z) + 0.069, z)
          tmp.rotation.set(H(x, z - 0.5) - H(x, z + 0.5), 0, H(x + 0.5, z) - H(x - 0.5, z), 'YXZ')
          tmp.scale.set(cart ? 2.9 : 1.14 * s, 1, cart ? 1.85 : 0.82 * s)
          tmp.updateMatrix()
          shadows.setMatrixAt(shadows.count++, tmp.matrix)
        }
        if (u.kind === 'torch') {
          const fx = x + 0.48 * Math.cos(a) - 0.36 * Math.sin(a),
            fz = z - 0.48 * Math.sin(a) - 0.36 * Math.cos(a)
          if (g.signal) {
            flame(light, fx, y + s * 2.16, fz, time, 0.8)
            const p = g.time - g.horn
            if (p < 0.71)
              for (let l = 0; l < 3; l++) {
                const d = j * 0.29 + l * 2.09
                props.put(
                  'rock',
                  fx + Math.cos(d) * p * 1.53,
                  y + 2.15 + p * (2.3 - 7.3 * p),
                  fz + Math.sin(d) * p * 1.53,
                  0.23,
                  0.17,
                  0.1,
                  0xcb7046,
                  p * 12,
                  d,
                )
              }
          } else {
            props.put('rock', fx, y + s * 2.04, fz, 0.55, 0.71, 0.55, 0xbe6436)
            props.put('pole', fx, y + s * 2.35, fz, 0.38, 0.108, 0.38, 0xe29868)
          }
        }
      }
      if (!u.hero)
        place(u, 'standard', u.x, H(u.x, u.z), u.z, 1.16, u.s ? Math.PI : 0, 0, 0, fall * 1.51)
    }
    for (const a of g.arrows) {
      const q = (g.time - a.time) / a.duration,
        v = a.aim || a.v,
        dx = v.x - a.x,
        dz = v.z - a.z
      const h0 = H(a.x, a.z),
        h1 = H(v.x, v.z)
      for (let i = a.hero ? 0 : -4; i <= (a.hero ? 0 : 4); i++) {
        const x = a.x + dx * q + 0.42 * Math.sin(i * 3),
          z = a.z + dz * q + i * 0.53
        const arc = a.hero ? 7 : 13 + Math.cos(i) * 3
        const y = h0 + (h1 - h0) * q + 1.42 + q * (1 - q) * arc + (a.hero ? 1.68 * q : 0)
        if (a.shot === 'stone') props.put('rock', x, y, z, 0.36, 0.34, 0.34, 0xffdf8b)
        else
          props.put(
            'box',
            x,
            y,
            z,
            a.shot === 'dart' ? 2.15 : 1.19,
            0.062,
            0.062,
            0xffeec1,
            Math.atan2(-dz, dx),
            Math.atan2(arc * (1 - 2 * q) + h1 - h0, Math.hypot(dx, dz)),
          )
      }
    }
    shadows.instanceMatrix.needsUpdate = true
    props.flush()
    light.flush()
    for (const m of meshes.values())
      if (m.count) {
        m.instanceMatrix.needsUpdate = true
        m.geometry.attributes.action.needsUpdate = true
      }
  }
}
