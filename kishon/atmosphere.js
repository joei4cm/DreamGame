import * as T from 'three'
import { batch, flame, randomSequence } from './geometry.js'
import { clamp, height } from './terrain.js'

// Soft billowing edges come from overlapping wisps, built once without external image files.
function makeSmoke() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const ctx = canvas.getContext('2d'),
    rand = randomSequence(19)
  for (let i = 0; i < 52; i++) {
    const a = i * 2.397,
      r = rand() * 39,
      x = 64 + Math.cos(a) * r,
      y = 64 + Math.sin(a) * r,
      size = 24 + rand() * 10
    const paint = ctx.createRadialGradient(x, y, 0, x, y, size)
    paint.addColorStop(0, '#ffffff69')
    paint.addColorStop(1, '#ffffff00')
    ctx.fillStyle = paint
    ctx.fillRect(0, 0, 128, 128)
  }
  return new T.CanvasTexture(canvas)
}

export function atmosphere(scene, software) {
  const solid = batch(scene, 1800),
    light = batch(scene, 1600, true)
  const smoke = new T.InstancedMesh(
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({ transparent: true, map: makeSmoke(), opacity: 0.36, depthWrite: false }),
    520,
  )
  smoke.frustumCulled = false
  scene.add(smoke)
  const tmp = new T.Object3D(),
    color = new T.Color()
  function plume(x, y, z, size, tint, r) {
    if (size < 0.04 || smoke.count >= 520) return
    tmp.position.set(x, y, z)
    tmp.scale.set(size, size, 1)
    tmp.quaternion.copy(camera.quaternion)
    tmp.rotateZ(r)
    tmp.updateMatrix()
    smoke.setMatrixAt(smoke.count, tmp.matrix)
    smoke.setColorAt(smoke.count++, color.set(tint))
  }
  function blaze(x, h, z, t, size) {
    flame(light, x, h, z, t, size)
    for (let k = 0; k < 4; k++) {
      const q = (t * 0.46 + k * 0.247 + x * 0.1 + 100) % 1
      const dx = Math.cos(k * 31 + t * 1.7) * 0.21 * size
      plume(
        x + dx + q * size * 0.84,
        h + size * (0.71 + q * 1.6),
        z + dx,
        size * (0.37 + q) * Math.min(1, (1 - q) * 4),
        k % 2 ? 0x625956 : 0x372c29,
        q * 4 + x,
      )
      light.put('box', x + dx + q, h + size * (1.1 + q), z + dx, 0.06, 0.22, 0.068, 0xffb650, 0, -0.48)
    }
  }
  let camera
  return (g, time, activeCamera) => {
    camera = activeCamera
    solid.reset()
    light.reset()
    smoke.count = 0
    const H = (x, z) => height(g.chapter, x, z)
    // Act II in Jericho. Leave a doorway in the wall at the rescue objective.
    // Every course follows the same timeline in a saved replay and a live battle.
    if (g.chapter === 5) {
      const gap = -8,
        x = 9.6,
        age = g.skirmish ? -1 : g.time - 21
      for (let j = -11; j <= 11; j++) {
        const z = j * 2
        if (Math.abs(z - gap) < 2.5) continue
        const h = H(x, z)
        const f = clamp((age - Math.abs(z - gap) * 0.033) * 0.96, 0, 1)
        const tower = (j + 6) % 5 === 0
        const rows = tower ? 5 : 3
        for (let n = 0; n <= rows; n++) {
          const d = Math.sin(n * 11 + j * 19),
            offset = f * (d * n * 0.63 - 0.46)
          const y = h + 0.11 + n * 0.87 - Math.pow(f, 2) * n * 0.83
          const tint = [0x956141, 0xc7985e, 0xd7a264][(j + 12 + n) % 3]
          solid.put(
            'box',
            x + offset,
            y,
            z + f * d,
            tower ? 2.45 : 1.34,
            n ? 0.92 : 1.38,
            n === rows ? 1.11 : 2.12,
            tint,
            f * d,
            f * d * 1.18,
            f * 0.42,
          )
        }
        if (f > 0 && age < 3.4)
          plume(
            x - f * 2,
            h + 1.36 + f * 1.36,
            z,
            Math.min(6, 6 * f) * (1 - age / 3.4),
            0xeed4ad,
            z + age,
          )
      }
      const y = H(15, gap)
      solid.put('box', 15, y + 1.08, gap, 3.1, 2.61, 3.09, 0xcfa36e)
      solid.put('box', 15, y + 2.41, gap, 3.46, 0.29, 3.43, 0xecd091)
      solid.put('box', 15, y + 1.21, gap + 1.59, 0.87, 1.19, 0.12, 0x321f15)
      light.put('box', 15.1, y + 0.88, gap + 1.72, 0.16, 1.76, 0.08, 0xe62c20)
    }
    if (!g.skirmish && g.chapter === 6 && g.time >= 19) {
      for (let j = 0; j < 5; j++) {
        const z = (j - 2) * 6.2
        blaze(33.5, H(33.5, z), z, time, 3.6 + Math.sin(j))
      }
    }
    // Hail over the ridge even when the red player has moved their units to safety.
    if (!g.skirmish && g.chapter === 7 && g.time >= 11.6 && g.time < 15) {
      for (let j = 0; j < 88; j++) {
        const q = (j * 0.71 + time * 1.4) % 1
        const x = Math.sin(j * 7.53) * 11 + q * 2,
          z = Math.cos(j * 12.75) * 16
        const h = H(x, z) + (1 - q * q) * 11
        light.put('rock', x, h, z, 0.41, 0.53, 0.41, 0xefedfc, 0, j)
        light.put('box', x - 0.16, h + 1.08, z, 0.065, 1.65, 0.055, 0xc3dbf6, 0, 0.155)
        if (q > 0.84) plume(x, H(x, z) + 0.44, z, (q - 0.84) * 11, 0xefedfc, j * 0.3)
      }
    }
    for (const e of g.effects) {
      const q = (g.time - e.time) / (e.kind === 'hit' ? 0.52 : 1.4)
      if (q < 0 || q >= 1) continue
      const { x, z } = e,
        floor = H(x, z)
      if (e.kind === 'fire') {
        for (let i = 0; i < 3; i++) {
          const a = x + Math.cos(i * 2.1) * 1.38,
            b = z + Math.sin(i * 2.1) * 1.38
          blaze(a, H(a, b), b, time, (1 - q) * 5.9)
        }
      } else if (e.kind === 'rally') {
        for (let i = 0; i < 10; i++) {
          const a = i * 0.628 + q * 0.75,
            r = 1.65 + q * 1.98
          light.put(
            'box',
            x + r * Math.cos(a),
            floor + 0.71 + q * 3,
            z + r * Math.sin(a),
            0.059,
            (1 - q) * 1.52,
            0.057,
            0xffdb6e,
          )
        }
      } else if (['splash', 'fall', 'hail', 'hit'].includes(e.kind)) {
        const hit = e.kind === 'hit',
          fall = e.kind === 'fall'
        const n = hit ? 6 : 14
        for (let i = 0; i < n; i++) {
          const a = i * 2.4 + e.time * 2.11,
            r = q * (hit ? 2.4 : 4.4) * (1 - 0.3 * Math.sin(i * 7)),
            x1 = x + Math.cos(a) * r,
            z1 = z + Math.sin(a) * r
          const y = floor + 1.53 + q * ((hit ? 5 : 10) + Math.cos(i * 1.31) * 4 - q * (hit ? 6 : 13))
          const b = (1 - q) * (hit ? 0.112 : 0.287) * (i % 2 ? 0.72 : 1.32)
          if (fall) {
            solid.put(
              'rock',
              x1,
              y,
              z1,
              b * 1.8,
              b,
              b * 1.21,
              i % 2 ? 0x8a532e : 0xc19459,
              a + q * 7,
              q * 9,
            )
          } else {
            light.put('box', x1, y, z1, b, b * (hit ? 4 : 2), b, hit ? 0xffe18c : 0xd9fbff, a, q * 3 + i)
          }
        }
        if (fall) plume(x + q, floor + 1 + q * 2, z, 6 * Math.sin(q * 3.14), 0xb3966f, q)
      }
    }
    for (const u of g.units) {
      if (!u.hp || !u.moving || g.flood > 0.25 || u.hero) continue
      const cart = u.kind === 'cart',
        a = u.angle,
        steps = cart ? 7 : software ? 1 : 3
      for (let k = 0; k < steps; k++) {
        const q = (time * 0.79 + k * 0.37 + u.id * 0.79) % 1
        const d = (cart ? 6 : 2) * q + 1.52,
          offset = Math.sin(k * 16 + u.id) * 1.94
        const x = u.x - d * Math.cos(a) + offset * Math.sin(a),
          z = u.z + d * Math.sin(a) + offset * Math.cos(a)
        plume(
          x,
          H(x, z) + 0.48 + q * 0.63,
          z,
          Math.sin(q * Math.PI) * (cart ? 3 : 1.47),
          g.chapter === 1 ? 0x656b81 : 0xddbc8a,
          q * 1.4 + u.id,
        )
      }
    }
    smoke.instanceMatrix.needsUpdate = true
    if (smoke.instanceColor) smoke.instanceColor.needsUpdate = true
    solid.flush()
    light.flush()
  }
}
