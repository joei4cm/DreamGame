import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { height } from './terrain.js'
import { batch, flame } from './geometry.js'
const gold = 0xeeb65a,
  bronze = 0xae6a33,
  iron = 0x939dae,
  linen = 0xffedc1,
  leather = 0x4b291d,
  wood = 0x6c3c20,
  skin = 0xc68453
const dyes = [
  [0x174a74, 0x3c9fbd],
  [0x8c1e25, 0xe55232],
]
// Build a single coloured model per regiment. The extra attribute marks groups of vertices
// that pivot around the hip, shoulder, axle or the mast in the shared vertex shader.
export function model(kind, side, hero, low) {
  const [cloth, trim] = dyes[side],
    parts = []
  const face = hero && !side ? 0xd99c67 : [0xb87241, 0xac643b, 0xc68551][(kind.length + side) % 3]
  function add(g, x, y, z, c, angle = 0, joint = 0, ry = 0, rx = 0) {
    if (g.index) g = g.toNonIndexed()
    g.rotateX(rx)
    g.rotateZ(angle)
    g.rotateY(ry)
    g.translate(x, y, z)
    g.deleteAttribute('uv')
    const n = g.attributes.position.count,
      colors = new Float32Array(n * 3),
      paint = new T.Color(c)
    for (let i = 0; i < n; i++) paint.toArray(colors, 3 * i)
    g.setAttribute('color', new T.BufferAttribute(colors, 3))
    g.setAttribute('joint', new T.BufferAttribute(new Float32Array(n).fill(joint), 1))
    parts.push(g)
  }
  const box = (x, y, z, w, h, d, ...a) => add(new T.BoxGeometry(w, h, d), x, y, z, ...a)
  const tube = (x, y, z, r, h, c, tilt = 0, j = 0, r2 = r, segments = low ? 5 : 8) =>
    add(new T.CylinderGeometry(r2, r, h, segments), x, y, z, c, tilt, j)
  const gem = (x, y, z, w, h, d, c, j = 0) =>
    add(new T.IcosahedronGeometry(0.5).scale(w, h, d), x, y, z, c, 0, j)
  const hoop = (x, y, z, r, b, c, j = 0) =>
    add(new T.TorusGeometry(r, b, 4, low ? 9 : 14), x, y, z, c, 0, j)
  if (kind === 'standard') {
    tube(0, 2.15, 0, 0.049, 4.3, leather)
    tube(0, 4.56, 0, 0.15, 0.56, gold, 0, 0, 0)
    gem(0, 4.19, 0, 0.32, 0.32, 0.32, gold)
    // Double-sided woven standard with gold hem and split tail.
    const flag = new T.PlaneGeometry(2.1, 1.23, 17, 9),
      v = flag.attributes.position
    for (let i = 0; i < v.count; i++) {
      const x = v.getX(i) + 1.05,
        y = v.getY(i)
      v.setXYZ(i, -x + Math.max(0, x - 1.5) * (0.82 - Math.abs(y) * 1.4), 3.36 + y, 0)
    }
    add(flag, 0, 0, 0, cloth, 0, 8)
    const col = parts.at(-1).attributes.color,
      pos = parts.at(-1).attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = -pos.getX(i),
        y = pos.getY(i) - 3.36
      if (x < 0.15 || Math.abs(y) > 0.55 || Math.abs(x - 0.86) + Math.abs(y) < 0.38)
        col.setXYZ(i, 1, 0.69, 0.21)
    }
  } else if (kind === 'cart') {
    box(-0.3, 0.68, 0, 1.55, 0.25, 1.72, wood)
    box(0.41, 1, 0, 0.2, 0.78, 1.71, cloth)
    for (const d of [-1, 1]) {
      box(-0.2, 1, d * 0.81, 1.4, 0.65, 0.13, bronze)
      box(-0.2, 1.34, d * 0.81, 1.5, 0.09, 0.19, gold)
      hoop(-0.28, 0.67, d * 0.99, 0.64, 0.094, leather, 6)
      for (let k = 0; k < 4; k++)
        box(-0.28, 0.67, d * 0.99, 1.27, 0.063, 0.085, bronze, (k * Math.PI) / 4, 6)
      gem(-0.28, 0.67, d * 1.03, 0.3, 0.3, 0.33, gold)
      const hair = d < 0 ? 0x4d2c22 : 0x8d4725,
        z = d * 0.64
      gem(1.93, 1.17, z, 2.33, 1.22, 0.87, hair)
      if (low) box(2.68, 1.78, z, 0.58, 1.39, 0.54, hair, -0.41)
      else {
        tube(2.639, 1.763, z, 0.412, 1.44, hair, -0.423, 0, 0.272)
        gem(1.3, 1.28, z, 0.969, 1.012, 0.877, hair)
        gem(2.402, 1.27, z, 0.99, 1.126, 0.822, hair)
        for (let k = 0; k < 6; k++)
          gem(2.21 + k * 0.105, 1.55 + k * 0.199, z, 0.34, 0.414, 0.26, 0x281d15)
        for (const k of [-1, 1]) {
          gem(3.17, 2.381, z + k * 0.253, 0.111, 0.111, 0.096, 0x1e1714)
          gem(3.623, 2.091, z + k * 0.177, 0.135, 0.103, 0.094, 0x462a21)
          box(3.345, 2.158, z + k * 0.271, 0.709, 0.061, 0.051, leather, -0.253)
          box(2.91, 2.281, z + k * 0.266, 0.091, 0.481, 0.075, leather, -0.26)
          gem(3.04, 2.138, z + k * 0.279, 0.138, 0.14, 0.127, gold)
          box(1.559, 2, z + k * 0.292, 2.99, 0.035, 0.033, leather, 0.096)
        }
        for (let k = 0; k < 3; k++)
          tube(0.81 + k * 0.091, 1.168, z, 0.073, 0.954, 0x31251b, -0.32 - k * 0.18, 0, 0.096)
        for (let k = 0; k < 5; k++) {
          const a = k * 0.26 - 0.74
          box(
            -0.22 + 0.26 * Math.sin(a),
            2.311 + 0.262 * Math.cos(a),
            d * 0.34,
            0.093,
            0.184,
            0.081,
            trim,
            -a,
          )
        }
        box(-0.25, 1.04, d * 0.916, 0.44, 0.45, 0.067, cloth, 0.78)
        gem(-0.25, 1.04, d * 0.96, 0.19, 0.19, 0.16, gold)
      }
      box(2.56, 2, z, 0.23, 1.25, 0.57, 0x281f1a, -0.45)
      gem(3.15, 2.3, z, 1.09, 0.68, 0.58, hair)
      box(3.48, 2.13, z, 0.47, 0.39, 0.47, hair, -0.31)
      tube(2.98, 2.68, z, 0.115, 0.42, hair, 0.28, 0, 0)
      box(3.29, 2.2, z, 0.08, 0.55, 0.58, gold, -0.37)
      box(1.62, 1.44, z, 1.04, 0.36, 0.93, cloth)
      box(1.05, 0.99, z, 0.17, 1.07, 0.88, gold)
      box(0.84, 1.1, z, 0.25, 1.2, 0.27, leather, 0.51)
      for (const k of [-1, 1])
        for (const m of [-1, 1]) {
          const joint = (k > 0 ? 5 : 4) * m * k * d
          if (low) box(1.9 + k * 0.63, 0.56, z + m * 0.19, 0.19, 1.16, 0.19, hair, k * 0.1, joint)
          else {
            tube(1.9 + k * 0.61, 0.871, z + m * 0.19, 0.113, 0.79, hair, -k * 0.132, joint, 0.21)
            tube(1.9 + k * 0.637, 0.342, z + m * 0.19, 0.073, 0.506, hair, k * 0.195, joint, 0.108)
            tube(1.9 + k * 0.658, 0.179, z + m * 0.19, 0.085, 0.129, linen, k * 0.195, joint)
          }
          box(1.9 + k * 0.67, 0.085, z + m * 0.19, 0.26, 0.17, 0.24, 0x211a18, 0, joint)
        }
      box(1.42, 1.71, z, 3.15, 0.046, 0.052, wood, 0.29)
      tube(-0.24, 1.41, d * 0.34, 0.27, 0.99, cloth, 0, 0, 0.34)
      gem(-0.24, 2.06, d * 0.34, 0.56, 0.62, 0.53, skin)
      tube(-0.24, 2.3, d * 0.34, 0.35, 0.31, bronze, 0, 0, 0.22)
      box(0.1, 1.84, d * 0.34, 0.81, 0.18, 0.19, skin)
    }
    tube(1.56, 0.88, 0, 0.076, 3.37, wood, 1.57)
    tube(-0.23, 2.27, -0.48, 0.044, 2.6, gold, -0.3)
  } else {
    const heavy = (hero && side) || kind === 'guard',
      armor = heavy || kind === 'axe',
      range = kind === 'bow' || kind === 'sling',
      archer = kind === 'bow',
      sling = kind === 'sling'
    const hat = armor ? bronze : side ? iron : linen
    const crest = side ? 0xf36a34 : 0x70c3cd
    const hair = 0x291b1c
    // The cross-sections follow anatomy rather than joining primitive solids at the waist.
    const contour = (x, y, z, rows, paint, joint = 0, angle = 0, n = 8, pleats = 0) => {
      const vertices = [],
        ix = []
      for (let l = 0; l < rows.length; l++) {
        const [h, rx, rz, dx = 0] = rows[l]
        for (let i = 0; i < n; i++) {
          const a = ((i + 0.5) * Math.PI * 2) / n,
            f = 1 + (i % 2 ? 1 : -1) * pleats
          vertices.push(Math.cos(a) * rx * f + dx, h, Math.sin(a) * rz * f)
          if (l > 0) {
            const u = n * (l - 1) + i,
              v = n * (l - 1) + ((i + 1) % n)
            ix.push(u, u + n, v, v, u + n, v + n)
          }
        }
      }
      const geometry = new T.BufferGeometry()
      geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
      geometry.setIndex(ix)
      geometry.computeVertexNormals()
      add(geometry, x, y, z, paint, angle, joint)
    }
    const link = (a, b, diameter, paint, joint = 0) => {
      const dx = b[0] - a[0],
        dy = b[1] - a[1],
        dz = b[2] - a[2]
      const yAxis = new T.Vector3(0, 1, 0),
        axis = new T.Vector3(dx, dy, dz)
      const shape = new T.CylinderGeometry(0.46 * diameter, 0.54 * diameter, axis.length(), 6)
      shape.applyQuaternion(new T.Quaternion().setFromUnitVectors(yAxis, axis.normalize()))
      add(shape, a[0] + dx / 2, a[1] + dy / 2, a[2] + dz / 2, paint, 0, joint)
    }
    if (low) {
      // Far ranks keep the same silhouette and animation with few faces per part.
      for (const s of [-1, 1]) {
        box(0.014, 0.424, 0.123 * s, 0.18, 0.81, 0.159, leather, 0, s)
        box(0.21, 1.19, 0.282 * s, 0.49, 0.153, 0.153, face, 0.18, s * 2)
      }
      contour(
        0,
        0,
        0,
        [
          [0.57, 0.32, 0.35],
          [1, 0.19, 0.23],
          [1.48, 0.25, 0.34],
          [1.53, 0, 0],
        ],
        armor ? bronze : cloth,
        0,
        0,
        6,
      )
      box(0.04, 1.682, 0, 0.31, 0.34, 0.29, face)
      tube(0, 1.839, 0, 0.225, 0.21, hat, 0, 0, 0.126)
      box(-0.325, 1.054, 0, 0.05, 0.91, 0.56, trim, -0.22, 7)
    } else {
      for (const s of [-1, 1]) {
        const z = 0.123 * s
        contour(
          0,
          0,
          z,
          [
            [0.071, 0.075, 0.068],
            [0.35, 0.087, 0.086, -0.02],
            [0.5, 0.084, 0.08, 0.017],
            [0.75, 0.112, 0.108],
            [0.95, 0.115, 0.115],
          ],
          face,
          s,
        )
        contour(
          0,
          0,
          z,
          [
            [0.082, 0.083, 0.076],
            [0.33, 0.097, 0.092, -0.02],
            [0.408, 0.102, 0.095, -0.011],
          ],
          armor ? bronze : leather,
          s,
        )
        for (const h of [0.12, 0.39]) tube(-0.008, h, z, 0.101, 0.032, armor ? gold : 0x99603c, 0, s)
        gem(0.051, 0.074, z, 0.355, 0.167, 0.21, leather, s)
        box(0.071, 0.033, z, 0.31, 0.048, 0.181, 0x2c1c19, 0, s)
        const shoulder = [0, 1.42, 0.29 * s],
          elbow = [0.115, 1.136, 0.332 * s],
          hand = [0.433, 1.182, 0.337 * s]
        link(shoulder, elbow, 0.169, face, s * 2)
        link(elbow, hand, 0.151, face, s * 2)
        link([0.236, 1.154, 0.334 * s], [0.391, 1.178, 0.334 * s], 0.168, leather, s * 2)
        gem(...hand, 0.184, 0.19, 0.152, face, s * 2)
        for (const h of [1.375, 1.46])
          gem(
            0.006,
            h,
            s * 0.257,
            0.368,
            0.184,
            0.269,
            armor ? (h === 1.375 ? bronze : gold) : trim,
            s * 2,
          )
      }
      contour(
        0,
        0,
        0,
        [
          [0.56, 0.317, 0.354],
          [0.79, 0.29, 0.31],
          [1.04, 0.224, 0.231],
        ],
        cloth,
        0,
        0,
        18,
        0.094,
      )
      for (const h of [0.589, 0.63])
        contour(
          0,
          0,
          0,
          [
            [h, 0.327, 0.36],
            [h + 0.023, 0.326, 0.361],
          ],
          h > 0.6 ? trim : gold,
          0,
          0,
          18,
          0.094,
        )
      contour(
        0,
        0,
        0,
        [
          [0.97, 0.213, 0.234],
          [1.21, 0.195, 0.249],
          [1.39, 0.216, 0.321],
          [1.492, 0.16, 0.266],
          [1.532, 0.129, 0.131],
        ],
        armor ? bronze : cloth,
        0,
        0,
        12,
      )
      if (armor)
        for (let l = 0; l < 4; l++) {
          const y = 1.071 + l * 0.078
          contour(
            0,
            0,
            0,
            [
              [y, 0.226, 0.281 + l * 0.011],
              [y + 0.032, 0.218, 0.266 + l * 0.014],
            ],
            l % 2 ? 0x78482a : 0xd59954,
            0,
            0,
            10,
          )
        }
      // Belt, diagonal baldric and small metal clasps.
      link([0.129, 1.464, -0.226], [0.234, 1.243, 0.012], 0.064, leather)
      link([0.234, 1.243, 0.012], [0.156, 1.023, 0.18], 0.064, leather)
      contour(
        0,
        0,
        0,
        [
          [0.942, 0.256, 0.271],
          [1.031, 0.236, 0.264],
        ],
        leather,
      )
      gem(0.242, 0.99, 0, 0.078, 0.13, 0.156, gold)
      gem(0.175, 1.421, -0.184, 0.094, 0.089, 0.091, gold)
      gem(-0.029, 0.911, 0.259, 0.192, 0.252, 0.108, leather)
      // Pleated mantle pinned at the shoulder. Let the loose end flutter independently.
      const mantle = new T.PlaneGeometry(0.59, 1, 9, 6),
        p = mantle.attributes.position
      for (let l = 0; l < p.count; l++) {
        const v = p.getX(l),
          q = 0.5 - p.getY(l)
        p.setXYZ(
          l,
          -0.18 - 0.37 * q + 0.04 * Math.cos(v * 58),
          1.496 - q * (heavy ? 1.151 : 0.91) + v * 0.112,
          v * (1 + q * 0.327),
        )
      }
      add(mantle, 0, 0, 0, armor ? cloth : trim, 0, 7)
      const cloak = parts.at(-1).attributes
      for (let j = 0; j < cloak.position.count; j++) {
        const y = cloak.position.getY(j),
          z = cloak.position.getZ(j)
        if (y < (heavy ? 0.415 : 0.643) + z * 0.084 || Math.abs(z) > 0.323)
          cloak.color.setXYZ(j, 0.97, 0.594, 0.19)
        else if (Math.abs(y - 1.124) + Math.abs(z) < 0.125) cloak.color.setXYZ(j, 0.94, 0.77, 0.43)
      }
      tube(0, 1.544, 0, 0.106, 0.24, face)
      contour(
        0,
        0,
        0,
        [
          [1.554, 0.089, 0.11, 0.067],
          [1.61, 0.146, 0.128, 0.039],
          [1.718, 0.159, 0.142, 0.018],
          [1.832, 0.157, 0.147],
          [1.913, 0.117, 0.116],
          [1.932, 0, 0],
        ],
        face,
      )
      gem(-0.059, 1.765, 0, 0.329, 0.391, 0.337, hair)
      gem(0.186, 1.693, 0, 0.095, 0.114, 0.066, face)
      for (const s of [-1, 1]) {
        gem(0.006, 1.684, 0.137 * s, 0.069, 0.109, 0.071, face)
        box(0.173, 1.742, s * 0.065, 0.035, 0.026, 0.06, hair, 0.01)
        box(0.172, 1.776, s * 0.071, 0.031, 0.019, 0.086, hair, -0.062)
      }
      if (!hero || side) {
        contour(
          0.111,
          0,
          0,
          [
            [1.451, 0.008, 0.023, 0],
            [1.525, 0.082, 0.097, 0.014],
            [1.593, 0.096, 0.127, 0.009],
            [1.637, 0.091, 0.121, 0.002],
          ],
          hair,
        )
        gem(0.186, 1.646, 0, 0.05, 0.041, 0.16, hair)
        for (const s of [-1, 1]) gem(0.074, 1.633, s * 0.114, 0.087, 0.167, 0.044, hair)
      }
      if (armor) {
        contour(
          0,
          0,
          0,
          [
            [1.794, 0.221, 0.211],
            [1.923, 0.196, 0.196],
            [2.031, 0.098, 0.086],
            [2.044, 0.006, 0.006],
          ],
          hat,
          0,
          0,
          12,
        )
        tube(0, 1.823, 0, 0.222, 0.039, gold, 0, 0, 0.218)
        for (const s of [-1, 1]) {
          gem(0.05, 1.712, s * 0.151, 0.152, 0.309, 0.063, bronze)
          gem(0.072, 1.792, s * 0.178, 0.053, 0.051, 0.043, gold)
        }
        for (let j = 0; j < 8; j++) {
          const a = (j - 2) * 0.331
          box(
            -0.295 * Math.sin(a),
            1.847 + 0.277 * Math.cos(a),
            0,
            0.115,
            0.245,
            0.063,
            j % 3 ? cloth : trim,
            a,
          )
        }
      } else if (side) {
        contour(
          0,
          0,
          0,
          [
            [1.813, 0.209, 0.191],
            [1.934, 0.155, 0.143],
            [2.038, 0.021, 0.021],
          ],
          hat,
        )
        tube(0, 1.837, 0, 0.211, 0.053, trim)
        gem(0, 2.019, 0, 0.103, 0.083, 0.102, gold)
      } else {
        for (let i = 0; i < 3; i++)
          gem(
            -0.021,
            1.846 + i * 0.048,
            0,
            0.527 - i * 0.05,
            0.171,
            0.453 - i * 0.042,
            i === 1 ? trim : hat,
          )
        box(-0.193, 1.635, 0.075, 0.088, 0.494, 0.165, linen, -0.201, 7)
      }
    }
    if (kind === 'torch') {
      // Curved ram's horn on the opposite arm.
      tube(0.46, 1.05, 0.36, 0.049, 0.6, linen, -1.42, 2, 0.103)
      tube(0.87, 1.21, 0.36, 0.094, 0.49, 0xe2b576, -0.71, 2, 0.158)
      tube(1.046, 1.38, 0.36, 0.165, 0.08, bronze, -0.71, 2, 0.165)
    } else if (!range) {
      const r = heavy ? 0.551 : kind === 'javelin' ? 0.312 : 0.431,
        x = 0.518
      tube(x, 1, 0.31, r, 0.132, bronze, Math.PI / 2, 2, r, low ? 7 : 12)
      tube(x + 0.079, 1, 0.31, r * 0.878, 0.08, cloth, Math.PI / 2, 2, r * 0.878, low ? 7 : 12)
      gem(x + 0.147, 1, 0.31, 0.23, 0.316, 0.316, gold, 2)
      if (!low) {
        tube(x - 0.078, 1, 0.31, r * 0.87, 0.033, leather, Math.PI / 2, 2, r * 0.87, 12)
        for (const side of [-1, 1])
          box(x - 0.109, 1, 0.31 + r * 0.32 * side, 0.05, r * 1.55, 0.06, bronze, 0, 2)
        add(new T.TorusGeometry(r * 0.858, 0.019, 4, 16), x + 0.128, 1, 0.31, gold, 0, 2, 1.57)
        for (let k = 0; k < 8; k++) {
          const a = k * 0.785
          const py = 1 + Math.cos(a) * r * 0.545,
            pz = 0.31 + Math.sin(a) * r * 0.545
          box(x + 0.13, py, pz, 0.039, r * 0.378, 0.043, k % 2 ? trim : gold, 0, 2, 0, a)
        }
      }
    }
    if (kind === 'bow') {
      add(new T.TorusGeometry(0.511, 0.038, 4, 12, Math.PI), 0.47, 1.19, -0.315, wood, -Math.PI / 2, 0)
      for (const s of [-1, 1])
        box(0.475, 1.19 + s * 0.254, -0.315, 0.016, 0.512, 0.021, linen, 0, 10 * s)
      if (!low) {
        for (let j = 0; j < 5; j++) {
          const x = -0.289 + (j % 3) * 0.039,
            z = 0.214 + j * 0.023
          tube(x, 1.862, z, 0.014, 0.397, wood, 0.117)
          box(x - 0.022, 2, z, 0.067, 0.141, 0.017, linen, 0.117)
        }
        box(0.634, 1.18, -0.32, 0.85, 0.024, 0.024, leather, 0, 11)
        gem(1.062, 1.18, -0.32, 0.166, 0.081, 0.069, iron, 11)
      }
      tube(-0.31, 1.33, 0.23, 0.136, 0.8, leather, 0.117)
    } else if (kind === 'sling') {
      for (const j of [-1, 1])
        box(0.46 + j * 0.051, 1.47, -0.37, 0.032, 1.03, 0.037, leather, j * 0.056, 9)
      gem(0.46, 1.99, -0.37, 0.234, 0.126, 0.16, leather, 9)
      if (hero) tube(0.11, 1.05, 0.37, 0.042, 2.16, wood, 0.14, 2)
    } else if (kind === 'torch') {
      tube(0.391, 1.41, -0.36, 0.064, 1.27, wood, -0.21, 13)
      tube(0.52, 2, -0.36, 0.14, 0.36, bronze, 0, 13, 0.19)
    } else if (kind === 'axe') {
      tube(0.452, 1.42, -0.4, 0.051, 1.54, wood, -0.12, 14)
      box(0.665, 2.03, -0.4, 0.498, 0.338, 0.105, iron, -0.11, 14)
      box(0.888, 2.01, -0.4, 0.1, 0.425, 0.105, linen, -0.11, 14)
    } else {
      const length = kind === 'spear' || hero ? 3.23 : 2.47
      tube(0.53, length / 2 + 0.1, -0.409, 0.036, length, wood, -0.145, 12)
      tube(0.53 + length * 0.073, length + 0.2, -0.409, 0.116, 0.46, iron, -0.145, 12, 0)
      if (!low) tube(0.53 + length * 0.069, length - 0.093, -0.409, 0.057, 0.184, gold, -0.145, 12)
    }
  }
  return mergeGeometries(parts)
}

