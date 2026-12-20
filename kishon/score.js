// Original score, 6/8. Pitches are diatonic steps above the chapter's tonic.
// The middle eight bars answer the opening over a different descending bass.
const modes = [
  [0, 2, 3, 5, 7, 8, 10],
  [0, 1, 3, 5, 7, 8, 10],
  [0, 2, 3, 5, 7, 9, 10],
  [0, 1, 4, 5, 7, 8, 10],
]
const bass = [0, -2, -4, -3, 0, -1, -2, -3, 2, 1, 0, -1, -2, -4, -3, 0]
const descent = [0, -1, -2, -3, 0, 2, 1, 0, 3, 2, 1, 0, -2, -1, -3, 0]
// Each tuple is onset in sixteenths, scale degree, held length.
const song = [
  [
    [0, 7, 5],
    [5, 8, 1],
    [6, 9, 4],
    [10, 8, 2],
  ],
  [
    [0, 7, 7],
    [8, 5, 2],
    [10, 7, 2],
  ],
  [
    [0, 8, 3],
    [3, 7, 2],
    [6, 6, 3],
    [9, 5, 2],
  ],
  [[0, 4, 8]],
  [
    [2, 4, 2],
    [4, 7, 1],
    [5, 8, 1],
    [6, 9, 5],
  ],
  [
    [0, 10, 4],
    [4, 9, 2],
    [6, 8, 3],
    [10, 6, 2],
  ],
  [
    [0, 7, 4],
    [6, 5, 5],
  ],
  [
    [0, 4, 6],
    [8, 3, 2],
    [10, 4, 2],
  ],
  [
    [0, 9, 6],
    [7, 11, 3],
    [10, 10, 2],
  ],
  [
    [0, 8, 4],
    [4, 7, 2],
    [6, 6, 4],
  ],
  [
    [0, 7, 3],
    [3, 9, 2],
    [6, 11, 5],
  ],
  [
    [0, 10, 6],
    [6, 8, 5],
  ],
  [
    [0, 9, 4],
    [4, 8, 2],
    [6, 7, 4],
    [10, 5, 2],
  ],
  [
    [0, 6, 3],
    [3, 5, 2],
    [6, 3, 4],
  ],
  [
    [0, 4, 4],
    [4, 6, 2],
    [6, 8, 4],
    [10, 6, 2],
  ],
  [[0, 7, 9]],
]
export const limit = (x, min = 0, max = 1) => Math.max(min, Math.min(max, x))
export function tension(g, mode) {
  if (mode === 'menu') return 0
  if (mode === 'film') return g.winner == null ? 0.24 : 0.07
  if (g.duel) return g.arrows.length ? 0.92 : 0.42
  if (g.chapter === 1 && !g.skirmish && !g.signal) return 0.05
  const fighting = g.units.filter(
    (u) => u.hp && (g.time - u.attackTime < 2 || g.time - u.hit < 2),
  ).length
  const shock = g.effects.some((e) => e.kind === 'fall' || e.kind === 'fire' || e.kind === 'hail')
  return limit(
    0.16 +
      fighting * 0.073 +
      (shock ? 0.19 : 0) +
      (g.flood || 0) * 0.24 +
      Math.max(...(g.capture || [0])) * 0.09,
  )
}

export function position(point, { cx = 0, cz = 0, zoom = 1 }) {
  const dx = (point.x - cx) * zoom,
    dz = (point.z - cz) * zoom
  return { pan: limit(dx / 32, -0.94, 0.94), level: 0.13 + 0.87 / (1 + (dx * dx + dz * dz) / 680) }
}

export function pulse(index, chapter, heat) {
  const mode = modes[chapter % 4],
    root = [146.83, 130.81, 164.81, 123.47, 138.59][chapter % 5]
  const pitch = (degree) => root * 2 ** (Math.floor(degree / 7) + mode[(degree + 70) % 7] / 12)
  const step = index % 12,
    bar = Math.floor(index / 12) % 16,
    cycle = Math.floor(index / 192)
  const base = ((cycle + chapter) % 2 ? descent : bass)[bar]
  const notes = []
  const add = (name, key, volume, hold, pan) =>
    notes.push({ name, hz: pitch(key), volume, hold, pan })
  // Suspended drones with a plucked antiphon. The two halves trade places each cycle.
  if (step === 0) {
    add('bow', base - 7, 0.069, 15, -0.19)
    add('bow', base - 3, 0.032, 13, 0.25)
  }
  const hand = cycle % 2 ? 1 : -1
  if ([0, 4, 6, 10].includes(step) || (heat > 0.42 && (step === 2 || step === 8))) {
    const degree = [0, 4, 7, 2, 4, 2][step / 2]
    add('lyre', base + degree, 0.042 + (step === 0 ? 0.027 : 0.005), 6, hand * 0.43)
  }
  const answer = bar >= 8 !== (cycle % 2 === 1)
  const voice = answer || heat > 0.73 ? 'horn' : 'pipe'
  const phrase = song[(bar + (chapter % 3) * 4 + (cycle % 2) * 8) % 16]
  for (const [beat, note, length] of phrase)
    if (beat === step) {
      const k = note - (voice === 'horn' ? 7 : 0)
      add(voice, k, voice === 'horn' ? 0.053 : 0.075, length + 0.9, -hand * 0.23)
      if (heat > 0.62 && length >= 4) add('bow', note - 7, 0.034, length + 0.1, hand * 0.47)
    }
  // Quiet travel, battle, and rout percussion share a downbeat. No restart on layer changes.
  if (step === 0 || (heat > 0.2 && step === 6) || (heat > 0.75 && step === 5))
    add('drum', -7, 0.052 + 0.089 * heat, 3, 0.03)
  if (heat > 0.28 && [3, 8, 10].includes(step)) add('rim', 0, 0.028 + 0.043 * heat, 2, -0.37)
  if (heat > 0.56 && [2, 5, 7, 9, 11].includes(step)) add('sand', 0, 0.031, 1, 0.42)
  if (heat > 0.69 && bar % 4 === 3 && step >= 9)
    add('drum', -4, 0.059 + (step - 9) * 0.015, 2, 0.23)
  return { notes, duration: 10 / (58 + (chapter % 5) * 2 + heat * 37) }
}
