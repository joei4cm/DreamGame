import { batch, flame } from './geometry.js'
import { height } from './terrain.js'

// A separate layer for buildings whose size, ownership and condition change in play.
export function settlements(scene) {
  const layer = batch(scene, 3000),
    lights = batch(scene, 140, true)
  return (g, time) => {
    layer.reset()
    lights.reset()
    for (const site of g.sites ?? []) {
      if (site.hp <= 0) continue
      const { x, z, s, kind } = site
      const ground = height(g.chapter, x, z)
      const dye = s === 0 ? 0x106ea5 : s === 1 ? 0xbd2d27 : 0xede1c1
      const built = kind === 'barracks' || kind === 'tower'
      const stage = built ? 0.15 + 0.85 * site.progress : 1
      const add = (type, a, b, d, w, h, l, c, ry = 0, rz = 0, rx = 0) =>
        layer.put(type, x + a, ground + b * stage, z + d, w, h * stage, l, c, ry, rz, rx)
      const box = (...args) => add('box', ...args)
      const log = (...args) => add('pole', ...args)
      const timber = 0x603519,
        cedar = 0xb0733a,
        marble = 0xf5d798,
        mud = 0xc29359,
        stone = 0x806049
      const tower = kind === 'tower',
        camp = kind === 'barracks',
        farm = kind === 'farm'
      const size = tower ? 2.57 : 4.1
      box(0, -0.68, 0, size, 1.74, size, stone)
      box(0, 0.18, 0, size + 0.13, 0.12, size + 0.13, farm ? 0x8e662f : 0xb09368)
      if (tower) {
        box(0, 1.86, 0, 2.24, 3.26, 2.24, mud)
        for (let k = 0; k < 3; k++) {
          box(0, 0.58 + k * 1.41, 0, 2.34, 0.14, 2.34, stone)
          for (const d of [-1, 1]) {
            box(d * 1.13, 2.64, k * 0.59 - 0.59, 0.08, 0.64, 0.16, 0x34251e)
            box(k * 0.59 - 0.59, 2.64, d * 1.13, 0.16, 0.64, 0.08, 0x34251e)
            box(d * 1.21, 4, k - 0.99, 0.41, 0.68, 0.54, marble)
            box(k - 0.99, 4, d * 1.21, 0.54, 0.68, 0.41, marble)
          }
        }
        box(0, 3.51, 0, 2.81, 0.47, 2.81, marble)
        box(0, 1, 1.13, 0.75, 1.55, 0.11, timber)
        for (const d of [-1, 1]) {
          box(d * 1.147, 2, 0, 0.065, 2.43, 0.6, dye)
          box(d * 0.83, 1.9, 1.14, 0.4, 2.61, 0.1, dye)
        }
        flame(lights, x, ground + 3.78 * stage, z, time, 1.17)
      } else if (camp) {
        // Goat-hair striped campaign tent with roof-ridge, awning, spears and shields.
        box(0, 0.97, -0.29, 3.62, 1.5, 2.6, 0x64351c)
        box(0, 0.98, 1.05, 1, 1.6, 0.12, 0x281911)
        for (const d of [-1, 1]) {
          for (let j = 0; j < 7; j++)
            box(d * 0.99, 2.05, j * 0.51 - 1.75, 2.27, 0.13, 0.54, j % 3 ? dye : marble, 0, -d * 0.41)
          box(d * 1.18, 0.88, 1.13, 1.33, 1.48, 0.15, dye)
          for (let j = 0; j < 4; j++) log(d * 1.85, 0.94, j - 1.81, 0.14, 1.8, 0.14, timber)
          for (let j = 0; j < 3; j++) {
            const a = d * (0.9 + 0.42 * j)
            log(a, 1.45, 1.47, 0.054, 2.4, 0.054, timber, 0, d * 0.13)
            add('tip', a - d * 0.16, 2.86, 1.47, 0.14, 0.44, 0.14, 0xe4e0cd, 0, d * 0.13)
            log(a, 0.68, 1.67, 0.58, 0.1, 0.58, cedar, 0, 0, 1.42)
            log(a, 0.68, 1.75, 0.39, 0.11, 0.39, dye, 0, 0, 1.42)
          }
        }
      } else if (farm) {
        for (let j = 0; j < 9; j++) {
          const a = (j - 4) * 0.43
          box(a, 0.31, 0.83, 0.3, 0.19, 2.28, 0x644326)
          for (let l = 0; l < 6; l++) {
            const h = 0.26 + 0.21 * Math.cos(l * 8 + j * 32)
            add(
              'tip',
              a,
              0.38 + h * 0.46,
              -0.04 + l * 0.36,
              0.43,
              0.42 + h,
              0.41,
              (j + l) % 3 ? 0xffcc4c : 0xc7a434,
              0,
              0.18,
            )
          }
        }
        for (const a of [-1, 0, 1]) {
          log(a * 1.21, 0.97, -1.09, 1, 1.52, 1, mud)
          add('tip', a * 1.21, 1.96, -1.09, 1.48, 1, 1.48, marble)
          box(a * 1.21, 0.65, -0.57, 0.44, 0.68, 0.14, 0x513119)
        }
      } else {
        for (let j = 0; j < 3; j++)
          for (let l = 0; l < 4 - j; l++) {
            const a = l * 0.53 + j * 0.26 - 0.91
            log(a, 0.51 + j * 0.44, 0.31, 0.55, 2.8, 0.55, timber, 0, 0, Math.PI / 2)
            log(a, 0.51 + j * 0.44, 1.72, 0.36, 0.06, 0.36, marble, 0, 0, Math.PI / 2)
          }
        for (const a of [-1, 1]) {
          box(a * 1.24, 0.91, 0.01, 0.14, 1.34, 0.14, cedar)
          log(a * 1.52, 1.1, -1, 0.84, 1.8, 0.84, timber)
          log(a * 1.52, 2, -1, 0.7, 0.06, 0.7, marble)
        }
        box(1.41, 2.41, -1, 0.09, 1.14, 0.09, cedar, 0, 0.6)
        box(1.57, 2.15, -1, 0.65, 0.26, 0.16, 0xbcc3c5, 0, 0.61)
      }
      const y = tower ? 5.7 : 3.42
      log(0, y / 2, -0.65, 0.105, y, 0.105, timber)
      box(0.62, y - 0.48, -0.65, 1.34, 0.82, 0.07, dye)
      box(0.62, y - 0.48, -0.65, 0.44, 0.44, 0.1, 0xffce68, 0, 0.79)
      if (built && site.hp < site.max * 0.5)
        for (const d of [-1, 1])
          flame(lights, x + d, ground + (tower ? 3.8 : 1.9) * stage, z + 0.9, time, 1.85)
    }
    layer.flush()
    lights.flush()
  }
}
