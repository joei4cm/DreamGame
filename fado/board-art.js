import * as T from 'three'
import { group, box, bar, oval, batch, brass, wood, ivory, black } from './models.js'
import { loja, setting, tile } from './lisboa.js'
export const coats = [0x118cad, 0xc3394b, 0x288450, 0xe37820]
export const visitors = [0xb5bfca, 0x191728, 0x99501b, 0xf5ca70]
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
    piece.userData.round =
      !['town', 'market', 'guests'].includes(key) && !key.startsWith('stand') && !key.startsWith('shop')
    if (piece.userData.round) shadow(piece, key.startsWith('table') ? 3.1 : 1.65)
    parent.add(piece)
    return piece
  }
  function person(parent, color, role) {
    return copy(parent, role + color, (p) => {
      const staff = role === 'worker',
        critic = role === 'critic'
      bar(p, wood, 0, 0.075, 0, 0.49, 0.15)
      bar(p, brass, 0, 0.15, 0, 0.48, 0.07)
      bar(p, color, 0, 0.2, 0, 0.43, 0.06)
      for (const d of [-1, 1]) {
        oval(p, black, d * 0.135, 0.28, 0.048, 0.119, 0.085, 0.17)
        bar(p, black, d * 0.125, 0.42, 0, 0.105, 0.32)
        oval(p, color, d * 0.3, 0.805, 0, 0.104, 0.243, 0.116, d * 0.24)
        oval(p, 0xe99e68, d * 0.345, 0.614, 0.025, 0.085, 0.1, 0.09)
      }
      oval(p, color, 0, 0.78, 0, 0.322, 0.41, 0.245)
      box(p, ivory, 0, 0.949, 0.227, 0.13, 0.21, 0.036)
      for (const d of [-1, 1])
        oval(p, critic ? black : 0xa22529, d * 0.058, 1.004, 0.251, 0.069, 0.046, 0.024, d * 0.25)
      oval(p, 0xf6b578, 0, 1.313, 0.02, 0.318, 0.345, 0.302)
      oval(p, 0x391c19, 0, 1.466, -0.039, 0.334, 0.248, 0.316)
      for (const d of [-1, 1]) {
        oval(p, black, 0.122 * d, 1.304, 0.299, 0.025, 0.046, 0.022)
        oval(p, 0xe88f68, 0.181 * d, 1.22, 0.265, 0.059, 0.034, 0.022)
      }
      if (staff || critic) {
        bar(p, critic ? black : color, 0, 1.617, 0, 0.401, 0.062)
        bar(p, critic ? black : color, 0, 1.731, 0, 0.306, critic ? 0.33 : 0.2)
        bar(p, brass, 0, 1.682, 0, 0.313, 0.047)
      }
      if (critic) box(p, ivory, 0.27, 0.826, 0.247, 0.34, 0.399, 0.055, 0.18)
      if (staff) box(p, ivory, 0, 0.641, 0.227, 0.421, 0.27, 0.051)
    })
  }
  function artist(parent, i) {
    return copy(parent, 'band' + i, (p) => {
      const model = portrait(p, ['joao', 'vital', 'marina'][i])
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
          bar(p, brass, x, 0.045, 4.82, 1.142, 0.036)
          bar(p, 0x193031, x, 0.065, 4.82, 1.106, 0.041)
          bar(p, 0x235651, x, 0.091, 4.82, 0.979, 0.032)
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
  function house(parent, id) {
    return copy(parent, 'shop' + id, (p) => loja(p, id, lamp))
  }
  function stand(parent, width) {
    return copy(parent, 'stand' + width, (p) => {
      box(p, wood, 0, 0.059, 0, width, 0.121, 3.3)
      box(p, brass, 0, 0.141, 0, width - 0.071, 0.047, 3.222)
      box(p, 0x255251, 0, 0.177, 0, width - 0.141, 0.053, 3.1)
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
  return { person, artist, table, room, house, stand, reward }
}
