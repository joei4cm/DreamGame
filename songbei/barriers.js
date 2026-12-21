// Metres. Keep both landings on the pavement and leave the shop fronts and
// kerbside trees clear. X- and Z-aligned runs use the same oriented hit boxes
// as parked vehicles. Half-length stays below 3m for the 6m collision grid.
export const barriers = [
  // The side streets of the old trading district and foundry.
  [9.5, -20, 'wall', 'movie'],
  [-9.5, 20, 'rail'],
  [-30.5, -20, 'wall', 'movie'],
  [30.5, 20, 'rail'],
  [-9.5, -60, 'wall', 'factory'],
  [30.5, -60, 'rail'],
  [-49.5, -60, 'rail'],
  [49.5, -20, 'wall', 'factory'],
  [70.5, 20, 'wall', 'movie'],
  [-70.5, 60, 'rail'],
  [-30.5, 60, 'wall', 'factory'],
  [49.5, 60, 'rail'],
  // School, market, riverfront and approaches from the countryside.
  [-30.5, 100, 'wall', 'sports'],
  [9.5, 100, 'rail'],
  [-49.5, 100, 'rail'],
  [70.5, 100, 'wall', 'sports'],
  [-40, 124, 'timber', null, true],
  [40, 124, 'timber', null, true],
  [-113, -8, 'timber', null, true],
  [95, -9.5, 'timber', null, true],
].map(([x, z, kind, poster, across = false], id) => {
  const wall = kind === 'wall'
  const half = wall ? 0.225 : 0.133
  const halfX = across ? 2.9 : half,
    halfZ = across ? half : 2.9
  return {
    id,
    x,
    z,
    kind,
    poster,
    halfX,
    halfZ,
    across,
    height: wall ? 1.07 : kind === 'rail' ? 0.88 : 0.94,
  }
})
export function barrierAt(x, z, r = 0.4) {
  return barriers.find((b) => Math.abs(x - b.x) < b.halfX + r && Math.abs(z - b.z) < b.halfZ + r)
}

// Low rails do not erase an officer's line of sight. If a direct pursuit leg
// meets one, round its nearer end and then resume the original trail. Margin
// exceeds the walker's radius, avoiding a corner-to-corner jitter at 40 Hz.
export function skirtBarrier(p, goal) {
  for (const b of barriers) {
    if (Math.abs(p.x - b.x) > 5 || Math.abs(p.z - b.z) > 5) continue
    const n = b.across ? 'z' : 'x',
      t = b.across ? 'x' : 'z'
    const a = p[n] - b[n],
      y = p[t] - b[t]
    const da = goal[n] - p[n],
      dy = goal[t] - p[t]
    const normal = b.kind === 'wall' ? 0.625 : 0.533,
      span = 3.3
    if (
      (Math.abs(a) >= normal && Math.sign(a) * (a + da) >= normal) ||
      (Math.abs(y) >= span && Math.sign(y) * (y + dy) >= span)
    )
      continue
    let enter = 0,
      exit = 1
    for (const [v, d, extent] of [
      [a, da, normal],
      [y, dy, span],
    ]) {
      if (!d) {
        if (Math.abs(v) >= extent) exit = -1
        continue
      }
      const lo = (-extent - v) / d,
        hi = (extent - v) / d
      enter = Math.max(enter, Math.min(lo, hi))
      exit = Math.min(exit, Math.max(lo, hi))
    }
    if (exit <= enter) continue
    const side = Math.abs(y) >= span ? Math.sign(a + da) || 1 : Math.sign(a) || 1
    const end = Math.sign(y) || Math.sign(dy) || 1
    return { [n]: b[n] + side * 0.79, [t]: b[t] + end * 3.64 }
  }
}
