import { localized } from '../languages/display.js'
import { frozen, openWater } from './seasons.js'
import * as T from 'three'
import { batch, local, randomSequence } from './geometry.js'
import { person } from './models.js'
import { gates, shopNames } from './living.js'
import { hour } from './clock.js'

const iron = 0x2e414a,
  snow = 0xf6ffff,
  amber = 0xffcb67,
  red = 0xe33523
const pi = Math.PI

// The ice is one textured surface. Skate grooves, trapped bubbles and frost
// stay fixed in world coordinates, even as the camera orbits the skater.
function iceSheet(scene, rand) {
  const surface = document.createElement('canvas')
  surface.width = 2048
  surface.height = 768
  const c = surface.getContext('2d')
  c.scale(10, 10)
  c.translate(100, -128)
  const lake = c.createLinearGradient(0, 128, 0, 170)
  for (const [i, color] of [
    [0, '#ecf9ff'],
    [0.08, '#8db8c1'],
    [0.35, '#76a5ba'],
    [0.66, '#376c89'],
    [0.74, '#22445d'],
    [1, '#1a3648'],
  ])
    lake.addColorStop(i, color)
  c.fillStyle = lake
  c.fillRect(-100, 128, 205, 80)
  for (let i = 0; i < 4500; i++) {
    const x = 200 * rand() - 100,
      z = 128 + rand() * 55
    c.fillStyle = rand() > 0.33 ? '#d3f9ff28' : '#195e7018'
    c.fillRect(x, z, rand() * (z > 156 ? 7 : 2.5), 0.03 + rand() * 0.14)
  }
  for (let i = 0; i < 400; i++) {
    const x = 200 * rand() - 100,
      z = 129 + rand() * 27
    c.beginPath()
    c.strokeStyle = i % 4 ? '#fff5' : '#25456059'
    c.lineWidth = 0.064
    c.moveTo(x, z)
    for (let j = 1; j < 6; j++) c.lineTo(x + j * 0.67, z + j * Math.sin(i) * 0.7 + rand() * 0.42)
    c.stroke()
  }
  for (let i = 0; i < 85; i++) {
    c.strokeStyle = i < 2 ? '#eefaff' : '#fcffff42'
    c.lineWidth = i < 2 ? 0.22 : 0.055
    c.beginPath()
    const d = i < 2 ? i * 4 : rand() * 6 - 1
    c.ellipse(-13.5, 140, 20 - d, 12 - d, 0, i < 2 ? 0 : rand() * pi, i < 2 ? pi * 2 : pi + rand() * pi)
    c.stroke()
  }
  c.textAlign = 'center'
  c.fillStyle = '#e4f9ffe0'
  c.font = 'bold 3px serif'
  c.translate(-13.5, 140)
  c.rotate(pi)
  c.fillText(localized('松 北') + '  ·  1 9 9 6', 0, 1, 19)
  const map = new T.CanvasTexture(surface)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  const mesh = new T.Mesh(
    new T.PlaneGeometry(204.8, 76.8),
    new T.MeshPhongMaterial({ map, specular: 0x6d95a8, shininess: 36 }),
  )
  mesh.rotation.x = -pi / 2
  mesh.position.set(2.4, 0.012, 166.4)
  // Keep the surveyed rink texture aligned, extend only the generic frozen surface.
  const wings = []
  for (const side of [-1, 1]) {
    const wing = new T.Mesh(
      new T.PlaneGeometry(154, 76.8),
      new T.MeshPhongMaterial({ color: 0x789bab, shininess: 35 }),
    )
    wing.position.set(2.4 + side * 179.4, 0.012, 166.4)
    wing.rotation.x = -pi / 2
    scene.add(wing)
    wings.push(wing)
  }
  mesh.userData.wings = wings
  scene.add(mesh)
  return mesh
}
export function riverBank(scene, art) {
  const rand = randomSequence(1212),
    ice = iceSheet(scene, rand)
  const water = riverSurface(scene),
    flags = batch(scene, art.materials)
  const block = batch(scene, art.materials)
  const { put } = block
  // Riveted through-truss bridge, with snow on the upper chords.
  for (let x = -224; x < 224; x += 16) {
    put('box', x, 2.92, 165, 2.7, 5.9, 5.2, 0x746e6a)
    put('box', x, 5.6, 165, 3.25, 0.64, 6, 0xb6b3a1)
    put('box', x + 8, 6, 165, 16, 0.62, 4.9, iron)
    put('box', x + 8, 6.35, 165, 16, 0.1, 5, snow)
    for (const s of [-1, 1]) {
      const z = 165 + s * 2.24
      put('box', x + 8, 11.4, z, 16, 0.41, 0.38, iron)
      put('snowCap', x + 8, 11.64, z, 16, 0.12, 0.39, snow)
      for (let k = 0; k < 4; k++) {
        const u = x + k * 4
        put('box', u, 8.75, z, 0.24, 5.5, 0.28, iron)
        put('box', u + 2, 8.84, z, 6.53, 0.26, 0.31, 0x6a4033, 0, (k % 2 ? 1 : -1) * 0.907)
        put('box', u, 11.4, 165, 0.27, 0.28, 4.6, iron)
        if (s < 0) {
          put('glow', u, 6.31, z - 0.3, 0.26, 0.25, 0.16, amber)
          put('halo', u, 6.31, z - 0.4, 2, 2, 1, 0xff7a25, pi)
        }
      }
    }
    put('pool', x, 0.026, 160, 2, 11, 1, amber, 0, 0, -pi / 2)
    put('bankRock', x + 8, -1, 187, 31, 9, 20, snow)
    for (let k = 0; k < 5; k++) {
      const h = 1.4 + rand() * 3
      put('rock', x + k * 3.2, 0.18, 178 + rand() * 3, 5, h, 6, 0x8498ad)
      put('bankRock', x + k * 3.2, 0.48, 178.8, 5, h, 5, snow)
    }
  }
  for (let i = 0; i < 96; i++) {
    const x = rand() * 464 - 232,
      z = 184 + rand() * 8,
      h = 3 + rand() * 8
    put('tip', x, 2 + h / 2, z, h * 0.56, h, h * 0.56, 0x19423e)
    put('treeTop', x, 2 + h * 0.68, z, h * 0.43, h * 0.78, h * 0.43, snow)
    if (i % 4 === 0) put('box', x, h, 197, 8, h * 2, 9, 0x45627c)
  }
  for (let i = 0; i < 6; i++) {
    const { x, z } = gates[i]
    flags.put('pole', x, 1.32, z, 0.06, 2.67, 0.06, iron)
    flags.put('pole', x, 0.16, z, 0.58, 0.31, 0.58, red)
    flags.put('glow', x, 2.68, z, 0.16, 0.16, 0.16, amber)
    flags.put('shade', x, 0.024, z, 1.6, 1.6, 1, 0x151533, 0, 0, -pi / 2)
  }
  block.flush()
  flags.flush()
  return (enabled, g, t) => {
    ice.visible = enabled && frozen(g)
    for (const wing of ice.userData.wings) wing.visible = ice.visible
    flags.show(ice.visible)
    water(enabled && !ice.visible, t)
    block.show(enabled)
  }
}

