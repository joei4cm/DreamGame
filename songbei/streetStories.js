// A separate board for physical errands. Only keys, outcomes and timers enter a save.
import { cassetteMenu, tapeTitle } from './cassette.js'
import { pins } from './addresses.js'
import { landmarks } from './outskirts.js'
import { getMotion } from './motion.js'
import { remember, bond } from './living.js'
import { note, news, hurt, residents } from './residents.js'
import { alarm } from './safety.js'

const dispatch = [
  {
    title: '末班渡船',
    who: 3,
    intro: '舅舅听不清人说话，却听得出老电车铃。今儿他坐末班船走，能让他再听一声吗？',
    // A negative place is the complement of a district index. Keep the original pins immutable.
    places: [8, 12, ~4],
    jobs: ['捎上曹师傅', '接老车铃', '送到渡口'],
    endings: [
      '铃声一响，舅舅隔着人堆抬手，像报了三十年站那样喊，往里走！',
      '没赶上靠岸。我们把车铃挂到候船室，每个回来的人都能摇一下。',
    ],
  },
  {
    title: '北坡上的红灯',
    who: 1,
    intro: '运煤的车还在北坡上绕。白桦岭的红灯不亮了，配电箱钥匙挂在树杈上。',
    places: [~1, ~0],
    jobs: ['取下钥匙', '接通信号灯'],
    endings: [
      '红、红、白。山下回了三声汽笛，晓梅把第一车煤留给了家属院。',
      '我们把蓄电池抬进屋，孩子们在灯底下写完了寒假作业。',
    ],
  },
  {
    title: '十七号货签',
    who: 0,
    intro: '工厂托我找一箱丢了的皮夹克。装车单上是十七号，船坞却收了三箱十七号。',
    places: [~2, ~3],
    jobs: ['查装车单', '比对货签'],
    endings: [
      '工友领回了皮夹克。高长林把更正登在头版，给守夜的大爷赔了个不是。',
      '倒货的人塞来一沓钱。守夜的大爷丢了工作，高长林再没给你留过报。',
    ],
  },
]
const available = (g) =>
  !g.heat &&
  !g.inside &&
  !g.block.boat &&
  !g.circuit &&
  !g.block.race &&
  !['act', 'chase'].includes(g.duty?.phase)
