// CC BY 4.0, rusttm88. See HUMANS.md. Converts the original Sketchfab
// glTF download, with meshoptimizer installed in a separate tools prefix.
const fs = require('node:fs'),
  path = require('node:path'),
  cp = require('node:child_process')
const S = require('meshoptimizer').MeshoptSimplifier
const file = process.argv[2],
  dir = path.dirname(file),
  src = JSON.parse(fs.readFileSync(file)),
  bytes = fs.readFileSync(path.join(dir, src.buffers[0].uri))
const dest = (name) => path.join(__dirname, '..', name)
function data(i) {
  const a = src.accessors[i],
    v = src.bufferViews[a.bufferView]
  return new { 5126: Float32Array, 5123: Uint16Array, 5125: Uint32Array }[a.componentType](
    bytes.buffer,
    bytes.byteOffset + (v.byteOffset || 0) + (a.byteOffset || 0),
    a.count * { VEC3: 3, VEC2: 2, SCALAR: 1 }[a.type],
  )
}
async function run() {
  await S.ready
  const vertices = [],
    uv = [],
    index = []
  for (const m of src.meshes)
    for (const p of m.primitives) {
      const base = vertices.length / 3
      for (const i of data(p.indices)) index.push(i + base)
      for (const x of data(p.attributes.POSITION)) vertices.push(x)
      for (const x of data(p.attributes.TEXCOORD_0)) uv.push(x)
    }
  // Preserve facial geometry and UV seams preferentially. Keep a u16 index buffer.
  const protect = Uint8Array.from({ length: vertices.length / 3 }, (_, i) =>
    Number(vertices[i * 3 + 1] > 0.726),
  )
  const [faces] = S.simplifyWithAttributes(
    new Uint32Array(index),
    new Float32Array(vertices),
    3,
    new Float32Array(uv),
    2,
    [0.06, 0.06],
    protect,
    3 * 53500,
    0.04,
  )
  const [map, n] = S.compactMesh(faces)
  if (n >= 65535) throw Error('index overflow ' + n + ' ' + faces.length / 3)
  const out = new Int16Array(1 + n * 5 + faces.length)
  out[0] = n
  map.forEach((v, i) => {
    if (v >= n) return
    const [x, y, z] = vertices.slice(3 * i, 3 * i + 3)
    out.set(
      [0.9 * (x + 0.011), 0.9 * (y + 1), z * 0.9, uv[2 * i], uv[2 * i + 1]].map((t) => Math.round(t * 16000)),
      1 + 5 * v,
    )
  })
  out.set(faces, 1 + n * 5)
  fs.writeFileSync(dest('visitor.bin'), Buffer.from(out.buffer))
  const texture =
    src.images[src.textures[src.materials[0].pbrMetallicRoughness.baseColorTexture.index].source].uri
  cp.execFileSync('convert', [
    path.join(dir, texture),
    '-resize',
    '2048x2048',
    '-quality',
    '89',
    dest('visitor.webp'),
  ])
  const normal = src.images[src.textures[src.materials[0].normalTexture.index].source].uri
  cp.execFileSync('convert', [
    path.join(dir, normal),
    '-resize',
    '1024x1024',
    '-quality',
    '90',
    dest('visitor-n.webp'),
  ])
  console.log(n, faces.length / 3)
}
run()
