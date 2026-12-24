// A three-part contact sheet. Choices, not callbacks or translated dialogue, go in the save.
import { blocked, taxi } from './life.js'
import { weather } from './seasons.js'
import { spec } from './vehicles.js'
import { resetMotion, tyreGrip } from './motion.js'
import { pins } from './addresses.js'
import { owned, spendItem } from './garage.js'
import { remember } from './living.js'
import { news, hurt, note } from './residents.js'
import { negative } from './seriesFilm.js'

export const seriesTitle = '底片上的第九人'
const chapters = ['01 · 九道影子', '02 · 谁签的字', '03 · 借一束光']
const afterShift = [
  '“你拉了汽笛，妈才敢按快门。”',
  '“你送医的老班长认得他。这儿有他的签字。”',
  '“早报漏了他。高长林答应补一版。”',
  '“你卖过磁带。晓梅说，这次得看你怎么选。”',
]
const outcomes = [
  '幕布上只剩九双手。八个人轮流念出第九人的工时，厂里给临时工补发了整季的夜班钱。',
  '晚报头版印了小周的脸。欠薪追回了，第二天他却丢了临时工的饭碗。',
  '小周把相纸揣进怀里。厂里补了他一晚的工钱，墙上的名单还是八个人。',
  '灯一亮，小周自己走上台。他把印泥递给后排，每个临时工都在联名信上按了手印。',
]
const sites = { film: 8, station: 5, carry: 0, witness: 11, house: 0 }
const jobs = { film: '冲洗底片', station: '找值班员', witness: '拼出工时单', house: '放映会' }
const available = (g) =>
  !g.heat &&
  !g.inside &&
  !g.circuit &&
  !g.block.boat &&
  !g.block.race &&
  !['act', 'chase'].includes(g.duty?.phase)
export const seriesActive = (g) => !!g.series && !g.series.paused && g.series.end == null
const live = (g) => seriesActive(g) && available(g)
const margin = (s) => (s.padded ? 25 : 12)
const timeLeft = (s) => Math.max(0, Math.ceil(s.left)) + 's'
const chapter = (s) => (s?.phase === 'film' || !s ? 0 : s.phase === 'house' || s.phase === 'done' ? 2 : 1)
export function seriesHint(g) {
  if (!live(g)) return ''
  const s = g.series
  if (s.phase === 'carry') {
    const p = seriesTarget(g)
    const dx = p.x - g.x,
      dz = p.z - g.z,
      v = Math.abs(g.speed)
    // Include a short reaction time, leave room for the kerb and approach either way.
    const braking = (v * v) / (2 * spec(g).brakes * tyreGrip(g, weather(g))) + v * 0.22 + 4
    const dir = Math.abs(dx) >= Math.abs(dz) ? (dx > 0 ? '向东' : '向西') : dz > 0 ? '向南' : '向北'
    const toward = (dx * Math.sin(g.angle) + dz * Math.cos(g.angle)) * g.speed > 0
    const action = near(g, p) ? '停车' : toward && Math.hypot(dx, dz) < braking ? '轻刹' : dir
    return action + ' · ' + timeLeft(s)
  }
  return chapter(s) + 1 + '/3 · ' + jobs[s.phase]
}
export function seriesTarget(g) {
  if (!live(g)) return null
  const phase = g.series.phase
  const { x, z, frontX, name } = pins[sites[phase]]
  return { x, z, frontX, name, series: true, story: true, manual: phase === 'carry' }
}
const near = (g, p) => Math.hypot(p.x - g.x, p.z - g.z) < 6.2
export function seriesNearby(g) {
  const p = seriesTarget(g)
  return !!p && !p.manual && near(g, p)
}
function reroute(s) {
  s.phase = 'witness'
  s.missed = true
  return '没赶上放映。去家属院找存根，仍能作证。'
}
export function seriesTick(g, dt) {
  const s = g.series
  if (!seriesActive(g) || s.phase !== 'carry') return
  s.left -= dt
  if (!available(g) || !g.drive || s.left < 0 || g.condition <= 0 || s.health - g.condition > margin(s))
    return reroute(s)
  const p = seriesTarget(g)
  if (!near(g, p)) return
  if (Math.abs(g.speed) >= 1.7) {
    if (s.brake) return
    s.brake = true
    return '停在文化宫门前，别撞坏放映机。'
  }
  s.phase = 'house'
  s.reel = true
  return '赶上了！按互动开始放映。'
}