const active = (g) => g.streetJobs?.active
const meters = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
function location(m) {
  const index = dispatch[m.id].places[m.step]
  return index < 0 ? landmarks[~index] : pins[index]
}
const limit = (m) => Math.ceil(Math.max(0, m.remaining))
export function streetTarget(g) {
  const m = active(g)
  if (!m || !available(g)) return null
  const place = location(m)
  const goal = m.id === 1 && !m.step && !m.key ? '下车跳起摘钥匙' : dispatch[m.id].jobs[m.step]
  const time = m.remaining > 0 ? ' · ' + limit(m) + 's' : ''
  return {
    x: place.x,
    z: place.z,
    frontX: place.frontX,
    arrivalYaw: place.arrivalYaw,
    story: true,
    name: place.name + ' · ' + goal + time,
  }
}
export function streetNearby(g) {
  const m = active(g)
  return !!m && available(g) && meters(location(m), g) < 5.8
}
export function streetTick(g, dt) {
  const m = active(g)
  if (!m || g.inside) return
  if (m.id === 0 && m.step === 2 && m.remaining > 0) {
    // Switching cars, leaving the street for a pursuit or abandoning the passenger
    // cannot preserve the punctuality bonus. The slower ending remains available.
    if (!g.drive || g.heat || g.condition < m.health - 10 || g.block.car !== m.car || g.circuit) {
      m.remaining = 0
      return '车铃磕掉了漆。慢点开，还是去渡口。'
    }
    m.health = Math.max(m.health, g.condition)
    if (meters(g, location(m)) >= 5.8) {
      m.remaining = Math.max(0, m.remaining - dt)
      if (!m.remaining) return '船已离岸。到渡口把车铃留下吧。'
    }
  }
  if (m.id === 1 && !m.step && !m.key && !g.drive && streetNearby(g) && getMotion(g).height > 0.28) {
    m.key = true
    return '拿到钥匙了！按互动找宋晓梅。'
  }
}
function complete(g, which) {
  const m = active(g),
    d = dispatch[m.id]
  const memory = d.endings[which]
  const crime = m.id === 2 && which === 1
  const pay = [
    [46, 19],
    [40, 19],
    [24, 65],
  ][m.id][which]
  const rep = crime ? -5 : which ? 2 : 3
  g.rep += rep
  g.streetJobs.endings[m.id] = which
  delete g.streetJobs.active
  let reward = '¥' + pay + ' · 人缘 ' + (rep > 0 ? '+' : '') + rep
  if (crime) {
    // Cash from the illicit sale belongs to the active pursuit until escape.
    alarm(g, 2, '船坞赃货案')
    g.patrol.loot = pay
    hurt(g, d.who, memory)
    reward = '赃款 · ' + reward
  } else {
    g.cash += pay
    remember(g, d.who, which ? 2 : 3)
    note(g, d.who, d.title, memory)
    if (m.id === 2 && !g.gear.items.jacket) {
      g.gear.items.jacket = 1
      reward += ' · 皮夹克 ×1'
    }
  }
  note(g, residents[d.who].kin, d.title, memory)
  news(g, memory)
  return { memory, reward }
}
export function streetBoard(g, { popup, message, navigate, stop, play = () => {} }) {
  if (!available(g)) return message('先结束竞速或警情再接活。')
  stop()
  const log = (g.streetJobs ??= { endings: {} })
  function travel() {
    const target = streetTarget(g)
    if (!target) return
    if (streetNearby(g)) return visit()
    navigate(target)
  }
  const leave = [
    '搁置任务',
    () => {
      delete log.active
      message('可以重新接活。')
    },
  ]
  function show() {
    const m = active(g)
    if (!m)
      return popup('传呼台 · 城外来信', '传呼机响了。挑一条留言，按任务条带路，到地方按互动。', [
        ...dispatch.map((d, id) => {
          const end = log.endings[id]
          return [
            (end != null ? '✓ ' : '') + d.title + ' · ' + residents[d.who].name,
            () => {
              if (end != null) return popup(d.title, d.endings[end], [['返回传呼台', show]])
              popup(d.title, residents[d.who].name + '\n' + d.intro, [
                [
                  '接活 · 去现场',
                  () => {
                    log.active = { id, step: 0 }
                    g.night.focus = null
                    travel()
                  },
                ],
                ['返回传呼台', show],
              ])
            },
          ]
        }),
        [
          (g.tape?.ending != null ? '✓ ' : '') +
            tapeTitle +
            (g.tape ? ' · ' + g.tape.clips.length + '/3' : ''),
          () => cassetteMenu(g, { popup, message, navigate, play }, show),
        ],
      ])
    if (streetNearby(g)) return visit()
    popup(dispatch[m.id].title, streetTarget(g).name + '\n' + dispatch[m.id].intro, [
      ['继续带路', travel],
      leave,
    ])
  }
  function visit() {
    const m = active(g),
      d = dispatch[m.id]
    const ask = (body, options = []) =>
      popup(d.title, residents[d.who].name + '\n' + body, [...options, leave])
    const advance = () => {
      m.step++
      travel()
    }
    const finish = (which) => {
      const { memory, reward } = complete(g, which)
      popup(d.title, memory + '\n' + reward, g.heat ? [] : [['返回传呼台', show]])
    }
    if (g.arms?.drawn) return ask('有话好好说，先把家伙收起来。')
    if (m.id === 0) {
      if (!g.drive) return ask('开车过来吧，手里这堆东西可搬不动。')
      if (!m.step) return ask(d.intro, [['去总站取铃', advance]])
      if (m.step === 1) {
        const seconds = bond(g, d.who).points >= 3 ? 75 : 55
        return ask('到渡口前别下车，车损别超十点。赶上船多给二十七块。', [
          [
            '发动 · ' + seconds + 's',
            () => {
              Object.assign(m, { remaining: seconds, health: g.condition, car: g.block.car })
              advance()
            },
          ],
          ...(g.gear.items.wrench
            ? [
                [
                  '用随车工具加固 · +25s',
                  () => {
                    g.gear.items.wrench--
                    Object.assign(m, { remaining: seconds + 25, health: g.condition, car: g.block.car })
                    advance()
                  },
                ],
              ]
            : []),
        ])
      }
      return ask('老车铃还在手里轻轻颤。', [
        ...(m.remaining > 0 ? [['摇铃送行', () => finish(0)]] : []),
        ['把铃留在候船室', () => finish(1)],
      ])
    }
    if (g.drive) return ask('下车再聊。')
    if (m.id === 1) {
      if (!m.step) {
        if (m.key) return ask('试灯顺序记住啦，先两盏红的，再一盏白的。', [['赶往西山煤场', advance]])
        return ask('关掉对话，在发光的树杈旁跳起，再按互动。', [
          ['我来跳', () => message('跳起摘下钥匙')],
          ...(g.gear.items.wrench
            ? [
                [
                  '用一套随车工具取钥匙',
                  () => {
                    g.gear.items.wrench--
                    m.key = true
                    visit()
                  },
                ],
              ]
            : []),
        ])
      }
      const lamps = m.lamps || 0
      const press = (red) => {
        if (lamps < 2 !== red) {
          m.lamps = 0
          return ask('灯灭了。再来，两红一白。', [['重新接线', visit]])
        }
        if (lamps === 2) return finish(0)
        m.lamps = lamps + 1
        visit()
      }
      return ask(
        '只有一块电池。屋里等着照明，山上等着信号。' + '\n' + '🔴'.repeat(lamps) + '○'.repeat(3 - lamps),
        [
          ['接红灯', () => press(true)],
          ['接白灯', () => press(false)],
          ['把电池留给家属院', () => finish(1)],
        ],
      )
    }
    if (!m.step)
      return ask('十七号，松北一厂，红麻绳，七十二斤。出站的时候封条还好好的。', [
        ['记下货单 · 去老船坞', advance],
      ])
    if (m.identified)
      return ask('箱盖上有全班人的签名。巷口有人问你卖不卖。', [
        ['归还工友 · 皮夹克', () => finish(0)],
        ['倒卖 · 赃款 ¥65 ★★', () => finish(1)],
      ])
    const missed = () => ask('封条下全是废铁。再对一遍货单。', [['重新核对', visit]])
    return ask('三张货签全写着十七号。哪一箱该开？', [
      ['红绳 · 27 斤', missed],
      ['白绳 · 72 斤', missed],
      [
        '红绳 · 72 斤',
        () => {
          m.identified = true
          visit()
        },
      ],
      [
        '回忆货单',
        () => ask('十七号，松北一厂，红麻绳，七十二斤。出站的时候封条还好好的。', [['重新核对', visit]]),
      ],
    ])
  }
  show()
}
