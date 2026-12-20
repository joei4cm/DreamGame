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
    c.ellipse(
      -13.5,
      140,
      20 - d,
      12 - d,
      0,
      i < 2 ? 0 : rand() * pi,
      i < 2 ? pi * 2 : pi + rand() * pi,
    )
    c.stroke()
  }
  c.textAlign = 'center'
  c.fillStyle = '#e4f9ffe0'
  c.font = 'bold 3px serif'
  c.translate(-13.5, 140)
  c.rotate(pi)
  c.fillText('松 北  ·  1 9 9 6', 0, 1, 19)
  const map = new T.CanvasTexture(surface)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  const mesh = new T.Mesh(
    new T.PlaneGeometry(204.8, 76.8),
    new T.MeshPhongMaterial({ map, specular: 0x6d95a8, shininess: 36 }),
  )
  mesh.rotation.x = -pi / 2
  mesh.position.set(2.4, 0.012, 166.4)
  scene.add(mesh)
  return mesh
}
export function riverBank(scene, art) {
  const rand = randomSequence(1212),
    ice = iceSheet(scene, rand)
  const block = batch(scene, art.materials)
  const { put } = block
  // Riveted through-truss bridge, with snow on the upper chords.
  for (let x = -96; x < 100; x += 16) {
    put('box', x, 2.92, 165, 2.7, 5.9, 5.2, 0x746e6a)
    put('box', x, 5.6, 165, 3.25, 0.64, 6, 0xb6b3a1)
    put('box', x + 8, 6, 165, 16, 0.62, 4.9, iron)
    put('box', x + 8, 6.35, 165, 16, 0.1, 5, snow)
    for (const s of [-1, 1]) {
      const z = 165 + s * 2.24
      put('box', x + 8, 11.4, z, 16, 0.41, 0.38, iron)
      put('box', x + 8, 11.64, z, 16, 0.12, 0.39, snow)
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
    put('rock', x + 8, -1, 187, 31, 9, 20, snow)
    for (let k = 0; k < 5; k++) {
      const h = 1.4 + rand() * 3
      put('rock', x + k * 3.2, 0.18, 178 + rand() * 3, 5, h, 6, 0x8498ad)
      put('rock', x + k * 3.2, 0.48, 178.8, 5, h, 5, snow)
    }
  }
  for (let i = 0; i < 96; i++) {
    const x = rand() * 200 - 100,
      z = 184 + rand() * 8,
      h = 3 + rand() * 8
    put('tip', x, 2 + h / 2, z, h * 0.56, h, h * 0.56, 0x19423e)
    put('tip', x, 2 + h * 0.68, z, h * 0.43, h * 0.78, h * 0.43, snow)
    if (i % 4 === 0) put('box', x, h, 197, 8, h * 2, 9, 0x45627c)
  }
  for (let i = 0; i < 6; i++) {
    const { x, z } = gates[i]
    put('pole', x, 1.32, z, 0.06, 2.67, 0.06, iron)
    put('pole', x, 0.16, z, 0.58, 0.31, 0.58, red)
    put('glow', x, 2.68, z, 0.16, 0.16, 0.16, amber)
    put('shade', x, 0.024, z, 1.6, 1.6, 1, 0x151533, 0, 0, -pi / 2)
  }
  block.flush()
  return (enabled) => {
    ice.visible = enabled
    block.show(enabled)
  }
}

function train(put, t, playerX) {
  const lead = ((t * 7 + 116) % 290) - 97
  for (let j = 0; j < 8; j++) {
    const x = lead - j * 11
    if (Math.abs(x - playerX) > 70 || Math.abs(x) > 105) continue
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
    sign(
      p,
      s < 0 ? '冻梨 · 三元一袋' : '冰 糖 葫 芦',
      0,
      0.52,
      2.27,
      2.5,
      0.58,
      '#962312',
      '#fff8dc',
    )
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
    if (g.x < 28 && hour(g) >= 6 && hour(g) < 22)
      for (let i = 0; i < 5; i++) {
        const a = t * (0.4 + i * 0.041) + i * 1.24,
          x = -13.5 + 12 * Math.sin(a),
          z = 140 + 5 * Math.cos(a)
        person(
          put,
          x,
          z,
          Math.atan2(12 * Math.cos(a), -5 * Math.sin(a)),
          i + 1,
          t * 4 + i,
          t,
          true,
          0.62,
        )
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
