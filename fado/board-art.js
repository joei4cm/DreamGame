import * as T from 'three'
import { likeness } from './balance.js'
import { group, box, bar, oval, batch, brass, wood, ivory, black } from './models.js'
import { setting, tile } from './lisboa.js'
export const coats = [0x119aba, 0xffb41b, 0x879537, 0x8a4fb3]
export const visitors = [0xb5bfca, 0x191728, 0x99501b, 0xff9584]
const lamp = new T.MeshBasicMaterial({ color: 0xffe6a8 })
// Shared, baked figurines. Only their transforms and illumination change.
export function atelier(portrait) {
  const prototypes = new Map()
  // Soft contact shadows stay visible with low-power shadow maps disabled.
  const plane = new T.PlaneGeometry(1, 1)
  const shade = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader:
      'varying vec2 pt; void main(){pt=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:
      'varying vec2 pt; void main(){gl_FragColor=vec4(.035,.01,.015,.78*(1.-smoothstep(.12,.5,length(pt))));}',
  })
  function shadow(piece, r) {
    const mesh = new T.Mesh(plane, shade)
    mesh.rotation.x = -Math.PI / 2
    mesh.position.set(0.085, 0.007, 0.035)
    mesh.scale.set(r, r, 1)
    piece.add(mesh)
  }
  function copy(parent, key, build) {
    if (!prototypes.has(key)) {
      const root = new T.Group()
      build(root)
      batch(root)
      prototypes.set(key, root)
    }
    const piece = prototypes.get(key).clone()
    piece.userData.round = !['town', 'market', 'guests', 'rack'].includes(key)
    if (piece.userData.round) shadow(piece, key.startsWith('table') ? 3.1 : 1.65)
    parent.add(piece)
    return piece
  }
  function person(parent, color, role) {
    return copy(parent, role + color, (p) => {
      const critic = role === 'critic',
        waiter = role === 'worker'
      const timber = 0x412035,
        skin = critic ? 0xf7b282 : color === visitors[1] ? 0xb56441 : 0xf2a56e
      const hair = critic ? 0x702a1a : color === visitors[0] ? 0x776163 : 0x281628
      // Angle the miniature towards the viewer. Feet sit on a brass-edged base.
      bar(p, timber, 0, 0.046, 0, 0.578, 0.09)
      bar(p, brass, 0, 0.098, 0, 0.57, 0.042)
      bar(p, color, 0, 0.129, 0, 0.547, 0.043)
      const body = group(p, 0, 0.15, 0.27)
      body.rotation.x = -0.49
      for (const s of [-1, 1]) {
        oval(body, black, s * 0.17, 0.13, 0.025, 0.157, 0.128, 0.18)
        oval(body, color, s * 0.17, 0.3, 0, 0.14, 0.21, 0.14)
      }
      oval(body, color, 0, 0.56, 0, 0.381, 0.412, 0.267)
      oval(body, ivory, 0, 0.683, 0.2, 0.156, 0.233, 0.068)
      for (const s of [-1, 1]) {
        oval(body, color, s * 0.368, 0.626, 0, 0.143, 0.299, 0.156, s * 0.38)
        oval(body, skin, s * 0.438, 0.435, 0.11, 0.113, 0.117, 0.116)
        oval(body, skin, s * 0.359, 1.062, 0, 0.072, 0.107, 0.067)
      }
      oval(body, skin, 0, 1.094, 0, 0.394, 0.373, 0.338)
      oval(body, hair, 0, 1.324, -0.057, 0.417, 0.216, 0.353)
      oval(body, hair, -0.196, 1.286, 0.187, 0.209, 0.081, 0.093, 0.42)
      for (const s of [-1, 1]) {
        oval(body, black, s * 0.144, 1.104, 0.317, 0.034, 0.055, 0.022)
        oval(body, ivory, s * 0.144 - 0.01, 1.124, 0.339, 0.011, 0.014, 0.008)
        oval(body, hair, s * 0.151, 1.202, 0.302, 0.068, 0.018, 0.018, s * -0.11)
        oval(body, 0xe97655, s * 0.216, 1.012, 0.274, 0.053, 0.023, 0.026)
        oval(body, 0x812926, s * 0.031, 0.944, 0.311, 0.045, 0.013, 0.013, s * 0.34)
        oval(body, waiter ? black : color, s * 0.079, 0.778, 0.265, 0.099, 0.061, 0.032, s * 0.21)
      }
      oval(body, brass, 0, 0.777, 0.296, 0.038, 0.04, 0.032)
      if (waiter) {
        for (const s of [-1, 1]) oval(body, color, s * 0.192, 0.54, 0.209, 0.145, 0.233, 0.056, s * 0.34)
        for (let j = 0; j < 2; j++) oval(body, brass, 0, 0.626 - j * 0.135, 0.28, 0.032, 0.032, 0.022)
        // A small round toque in the restaurant's colour and a white band.
        bar(body, ivory, 0, 1.395, -0.013, 0.407, 0.095)
        oval(body, color, 0, 1.512, -0.036, 0.447, 0.145, 0.399)
        oval(body, brass, 0, 1.502, 0.361, 0.052, 0.046, 0.016)
      } else {
        bar(body, color, 0, 1.394, 0, 0.451, 0.075)
        oval(body, color, 0, 1.467, -0.045, 0.345, 0.132, 0.336)
      }
      if (critic) {
        box(body, ivory, 0.26, 0.502, 0.278, 0.349, 0.401, 0.041, -0.18)
        for (let j = 0; j < 3; j++)
          box(body, black, 0.26, 0.58 - j * 0.066, 0.31, 0.216, 0.019, 0.018, -0.18)
      }
    })
  }
  function artist(parent, i, name) {
    const variant = likeness(i, name)
    return copy(parent, 'band' + i + '-' + variant, (p) => {
      const model = portrait(p, ['joao', 'vital', 'marina'][i], variant)
      model.root.scale.setScalar(0.687)
      model.root.position.y = 0.133
      bar(p, wood, 0, 0.058, 0, 0.604, 0.117)
      bar(p, brass, 0, 0.125, 0, 0.591, 0.053)
      bar(p, [0x1f6972, 0x8f1636, 0x376348][i], 0, 0.155, 0, 0.566, 0.023)
    })
  }
  function table(parent, n) {
    return copy(parent, 'table' + n, (p) => {
      bar(p, wood, 0, 0.38, 0, 0.22, 0.76)
      bar(p, brass, 0, 0.73, 0, 1.08, 0.12)
      bar(p, 0x98213b, 0, 0.812, 0, 1.046, 0.075)
      bar(p, ivory, 0, 1, 0, 0.071, 0.32)
      oval(p, lamp, 0, 1.214, 0, 0.063, 0.123, 0.063)
      for (let j = 0; j < n; j++) {
        const a = (j * Math.PI * 2) / n + 0.16,
          x = Math.cos(a),
          z = Math.sin(a)
        setting(p, x * 0.722, 0.87, z * 0.722, j)
        bar(p, wood, x * 1.31, 0.237, z * 1.31, 0.292, 0.471)
        bar(p, 0x197063, x * 1.31, 0.488, z * 1.31, 0.28, 0.084)
      }
    })
  }
  function room(parent, kind) {
    return copy(parent, kind, (p) => {
      if (kind === 'rack') {
        box(p, wood, 1.43, -0.27, -1.72, 15.3, 0.4, 11.93)
        box(p, brass, 1.43, -0.073, -1.72, 15.16, 0.1, 11.87)
        box(p, 0x10423f, 1.43, -0.037, -1.72, 15, 0.09, 11.73)
        for (const x of [6.25, 8.96]) box(p, brass, x, 0.03, -1.72, 0.05, 0.035, 11.71)
        for (const z of [-7.19, 3.75]) box(p, tile(5, 1), 7.59, 0.033, z, 2.64, 0.04, 0.61)
        for (let i = 0; i < 3; i++) {
          const z = (-3.26 + 2.43 * i) / 0.64
          bar(p, brass, 7.59, 0.045, z, 0.94, 0.036)
          bar(p, 0x182935, 7.59, 0.065, z, 0.89, 0.041)
          bar(p, 0x235651, 7.59, 0.091, z, 0.79, 0.032)
        }
        return
      }
      box(p, 0x311a15, 0, -0.276, 0, 12.5, 0.4, 15.15)
      box(p, brass, 0, -0.089, 0, 12.27, 0.08, 14.98)
      box(p, kind === 'market' ? 0x55212a : 0x11433f, 0, -0.044, 0, 12.12, 0.084, 14.81)
      const mosaic = tile(18, 1)
      for (const d of [-1, 1]) {
        box(p, mosaic, 0, 0.012, 7.11 * d, 12.08, 0.04, 0.47)
        box(p, brass, 0, 0.033, 6.835 * d, 12.02, 0.038, 0.059)
        box(p, brass, 5.94 * d, 0.024, 0, 0.045, 0.049, 14.21)
      }
      for (const z of [-2.62, 1.98]) {
        box(p, wood, 0, 0.004, z, 11.82, 0.048, 0.16)
        box(p, brass, 0, 0.032, z, 11.82, 0.028, 0.035)
      }
      if (kind === 'town') {
        for (const x of [-3.846, 0, 3.846]) {
          bar(p, brass, x, 0.045, 5.87, 0.919, 0.036)
          bar(p, 0x193031, x, 0.065, 5.87, 0.887, 0.041)
          bar(p, 0x235651, x, 0.091, 5.87, 0.83, 0.032)
        }
      }
      if (kind === 'market') {
        for (let i = 0; i < 14; i++)
          box(p, i % 2 ? 0x843e23 : 0x70341d, (i - 6.5) * 0.82, 0.035, 4.385, 0.807, 0.081, 4.52)
        for (const s of [-1, 1])
          for (let j = 0; j < 3; j++)
            bar(p, j % 2 ? 0x84122c : 0xa52033, s * (5.58 + 0.117 * j), 1.062, 3.929, 0.155, 2.14)
      }
    })
  }
  function reward(parent, event) {
    const [k, t, c] = event.action
    if (['clap', 'dismiss', 'raise', 'post', 'sign'].includes(k)) return artist(parent, t)
    if (k === 'bar' || k === 'return')
      return person(parent, visitors[k === 'bar' ? c : 3], k === 'bar' ? 'guest' : 'critic')
    if (['note', 'bonusNote', 'compose'].includes(k))
      return copy(parent, 'music' + t, (p) => {
        const color = [0xffd76b, 0x7ddfff, 0x80ffba, 0xff89c3][t]
        for (const x of [-0.3, 0.3]) {
          oval(p, color, x - 0.15, 0.32 + x * 0.25, 0, 0.24, 0.169, 0.129, 0.2)
          box(p, color, x, 0.81 + x * 0.25, 0, 0.094, 0.97, 0.102)
        }
        box(p, color, 0, 1.27, 0, 0.712, 0.188, 0.12, 0.23)
      })
    return copy(parent, 'medal', (p) => {
      for (let i = 0; i < 4; i++) bar(p, brass, 0, 0.15 + i * 0.18, 0, 0.53, 0.16)
      bar(p, ivory, 0, 0.783, 0, 0.351, 0.033)
    })
  }
  return { person, artist, table, room, reward }
}
