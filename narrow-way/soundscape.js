import bank from './foley.json' with { type: 'json' }
import { atBridge, inDistrict, used } from './world.js'

export function landscape(s, w) {
  if (!s) return {}
  const levels = { wind: 0.26 },
    wet = w === '雨幕' || w === '风暴'
  const river = { 0: 52, 7: 40, 11: 52 }[s.c]
  const water = river === undefined ? 0 : Math.max(0, 1 - Math.abs(s.d - river) / 24)
  if (water) levels.stream = water * 0.65
  if (wet) levels[w === '雨幕' ? 'rain' : 'storm'] = 0.65
  else if (![0, 4, 5, 6, 8].includes(s.c))
    levels[w === '夜雾' || w === '暮色' ? 'crickets' : 'birds'] = 0.37
  if (s.c === 8) return { wind: 0.085 }
  return levels
}
export function spatial(s, x, d) {
  const dx = x - s.x,
    dz = d - s.d,
    r = Math.hypot(dx, dz)
  return {
    pan: (0.92 * (dx * Math.cos(s.yaw) - dz * Math.sin(s.yaw))) / Math.max(1, r),
    gain: 1 / (1 + 0.013 * r * r),
  }
}
export function soundscape(ctx, out, verb) {
  const fetchTrack = (name) =>
    fetch('score/' + name + '.mp3')
      .then((r) => {
        if (!r.ok) throw Error(r.status)
        return r.arrayBuffer()
      })
      .then((data) => ctx.decodeAudioData(data))
  let buffer,
    step = 0,
    next = 0,
    fire = 0,
    room = false
  const beds = new Map(),
    failed = new Set()
  fetchTrack('foley')
    .then((b) => (buffer = b))
    .catch(() => {})
  const send = ctx.createGain()
  send.gain.value = 0.14
  send.connect(verb)
  const variants = new Map()
  function play(key, gain, rate = 1, pan = 0, delay = 0) {
    if (!buffer) return
    if (!bank[key]) {
      const n = ((variants.get(key) ?? 0) + 1 + Math.floor(Math.random() * 2)) % 3
      variants.set(key, n)
      key += '_00' + n
    }
    const [at, len] = bank[key]
    const src = ctx.createBufferSource(),
      amp = ctx.createGain(),
      stereo = ctx.createStereoPanner()
    src.buffer = buffer
    src.playbackRate.value = rate * (0.944 + Math.random() * 0.112)
    amp.gain.value = gain
    stereo.pan.value = pan
    src.connect(amp).connect(stereo)
    stereo.connect(out)
    stereo.connect(send)
    src.start(ctx.currentTime + delay, at, len)
  }
  function update(s, w, foot, talk) {
    if (foot) {
      const ground = atBridge(s)
        ? 'wood'
        : s.c === 6 || s.c === 8 || (s.c === 0 && s.d < 20)
          ? 'concrete'
          : 'grass'
      play('footstep_' + ground, 0.36, 0.93, foot * 0.25)
      if (++step % 3 === 0)
        play(s.bag.includes(4) ? 'belt_handle_1' : 'cloth_1', 0.14, 0.9, -foot * 0.27, 0.045)
    }
    const now = ctx.currentTime
    if (now < next) return
    next = now + 0.21
    room = s?.c === 8 || s?.c === 5
    send.gain.setTargetAtTime(room ? 0.56 : 0.14, now, 0.44)
    const mix = landscape(s, w)
    for (const [id, entry] of beds)
      if (!mix[id]) {
        beds.delete(id)
        if (entry.source) {
          entry.volume.gain.setTargetAtTime(0, now, 0.29)
          entry.source.stop(now + 1.8)
        }
      }
    for (const [id, level] of Object.entries(mix)) {
      if (failed.has(id)) continue
      if (!beds.has(id)) {
        const entry = {}
        beds.set(id, entry)
        fetchTrack(id)
          .then((b) => {
            if (beds.get(id) !== entry) return
            const source = ctx.createBufferSource(),
              volume = ctx.createGain()
            Object.assign(entry, { source, volume })
            source.buffer = b
            source.loop = true
            volume.gain.value = 0
            source.connect(volume).connect(out)
            source.start()
          })
          .catch(() => {
            beds.delete(id)
            failed.add(id)
          })
      }
      beds.get(id).volume?.gain.setTargetAtTime(level * (talk ? 0.54 : s?.battle ? 0.64 : 1), now, 0.33)
    }
    if (s && now > fire) {
      const site = inDistrict[s.c].find(
        (p) =>
          (p.kind === 'oven' || (p.kind === 'camp' && used(s, p))) && Math.hypot(p.d - s.d, p.x - s.x) < 10,
      )
      if (site) {
        const { pan, gain } = spatial(s, site.x, site.d)
        fire = now + 0.13 + Math.random() * 0.46
        play('impact_wood_heavy', gain * 0.064, 1.42, pan)
        play('footstep_grass', gain * 0.13, 0.52, pan, 0.03)
      }
    }
  }
  function effect(id, weapon, s, n) {
    const foe = s?.battle
    const { pan, gain } = foe ? spatial(s, foe.x, foe.d) : { pan: 0, gain: 1 }
    if (['strike', 'heavy', 'skill'].includes(id)) {
      play(
        weapon === 2 ? 'book_flip_1' : weapon ? 'knife_slice' : 'cloth_3',
        0.38,
        id === 'heavy' ? 0.62 : 0.93,
        -0.23,
      )
      play('cloth_2', 0.2, 0.76, 0.32, 0.1)
    } else if (id === 'block' || id === 'perfect') {
      play('impact_metal_heavy', 0.64, id === 'perfect' ? 1.28 : 0.78, pan)
      play('impact_plate_medium', 0.36, 0.66, -0.42, 0.043)
    } else if (id === 'hit') {
      play(
        weapon === 2 ? 'impact_glass_light' : weapon ? 'impact_metal_heavy' : 'impact_wood_heavy',
        0.54,
        weapon === 2 ? 0.67 : 0.87,
        pan,
      )
      const weight = Math.min(1, n / 68)
      play('impact_punch_heavy', 0.34 + 0.33 * weight, 0.97 - 0.36 * weight, pan, 0.016)
      if (s?.c === 4) {
        play('impact_plate_medium', 0.32 + weight * 0.11, 1.09 - weight * 0.32, -pan, 0.055)
        play('belt_handle_1', 0.25, 0.73, 0.37, 0.125)
      } else if (s?.c === 10) play('cloth_3', 0.34, 1.32, pan, 0.086)
      else if (s?.c === 5)
        for (const side of [-1, 1]) play('impact_glass_light', 0.23, 0.39 + side * 0.09, side * 0.84, 0.073)
    } else if (id === 'enemy') {
      play(
        n === 2 ? 'impact_mining' : n === 3 ? 'cloth_3' : 'knife_slice_2',
        0.61 * gain,
        s.c === 4 ? 0.48 : 0.82,
        pan,
      )
      if (n === 2)
        for (let j = 0; j < 4; j++)
          play('impact_wood_heavy', 0.34 - j * 0.05, 0.56 + j * 0.11, 0.84 - j * 0.54, j * 0.063)
    } else if (id === 'hurt') play('impact_soft_heavy', 0.71, 0.63)
    else if (id === 'fall') play('impact_metal_heavy', 0.66, 0.82, 0.46)
    else if (id === 'armor') play('draw_knife_1', 0.54)
    else if (id === 'unlock') play('metal_latch', 0.58, 0.83)
    else if (id === 'dash') play('cloth_3', 0.34, 0.83, -0.37)
    else if (id === 'knock') play('door_open_1', 0.51, 0.68, 0.28, 0.48)
    else if (id === 'chapter') play('book_flip_1', 0.28, 0.83)
    else if (id === 'guard') play('belt_handle_1', 0.5)
    else if (id === 'foretell') {
      play(
        ['creak_1', 'impact_glass_light', 'impact_plate_medium', 'cloth_2'][n],
        0.36,
        [0.51, 0.51, 0.32, 0.44][n],
        pan,
      )
      if (s.c === 5) play('book_flip_1', 0.34, 0.46, -0.75, 0.14)
      if (s.c === 10) play('metal_latch', 0.41, 0.7, 0.78, 0.18)
    }
  }
  return { effect, update }
}
