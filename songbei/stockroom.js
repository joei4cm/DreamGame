// Address-seeded, constrained shelf dressing. Generate once per rack. Its
// footprint, interaction points, occupied aisles and save data never change.
// A crate consumes two bays. Heavy crates and glass stay below eye level.
const stock = {
  书架: ['books', 'laid', 'binder', 'box'],
  档案柜: ['drawer', 'binder', 'box', 'laid'],
  药柜: ['drawer', 'carton', 'jar', 'box'],
  货架: ['bottle', 'tin', 'carton', 'box'],
}
const plans = new Map()
const left = 'crateL',
  right = 'crateR'

function supports(a, b, step) {
  if (step === 1) return a === left ? b === right : b !== right && a !== b
  if (step === -1) return supports(b, a, 1)
  if (step < 0) return supports(b, a, -step)
  return a !== b && !(a === 'laid' && b === 'binder')
}

export function layoutShelf(type, seed, cols, rows) {
  const choices = stock[type]
  if (!choices) return
  const key = [type, seed, cols, rows].join(':')
  if (plans.has(key)) return plans.get(key)
  let bits = (seed + 71) * 104729
  const choose = (n) => {
    bits = (Math.imul(1664525, bits) + 1013904223) >>> 0
    return Math.floor((bits / 4294967296) * n)
  }
  const cells = cols * rows
  const edges = Array.from({ length: cells }, (_, i) =>
    [1, -1, cols, -cols].filter(
      (d) =>
        i + d >= 0 &&
        i + d < cells &&
        (Math.abs(d) === cols || Math.floor(i / cols) === Math.floor((i + d) / cols)),
    ),
  )
  const wave = Array.from({ length: cells }, (_, i) => {
    if (i >= cols * (rows - 1)) return choices.filter((x) => x !== 'bottle' && x !== 'jar')
    if (i >= cols) return choices
    return [...choices, ...(i ? [right] : []), ...(i < cols - 1 ? [left] : [])]
  })
  // Keep the shop's signature product in the centre and force a low
  // two-bay parcel. Constraint propagation has to reserve its right half.
  const anchor = Math.max(2, Math.floor(cols / 2))
  wave[anchor] = [choices[0]]
  wave[choose(anchor - 1)] = [left]
  function resolve(grid, queue) {
    while (queue.length) {
      const i = queue.pop()
      for (const d of edges[i]) {
        const j = i + d
        const kept = grid[j].filter((b) => grid[i].some((a) => supports(a, b, d)))
        if (!kept.length) return
        if (kept.length !== grid[j].length) {
          grid[j] = kept
          queue.push(j)
        }
      }
    }
    let best = -1
    for (let i = 0; i < cells; i++)
      if (grid[i].length > 1 && (best < 0 || grid[i].length < grid[best].length)) best = i
    if (best < 0) return grid.map((options) => options[0])
    const options = [...grid[best]]
    while (options.length) {
      const trial = grid.slice()
      trial[best] = options.splice(choose(options.length), 1)
      const result = resolve(trial, [best])
      if (result) return result
    }
  }
  const plan = resolve(
    wave,
    Array.from(wave, (_, i) => i),
  )
  if (!plan) throw Error('Unsolvable shelf ' + key)
  plans.set(key, plan)
  return plan
}

const paper = 0xffedc0,
  brass = 0xe8ad4c,
  brown = 0x583421,
  jade = 0x28615c
export function stockBay(p, item, x, y, pitch, color, index, medical) {
  const block = (u, v, z, w, h, l, c) => p('box', x + u, y + v, z, w, h, l, c)
  const disk = (v, w, h, c) => p('pole', x, y + v, 0.167, w, h, w, c)
  switch (item) {
    case 'crateR':
      return
    case 'crateL': {
      const mid = pitch / 2
      block(mid, 0.193, 0.14, 1.9 * pitch, 0.386, 0.417, medical ? 0xddd7be : 0xad7848)
      for (const s of [-1, 1]) block(mid + s * pitch * 0.58, 0.194, 0.351, 0.034, 0.389, 0.013, brown)
      block(mid, 0.2, 0.354, 0.213, 0.111, 0.017, paper)
      block(mid, 0.2, 0.367, 0.15, 0.039, 0.01, color)
      return
    }
    case 'jar':
    case 'bottle': {
      const bottle = item === 'bottle'
      disk(0.178, 0.191, 0.356, bottle ? color : 0x823827)
      disk(0.177, 0.195, 0.13, paper)
      disk(0.374, bottle ? 0.087 : 0.186, bottle ? 0.182 : 0.057, medical ? jade : color)
      if (bottle) disk(0.465, 0.092, 0.036, brass)
      return
    }
    case 'tin':
      for (const v of [0.108, 0.332]) {
        disk(v, 0.224, 0.216, color)
        disk(v + 0.106, 0.229, 0.014, brass)
        disk(v - 0.02, 0.227, 0.07, paper)
      }
      return
    case 'laid':
      for (let i = 0; i < 3; i++) {
        const u = i === 1 ? 0.012 : -0.012
        block(u, 0.045 + i * 0.09, 0.156, 0.277, 0.088, 0.38, i === 1 ? jade : color)
        block(u, 0.045 + i * 0.09, 0.348, 0.254, 0.062, 0.01, paper)
      }
      return
    case 'binder':
    case 'books':
      for (const s of [-1, 1]) {
        const h = item === 'binder' ? 0.509 : 0.34 + 0.031 * ((index + s + 7) % 6)
        block(s * 0.074, h / 2, 0.118, 0.14, h, 0.362, s > 0 ? color : brown)
        block(s * 0.074, h * 0.72, 0.307, 0.099, item === 'binder' ? 0.162 : 0.039, 0.018, paper)
      }
      return
    case 'drawer':
      for (const v of [0.139, 0.423]) {
        block(0, v, 0.144, pitch - 0.019, 0.277, 0.468, medical ? 0x996340 : jade)
        block(0, v + 0.046, 0.382, 0.16, 0.071, 0.012, paper)
        block(0, v - 0.056, 0.393, 0.112, 0.025, 0.033, brass)
      }
      return
    default: {
      const h = item === 'box' ? 0.28 : 0.48
      block(0, h / 2, 0.137, 0.282, h, 0.419, color)
      block(0, h * 0.55, 0.35, 0.226, 0.099, 0.012, paper)
      block(0, h * 0.55, 0.361, 0.124, 0.023, 0.011, medical ? jade : brass)
    }
  }
}
