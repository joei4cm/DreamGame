// Each front runs on simulation time. Pauses, replays and saved battles need no extra state.
const fronts = {
  dust: ['风沙', '尘沙蔽野', '流沙减缓行军，飞尘缩短射程', 0.09, 0.18],
  mist: ['谷雾', '浓雾弥漫', '雾中难以瞄准，远程射程缩短', 0, 0.17],
  wind: ['阵风', '山风强劲', '侧风使远程射程缩短', 0, 0.12],
  rain: ['细雨', '急雨横山', '行军减慢，雨中射程缩短', 0.1, 0.13],
  clouds: ['积云', '乌云压境', '留意山道上的冰雹', 0, 0],
}
const profile = [
  null,
  'mist',
  'dust',
  'mist',
  'dust',
  'mist',
  'wind',
  'clouds',
  'mist',
  'mist',
  'wind',
  'wind',
  'wind',
  'mist',
  'dust',
  'rain',
  'mist',
  'dust',
  'dust',
  'dust',
  'wind',
  'mist',
  'dust',
  'dust',
  'mist',
  'wind',
  null,
]
const calm = Object.freeze({ name: '', detail: '', intensity: 0, speed: 1, range: 1, kind: 'clear' })
const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x))

export function weatherAt(g) {
  const i = g.chapter
  const kind = profile[i]
  // Kishon and the Red Sea already have their own scripted changes.
  if (!kind) return calm
  const t = g.time || 0
  let intensity
  if (kind === 'clouds') {
    // Gibeon already has damaging hail. Never trigger another wave of damage.
    if (g.skirmish) return calm
    intensity = ease((t - 4) / 7) * ease((19 - t) / 5)
  } else {
    const dawn = [5, 8, 9, 16, 17, 22].includes(i)
    const delay = i === 2 ? 20 : 7 + (i % 5)
    const period = 39 + ((i * 7) % 15)
    const phase = (t + (dawn ? 8 : period - delay)) % period
    intensity = ease(phase / 7) * ease((24 - phase) / 9)
  }
  if (intensity < 0.005) return calm
  const [onset, peak, detail, slow, loss] = fronts[kind]
  const name = intensity > 0.62 ? peak : onset
  return { kind, name, detail, intensity, speed: 1 - intensity * slow, range: 1 - intensity * loss }
}
