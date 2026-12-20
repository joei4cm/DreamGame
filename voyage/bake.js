import { deflateSync, crc32 } from 'node:zlib'
import { writeFileSync } from 'node:fs'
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
export function bake(file, models, cols, tile, yaw) {
  const w = tile * cols,
    h = tile * Math.ceil(models.length / cols)
  const stride = w * 4 + 1,
    rows = Buffer.alloc(stride * h)
  for (let i = 0; i < models.length; i++) {
    const pixels = render(models[i](), tile, yaw, 0.31)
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
