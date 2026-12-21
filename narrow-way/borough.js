import * as T from 'three'
import { box, mesh, group, rod, line, cloth } from './forms.js'
import { finish, wind, gust } from './materials.js'
const white = 0xffffff,
  stone = 0xd4cbbd,
  wood = 0xab9582
const ashlar = (p, ...dims) => finish(box(p, stone, ...dims), 0, 2.65)
const beam = (p, ...dims) => finish(box(p, wood, ...dims), 1, 1.7)
const pair = [-1, 1]
function windowBay(p, x, y, z, lit) {
  box(p, 0x211b19, x, y, z, 0.95, 1.53, 0.08)
  box(p, lit ? 0xffbb6b : 0x313745, x, y, z + 0.047, 0.81, 1.37, 0.024)
  for (const i of pair) {
    beam(p, x + 0.52 * i, y, z, 0.11, 1.64, 0.176)
    beam(p, x, y + 0.782 * i, z, 1.28, 0.128, 0.25)
    for (let k = 0; k < 4; k++)
      box(p, 0x352823, x + i * (0.06 + 0.105 * k), y, z + 0.076, 0.018, 1.35, 0.024)
  }
  for (let k = -3; k <= 3; k++)
    box(p, 0x352823, x, y + k * 0.175, z + 0.075, 0.86, k === 0 ? 0.067 : 0.017, 0.035)
  beam(p, x, y, z + 0.083, 0.07, 1.49, 0.091)
}
export function cottage(p, r) {
  const w = 6.1 + r() * 0.73,
    h = r() > 0.63 ? 8.5 : 5.8
  ashlar(p, 0, 0.65, 0, w, 4.44, 5)
  finish(box(p, white, 0, (h + 2.86) / 2, 0, w + 0.34, h - 2.84, 5.55), 6, 3.26, 1.14)
  for (let i = 0; i < 19; i++)
    finish(
      box(p, 0xe2cfb6, 0, h + 0.08 + i * 0.16, 0, ((w + 0.21) * (19 - i)) / 19, 0.169, 5.45),
      6,
      3,
      1.14,
    )
  for (const s of pair) {
    finish(
      box(p, r() > 0.3 ? white : 0xb39f96, s * (w * 0.25 + 0.13), h + 1.26, 0, w * 0.792, 0.19, 6.22),
      2,
      2.73,
    ).rotation.z = -s * 0.747
    beam(p, s * (w * 0.25 + 0.13), h + 1.26, 3.071, w * 0.79, 0.211, 0.244).rotation.z = -s * 0.747
    windowBay(p, 1.94 * s, 1.52, 2.514, false)
  }
  for (const y of [2.87, h]) {
    beam(p, 0, y, 2.78, w + 0.41, 0.23, 0.27)
    for (const s of pair) beam(p, s * (w * 0.5 + 0.167), y, 0, 0.19, 0.235, 5.68)
  }
  for (let j = -4; j <= 4; j++) {
    const x = (j * (w + 0.277)) / 8
    beam(p, x, (h + 2.84) / 2, 2.791, 0.135, h - 2.79, 0.142)
    const len = (4.3 - Math.abs(j)) * 0.72
    beam(p, x, h + len * 0.5, 2.75, 0.116, len, 0.136)
    if (j % 2 === 0) beam(p, x, 1.366, 2.537, 0.214, 3.15, 0.213)
    beam(p, x, 2.57, 2.68, 0.165, 0.79, 0.18).rotation.x = 0.72
  }
  for (let y = 4.21; y < h; y += 2.72) {
    beam(p, 0, y + 1.345, 2.797, w + 0.51, 0.195, 0.258)
    for (const s of pair) {
      windowBay(p, 1.72 * s, y, 2.878, r() > 0.45)
      beam(p, 2.572 * s, y, 2.813, 0.124, 2.78, 0.152).rotation.z = 0.343 * s
    }
  }
  beam(p, 0, 1.125, 2.539, 1.42, 2.39, 0.15)
  for (const j of [0.293, 1.1, 1.982]) box(p, 0x241e1e, 0, j, 2.651, 1.34, 0.104, 0.063)
  ashlar(p, 1.407, h + 2.09, -1, 0.775, 3.94, 0.779)
  ashlar(p, 1.407, h + 4.054, -1, 0.97, 0.284, 0.972)
  for (let i = 0; i < 1 + r() * 1.4; i++) {
    const b = group(p, -2.64 + r() * 0.639, 0.002, 3.1 + i * 0.777)
    finish(
      cloth(
        b,
        white,
        [
          [0, 0.298],
          [0.521, 0.37],
          [1.02, 0.3],
          [1.023, 0],
        ],
        0.001,
        16,
      ),
      1,
      1.42,
    )
    for (const y of [0.12, 0.38, 0.73, 0.94])
      rod(b, 0x302f2c, 0, y, 0, 0.379 - Math.abs(y - 0.5) * 0.112, 0.05)
  }
}
function pennant(root, x, y, z) {
  const g = new T.PlaneGeometry(1.47, 4.55, 14, 20)
  const m = new T.MeshStandardMaterial({ color: 0x7c1915, side: T.DoubleSide })
  m.onBeforeCompile = (shader) => {
    shader.uniforms.seconds = wind
    shader.uniforms.gale = gust
    shader.vertexShader =
      'uniform float seconds,gale;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
 transformed.z+=(.11+.14*gale)*(1.-uv.y)*sin(seconds*4.+position.y*4.)+.054*cos(position.x*11.);
 transformed.x+=(.25+.29*gale)*pow(1.-uv.y,2.)*(1.+sin(seconds*2.+position.y));`,
      )

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <color_fragment>',
      `#include <color_fragment>
 vec2 a=abs(vUv-vec2(.5,.68));a.y*=3.1;
 if(a.x>.445||vUv.y<.034||abs(a.x+a.y-.305)<.026||a.x+a.y<.145)diffuseColor.rgb=vec3(.82,.46,.092);`,
    )
  }
  m.defines = { USE_UV: '' }
  const flag = new T.Mesh(g, m)
  flag.position.set(x, y, z)
  root.add(flag)
}
export function gatehouse(root, city) {
  const p = group(city, 0, 0, -18)
  for (const s of pair) {
    ashlar(p, s * 14.64, 3.71, 0, 23.35, 10.2, 3.65)
    ashlar(p, s * 15, 8.856, 0, 23.1, 0.38, 4.15)
    for (let j = 0; j < 16; j++) ashlar(p, s * (4 + j * 1.45), 9.526, 1.49, 0.822, 1.22, 1.06)
    const x = s * 6.48
    for (const [h, y, r] of [
      [15, 5.85, 3.391],
      [3, 1, 3.714],
      [0.46, 2.55, 3.79],
      [0.39, 3, 3.531],
      [0.52, 11, 3.695],
      [1.85, 12.12, 3.79],
      [0.38, 13.29, 3.94],
    ]) {
      finish(rod(p, stone, x, y, 0, r, h), 0, 3)
    }
    for (let j = 0; j < 16; j++) {
      const a = (j * Math.PI) / 8,
        dx = Math.sin(a),
        dz = Math.cos(a)
      ashlar(p, x + 3.48 * dx, 13.96, 3.48 * dz, 0.93, 1.28, 0.68).rotation.y = a
      ashlar(p, x + 3.42 * dx, 10.59, 3.42 * dz, 0.43, 0.86, 0.41).rotation.y = a
      if (j % 2 === 0) box(p, 0x191614, x + 3.331 * dx, 8.53, 3.331 * dz, 0.18, 1.56, 0.187).rotation.y = a
    }
    pennant(root, x, 7.98, -14.45)
    beam(p, x, 10.31, 3.58, 2.12, 0.102, 0.105)
    for (let i = 0; i < 10; i++) ashlar(p, s * 3.126, 0.425 * i, 0, 0.678, 0.401, 4.06)
    for (const z of [-2, 2])
      for (const y of [1.254, 2.249, 3.136]) {
        beam(p, s * 3.6, y, z, 0.37, 0.124, 0.34)
      }
  }
  for (let i = 0; i < 27; i++) {
    const a = ((i + 0.5) * Math.PI) / 27,
      x = Math.cos(a) * 3.23,
      y = 3.75 + 3.23 * Math.sin(a)
    finish(
      box(p, i === 13 ? white : stone, x, y, 0, 0.387, i === 13 ? 1.213 : 0.872, 4.073),
      0,
      2.83,
    ).rotation.z = a + Math.PI / 2
    const bottom = 4.06 + Math.sqrt(Math.max(0, 3.18 ** 2 - x * x))
    ashlar(p, x, (bottom + 9) / 2, 0, 0.41, 9 - bottom, 3.662)
  }
  for (let i = -3; i <= 3; i++) ashlar(p, i * 1.17, 9.495, 1.438, 0.68, 1.046, 0.87)
  ashlar(p, 0, 8.92, 0, 8, 0.31, 4.19)
  for (let j = -11; j <= 11; j++) {
    const bottom = 3.945 + Math.sqrt(9 - (j * 0.24) ** 2)
    beam(p, j * 0.24, bottom - 0.151, 1.504, 0.091, 1.3, 0.128)
    mesh(p, 'cone', 0x292421, j * 0.24, bottom - 0.916, 1.504, 0.097, 0.39).rotation.z = Math.PI
  }
  for (let i = 0; i < 6; i++) beam(p, 0, 5.4 + 0.251 * i, 1.48, 5.38, 0.119, 0.134)
}
