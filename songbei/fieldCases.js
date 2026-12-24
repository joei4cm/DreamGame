// The original case boards still own every decision, ending and payout.
// This controller stages them at the active address in the street renderer.
import { distance, steer } from './stationField.js'
import { changeSeat, route } from './town.js'
import { performanceAt, silence, speak } from './speech.js'
import lines from './voices.json' with { type: 'json' }
import { endCue, cueSound } from './siren.js'
import { strips } from './echo.js'

const roles = {
  noir: { diner: 3, lost: 3, archive: 5, deck: 1, works: 6, retry: 6 },
  series: { film: 7, station: 2, witness: 7, house: 4 },
  echo: [0, 1, 2, 0],
}
const devices = {
  noir: { diner: 'tape', lost: 'tape', archive: 'register', deck: 'tape', works: 'switch', retry: 'switch' },
  series: { film: 'film', station: 'register', witness: 'register', house: 'screen' },
  echo: ['phone', 'tape', 'register', 'phone'],
}
export function casePlace(g, key, loc) {
  if (!loc || loc.manual) return null
  const step = key === 'echo' ? g.echo.site : g[key]?.phase
  const sign = loc.z === 9 || loc.z === -31 ? -1 : 1
  return {
    x: loc.x + (step === 'witness' ? 1.55 : step === 'archive' ? -0.89 : 0),
    z: loc.z - sign * 0.72,
    sign,
    name: loc.name,
    actor: roles[key]?.[step] ?? 1,
    kind: devices[key]?.[step] || 'screen',
  }
}
function el(tag, cls, parent, text = '') {
  const e = document.createElement(tag)
  e.className = cls
  e.textContent = text
  parent.append(e)
  return e
}
const requiresWheel = /^(跟踪黄面包车|运放映机|加装减震|发车 ·)/
export function streetFile(g, key, loc, { stop, leave, persist, orient, notify }) {
  const place = casePlace(g, key, loc)
  const root = el('div', 'reelUI', document.body)
  const caption = el('div', 'reelCaption', root)
  const title = el('h2', '', caption)
  const copy = el('p', '', caption)
  const list = el('div', 'reelActions', root)
  const quit = el('button', 'reelExit', root, '返回街头')
  const pin = el('button', 'reelMarker', root, '◎')
  const tools = el('div', 'reelTools', root)
  const view = { file: true, place, g }
  let page,
    clip,
    line,
    walking = false,
    blocked = 0,
    actions = [],
    disposed = false,
    gate,
    returnToCar
  let trail = [],
    lastGap = Infinity,
    replanned = false
  function walkTo(target) {
    walking = true
    blocked = 0
    lastGap = Infinity
    replanned = false
    trail = route(g, target, true)
  }
  const driving = g.drive
  document.body.classList.add('onFootCase')
  function close() {
    if (disposed) return
    disposed = true
    stop()
    silence()
    document.body.classList.remove('onFootCase', 'askingCase')
    endCue()
    root.remove()
    leave()
    persist()
  }
  quit.onclick = close
  function begin(fn) {
    if (!place) {
      fn()
      if (!page) close()
      return
    }
    stop()
    if (g.drive && !changeSeat(g)) {
      close()
      notify('车旁没有空位，往路边挪一点再下车。')
      return
    }
    orient(place.sign > 0 ? 0 : Math.PI)
    title.textContent = place.name
    copy.textContent = '走近现场，点物件或按 E 调查。'
    gate = fn
    pin.textContent = '◎  ' + place.name
    pin.onclick = approach
    const btn = el('button', '', list, '搜查')
    btn.onclick = approach
    actions = [btn]
  }
  function approach() {
    if (distance(g, place) > 3.2) return walkTo(place)
    const fn = gate
    gate = null
    walking = false
    stop()
    fn()
    if (!page) close()
  }
  function invoke(fn) {
    const prev = page
    fn()
    if (prev === page && !disposed && !returnToCar) close()
    persist()
  }
  function board(fn) {
    if (g.drive) return invoke(fn)
    stop()
    silence()
    returnToCar = fn
    walkTo(g.car)
    page = null
    document.body.classList.remove('askingCase')
    list.replaceChildren()
    actions = []
    title.textContent = '回到车旁'
    copy.textContent = '走近车辆后上车。'
    orient(Math.atan2(g.x - g.car.x, g.z - g.car.z))
    pin.textContent = '◎'
    pin.onclick = () => walkTo(g.car)
    pin.hidden = false
    tools.replaceChildren()
  }
  function travel(fn) {
    const depart = () => {
      close()
      fn()
    }
    if (place && driving && !g.drive && distance(g, g.car) < 12) return board(depart)
    depart()
  }
  function show(heading, body, choices) {
    silence()
    endCue()
    clip = null
    line = null
    page = { heading, body }
    view.actor = place?.actor
    view.mode = ''
    view.started = g.time
    pin.hidden = true
    document.body.classList.add('askingCase')
    title.textContent = heading
    copy.textContent = body
    tools.replaceChildren()
    list.replaceChildren()
    actions = []
    const options = [...choices]
    const clipId = heading.includes('失踪的班车')
      ? 'shift'
      : key === 'series' && g.series?.signed && body.includes('手动往西开')
        ? 'clock'
        : key === 'series' &&
            g.series?.phase === 'house' &&
            g.series.end == null &&
            body.includes('小周站在台下')
          ? 'film'
          : null
    const voice = clipId || Object.keys(lines).find((id) => body.startsWith(lines[id][1]))
    if (clipId) copy.textContent = lines[clipId][1] + '\n' + body
    view.labels = choices.map((c) => c[0])
    if (voice) cue(voice)
    for (const [name, fn] of options) {
      const btn = el('button', '', list, name)
      if (name.startsWith('搁置')) btn.classList.add('postpone')
      btn.onclick = () => {
        if (disposed || returnToCar) return
        if (requiresWheel.test(name) && !g.drive && place) return board(fn)
        invoke(fn)
      }
      actions.push(btn)
    }
    if (key === 'series' && g.series?.phase === 'film' && place && g.series.light !== g.series.target) {
      view.mode = 'film'
      const band = el('div', 'exposure', tools)
      for (let i = 0; i <= 10; i++)
        el('i', i === g.series.light ? 'lit' : i === g.series.target ? 'goal' : '', band, String(i))
    }
    if (key === 'noir' && heading.includes('校准磁头')) view.mode = 'pulse'
    if (key === 'series' && body.includes('按齿孔')) view.mode = 'stub'
    if (key === 'noir' && heading.includes('01 · 复写纸')) view.mode = 'register'
    if (key === 'echo' && heading.includes('小总机')) view.mode = 'call'
    if (key === 'series' && choices[0]?.[0] === '23:15') view.mode = 'stamp'
    const remote = !place
    root.classList.toggle('remote', remote)
    list.scrollTop = caption.scrollTop = 0
  }
  function cue(id) {
    line = id
    view.actor = lines[id][0]
    clip = speak(caption, id)
  }
  function stage(scene, s) {
    if (Array.isArray(scene)) {
      view.actor = scene[0]
      if (!s || !s.found.length || scene[2] === 'box') cueSound()
    }
    if (scene === 'tape') {
      view.mode = 'tape'
      cueSound(strips(s))
      const wave = el('div', 'fieldWave', tools)
      for (const row of strips(s)) {
        const channel = el('div', '', wave)
        for (const peak of row) el('i', '', channel).style.height = peak * 11 + '%'
      }
    }
  }
  function input(x, z) {
    if (page) return [0, 0]
    if (x || z) walking = false
    if (!walking) return [x, z]
    while (trail.length && distance(g, trail[0]) < 0.49) {
      trail.shift()
      lastGap = Infinity
      blocked = 0
    }
    if (trail.length) return steer(g, trail[0], 0.1)
    return steer(g, returnToCar ? g.car : place, returnToCar ? 1.96 : 1.43)
  }
  function tick(dt, moved) {
    if (!walking || disposed) return
    const target = returnToCar ? g.car : place
    const gap = distance(g, trail[0] ?? target)
    // Sliding along a trunk counts as movement, but not as progress.
    if (moved && gap < lastGap - 0.025) {
      lastGap = gap
      blocked = 0
    } else blocked += dt
    if (returnToCar) {
      if (distance(g, g.car) < 2.92 && changeSeat(g)) {
        const fn = returnToCar
        returnToCar = null
        walking = false
        invoke(fn)
        return
      }
    } else if (gate && distance(g, place) <= 3.2) return approach()
    if (blocked > 0.55 && !replanned) {
      walkTo(target)
      replanned = true
    }
    if (blocked > 0.9) {
      walking = false
      blocked = 0
      copy.textContent = '绕开障碍，走近后按 E。'
    }
  }
  function scene() {
    const t = g.time
    const sample = clip && !clip.paused ? performanceAt(line, clip.currentTime) : null
    const speaker = view.actor ?? view.exhibit?.slot ?? place?.actor
    const anxious = speaker === 2 || speaker === 6
    const beat = sample?.emphasis ?? 0
    const lookAway = Math.max(0, Math.sin(t * 1.37 + (speaker || 0))) ** 6
    const elapsed = t - (view.started ?? t)
    const glance = Math.exp(-(((elapsed - 0.28) / 0.2) ** 2))
    const exhale = 0.5 + 0.5 * Math.sin(t * 2.12 + (speaker || 0))
    const aside = anxious ? 1 : -1
    // A witness follows the prop with their eyes before facing the player.
    // Space the hand beats farther apart than the voice energy peaks.
    const point = Math.exp(-(((elapsed - 0.88) / 0.38) ** 2))
    const reply = Math.max(0, Math.sin(elapsed * 2.71 + (speaker || 0))) ** 4
    const settle = Math.exp(-(((elapsed - 1.43) / 0.34) ** 2))
    const object = { shift: 'tape', video: 'tape', film: 'film', slip: 'ticket', clock: 'ticket' }[line]
    const present = Math.min(1, Math.max(0, (elapsed - 0.18) / 0.61))
    const pose = {
      object,
      present:
        present * present * (3 - 2 * present) * (0.86 + 0.105 * Math.sin(elapsed * 1.88) + 0.035 * beat),
      ...sample,
      speaking: !!sample,
      look: sample?.look ?? Math.round(aside * (lookAway * 1.8 - glance * 2.9)),
      mood: anxious ? 4 : speaker === 0 ? 5 : 0,
      turn: aside * (0.206 * lookAway - 0.18 * glance) + 0.047 * Math.sin(t * 0.83),
      lean: 0.026 * exhale + 0.035 * beat - 0.02 * lookAway,
      lift: 0.012 * exhale + 0.02 * beat,
      bank: aside * (0.066 * lookAway + 0.042 * glance),
      gestureSide: aside,
      brow: sample?.brow ?? 0.37 + 0.28 * glance + 0.085 * exhale,
      gesture: 0.04 + reply * (0.07 + 0.34 * beat) + 0.42 * point + 0.045 * exhale,
      nod:
        (object ? 0.19 * glance : 0) +
        0.062 * lookAway +
        0.092 * point -
        0.054 * settle +
        0.035 * beat +
        0.014 * Math.cos(t * 2.5),
    }
    return Object.assign(view, { pose, reading: !!page })
  }
  function keypress(k) {
    if (k === 'escape') return close()
    if (k === 'e' && returnToCar) return walkTo(g.car)
    if (k === 'e' && gate) return approach()
    if (k === 'e' && actions.length === 1) actions[0].click()
    if (/^[1-9]$/.test(k)) actions[Number(k) - 1]?.click()
  }
  function draw(world) {
    if (!place || page) return
    const pt = returnToCar ? g.car : place
    const [u, v, d] = world.project(pt, 1.93)
    pin.style.left = (d > 1 ? innerWidth * 0.5 : Math.max(64, Math.min(innerWidth - 64, u))) + 'px'
    pin.style.top = (d > 1 ? innerHeight * 0.5 : Math.max(74, Math.min(innerHeight * 0.65, v))) + 'px'
  }
  function tap(world, x, y) {
    if (!place || returnToCar) return
    const [u, v] = world.project(place, 1)
    if (gate && Math.hypot(u - x, v - y) < Math.max(82, innerHeight * 0.22)) return approach()
    if (page && view.hotspots) {
      let hit,
        best = Infinity
      for (const target of view.hotspots) {
        const [a, b] = world.project(target.point, target.h)
        const d = Math.hypot(x - a, y - b)
        if (d < target.r && d < best) {
          hit = target
          best = d
        }
      }
      if (hit) actions[hit.i]?.click()
    }
  }
  return {
    file: true,
    focus(point) {
      view.exhibit = point
    },
    begin,
    close,
    show,
    stage,
    travel,
    scene,
    tick,
    draw,
    tap,
    input,
    key: keypress,
    release() {
      walking = false
    },
    get talking() {
      return !!page
    },
    get reading() {
      return !!page
    },
    get pending() {
      return !!returnToCar
    },
  }
}
