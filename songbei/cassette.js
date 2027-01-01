// Only completed clips and the decision survive a reload. No microphone or audio files.
import { pins } from './addresses.js'
import { remember } from './living.js'
import { day, note, news } from './residents.js'
import { weather } from './seasons.js'
import { localized } from '../languages/display.js'

export const spots = [
  [8, '菜刀剁馅'],
  [9, '电话铃'],
  [5, '站台汽笛'],
]
export const tapeTitle = '寄往外地的磁带'
const instructions = '姜师傅想给跑长途的弟弟寄一盒家乡的声音。任选顺序，在三处门前下车站定两秒。'
const endings = [
  '弟弟回了封信。车队听到剁馅声，都说今年得回家过年。姜师傅给你留了瓶桔子汽水。',
  '晚班电台播了这盘带子。第二天，报刊亭贴满了给外地家人的点播条。',
]
const sessions = new WeakMap()
export function stopCapture(g) {
  sessions.delete(g)
}
export function dedications(g) {
  return g.tape?.ending === 1 && day(g) > g.tape.sentDay
}
const clock = (m) =>
  [Math.floor(m / 60) % 24, Math.floor(m) % 60].map((v) => String(v).padStart(2, '0')).join(':')
const active = (g) =>
  g.tape?.armed &&
  !g.inside &&
  !g.heat &&
  !g.drive &&
  !g.arms?.drawn &&
  !g.circuit &&
  !g.block.boat &&
  !g.block.race &&
  !g.streetJobs?.active &&
  !['act', 'chase'].includes(g.duty?.phase)

export function recordStreet(g, dt, moved, play) {
  if (!g.tape) return
  if (!active(g) || moved) {
    sessions.delete(g)
    return
  }
  const id = spots.findIndex(
    ([pin], i) =>
      Math.hypot(g.x - pins[pin].x, g.z - pins[pin].z) < 6 && !g.tape.clips.some((c) => c.id === i),
  )
  if (id < 0) {
    sessions.delete(g)
    return
  }
  let s = sessions.get(g)
  if (s?.id !== id) {
    s = { id, seconds: 0, sky: weather(g), minute: Math.floor(g.minutes) }
    sessions.set(g, s)
    play([s])
  }
  s.seconds += dt
  if (s.seconds < 2 - 1e-8) return
  sessions.delete(g)
  g.tape.clips.push({ id, sky: s.sky, minute: s.minute })
  if (g.tape.clips.length === spots.length) {
    g.tape.armed = false
    return '录满了，打开传呼台决定寄给谁。'
  }
  return '已录下 · ' + spots[id][1] + '　' + g.tape.clips.length + '/3'
}

export function cassetteMenu(g, { popup, message, navigate, play }, back) {
  const show = () => {
    const tape = g.tape
    if (!tape)
      return popup(tapeTitle, instructions, [
        [
          '装入空白磁带',
          () => {
            g.tape = { armed: true, clips: [] }
            show()
          },
        ],
        ['返回传呼台', back],
      ])
    const full = tape.clips.length === spots.length
    const info = tape.clips.map(
      (c, i) => i + 1 + '　' + clock(c.minute) + ' · ' + c.sky + ' · ' + spots[c.id][1],
    )
    const buttons = []
    if (dedications(g)) buttons.push(['去报刊亭看点播条', () => navigate(pins[10])])
    if (tape.clips.length)
      buttons.push([
        '▶ 回放磁带',
        () => {
          show()
          play(tape.clips)
        },
      ])
    if (!full) {
      for (const [id, [pin, name]] of spots.entries()) {
        if (tape.clips.some((c) => c.id === id)) continue
        buttons.push([
          pins[pin].name + ' · ' + name,
          () => {
            tape.armed = true
            navigate(pins[pin])
          },
        ])
      }
      buttons.push([
        tape.armed ? '暂停收音' : '继续收音',
        () => {
          sessions.delete(g)
          tape.armed = !tape.armed
          message(tape.armed ? '下车站定两秒' : '暂停收音')
        },
      ])
    } else if (tape.ending == null) {
      const send = (which) => {
        if (tape.ending != null || g.tape !== tape) return
        tape.ending = which
        tape.sentDay = day(g)
        note(g, 2, tapeTitle, endings[which])
        if (which) {
          news(g, endings[1])
          g.rep += 3
        } else {
          remember(g, 2, 3)
          g.gear.items.brew = (g.gear.items.brew || 0) + 1
        }
        show()
      }
      buttons.push(['寄给弟弟 · 桔子汽水 ×1', () => send(0)], ['交给电台 · 人缘 +3', () => send(1)])
    }
    buttons.push(['返回传呼台', back])
    popup(
      tapeTitle,
      [
        endings[tape.ending] ?? (full ? '三处声音都录好了。留一份底带，原带寄给谁？' : instructions),
        ...info,
      ].join('\n'),
      buttons,
    )
  }
  show()
}

export function tapeMeter(ctx, g, w, h, reduced) {
  const s = sessions.get(g)
  if (!s || !active(g)) return
  ctx.save()
  ctx.translate(w * 0.5, Math.max(h * 0.32, 93))
  ctx.fillStyle = '#17191eed'
  ctx.beginPath()
  ctx.roundRect(-91, -20, 182, 43, 7)
  ctx.fill()
  ctx.fillStyle = '#e8c8a1'
  ctx.fillRect(-83, -12, 50, 25)
  for (const x of [-72, -44]) {
    ctx.save()
    ctx.translate(x, 0)
    if (!reduced) ctx.rotate(s.seconds * 3)
    ctx.fillStyle = '#362926'
    ctx.beginPath()
    ctx.arc(0, 0, 8, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#ffe4b6'
    for (let i = 0; i < 3; i++) {
      ctx.rotate((Math.PI * 2) / 3)
      ctx.fillRect(-1, 3, 2, 3)
    }
    ctx.restore()
  }
  ctx.fillStyle = '#fff1ce'
  ctx.font = 'bold 13px sans-serif'
  ctx.textAlign = 'left'
  ctx.fillText(localized(spots[s.id][1]), -21, 4, 104)
  ctx.fillStyle = '#fe7047'
  ctx.fillRect(-83, 16, (166 * s.seconds) / 2, 3)
  ctx.restore()
}