function record(g, s, end) {
  if (s.end != null) return
  s.end = end
  s.phase = 'done'
  const pay = [62, 84, 24, 78][end] + (s.shift === 2 && end !== 2 ? 12 : 0)
  const rep = [5, -4, 1, 8][end]
  const line = outcomes[end]
  g.cash += pay
  g.rep += rep
  if (end === 1) hurt(g, 9, line)
  else {
    remember(g, 9, end === 2 ? 1 : 3)
    note(g, 9, seriesTitle, line)
  }
  note(g, 0, seriesTitle, line)
  news(g, line)
  s.reward = '¥' + pay + ' · 人缘 ' + (rep > 0 ? '+' : '') + rep
}
function trail(s) {
  return [
    s.sold === true ? '已卖样片 · ¥30' : s.sold === false ? '守住了底片' : null,
    s.signed ? '有值班员签字' : null,
    s.reel ? '放映机完好' : s.stub ? '工时单已复原' : null,
  ]
    .filter(Boolean)
    .join('  /  ')
}
export function seriesBoard(g, { onArrival, popup, stop, navigate, message, dlg, loaded }) {
  if (!available(g)) return message('先结束竞速或警情再接活。')
  let s = g.series
  if (s?.end == null && (g.streetJobs?.active || (g.noir && !g.noir.paused && g.noir.end == null)))
    return message('请先搁置夜班或城外委托。')
  stop()
  function show(text, choices = [], title = chapters[chapter(s)]) {
    if (seriesActive(g))
      choices.push([
        '搁置底片调查',
        () => {
          if (s.phase === 'carry') reroute(s)
          s.paused = true
          message('线索已保存。')
        },
      ])
    popup(title, text, choices)
    if (dlg) negative(dlg, s, chapter(s))
  }
  const recap = () => show(outcomes[s.end] + '\n' + s.reward + '\n' + trail(s), [], seriesTitle)
  function travel(phase) {
    s.phase = phase
    if (seriesNearby(g)) return onArrival ? onArrival() : visit()
    navigate(seriesTarget(g))
  }
  if (s?.end != null) return recap()
  if (!s)
    return show(
      '松北一厂只发了八份夜班钱。赵丹的母亲洗出一张九人合影。\n“饺子馆后屋见，带上你的眼睛。”\n' +
        (afterShift[g.noir?.end] || ''),
      [
        [
          '接过胶卷',
          () => {
            s = g.series = {
              phase: 'film',
              shift: g.noir?.end ?? -1,
              light: 0,
              target: 5 + (Math.floor(g.minutes + g.role) % 3),
            }
            if (g.night) g.night.focus = null
            travel('film')
          },
        ],
      ],
      seriesTitle,
    )
  if (s.paused)
    return show(
      trail(s) || '线索已保存。',
      [
        [
          '继续调查',
          () => {
            s.paused = false
            travel(s.phase)
          },
        ],
      ],
      seriesTitle,
    )
  if (s.phase === 'carry')
    return show('手动往西开，到文化宫门口刹停。\n' + timeLeft(s) + ' · 车损 ≤ ' + margin(s), [
      ['改去家属院', () => travel('witness')],
    ])
  if (!seriesNearby(g)) return show(seriesHint(g) + '\n' + trail(s), [['继续带路', () => travel(s.phase)]])
  function film() {
    if (s.light === s.target) {
      const choose = (sold) => {
        if (s.phase !== 'film') return
        s.sold = sold
        if (sold) g.cash += 30
        else remember(g, 9, 1)
        note(g, 9, seriesTitle, sold ? '样片上了小报。' : '底片还在赵丹手里。')
        travel('station')
      }
      return show('八顶安全帽，窗边还蹲着个扛枕木的年轻人。袖章上写着“站”。\n小报记者想先拿一张样片。', [
        ['替赵丹保密', () => choose(false)],
        ['卖样片 · ¥30', () => choose(true)],
      ])
    }
    const adjust = (n) => {
      s.light = Math.max(0, Math.min(10, s.light + n))
      film()
    }
    show('调放大机，让白针停在红框里。\n' + s.light + ' / ' + s.target + ' s', [
      ['+ 3 s', () => adjust(3)],
      ['− 1 s', () => adjust(-1)],
      ['+ 1 s', () => adjust(1)],
    ])
  }
  function station() {
    if (!s.checked) {
      const wrong = () => show('那不是他的卡。末班车开走半小时后，小周才收工。', [['重新核对', station]])
      const known = s.shift === 1
      return show(
        known
          ? '老班长的签字换来一张值班证明。'
          : '扛枕木的小周是临时工，没有胸卡。找出他打的最后一张卡。\n末班车 23:45 发车，半小时后收工。',
        [
          ...(known
            ? []
            : [
                ['23:15', wrong],
                ['00:45', wrong],
              ]),
          [
            known ? '收好证明' : '00:15',
            () => {
              s.checked = true
              s.signed = true
              station()
            },
          ],
        ],
      )
    }
    const carry = (padded) => {
      if (!g.drive || g.condition <= 0) return message('先把车开到车站。')
      // The loading bay is on the westbound side. Check for parked cars and pedestrians
      // before the station crew turns the car around during loading.
      const bay = { x: g.x, z: g.z, angle: -Math.PI / 2 }
      let found = false
      for (const z of [-5, -4.6, -5.4, -4, -6]) {
        bay.z = z
        for (const x of [g.x, 54, 53, 55, 52, 56, 51, 57]) {
          bay.x = x
          if (!near(bay, pins[5]) || blocked(g, taxi(bay), g.car)) continue
          found = true
          break
        }
        if (found) break
      }
      if (!found) return message('装车点被占，请稍后再试。')
      if (padded && !spendItem(g, 'parts')) return
      Object.assign(g.car, bay)
      Object.assign(g, bay, { speed: 0, contact: '' })
      resetMotion(g)
      Object.assign(s, { phase: 'carry', left: 30, padded, health: g.condition, brake: false })
      loaded?.()
      message('装车完毕 · 车头朝西')
    }
    show(
      (s.sold
        ? '有人从样片认出了小周。他不肯来，只托人捎了放映机。'
        : '小周说，愿意到场，但不想在报上露脸。') + '\n手动往西开，到文化宫门口刹停。\n30 s · 车损 ≤ 12',
      [
        ['运放映机', () => carry(false)],
        ...(owned(g, 'parts') ? [['加装减震 · 机修零件 ×1 · ≤ 25', () => carry(true)]] : []),
        ['改去家属院', () => travel('witness')],
      ],
    )
  }
  function witness() {
    if (s.stub)
      return show('九张饭票、九个手印。还有一行小字，临时工不计夜班。', [['去文化宫', () => travel('house')]])
    // Torn strip pairs must meet the current right edge. One false edge sends you back to the first.
    const pieces = [
      [7, 2],
      [2, 6],
      [6, 4],
      [4, 9],
    ]
    const i = s.i || 0
    const edges = i
      ? pieces
          .slice(0, i)
          .map(([l]) => l)
          .concat(pieces[i - 1][1])
      : [7]
    show(
      (s.missed ? '没赶上放映。去家属院找存根，仍能作证。\n' : '') +
        '按齿孔拼接工时单。左端接上一个数字，最后接到 9。\n' +
        edges.join(' ─ ') +
        ' ▸ ?',
      [2, 0, 3, 1]
        .filter((n) => n >= i)
        .map((n) => [
          pieces[n].join(' ─ '),
          () => {
            if (i !== n) {
              s.i = 0
              return show('齿孔错位。重接第一段。', [['重新核对', witness]])
            }
            s.i = i + 1
            if (s.i === pieces.length) s.stub = true
            witness()
          },
        ]),
    )
  }
  function house() {
    const finish = (end) => {
      record(g, s, end)
      recap()
    }
    const trust = !s.sold && (s.shift !== 3 || s.stub)
    show(
      (s.reel ? '放映机沙沙地转起来，幕布上有九道人影。' : '赵丹把拼好的工时单贴上布告栏。') +
        '\n' +
        (trust ? '小周站在台下，问能不能自己讲。' : '台下留给小周的椅子空着。') +
        '\n' +
        trail(s),
      [
        ...(trust ? [['把话筒给小周', () => finish(3)]] : []),
        ...(!s.sold ? [['只公开工时，隐去人脸', () => finish(0)]] : []),
        ['把正脸交给晚报', () => finish(1)],
        ['退回底片，私下讨薪', () => finish(2)],
      ],
    )
  }
  function visit() {
    if (g.arms?.drawn) return message('有话好好说，先把家伙收起来。')
    return { film, station, witness, house }[s.phase]()
  }
  visit()
}
