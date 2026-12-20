// Public domain National Jukebox transfers. Index cues by playback time,
// never by animation frames, so a seek or a slow renderer cannot drift.
export const records = [
  { stem: 'fado1919', title: 'Fado · 1919', beat: 0.306, entry: 12.47 },
  {
    stem: 'hilario1916',
    resident: 'Carlos',
    title: 'Fado do Hylario · 1916',
    beat: 0.343,
    entry: 11.81,
  },
  { stem: 'sentimental1922', title: 'Fado sentimental · 1922', beat: 0.312, instrumental: true },
]
export function sampleCues(data, seconds) {
  const t = Math.max(0, seconds * 30),
    i = Math.floor(t)
  if (!data || 4 * i >= data.length) return { voice: 0, tone: 0, bass: 0, pick: 0 }
  const read = (k) => {
    const j = 4 * i + k
    return (data[j] + ((data[j + 4] ?? data[j]) - data[j]) * (t - i)) / 255
  }
  return { voice: read(0), tone: read(1), bass: read(2), pick: read(3) }
}
export function recordingFrame({ player, track, data, meter, spectrum }) {
  const time = player.currentTime
  const count = time / (track?.beat ?? 0.32)
  const cues = sampleCues(data, time)
  if (!data && meter) {
    meter.getByteFrequencyData(spectrum)
    const band = (lo, hi) => {
      let peak = 0
      for (let i = lo; i < hi; i++) peak = Math.max(peak, spectrum[i])
      return Math.max(0, (peak - 92) / 163)
    }
    cues.bass = band(2, 7)
    cues.pick = band(17, 60)
    cues.voice = track ? 0 : band(7, 23)
  }
  if (player.paused || player.seeking || player.readyState < 2) cues.voice = cues.pick = cues.bass = 0
  return { ...cues, count, melody: cues.voice > 0.1, accent: Math.max(cues.bass, cues.pick) }
}

// A direct request can always play the 1922 instrumental. The filter only
// affects navigation and automatic continuation after the chosen record.
export function sequenceIndex(track, delta, vocalsOnly) {
  const direction = delta < 0 ? -1 : 1
  let index = records.indexOf(track)
  if (index < 0 && direction < 0) index = 0
  do {
    index = (index + direction + records.length) % records.length
  } while (vocalsOnly && records[index].instrumental)
  return index
}
