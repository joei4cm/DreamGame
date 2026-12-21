import { lamp, festival, rigging, headwear } from './stylesAtSea.js'
import * as T from 'three'

// Each building, vessel or figure is a single indexed mesh. All dimensions are in board units.
const primitives = {
  block: new T.BoxGeometry(),
  mast: new T.CylinderGeometry(0.5, 0.5, 1, 9),
  rock: new T.DodecahedronGeometry(0.5),
  body: new T.CylinderGeometry(0.53, 0.414, 1, 10),
  ball: new T.SphereGeometry(0.5, 10, 7),
  shade: new T.CircleGeometry(0.5, 12),
  cap: new T.ConeGeometry(0.5, 1, 9),
  ring: new T.TorusGeometry(0.443, 0.057, 5, 16),
  arc: new T.TorusGeometry(0.451, 0.049, 5, 12, Math.PI),
}
function loft(rows) {
  const pts = [],
    ix = []
  for (const [k, [x, w, floor, top]] of rows.entries()) {
    pts.push(x, top, -w, x, floor, -w * 0.79, x, floor, w * 0.79, x, top, w)
    if (k)
      for (let j = 0; j < 4; j++) {
        const a = k * 4 + j,
          b = k * 4 + ((j + 1) % 4)
        ix.push(a - 4, b - 4, b, a - 4, b, a)
      }
  }
  const n = pts.length / 3
  ix.push(0, 1, 2, 2, 3, 0, n - 1, n - 2, n - 3, n - 3, n - 4, n - 1)
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pts, 3))
  g.setIndex(ix)
  return g.toNonIndexed()
}
primitives.hull = loft([
  [-0.5, 0.238, -0.12, 0.411],
  [-0.424, 0.411, -0.47, 0.238],
  [-0.24, 0.5, -0.5, 0.203],
  [0.243, 0.5, -0.5, 0.203],
  [0.433, 0.273, -0.336, 0.292],
  [0.54, 0.048, 0.221, 0.5],
])
primitives.palm = loft([
  [0, 0.013, 0, 0.013],
  [0.284, 0.39, 0.32, 0.4],
  [0.55, 0.5, 0.342, 0.386],
  [0.832, 0.28, -0.012, 0.066],
  [1, 0, -0.591, -0.53],
])
primitives.pennant = loft([
  [0, 0.036, -0.5, 0.5],
  [0.556, 0.214, -0.45, 0.5],
  [1, 0.036, -0.19, 0.289],
])
for (const g of Object.values(primitives)) if (!g.attributes.normal) g.computeVertexNormals()
const cream = 0xffedbd,
  gold = 0xffbd48,
  oak = 0x92512c,
  pine = 0xd59650,
  dark = 0x432919,
  navy = 0x133247,
  tile = 0xac4530,
  ivory = 0xfff7df
