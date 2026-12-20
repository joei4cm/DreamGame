import { deflateSync, crc32 } from 'node:zlib'
import { mkdirSync, writeFileSync } from 'node:fs'
import { render } from './miniature.js'
import { landmark } from './landmarks.js'
import { ids } from './cities.js'

import { passenger } from './passengers.js'
import { colors, vehicles } from './transport.js'

// Bake the small orthographic views once. Browser GPUs only have to composite one texture.
function u32(i) {
  const bytes = Buffer.alloc(4)
  bytes.writeUInt32BE(i)
  return bytes
}
function chunk(type, body) {
  const data = Buffer.concat([Buffer.from(type), body])
  return Buffer.concat([u32(body.length), data, u32(crc32(data))])
}
export function bake(file, models, cols, tile, yaw, tilt = 0.31, framing) {
  const w = tile * cols,
    h = tile * Math.ceil(models.length / cols)
  const stride = w * 4 + 1,
    rows = Buffer.alloc(stride * h)
  for (let i = 0; i < models.length; i++) {
    const pixels = render(models[i](), tile, yaw, tilt, framing)
    const x = (i % cols) * tile * 4,
      y = Math.floor(i / cols) * tile
    for (let j = 0; j < tile; j++)
      rows.set(pixels.subarray(j * tile * 4, (j + 1) * tile * 4), 1 + x + (y + j) * stride)
  }
  writeFileSync(
    file,
    Buffer.concat([
      Buffer.from('89504e470d0a1a0a', 'hex'),
      chunk('IHDR', Buffer.concat([u32(w), u32(h), Buffer.from([8, 6, 0, 0, 0])])),
      chunk('IDAT', deflateSync(rows)),
      chunk('IEND', Buffer.alloc(0)),
    ]),
  )
}
bake(
  'dist/places.png',
  ids.map((i) => () => landmark(i)),
  12,
  156,
)
bake(
  'dist/travellers.png',
  colors.flatMap((_, id) => vehicles.map((_, j) => () => passenger(id, j))),
  7,
  160,
  -0.36,
)

// Load only the two sheets for the current stop. Fixed cameras prevent the
// framing from jumping when an animal tilts its head or the geyser rises.
import { movingSites } from './scenery.js'
mkdirSync('dist/stills', { recursive: true })
const phases = Array.from({ length: 8 }, (_, k) => (k * Math.PI) / 4)
for (const id of ids) {
  const motion = movingSites.includes(id)
  const poses = (motion ? phases : [0]).map((phase) => () => landmark(id, { portrait: true, phase }))
  bake(
    'dist/stills/' + id + '.png',
    poses,
    motion ? 4 : 1,
    480,
    id === 78 ? -0.15 : 0.29,
    0.235,
    motion ? { size: 6.2, center: -1.83 } : undefined,
  )
}
for (let id = 0; id < colors.length; id++) {
  const poses = phases.map(
    (phase, k) => () =>
      passenger(id, 0, { wave: Math.sin(phase), wink: k === 3 || k === 4, cheer: k >= 6 }),
  )
  bake('dist/stills/guest' + id + '.png', poses, 4, 384, -0.095, 0.11, { size: 4.52, center: -1.75 })
}