function train(put, t, playerX) {
  const lead = ((t * 7 + 232) % 545) - 224
  for (let j = 0; j < 8; j++) {
    const x = lead - j * 11
    if (Math.abs(x - playerX) > 70 || Math.abs(x) > 224) continue
    put('round', x, 8.12, 165, 10.65, 2.64, 3.17, j ? 0x184737 : 0x872519)
    put('box', x, 8.02, 163.39, 10.42, 0.19, 0.04, amber)
    put('round', x, 9.46, 165, 10.56, 0.42, 3.1, 0xc2d4dc)
    for (let k = -4; k <= 4; k++)
      put('glow', x + k * 1.08, 8.68, 163.38, 0.8, 0.8, 0.04, (j + k) % 4 ? 0xffcf7d : 0x846855)
    for (const dx of [-3.7, 3.7]) put('box', x + dx, 6.64, 165, 2.4, 0.51, 2.7, 0x151624)
    if (!j) put('halo', x + 4.86, 8.64, 163.22, 4, 4, 1, amber, pi)
  }
}

function stalls(put, sign, t, open) {
  for (const s of [-1, 1]) {
    const p = local(put, 20 + s * 4.7, 92, pi)
    p('box', 0, 0.46, 1.8, 4, 0.9, 0.89, 0x94512f)
    p('box', 0, 0.94, 1.8, 4.1, 0.11, 0.96, 0xd8ac6b)
    for (const k of [-1, 1]) p('pole', k * 1.94, 1.27, 1.83, 0.075, 2.52, 0.075, iron)
    for (let i = 0; i < 12; i++) {
      const x = (i - 5.5) * 0.36,
        color = i % 2 ? 0xffe1a2 : s < 0 ? red : 0x198882
      p('box', x, 2.71, 1.47, 0.37, 0.115, 2.23, color, 0, 0, 0.17)
      p('box', x, 2.39, 2.54, 0.37, 0.32, 0.067, color)
    }
    if (!open) {
      p('box', 0, 1.61, 1.8, 3.9, 1.4, 0.94, 0x5a675d)
      continue
    }
    sign(p, s < 0 ? '冻梨 · 三元一袋' : '冰 糖 葫 芦', 0, 0.52, 2.27, 2.5, 0.58, '#962312', '#fff8dc')
    person(p, 0.78, 0.67, 0, s < 0 ? 3 : 4, 0, t, true, 0)
    for (let i = 0; i < 13; i++) {
      const x = (i - 6) * 0.275
      if (s > 0) p('pole', x, 1.46, 1.79, 0.03, 1, 0.03, amber)
      for (let k = 0; k < 4; k++) {
        if (s > 0) p('ball', x, 1.4 + k * 0.15, 1.79, 0.17, 0.17, 0.17, k % 2 ? 0xb51003 : 0xfc4520)
        else
          p(
            'rock',
            x,
            1.13 + (k === 3 ? 0.21 : 0),
            k === 3 ? 1.77 : 1.54 + k * 0.25,
            0.31,
            0.29,
            0.31,
            i % 3 ? 0x4c2921 : 0xad5a1d,
          )
      }
    }
  }
}

