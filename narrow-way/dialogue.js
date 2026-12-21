// Each phoneme lasts a whole number of 600-sample frames at the actor's playback rate.
import lines from './dialogue.json' with { type: 'json' }
import { expression } from './speech.js'
export const script = lines
export function delivery([num, name, style, rate, phones, timing, env]) {
  const rest = [0, 0, 0, 0]
  const keys = [{ at: 0, value: rest }]
  const dt = 600 / rate
  let frame = timing[0]
  const syllables = []
  for (let i = 0; i < phones.length; i++) {
    const ch = phones[i],
      n = timing[i + 1]
    const vowel = 'ㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦㄧㄨㄩㄭ十压言阳要阴应用又中穵外万王为文瓮我元云'.includes(ch)
    const round = 'ㄨㄩㄡㄛ我又中用文王万穵瓮云'.includes(ch)
    const wide = 'ㄧㄟㄝ言阴应'.includes(ch)
    const closed = 'ㄅㄇㄆ'.includes(ch)
    const pause = '.,?!:;'.includes(ch)
    // A tone extends the last vowel. Do not flap the lips on each token.
    if (!/[0-9]/.test(ch)) {
      const len = n + (vowel && /[0-9]/.test(phones[i + 1]) ? timing[i + 2] : 0)
      const power = Math.max(0, ...env.slice(frame, frame + len)) / 99
      const jaw = vowel ? (wide ? 0.39 : round ? 0.57 : 0.81) : 0.16
      const value =
        closed || pause ? rest : [jaw * (0.38 + 0.62 * power), round ? 0.8 : 0, wide ? 0.72 : 0, power]
      if (vowel) syllables.push({ at: (frame + len * 0.49) * dt, power })
      if (pause || closed) keys.push({ at: (frame + 0.18) * dt, value: rest })
      keys.push({ at: (frame + len * (pause ? 0.93 : 0.48)) * dt, value })
    }
    frame += n
  }
  const duration = env.length * dt
  keys.push({ at: duration, value: rest })
  return {
    name,
    num,
    style,
    duration,
    narrator: name === '基督徒',
    sample(time) {
      if (time <= 0 || time >= duration) return { pose: rest, accent: 0, stress: 0 }
      const i = Math.floor(time / dt)
      const loud = ((env[i - 1] || 0) + 2 * env[i] + (env[i + 1] || 0)) / 396
      const pose = [...expression(keys, time)]
      const gate = Math.min(1, loud * 3.6)
      for (let j = 0; j < 3; j++) pose[j] *= gate
      let accent = 0
      for (const beat of syllables) {
        const distance = time - beat.at
        if (Math.abs(distance) < 0.49)
          accent = Math.max(accent, beat.power ** 2 * Math.exp(-((distance - 0.05) ** 2) / 0.024))
      }
      pose[3] = accent
      return { pose, accent, stress: loud }
    },
  }
}
// The audio clock owns the shot. Late downloads, skipped lines and menu changes
// must never allow a previous speaker to start over the next exchange.
export function dialogue(ctx, out, verb, load) {
  let sequence = 0,
    current,
    source,
    start
  const cache = new Map()
  function stop() {
    sequence++
    if (source) {
      source.stop()
      source = null
    }
    current = null
  }
  function buffer(num) {
    if (!cache.has(num)) {
      if (cache.size >= 6) cache.delete(cache.keys().next().value)
      cache.set(
        num,
        load(num).catch((e) => {
          cache.delete(num)
          throw e
        }),
      )
    }
    return cache.get(num)
  }
  function speak(text, follow) {
    stop()
    const queue = [text, follow].filter((t) => lines[t])
    if (!queue.length) return
    const token = sequence
    async function next() {
      const text = queue.shift()
      const part = delivery(lines[text])
      current = part
      start = Infinity
      try {
        const audio = await buffer(part.num)
        if (token !== sequence) return
        const src = ctx.createBufferSource(),
          level = ctx.createGain(),
          send = ctx.createGain()
        src.buffer = audio
        level.gain.value = 1.29
        send.gain.value = part.style === 'wrath' ? 0.22 : 0.072
        src.connect(level).connect(out)
        level.connect(send).connect(verb)
        source = src
        start = ctx.currentTime + 0.04
        src.onended = () => {
          if (token !== sequence) return
          source = null
          if (queue.length) next()
        }
        src.start(start)
        if (queue.length) buffer(lines[queue[0]][0]).catch(() => {})
      } catch {
        if (token === sequence) current = null
      }
    }
    next()
  }
  function live() {
    if (!current) return null
    const time = Math.max(0, ctx.currentTime - start)
    return { ...current, time, ...current.sample(time) }
  }
  return { speak, stop, live }
}
