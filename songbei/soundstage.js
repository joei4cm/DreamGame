// Shared instanced props. The camera crosses between the investigator and
// the witness on the same side of their eye line.
const rail = new Set([
  'station',
  'chase',
  'swear',
  'caught',
  'snap',
  'dodge',
  'push',
  'stamp',
  'tender',
  'refuse',
  'porter',
  'slip',
  'wire',
])
const hall = new Set([
  'prologue',
  'clock',
  'stage',
  'reveal',
  'truth',
  'cold',
  'trust',
  'sealed',
  'denied',
  'public',
  'coda',
])
export function setDressing(p, line, t, side) {
  const booth = rail.has(line),
    theater = hall.has(line)
  const elm = 0x482e2a,
    iron = 0x16222b
  if (theater) {
    for (let i = -24; i <= 24; i++)
      p('pole', i * 0.133, 1.3, -1.9, 0.18, 3.2, 0.19, i % 2 ? 0x501b20 : 0x79262a)
    for (let j = 0; j < 3; j++)
      for (let i = -8; i <= 8; i++)
        p('round', i * 0.43, 0.73 + j * 0.103, -0.73 - j * 0.36, 0.393, 0.71, 0.17, 0x5b2022)
    p('pole', 0.49 * side, 1.22, 0.46, 0.019, 0.55, 0.019, iron)
    p('round', 0.49 * side, 1.48, 0.46, 0.088, 0.15, 0.069, 0x8e8070)
    for (let i = -3; i <= 3; i++) p('box', 0.49 * side, 1.48 + i * 0.013, 0.496, 0.078, 0.005, 0.006, iron)
    return
  }
  // Frosted panes and lights behind the travelling camera
  for (let j = -5; j <= 5; j++) {
    p('box', 0.51 * j, 1.8, -1.32, 0.035, 2, 0.04, iron)
    p('box', 0.51 * j + 0.02, 1.8, -1.31, 0.006, 2, 0.045, 0x9f8064)
  }
  for (let h of [0.94, 1.185, 1.965, 2.23]) p('box', 0, h, -1.31, 5, 0.035, 0.064, iron)
  p('box', 0, 0.63, -1.29, 6, 1, 0.15, booth ? 0x204143 : 0x182731)
  for (let i = -6; i < 10; i++) {
    const x = ((i * 23 + 100 + t * 0.128) % 8) - 4
    p('glow', x, 1.3 + 0.091 * (i % 4), -2.74, 0.036, 0.024, 0.014, i % 2 ? 0xffbd67 : 0x83b4d0)
  }
  if (line === 'opening') {
    p('round', 0, 1.12, -0.26, 2.22, 0.65, 0.16, 0x482920)
    for (let x of [-0.44, 0.44]) {
      p('round', x, 1.448, -0.255, 0.35, 0.252, 0.122, 0x60392e)
      p('box', x * 1.65, 1.62, -0.26, 0.072, 0.72, 0.1, 0x191e28, x * 0.35)
    }
    p('box', 0, 1.925, -0.27, 2, 0.087, 0.54, 0x37302d)
    p('box', -0.18, 1.094, 0.375, 0.352, 0.24, 0.045, 0x46352b, 0.1, 0.06)
    p('box', -0.18, 1.109, 0.402, 0.286, 0.162, 0.012, 0xd7b481, 0.1, 0.06)
    for (let x of [-0.24, -0.12]) p('pole', x, 1.13, 0.415, 0.075, 0.022, 0.075, 0x242222, 0, 0, Math.PI / 2)
    return
  }
  if (booth) {
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 4; j++) {
        const x = -side * (0.66 + i * 0.41),
          y = 0.63 + j * 0.4
        p('box', x, y, -0.94, 0.4, 0.392, 0.55, 0x284046)
        p('box', x, y + 0.072, -0.66, 0.12, 0.055, 0.01, 0xbe9759)
        p('box', x, y - 0.037, -0.65, 0.127, 0.018, 0.025, iron)
      }
  } else {
    p('round', 0, 1.055, -0.46, 2.9, 0.81, 0.18, 0x452e26)
    for (let x of [-0.48, 0.48]) p('round', x, 1.413, -0.39, 0.42, 0.29, 0.16, 0x382725)
    p('box', -side * 0.65, 1.78, -0.19, 0.073, 1.66, 0.16, 0x192224)
  }
  p('box', 0, 1.067, 0.644, 3, 0.069, 0.59, elm)
  p('box', 0.093, 1.108, 0.47, 0.371, 0.009, 0.232, 0xe9c38b, 0.29)
  for (let i = 0; i < 5; i++) p('box', 0.12, 1.115, 0.423 + i * 0.022, 0.194, 0.002, 0.007, 0x5f4743, 0.29)
  const x = 0.445 * side
  p('pole', x, 1.19, 0.49, 0.139, 0.177, 0.139, 0xe2ddcc)
  for (let y of [1.11, 1.272]) p('pole', x, y, 0.49, 0.146, 0.014, 0.146, 0x245275)
  p('pole', x, 1.281, 0.49, 0.122, 0.004, 0.122, elm)
}
