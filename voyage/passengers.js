import { sculpt } from './miniature.js'
import { colors } from './transport.js'
const gold = 0xffbc30,
  white = 0xfff5db,
  ink = 0x172640,
  red = 0xd73821,
  blue = 0x187eac,
  teal = 0x05887b,
  coal = 0x36394b
const sides = [-1, 1]
export function passenger(id, kind) {
  const { faces, ball: S, beam: L, box: B, drum: D, lathe: R } = sculpt()
  const c = parseInt(colors[id].slice(1), 16)
  const x = [0, -0.44, -0.35, -0.38, -0.43, 0, -0.28][kind],
    y = [0, 0.83, 0.26, 0.87, 0.4, 0.47, 0.26][kind]
  // Horns, scarf, mittens, eyes and highlights share the same space as the vehicle.
  S(c, x, y + 1.33, 0, 1, 1.09, 0.85, 16)
  S(white, x, y + 0.91, 0.56, 0.63, 0.68, 0.33)
  S(c, x, y + 2.09, 0, 1.15, 0.99, 1, 18)
  for (const a of sides) {
    const dx = x + 0.81 * a
    S(ink, dx, y + 0.24, 0.13, 0.38, 0.24, 0.49)
    L(gold, [dx, y + 2.59, -0.19], [dx + 0.23 * a, y + 3.55, -0.08], 0.36, 0.04, 10)
    L(red, [dx + 0.09 * a, y + 2.94, -0.15], [dx + 0.14 * a, y + 3.16, -0.12], 0.26, 0.17)
    S(c, x + 1.04 * a, y + 1.05, 0, 0.3, 0.53, 0.31)
    const eye = x + 0.445 * a
    S(white, eye, y + 2.26, 0.84, 0.47, 0.52, 0.28, 16)
    S(ink, eye + 0.06, y + 2.25, 1.045, 0.278, 0.334, 0.149, 16)
    S(0xffffff, eye + 0.14, y + 2.41, 1.17, 0.102)
    S(0xff9681, x + 0.78 * a, y + 1.88, 0.72, 0.17, 0.105, 0.13)
  }
  S(ink, x + 0.06, y + 1.76, 0.94, 0.26, 0.159, 0.07)
  S(0xff7d74, x + 0.06, y + 1.696, 1, 0.162, 0.065, 0.025)
  D(gold, x, y + 1.22, 0, 1.062, 0.24, 1.06, 16, 0.91)
  L(gold, [x - 0.72, y + 1.48, 0], [x - 1.92, y + 1.21, -0.51], 0.18, 0.23)
  if (!kind) return faces
  function wheel(x, y, r) {
    for (const a of sides) {
      const z = a * 0.94
      L(ink, [x, y, z * 0.74], [x, y, z * 1.13], r)
      L(cream, [x, y, z], [x, y, z * 1.16], r * 0.61)
      L(red, [x, y, z * 1.15], [x, y, z * 1.21], r * 0.31)
    }
  }
  const cream = 0xffd16a
  switch (kind) {
    case 1:
      B(red, 0, 0.31, 0, 4.24, 0.44, 2)
      B(teal, -0.81, 0.72, 0, 2.28, 0.78, 2.03)
      L(teal, [0.24, 1.13, 0], [1.97, 1.13, 0], 0.73)
      L(coal, [1.88, 1.13, 0], [2.11, 1.13, 0], 0.72)
      L(gold, [2.1, 1.13, 0], [2.18, 1.13, 0], 0.4)
      D(coal, 1.46, 1.68, 0, 0.26, 0.75, 0.36)
      D(gold, 1.46, 2.43, 0, 0.49, 0.19)
      for (const a of [-1.29, 0, 1.27]) wheel(a, 0.29, 0.55)
      L(white, [-1.31, 0.21, 1.17], [1.26, 0.3, 1.17], 0.09)
      break
    case 2:
      B(red, 0, 0.32, 0, 4.36, 0.72, 2.16, 3.92, 2)
      B(gold, 0, 0.93, 0, 4.15, 0.25, 2.15)
      B(white, 2.18, 0.34, 0, 0.32, 0.28, 2.29)
      for (const a of sides) {
        S(cream, 2.11, 0.86, a * 0.71, 0.19, 0.24, 0.27)
        wheel(a * 1.32, 0.27, 0.56)
        B(blue, 0.81, 1.18, a * 0.41, 0.14, 0.66, 0.84)
      }
      B(white, 0.82, 1.82, 0, 0.12, 0.11, 1.99)
      break
    case 3:
      B(blue, 0, 0.08, 0, 3.64, 0.68, 1.55, 5.15, 2.19)
      B(white, 0, 0.71, 0, 5.15, 0.47, 2.2, 5.46, 2.36)
      B(red, 0, 1.14, 0, 5.48, 0.19, 2.4)
      for (let k = -2; k <= 2; k++) S(0x1e3d54, k * 0.84, 0.92, 1.16, 0.16, 0.16, 0.09)
      D(coal, -1.86, 1.33, 0, 0.33, 1.05)
      D(red, -1.86, 2.27, 0, 0.37, 0.32)
      break
    case 4:
      S(gold, -0.36, 0.81, 0, 2.49, 0.69, 0.76)
      L(red, [1.15, 0.81, 0], [1.68, 0.81, 0], 0.67, 0.53)
      S(coal, 1.76, 0.82, 0, 0.34, 0.28, 0.28)
      for (const h of [0.49, 1.59]) B(red, 0.59, h, 0, 1.09, 0.15, 5.3)
      for (const a of sides) L(cream, [0.75, 0.5, 2.08 * a], [0.75, 1.66, 2.08 * a], 0.08)
      S(red, -2.37, 1.14, 0, 0.43, 0.86, 0.18)
      S(white, 2.07, 0.84, 0, 0.066, 1.17, 0.16)
      wheel(0.28, 0, 0.32)
      break
    case 5:
      B(0xb05d2a, 0, 0.07, 0, 1.89, 0.96, 1.58, 2.39, 2.05)
      B(gold, 0, 0.96, 0, 2.51, 0.2, 2.14)
      for (const a of sides) L(0x764431, [a, 1, 0], [a * 1.42, 4.79, 0], 0.062)
      for (let j = 0; j < 10; j++) {
        const t = (j * Math.PI) / 5
        S(j % 2 ? gold : red, 0.99 * Math.cos(t), 5.81, 0.99 * Math.sin(t), 1.16, 1.81, 1.16)
      }
      R(red, 0, 3.8, 0, [
        [0, 0.52],
        [0.93, 1.47],
        [1.6, 1.77],
      ])
      break
    case 6:
      for (const a of sides) {
        L(red, [-2, 0.16, a], [2.19, 0.16, a], 0.16)
        L(red, [2.19, 0.16, a], [2.67, 0.81, a], 0.16)
        B(0x764431, 0, 0.19, a, 0.96, 0.55, 0.14)
      }
      B(gold, 0, 0.68, 0, 4.4, 0.24, 2.38)
      break
  }
  return faces
}
