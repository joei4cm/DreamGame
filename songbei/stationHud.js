import { objects, signal, photograph, question, inspectDesk } from './platform.js'
import {
  end,
  lookout,
  suspect,
  clues,
  distance,
  track,
  steer,
  nearest,
  startTail,
  evidenceRange,
  questioning,
} from './stationField.js'
import { plate, stillLife, ticketInsert } from './platformArt.js'
import { silence, speak, performanceAt } from './speech.js'
import lines from './voices.json' with { type: 'json' }
const cues = {
  walk: '跟紧鸭舌帽，保持距离。',
  warn: '他要回头了，松手！',
  turn: '别动，他正看着你。',
  wait: '再等一等。',
  approach: '靠近一点，别让他出画。',
  close: '离得太近，暴露了！',
  photo: '交接就在眼前，拍照！',
}
const label = (el, str) => {
  if (el.dataset.value !== str) {
    el.textContent = str
    el.dataset.value = str
  }
}
function node(tag, parent, cls) {
  const el = document.createElement(tag)
  el.className = cls
  parent.append(el)
  return el
}
function photographStreet() {
  const src = document.getElementById('street'),
    c = plate()
  const portrait = src.width / src.height < 0.86
  c.width = portrait ? 252 : 360
  c.height = portrait ? 336 : 252
  const w = Math.min(src.width, (src.height * c.width) / c.height),
    h = (w * c.height) / c.width
  const ctx = c.getContext('2d')
  ctx.filter = 'grayscale(86%) contrast(115%) sepia(27%)'
  ctx.drawImage(src, (src.width - w) / 2, (src.height - h) / 2, w, h, 0, 0, c.width, c.height)
  return c.toDataURL('image/jpeg', 0.84)
}
// This is an overlay on the live street. Only case progress goes into the save.
export function onFoot(g, s, { stop, persist, leave, orient }) {
  // The flat search can be saved after finding the key but before tapping Continue.
  if (s.phase === 'desk' && s.finds === 7) s.phase = 'brief'
  const box = node('div', document.body, 'stationHUD')
  document.body.classList.add('onFootCase')
  const status = node('div', box, 'stationStatus')
  const name = node('strong', status, '')
  const prompt = node('span', status, '')
  const range = node('span', status, 'metres')
  const risk = node('meter', status, 'danger')
  risk.max = 1
  risk.high = 0.55
  risk.low = 0.28
  risk.optimum = 0
  const bar = node('div', box, 'ribbon')
  const subs = node('div', bar, 'subtitles')
  const speaker = node('h2', subs, '')
  const words = node('span', subs, '')
  const actions = node('div', bar, 'decisions')
  const detail = node('div', box, 'insert')
  const marks = node('div', box, 'points')
  const art = stillLife()
  let target,
    holding = false,
    waiting = s.phase === 'trail',
    talk = false,
    clip,
    line,
    until,
    reading,
    shotAt = -100,
    flip,
    buttons = [],
    phase,
    blocked = 0
  const view = { s }
  const button = (parent, id, txt, fn) => {
    const b = node('button', parent, id)
    b.type = 'button'
    b.textContent = txt
    b.onclick = fn
    return b
  }
  function crop(parent, i) {
    if (i === -1 && s.photo?.startsWith('data:image/jpeg;base64,')) {
      const img = node('img', parent, '')
      img.alt = ''
      img.src = s.photo
      parent.prepend(img)
    } else if (i >= 0) {
      const c = plate()
      c.width = 252
      c.height = 144
      const [x, y] = objects[i]
      c.getContext('2d').drawImage(art, x - 140, y - 82, 280, 164, 0, 0, 252, 144)
      parent.prepend(c)
    }
  }
  button(box, 'shelveCase', '搁置调查 · 保留进度', () => leave(false))
  function say(id) {
    silence()
    line = id
    speaker.textContent = lines[id][0] === 0 ? '小乔 · 二站台' : '卢师傅'
    words.textContent = lines[id][1]
    clip = speak(subs, id)
  }
  function updatePhase() {
    phase = s.phase
    actions.replaceChildren()
    detail.replaceChildren()
    marks.replaceChildren()
    flip = null
    buttons = []
    holding = false
    target = null
    reading = null
    silence()
    clip = null
    line = null
    box.classList.toggle('asking', talk)
    document.body.classList.toggle('askingCase', talk)
    const add = (txt, fn) => {
      const b = button(actions, 'choice', txt, fn)
      buttons.push(b)
      return b
    }
    function pin(pt, txt) {
      const b = button(marks, 'pin', txt, () => approach(pt))
      b.point = pt
    }
    if (talk) {
      if (phase === 'done') {
        say(s.trust ? 'tender' : 'refuse')
        add('拼合案卷', () => leave(true))
      } else if (phase === 'stamp') {
        say('stamp')
        flip = ticketInsert(detail)
        add('收起相机，替他保密', () => finish(true))
        add('逼他说出名字', () => finish(false))
      } else {
        say(phase)
        const ask = (id) => {
          const reply = question(s, id)
          if (!reply) return
          persist()
          if (phase !== s.phase) updatePhase()
          else {
            say(reply === 'promise' ? phase : reply)
            tone()
          }
        }
        for (const [id, txt, i] of [
          ['stub', '出示领取存根', 1],
          ['ticket', '出示注销车票', 0],
          ['photo', '出示站台照片', -1],
        ]) {
          crop(
            add(txt, () => ask(id)),
            i,
          )
        }
        const last = add('', () => ask(s.suspicion ? 'promise' : 'press'))
        function tone() {
          label(last, s.suspicion ? '放缓语气，保证不点名' : '追问收件人')
        }
        tone()
      }
      add('退后', back)
    } else if (phase === 'trail') {
      const hold = add('按住跟踪 · 松手停步', () => {})
      hold.onpointerdown = (e) => {
        hold.setPointerCapture(e.pointerId)
        holding = true
        waiting = false
      }
      hold.onlostpointercapture = () => {
        holding = false
      }
      // Touch browsers can retarget a release to the button replacing the hold.
      // Only a fresh press on the shutter should spend the exposure.
      let armed = false
      const shutter = add('拍下交接', (event) => {
        if (armed || event.detail === 0) snap()
        armed = false
      })
      shutter.onpointerdown = () => {
        armed = true
      }
      shutter.onpointercancel = () => {
        armed = false
      }
    } else {
      if (phase === 'desk') {
        clues.forEach((p, i) => {
          if (!(s.finds & (1 << i))) pin(p, '0' + (i + 1))
        })
      } else if (questioning(s)) {
        pin(end, '卢师傅')
        crop(detail, -1)
      } else {
        pin(lookout, '◎')
        if (phase === 'brief') say('chase')
        if (phase === 'caught') say('caught')
      }
      add('', () => approach(nearest(s, g)))
    }
    persist()
  }
  function finish(quiet) {
    s.trust = quiet && s.suspicion < 2
    s.phase = 'done'
    updatePhase()
  }
  function back() {
    talk = false
    orient(-Math.PI / 2)
    updatePhase()
  }
  function snap() {
    if (waiting || !photograph(s)) return
    s.photo = photographStreet()
    shotAt = g.time
    stop()
    updatePhase()
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches)
      box.animate([{ backgroundColor: '#fff9' }, { backgroundColor: 'transparent' }], 330)
  }
  function approach(pt) {
    if (!pt) return
    const d = distance(pt, g)
    if (d > evidenceRange(pt)) {
      target = pt
      blocked = 0
      if (pt !== lookout || s.phase !== 'brief') orient(pt.x < g.x ? 0.82 : -0.92)
      return
    }
    stop()
    target = null
    if (pt === end) {
      talk = true
      updatePhase()
    } else if (pt === lookout) {
      if (startTail(s, g)) {
        orient(-Math.PI / 2)
        waiting = true
        updatePhase()
      }
    } else {
      const i = clues.indexOf(pt)
      inspectDesk(s, ...objects[i])
      if (s.finds === 7) s.phase = 'brief'
      updatePhase()
      if (s.phase === 'brief') orient(innerWidth / innerHeight < 0.86 ? -0.46 : Math.PI / 2)
      reading = pt
      until = g.time + 2.15
      crop(detail, i)
    }
  }
  function release() {
    holding = false
    if (s.phase === 'trail') waiting = true
  }
  function input(x, z, held) {
    if (talk) return [0, 0]
    if (x || z) {
      target = null
      waiting = false
    }
    if (s.phase === 'trail') {
      if (held || holding) waiting = false
      if (!x && !z && (holding || held)) {
        const lu = suspect(s)
        const v = steer(g, { x: lu.x - 5.42, z: lu.z }, 0.16)
        if (s.metres < 17) v[0] = Math.max(0.38, v[0])
        return v
      }
    } else if (target) return steer(g, target, evidenceRange(target) * 0.67)
    return [x, z]
  }
  function tick(dt, moved) {
    if (target) {
      blocked = moved ? 0 : blocked + dt
      if (distance(g, target) <= evidenceRange(target) * 0.76) approach(target)
      else if (blocked > 0.6) {
        target = null
        blocked = 0
      }
    }
    if (phase === 'trail' && !waiting) {
      track(s, g, moved, dt)
      if (s.phase !== phase) {
        orient(g.x > lookout.x ? 0.9 : -0.9)
        updatePhase()
      }
    }
    if (reading && g.time >= until) {
      reading = null
      detail.replaceChildren()
    }
  }
  function key(k) {
    if (k === 'escape') return talk ? back() : leave(false)
    if (talk) {
      if (k === 'e' && phase === 'done') buttons[0].click()
      else if (/^[1-4]$/.test(k)) buttons[Number(k) - 1]?.click()
    } else if (k === 'e') {
      if (phase === 'trail') {
        if (waiting) waiting = false
        else snap()
      } else buttons[0].click()
    }
  }
  function scene(zoom) {
    const playing = clip && !clip.paused
    const rate = playing ? performanceAt(line, clip.currentTime) : {}
    const uneasy = s.suspicion > 0 || line === 'refuse'
    const beat = rate.emphasis || 0
    const t = g.time
    const face = {
      ...rate,
      speaking: !!playing,
      mood: uneasy ? 4 : line === 'tender' ? 6 : phase === 'snap' ? 5 : 0,
      brow: Math.min(1, (rate.brow ?? 0.4) + (uneasy ? 0.16 : 0)),
      gesture: beat * (uneasy ? 0.85 : 0.56),
      lean: 0.018 * Math.cos(2 * t) + beat * 0.052,
      turn: (uneasy ? -0.14 : 0.026) * Math.cos(2.1 * t) - 0.13 * Math.sin(t * 1.19 + 11),
      nod: 0.014 * Math.sin(3 * t) + 0.065 * beat + (line === 'tender' ? 0.067 : 0),
    }
    return Object.assign(view, {
      face,
      zoom,
      talk,
      reading,
      shotAt,
      photo: phase === 'trail' && signal(s) === 'photo',
    })
  }
  function draw(world) {
    const tail = phase === 'trail'
    const cue = tail && signal(s)
    const pt = !talk && !tail && nearest(s, g)
    const near = pt && distance(pt, g) <= evidenceRange(pt)
    subs.hidden = !clip || (!talk && clip.ended)
    range.hidden = talk
    risk.hidden = !tail
    if (reading) label(name, objects[clues.indexOf(reading)][4])
    else if (talk) {
      label(
        name,
        phase === 'stamp'
          ? '一枚指印旁，还有一枚没干透。'
          : phase === 'done'
            ? s.trust
              ? '卢师傅同意在放映之夜出面。'
              : '证人拒绝出面。两枚手印仍收入案卷。'
            : s.suspicion > 1
              ? '他快要拒绝作证了。'
              : s.suspicion
                ? '他开始戒备。'
                : '他愿意聊下去。',
      )
    } else
      label(
        name,
        tail
          ? '二站台 · 暗中跟随'
          : phase === 'lost'
            ? '跟丢了'
            : phase === 'caught'
              ? '暴露了'
              : phase === 'desk'
                ? '松北站 · 失物招领处'
                : phase === 'brief'
                  ? '小乔 · 二站台'
                  : '两枚手印',
      )
    if (tail) {
      label(prompt, waiting ? '按住跟踪，松开停步。他回头时别动。' : cues[cue])
      label(range, s.gap.toFixed(1) + ' m')
      risk.value = s.risk
      buttons[0].hidden = cue === 'photo' && !waiting && !holding
      buttons[1].hidden = !buttons[0].hidden
    } else if (talk) {
      label(
        prompt,
        phase === 'swear'
          ? '他否认去过站台。出示物证，反驳这句话。'
          : phase === 'snap'
            ? '他说送的是车票。哪件物证能推翻他的说法？'
            : '',
      )
      if (flip)
        flip(
          clip.currentTime / (clip.duration || 6),
          clip.paused || matchMedia('(prefers-reduced-motion:reduce)').matches,
        )
    } else {
      const d = distance(pt, g)
      const text =
        phase === 'desk' ? '搜查' : phase === 'brief' ? '开始跟踪' : questioning(s) ? '当面质询' : '再跟一次'
      label(
        prompt,
        phase === 'desk'
          ? '点标记走近物证，或靠近按 E'
          : phase === 'caught'
            ? '戒备太高。看见回头预警就松手。'
            : phase === 'lost'
              ? '他混进了人群。趁他背对你时跟紧。'
              : questioning(s)
                ? '走到卢师傅跟前，出示物证。'
                : '按住跟踪，松开停步。他回头时别动。',
      )
      label(
        range,
        (phase === 'desk' ? clues.filter((_, i) => s.finds & (1 << i)).length + ' / 3   ·   ' : '') +
          d.toFixed(1) +
          ' m',
      )
      label(buttons[0], text)
      buttons[0].dataset.key = near ? 'E' : '↗'
    }
    box.classList.toggle('finder', cue === 'photo')
    box.classList.toggle('warn', cue === 'turn' || cue === 'warn' || (s.risk > 0.58 && tail))
    for (const b of marks.children) {
      const p = b.point
      const [x, y, depth] =
        p === lookout
          ? world.project({ x: p.x + 0.8, z: p.z - 0.87 }, 2.05)
          : world.project(p, p === end ? 2.04 : 1.58)
      const off = depth > 1 || x < 24 || x > innerWidth - 24 || y < 97 || y > innerHeight - 156
      b.hidden = off && p !== pt
      b.classList.toggle('primary', p === pt)
      b.style.left = (depth > 1 ? innerWidth / 2 : Math.min(innerWidth - 39, Math.max(39, x))) + 'px'
      b.style.top = (depth > 1 ? innerHeight * 0.57 : Math.min(innerHeight - 162, Math.max(105, y))) + 'px'
    }
  }
  updatePhase()
  orient(phase === 'desk' || questioning(s) ? -0.87 : 0.25)
  return {
    draw,
    tap(world, x, y) {
      // Project the body, not just the floating tag. The closest visible hit wins.
      let hit,
        best = Infinity
      for (const b of marks.children) {
        const pt = b.point
        const actor = pt === end || pt === lookout
        const spot = pt === lookout ? { x: pt.x + 0.8, z: pt.z - 0.87 } : pt
        const [u, top, z] = world.project(spot, actor ? 1.88 : 1.22)
        const [, bottom] = world.project(spot, actor ? 0.05 : 0.6)
        const radius = Math.max(24, (bottom - top) * (actor ? 0.21 : 1.25))
        const error = Math.hypot((x - u) / radius, Math.max(0, top - y, y - bottom) / 22)
        if (z < 1 && z > -1 && error <= 1 && error < best) {
          hit = pt
          best = error
        }
      }
      if (hit) approach(hit)
    },
    scene,
    input,
    tick,
    key,
    release,
    get tail() {
      return phase === 'trail'
    },
    get talking() {
      return talk
    },
    dispose() {
      silence()
      box.remove()
      document.body.classList.remove('onFootCase', 'askingCase')
    },
  }
}
