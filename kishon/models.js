import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { height } from './terrain.js'
import { batch, flame, plate, profile, upload } from './geometry.js'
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
    // Keep shared vertices for the many plated surfaces. Only the occasional
    // polyhedron primitive arrives unindexed.
    if (!g.index) g.setIndex(Array.from({ length: g.attributes.position.count }, (_, i) => i))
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
    g.setAttribute('joint', new T.BufferAttribute(new Int8Array(n).fill(joint), 1))
    const shine = c === gold ? 255 : c === bronze ? 162 : c === iron ? 217 : 0
    g.setAttribute('polish', new T.BufferAttribute(new Uint8Array(n).fill(shine), 1, true))
    parts.push(g)
  }
  const box = (x, y, z, w, h, d, ...a) => add(new T.BoxGeometry(w, h, d), x, y, z, ...a)
  const tube = (x, y, z, r, h, c, tilt = 0, j = 0, r2 = r, segments = low ? 5 : 8) =>
    add(new T.CylinderGeometry(r2, r, h, segments), x, y, z, c, tilt, j)
  const gem = (x, y, z, w, h, d, c, j = 0) =>
    add(new T.IcosahedronGeometry(0.5).scale(w, h, d), x, y, z, c, 0, j)
  const hoop = (x, y, z, r, b, c, j = 0) =>
    add(new T.TorusGeometry(r, b, 4, low ? 9 : 14), x, y, z, c, 0, j)
  const contour = (x, y, z, rows, paint, joint = 0, angle = 0, n = 8, pleats = 0) =>
    add(profile(rows, n, pleats), x, y, z, paint, angle, joint)
  const link = (a, b, diameter, paint, joint = 0) => {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      dz = b[2] - a[2]
    const yAxis = new T.Vector3(0, 1, 0),
      axis = new T.Vector3(dx, dy, dz)
    const shape = new T.CylinderGeometry(0.46 * diameter, 0.54 * diameter, axis.length(), low ? 3 : 6, 1, true)
    shape.applyQuaternion(new T.Quaternion().setFromUnitVectors(yAxis, axis.normalize()))
    add(shape, a[0] + dx / 2, a[1] + dy / 2, a[2] + dz / 2, paint, 0, joint)
  }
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
    if (!low) {
      // Hide panels over a light wood frame, with brass fittings and a yoke.
      box(0.429, 1.412, 0, 0.138, 0.119, 1.817, gold)
      box(0.512, 0.738, 0, 0.117, 0.114, 1.828, gold)
      box(2.23, 1.36, 0, 0.157, 0.156, 2.269, wood)
      for (const d of [-1, 0, 1]) {
        box(0.524, 1.069, d * 0.558, 0.029, 0.353, 0.351, trim, 0, 0, 0, 0.785)
        gem(0.568, 1.069, d * 0.558, 0.165, 0.247, 0.244, gold)
      }
    }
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
        // Strung breastbands and a split bridle sit clear of the neck.
        for (const k of [-1, 1]) {
          const zz = z + k * 0.452
          link([2.108, 1.635, zz], [2.267, 1.004, zz], 0.109, leather)
          link([2.216, 1.347, zz], [2.704, 1.23, z + k * 0.287], 0.077, gold)
          gem(2.229, 1.373, zz, 0.214, 0.22, 0.15, gold)
          gem(2.209, 1.367, zz + k * 0.079, 0.102, 0.103, 0.063, cloth)
          tube(2.997, 2.633, z + k * 0.122, 0.097, 0.31, hair, 0.22, 0, 0.016)
        }
        box(1.624, 1.591, z, 0.951, 0.116, 0.978, trim)
        box(1.624, 1.253, z, 1.064, 0.071, 0.949, gold)
        box(1.624, 1.196, z + d * 0.461, 0.207, 0.206, 0.046, cloth, 0.785)
        for (let j = 0; j < 3; j++) {
          const a = 0.226 * j - 0.118
          tube(2.97 - 0.21 * Math.sin(a), 2.851, z, 0.068, 0.401, j === 1 ? gold : trim, a, 0, 0.021, 5)
        }
        add(new T.TorusGeometry(0.637, 0.031, 3, 14), -0.28, 0.67, 1.086 * d, bronze, 0, 6)
        for (let j = 0; j < 8; j++) {
          const a = j * 0.7854
          box(-0.28 + Math.cos(a) * 0.642, 0.67 + Math.sin(a) * 0.642,
            1.106 * d, 0.109, 0.082, 0.057, gold, a, 6)
        }
        for (let j = 0; j < 3; j++)
          box(-0.751 + j * 0.518, 1.103, 0.893 * d, 0.214, 0.227, 0.047, trim, 0.785)
        box(-0.25, 1.04, d * 0.916, 0.44, 0.45, 0.067, cloth, 0.78)
        gem(-0.25, 1.04, d * 0.96, 0.19, 0.19, 0.16, gold)
      }
      box(2.56, 2, z, 0.23, 1.25, 0.57, 0x281f1a, -0.45)
      gem(3.15, 2.3, z, 1.09, 0.68, 0.58, hair)
      box(3.48, 2.13, z, 0.47, 0.39, 0.47, hair, -0.31)
      if (low) tube(2.98, 2.68, z, 0.115, 0.42, hair, 0.28, 0, 0)
      else tube(2.975, 2.601, z, 0.118, 0.169, gold, 0.11, 0, 0.089)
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
      const riderZ = d * 0.35
      if (low) {
        tube(-0.24, 1.41, riderZ, 0.27, 0.99, cloth, 0, 0, 0.34)
        gem(-0.24, 2.06, riderZ, 0.55, 0.61, 0.53, skin)
        tube(-0.24, 2.3, riderZ, 0.35, 0.31, bronze, 0, 0, 0.22)
        box(0.1, 1.84, riderZ, 0.81, 0.18, 0.19, skin)
      } else {
        // Driver holds both reins. The second rider braces a thrusting spear.
        contour(-0.237, 0, riderZ, [
          [0.817,0.25,0.241], [1.409,0.208,0.23], [1.74,0.206,0.291],
          [1.856,0.197,0.263], [1.908,0.125,0.109],
        ], cloth)
        tube(-0.217, 1.498, riderZ, 0.231, 0.071, leather)
        gem(-0.147, 1.822, riderZ, 0.338, 0.204, 0.579, gold)
        gem(-0.164, 2.061, riderZ, 0.446, 0.556, 0.413, skin)
        gem(-0.083, 1.928, riderZ, 0.331, 0.271, 0.366, leather)
        gem(0.042, 2.051, riderZ, 0.11, 0.137, 0.092, skin)
        tube(-0.191, 2.276, riderZ, 0.266, 0.251, bronze, 0, 0, 0.125)
        tube(-0.191, 2.173, riderZ, 0.274, 0.064, gold)
        for (const k of [-1, 1]) {
          const zz = riderZ + k * 0.258
          const shoulder = [-0.163, 1.781, zz], hand = [0.371, 1.898, zz]
          const elbow = [0.102, 1.675, zz]
          link(shoulder, elbow, 0.184, skin)
          link(elbow, hand, 0.158, leather)
          gem(...shoulder, 0.301, 0.213, 0.211, bronze)
          gem(...hand, 0.183, 0.219, 0.159, skin)
          box(0.029, 2.113, riderZ + k * 0.084, 0.071, 0.041, 0.068, leather)
          gem(-0.172, 2.059, riderZ + k * 0.189, 0.199, 0.282, 0.091, bronze)
        }
        for (let k = 0; k < 5; k++) {
          const a = k * 0.273 - 0.488
          tube(-0.215 - 0.223 * Math.sin(a), 2.493, riderZ, 0.057, 0.311,
            k === 2 ? gold : trim, a, 0, 0.047, 5)
        }
      }
    }
    tube(1.56, 0.88, 0, 0.076, 3.37, wood, 1.57)
    tube(0.411, 2.061, -0.612, 0.048, 2.293, wood, -0.24, 17)
    tube(0.719, 3.309, -0.612, 0.119, 0.369, iron, -0.24, 17, 0)
  } else {
    const heavy = (hero && side) || kind === 'guard',
      armor = heavy || kind === 'axe',
      range = kind === 'bow' || kind === 'sling',
      archer = kind === 'bow',
      sling = kind === 'sling'
    const hat = armor ? bronze : archer ? cloth : side ? iron : linen
    const crest = side ? 0xf36a34 : 0x70c3cd
    const armband = armor ? bronze : leather
    const hair = 0x291b1c
    if (low) {
      // Far ranks keep the same silhouette and animation with few faces per part.
      for (const s of [-1, 1]) {
        box(0.014, 0.424, 0.123 * s, 0.18, 0.81, 0.159, leather, 0, s)
        if (archer) link([0, 1.41, s * 0.28], s < 0 ? [0.67, 1.38, -0.19] : [0.43, 1.38, -0.11],
          0.147, face, s < 0 ? 0 : 15)
        else box(0.21, 1.19, 0.282 * s, 0.49, 0.153, 0.153, face, 0.18, s * 2)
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
      gem(0.032, 1.694, 0, 0.394, 0.393, 0.354, face)
      if (!sling && !archer) gem(0.104, 1.555, 0, 0.241, 0.203, 0.261, hair)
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
        const draw = archer && s > 0
        const shoulder = [0, 1.42, 0.29 * s],
          elbow = archer ? (draw ? [0.19, 1.25, 0.29] : [0.334, 1.325, -0.25])
            : [0.115, 1.136, 0.332 * s],
          hand = archer ? (draw ? [0.412, 1.38, -0.11] : [0.666, 1.38, -0.192])
            : [0.433, 1.182, 0.337 * s]
        const arm = archer ? (draw ? 15 : 0) : sling && s < 0 ? 0 : s * 2
        const wrist = (t) => elbow.map((v, i) => v + (hand[i] - v) * t)
        link(shoulder, elbow, 0.169, face, arm)
        link(elbow, hand, 0.151, face, arm)
        link(wrist(0.36), wrist(0.89), 0.17, armband, arm)
        link(wrist(0.76), wrist(0.84), 0.179, gold, arm)
        gem(...hand, 0.184, 0.19, 0.152, face, arm)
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
      if ((!hero || side) && !sling && !archer) {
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
        if (heavy && side) {
          // A high band and splayed feathers distinguish the Philistine shield line.
          tube(0, 1.943, 0, 0.224, 0.106, bronze, 0, 0, 0.253, 12)
          for (let j = 0; j < 13; j++) {
            const a = j * Math.PI * 2 / 13
            const r = 0.24
            add(profile([[0, 0.022, 0.046], [0.183, 0.026, 0.084],
              [hero ? 0.471 : 0.275, 0.016, 0.04]], 5), r * Math.cos(a), 1.965,
              r * Math.sin(a), j % 3 ? cloth : crest, -0.246, 0, -a)
          }
          gem(0.226, 1.939, 0, 0.084, 0.117, 0.11, gold)
        } else if (heavy) {
          tube(0, 2.069, 0, 0.118, 0.206, bronze, 0.14, 0, 0.027)
          gem(-0.021, 2.17, 0, 0.127, 0.127, 0.127, gold)
        } else for (let j = 0; j < 8; j++) {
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
      } else if (archer) {
        // The padded linen hood leaves the cheek and bowstring clear.
        contour(-0.086, 0, 0, [
          [1.47, 0.158, 0.259, -0.028], [1.768, 0.17, 0.181],
          [1.863, 0.224, 0.179, 0.053], [2.003, 0.141, 0.118], [2.023, 0, 0, -0.061],
        ], cloth)
        tube(-0.019, 1.833, 0, 0.212, 0.051, trim, -0.08)
        for (const d of [-1, 1])
          link([0.097, 1.823, d * 0.151], [0.038, 1.52, d * 0.145], 0.041, trim)
      } else if (hero && !side) {
        // David in a plain shepherd's tunic, with a leather satchel and river stones.
        for (let i = 0; i < 11; i++) {
          const a = i * 0.571
          gem(-0.03 + 0.157 * Math.sin(a), 1.853 + 0.026 * Math.cos(i * 5),
            0.135 * Math.cos(a), 0.15, 0.155, 0.132, i % 3 ? hair : leather)
        }
        gem(0.126, 0.863, 0.255, 0.314, 0.282, 0.16, 0x8d512c)
        for (let j = 0; j < 5; j++)
          gem(0.05 + j * 0.043, 0.968 + 0.025 * (j % 2), 0.292, 0.056, 0.074, 0.059, 0x887870)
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
    } else if (heavy && !hero) {
      // Tall, hide-covered shield with an arched crown. Both LODs retain
      // the same outline so the shield line reads at tactical zoom.
      const arch = [[-0.413, -0.693], [0.413, -0.693], [0.421, 0.316], [0.314, 0.559],
        [0.172, 0.664], [0, 0.695], [-0.172, 0.664], [-0.314, 0.559], [-0.421, 0.316]]
      add(plate(arch, 0.116), 0.51, 0.874, 0.259, gold, 0, 2, Math.PI / 2)
      add(plate(arch, 0.119).scale(0.881, 0.917, 1), 0.548, 0.874, 0.259, cloth, 0, 2, Math.PI / 2)
      if (!low) {
        for (const d of [-1, 1]) {
          box(0.611, 0.827, 0.259 + d * 0.253, 0.037, 0.969, 0.054, trim, 0, 2)
          for (const v of [0.348, 0.716, 1.026, 1.278])
            gem(0.634, v, 0.259 + d * 0.253, 0.061, 0.058, 0.059, gold, 2)
        }
        box(0.438, 0.895, 0.259, 0.058, 1.05, 0.104, wood, 0, 2)
        add(plate([[0,-0.48], [0.207,0], [0,0.45], [-0.207,0]], 0.068),
          0.633, 0.913, 0.259, gold, 0, 2, Math.PI / 2)
      }
      gem(0.681, 0.91, 0.259, 0.183, 0.295, 0.243, bronze, 2)
    } else if (!range && kind!=="carrier") {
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
    if (kind==='carrier'){
      box(-.31,1,0,.36,.63,.63,wood)
      for(const k of [-1,0,1])tube(-.31,1.08+k*.182,0,.217,.78,leather,0,0,.217,7,Math.PI/2)
      for(const k of [-1,1])box(-.52,1,k*.206,.064,.647,.044,linen)
      tube(.48,.87,-.34,.038,1.69,wood,-.136)
    } else if (archer) {
      // Recurved limbs meet a two-piece string at the nock. Its draw weight
      // is interpolated from the hand to zero at both horn tips.
      for (const d of [-1, 1]) {
        const tip = [0.443, 1.38 + d * 0.652, -0.17]
        const center = [0.671, 1.38, -0.17]
        const shoulder = [0.631, 1.38 + d * 0.293, -0.17]
        link(center, shoulder, 0.072, wood)
        if (low) link(shoulder, tip, 0.054, wood)
        else {
          const knee = [0.383, 1.38 + d * 0.563, -0.17]
          link(shoulder, knee, 0.053, wood)
          link(knee, tip, 0.046, linen)
          link([0.654, 1.38 + d * 0.119, -0.17], [0.649, 1.38 + d * 0.161, -0.17], 0.081, gold)
        }
        link(tip, [0.426, 1.38, -0.13], 0.013, linen, 10)
      }
      box(0.832, 1.38, -0.13, 0.82, 0.025, 0.025, leather, 0, 11)
      gem(1.251, 1.38, -0.13, 0.164, 0.081, 0.064, iron, 11)
      if (!low) {
        for (let j = 0; j < 5; j++) {
          const x = -0.32 + (j % 3) * 0.039, z = 0.152 + j * 0.028
          tube(x, 1.796, z, 0.014, 0.46, wood, 0.117)
          box(x - 0.022, 1.963, z, 0.059, 0.121, 0.012, j % 2 ? linen : trim, 0.117)
        }
        tube(-0.308, 1.699, 0.21, 0.143, 0.072, bronze, 0.117)
        box(0.508, 1.38, -0.13, 0.131, 0.067, 0.012, linen, 0, 11)
      }
      tube(-0.27, 1.33, 0.21, 0.13, 0.8, leather, 0.117)
    } else if (kind === 'sling') {
      for (const j of [-1, 1])
        box(0.46 + j * 0.037, 1.59, -0.37, 0.019, 0.84, 0.019, j > 0 ? linen : leather, -j * 0.054, 9)
      gem(0.46, 1.99, -0.37, 0.234, 0.126, 0.16, leather, 9)
      if (!low) gem(0.46, 1.962, -0.37, 0.208, 0.044, 0.15, trim, 9)
      gem(0.46, 2.037, -0.37, 0.15, 0.12, 0.135, 0xbcb4a8, 9)
      if (hero) {
        tube(0.42, 1.038, 0.37, 0.042, 2.16, wood, -0.23, 2)
        tube(0.617, 1.871, 0.37, 0.049, 0.215, leather, -0.23, 2)
      }
    } else if (kind === 'torch') {
      tube(0.391, 1.41, -0.36, 0.064, 1.27, wood, -0.21, 13)
      tube(0.52, 2, -0.36, 0.14, 0.36, bronze, 0, 13, 0.19)
    } else if (kind === 'axe') {
      tube(0.452, 1.42, -0.4, 0.051, 1.54, wood, -0.12, 14)
      // Socketed crescent head and a polished cutting edge.
      add(plate([[-0.119,-0.066], [0.133,-0.091], [0.362,-0.238], [0.441,-0.077],
        [0.439,0.115], [0.347,0.216], [0.123,0.102], [-0.119,0.066]], 0.121),
        0.526, 2.039, -0.4, iron, -0.092, 14)
      if (!low) {
        add(plate([[0.354,-0.234], [0.441,-0.077], [0.439,0.115],
          [0.347,0.216], [0.363,0.051], [0.362,-0.069]], 0.146),
          0.526, 2.039, -0.4, linen, -0.092, 14)
        tube(0.528, 2.051, -0.4, 0.087, 0.214, gold, -0.12, 14)
        for (const y of [1.44, 1.509, 1.578])
          tube(0.452 + (y - 1.42) * 0.12, y, -0.4, 0.056, 0.046, linen, -0.12, 14)
      }
    } else if (heavy && !hero) {
      // Short leaf blade, carried in the gap between adjacent shields.
      tube(0.443, 1.159, -0.37, 0.049, 0.391, leather, -0.117, 14)
      gem(0.421, 0.982, -0.37, 0.13, 0.134, 0.127, gold, 14)
      box(0.464, 1.329, -0.37, 0.31, 0.068, 0.09, gold, -0.117, 14)
      contour(0.467, 1.346, -0.37, [[0,0.092,0.032], [0.356,0.076,0.029],
        [0.577,0.099,0.026], [0.838,0,0]], iron, 14, -0.117, 5)
    } else {
      const length = kind === 'spear' || hero ? 3.23 : 2.29
      const tip = 0.487 + length * 0.071
      tube(0.487, length / 2 + 0.1, -0.376, hero ? 0.056 : 0.038, length, wood, -0.145, 12)
      contour(tip, length + 0.072, -0.376, [[0,0.046,0.04], [0.13,0.136,0.068],
        [0.463,0,0]], iron, 12, -0.145, 5)
      if (!low) {
        tube(tip - 0.008, length + 0.011, -0.376, 0.057, 0.184, gold, -0.145, 12)
        tube(0.486 - length * 0.071, 0.132, -0.376, 0.051, 0.166, bronze, -0.145, 12)
      }
      if (kind === 'javelin') {
        for (const d of low ? [1] : [-1,1]) {
          const a = 0.234 + d * 0.088
          tube(-0.42, 1.198, 0.17, 0.031, 1.814, wood, a)
          tube(-0.42 - Math.sin(a), 1.198 + Math.cos(a), 0.17, 0.077, 0.258, iron, a, 0, 0)
        }
        if (!low) tube(-0.479, 1.406, 0.17, 0.125, 0.19, leather, 0.234)
      }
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
    // One material and draw call for cloth, wood and metal. A small glint
    // follows the light on moving bronze without an environment texture.
    if (shader.fragmentShader.includes('#include <opaque_fragment>')) {
      shader.vertexShader = 'attribute float polish; varying float glint;\n' +
        shader.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\nglint=polish;')
      shader.fragmentShader = 'varying float glint;\n' + shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
        #if NUM_DIR_LIGHTS > 0
          if (glint > 0.) {
            vec3 eye = isOrthographic ? vec3(0.,0.,1.) : normalize(vViewPosition);
            vec3 h = normalize(directionalLights[0].direction + eye);
            float gloss = pow(max(0.,dot(normal,h)), 22.);
            outgoingLight += glint * (.026 + gloss * .36) * directionalLights[0].color;
          }
        #endif
        #include <opaque_fragment>
        `,
      )
    }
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
  if(j==9.){pivot=vec2(.46,1.16);ang=-motion*12.56637;}
  if(j==17.){
    pivot=vec2(.37,1.898);
    ang=-motion*.81;
  }
  if(j==10.)transformed.x-=motion*.32*max(0.,1.-abs(position.y-1.38)/.652);
  if(j==11.)transformed.x-=.32*motion;
  if(j==15.)transformed.x-=.32*motion*smoothstep(.02,.39,position.x);
  if(j==12.||j==13.||j==14.){
    pivot=vec2(.43,1.18);
    ang=(j==12.?-1.32:(j==14.?-1.69:0.))*motion;
    transformed.x+=motion*.148;
  }
  if(j==6.){pivot=vec2(-.28,.67);ang=-action.z;}
  if(j==7.)transformed.x-=sin(seconds*3.+position.z*4.+action.z)*.07*(1.54-position.y);
  if(j==8.){transformed.z+=sin(seconds*3.1+position.x*3.+action.z)*position.x*.157;transformed.y+=position.x*(.056+.047*sin(seconds*4.+position.x));}
  if(ang!=0.)transformed.xy=mat2(cos(ang),sin(ang),-sin(ang),cos(ang))*(transformed.xy-pivot)+pivot;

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
      const dx = Math.cos(a), dz = -Math.sin(a)
      const spacing = cart ? 2.18 : loose ? 1.12 : 0.927
      const row = cart ? 3.9 : 1.063
      const base = H(u.x, u.z)
      // Sample the corners once per company. On a steep rise compress the
      // uphill wing towards the standard rather than placing men on cliffs.
      let left = 0, right = 0, front = 0, back = 0
      if (!u.hero) {
        for (let corner = 0; corner < 4; corner++) {
          const f = (corner & 1 ? 1 : -1) * row * (depth - 1) * 0.5
          const l = (corner & 2 ? 1 : -1) * spacing * (width - 1) * 0.5
          const rise = H(u.x + f * dx - l * dz, u.z + f * dz + l * dx) - base
          const shift = Math.min(0.32, Math.max(0, (rise - 1.95) * 0.186))
          if (f > 0) front = Math.max(front, shift)
          else back = Math.max(back, shift)
          if (l > 0) right = Math.max(right, shift)
          else left = Math.max(left, shift)
        }
      }
      for (let j = 0; j < count; j += stride) {
        const file = Math.floor(j / width)
        let lateral = ((j % width) - (Math.min(width, count - file * width) - 1) / 2) * spacing
        let forward = ((depth - 1) / 2 - file) * row - (cart ? Math.abs(lateral) * 0.34 : 0)
        lateral = lateral * (1 - (lateral > 0 ? right : left) * 0.66) +
          (left - right) * spacing * (width - 1) * 0.18
        forward = forward * (1 - (forward > 0 ? front : back) * 0.63) +
          (back - front) * row * (depth - 1) * 0.185
        const x = u.x + forward * dx - lateral * dz + 0.063 * Math.cos(17 * j)
        const z = u.z + forward * dz + lateral * dx + 0.057 * Math.cos(3 * j)
        const ground = H(x, z)
        sphere.center.set(x, ground + 1, z)
        sphere.radius = cart ? 3.3 : 2.7
        if (!clipPlane.intersectsSphere(sphere)) continue
        const phase = u.moving ? Math.sin(u.walk * 4 + j * 0.76) * 0.54 : 0
        const y = ground + 0.012 - Math.abs(phase) * (cart ? 0.061 : 0.115)
        const pitch = cart ? Math.atan2(H(x + 1.61 * dx, z + 1.61 * dz) - ground, 1.61) : 0
        const age = g.time - u.hit - (j % 5) * 0.026
        const recoil = age < 0 || age > 0.37 || cart ? 0 : 0.16 * Math.sin(age * 8.43)
        const strike = Math.min(1, Math.max(0, (g.time - u.attackTime - (j % 7) * 0.028) * 1.9))
        // Keep the sling spinning forward. A drawn bow snaps back immediately
        // on release, then comes to rest more slowly than a sword stroke.
        const swing = u.kind === 'sling' ? (strike === 1 ? 0 : strike)
          : u.kind === 'bow' ? Math.sin(Math.PI * Math.pow(strike, 1.9))
          : Math.sin(Math.PI * strike)
        const s = scale * (1 + 0.055 * Math.sin(j * 34))
        place(u, u.kind, x, y, z, s, a, phase, swing, fall * 1.48 + recoil + pitch, low)
        if (close || software) {
          tmp.position.set(x, ground + 0.069, z)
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
    upload(shadows.instanceMatrix, shadows.count)
    props.flush()
    light.flush()
    for (const m of meshes.values())
      if (m.count) {
        upload(m.instanceMatrix, m.count)
        upload(m.geometry.attributes.action, m.count)
      }
  }
}