export function onRiver(g, put, sign, t) {
  if (g.z > 74) {
    train(put, g.block.arrival != null && t > 0 ? t - g.block.arrival + 2 : t, g.x)
    if (frozen(g))
      for (let i = 0; i < 6; i++) {
        const { x, z } = gates[i],
          next = g.block.race?.next,
          active = next != null && next % 6 === i
        const a = 0.14 * Math.sin(t * 4 + i)
        put('glow', x + 0.53, 2.18, z, 1.1, 0.65, 0.04, active ? 0xffdc40 : 0xd3261c, a)
        if (active) {
          put('tip', x, 3.56 + 0.25 * Math.sin(t * 5), z, 0.98, 1.13, 0.98, amber, 0, 0, pi)
          put('pool', x, 0.031, z, 6, 6, 1, amber, 0, 0, -pi / 2)
        }
      }
    if (openWater(g) && hour(g) >= 5 && hour(g) < 22) ferry(put, g, t)
    if (frozen(g) && g.x < 28 && hour(g) >= 6 && hour(g) < 22)
      for (let i = 0; i < 5; i++) {
        const a = t * (0.4 + i * 0.041) + i * 1.24,
          x = -13.5 + 12 * Math.sin(a),
          z = 140 + 5 * Math.cos(a)
        person(put, x, z, Math.atan2(12 * Math.cos(a), -5 * Math.sin(a)), i + 1, t * 4 + i, t, true, 0.62)
        put('shade', x, 0.024, z, 2, 2, 1, 0x162330, 0, 0, -pi / 2)
      }
  }
  if (Math.abs(g.x - 20) < 30 && g.z < 105) stalls(put, sign, t, hour(g) >= 5 && hour(g) < 11)
  const shop = g.block.shop
  if (shop && Math.abs(g.x - 20) < 38 && g.z > 90) {
    sign(put, shopNames[shop.brand], 20, 3.69, 108.42, 7.48, 1.1, '#134137', '#ffe187')
    for (const s of [-1, 1])
      for (let i = 0; i < 10; i++) {
        put(
          'box',
          20 + s * 4.92 + (i - 4.5) * 0.43,
          2.7,
          109,
          0.44,
          0.11,
          2,
          i % 2 ? 0xffe7b1 : [0xc93617, 0xd77718, 0x3b878a][shop.brand],
          0,
          0,
          0.19,
        )
      }
  }
}

