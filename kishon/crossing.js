import * as T from 'three'
import { batch } from './geometry.js'
import { height, clamp } from './terrain.js'

// Keep the water entirely on the level group, so switching chapters disposes its GPU buffers.
export function crossing(level) {
  const waves = []
  const people = batch(level, 320)
  for (const side of [-1, 1]) {
    const geo = new T.PlaneGeometry(1, 1, 48, 84)
    const mat = new T.MeshStandardMaterial({
      side: T.DoubleSide,
      vertexColors: true,
      roughness: 0.28,
      metalness: 0.22,
    })
    const surf = new T.Mesh(geo, mat)
    surf.frustumCulled = false
    const pos = geo.attributes.position
    const rgb = new T.BufferAttribute(new Float32Array(pos.count * 3), 3)
    geo.setAttribute('color', rgb)
    level.add(surf)
    waves.push({ geo, pos, rgb, side })
  }
  return (g, t) => {
    const escort = g.mission?.score[0] ?? 0
    const split = g.skirmish ? 1 : clamp((g.time - 4) / 3, 0, 1) * clamp((36 - escort) / 3, 0, 1)
    for (const { geo, pos, rgb, side } of waves) {
      for (let i = 0; i < pos.count; i++) {
        const a = (i % 49) / 48,
          b = Math.floor(i / 49) / 84
        const x = -27 + a * 15 + 0.23 * Math.sin(22 * b + t)
        const swell = Math.sin(a * 19 + t * 2 + side) + Math.sin(a * 32 - b * 36 - t * 2.6)
        const edge = Math.min(1, Math.min(a, 1 - a) * 9)
        const z = side * (split * (4.7 + swell * 0.21) + b * b * 64 + b * 2)
        const crest = Math.sin(Math.min(1, b * 6) * Math.PI)
        const curl = split * crest ** 2
        const y =
          (0.72 + curl * (3.1 + 0.34 * swell) + 0.14 * swell + 0.11 * Math.sin(b * 81 + 8 * a - t * 3)) *
          edge
        const foam = Math.min(
          1,
          (1 - edge) * 0.8 +
            Math.max(0, curl - 0.71) * 3 +
            Math.max(0, swell - 1.52) +
            0.37 * Math.max(0, 1 - b * 32),
        )
        pos.setXYZ(i, x, y, z)
        rgb.setXYZ(
          i,
          0.01 + 0.71 * foam,
          0.15 + 0.15 * crest + 0.56 * foam,
          0.22 + 0.14 * crest + 0.54 * foam,
        )
      }
      geo.computeVertexNormals()
      pos.needsUpdate = rgb.needsUpdate = true
    }
    people.reset()
    if (g.mission) {
      for (let i = 0; i < 27; i++) {
        const row = Math.floor(i / 3),
          lane = (i % 3) - 1
        const progress = clamp((escort - row * 3.6) / 7.2, 0, 1)
        const x = -11 - 18 * progress + row * 0.64 + Math.sin(i * 72) * 0.43 - progress * row * 1.34
        const z = lane * 1.52 + Math.cos(i * 7) * 0.39
        const h = height(26, x, z) + (progress > 0 && progress < 1 ? 0.075 * Math.sin(t * 9 + i) : 0)
        const b = i % 4 ? 0.96 : 0.74
        const put = people.put
        put(
          'tip',
          x,
          h + 0.47 * b,
          z,
          0.77 * b,
          1.37 * b,
          0.69 * b,
          [0x905042, 0x465f75, 0xc29954, 0xe3d4bd][i % 4],
        )
        put('rock', x, h + 1.1 * b, z, 0.39 * b, 0.49 * b, 0.44 * b, 0x9c5e33)
        put('rock', x, h + 1.26 * b, z, 0.5 * b, 0.28 * b, 0.47 * b, 0xf8dcab)
        put('box', x + 0.26 * b, h + 0.73 * b, z, 0.38 * b, 0.51 * b, 0.51 * b, 0x643d22)
        if (i % 3 === 0) put('pole', x - 0.28, h + 0.7, z + 0.32, 0.055, 1.48, 0.055, 0x754322, 0, -0.12)
      }
    }
    people.flush()
  }
}
