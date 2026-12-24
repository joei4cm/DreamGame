import { van, length } from './noir.js'
import { controls, dash, intercept, moveRunner, shelter, startRoad, steer } from './raidStreet.js'
import { update } from './town.js'
import { note, news } from './residents.js'
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
export const caseTitle = '套牌疑云 · 第二辆车'
export const clues = (g) => [!!g.noir?.archive, !!g.series?.signed, !!g.echo?.found?.includes(2)]
export const canCall = (s) => s.film && s.proof[2] && (s.proof[0] || s.proof[1])
export function setup(g) {
  return {
    phase: 'brief',
    lane: 1,
    aim: 1,
    offset: 1.4,
    progress: 0,
    us: -16,
    origin: { x: g.x, z: g.z },
    clock: 0,
    damage: 0,
    volley: 0,
    shot: -1,
    film: false,
    health: 3,
    rounds: 4,
    reload: 0,
    lock: 0,
    cover: false,
    actors: [-1, 1].map((i) => ({ x: 23.37, z: -40 + i * 1.72, hp: 2, kick: 0 })),
    proof: clues(g),
    car: van(0),
  }
}
export function routePoint(s, n, offset = 0) {
  if (n < 0) {
    const f = 1 + n / 16
    return { x: s.origin.x + (31 - s.origin.x) * f, z: s.origin.z + (offset - s.origin.z) * f }
  }
  const p = van(n)
  const a = van(n - 2),
    b = van(n + 2),
    yaw = Math.atan2(b.x - a.x, b.z - a.z)
  return { x: p.x - Math.cos(yaw) * offset, z: p.z + Math.sin(yaw) * offset }
}
function trace(g, a, b, enemy) {
  ;(g.traces ??= []).push({ src: a, ...b, enemy, kind: 'metal', time: g.time, hit: true })
}
export function driveScene(g, s, dt, input = {}) {
  if (s.manual && !s.started) {
    if (!input.gas) return update(g, 0, 0, dt, true)
    s.started = true
  }
  const behind = dist(g, s.car)
  const fast = s.boost && s.boost > g.time
  const speed = s.car.speed * 1.41 * (s.progress >= length ? 0 : 1)
  s.progress = Math.min(length, s.progress + speed * dt)
  s.car = van(s.progress)
  let msg
  if (s.manual) {
    msg = steer(g, s, dt, input)
  } else {
    s.offset += (s.lane * 1.55 - s.offset) * (1 - Math.exp(-4.3 * dt))
    const next = Math.min(length - 9, s.us + dt * (fast ? 15.4 : 9.9), s.progress - 6.7)
    const p = routePoint(s, next, s.offset)
    const dx = p.x - g.x,
      dz = p.z - g.z
    msg = update(g, dx, dz, dt, true)
    if (dist(p, g) < 0.84) {
      s.us = next
      s.stuck = 0
    } else {
      s.stuck = (s.stuck || 0) + dt
      // A stalled target cannot leave the player in an endless chase.
      if (s.stuck > 3) s.phase = 'lost'
    }
  }
  if (behind > (s.manual ? 50 : 35) || s.clock > 62 || !g.drive || g.heat || g.condition <= 0) {
    s.phase = 'lost'
    return msg
  }
  if (s.progress >= length && (s.manual ? behind < 13.6 : s.us >= length - 9.1)) {
    // The stop shot ends the chase. Stage the parked car clear of the
    // actors so both flanks remain accessible regardless of approach.
    if (s.manual) {
      Object.assign(g.car, { x: 30, z: -40, angle: -Math.PI / 2 })
      Object.assign(g, { x: 30, z: -40, angle: -Math.PI / 2, speed: 0 })
    }
    s.phase = 'stand'
    s.clock = 0
    s.car.braking = true
    shelter(g, s)
    return msg
  }
  // Warnings start before a volley, leaving time for a deliberate lane change.
  const at = [33, 79, 116][s.volley]
  s.alert = s.progress >= at - 15
  if (s.alert && s.manual && !s.locked) {
    s.locked = true
    s.aim = s.offset >= 0 ? 1 : -1
  }
  if (s.progress >= at) {
    const hit = s.offset * s.aim > 0 && (!s.manual || behind < 32)
    const miss = hit ? g : routePoint(s, s.us, s.aim * 1.55)
    trace(g, { ...s.car, y: 1.32 }, { x: miss.x, z: miss.z, y: hit ? 1.07 : 0.12 }, true)
    s.shot = g.time
    if (hit) s.damage++
    s.volley++
    s.aim *= -1
    s.alert = s.locked = false
    if (s.damage >= 2) s.phase = 'lost'
  }
  return msg
}
export function fire(g, s, i) {
  const a = s.actors[i]
  if (s.phase !== 'fight' || s.lock > 0 || s.reload > 0 || s.cover || s.dash || !a?.hp || !s.rounds) return
  const r = s.runner
  const src = { x: r.x - 0.46, y: 1.47, z: r.z }
  const end = { x: a.x + 0.24, y: 1.31, z: a.z }
  const obstacle = intercept(s.walls, src, end)
  trace(g, src, obstacle || end, false)
  r.aim = i
  s.rounds--
  s.lock = 0.29
  if (obstacle) return
  a.hp--
  a.kick = 0.35
  if (!s.actors.some((p) => p.hp)) s.phase = 'box'
}
export function fight(g, s, dt) {
  moveRunner(s, dt)
  s.lock = Math.max(0, s.lock - dt)
  if (s.reload > 0) {
    s.reload = Math.max(0, s.reload - dt)
    if (!s.reload) {
      s.rounds = 4
      s.cover = false
    }
  }
  for (const a of s.actors) a.kick = Math.max(0, a.kick - dt)
  s.clock += dt
  const a = s.actors[s.turn].hp ? s.actors[s.turn] : s.actors[1 - s.turn]
  s.target = a
  if (s.clock < 3.25) return
  const src = { x: a.x + 0.63, y: 1.37, z: a.z }
  const end = { x: s.runner.x, y: 1.35 - s.runner.duck * 0.55, z: s.runner.z }
  const coverHit = intercept(s.walls, src, end)
  trace(g, src, coverHit || end, true)
  s.clock = 0
  s.turn = 1 - s.turn
  s.shot = g.time
  a.kick = 0.18
  if (!coverHit) {
    s.health--
    if (s.health === 0) s.phase = 'hurt'
  }
}
export function outcome(g, s, protect) {
  const t = (g.thread ??= { step: 0, errors: 0 })
  if (t.second) return false
  const proven = s.film && s.proof.filter(Boolean).length >= 2
  t.second = { protect, proven, peace: !!s.peace, photo: s.film }
  const text = protect
    ? '司机在派出所签了字。段长雇人追的，是那本真账。'
    : '晚报登出了套牌车的底账，司机却没再回家。'
  g.cash += protect ? 36 : 60
  g.rep += protect ? 4 : 1
  note(g, 1, caseTitle, text)
  news(g, text)
  return true
}
export function pursuit(g, leave) {
  const root = document.createElement('div')
  root.className = 'reelUI pursuit'
  root.innerHTML =
    '<div class="reelCaption"><h2></h2><p></p></div><button class="reelExit">返回街头</button><div class="reelActions"></div><strong class="raidMeter"></strong>'
  document.body.append(root)
  document.body.classList.add('onFootCase', 'askingCase')
  const s = setup(g)
  const touches = new Map()
  const map = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  map.setAttribute('viewBox', '0 0 96 62')
  map.classList.add('chaseMap')
  map.innerHTML =
    '<path d="M10 50 H70 Q78 50 78 42 V18 Q78 10 70 10 H21" stroke="#748798" stroke-width="10" fill="none"/><path d="M10 50 H70 Q78 50 78 42 V18 Q78 10 70 10 H21" stroke="#fff" stroke-dasharray="3 3" fill="none"/><circle r="3.8" fill="#ffab19" stroke="#ffc"/><path d="M0 -6L4 4L0 2L-4 4Z" fill="#5cfff8" stroke="#073d45"/>'
  root.append(map)
  const dot = map.querySelector('circle'),
    arrow = map.lastElementChild
  const title = root.querySelector('h2'),
    body = root.querySelector('p'),
    list = root.querySelector('.reelActions'),
    meter = root.querySelector('strong')
  const targets = s.actors.map((a, i) => {
    const btn = document.createElement('button')
    btn.className = 'raidAim'
    btn.hidden = true
    btn.onclick = () => {
      fire(g, s, i)
      refresh()
    }
    root.append(btn)
    return btn
  })
  function close(action) {
    if (!root.isConnected) return
    root.remove()
    document.body.classList.remove('onFootCase', 'askingCase')
    leave(action)
  }
  root.querySelector('.reelExit').onclick = () => close()
  let shown
  function show(heading, copy, options) {
    label(title, heading)
    label(body, copy)
    list.replaceChildren()
    for (const [label, fn] of options) {
      const b = document.createElement('button')
      b.textContent = label
      b.onclick = () => {
        fn()
        refresh()
      }
      list.append(b)
    }
  }
  function fightStart() {
    shelter(g, s)
    Object.assign(s, {
      phase: 'fight',
      turn: 0,
      clock: 0,
      rounds: 4,
      reload: 0,
      cover: false,
      health: 3,
      lock: 0,
    })
    for (const a of s.actors) a.hp = 2
  }
  function photo() {
    if (dist(g, s.car) <= 15) {
      s.film = true
      s.flash = g.time
      label(body, '拍到了！留神后车窗。')
    } else {
      s.tooFar = g.time
      label(body, '离得太远，先加速。')
    }
  }
  function finish(protect) {
    s.saved = outcome(g, s, protect)
    s.phase = 'done'
  }
  function refresh() {
    if (shown === s.phase || !root.isConnected) return
    shown = s.phase
    touches.clear()
    root.dataset.phase = s.phase
    root.classList.toggle('driver', s.manual === true && s.phase === 'road')
    label(meter, '')
    meter.classList.remove('danger')
    for (const b of targets) b.hidden = true
    const [paper, stamp, phone] = s.proof
    switch (s.phase) {
      case 'brief':
        show(caseTitle, '松 A·1806 又打这儿过了。后窗里的人正拿手指头写字。跟上，换道躲枪，靠近拍窗。', [
          ['追上去', () => startRoad(g, s, true)],
          ['辅助追车', () => startRoad(g, s, false)],
          ['查旧案', () => close(true)],
        ])
        break
      case 'road':
        if (s.manual) {
          show('自由驾驶 · 两个左弯', '按住油门起步，转向躲开红色预警。靠近到 15 米内拍照。', [
            ['◀', () => {}],
            ['▶', () => {}],
            ['拍后窗', photo],
            ['倒车', () => {}],
            ['刹车', () => {}],
            ['油门', () => {}],
          ])
          for (const [idx, k] of ['a', 'd', null, 's', ' ', 'w'].entries()) {
            if (!k) continue
            const b = list.children[idx]
            b.onpointerdown = (e) => {
              e.preventDefault()
              b.setPointerCapture(e.pointerId)
              touches.set(k, e.pointerId)
              b.classList.add('held')
            }
            b.onlostpointercapture =
              b.onpointerup =
              b.onpointercancel =
                (e) => {
                  if (touches.get(k) === e.pointerId) {
                    touches.delete(k)
                    b.classList.remove('held')
                  }
                }
          }
          break
        }
        show('沿站前街向东', '红灯亮起就换道。靠近到 15 米内拍照。', [
          ['← 左道', () => (s.lane = -1)],
          ['右道 →', () => (s.lane = 1)],
          ['加速', () => (s.boost = g.time + 1.76)],
          ['拍后窗', photo],
        ])
        break
      case 'lost':
        show('线索断了', '车没跟住。回到饺子馆，再等一班车。', [['再追一次', () => close('again')]])
        break
      case 'stand': {
        const hints = [
          s.film ? '玻璃上反写着「救我」。司机是人质！' : '后门开了。两个人持枪下车，司机还在车里。',
          paper && '存根写着停运，车牌是借来的。',
          stamp && '工时单上是 00:15。车站的表快两分钟。',
          phone && '分机 317 可以接通卢师傅。',
        ]
        show('铸造厂东街 · 对峙', hints.filter(Boolean).join('\n'), [
          ['掩护司机', fightStart],
          ...(canCall(s)
            ? [
                [
                  '接通 317 · 劝降',
                  () => {
                    s.peace = true
                    s.phase = 'box'
                  },
                ],
              ]
            : []),
        ])
        break
      }
      case 'fight':
        show('车尾掩护', '点准星还击，红圈倒数时躲好。左右冲刺换掩体，途中会暴露。', [
          [
            '躲避 / 探身',
            () => {
              if (!s.dash && !s.reload) s.cover = !s.cover
            },
          ],
          [
            '换弹',
            () => {
              if (!s.dash && !s.reload) {
                s.reload = 1.1
                s.cover = true
              }
            },
          ],
          ['◀ 水泥墩', () => dash(s, 1)],
          ['油桶 ▶', () => dash(s, -1)],
        ])
        break
      case 'hurt':
        show('退回车后', '等人散开，换个时机再试。', [['重试交火', fightStart]])
        break
      case 'box':
        show(
          s.peace ? '听筒里又响了两声短铃。' : '枪落了地，司机递出一只铁盒。',
          '“段长叫俺送一盒空白带子，想引你离开。真正的底账，缝在这张停运牌里头。”',
          [
            ['护送司机作证', () => finish(true)],
            [s.film ? '把照片和账本交给晚报' : '把账本交给晚报', () => finish(false)],
          ],
        )
        break
      case 'done':
        show(
          '第二辆车' + (!s.saved ? '' : g.thread.second.protect ? '　¥36 · 人缘 +4' : '　¥60 · 人缘 +1'),
          !s.saved
            ? '重演结束，原案记录不变。'
            : g.thread.second.protect
              ? '司机在派出所签了字。段长雇人追的，是那本真账。'
              : '晚报登出了套牌车的底账，司机却没再回家。',
          [
            ['拼合案卷', () => close(true)],
            ['返回街头', () => close()],
          ],
        )
        break
    }
  }
  // Leave unchanged labels alone. Replacing their text every frame
  // otherwise wakes up the language observer on low-powered phones.
  const labels = new WeakMap()
  function label(button, text) {
    if (labels.get(button) === text) return
    labels.set(button, text)
    button.textContent = text
  }
  function draw(world) {
    root.classList.toggle('raidFlash', g.time - s.flash < 0.15)
    root.classList.toggle('raidHit', g.time - s.shot < 0.23)
    if (s.phase === 'road') {
      if (s.manual) {
        dot.setAttribute('cx', s.car.x)
        dot.setAttribute('cy', s.car.z + 50)
        arrow.setAttribute(
          'transform',
          'translate(' +
            Math.max(4, Math.min(92, g.x)) +
            ' ' +
            Math.max(5, Math.min(57, g.z + 50)) +
            ') rotate(' +
            (180 - (g.angle * 180) / Math.PI) +
            ')',
        )
        if (s.started) {
          const turn = s.us < 47 ? 47 - s.us : s.us < 83 ? 83 - s.us : 0
          label(
            title,
            Math.abs(Math.round(g.speed * 3.6)) +
              ' km/h　' +
              (turn ? '← ' + Math.ceil(turn) + ' m' : '⚑ ' + Math.round(dist(g, s.car)) + ' m'),
          )
          label(
            body,
            g.time - s.tooFar < 0.9 && !s.film
              ? '离得太远，先加速。'
              : g.time - s.flash < 1.5
                ? '拍到了！留神后车窗。'
                : g.time - s.bump < 1
                  ? '别撞车！'
                  : s.progress >= length
                    ? '靠近黄车，准备停车。'
                    : dist(g, s.car) > 36
                      ? '要跟丢了！'
                      : turn < 17 && turn
                        ? '减速左转'
                        : '',
          )
        }
      }
      const warning = s.alert ? (s.aim > 0 ? '⚠  右道 →' : '⚠  ← 左道') : ''
      label(
        meter,
        (s.manual ? '' : s.lane > 0 ? '→ ' : '← ') +
          Math.round(dist(g, s.car)) +
          ' m　' +
          '◆'.repeat(2 - s.damage) +
          '◇'.repeat(s.damage) +
          (s.film ? '　▣ ✓' : '') +
          '　' +
          warning,
      )
      meter.classList.toggle('danger', s.alert)
    }
    if (s.phase !== 'fight') return
    label(title, s.dash ? '冲刺中' : ['油桶掩护', '车尾掩护', '水泥墩掩护'][s.slot])
    label(list.children[2], s.slot === 0 ? '◀ 车尾' : '◀ 水泥墩')
    label(list.children[3], s.slot === 2 ? '车尾 ▶' : '油桶 ▶')
    for (let i = 0; i < 4; i++) {
      const disabled = !!(s.reload || s.dash || (i === 2 && s.slot === 2) || (i === 3 && s.slot === 0))
      if (list.children[i].disabled !== disabled) list.children[i].disabled = disabled
    }
    meter.classList.toggle('danger', !s.cover && s.clock > 1.91)
    label(
      meter,
      '♥'.repeat(s.health) +
        '　' +
        (s.reload ? '…' : s.cover ? '▰' : '◎') +
        '　' +
        s.rounds +
        '/4　' +
        (3.25 - s.clock).toFixed(1),
    )
    for (const [i, b] of targets.entries()) {
      const a = s.actors[i],
        [x, y] = world.project(a, 1.26)
      b.hidden = !a.hp
      b.style.left = x + 'px'
      b.style.top = y + 'px'
      const disabled = !!s.dash || !!s.cover || !s.rounds
      if (b.disabled !== disabled) b.disabled = disabled
      label(b, (s.cover ? '▰' : '⊕') + '·'.repeat(a.hp))
      b.classList.toggle('danger', s.clock > 1.91 && s.target === a)
    }
  }
  function key(k) {
    if (k === 'escape') return close()
    if (s.phase === 'fight' && ['1', '2'].includes(k)) return targets[+k - 1].click()
    const idx =
      s.phase === 'road'
        ? s.manual
          ? k === 'e'
            ? 2
            : -1
          : ['a', 'd', 'w', 'e'].indexOf(k)
        : s.phase === 'fight'
          ? [' ', 'r', 'a', 'd'].indexOf(k)
          : k === 'e'
            ? 0
            : +k - 1
    if (idx >= 0) list.children[idx]?.click()
  }
  refresh()
  return {
    file: true,
    talking: true,
    scene: () => ({ file: true, reading: true, raid: s }),
    input: () => [0, 0],
    release() {
      touches.clear()
      list.querySelectorAll('.held').forEach((b) => b.classList.remove('held'))
    },
    tap() {},
    key,
    draw,
    simulate(dt, keys) {
      return s.phase === 'road' ? driveScene(g, s, dt, controls(keys, touches)) : update(g, 0, 0, dt, true)
    },
    tick(dt) {
      if (s.phase === 'fight') fight(g, s, dt)
      refresh()
    },
  }
}
