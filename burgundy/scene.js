import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { cells } from './rules.js'
const colors = [0x479468, 0xa7acb2, 0x2daccb, 0x9abe4d, 0xe7b074, 0xf4cf52]
const cream = 0xffe5af,
  dark = 0x492a23,
  red = 0xb83329,
  blue = 0x254873,
  gold = 0xf6b541
let seed = 3
function rnd() {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
const mat = new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.71 })
const tide = { value: 0 }
// One shared shader keeps the flags, sails, trees and river animated without extra draw calls.
mat.onBeforeCompile = (shader) => {
  shader.uniforms.clockTime = tide
  shader.vertexShader =
    'uniform float clockTime; attribute vec3 motion; varying vec3 river;\n' +
    shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
    #include <begin_vertex>
    vec3 wp=(modelMatrix*vec4(position,1.)).xyz;
    float wave=sin(3.2*clockTime - wp.x*9. + wp.z);
    transformed.z += motion.x * wave * .082;
    transformed.y += motion.x * wave * .032;
    transformed.x += motion.y * .028 * sin(1.7*clockTime+wp.z*4.+wp.x);
    transformed.y += max(0.,motion.z) * .039*sin(2.3*clockTime + wp.x*2.);
    river=vec3(wp.xz, motion.z < 0. ? 1. : 0.);
  `,
    )
  shader.fragmentShader =
    'uniform float clockTime; varying vec3 river;\n' +
    shader.fragmentShader.replace(
      '#include <color_fragment>',
      `
    #include <color_fragment>
    if(river.z>.5){
      float u=river.x*6.-clockTime*1.6;
      float v=river.y*32.+sin(u)*1.1;
      float ripple=sin(v+sin(u*.7))*cos(v*.49-u*.37);
      diffuseColor.rgb*=.85+.22*ripple;
      diffuseColor.rgb+=vec3(.55,.8,.9)*smoothstep(.81,1.,ripple);
    }
  `,
    )
}
// Bake the small elements of each diorama into one colored mesh.
let parts = []
function shape(geo, c, x, y, z, rx = 0, ry = 0, rz = 0) {
  const g = geo.index ? geo.toNonIndexed() : geo
  g.rotateX(rx)
  g.rotateY(ry)
  g.rotateZ(rz)
  g.translate(x, y, z)
  const color = new T.Color(c),
    arr = new Float32Array(g.attributes.position.count * 3)
  for (let i = 0; i < arr.length; i += 3) color.toArray(arr, i)
  const motion = new Float32Array(arr.length)
  g.setAttribute('motion', new T.BufferAttribute(motion, 3))
  g.setAttribute('color', new T.BufferAttribute(arr, 3))
  g.deleteAttribute('uv')
  parts.push(g)
}
function animateParts(from, axis, weight) {
  for (const part of parts.slice(from)) {
    const { motion, position } = part.attributes
    for (let i = 0; i < motion.count; i++) motion.setComponent(i, axis, weight(position, i))
  }
}
function bake() {
  const m = new T.Mesh(mergeGeometries(parts), mat)
  parts = []
  m.castShadow = m.receiveShadow = true
  return m
}
function box(x, y, z, w, h, d, c, angle = 0) {
  shape(new T.BoxGeometry(w, h, d), c, x, y, z, 0, angle)
}
function cyl(x, y, z, r, h, c, n = 8, top = r) {
  shape(new T.CylinderGeometry(top, r, h, n), c, x, y, z)
}
function rock(x, y, z, r, c, h = 1) {
  shape(new T.DodecahedronGeometry(r).scale(1, h, 0.88), c, x, y, z, 0, r * 54)
}
function line(x, y, z, w, d, c, angle) {
  box(x, y, z, w, 0.012, d, c, angle)
}
function ring(radius, y, width, color, n = 6) {
  for (let i = 0; i < n; i++) {
    const a = ((i + 0.5) * 2 * Math.PI) / n,
      r = radius * Math.cos(Math.PI / n)
    line(
      Math.sin(a) * r,
      y,
      Math.cos(a) * r,
      radius * 2 * Math.sin(Math.PI / n) + width,
      width,
      color,
      a,
    )
  }
}
function tree(x, z, h) {
  const start = parts.length
  cyl(x, h * 0.22, z, h * 0.07, h * 0.44, 0x67422a, 5)
  const c = [0x377535, 0x4c943e, 0x759f31, 0x23684b][Math.floor(rnd() * 4)]
  if (rnd() < 0.48) {
    cyl(x, h * 0.55, z, h * 0.33, h * 0.78, c, 7, 0)
    cyl(x, h * 0.76, z, h * 0.26, h * 0.62, 0x529846, 7, 0)
  } else {
    rock(x, h * 0.59, z, 0.35 * h, c, 1.2)
    rock(x - 0.07 * h, h * 0.74, z, 0.28 * h, 0x8eaf3b)
  }
  animateParts(start, 1, (p, i) => p.getY(i))
}
function die(n, k) {
  shape(new RoundedBoxGeometry(0.57, 0.076, 0.57, 3, 0.038), 0x9e7348, 0, 0.039, 0)
  shape(new RoundedBoxGeometry(0.55, 0.084, 0.55, 3, 0.04), 0xfff1cd, 0, 0.06, 0)
  const pts = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]][n]
  for (const i of pts)
    cyl(
      ((i % 3) - 1) * 0.15,
      0.104,
      (Math.floor(i / 3) - 1) * 0.15,
      0.055,
      0.009,
      k === 2 ? 0x15506b : 0x513428,
      12,
    )
}
function terrain(c, full, lit, mini = false) {
  const k = c.k
  seed = (c.i + 1) * 327
  cyl(0, -0.52, 0, 0.95, 0.12, 0x301822, 6, 0.982)
  cyl(0, -0.452, 0, 0.982, 0.038, 0xd19343, 6, 0.976)
  cyl(0, -0.34, 0, 0.976, 0.2, 0x63301c, 6, 0.97)
  cyl(0, -0.235, 0, 0.97, 0.034, 0xe9aa55, 6)
  cyl(0, -0.13, 0, 0.974, 0.19, 0x9a5936, 6, 0.986)
  cyl(0, -0.041, 0, 0.986, 0.055, lit ? 0xffd35a : 0xf9de9d, 6, 0.96)
  cyl(0, -0.013, 0, 0.96, 0.035, colors[k], 6, 0.939)
  if (k === 2) animateParts(parts.length - 1, 2, () => -1)
  ring(0.89, 0.008, lit ? 0.048 : 0.024, lit ? 0xffe769 : 0xffe7a6)
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3
    cyl(0.842 * Math.sin(a), 0.018, 0.842 * Math.cos(a), 0.025, 0.017, lit ? 0xffe771 : cream, 6)
  }
  if (mini) return
  for (let j = 0; j < 29; j++) {
    const a = rnd() * 6.28,
      r = 0.43 + rnd() * 0.34,
      x = Math.sin(a) * r,
      z = Math.cos(a) * r
    if (k === 2) line(x, 0.016, z, rnd() * 0.2 + 0.04, 0.024, j % 3 ? 0x97e5e7 : 0x278ba9, 0)
    else if (k === 1 || j % 4 === 0)
      rock(x, 0.021, z, rnd() * 0.055 + 0.012, j % 2 ? 0xffe4a0 : 0x897557, 0.63)
    else
      line(
        x,
        0.014,
        z,
        0.022,
        0.03 + rnd() * 0.09,
        j % 3 === 0 ? 0xfaf295 : [0x337543, 0, 0, 0x79a83b, 0xcd985d, 0xdead34][k],
        rnd() * 3,
      )
  }
  const side = rnd() > 0.5 ? -1 : 1
  if (k === 1) {
    for (let j = 0; j < 4; j++)
      rock(
        side * (0.54 - rnd() * 0.32),
        0.06,
        -0.41 + rnd() * 0.12,
        0.11 + rnd() * 0.14,
        j % 2 ? 0x747b89 : 0x656679,
        1.32,
      )
  } else if (k !== 2) {
    if (!full || k === 0) {
      tree(0.51 * side, -0.28, 0.38 + rnd() * 0.36)
      tree(0.31 * side, -0.49, 0.28 + rnd() * 0.28)
    }
    for (let j = 0; j < 3; j++)
      rock(-side * (0.58 - j * 0.08), 0.04, 0.12 + j * 0.085, 0.09, [0x6b9132, 0x89ab44, 0x5f8738][j])
  }
  if (k === 3) {
    for (let i = 0; i < 4; i++)
      cyl(-0.24 + i * 0.16, 0.093, 0.685 - Math.abs(i - 1.5) * 0.07, 0.027, 0.19, 0x865330, 5)
    box(0, 0.12, 0.616, 0.55, 0.036, 0.033, 0xffd587)
  }
  if (k === 5 || k === 3) {
    for (let j = 0; j < 7; j++) {
      const x = side * (0.43 + rnd() * 0.21),
        z = 0.11 + rnd() * 0.27
      cyl(x, 0.059, z, 0.012, 0.095, 0x35672c, 4)
      rock(x, 0.112, z, 0.039, j % 2 ? 0xfffbcd : 0xe65236)
    }
  }
  if (!full) die(c.d, k)
}
function flag(x, y, z) {
  cyl(x, y + 0.13, z, 0.016, 0.4, dark)
  cyl(x, y + 0.35, z, 0.034, 0.067, gold, 6, 0)
  const start = parts.length
  for (let i = 0; i < 10; i++) {
    const a = 0.042 * i
    shape(
      new T.BoxGeometry(0.043, 0.192 - i * 0.004, 0.025),
      i === 3 || i === 9 ? gold : red,
      x + a + 0.021,
      y + 0.235 - 0.055 * Math.sin(a * 7),
      z,
    )
  }
  animateParts(start, 0, (p, i) => (p.getX(i) - x) * 2.5)
}
function tower(x, z, h, r, c, banner = false) {
  cyl(x, h / 2, z, r, h, cream, 12)
  cyl(x, h - 0.06, z, r * 1.1, 0.08, 0xba8854, 12)
  cyl(x, h + r * 0.93, z, r * 1.31, r * 2, c, 12, 0.02)
  cyl(x, h + r * 2, z, 0.036, 0.095, gold)
  cyl(x, 0.065, z, r * 1.065, 0.13, 0xc7965f, 12)
  for (let k = 0; k < 3; k++)
    cyl(x, h + r * (0.09 + 0.48 * k), z, r * (1.27 - 0.316 * k), r * 0.085, k === 0 ? 0x662e27 : c, 12)
  for (const j of [-1, 0, 1]) {
    const a = j * 0.91
    box(x + Math.sin(a) * r, h * 0.68, z + Math.cos(a) * r, 0.054, 0.145, 0.026, dark, a)
  }

  if (banner) flag(x, h + r * 2, z)
}
function house(x, z, w, h, d, c) {
  box(x, h / 2, z, w, h, d, cream)
  box(x, 0.08, z, w + 0.03, 0.14, d + 0.025, 0xad7448)
  for (const side of [-1, 1]) {
    box(x + side * (w / 2 - 0.024), h / 2, z, 0.05, h, d + 0.013, dark)
    shape(
      new T.BoxGeometry(w * 0.72, 0.07, d + 0.12),
      c,
      x + (side * w) / 4,
      h + w * 0.16,
      z,
      0,
      0,
      -side * 0.64,
    )
  }
  shape(
    new T.CylinderGeometry(w * 0.48, w * 0.48, d, 3).scale(1, 0.999, 0.79),
    cream,
    x,
    h,
    z,
    Math.PI / 2,
  )
  box(x, 0.19, z + d * 0.5, 0.16, 0.35, 0.04, dark)
  for (const side of [-1, 1]) box(x + side * w * 0.29, h * 0.7, z + d * 0.5, 0.08, 0.11, 0.033, blue)
}
function model(t, scale = 1) {
  const startIndex = parts.length
  seed = 77
  const v = t.v
  switch (t.k) {
    case 0:
      house(0, 0, 0.84, 0.65, 0.65, blue)
      tower(-0.12, -0.19, 1.17, 0.26, blue, true)
      tower(0.36, -0.15, 0.79, 0.18, red)
      tower(-0.42, 0.21, 0.63, 0.18, red)
      tower(0.39, 0.26, 0.58, 0.17, blue)
      box(0, 0.17, 0.41, 0.63, 0.34, 0.14, cream)
      for (let i = -2; i <= 2; i++) box(i * 0.13, 0.38, 0.41, 0.08, 0.12, 0.14, cream)
      box(0, 0.155, 0.49, 0.21, 0.31, 0.03, 0x643422)
      for (let i = -1; i <= 1; i++) box(i * 0.055, 0.142, 0.51, 0.013, 0.287, 0.013, 0xb47b45)
      for (const x of [-0.245, 0.245]) {
        box(x, 0.48, 0.34, 0.092, 0.26, 0.022, red)
        box(x, 0.51, 0.355, 0.044, 0.06, 0.012, gold)
      }
      break
    case 1:
      for (let j = 0; j < 9; j++)
        rock(
          rnd() - 0.5,
          0.21,
          rnd() * 0.46 - 0.32,
          0.25 + rnd() * 0.22,
          j % 2 ? 0x686979 : 0x848591,
          1.48,
        )
      box(0, 0.26, 0.32, 0.54, 0.52, 0.18, 0x251e25)
      for (const s of [-1, 1]) box(0.28 * s, 0.29, 0.4, 0.1, 0.59, 0.14, 0x8c522a)
      box(0, 0.57, 0.42, 0.76, 0.11, 0.18, 0xd68c41)
      break
    case 2:
      cyl(0, 0.17, 0, 0.33, 0.27, 0x753020, 8, 0.56)
      cyl(0, 0.32, 0, 0.56, 0.08, 0x8d4727, 8, 0.58)
      cyl(0, 0.36, 0, 0.58, 0.06, 0xffbc51)
      cyl(0, 0.74, 0, 0.036, 1.1, dark)
      flag(0, 1.12, 0)
      for (const s of [-1, 1]) {
        const geo = new T.PlaneGeometry(0.42, 0.67, 5, 5),
          pos = geo.attributes.position
        for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin((pos.getY(i) + 0.335) * 4.69) * 0.14)
        geo.computeVertexNormals()
        shape(geo, s < 0 ? 0xfff4d3 : 0xffda99, s * 0.24, 0.8 + s * 0.07, 0, -0.28, s * 0.3)
        box(s * 0.24, 0.54 + s * 0.07, 0.1, 0.44, 0.033, 0.033, red)
      }
      break
    case 3:
      for (let j = 0; j < t.n; j++) {
        const a = (j * 6.283) / t.n,
          x = Math.cos(a) * 0.41,
          z = Math.sin(a) * 0.37
        rock(x, 0.28, z, 0.23, [0xfff1ce, 0xf39f92, 0xfff6de, 0xb48349][v])
        rock(x + 0.13, 0.33, z + 0.12, 0.118, v === 1 ? 0xd87d71 : dark)
        for (const s of [-1, 1]) {
          box(x + 0.115 * s, 0.116, z, 0.06, 0.23, 0.067, dark)
          if (v === 3) cyl(x + 0.13 + 0.063 * s, 0.46, z + 0.13, 0.04, 0.17, cream, 5, 0)
        }
        if (!v) rock(x - 0.06, 0.4, z, 0.12, dark)
      }
      break
    case 4:
      if (v === 1) {
        box(0, 0.45, 0, 0.53, 0.9, 0.53, cream)
        box(0, 0.62, 0.27, 0.1, 0.19, 0.05, dark)
        box(0, 0.91, 0, 0.7, 0.16, 0.7, blue)
        for (let x = -1; x <= 1; x++)
          for (let z = -1; z <= 1; z++)
            if (x * z || x + z === 0) box(x * 0.27, 1, z * 0.27, 0.14, 0.16, 0.14, blue)
      } else if (v === 4 || v === 6) {
        box(0, 0.17, 0, 1, 0.31, 0.68, 0xac6636)
        for (let j = -2; j <= 2; j++) {
          box(j * 0.19, 0.52, 0.3, 0.077, 0.6, 0.07, v === 6 ? cream : dark)
          shape(
            new T.BoxGeometry(0.2, 0.09, 0.89),
            v === 6 ? blue : j % 2 ? cream : red,
            j * 0.19,
            0.81,
            0,
            0.24,
          )
        }
      } else {
        house(0, 0, 0.83, 0.59, 0.76, v === 3 ? blue : red)
        if (v === 3 || v === 7) tower(-0.28, 0.21, 0.88, 0.18, v === 3 ? blue : red, v === 7)
        if (v === 2)
          for (let j = 0; j < 3; j++)
            shape(
              new T.CylinderGeometry(0.092, 0.092, 0.5, 8),
              0xa76735,
              -0.4 + j * 0.16,
              0.1,
              0.35,
              Math.PI / 2,
            )
        if (v === 0) box(0.36, 0.16, 0.36, 0.28, 0.32, 0.28, 0x93572c)
        if (v === 5) box(0.24, 0.83, -0.19, 0.15, 0.4, 0.16, cream)
      }
      break
    case 5:
      house(0, 0, 0.77, 0.73, 0.62, 0xa94020)
      tower(0.27, 0.24, 0.88, 0.18, gold)
      box(0, 1.05, 0, 0.05, 0.4, 0.05, dark)
      box(0, 1.14, 0, 0.22, 0.045, 0.05, dark)
  }
  if (t.k === 2) animateParts(startIndex, 2, () => 1)
  if (t.k === 0) {
    for (let i = -1; i <= 1; i++) {
      box(i * 0.14, 0.78, -0.02, 0.058, 0.115, 0.04, blue)
      line(i * 0.15, 0.025, 0.64, 0.134, 0.235, 0xffd397, 0)
    }
  }
  for (let i = startIndex; i < parts.length; i++) parts[i].scale(scale, scale, scale)
}
export function scene(host, pick, hover) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true })
  const gl = renderer.getContext()
  const debug = gl.getExtension('WEBGL_debug_renderer_info')
  const software = debug && /swiftshader|llvmpipe/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))
  const view = renderer.domElement
  const marker = document.createElement('button')
  marker.className = 'board-marker'
  marker.hidden = true
  marker.setAttribute('aria-label', '选择教学目标格')
  marker.onclick = () => pick(target)
  let target
  function mark(i) {
    target = i
    marker.hidden = i == null
    if (marker.hidden) return
    const c = cells[i]
    const v = new T.Vector3(c.x, levels[c.k] + (c.k === 0 ? 1 : 0.3), c.z).project(camera)
    marker.style.left = (v.x + 1) * 50 + '%'
    marker.style.top = (1 - v.y) * 50 + '%'
  }
  host.append(view, marker)
  const world = new T.Scene()
  let camera = new T.OrthographicCamera(-5.62, 5.62, 6, -6, 0.1, 80)
  world.add(new T.HemisphereLight(0xfffaff, 0xffe1d1, 1.0))
  const sun = new T.DirectionalLight(0xfff2de, 2.6)
  sun.position.set(-8, 10, 5)
  sun.castShadow = true
  sun.shadow.mapSize.setScalar(software ? 1024 : 2048)
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 30 })
  sun.shadow.normalBias = 0.015
  sun.shadow.bias = -0.0002
  world.add(sun)
  renderer.shadowMap.type = T.PCFSoftShadowMap
  const thumbnails = new Map()
  renderer.setSize(176, 188)
  camera.position.set(2, 6, 10)
  camera.lookAt(0, 0.22, 0)
  camera.zoom = 4.4
  camera.updateProjectionMatrix()
  function icon(t) {
    const key = [t.k, t.k === 3 || t.k === 4 ? t.v : '', t.n].join()
    if (!thumbnails.has(key)) {
      terrain({ ...t, i: 0 }, true, false, true)
      model(t)
      const mesh = bake()
      world.add(mesh)
      renderer.render(world, camera)
      thumbnails.set(key, view.toDataURL())
      world.remove(mesh)
      mesh.geometry.dispose()
    }
    return thumbnails.get(key)
  }
  for (let k = 0; k < 6; k++)
    for (let v = 0; v < [1, 1, 1, 4, 8, 1][k]; v++)
      for (let n = 2; n <= (k === 3 ? 4 : 2); n++) icon({ k, v, n: k === 3 ? n : undefined })
  camera = new T.PerspectiveCamera(23, 1, 0.2, 80)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  const edge = new T.DirectionalLight(0xffce85, 1.08)
  edge.position.set(3, 3, -6)
  world.add(edge)
  mat.needsUpdate = true
  sun.shadow.camera.updateProjectionMatrix()
  renderer.setPixelRatio(software ? 1 : Math.min(Math.max(1.5, devicePixelRatio), 2))
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const live = !software && !reduced
  const meshes = [],
    marks = []
  const restingAngle = -0.105,
    restingPitch = 0.757
  let angle = restingAngle,
    pitch = restingPitch,
    zoom = 1,
    down,
    over = -1,
    frame,
    last = 0
  const levels = [0.102, 0.2, -0.095, 0.053, 0.014, 0.075]
  const flash = new T.Mesh(
    new T.RingGeometry(0.91, 1, 6, 1, Math.PI / 6),
    new T.MeshBasicMaterial({
      color: 0xffed78,
      transparent: true,
      side: T.DoubleSide,
      depthWrite: false,
    }),
  )
  flash.rotation.x = -Math.PI / 2
  flash.visible = false
  world.add(flash)
  const sparks = new T.InstancedMesh(
    new T.OctahedronGeometry(0.05),
    new T.MeshBasicMaterial({ color: 0xffdf68 }),
    26,
  )
  sparks.visible = false
  sparks.frustumCulled = false
  world.add(sparks)
  const dummy = new T.Object3D()
  let impact = null
  function draw() {
    renderer.shadowMap.needsUpdate = true
    renderer.render(world, camera)
  }
  function resize() {
    const w = host.clientWidth,
      h = host.clientHeight
    if (!w || !h) return
    const distance = 26
    camera.aspect = w / h
    const span = Math.max(6.58 / camera.aspect, 5.08, 5.96 * Math.sin(pitch))
    camera.fov = (2 * Math.atan(span / distance) * 180) / Math.PI
    camera.zoom = zoom
    camera.position.set(
      distance * Math.cos(pitch) * Math.sin(angle),
      distance * Math.sin(pitch),
      distance * Math.cos(pitch) * Math.cos(angle),
    )
    camera.lookAt(0, 0, 0.5)
    camera.updateProjectionMatrix()
    draw()
    mark(target)
  }
  new ResizeObserver(() => {
    renderer.setSize(host.clientWidth, host.clientHeight)
    resize()
  }).observe(host)
  function update(board, setup, highlight, drop) {
    let changed = false
    const time = performance.now()
    for (const a of cells) {
      const site = setup && !a.k,
        t = board[a.i],
        lit = site || highlight.includes(a.i)
      const sig = JSON.stringify([site, t, lit])
      if (marks[a.i] === sig) continue
      changed = true
      marks[a.i] = sig
      let m = meshes[a.i]
      const intro = !m
      if (m) {
        world.remove(m)
        m.geometry.dispose()
      }
      terrain(a, site || t, lit)
      if (lit) {
        ring(0.972, 0.052, 0.063, 0xffed62)
        ring(0.82, 0.032, 0.023, 0xfff8bc)
      }
      if (site || t) model(t || { k: 0 }, site ? 0.97 : t.k === 0 ? 0.82 : 0.93)
      m = bake()
      const y = levels[a.k] + (lit ? 0.115 : 0)
      m.position.set(a.x, y, a.z)
      m.userData = {
        id: a.i,
        y,
        lit,
        born: live && intro ? time + (a.z + 4.5) * 39 + Math.abs(a.x) * 23 : null,
      }
      meshes[a.i] = m
      world.add(m)
    }
    if (drop != null && !reduced) {
      impact = { id: drop, time }
    }
    if (changed || drop != null) {
      renderer.shadowMap.needsUpdate = true
      if (!live || !frame) animate(time)
    }
  }
  // Stagger the opening, then use a short free fall and damped bounce for placements.
  function animate(now) {
    frame = null
    if (live) frame = requestAnimationFrame(animate)
    if (live && (document.hidden || now - last < 30)) return
    last = now
    tide.value = now * 0.001
    const elapsed = impact ? (now - impact.time) / 1000 : 10
    for (const m of meshes) {
      const { id, y, born, lit } = m.userData
      const start = born === null ? 1 : T.MathUtils.clamp((now - born) / 520, 0, 1)
      const fall = impact?.id === id && live ? elapsed : 10
      const hoverHeight = id === over ? 0.155 : 0
      m.userData.hover = T.MathUtils.lerp(m.userData.hover || 0, hoverHeight, 0.26)
      const pulse = live && lit ? 0.038 * Math.sin(now * 0.003 + id) : 0
      const bounce =
        fall < 0.38
          ? 1.42 * (1 - (fall / 0.38) ** 2)
          : 0.16 * Math.abs(Math.sin((fall - 0.38) * 19)) * Math.exp(-8 * (fall - 0.38))
      m.position.y = y + m.userData.hover + pulse + bounce - 1.25 * (1 - start) ** 3
      m.scale.setScalar(1 - 0.75 * (1 - start) ** 3)
      m.rotation.y = fall < 0.38 ? 0.36 * (1 - fall / 0.38) : 0
      if (start < 1 || fall < 0.85 || Math.abs(m.userData.hover - hoverHeight) > 0.004)
        renderer.shadowMap.needsUpdate = true
    }
    flash.visible = sparks.visible = false
    if (impact) {
      const m = meshes[impact.id],
        t = (elapsed - (live ? 0.38 : 0)) / 0.92
      if (t >= 0 && t < 1) {
        flash.visible = sparks.visible = true
        flash.position.copy(m.position)
        flash.position.y += 0.16
        flash.scale.setScalar(0.76 + 0.53 * t)
        flash.material.opacity = 1 - t * t
        for (let i = 0; i < sparks.count; i++) {
          const a = i * 2.4,
            d = 0.46 + t * (0.7 + (i % 4) * 0.19)
          dummy.position.copy(m.position)
          dummy.position.x += Math.cos(a) * d
          dummy.position.z += Math.sin(a) * d
          dummy.position.y += 0.16 + (2.6 + (i % 5) * 0.55) * t - 4 * t * t
          dummy.scale.setScalar((1 - t) * 1.35)
          dummy.rotation.set(t * 8, a, t * 5)
          dummy.updateMatrix()
          sparks.setMatrixAt(i, dummy.matrix)
        }
        sparks.instanceMatrix.needsUpdate = true
      }
      if (t >= 1) impact = null
      else if (!live) frame = requestAnimationFrame(animate)
    }
    renderer.render(world, camera)
  }
  const ray = new T.Raycaster()
  function hit(e) {
    const r = view.getBoundingClientRect()
    ray.setFromCamera(
      { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: 1 - ((e.clientY - r.top) / r.height) * 2 },
      camera,
    )
    return ray.intersectObjects(meshes)[0]?.object.userData.id ?? -1
  }
  view.onpointerdown = (e) => {
    down = [e.clientX, e.clientY, angle, pitch]
    view.setPointerCapture(e.pointerId)
  }
  function point(i, e) {
    if (live) over = i
    hover(i, e)
  }
  view.onpointermove = (e) => {
    if (down) {
      const x = e.clientX - down[0],
        y = e.clientY - down[1]
      if (Math.hypot(x, y) > 5 || down[4]) {
        down[4] = true
        angle = down[2] - x * 0.008
        pitch = T.MathUtils.clamp(down[3] + y * 0.005, 0.47, 1.5)
        hover(-1, e)
        resize()
      }
    } else point(hit(e), e)
  }
  view.onpointerleave = (e) => point(-1, e)
  view.onpointercancel = () => (down = null)
  view.onpointerup = (e) => {
    if (down && !down[4]) pick(hit(e))
    down = null
  }
  const change = (d) => {
    if (!d) {
      angle = restingAngle
      zoom = 1
      pitch = restingPitch
    } else zoom = T.MathUtils.clamp(zoom + d, 0.72, 1.45)
    resize()
  }
  view.onwheel = (e) => {
    e.preventDefault()
    change(e.deltaY > 0 ? -0.06 : 0.06)
  }
  return { update, icon, change, mark }
}
