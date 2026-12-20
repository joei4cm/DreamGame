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
    piece.userData.round = !['town', 'market', 'guests'].includes(key)
    if (piece.userData.round) shadow(piece, key.startsWith('table') ? 3.1 : 1.65)
    parent.add(piece)
    return piece
  }
  function person(parent, color, role) {
    return copy(parent, role + color, (p) => {
      // Rounded birch cutout with a narrow bevel and a painted face.
      const s = new T.Shape()
      s.moveTo(-0.22, 1.21)
      s.bezierCurveTo(-0.53, 1.88, 0.53, 1.88, 0.22, 1.21)
      s.bezierCurveTo(0.62, 1.09, 1.03, 0.31, 0.39, 0.7)
      s.lineTo(0.26, 0.72)
      s.lineTo(0.56, 0.032)
      s.lineTo(0.155, 0.032)
      s.lineTo(0, 0.37)
      s.lineTo(-0.155, 0.032)
      s.lineTo(-0.56, 0.032)
      s.lineTo(-0.26, 0.72)
      s.lineTo(-0.39, 0.7)
      s.bezierCurveTo(-1.03, 0.31, -0.62, 1.09, -0.22, 1.21)
      const mesh = new T.Mesh(
        new T.ExtrudeGeometry(s, {
          depth: 0.29,
          bevelSegments: 3,
          bevelSize: 0.06,
          bevelThickness: 0.048,
        }),
        new T.MeshStandardMaterial({ color, roughness: 0.48 }),
      )
      mesh.position.z = -0.145
      mesh.rotation.x = -0.22
      p.add(mesh)
      if (role === 'worker') {
        for (const d of [-1, 1]) oval(p, ivory, d * 0.099, 1.053, -0.006, 0.121, 0.082, 0.033, d * 0.23)
        oval(p, brass, 0, 1.053, 0.018, 0.05, 0.05, 0.043)
        for (let j = 0; j < 2; j++)
          oval(p, brass, 0, 0.84 - j * 0.155, 0.035 + j * 0.034, 0.033, 0.033, 0.033)
      }
      if (role === 'critic') {
        box(p, ivory, 0, 0.892, 0.028, 0.378, 0.468, 0.054, -0.2)
        for (let i = 0; i < 3; i++) box(p, black, 0, 1 - i * 0.092, 0.062, 0.226, 0.024, 0.016, -0.2)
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
