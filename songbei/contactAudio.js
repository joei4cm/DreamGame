// Listener faces +Z at yaw zero, as in passBy(). Keep a centre image
// for near-field sounds even under headphones while the camera pivots.
export function stereoOffset(dx, dz, yaw) {
  const right = dx * Math.cos(yaw) - dz * Math.sin(yaw)
  return (0.8 * right) / Math.hypot(dx, dz, 0.68)
}

export function shoeContact(g, m, yaw, sky, winter, landing) {
  const foot = landing ? null : m.sole
  const pan = foot ? stereoOffset(foot.x - g.x, foot.z - g.z, yaw) : 0
  const speed = m.run || 0
  const force = landing ? 1 + (m.strike ?? 1) * 0.65 : 0.78 + speed * 0.42
  // The main river is ice in winter. A rain splash cuts off sooner
  // than a boot compressing snow, with a separate short spray.
  const wet = sky === '雨' || sky === '小雨' || sky === '雷雨'
  const surface = winter && g.z >= 128 ? 'ice' : wet ? 'wet' : winter || sky === '雪' ? 'snow' : 'dry'
  const [hz, decay, toe, delay] = {
    ice: [3300, 0.09, 1690, 0.03],
    wet: [1310, 0.15, 2470, 0.046],
    snow: [1990, 0.205, 786, 0.068],
    dry: [1260, 0.105, 550, 0.044],
  }[surface]
  const pitch = [0.95, 1.05, 0.99, 1.08, 0.93, 1.02][m.footsteps % 6] ?? 1
  return { pan, force, surface, hz: hz * pitch, decay, toe: toe * pitch, delay: delay * (1 - speed * 0.3) }
}
