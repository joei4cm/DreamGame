import * as T from 'three'
import { group, mesh, box, rod, line, bake, ball } from './forms.js'
import { road } from './story.js'
import { clamp } from './journey.js'
const { sin, cos, abs } = Math
const rgb = (c) => new T.Color(c)
function seed(n) {
  return () => (n = (Math.imul(1664525, n) + 1013904223) >>> 0) / 4294967296
}
function grain() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 512
  const ctx = canvas.getContext('2d'),
    r = seed(812)
  for (let j = 0; j < 7; j++) {
    const k = 2 ** (j + 3),
      surface = document.createElement('canvas')
    surface.width = surface.height = k
    const p = surface.getContext('2d'),
      data = p.createImageData(k, k)
    for (let i = 0; i < k * k; i++) {
      const v = r() * 255
      data.data.set([v, v, v, 255], 4 * i)
    }
    p.putImageData(data, 0, 0)
    ctx.globalAlpha = 1 / (j + 1) ** 0.72
    ctx.drawImage(surface, 0, 0, 512, 512)
  }
  const tex = new T.CanvasTexture(canvas)
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.userData.keep = true
  return tex
}
const noise = grain()
export const palette = {
  夕照: [0x285178, 0xffd599, 0xf4be88, 0xffd194, 2.45],
  晴光: [0x12508a, 0xfff8df, 0xa8c7d4, 0xffedbb, 2.16],
  暮色: [0x241f51, 0xff9e71, 0x997188, 0xffb570, 1.89],
  夜雾: [0x080d21, 0x537296, 0x263956, 0xbadfff, 1.1],
  雨幕: [0x192943, 0xaebec9, 0x708394, 0xcdf1ff, 1.2],
  风暴: [0x120f24, 0xaf695e, 0x593f52, 0xff9279, 1.43],
  晨辉: [0x1777a7, 0xfff7ca, 0xffdfae, 0xffebb3, 2.84],
}
export function sky(scene) {
  const u = {
    time: { value: 0 },
    grain: { value: noise },
    topColor: { value: rgb(0) },
    bottom: { value: rgb(0) },
    sun: { value: rgb(0) },
  }
  const dome = new T.Mesh(
    new T.SphereGeometry(395, 48, 24),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: u,
      vertexShader:
        'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 v;uniform sampler2D grain;uniform vec3 topColor,bottom,sun;uniform float time;
  void main(){
   vec3 d=normalize(v);float y=max(d.y,0.);
   vec2 uv=d.xz/(y+.062)*.088+time*.0017;
   float g=texture2D(grain,uv).r*.8+texture2D(grain,uv*3.).r*.2;
   float r=distance(d,normalize(vec3(.41,.31,-1.)));
   vec3 col=mix(bottom,topColor,smoothstep(-.05,.69,y));
   col=mix(col,mix(bottom*.66,bottom*1.35+vec3(.03),smoothstep(.48,.7,g)),smoothstep(.49,.62,g)*smoothstep(.01,.18,y)*.91);
   col+=sun*(.025/(.002+r*r)+.27*exp(-r*3.)+(1.-smoothstep(.039,.045,r)));
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
  }`,
    }),
  )
  dome.renderOrder = -2
  scene.add(dome)
  const light = new T.DirectionalLight(0xffffff, 2.2)
  light.castShadow = true
  Object.assign(light.shadow.camera, { left: -24, right: 24, bottom: -24, top: 24, near: 2, far: 103 })
  light.shadow.mapSize.set(1536, 1536)
  light.shadow.normalBias = 0.038
  light.shadow.bias = -0.00025
  const fill = new T.HemisphereLight(0xddeeff, 0xae8053, 1.4)
  scene.add(light, light.target, fill)
  scene.fog = new T.FogExp2(0xffd699, 0.009)
  return (cam, t, weather, flash) => {
    const [a, b, c, d, e] = palette[weather],
      v = t === 0 ? 1 : 0.047
    u.time.value = t
    u.topColor.value.lerp(rgb(a), v)
    u.bottom.value.lerp(rgb(b), v)
    u.sun.value.lerp(rgb(d), v)
    dome.position.copy(cam.position)
    scene.fog.color.lerp(rgb(c), v)
    scene.fog.density += ((e < 1.6 ? 0.016 : 0.0081) - scene.fog.density) * v
    light.color.lerp(rgb(d), v)
    light.intensity += (e - light.intensity) * v
    fill.intensity = e * 0.59 + 0.22 + flash
    light.position.copy(cam.position).add(new T.Vector3(28, 36, -26))
    light.target.position.copy(cam.position)
  }
}
export function path(c, d) {
  return c === 5 || c === 8 || c === 11 || (c === 3 && d > 69)
    ? 0
    : 3.5 * sin(0.094 * d) + 1.7 * sin(0.192 * d)
}
export function ground(c, x, d) {
  const h = abs(x),
    a = sin(x * 0.23 + d * 0.28) * 0.255 + cos(d * 0.13) * 0.34 + sin(x * 0.71 + d * 0.8) * 0.048
  const mound =
    clamp((h - 10) / 22, 0, 1) * (5 + sin(d * 0.19) * 4 + cos(x * 0.73) * 1.72 + sin(d * 0.44 + x * 0.22))
  if (c === 8 || c === 6) return a * 0.12 + mound
  if (c === 11)
    return mound + 0.22 * a + 0.27 * Math.max(d - 67, 0) - 1.29 * clamp((18 - abs(d - 52)) / 6, 0, 1)
  if (c === 0 && abs(d - 52) < 17) return a * 0.32 + mound - 0.62 * clamp((17 - abs(d - 52)) / 6, 0, 1)
  if (c === 5) return a + mound - clamp((h - 5) / 4, 0, 1) * 2
  return (
    a +
    mound +
    (c === 3 ? 0.23 * d : c === 9 ? 0.119 * d : c === 2 ? 5 * Math.exp(-(((d - 27) / 12) ** 2)) : 0)
  )
}
function terrain(root, c, r, lite) {
  const dry = [4, 5, 8].includes(c),
    grass = rgb(dry ? 0x604642 : c === 10 ? 0x55616e : c === 0 ? 0x868136 : 0x69913d)
  const plane = new T.PlaneGeometry(138, 202, lite ? 102 : 188, lite ? 140 : 240)
  plane.rotateX(-Math.PI / 2)
  plane.translate(0, 0, -52)
  const pos = plane.attributes.position,
    colors = []
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      d = -pos.getZ(i)
    const y = ground(c, x, d),
      road = abs(x - path(c, d)) < 2.45 + sin(d * 0.57) * 0.43 + r() * 0.84
    pos.setY(i, y)
    const col = road ? rgb(dry ? 0x8f6e58 : 0xbe9a65) : abs(x) > 16 && y > 4 ? rgb(0x696455) : grass.clone()
    col.multiplyScalar(0.95 + 0.15 * sin(x * 0.78 + d * 0.21) + 0.13 * cos(d * 0.69 - x * 0.4) + r() * 0.24)
    colors.push(col.r, col.g, col.b)
  }
  plane.computeVertexNormals()
  plane.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  const tex = noise.clone()
  tex.repeat.set(16, 25)
  const material = new T.MeshStandardMaterial({ vertexColors: true, map: tex, roughness: 1 })
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <map_fragment>',
      '#include <map_fragment>\ndiffuseColor.rgb *= pow(texture2D(map,vMapUv*4.5).rgb,vec3(1.35))*5.;',
    )
  }
  const o = new T.Mesh(plane, material)
  o.receiveShadow = true
  root.add(o)
  // Ring of folded mountain ridges, with glacial snow at altitude.
  for (let k = 0; k < 2; k++) {
    const g = new T.PlaneGeometry(1, 1, 260, 23),
      p = g.attributes.position,
      cols = []
    for (let i = 0; i < p.count; i++) {
      const a = ((i % 261) * Math.PI) / 130,
        low = Math.floor(i / 261) / 23
      const range = (k ? 155 : 109) + 22 * sin(a * 6) + low * 43 + Math.sin(a * 35) * 4 + r() * 2
      const summit = 39 + 23 * k + sin(a * 7 + 2 * k) * 19 + 10 * cos(a * 16) + 5 * sin(a * 49) + r() * 4
      const y = summit * (1 - low) - low * 27
      p.setXYZ(i, sin(a) * range, y, -cos(a) * range - 51)
      const col = rgb(y > 42 + r() * 10 ? 0xe8faff : y > 22 ? 0x66778b : 0x334754).multiplyScalar(
        0.54 + r() * 0.57,
      )
      cols.push(col.r, col.g, col.b)
    }
    g.setAttribute('color', new T.Float32BufferAttribute(cols, 3))
    g.computeVertexNormals()
    root.add(
      new T.Mesh(
        g,
        new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true, flatShading: true }),
      ),
    )
  }
}
function tower(p, x, y, z, h, r, pale = false) {
  const rock = pale ? 0xffeab4 : 0x857365,
    roof = pale ? 0xd49836 : 0x283647
  rod(p, rock, x, y + h * 0.5 - 4, z, r, h + 8)
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3
    const x0 = x + Math.sin(angle) * r,
      z0 = z + Math.cos(angle) * r
    box(p, pale ? 0xe8c281 : 0x635246, x0, y + 0.5 * h, z0, 0.24, h + 0.5, 0.24)
    mesh(p, 'cone', pale ? 0xffcd66 : 0x413937, x0, y + h + 1, z0, 0.26, 2.56)
    if (pale) {
      box(
        p,
        0x847261,
        x + r * sin(angle + 0.25),
        y + h * 0.64,
        z + r * cos(angle + 0.25),
        0.52,
        h * 0.38,
        0.38,
      )
      for (let j = 0; j < 4; j++)
        box(
          p,
          0xffedac,
          x + r * sin(angle + 0.25),
          y + h * (0.5 + j * 0.08),
          z + r * cos(angle + 0.25),
          0.54,
          0.87,
          0.418,
        )
    }
  }
  for (const j of [0.18, 0.72, 0.93, 1])
    rod(p, pale ? 0xe3bc6f : 0x50473e, x, y + j * h, z, r * 1.094, 0.32)
  mesh(p, 'cone', roof, x, y + h + r * 1.15, z, r * 1.24, r * 2.53)
  rod(p, 0xffc054, x, y + h + r * 2.55, z, 0.064, r * 0.83)
  for (let j = 0; j < 8; j++) {
    const a = (Math.PI * j) / 4
    box(p, rock, x + cos(a) * r, y + h, z + r * sin(a), 0.55, 0.97, 0.56)
    for (const f of [0.83, 0.53])
      box(p, 0xffc15e, x + cos(a) * r, y + h * f, z + r * sin(a), 0.38, 1.19, 0.27).rotation.y = -a
  }
}
function arch(p, stone, metal) {
  for (const j of [-1, 1]) {
    box(p, stone, 3.05 * j, 2.05, 0, 1.2, 5.3, 1.56)
    for (let a = 0; a < 6; a++) box(p, metal, 3.05 * j, 0.83 * a, 0, 1.31, 0.09, 1.72)
    box(p, stone, 3.05 * j, 5.26, 0, 1.36, 1.04, 1.61)
    mesh(p, 'cone', metal, 3.05 * j, 6.5, 0, 0.81, 1.68)
  }
  for (let a = 0; a <= 16; a++) {
    const t = (Math.PI * a) / 16
    box(p, a === 8 ? metal : stone, 3 * cos(t), 4.4 + 3 * sin(t), 0, 0.69, 1.16, 1.52).rotation.z =
      t + Math.PI * 0.5
  }
}
function house(p, r, bazaar) {
  const h = 3.4 + r() * 3.5,
    w = 5 + r() * 3
  box(p, 0xd3ad7a, 0, h / 2 - 0.42, 0, w, h + 0.84, 5)
  for (const j of [-1, 1]) {
    box(p, 0x833e2a, j * w * 0.25, h + 0.81, 0, w * 0.68, 0.273, 5.9).rotation.z = -0.59 * j
    for (let i = -1; i <= 1; i++) {
      box(p, 0x47322a, i * w * 0.485, h * 0.5, 2.5 * j, 0.24, h, 0.2)
      box(p, 0x4b362e, 0, h * 0.5 + i * h * 0.476, 2.5 * j, w, 0.18, 0.2)
    }
    box(p, 0xffc361, w * j * 0.238, h * 0.742, 2.53, 1.13, 1.36, 0.16)
    box(p, 0x342a27, w * j * 0.238, h * 0.742, 2.64, 0.098, 1.36, 0.14)
    box(p, 0x342a27, w * j * 0.238, h * 0.742, 2.64, 1.13, 0.112, 0.14)
  }
  box(p, 0x452824, 0, 1.13, 2.536, 1.27, 2.26, 0.126)
  box(p, 0x675245, w * 0.27, h + 1.74, -1, 0.88, 2.54, 0.84)
  for (let j = 0; j < 11; j++) {
    box(p, j % 2 ? 0x773628 : 0x673427, 0, h + 1.73, j * 0.55 - 2.75, 0.35, 0.218, 0.56)
    box(p, 0x634331, 0, (h * (j + 0.5)) / 11 - 1.21, 2.524, w, 0.024, 0.032)
  }
  for (const i of [-1, 1]) {
    box(p, 0x4f352a, i * w * 0.24, h * 0.742 - 0.73, 2.64, 1.68, 0.114, 0.328)
    for (const k of [-1, 1])
      box(p, 0x693821, i * w * 0.24 + k * 0.741, h * 0.742, 2.599, 0.268, 1.38, 0.142)
    box(p, 0x4f352a, i * w * 0.24, h * 0.742 + 0.1, 2.638, 1.22, 0.085, 0.113)
  }
  if (bazaar) {
    const paint = [0x972523, 0x166571, 0x775082][Math.floor(r() * 3)]
    for (let i = 0; i < 9; i++)
      box(p, i % 2 ? paint : 0xffd289, (i - 4) * 0.61, 2.94, 3.75, 0.625, 0.144, 2.78).rotation.x = 0.38
    box(p, 0x7d4c2a, 0, 0.594, 4.5, 5.25, 1.21, 1.11)
    for (const i of [-1, 1]) rod(p, 0x532811, i * 2.59, 1.35, 5, 0.065, 2.7)
    for (let i = 0; i < 24; i++)
      mesh(
        p,
        'rock',
        i < 13 ? 0xe57928 : 0x7e992b,
        i * 0.2 - 2.35,
        1.291 + r() * 0.15,
        4.6 + r() * 0.2,
        0.154,
      )
  }
}
function plants(root, c, r, block, lite) {
  const grove = group(root),
    dry = [4, 5, 8].includes(c)
  for (let i = 0; i < (lite ? 112 : 184); i++) {
    const side = r() > 0.5 ? 1 : -1,
      x = side * (9 + r() * 38),
      d = -17 + r() * 155,
      h = ground(c, x, d)
    if (Math.hypot(abs(x) - 11, d - (c === 8 ? 41 : 24 + (c % 4) * 8)) < 3) continue
    if (abs(x) < 19 && ([6, 8].includes(c) || road[c].steps.some((n) => Math.hypot(n.x - x, n.d - d) < 4)))
      continue
    if (c === 11 && abs(d - 52) < 20) continue
    if (i % 4 === 0 || dry) {
      mesh(
        grove,
        'rock',
        i % 2 ? 0x605c54 : 0x433f40,
        x,
        h - 0.45,
        -d,
        1 + r() * 2,
        1 + r() * (dry ? 9 : 4),
        1.7,
      ).rotation.z = r() * 0.52
      if (dry || i % 8 === 0) continue
    }
    if (abs(x) < 23) block.push([x, d, 0.63])
    const scale = 3 + r() * 8,
      top = group(grove, x, h - 0.58, -d)
    top.scale.setScalar(scale)
    line(top, 0x472f24, [0, 0, 0], [0.024, 0.82, 0], 0.046, 0.011)
    if (i % 3 && c !== 11) {
      for (let j = 0; j < 8; j++) {
        const col = [0x123935, 0x1c4941, 0x254f38, 0x315d36][j >> 1]
        const a = j * 2.83
        const o = mesh(top, 'cone', col, 0.01, 0.39 + j * 0.092, 0, 0.224 - j * 0.023, 0.41 - j * 0.027)
        o.rotation.set(0.13 * sin(a), a, 0.106 * cos(a))
        if (abs(x) < 26)
          for (let k = 0; k < 5; k++) {
            const delta = a + k * 1.257,
              f = 0.177 - j * 0.016
            line(
              top,
              k % 2 ? col : 0x274831,
              [0, 0.391 + j * 0.091, 0],
              [sin(delta) * f * 1.67, 0.203 + j * 0.098, cos(delta) * f * 1.67],
              f * 0.49,
              0.005,
              5,
            )
          }
      }
    } else
      for (let j = 0; j < 7; j++) {
        const angle = j * 2.39,
          b = [0.281 * sin(angle), 0.69 + r() * 0.24, 0.281 * cos(angle)]
        line(top, 0x593929, [0, 0.31, 0], b, 0.024, 0.008)
        mesh(
          top,
          'rock',
          c === 0 || c === 10
            ? [0xcf7524, 0x9b4520, 0xde9d32][j % 3]
            : [0x57782a, 0x789838, 0x416731][j % 3],
          ...b,
          0.238,
          0.224,
          0.276,
        )
      }
  }
  bake(grove)
  const t = group(root)
  for (let i = 0; i < (lite ? 426 : 1120); i++) {
    const x = r() * 40 - 20,
      d = r() * 118 - 6
    if (abs(x - path(c, d)) > 4 && i % 2) continue
    const k = r() ** 3 * 0.22 + 0.017
    mesh(t, 'rock', i % 2 ? 0x957d5e : 0x786044, x, ground(c, x, d), -d, k, k * 0.43, k * 0.72)
  }
  bake(t).castShadow = false
  if (dry) return
  const a = [],
    col = []
  for (let i = 0; i < (lite ? 2900 : 7200); i++) {
    const d = r() * 118 - 6,
      x = (r() - 0.5) * 36
    if (abs(x - path(c, d)) < 2.61 + r() * 0.8 || (c === 6 && abs(x) < 9)) continue
    const y = ground(c, x, d) - 0.064,
      k = r() * 0.38 + 0.1
    const color = rgb(i % 13 === 0 ? 0xfbce5e : i % 17 === 0 ? 0xffedd7 : c === 0 ? 0xb9a452 : 0x779443)
    for (let j = 0; j < 5; j++) {
      const f = x + r() * 0.35,
        z = -d + r() * 0.35
      a.push(f, y, z, f + 0.074, y, z + 0.04, f + r() * 0.32 - 0.1, y + k * (0.8 + r() * 0.8), z - 0.06)
      for (const n of [0.32, 0.49, 1.42]) col.push(color.r * n, color.g * n, color.b * n)
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(a, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(col, 3))
  g.computeVertexNormals()
  const mat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
  const o = new T.Mesh(g, mat)
  o.receiveShadow = true
  root.add(o)
}
export function scenery(root, c, lite) {
  const r = seed(872 + c * 3),
    city = group(root),
    block = []
  terrain(root, c, r, lite)
  plants(root, c, r, block, lite)
  const gold = 0xd6a54b,
    pale = 0xffefcb
  if ([0, 1, 6].includes(c)) {
    for (const j of [-1, 1])
      for (let i = 0; i < (c === 6 ? 14 : 6); i++) {
        const d = c === 6 ? i * 8 : i * 9 - 24,
          x = j * (c === 6 ? 14 : 17 + r() * 8)
        const o = group(city, x, ground(c, x, d), -d)
        o.rotation.y = -j * 1.57
        house(o, r, c === 6)
        block.push([x, d, 4.4])
      }
  }
  if (c === 6)
    for (let i = 0; i < 8; i++) {
      const d = i * 12
      line(city, 0x402a21, [-12, 6, -d], [12, 6, -d], 0.033)
      for (let j = 0; j < 22; j++)
        mesh(city, 'cone', [0xba2532, gold, 0x156678][j % 3], j - 10.5, 5.4, -d, 0.39, 1.17).rotation.z =
          Math.PI
    }
  const holy = [2, 3, 9, 11].includes(c),
    far = c === 0 ? -34 : 127
  for (let i = 0; i < (lite ? 18 : 32); i++) {
    const x = (r() - 0.5) * 74,
      h = ground(c, 0, far) - 4,
      rise = holy ? Math.max(1, 36 - abs(x)) : 2
    const d = far + (i % 5) * 7
    if (holy && abs(x) < 6) continue
    tower(city, x, h, -d, rise + 6 + r() * 17, 1.5 + r() * 2.86, holy)
  }
  if (holy) {
    const h = ground(c, 0, far)
    tower(city, 0, h, -far - 23, 62, 4, true)
    // High nave, transepts, flying buttresses and gilded rose window.
    const church = group(city, 0, h - 4, -far - 7)
    box(church, pale, 0, 15, 0, 18, 30, 22)
    for (const j of [-1, 1]) {
      box(church, gold, 4.5 * j, 35, 0, 14.51, 0.45, 23).rotation.z = -j * 0.85
      box(church, pale, 11 * j, 10, 0, 6, 20, 22)
      for (let f = -10; f < 12; f += 4) {
        line(church, pale, [17 * j, 4, f], [6 * j, 29, f], 0.91, 0.66)
        tower(church, 15 * j, 0, f, 15, 1.12, true)
      }
      tower(church, 9 * j, 0, 10, 42, 2.63, true)
      tower(church, 5 * j, 0, 10, 33, 1.09, true)
    }
    box(church, 0x9e7544, 0, 6, 11.1, 7.75, 12, 0.31)
    for (let i = 0; i < 13; i++) box(church, pale, 0, 30 + i * 0.73, 10.85, 17.95 - i * 1.36, 0.76, 0.3)
    const rose = group(church, 0, 23, 11.12)
    rod(rose, 0x3c768c, 0, 0, 0, 4.5, 0.18).rotation.x = 1.57
    for (const r of [4.77, 4.31, 1.52]) mesh(rose, 'ring', gold, 0, 0, 0.11, r)
    for (let i = 0; i < 12; i++) box(rose, gold, 0, 0, 0.15, 0.124, 9, 0.18).rotation.z = i * 0.2618
    for (let i = 0; i < 12; i++) {
      const f = i * 0.524
      mesh(rose, 'gem', 0xffeaac, 3.24 * sin(f), 3.24 * cos(f), 0.212, 0.352, 1.04, 0.24).rotation.z = -f
    }

    for (let j = 0; j < 12; j++) {
      const p = group(city, 8 * j - 44, ground(c, 0, 112) - 0.6, -112)
      arch(p, pale, gold)
      box(p, pale, 0, 9, 0, 8, 2, 1.58)
      for (const i of [-1, 1]) line(p, gold, [i * 3, 6.81, 0], [i * 3, 16, 0], 0.53, 0.018)
    }
  }
  for (const q of road[c].steps) {
    const p = group(city, q.x, ground(c, q.x, q.d), -q.d)
    if (q.kind === 'arch' || q.kind === 'lock') {
      arch(p, holy ? pale : 0x776850, holy ? gold : 0x443933)
      for (const j of [-1, 1]) {
        tower(p, j * 7, -2, 0, 12, 2.5, holy)
        box(p, holy ? pale : 0x605756, j * 15, 2, 0, 18, 7, 2)
        for (let n = 0; n < 9; n++) box(p, holy ? pale : 0x655d51, j * (8 + 2 * n), 6, 0, 1.05, 1.51, 2.11)
        block.push([q.x + j * 3, q.d, 1.02])
      }
    } else if (q.kind === 'cross') {
      box(p, 0x553927, 0, 3.8, 0, 0.45, 8.3, 0.45)
      box(p, 0x553927, 0, 5.7, 0, 4.15, 0.46, 0.45)
      for (let j = 0; j < 14; j++)
        mesh(p, 'rock', 0x6a5f51, r() * 3 - 1.5, 0.09, r() * 2 - 1, 0.62, 0.52, 0.61)
    } else if (q.kind === 'bench') {
      box(p, 0x754525, 0, 0.6, 0, 3, 0.19, 1.06)
      for (let j of [-1, 1]) for (const f of [-1, 1]) rod(p, 0x5c3928, 1.42 * j, 1.5, 0.96 * f, 0.104, 3.5)
      mesh(p, 'cone', 0x37554b, 0, 3.59, 0, 2.95, 1.31)
    } else if (q.kind === 'spring') {
      for (let j = 0; j < 12; j++)
        box(p, 0xb59f80, 1.13 * sin(j * 0.524), 0.26, 1.13 * cos(j * 0.524), 0.619, 0.79, 0.35).rotation.y =
          j * 0.524
      rod(p, 0x47b3c7, 0, 0.58, 0, 1.06, 0.09)
      rod(p, 0x95e8fa, 0, 0.92, 0, 0.056, 0.84)
    } else if (q.kind === 'stone') {
      mesh(p, 'rock', 0x76695d, 0, 0.546, 0, 0.73, 1.162, 0.6)
      box(p, gold, 0, 0.98, 0.513, 0.084, 0.56, 0.058)
      box(p, gold, 0, 1.043, 0.513, 0.412, 0.075, 0.059)
    } else if (q.kind === 'fire') {
      for (let j = 0; j < 15; j++)
        mesh(p, 'cone', j % 2 ? 0xffce4a : 0xde3d14, r() - 0.5, 0.446, r() - 0.5, 0.273, 0.87 + r() * 1.67)
      if (c === 1) box(p, 0x594739, 0, 1.73, -1, 5.7, 3.76, 0.4)
    } else if (q.kind === 'glass') {
      for (let j of [-1, 1]) line(p, 0x71482b, [j * 0.48, 0, 0], [0, 1.51, 0], 0.039)
      line(p, gold, [0, 1.41, 0.736], [0, 1.8, -0.721], 0.085, 0.224)
    } else if (['roll', 'book'].includes(q.kind)) {
      rod(p, 0x75634d, 0, 0.36, 0, 0.32, 0.86)
      box(p, 0x893425, 0, 0.94, 0, 0.51, 0.084, 0.4)
      rod(p, 0xffe8b9, 0, 1.047, 0, 0.076, 0.48).rotation.z = 1.57
    }
  }
  if (c === 8)
    for (const j of [-1, 1]) for (let i = 0; i < 10; i++) tower(city, 13 * j, -1, -i * 10, 11 + r() * 6, 5)
  if (c === 7)
    for (let i = 0; i < 20; i++) {
      box(city, 0x68442f, -3 - i, 1, -61, 0.18, 2.5, 0.23)
      box(city, 0x815431, -3 - i, 1.2, -61, 1.17, 0.19, 0.19)
    }
  if (c === 3)
    for (const j of [-1, 1]) {
      const lion = group(city, j * 4, ground(c, 4, 85), -85)
      lion.rotation.y = -j * 1.57
      ball(lion, 0xad622a, 0, 0.85, 0, 0.46, 0.52, 1.03)
      for (const x of [-0.31, 0.31]) for (const z of [-0.6, 0.6]) rod(lion, 0xb27538, x, 0.46, z, 0.142, 1)
      mesh(lion, 'rock', 0x773915, 0, 1.31, 0.74, 0.76)
      ball(lion, 0xc48a43, 0, 1.36, 1.16, 0.425)
      ball(lion, 0x422519, 0, 1.32, 1.56, 0.129)
      for (const x of [-0.161, 0.161]) ball(lion, 0x191815, x, 1.49, 1.52, 0.048)
      for (let i = 0; i < 13; i++)
        mesh(lion, 'ring', 0x333345, 0, 1.1 - i * 0.067, -i * 0.21, 0.151).rotation.y = i % 2 ? 1.57 : 0
    }
  if (c === 11) {
    for (let i = 0; i < 16; i++) {
      const n = (2 * Math.PI * i) / 16
      if (cos(n) < -0.5) continue
      tower(city, 54 * sin(n), -5, -156 + 31 * cos(n), 36 + 14 * cos(3 * n), 3.1, true)
    }
    for (let i = 0; i < 14; i++) {
      const x = (i - 6.5) * 4.4
      box(city, 0xdab472, x, 6.18, -109, 4.3, 0.37, 12)
    }
  }
  bake(city)
  let water
  if ([0, 5, 11].includes(c)) {
    water = new T.Mesh(
      new T.PlaneGeometry(80, c === 5 ? 153 : c === 0 ? 26 : 29, 88, 116),
      new T.MeshPhongMaterial({
        color: c === 0 ? 0x61503a : c === 5 ? 0xd44822 : 0x2a96ab,
        transparent: true,
        opacity: 0.76,
        specular: 0xffdfa8,
        shininess: 33,
      }),
    )
    water.geometry.rotateX(-Math.PI / 2)
    water.position.set(0, c === 5 ? -1.03 : -0.196, -52)
    root.add(water)
  }
  return {
    canWalk(x, d) {
      return (
        !block.some(([a, b, r]) => Math.hypot(x - a, d - b) < r) &&
        !road[c].steps.some(
          (q) => (q.kind === 'lock' || q.kind === 'arch') && abs(q.d - d) < 1.26 && abs(q.x - x) > 2.37,
        )
      )
    },
    update(t) {
      if (!water) return
      const p = water.geometry.attributes.position
      for (let i = 0; i < p.count; i++)
        p.setY(i, sin(p.getX(i) * 2 + t * 2 + p.getZ(i)) * 0.052 + sin(p.getZ(i) * 3.9 + t) * 0.043)
      p.needsUpdate = true
      water.geometry.computeVertexNormals()
    },
  }
}