const pi = Math.PI
function pieces(style = 'classic') {
  const coords = [],
    norms = [],
    index = [],
    rgb = [],
    flex = []
  const m = new T.Matrix4(),
    n = new T.Matrix3(),
    v = new T.Vector3(),
    p = new T.Vector3(),
    q = new T.Quaternion(),
    e = new T.Euler(),
    color = new T.Color()
  function put(type, c, x, y, z, w, h, d, ry = 0, rz = 0, rx = 0) {
    const g = primitives[type],
      { position, normal } = g.attributes,
      base = coords.length / 3
    m.compose(p.set(x, y, z), q.setFromEuler(e.set(rx, ry, rz, 'YXZ')), v.set(w, h, d))
    n.getNormalMatrix(m)
    if (style === 'lantern') {
      if (c === navy) c = 0xffbd3e
      else if (c === tile) c = 0x25244c
      else if (c === 0xcf6534) c = 0x943349
    } else if (style === 'jade') {
      if (c === tile) c = 0x137069
      else if (c === 0xcf6534) c = 0x14aa81
      else if (c === 0xe78842) c = 0xd8db9b
    }
    color.set(c)
    for (let j = 0; j < position.count; j++) {
      v.fromBufferAttribute(position, j).applyMatrix4(m)
      coords.push(v.x, v.y, v.z)
      flex.push(type === 'pennant' ? position.getX(j) : type === 'palm' ? 0.32 * position.getX(j) : 0)
      const vertical = Math.max(-0.5, Math.min(0.5, position.getY(j)))
      v.fromBufferAttribute(normal, j).applyNormalMatrix(n)
      norms.push(v.x, v.y, v.z)
      // Slightly darken the heel of every carved piece and the sides of the planks.
      const shade = type === 'block' ? 0.86 + 0.28 * vertical : 0.9 + 0.2 * vertical
      rgb.push(color.r * shade, color.g * shade, color.b * shade)
    }
    for (let i = 0; i < (g.index?.count ?? position.count); i++)
      index.push(base + (g.index ? g.index.getX(i) : i))
  }
  function yard(c, a, b, r = 0.024) {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      dz = b[2] - a[2]
    const length = Math.hypot(dx, dy, dz)
    put(
      'mast',
      c,
      a[0] + dx * 0.5,
      a[1] + dy * 0.5,
      a[2] + dz * 0.5,
      r,
      length,
      r,
      Math.atan2(dx, dz),
      0,
      Math.acos(dy / length),
    )
  }
  // A triangular lateen sheet, individually cut battens and two ropes. Flex is zero
  // at the mast, yard and tack, highest halfway into the belly of the cloth.
  function sail(c) {
    const point = (u, v) => {
      const belly = Math.sin(u * pi) * Math.sin(v * pi)
      return [
        -0.865 - 0.607 * u - 0.053 * belly,
        1.085 + 0.886 * v - 0.29 * u * v,
        -0.31 + 0.114 * u - 0.266 * v + 0.187 * belly,
      ]
    }
    const xCount = 8,
      yCount = 10
    for (let j = 0; j < yCount; j++)
      for (let i = 0; i < xCount; i++) {
        const base = coords.length / 3
        const accent = j === 0 || j === yCount - 1 || i === xCount - 1 || i === 0
        color.set(accent ? c : j % 3 === 0 ? cream : ivory)
        for (const [dx, dy] of [
          [0, 0],
          [1, 0],
          [1, 1],
          [0, 1],
        ]) {
          const u = (i + dx) / xCount,
            v = (j + dy) / yCount
          coords.push(...point(u, v))
          const sweep = Math.cos(pi * u)
          const normal = new T.Vector3(0.57 * sweep, -0.41 * Math.cos(pi * v), 1).normalize()
          norms.push(normal.x, normal.y, normal.z)
          const light = 0.72 + 0.24 * v + 0.11 * sweep
          rgb.push(color.r * light, color.g * light, color.b * light)
          flex.push(Math.sin(u * pi) * Math.sin(v * pi))
        }
        index.push(base, base + 2, base + 1, base, base + 3, base + 2)
      }
    for (const row of [0, 0.46, 1])
      yard(row === 0.46 ? 0xc38d54 : dark, point(0, row), point(1, row), row === 0.46 ? 0.016 : 0.037)
    yard(dark, [-0.865, 0.478, -0.177], [-0.865, 2.1, -0.608], 0.049)
    yard(cream, point(1, 1), [-1.357, 0.496, 0.291], 0.018)
    yard(cream, point(0, 1), [0.561, 0.638, -0.483], 0.021)
    yard(cream, point(1, 0), [-1.331, 0.465, -0.128], 0.019)
    put('pennant', c, -0.867, 2, -0.604, 0.548, 0.174, 0.371)
  }
  function finish() {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(coords, 3))
    g.setAttribute('normal', new T.Float32BufferAttribute(norms, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(rgb, 3))
    g.setAttribute('flex', new T.Float32BufferAttribute(flex, 1))
    g.setIndex(index)
    const material = new T.MeshPhongMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      shininess: 19,
      specular: 0x33322a,
    })
    const breeze = { value: 0 }
    material.defines = style === 'lantern' ? { PORT_LANTERNS: 1 } : {}
    material.userData.breeze = breeze
    material.onBeforeCompile = (shader) => {
      shader.uniforms.windTime = breeze
      shader.vertexShader =
        'attribute float flex;uniform float windTime;varying vec3 wood;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `
      #include <begin_vertex>
      wood=position;
      if(flex>0.001) {
        float pulse=windTime*3.3-position.x*5.3+position.y*1.9;
        transformed.z+=flex*(.079*sin(pulse)+.036*cos(pulse*1.97));
        transformed.y+=flex*.052*sin(pulse*.93);
      }
      `,
        )
      shader.fragmentShader =
        'varying vec3 wood;\n' +
        shader.fragmentShader.replace(
          '#include <color_fragment>',
          `
      #include <color_fragment>
      float grain=sin(wood.z*177.+1.15*sin(wood.x*14.)+wood.y*29.);
      diffuseColor.rgb*=.986+.056*grain;
      #ifdef PORT_LANTERNS
      if (diffuseColor.r>.6 && diffuseColor.g<.57 && diffuseColor.b<.12) {
        totalEmissiveRadiance+=diffuseColor.rgb*(.72+.14*cos(wood.x*6.+wood.y*5.));
      }
      #endif
      `,
        )
    }
    const mesh = new T.Mesh(g, material)
    mesh.castShadow = mesh.receiveShadow = true
    return mesh
  }
  const box = (...args) => put('block', ...args)
  const rod = (...args) => put('mast', ...args)
  return { put, box, rod, finish, yard, sail }
}

function cask({ rod }, x, y, z, s = 1) {
  rod(0x985126, x, y + 0.17 * s, z, 0.286 * s, 0.34 * s, 0.286 * s)
  for (const h of [0.072, 0.261]) rod(0x352b24, x, y + h * s, z, 0.301 * s, 0.04 * s, 0.301 * s)
  rod(pine, x, y + 0.338 * s, z, 0.236 * s, 0.021 * s, 0.236 * s)
}
function chest({ box }, x, y, z, s = 1) {
  box(oak, x, y + 0.14 * s, z, 0.421 * s, 0.278 * s, 0.324 * s)
  box(pine, x, y + 0.272 * s, z, 0.439 * s, 0.054 * s, 0.34 * s)
  for (const a of [-1, 1]) box(dark, x + a * 0.12 * s, y + 0.162 * s, z, 0.035 * s, 0.304 * s, 0.347 * s)
}
function flag({ put, rod }, x, y, z, c, s = 1) {
  rod(dark, x, y + 0.514 * s, z, 0.03 * s, 1.028 * s, 0.03 * s)
  rod(gold, x, y + 1.05 * s, z, 0.059 * s, 0.074 * s, 0.059 * s)
  put('pennant', c, x, y + 0.85 * s, z, 0.62 * s, 0.312 * s, 0.395 * s)
}
export function barge(color, pirate = false, kind = -1, style = 'classic') {
  const b = pieces(style),
    { put, box, rod } = b
  put('hull', dark, 0, 0.211, 0, 2.91, 0.585, 1.07)
  put('hull', pirate ? 0x181d25 : color, 0, 0.309, 0, 2.98, 0.431, 1.1)
  put('hull', gold, 0, 0.393, 0, 3.04, 0.216, 1.125)
  put('hull', pirate ? 0x3a2a23 : oak, 0, 0.43, 0, 2.964, 0.176, 1.062)
  for (let i = 0; i < 9; i++)
    box(
      i % 2 ? oak : pine,
      0,
      0.478,
      (i - 4) * 0.106,
      1.97 - Math.max(0, Math.abs(i - 4) - 3) * 0.391,
      0.047,
      0.099,
    )
  for (const s of [-1, 1]) {
    box(dark, -0.081, 0.552, 0.487 * s, 1.496, 0.142, 0.046)
    box(gold, -0.081, 0.638, 0.487 * s, 1.529, 0.031, 0.052)
    for (let k = -3; k <= 3; k++) box(pine, k * 0.242, 0.51, 0.516 * s, 0.042, 0.221, 0.041)
    box(dark, 1.078, 0.534, 0.284 * s, 0.94, 0.12, 0.06, s * 0.472)
    box(gold, 1.078, 0.599, 0.284 * s, 0.946, 0.028, 0.063, s * 0.472)
    put('ring', ivory, -0.539, 0.427, 0.57 * s, 0.266, 0.266, 0.256)
    rod(gold, 1.216, 0.39, 0.319 * s, 0.136, 0.039, 0.136, 0, 0, pi / 2)
    rod(navy, 1.216, 0.39, 0.346 * s, 0.071, 0.029, 0.071, 0, 0, pi / 2)
    box(dark, -1.11, 0.743, 0.294 * s, 0.049, 0.614, 0.049)
  }
  // A striped bamboo shelter and cargo lashed to the foredeck.
  for (let i = 0; i < 6; i++)
    box(
      i % 2 ? cream : color,
      -1.049,
      0.985,
      (i - 2.5) * 0.146,
      0.718,
      0.048,
      0.159,
      0,
      0,
      (i - 2.5) * 0.055,
    )
  if (!pirate) {
    if (kind === 3) {
      chest(b, 0.845, 0.483, 0.062, 1.124)
      put('rock', 0x0d945e, 0.819, 0.911, 0.089, 0.31, 0.303, 0.35)
      put('rock', 0x5bc68a, 0.887, 0.866, -0.053, 0.173, 0.206, 0.24)
    } else if (kind === 1) {
      for (let i = 0; i < 3; i++) {
        const c = [0x364fcc, 0x409ade, 0xa0dcf2][i]
        rod(c, 0.876, 0.597 + i * 0.128, 0.018, 0.16, 0.483, 0.16, 0, 0, pi * 0.5)
        rod(cream, 0.876, 0.597 + i * 0.128, 0.018, 0.167, 0.07, 0.168, 0, 0, pi * 0.5)
      }
    } else if (kind === 0 || kind === 2) {
      for (let k = 0; k < 5; k++)
        put(
          'rock',
          kind === 0 ? 0xcd7c3c : 0xffdb61,
          0.732 + 0.113 * (k % 3),
          0.565 + 0.159 * Math.floor(k / 3),
          0.034,
          0.245,
          0.207,
          0.387,
        )
    } else chest(b, 0.845, 0.483, 0.062, 1.193)
    box(color, -0.011, 0.634, 0.527, 1.432, 0.122, 0.037)
    box(color, 0.162, 0.515, -0.001, 0.917, 0.042, 0.796)
    cask(b, 0.418, 0.498, 0.197)
    cask(b, 0.419, 0.492, -0.132, 0.866)
    // Lashed bowsprit, scalloped rubbing strakes, bow fenders and stern rudder.
    if (style === 'classic') b.sail(color)
    b.yard(dark, [1.119, 0.521, 0], [1.83, 0.823, 0], 0.053)
    for (const a of [-1, 1]) {
      b.yard(cream, [1.807, 0.804, 0], [0.868, 0.638, 0.444 * a], 0.017)
      box(cream, -0.081, 0.374, 0.547 * a, 1.343, 0.035, 0.029)
      for (let k = -1; k <= 2; k++) {
        const x = k * 0.318
        rod(gold, x, 0.427, 0.561 * a, 0.119, 0.029, 0.118, 0, 0, pi * 0.5)
        rod(navy, x, 0.427, 0.582 * a, 0.078, 0.023, 0.078, 0, 0, pi * 0.5)
      }
      box(gold, -1.414, 0.539, a * 0.246, 0.148, 0.269, 0.038, 0, 0.18)
      put('ball', 0xffad36, -1.196, 0.782, a * 0.396, 0.149, 0.187, 0.154)
      rod(dark, -1.19, 0.899, a * 0.397, 0.086, 0.101, 0.084)
    }
    box(dark, -1.46, 0.363, 0, 0.119, 0.664, 0.115, 0, 0.168)
    box(oak, -1.54, 0.159, 0, 0.208, 0.323, 0.047)
    box(cream, -0.729, 1.007, 0, 0.054, 0.059, 0.93)
    for (let k = 0; k < 8; k++) {
      box(gold, -0.087 + 0.193 * k, 0.642, 0.558, 0.036, 0.026, 0.024)
    }
  } else {
    rod(dark, 0, 1.163, 0, 0.066, 1.381, 0.066)
    box(dark, 0, 1.71, 0, 1.356, 0.059, 0.062)
    for (let i = 0; i < 7; i++) {
      const f = i / 6
      box(0x222330, 0, 1.722 - 0.576 * f, -0.031 + 0.472 * f, 1.354 - f * 0.411, 0.102, 0.102)
    }
    put('rock', cream, 0, 1.552, 0.196, 0.348, 0.331, 0.217)
    for (const a of [-1, 1]) {
      box(dark, 0.081 * a, 1.625, 0.277, 0.073, 0.056, 0.073)
      box(cream, 0, 1.311, 0.461, 0.542, 0.043, 0.052, a * 0.329, 0, 0.52)
    }
    flag(b, 0, 1.355, 0, 0xe63617, 0.691)
    b.yard(cream, [0, 1.73, 0], [1.371, 0.492, 0], 0.02)
    b.yard(cream, [0, 1.73, 0], [-1.366, 0.492, 0], 0.02)
    for (const k of [-1, 0, 1]) {
      rod(navy, k * 0.316, 0.634, 0.498, 0.129, 0.307, 0.129, 0, 0, pi * 0.5)
      rod(0x03060a, k * 0.316, 0.634, 0.659, 0.088, 0.015, 0.088, 0, 0, pi * 0.5)
    }
  }
  if (style !== 'classic') rigging(b, style, color, pirate)
  return b.finish()
}
export function sailor(color, style = 'classic') {
  const b = pieces(style)
  const { rod, put, box, finish, yard } = b
  const skin = 0xe4a575
  rod(0x362623, 0, 0.013, 0, 0.327, 0.041, 0.327)
  rod(gold, 0, 0.035, 0, 0.309, 0.014, 0.309)
  // Flat-soled shoes, striped sash and kerchief, a woven brim and inset face.
  for (const s of [-1, 1]) {
    box(dark, s * 0.056, 0.066, 0.026, 0.092, 0.052, 0.143)
    put('body', navy, s * 0.054, 0.144, 0.005, 0.097, 0.142, 0.102, 0, s * 0.087)
    put('body', color, s * 0.127, 0.359, 0, 0.081, 0.162, 0.103, 0, s * 0.286)
    rod(ivory, s * 0.145, 0.308, 0, 0.087, 0.035, 0.091, 0, s * 0.286)
    yard(skin, [s * 0.147, 0.301, 0.005], [s * 0.133, 0.263, 0.087], 0.055)
    put('ball', skin, s * 0.129, 0.261, 0.09, 0.073, 0.069, 0.076)
    put('ball', skin, s * 0.099, 0.502, 0.009, 0.041, 0.056, 0.045)
  }
  put('body', color, 0, 0.322, 0, 0.228, 0.226, 0.194)
  rod(cream, 0, 0.239, 0, 0.219, 0.039, 0.192)
  rod(dark, 0, 0.263, 0, 0.226, 0.022, 0.198)
  rod(ivory, 0, 0.421, 0.004, 0.181, 0.046, 0.174)
  box(ivory, 0.036, 0.383, 0.093, 0.037, 0.089, 0.028, 0, 0.345)
  put('ball', dark, 0, 0.531, -0.032, 0.208, 0.212, 0.196)
  put('ball', skin, 0, 0.519, 0.032, 0.199, 0.19, 0.191)
  for (const s of [-1, 1]) put('ball', 0x2d1914, s * 0.037, 0.53, 0.118, 0.022, 0.031, 0.018)
  box(0x8a4638, 0, 0.478, 0.117, 0.048, 0.009, 0.011)
  if (style !== 'classic') headwear(b, style, color)
  else {
    rod(color, 0, 0.593, -0.026, 0.307, 0.033, 0.308, 0, 0, -0.263)
    rod(color, 0, 0.629, -0.034, 0.198, 0.073, 0.192, 0, 0, -0.253)
    rod(gold, 0, 0.614, -0.031, 0.205, 0.018, 0.196, 0, 0, -0.253)
    put('ball', ivory, 0, 0.636, 0.061, 0.042, 0.047, 0.035)
  }
  return finish()
}
function palm({ put, rod }, x, y, z, h) {
  for (let i = 0; i < 5; i++)
    rod(
      i % 2 ? oak : 0x63351b,
      x + i * 0.025,
      y + (h * (i + 0.5)) / 5,
      z,
      0.123 - i * 0.009,
      h * 0.217,
      0.125 - i * 0.009,
      0,
      -0.077,
    )
  for (let i = 0; i < 9; i++) {
    const size = h * (i % 2 ? 0.548 : 0.405)
    put(
      'palm',
      [0x689536, 0x228245, 0x4eac49][i % 3],
      x + 0.11,
      y + h,
      z,
      size,
      size * 0.536,
      0.238,
      2.41 * i,
      i % 2 ? 0.115 : 0.682,
    )
  }
  for (const s of [-1, 1])
    put('rock', oak, x + 0.121 + s * 0.068, y + h - 0.065, z + 0.046, 0.134, 0.142, 0.141)
}
function tower({ box, rod, put }, x, y, z, high) {
  const h = high ? 1.974 : 1.13
  box(0xe7b778, x, y + h * 0.5, z, 0.942, h, 0.94)
  for (const t of [0.03, h - 0.709, h - 0.104, h]) box(cream, x, y + t, z, 1.042, 0.065, 1.042)
  for (const s of [-1, 1]) {
    for (const a of [-1, 1]) box(cream, x + 0.439 * s, y + h * 0.5, z + 0.439 * a, 0.116, h, 0.116)
    box(navy, x, y + h - 0.401, z + s * 0.48, 0.34, 0.427, 0.024)
    put('arc', cream, x, y + h - 0.301, z + s * 0.491, 0.455, 0.381, 0.415)
    box(navy, x + s * 0.479, y + h - 0.401, z, 0.025, 0.43, 0.32)
  }
  put('cap', high ? 0x2f7274 : tile, x, y + h + 0.465, z, 1.421, 0.893, 1.417)
  rod(gold, x, y + h + 0.99, z, 0.05, 0.356, 0.05)
  if (high) box(gold, x, y + h + 1.053, z, 0.287, 0.051, 0.052)
}
function house(b, x, y, z, w, h, c) {
  const { box, put } = b
  box(c, x, y + h * 0.5, z, w, h, 1.15)
  box(cream, x, y + h - 0.084, z, w + 0.093, 0.106, 1.183)
  for (const s of [-1, 1]) {
    box(tile, x, y + h + 0.131, z + s * 0.314, w + 0.15, 0.079, 0.769, 0, 0, s * 0.512)
    for (let k = -3; k <= 3; k++)
      box(0xcf6534, x + w * k * 0.151, y + h + 0.166, z + s * 0.314, 0.044, 0.042, 0.77, 0, 0, s * 0.512)
    box(navy, x + w * s * 0.229, y + h * 0.42, z + 0.591, 0.246, h * 0.672, 0.03)
    put('arc', ivory, x + w * s * 0.229, y + h * 0.633, z + 0.612, 0.317, 0.301, 0.384)
    box(cream, x + w * s * 0.466, y + h * 0.462, z + 0.62, 0.087, h * 0.898, 0.116)
    box(cream, x + s * w * 0.509, y + h * 0.36, z, 0.061, h * 0.702, 0.779)
  }
  box(0xe78842, x, y + h + 0.339, z, w + 0.152, 0.089, 0.112)
  box(oak, x, y + h * 0.275, z + 0.662, w, 0.072, 0.135)
  for (const side of [-1, 1]) {
    for (const sign of [-1, 1]) {
      const u = x + side * 0.229 * w + sign * 0.16
      box(0x376562, u, y + h * 0.48, z + 0.611, 0.08, h * 0.414, 0.047)
    }
    box(0xffc268, x + side * 0.229 * w, y + h * 0.59, z + 0.607, 0.139, 0.082, 0.026)
  }
  for (let i = 0; i < 6; i++)
    box(
      i % 2 ? cream : 0x276d72,
      x + (w * (i - 2.5)) / 6,
      y + h * 0.777,
      z + 0.74,
      w / 6,
      0.041,
      0.369,
      0,
      0,
      0.245,
    )
  box(oak, x + 0.253, y + h + 0.317, z + 0.216, 0.159, 0.315, 0.145)
  box(cream, x + 0.253, y + h + 0.493, z + 0.216, 0.207, 0.071, 0.179)
}
export function town(length, style = 'classic') {
  const b = pieces(style),
    { box, put } = b
  box(0x956742, 0, 0.067, 0, length, 0.441, 3.04)
  box(0xe8bf85, 0, 0.296, 0, length, 0.104, 3.024)
  const n = Math.ceil(length / 1.36)
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) * 0.5) * 1.36
    if (style !== 'classic') festival(b, style, x, i)
    if (i % 5 === 2) tower(b, x, 0.316, -0.068, i % 10 === 2)
    else
      house(
        b,
        x,
        0.34,
        -0.082,
        1.202,
        0.82 + (i % 4) * 0.166,
        [0xd38a62, 0xefd49b, 0xffefc6, 0xeeb450][i % 4],
      )
    if (i % 3 !== 0) palm(b, x + 0.51, 0.327, 0.739, 1.41 + 0.12 * (i % 4))
    else flag(b, x - 0.41, 0.354, 0.885, 0xa32d16, 0.916)
    if (i % 2 === 0) chest(b, x, 0.347, 0.934)
    else cask(b, x, 0.352, 0.891)
    for (let j = 0; j < 3; j++) {
      box(0xc7a47e, x - 0.442 + j * 0.445, 0.19, 1.496, 0.436, 0.374, 0.16)
      put('rock', 0x665856, x - 0.442 + j * 0.445, 0.01, 1.61, 0.478, 0.29, 0.414)
    }
  }
  return b.finish()
}
export function pier(repair = false, style = 'classic') {
  const b = pieces(style),
    { box, rod } = b
  for (let i = 0; i < 13; i++)
    box(i % 3 ? 0xbf7c3e : 0xb47136, -0.066, 0.19, (i - 6) * 0.192, 1.796, 0.162, 0.18)
  for (const s of [-1, 1]) {
    box(oak, 0.767 * s, 0.094, 0, 0.144, 0.161, 2.719)
    for (let k = -1; k <= 1; k++) {
      if (style === 'lantern') lamp(b, 0.781 * s, 0.72, 1.142 * k, 0.91)
      rod(dark, 0.781 * s, 0.147, 1.142 * k, 0.192, 0.722, 0.192)
      rod(cream, 0.781 * s, 0.441, 1.142 * k, 0.204, 0.072, 0.204)
      rod(pine, 0.781 * s, 0.517, 1.142 * k, 0.187, 0.025, 0.187)
    }
  }
  for (const side of [-1, 1]) {
    for (let k = 0; k < 2; k++)
      b.yard(cream, [0.781 * side, 0.461, 1.142 * (k - 1)], [0.781 * side, 0.461, 1.142 * k], 0.032)
  }
  if (repair) {
    box(oak, -0.513, 0.998, -0.814, 0.112, 1.529, 0.112)
    box(dark, -0.513, 1.651, -0.194, 0.094, 0.118, 1.74)
    box(oak, -0.513, 1.197, -0.356, 0.089, 1.273, 0.089, 0, 0, 0.82)
    rod(navy, -0.514, 1.294, 0.578, 0.027, 0.71, 0.024)
    b.put('ring', gold, -0.514, 0.916, 0.577, 0.206, 0.212, 0.171)
    box(dark, -0.085, 1.59, -0.813, 1.064, 0.078, 0.084)
    rod(dark, 0.32, 1.136, -0.816, 0.025, 0.871, 0.025)
    b.put('ring', gold, 0.32, 0.721, -0.816, 0.225, 0.219, 0.225)
    for (let i = -1; i <= 1; i++)
      box(i === 0 ? gold : dark, -0.191 + i * 0.197, 1.592, -0.813, 0.091, 0.083, 0.092)
    cask(b, 0.373, 0.265, -0.793)
  } else {
    chest(b, 0.246, 0.262, -0.656, 1.296)
    cask(b, -0.432, 0.26, -0.649, 1.12)
  }
  return b.finish()
}
export function island(insurance = false, alt = false, style = 'classic') {
  const b = pieces(style),
    { put, rod } = b
  for (let i = 0; i < 16; i++) {
    const a = i * 0.393
    put(
      'rock',
      i % 3 ? 0x756453 : 0x9b845c,
      1.145 * Math.sin(a),
      0.048,
      0.841 * Math.cos(a),
      0.628,
      0.56,
      0.509,
    )
  }
  rod(0xf4c577, 0, 0.159, 0, 2.65, 0.305, 1.971)
  if (insurance) house(b, 0, 0.311, -0.144, 1.36, 0.821, 0xf9db95)
  else {
    for (let i = 0; i < 4; i++)
      rod(
        i % 2 ? cream : alt ? 0x23558a : 0xbc402c,
        0,
        0.522 + i * 0.327,
        -0.116,
        0.814 - i * 0.083,
        0.352,
        0.814 - i * 0.083,
      )
    rod(navy, 0, 1.711, -0.116, 0.874, 0.076, 0.874)
    rod(0xffcf49, 0, 1.934, -0.116, 0.427, 0.421, 0.427)
    for (const i of [-1, 1])
      for (const j of [-1, 1]) rod(dark, 0.164 * i, 1.934, -0.116 + 0.164 * j, 0.043, 0.449, 0.043)
    put('cap', alt ? 0x23558a : 0xbc402c, 0, 2.316, -0.116, 0.812, 0.384, 0.817)
    flag(b, 0, 2.374, -0.116, gold, 0.61)
  }
  if (style === 'lantern') {
    for (let i = -1; i <= 1; i++) lamp(b, i * 0.397, 0.827, 0.806, 0.94)
  } else if (style === 'jade') {
    palm(b, 0.317, 0.292, -0.39, 1.93)
    festival(b, style, 0.291, 2)
  }
  palm(b, -0.883, 0.267, -0.01, 1.36)
  palm(b, 0.821, 0.278, -0.167, 1.176)
  return b.finish()
}