function riverSurface(scene) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const c = canvas.getContext('2d'),
    rand = randomSequence(77)
  c.fillStyle = '#208695'
  c.fillRect(0, 0, 1024, 512)
  for (let i = 0; i < 2900; i++) {
    c.fillStyle = ['#d8f6db55', '#3fc1ba55', '#10336345'][i % 3]
    c.fillRect(rand() * 1024, rand() * 512, rand() * 50, rand() * 3)
  }
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.repeat.set(8, 4)
  const water = new T.Mesh(
    new T.PlaneGeometry(512, 76.8, 128, 64),
    new T.MeshPhongMaterial({ map, shininess: 24, specular: 0x93e9e1, emissive: 0x021921 }),
  )
  water.rotation.x = -pi / 2
  water.position.set(2.4, 0.11, 166.4)
  scene.add(water)
  const pos = water.geometry.attributes.position
  return (visible, t) => {
    water.visible = visible
    if (!visible) return
    map.offset.x = t * 0.045
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        y = pos.getY(i)
      pos.setZ(i, 0.064 * Math.sin(y * 1.9 + t * 2 + 0.45 * x) + 0.025 * Math.sin(x * 2 - t))
    }
    pos.needsUpdate = true
    water.geometry.computeVertexNormals()
  }
}
export function skiff(put, g, t) {
  const p = local(put, g.x, g.z, g.angle)
  const bob = 0.06 * Math.sin(t * 2)
  p('round', 0, 0.26 + bob, 0, 2.05, 0.46, 4.63, 0x732c21)
  p('round', 0, 0.52 + bob, 0, 1.91, 0.23, 4.4, 0xe7bd79)
  for (const s of [-1, 1]) {
    p('round', 0.98 * s, 0.59 + bob, 0, 0.15, 0.63, 4.44, 0x0a4150)
    p('round', 0.98 * s, 0.91 + bob, 0, 0.17, 0.06, 4.45, 0xf3edc3)
    for (const v of [-1.36, 1.36]) {
      p('wheel', 1.08 * s, 0.6 + bob, v, 0.64, 0.64, 0.74, 0xff5d28, pi / 2)
      p('pole', 0.92 * s, 1.65 + bob, v, 0.075, 2.1, 0.075, iron)
    }
    const wake = Math.max(0, 1 - (g.time - (g.block.wake ?? -2)) * 1.6)
    for (let j = 0; j < 14 && wake > 0; j++) {
      const a = (t * 0.68 + j / 14) % 1
      p('rock', s * (0.99 + a * 1.8), 0.175, -1 - a * 6, 0.17 * (1 - a) * wake, 0.07, 0.56, snow, 0.32 * -s)
    }
  }
  for (let i = 0; i < 9; i++)
    p(
      'box',
      (i - 4) * 0.25,
      2.7 + bob - 0.018 * (i - 4) ** 2,
      0,
      0.26,
      0.12,
      3.2,
      i % 2 ? 0xffb342 : 0xfff1cc,
      0,
      -0.13 * (i - 4),
    )
  p('box', 0, 0.88 + bob, 1.27, 1.7, 0.11, 0.41, 0x764d35)
  p('pole', 0, 1.03 + bob, -2.06, 0.074, 1.75, 0.074, iron)
  p('glow', 0, 1.91 + bob, -2.06, 0.14, 0.15, 0.14, amber)
  person((type, x, y, z, ...rest) => p(type, x, y + 0.6 + bob, z, ...rest), 0, 0, 0, g.role, 0, t, true, 0)
}

// A separate channel between the playable water and the rail bridge.
function ferry(put, g, t) {
  const phase = (t * 3.8 + 146) % 420
  const x = 105 - Math.abs(phase - 210)
  if (Math.abs(g.x - x) > 52) return
  const p = local(put, x, 159, phase < 210 ? pi / 2 : -pi / 2)
  const bob = 0.07 * Math.sin(2 * t)
  p('round', 0, 0.39 + bob, 0, 2.56, 0.9, 9.2, 0x153549)
  p('round', 0, 0.77 + bob, 0, 2.61, 0.16, 9.3, red)
  p('box', 0, 0.99 + bob, 0, 2.5, 0.27, 8.9, snow)
  p('round', 0, 1.94 + bob, 0.25, 2.31, 1.71, 6.8, 0xfdf0be)
  p('round', 0, 2.87 + bob, 0.25, 2.6, 0.22, 7.2, 0x14675e)
  p('pole', 0, 3.45 + bob, -1.9, 0.63, 1.2, 0.63, iron)
  p('pole', 0, 3.72 + bob, -1.9, 0.67, 0.25, 0.67, red)
  p('pole', 0, 3.62 + bob, 2.2, 0.07, 1.44, 0.07, iron)
  p('glow', 0, 4.34 + bob, 2.2, 0.2, 0.2, 0.2, amber)
  p('box', 0, 2.15 + bob, 3.66, 1.92, 0.91, 0.06, iron)
  for (const side of [-1, 1]) {
    for (let j = 0; j < 6; j++)
      p('box', side * 1.16, 2.11 + bob, j * 1.05 - 2.42, 0.05, 0.9, 0.82, hour(g) > 18 ? amber : 0x265864)
    for (let j = -1; j <= 1; j++)
      p('wheel', side * 1.31, 0.9 + bob, j * 2.95, 0.69, 0.69, 0.81, iron, pi / 2)
    for (let i = 0; i < 19; i++) {
      const d = (t + i / 19) % 1
      p('rock', side * (1.28 + 1.9 * d), 0.19, 2 - 12 * d, 0.23 * (1 - d), 0.1, 0.86, snow)
    }
  }
}