export function battalions(scene, software) {
  const meshes = new Map(),
    tmp = new T.Object3D(),
    anim = { value: 0 },
    props = batch(scene, 4800),
    light = batch(scene, 4600, true)
  const shadows = new T.InstancedMesh(
    new T.CircleGeometry(0.5, 10).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({ color: 0x251806, transparent: true, opacity: 0.29, depthWrite: false }),
    1536,
  )
  shadows.frustumCulled = false
  scene.add(shadows)
  const material = new T.MeshLambertMaterial({
    vertexColors: true,
    flatShading: true,
    side: T.DoubleSide,
  })
  const shadowMaterial = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking })
  shadowMaterial.onBeforeCompile = material.onBeforeCompile = (shader) => {
    shader.uniforms.seconds = anim
    shader.vertexShader =
      'uniform float seconds; attribute float joint; attribute vec3 action;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
  vec3 transformed=position;
  float j=abs(joint), ang=0.;
  vec2 pivot=vec2(0.,.84);
  float motion=action.y;
  if (j==1.) {
    ang=joint*action.x;
    // Lift the trailing knee; keep the opposite foot near the ground.
    transformed.y+=max(0.,-ang)*max(0.,.67-position.y)*.44;
    transformed.x+=min(0.,ang)*max(0.,.39-position.y)*.72;
  }
  if(j==4.||j==5.){
    pivot=vec2(j==4.?1.27:2.53,1.06);
    ang=sign(joint)*action.x;
    transformed.y+=max(0.,-ang)*max(0.,.51-position.y)*.89;
  }
  if(j==2.){transformed.x+=motion*(joint<0.?.148:.063)*smoothstep(0.,.36,position.x);}
  if(j==9.){pivot=vec2(.46,1.16);ang=-motion*6.1;transformed.x+=motion*.148;}
  if(j==10.){transformed.x-=motion*.41*(1.-abs(position.y-1.19)*1.94);}
  if(j==11.){transformed.x-=.34*motion;}
  if(j==12.||j==13.||j==14.){
    pivot=vec2(.43,1.18);
    ang=(j==12.?-1.32:(j==14.?-1.69:0.))*motion;
    transformed.x+=motion*.148;
  }
  if(j==6.){pivot=vec2(-.28,.67);ang=-action.z;}
  if(j==7.)transformed.x-=sin(seconds*3.+position.z*4.+action.z)*.07*(1.54-position.y);
  if(j==8.){transformed.z+=sin(seconds*3.1+position.x*3.+action.z)*position.x*.157;transformed.y+=position.x*(.056+.047*sin(seconds*4.+position.x));}
  transformed.xy=mat2(cos(ang),sin(ang),-sin(ang),cos(ang))*(transformed.xy-pivot)+pivot;
  `,
      )
  }
  function place(u, kind, x, y, z, size, yaw, phase, swing, fall, low = false) {
    const key = [kind, u.s, !!u.hero, low].join()
    let m = meshes.get(key)
    if (!m) {
      const geo = model(kind, u.s, u.hero, low)
      geo.setAttribute('action', new T.InstancedBufferAttribute(new Float32Array(3 * 1536), 3))
      m = new T.InstancedMesh(geo, material, 1536)
      m.count = 0
      m.castShadow = true
      m.customDepthMaterial = shadowMaterial
      m.frustumCulled = false
      scene.add(m)
      meshes.set(key, m)
    }
    tmp.position.set(x, y, z)
    tmp.rotation.set(0, yaw, fall, 'YXZ')
    tmp.scale.setScalar(size)
    tmp.updateMatrix()
    m.setMatrixAt(m.count, tmp.matrix)
    m.geometry.attributes.action.setXYZ(
      m.count++,
      phase,
      swing,
      kind === 'cart' ? u.walk * 1.54 : u.walk * 1.54 + u.id,
    )
  }
  const clipPlane = new T.Frustum(),
    matrix = new T.Matrix4(),
    sphere = new T.Sphere()
  const turning = new WeakMap()
  return function (g, time, close, focus, camera) {
    clipPlane.setFromProjectionMatrix(
      matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    )
    for (const m of meshes.values()) m.count = 0
    shadows.count = 0
    props.reset()
    light.reset()
    anim.value = time
    const H = (x, z) => height(g.chapter, x, z)
    for (const u of g.units) {
      const fall = u.hp > 0 ? 0 : Math.min(1, (g.time - u.death) / 0.75)
      if (fall === 1) continue
      const cart = u.kind === 'cart',
        count = u.hero ? 1 : Math.ceil(u.count * Math.max(0.04, u.hp / u.max))
      sphere.center.set(u.x, H(u.x, u.z) + 1, u.z)
      sphere.radius = 8
      if (!clipPlane.intersectsSphere(sphere)) continue
      const low = !u.hero && (!close || Math.hypot(focus.x - u.x, focus.z - u.z) > (software ? 16 : 24))
      const stride = software && low && !cart ? 2 : 1
      const scale = u.hero ? (u.s ? 1.53 : 1.12) : cart ? 0.73 : 1
      // Rotate files with the command rather than teleporting a whole rectangle instantly.
      const prev = turning.get(u)
      const da = prev ? u.angle - prev.angle : 0
      const a =
        prev && g.time >= prev.time
          ? prev.angle + Math.atan2(Math.sin(da), Math.cos(da)) * Math.min(1, (g.time - prev.time) * 7)
          : u.angle
      turning.set(u, { time: g.time, angle: a })
      const width = Math.min(count, cart ? 3 : u.kind === 'torch' ? 8 : u.kind === 'guard' ? 7 : 8)
      const depth = Math.ceil(count / width),
        loose = !!u.shot && !u.hero
      for (let j = 0; j < count; j += stride) {
        const file = Math.floor(j / width)
        const lateral =
          ((j % width) - (Math.min(width, count - file * width) - 1) / 2) *
          (cart ? 2.18 : loose ? 1.12 : 0.927)
        let forward =
          ((depth - 1) / 2 - file) * (cart ? 3.9 : 1.063) - (cart ? Math.abs(lateral) * 0.34 : 0)
        // Avoid marching files up the side of a sheer escarpment behind the commander.
        const dx = Math.cos(a),
          dz = -Math.sin(a)
        const edge = H(u.x + dx * forward - dz * lateral, u.z + dz * forward + dx * lateral)
        if (!cart && forward < 0 && edge > H(u.x, u.z) + 3) forward *= 0.61
        const x = u.x + forward * Math.cos(a) + lateral * Math.sin(a) + 0.063 * Math.cos(17 * j)
        const z = u.z - forward * Math.sin(a) + lateral * Math.cos(a) + 0.057 * Math.cos(3 * j)
        const ground = H(x, z)
        sphere.center.set(x, ground + 1, z)
        sphere.radius = cart ? 3.3 : 2.7
        if (!clipPlane.intersectsSphere(sphere)) continue
        const phase = u.moving ? Math.sin(u.walk * 4 + j * 0.76) * 0.54 : 0
        const y = ground + 0.012 + Math.abs(phase) * 0.083
        const age = g.time - u.hit - (j % 5) * 0.026
        const recoil = age < 0 || age > 0.37 || cart ? 0 : 0.16 * Math.sin(age * 8.43)
        const swing = Math.max(
          0,
          Math.sin(Math.PI * Math.min(1, Math.max(0, (g.time - u.attackTime - (j % 7) * 0.028) * 1.9))),
        )
        const s = scale * (1 + 0.055 * Math.sin(j * 34))
        place(u, u.kind, x, y, z, s, a, phase, swing, fall * 1.48 + recoil, low)
        if (close || software) {
          tmp.position.set(x, H(x, z) + 0.069, z)
          tmp.rotation.set(H(x, z - 0.5) - H(x, z + 0.5), 0, H(x + 0.5, z) - H(x - 0.5, z), 'YXZ')
          tmp.scale.set(cart ? 2.9 : 1.14 * s, 1, cart ? 1.85 : 0.82 * s)
          tmp.updateMatrix()
          shadows.setMatrixAt(shadows.count++, tmp.matrix)
        }
        if (u.kind === 'torch') {
          const fx = x + 0.48 * Math.cos(a) - 0.36 * Math.sin(a),
            fz = z - 0.48 * Math.sin(a) - 0.36 * Math.cos(a)
          if (g.signal || g.skirmish) {
            flame(light, fx, y + s * 2.16, fz, time, 0.8)
            const p = g.time - g.horn
            if (p >= 0 && p < 0.71)
              for (let l = 0; l < 3; l++) {
                const d = j * 0.29 + l * 2.09
                props.put(
                  'rock',
                  fx + Math.cos(d) * p * 1.53,
                  y + 2.15 + p * (2.3 - 7.3 * p),
                  fz + Math.sin(d) * p * 1.53,
                  0.23,
                  0.17,
                  0.1,
                  0xcb7046,
                  p * 12,
                  d,
                )
              }
          } else {
            props.put('rock', fx, y + s * 2.04, fz, 0.55, 0.71, 0.55, 0xbe6436)
            props.put('pole', fx, y + s * 2.35, fz, 0.38, 0.108, 0.38, 0xe29868)
          }
        }
      }
      if (!u.hero)
        place(u, 'standard', u.x, H(u.x, u.z), u.z, 1.16, u.s ? Math.PI : 0, 0, 0, fall * 1.51)
    }
    for (const a of g.arrows) {
      if (!a.aim && !a.v) continue
      const q = (g.time - a.time) / a.duration,
        v = a.aim || a.v,
        dx = v.x - a.x,
        dz = v.z - a.z
      const h0 = H(a.x, a.z),
        h1 = H(v.x, v.z)
      for (let i = a.hero ? 0 : -4; i <= (a.hero ? 0 : 4); i++) {
        const x = a.x + dx * q + 0.42 * Math.sin(i * 3),
          z = a.z + dz * q + i * 0.53
        const arc = a.hero ? 7 : 13 + Math.cos(i) * 3
        const y = h0 + (h1 - h0) * q + 1.42 + q * (1 - q) * arc + (a.hero ? 1.68 * q : 0)
        if (a.shot === 'stone') props.put('rock', x, y, z, 0.36, 0.34, 0.34, 0xffdf8b)
        else
          props.put(
            'box',
            x,
            y,
            z,
            a.shot === 'dart' ? 2.15 : 1.19,
            0.062,
            0.062,
            0xffeec1,
            Math.atan2(-dz, dx),
            Math.atan2(arc * (1 - 2 * q) + h1 - h0, Math.hypot(dx, dz)),
          )
      }
    }
    shadows.instanceMatrix.needsUpdate = true
    props.flush()
    light.flush()
    for (const m of meshes.values())
      if (m.count) {
        m.instanceMatrix.needsUpdate = true
        m.geometry.attributes.action.needsUpdate = true
      }
  }
}
