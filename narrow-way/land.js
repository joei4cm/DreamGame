import { places } from './scenery.js'
import { vistas } from './survey.js'
import { river, lightSky } from './river.js'
import { west, east, edge, span, inDistrict } from './world.js'
import { lions, oilVessel } from './tableaux.js'
import { fire } from './fire.js'
import { crossings } from './trials.js'
import { texture, wind, gust, rainfall, finish, surface } from './materials.js'
import { cottage, gatehouse, street, wicket } from './borough.js'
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
let noise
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
    time: wind,
    wet: rainfall,
    evening: { value: 0 },
    night: { value: 0 },
    landscape: { value: texture('sky.webp') },
    grain: { value: (noise ??= grain()) },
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
      fragmentShader: `varying vec3 v;uniform sampler2D grain;uniform vec3 topColor,bottom,sun;uniform float time,wet,evening,night;uniform sampler2D landscape;
  void main(){
   vec3 d=normalize(v);float y=max(d.y,0.);
   vec2 uv=d.xz/(y+.062)*.088+time*.0017;
   float g=texture2D(grain,uv).r*.8+texture2D(grain,uv*3.).r*.2;
   float az=atan(d.x,-d.z)/3.141593;
   float x=1.-abs(1.-abs(az+.5));
   vec3 printColor=texture2D(landscape,vec2(x,clamp(.345+d.y*.927,.01,.995))).rgb;
   vec3 col=mix(printColor*vec3(1.39,1.24,1.16),topColor,smoothstep(.54,.81,y));
   col=mix(col,col*vec3(.74,.31,.34),evening);
   float luma=dot(col,vec3(.23,.63,.14));
   col=mix(col,vec3(.016,.028,.074)+luma*vec3(.047,.111,.227),night);
   float moon=distance(d,normalize(vec3(.27,.34,-1.)));
   vec3 cells=floor(d*460.);
   float star=step(.998,fract(sin(dot(cells,vec3(37.28,61.293,34.76)))*48372.));
   col+=night*vec3(.65,.78,1.)*((1.-smoothstep(.031,.034,moon))+.081*exp(-moon*7.)+star*smoothstep(.1,.37,y));
   col=mix(col,bottom*(.13+g*.27)+topColor*g+min(luma,.5)*.15,wet*.894);
   col=mix(bottom*.46,col,smoothstep(-.23,-.015,d.y));
   float disc=length(d-normalize(vec3(-31.,26.,-38.)));
   float daylight=(1.-night)*(1.-wet);
   float cloud=smoothstep(.48,.63,g+.07*texture2D(grain,uv*7.+time*.001).r)*smoothstep(.06,.42,y);
   col=mix(col,bottom*.65+sun*(.27+exp(-disc*4.)),cloud*daylight*.51);
   col+=daylight*sun*(1.-cloud*.8)*(2.7*(1.-smoothstep(.018,.022,disc))+.36*exp(-disc*6.));
   col+=.05*(g-.47)*smoothstep(.07,.3,y);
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
      v = t === 0 ? 1 : 0.024
    u.time.value = t
    const storm = weather === '风暴',
      wet = storm || weather === '雨幕'
    rainfall.value += ((wet ? 1 : 0) - rainfall.value) * v
    gust.value += ((storm ? 2 : wet ? 1 : 0.35) - gust.value) * v
    for (const [key, active] of [
      ['night', weather === '夜雾'],
      ['evening', weather === '暮色'],
    ])
      u[key].value += ((active ? 1 : 0) - u[key].value) * v
    u.topColor.value.lerp(rgb(a), v)
    u.bottom.value.lerp(rgb(b), v)
    lightSky.value.copy(u.bottom.value)
    u.sun.value.lerp(rgb(d), v)
    dome.position.copy(cam.position)
    scene.fog.color.lerp(rgb(c), v)
    scene.fog.density += ((e < 1.6 ? 0.016 : 0.0081) - scene.fog.density) * v
    light.color.lerp(rgb(d), v)
    light.intensity += (e - light.intensity) * v
    fill.intensity = light.intensity * 0.53 + 0.24 + flash
    light.position.copy(cam.position).add(new T.Vector3(-31, 26, -38))
    light.target.position.copy(cam.position)
  }
}
export function path(c, d) {
  if (d >= 104 || d <= 0) return 0
  return c === 0 && d < 24
    ? 0
    : c === 5 || c === 8 || c === 11 || (c === 3 && d > 69)
      ? 0
      : (3.5 * sin(0.094 * d) + 1.7 * sin(0.192 * d)) * clamp((104 - d) / 9, 0, 1)
}
// Both meshes sample the same elevation and road at each district boundary.
const trailGap = (d) => Math.min(abs(d - 32), abs(d - 78))
export function ground(c, x, d) {
  if (d >= edge && c < 11) return ground(c + 1, x, d - span)
  if (d < edge - span && c > 0) return ground(c - 1, x, d + span)
  if ((c < 11 && d > 104) || (c > 0 && d < 0)) {
    const prev = d < 0 ? c - 1 : c
    const u = (d + (d < 0 ? span : 0) - 104) / 40
    const k = u * u * (3 - 2 * u)
    return (
      interior(prev, x, 104) * (1 - k) +
      interior(prev + 1, x, 0) * k +
      Math.sin(Math.PI * u) * (0.52 + 0.42 * Math.sin(x * 0.4))
    )
  }
  return interior(c, x, d)
}
function interior(c, x, d) {
  if (c === 0 && d < -6 && abs(x) < 21) return 0.02 * sin(x)
  const h = baseGround(c, x, d)
  // Give the outer trails gentler grades, with level foundations for camps and props.
  const a = clamp((abs(x) - 12) / 13, 0, 1)
  let y =
    h * (1 - a) +
    a *
      (1.69 +
        1.31 * sin((c * span + d) * 0.087 + x * 0.09) +
        0.62 * cos(x * 0.29 + d * 0.11) +
        (c === 3 ? 0.23 * d : c === 9 ? 0.119 * d : c === 11 ? 0.27 * Math.max(d - 67, 0) : 0))
  if (c === 9 && abs(x) < 23) y = h
  if ((c === 2 && d > 87 && x > 6) || (c === 7 && x < -8.55 && d > 16 && d < 28)) return h
  if (abs(x) > 16) {
    for (const p of inDistrict[c]) {
      if (abs(x - p.x) > 5 || abs(d - p.d) > 5) continue
      const u = clamp((Math.hypot(x - p.x, d - p.d) - 1.73) / 3.25, 0, 1)
      const height =
        1.69 +
        1.31 * sin((c * span + p.d) * 0.087 + p.x * 0.09) +
        0.62 * cos(p.x * 0.29 + p.d * 0.11) +
        (c === 3 ? 0.23 * p.d : c === 9 ? 0.119 * p.d : c === 11 ? 0.27 * Math.max(p.d - 67, 0) : 0)
      y += (height - y) * (1 - u * u * (3 - 2 * u))
    }
  }
  return (
    y +
    Math.max(0, (abs(x) - 46) / 28) ** 2 *
      (12 + 5 * sin((c * span + d) * 0.165 + x * 0.06) + 4 * sin((c * span + d) * 0.051))
  )
}
function baseGround(c, x, d) {
  if (c === 0 && d < 22 && abs(x) < 13) return 0.06 * sin(d * 0.43) + 0.03 * cos(x * 0.81)
  const h = abs(x),
    a = sin(x * 0.23 + d * 0.28) * 0.255 + cos(d * 0.13) * 0.34 + sin(x * 0.71 + d * 0.8) * 0.048
  const mound =
    clamp((h - 10) / 22, 0, 1) * (5 + sin(d * 0.19) * 4 + cos(x * 0.73) * 1.72 + sin(d * 0.44 + x * 0.22))
  if (c === 8 || c === 6) return a * 0.12 + mound
  if (c === 11)
    return mound + 0.22 * a + 0.27 * Math.max(d - 67, 0) - 1.29 * clamp((18 - abs(d - 52)) / 6, 0, 1)
  if (c === 2 && d > 87 && x > 6) return a - clamp((x - 6) * 0.44, 0, 1) * 18
  if (c === 7 && d > 16 && d < 28 && x < -8.6) return a - clamp((-x - 8.6) * 0.437, 0, 1) * 12
  if (c === 9 && h > 8 && h < 23)
    return (
      a +
      0.119 * d -
      clamp(Math.min(h - 8, 23 - h) / 7, 0, 1) *
        clamp((trailGap(d) - 2) / 6, 0, 1) *
        clamp(Math.min(d, 104 - d) / 10, 0, 1) *
        (14 + 4 * cos(d * 0.21))
    )
  if (c === 7 && x > 7) return a * 0.34 - 0.98 * clamp((x - 7) / 2, 0, 1) + mound
  if (c === 0 && abs(d - 55) < 9) {
    for (const [sx, sd] of crossings['0.3'].points) if (Math.hypot(x - sx, d - sd) < 1.31) return -0.058
  }
  if (c === 0 && abs(d - 52) < 17) return a * 0.32 + mound - 0.62 * clamp((17 - abs(d - 52)) / 6, 0, 1)
  if (c === 5) return a + mound - clamp((h - 5) / 4, 0, 1) * 2 * clamp((trailGap(d) - 2) / 4, 0, 1)
  return (
    a +
    mound +
    (c === 3 ? 0.23 * d : c === 9 ? 0.119 * d : c === 2 ? 5 * Math.exp(-(((d - 27) / 12) ** 2)) : 0)
  )
}
function terrain(root, c, r, lite) {
  const dry = [4, 5, 8].includes(c),
    grass = rgb(dry ? 0x604642 : c === 10 ? 0x55616e : c === 0 ? 0x868136 : 0x69913d)
  const start = c === 0 ? -48 : edge - span,
    end = c === 11 ? 178 : edge
  const plane = new T.PlaneGeometry(158, end - start, lite ? 122 : 192, (end - start) * (lite ? 1 : 1.5))
  plane.rotateX(-Math.PI / 2)
  plane.translate(0, 0, -(start + end) / 2)
  const pos = plane.attributes.position,
    layers = [],
    colors = []
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      d = -pos.getZ(i)
    const y = ground(c, x, d),
      town = ((c === 0 && d < 21) || ((c === 6 || c === 8) && d >= 0 && d <= 101)) && abs(x) < 18,
      edge = Math.min(
        abs(x - path(c, clamp(d, 0, 104))),
        abs(x - west(c, d)) + 0.96,
        abs(x - east(c, d)) + 0.96,
        abs(d - 32) + 1.45 + Math.max(0, abs(x) - 32),
        abs(d - 78) + 1.36 + Math.max(0, abs(x) - 31),
      ),
      rock = abs(x) > 15 && y > 3 && edge > 3
    pos.setY(i, y)
    const road = town ? 1 : clamp(3.1 + sin(d * 0.53) * 0.59 + r() * 0.7 - edge, 0, 1)
    const col = rgb(rock ? 0xbcb7aa : town ? 0xf7e8dd : dry ? 0x92766c : c === 0 ? 0xffecbf : 0xf2ffed)
    const ao = town ? clamp((7 - abs(x)) * 0.26, 0.35, 1) * clamp(0.42 + abs(d - 18) * 0.28, 0.5, 1) : 1
    col.multiplyScalar(
      ao * (0.95 + 0.17 * sin(x * 0.78 + d * 0.21) + 0.12 * cos(d * 0.69 - x * 0.4) + r() * 0.16),
    )
    const seam = clamp(Math.min(d + 16, 128 - d) / 14, 0, 1)
    const exits = Math.min(abs(x), abs(x - east(c, d)) + 1, abs(x - west(c, d)) + 1)
    const track = clamp(3.42 - exits, 0, 1)
    layers.push((rock ? -1 : dry ? 1 : road) * seam + track * (1 - seam), town ? 1 : 0)
    col.lerp(rgb(0xf2e5cf), 1 - seam)
    colors.push(col.r, col.g, col.b)
    plane.attributes.uv.setXY(i, x * 0.51, (d + c * span) * 0.51)
  }
  plane.computeVertexNormals()
  plane.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  plane.setAttribute('pattern', new T.Float32BufferAttribute(layers, 2))
  const material = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })
  surface(material, true)
  const o = new T.Mesh(plane, material)
  o.receiveShadow = true
  root.add(o)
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
    finish(box(p, stone, 3.05 * j, 2.05, 0, 1.2, 5.3, 1.56), 10, 2.6, 4)
    for (let a = 0; a < 6; a++) box(p, metal, 3.05 * j, 0.83 * a, 0, 1.31, 0.09, 1.72)
    box(p, stone, 3.05 * j, 5.26, 0, 1.36, 1.04, 1.61)
    mesh(p, 'cone', metal, 3.05 * j, 6.5, 0, 0.81, 1.68)
  }
  for (let a = 0; a <= 16; a++) {
    const t = (Math.PI * a) / 16
    finish(
      box(p, a === 8 ? metal : stone, 3 * cos(t), 4.4 + 3 * sin(t), 0, 0.69, 1.16, 1.52),
      10,
      2.6,
      4,
    ).rotation.z = t + Math.PI * 0.5
  }
}
function house(p, r, bazaar) {
  cottage(p, r)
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
function sway(material, trees) {
  material.customProgramCacheKey = () => (trees ? 'forest' : 'grass')
  material.onBeforeCompile = (s) => {
    s.uniforms.seconds = wind
    s.uniforms.strength = gust
    s.vertexShader =
      'uniform float seconds,strength;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
 float bend=${trees ? 'uv.y*uv.y' : 'float(gl_VertexID%3==2)*.37'};
 transformed.z+=bend*strength*.09*sin(position.z*.65+position.x*.71+seconds*1.65);
 transformed.x+=bend*strength*(.14+.13*sin(seconds*2.5+position.z*.68)+.034*sin(position.x*4.+seconds*6.));`,
      )
  }
}
function plants(root, c, r, block, lite) {
  const verts = [],
    uv = [],
    grove = group(root),
    dry = [4, 5, 8].includes(c)
  for (let i = 0; i < (lite ? 159 : 238); i++) {
    const side = r() > 0.5 ? 1 : -1,
      x = side * (9 + r() * 38),
      d = -15 + r() * 141,
      h = ground(c, x, d)
    if (
      Math.min(abs(x - west(c, d)), abs(x - east(c, d))) < 2.7 ||
      abs(d - 32) < 2 ||
      abs(d - 78) < 2 ||
      inDistrict[c].some((p) => Math.hypot(p.x - x, p.d - d) < 3.8) ||
      (c === 0 && abs(x - 12) < 3 && d < 69)
    )
      continue
    if (Math.hypot(abs(x) - 11, d - (c === 8 ? 41 : 24 + (c % 4) * 8)) < 3) continue
    if (
      (c === 0 && d < 22) ||
      (abs(x) < 12 && ((c === 0 && d > 75) || (c === 2 && d > 81) || (c === 7 && d < 31)))
    )
      continue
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
    block.push([x, d, 0.63])
    const scale = 4 + r() * 10,
      oak = i % 4 === 1
    const left = oak ? 0.42 : 0.04,
      right = oak ? 0.998 : 0.416
    const size = scale * (oak ? 0.58 : 0.39)
    const b = h - 0.48
    const bark = group(grove, x, h, -d)
    line(bark, 0x573a2c, [0, -0.36, 0], [0.08, scale * 0.59, 0], 0.038 * scale, 0.009 * scale, 8)
    for (let j = 0; j < 5; j++) {
      const a = i * 17 + j * 2.4
      line(
        bark,
        0x61422e,
        [0, scale * (0.22 + j * 0.05), 0],
        [scale * 0.129 * cos(a), scale * (0.36 + j * 0.05), scale * 0.129 * sin(a)],
        0.014 * scale,
        0.01,
        5,
      )
      line(bark, 0x523328, [0, 0.52, 0], [0.61 * cos(a), -0.12, 0.61 * sin(a)], 0.12, 0.043, 5)
    }
    for (const part of bark.children) finish(part, 1, 1.6, 1.65)
    for (let q = 0; q < 2; q++) {
      const angle = i * 53.43 + q * 1.571
      for (const [f, v] of [
        [-1, 0],
        [1, 0],
        [1, 1],
        [-1, 0],
        [1, 1],
        [-1, 1],
      ]) {
        verts.push(x + f * size * cos(angle), b + scale * v, -d + f * size * sin(angle))
        uv.push(f < 0 ? left : right, v)
      }
    }
  }
  for (const o of grove.children) {
    if (!o.isMesh) continue
    finish(o, 7, 2.2, 4.42)
    o.material.color.setHex(0x92877d)
  }
  if (verts.length) {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(verts, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    geo.computeVertexNormals()
    const m = new T.MeshLambertMaterial({ map: texture('grove.webp'), alphaTest: 0.42, side: T.DoubleSide })
    sway(m, true)
    const trees = new T.Mesh(geo, m)
    trees.receiveShadow = true
    trees.castShadow = true
    root.add(trees)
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
      x = (r() - 0.5) * 98
    if (c === 0 && d < 21) continue
    if (Math.min(abs(x - west(c, d)), abs(x - east(c, d))) < 1.61) continue
    if (abs(x - path(c, d)) < 2.61 + r() * 0.8 || (c === 6 && abs(x) < 9)) continue
    const y = ground(c, x, d) - 0.064,
      k = r() * 0.38 + 0.1
    const color = rgb(i % 13 === 0 ? 0xfbce5e : i % 17 === 0 ? 0xffedd7 : c === 0 ? 0xb9a452 : 0x779443)
    for (let j = 0; j < 5; j++) {
      const f = x + r() * 0.35,
        z = -d + r() * 0.35
      const angle = i * 2.4 + j * 1.47
      a.push(
        f,
        y,
        z,
        f + 0.061 * cos(angle),
        y,
        z + 0.061 * sin(angle),
        f + 0.14 * sin(angle),
        y + k * (0.86 + r() * 0.58),
        z - 0.14 * cos(angle),
      )
      for (const n of [0.32, 0.49, 1.42]) col.push(color.r * n, color.g * n, color.b * n)
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(a, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(col, 3))
  g.computeVertexNormals()
  const mat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
  sway(mat, false)
  const o = new T.Mesh(g, mat)
  o.receiveShadow = true
  root.add(o)
}
export function scenery(root, c, lite) {
  const r = seed(872 + c * 3),
    city = group(root),
    block = []
  if (c === 4 || c === 5) {
    for (const side of [-1, 1])
      for (let i = 0; i < 53; i++) {
        const x = side * (10.2 + r() * 10),
          d = i * 2.43 - 12
        if (trailGap(d) < 6.5) continue
        const o = mesh(
          city,
          'rock',
          0xc2a49b,
          x,
          -2,
          -d,
          2 + r() * 4,
          7 + r() * (c === 5 ? 29 : 16),
          3 + r() * 2,
        )
        o.rotation.z = -side * (0.08 + r() * 0.18)
        finish(o, 7, 4, 1.6)
        if (i % 4 === 0)
          fire(root, side * (6.84 + r() * 2), c === 5 ? -1.33 : ground(c, side * 7, d), -d, 3 + r() * 5)
      }
  }
  terrain(root, c, r, lite)
  plants(root, c, r, block, lite)
  const gold = 0xd6a54b,
    pale = 0xffefcb
  if (c === 0) {
    gatehouse(root, city)
    street(city)
    for (let i = 0; i < 19; i++) {
      const sx = -17 - r() * 4,
        sd = 83 + r() * 19
      const o = mesh(city, 'rock', 0xe0d2bc, sx, 4, -sd, 4 + r() * 2, 10 + r() * 13, 4.6)
      o.rotation.z = -0.34
      finish(o, 7, 4)
    }
    for (let i = 0; i < 7; i++) fire(root, -11.82, 1 + r() * 3, -84 - i * 2.13, 4)
    for (const i of [-1, 1]) {
      line(city, 0x3b241d, [i * 3.72, 1.67, -15.88], [i * 3.237, 2.54, -15.42], 0.082, 0.13)
      fire(root, i * 3.24, 2.51, -15.42, 1.49)
    }
    for (const j of [-1, 1])
      for (let i = 0; i < 3; i++) {
        const x = j * 8.37,
          d = 10 - i * 7.37
        const o = group(city, x, 0, -d)
        o.rotation.y = -j * 1.5708
        cottage(o, r)
      }
  }
  if ([1, 6].includes(c)) {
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
  if (c === 0 || c === 11)
    for (let i = 0; i < (lite ? 18 : 32); i++) {
      const x = (r() - 0.5) * 74,
        h = ground(c, 0, far) - 4,
        rise = holy ? Math.max(1, 36 - abs(x)) : 2
      const d = far + (i % 5) * (c === 0 ? -7 : 7)
      if (holy && abs(x) < 6) continue
      tower(city, x, h, -d, rise + 6 + r() * 17, 1.5 + r() * 2.86, holy)
    }
  if (c === 11) {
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
      finish(mesh(p, new T.IcosahedronGeometry(1, 2), 0xd8c8b2, 0, 0.454, 0, 0.735, 1.196, 0.644), 7, 0.962)
      finish(box(p, 0xb7a891, 0, 0.09, 0, 1.52, 0.427, 1.34), 0, 1.8)
      box(p, gold, 0, 0.98, 0.513, 0.084, 0.56, 0.058)
      box(p, gold, 0, 1.043, 0.513, 0.412, 0.075, 0.059)
    } else if (q.kind === 'fire') {
      fire(root, q.x, ground(c, q.x, q.d), -q.d, c === 6 ? 4.9 : 2.79)
      for (let j = 0; j < 6; j++) {
        const a = j * 1.047
        line(
          p,
          0x372520,
          [0.62 * sin(a), 0.024, 0.62 * cos(a)],
          [0.175 * sin(a), 0.88, 0.175 * cos(a)],
          0.086,
        )
      }
      if (c === 1) {
        finish(box(p, 0xffebda, 0, 1.73, -1, 5.7, 3.76, 0.4), 0)
        oilVessel(p)
        fire(root, q.x, ground(c, q.x, q.d), -q.d - 1.37, 1.36)
      }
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
  if (c === 7) {
    for (const x of [-10.31, -6.4]) {
      finish(box(city, 0xdac6a3, x, 1.26, -25, 0.346, 4, 0.462), 1)
    }
    finish(box(city, 0xe5c094, -8.31, 3.14, -25, 4.94, 0.41, 0.526), 1)
    for (let i = 0; i < 35; i++)
      mesh(
        city,
        'gem',
        0xbdc7cb,
        -9 + r() * 2,
        0.19 + r() * 0.71,
        -24 + r() * 1.7,
        0.173,
        0.41,
        0.155,
      ).rotation.z = r() * 2
  }
  if (c === 7)
    for (let i = 0; i < 20; i++) {
      box(city, 0x68442f, -3 - i, 1, -61, 0.18, 2.5, 0.23)
      box(city, 0x815431, -3 - i, 1.2, -61, 1.17, 0.19, 0.19)
    }
  const openGate = c === 1 ? wicket(root, -2, ground(c, -2, 14), -14) : null
  const animateLions = c === 3 ? lions(root, ground) : null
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
  if (c === 0) {
    for (const [sx, sd] of crossings['0.3'].points) {
      finish(mesh(city, 'rock', 0xddd7bf, sx, -0.349, -sd, 1.27, 0.376, 1.24), 7, 1.78, 2.2)
    }
  }
  city.traverse((o) => {
    if (!o.isMesh || o.userData.finish) return
    const { x, y, z } = o.scale
    if (Math.max(x, y, z) < 1.5) return
    const pale = o.material.color.r > 0.71
    const id = pale ? 6 : o.material.color.r > o.material.color.b * 1.7 ? 1 : 0
    finish(o, id, id === 6 ? 6.3 : 2.84, pale ? 1.78 : 4.5)
  })
  bake(city)
  const unfold = places(root, c, ground, seed(153 + c))
  for (const v of vistas)
    if (v.c === c && !['flock', 'vines'].includes(v.kind))
      block.push([v.x, v.d, v.kind === 'cloth' ? 2.1 : 1.66])
  if ([0, 5, 7, 11].includes(c)) root.add(river(c, ground))
  return {
    openGate,
    canWalk(x, d) {
      return (
        !(c === 1 && abs(x - 4) < 3.18 && abs(d - 75) < 0.6) &&
        !(
          c === 0 &&
          ((d < -7.9 && abs(x) > 11.78) ||
            (d >= -7.9 && d < 14 && abs(x) > 4.21) ||
            (abs(d - 18) < 2.44 && abs(x) > 2.48) ||
            (d > 14 && d < 22 && abs(x) > 3.22))
        ) &&
        !(c === 0 && ((x > 3.67 && d > 2 && d < 6.5) || (x < -3.55 && d > 6 && d < 10.8))) &&
        !(c === 0 && x < -10.7 && abs(d - 91) < 15) &&
        !(c === 7 && x < -8.55 && d > 16 && d < 28) &&
        !(c === 2 && d > 87 && d < 105 && x > 6.41) &&
        !(c === 9 && abs(x) > 8.2 && abs(x) < 23 && d > 2 && d < 101 && trailGap(d) > 1.8) &&
        !(
          (c === 4 || c === 5) &&
          abs(x) > 8.5 &&
          abs(x) < 23 &&
          d >= -10 &&
          d <= 117 &&
          trailGap(d) > 1.9
        ) &&
        !(c === 8 && abs(x) > 8 && abs(x) < 18 && d >= -4 && d <= 95) &&
        !inDistrict[c].some((p) => p.kind === 'mill' && Math.hypot(x - p.x, d - p.d) < 2.29) &&
        !block.some(([a, b, r]) => Math.hypot(x - a, d - b) < r) &&
        !road[c].steps.some(
          (q) =>
            (q.kind === 'lock' || q.kind === 'arch') &&
            abs(q.d - d) < 1.26 &&
            abs(q.x - x) > 2.37 &&
            abs(q.x - x) < 24.5,
        )
      )
    },
    drawWater: unfold.drawWater,
    update(t, d, s) {
      unfold.update(t, s)
      animateLions?.(t, d)
    },
  }
}
