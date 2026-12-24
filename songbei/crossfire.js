// The real car follows the same polyline as the original stakeout. The
// player controls the lane and speed. World collision tests still apply.
import { van, length } from './noir.js'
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
    actors: [-1, 1].map((i) => ({ x: 22, z: -40 + i * 1.81, hp: 2, kick: 0 })),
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
export function driveScene(g, s, dt) {
  const behind = dist(g, s.car)
  const fast = s.boost && s.boost > g.time
  const speed = s.car.speed * 1.41 * (s.progress >= length ? 0 : 1)
  s.progress = Math.min(length, s.progress + speed * dt)
  s.car = van(s.progress)
  s.offset += (s.lane * 1.55 - s.offset) * (1 - Math.exp(-4.3 * dt))
  const next = Math.min(length - 9, s.us + dt * (fast ? 15.4 : 9.9), s.progress - 6.7)
  const p = routePoint(s, next, s.offset)
  const dx = p.x - g.x,
    dz = p.z - g.z
  const msg = update(g, dx, dz, dt, true)
  if (dist(p, g) < 0.84) {
    s.us = next
    s.stuck = 0
  } else {
    s.stuck = (s.stuck || 0) + dt
    // A stalled target cannot leave the player in an endless chase.
    if (s.stuck > 3) s.phase = 'lost'
  }
  if (behind > 35 || !g.drive || g.heat || g.condition <= 0) {
    s.phase = 'lost'
    return msg
  }
  if (s.progress >= length && s.us >= length - 9.1) {
    s.phase = 'stand'
    s.clock = 0
    s.car.braking = true
    return msg
  }
  // Warnings start before a volley, leaving time for a deliberate lane change.
  const at = [33, 79, 116][s.volley]
  s.alert = s.progress >= at - 15
  if (s.progress >= at) {
    const hit = s.offset * s.aim > 0
    const miss = hit ? g : routePoint(s, s.us, s.aim * 1.55)
    trace(g, { ...s.car, y: 1.32 }, { x: miss.x, z: miss.z, y: hit ? 1.07 : 0.12 }, true)
    s.shot = g.time
    if (hit) s.damage++
    s.volley++
    s.aim *= -1
    s.alert = false
    if (s.damage >= 2) s.phase = 'lost'
  }
  return msg
}
export function fire(g, s, i) {
  const a = s.actors[i]
  if (s.phase !== 'fight' || s.lock > 0 || s.reload > 0 || s.cover || !a?.hp || !s.rounds) return
  trace(g, { x: g.x - 0.61, y: 1.44, z: g.z + 0.94 }, { x: a.x + 0.44, y: 1.31, z: a.z }, false)
  s.rounds--
  s.lock = 0.29
  a.hp--
  a.kick = 0.35
  if (!s.actors.some((p) => p.hp)) s.phase = 'box'
}
export function fight(g, s, dt) {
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
  trace(g, { x: a.x + 0.63, y: 1.37, z: a.z }, { x: g.x - 1.37, y: 1.21, z: g.z + 0.49 }, true)
  s.clock = 0
  s.turn = 1 - s.turn
  s.shot = g.time
  a.kick = 0.18
  if (!s.cover) {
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
    title.textContent = heading
    body.textContent = copy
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
  function finish(protect) {
    s.saved = outcome(g, s, protect)
    s.phase = 'done'
  }
  function refresh() {
    if (shown === s.phase || !root.isConnected) return
    shown = s.phase
    meter.textContent = ''
    meter.classList.remove('danger')
    for (const b of targets) b.hidden = true
    const [paper, stamp, phone] = s.proof
    switch (s.phase) {
      case 'brief':
        show(caseTitle, '松 A·1806 又打这儿过了。后窗里的人正拿手指头写字。跟上，换道躲枪，靠近拍窗。', [
          ['追上去', () => (s.phase = 'road')],
          ['查旧案', () => close(true)],
        ])
        break
      case 'road':
        show('沿站前街向东', '红灯亮起就换道。靠近到 15 米内拍照。', [
          ['← 左道', () => (s.lane = -1)],
          ['右道 →', () => (s.lane = 1)],
          ['加速', () => (s.boost = g.time + 1.76)],
          [
            '拍后窗',
            () => {
              if (dist(g, s.car) <= 15) {
                s.film = true
                s.flash = g.time
                body.textContent = '拍到了！留神后车窗。'
              } else body.textContent = '离得太远，先加速。'
            },
          ],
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
        show('车门掩护', '点准星还击。红圈倒数时躲好，枪响再探身。', [
          [
            '躲避 / 探身',
            () => {
              if (!s.reload) s.cover = !s.cover
            },
          ],
          [
            '换弹',
            () => {
              if (!s.reload) {
                s.reload = 1.1
                s.cover = true
              }
            },
          ],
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
  function draw(world) {
    root.classList.toggle('raidFlash', g.time - s.flash < 0.15)
    root.classList.toggle('raidHit', g.time - s.shot < 0.23)
    if (s.phase === 'road') {
      const warning = s.alert ? (s.aim > 0 ? '⚠  右道 →' : '⚠  ← 左道') : ''
      meter.textContent =
        (s.lane > 0 ? '→ ' : '← ') +
        Math.round(dist(g, s.car)) +
        ' m　' +
        '◆'.repeat(2 - s.damage) +
        '◇'.repeat(s.damage) +
        (s.film ? '　▣ ✓' : '') +
        '　' +
        warning
      meter.classList.toggle('danger', s.alert)
    }
    if (s.phase !== 'fight') return
    meter.classList.toggle('danger', !s.cover && s.clock > 1.91)
    meter.textContent =
      '♥'.repeat(s.health) +
      '　' +
      (s.reload ? '…' : s.cover ? '▰' : '◎') +
      '　' +
      s.rounds +
      '/4　' +
      (3.25 - s.clock).toFixed(1)
    for (const [i, b] of targets.entries()) {
      const a = s.actors[i],
        [x, y] = world.project(a, 1.26)
      b.hidden = !a.hp
      b.style.left = x + 'px'
      b.style.top = y + 'px'
      b.disabled = !!s.cover || s.rounds === 0
      b.textContent = (s.cover ? '▰' : '⊕') + '·'.repeat(a.hp)
      b.classList.toggle('danger', s.clock > 1.91 && s.target === a)
    }
  }
  function key(k) {
    if (k === 'escape') return close()
    if (s.phase === 'fight' && ['1', '2'].includes(k)) return targets[+k - 1].click()
    const idx =
      s.phase === 'road'
        ? ['a', 'd', 'w', 'e'].indexOf(k)
        : s.phase === 'fight'
          ? [' ', 'r'].indexOf(k)
          : k === 'e'
            ? 0
            : +k - 1
    list.children[idx]?.click()
  }
  refresh()
  return {
    file: true,
    talking: true,
    scene: () => ({ file: true, reading: true, raid: s }),
    input: () => [0, 0],
    release() {},
    tap() {},
    key,
    draw,
    simulate(dt) {
      return s.phase === 'road' ? driveScene(g, s, dt) : update(g, 0, 0, dt, true)
    },
    tick(dt) {
      if (s.phase === 'fight') fight(g, s, dt)
      refresh()
    },
  }
}
