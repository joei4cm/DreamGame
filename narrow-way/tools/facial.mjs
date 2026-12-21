import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import fs from 'node:fs'
const data = fs.readFileSync('facecap.glb'),
  n = data.readUInt32LE(12),
  g = JSON.parse(data.slice(20, 20 + n)),
  bin = data.subarray(28 + n)
await MeshoptDecoder.ready
function read(i) {
  const a = g.accessors[i],
    v = g.bufferViews[a.bufferView],
    m = v.extensions?.EXT_meshopt_compression
  let b = bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength)
  if (m) {
    b = new Uint8Array(m.count * m.byteStride)
    MeshoptDecoder.decodeGltfBuffer(
      b,
      m.count,
      m.byteStride,
      bin.subarray(m.byteOffset, m.byteOffset + m.byteLength),
      m.mode,
      m.filter,
    )
  }
  const A = { 5126: Float32Array, 5121: Uint8Array, 5123: Uint16Array }[a.componentType]
  return Array.from(new A(b.buffer, b.byteOffset + (a.byteOffset || 0), a.count), (x) =>
    a.normalized ? x / (256 ** A.BYTES_PER_ELEMENT - 1) : x,
  )
}
const w = read(121)
// Sample short upper-face events. Neutralise the ends so dialogue can cue them independently.
const beat = (first, last) =>
  Array.from({ length: last - first + 1 }, (_, i) => {
    const frame = w.slice((first + i) * 52, (first + i + 1) * 52)
    const fade = Math.min(1, i / 4, (last - first - i) / 4)
    return [frame[0], frame[1], frame[13], frame[20], frame[37], frame[39]].map((v) =>
      Math.round(v * fade * 100),
    )
  })
fs.writeFileSync(
  process.argv[2],
  JSON.stringify({
    blink: beat(187, 202),
    lift: beat(80, 125),
    smile: beat(23, 77),
    doubt: beat(205, 232),
  }) + '\n',
)
