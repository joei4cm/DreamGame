// The night shift. Only serializable evidence and progress live in the save.
// All jobs accept the same popup and navigation bridge as the street pager.
import { pins } from './addresses.js'
import { grantItem, owned, spendItem } from './garage.js'
import { remember } from './living.js'
import { note, news, hurt } from './residents.js'
import { alarm } from './safety.js'
import { cassette, chime } from './noirDeck.js'

export const noirTitle = '静音的夜班'
const clues = [
  '车窗里八顶安全帽，挡风玻璃贴着停运。',
  '末班车存根背面有八个工号，签发人是段长。',
  '“试炉时关掉警铃，别让外头听见。”',
]
const endings = [
  '汽笛震响，八个人从后门跑出来。宋晓梅摸着你手心的一道油印，说这是今晚第九个工号。',
  '医院收下了烧伤的老班长。第二天，他带着全班八个人到报社签了真名。',
  '两份铁证和原声一起上了早间新闻。段长被停职，试炉叫停。晓梅把新警铃的第一声录给了你。',
  '段长把磁带扯出了窗外。晓梅冒着处分拉了总闸。往后她听见你的车，总会绕道走。',
]
const site = { diner: 8, lost: 8, archive: 12, deck: 1, works: 7, retry: 7, ambulance: 6 }
const jobs = {
  diner: '找宋晓梅',
  lost: '再跟一次',
  archive: '查末班车存根',
  deck: '修复夜班磁带',
  works: '叫停试炉',
  retry: '重试救援',
  ambulance: '送医',
}
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const available = (g) =>
  !g.heat &&
  !g.inside &&
  !g.circuit &&
  !g.block.boat &&
  !g.block.race &&
  !['act', 'chase'].includes(g.duty?.phase)
export const noirActive = (g) => !!g.noir && !g.noir.paused && g.noir.end == null
const live = (g) => noirActive(g) && available(g)
const turns = [
  [31, 0],
  [70, 0],
  [74, -1],
  [77, -4],
  [78, -8],
  [78, -32],
  [77, -36],
  [74, -39],
  [70, -40],
  [21, -40],
]
const path = turns.slice(1).map(([x, z], i) => {
  const [x0, z0] = turns[i]
  return {
    x0,
    z0,
    dx: x - x0,
    dz: z - z0,
    len: Math.hypot(x - x0, z - z0),
    angle: Math.atan2(x - x0, z - z0),
  }
})
export const length = path.reduce((s, p) => s + p.len, 0)
export function van(progress) {
  for (const part of path) {
    const { x0, z0, dx, dz, len, angle } = part
    if (progress <= len || part === path.at(-1)) {
      const t = Math.min(1, progress / len)
      return {
        x: x0 + t * dx,
        z: z0 + t * dz,
        angle,
        style: 'van',
        color: 0xd99937,
        plate: '松 A·1806',
        speed: len < 10 ? 4.1 : 6.2,
      }
    }
    progress -= len
  }
}
export function noirCar(g) {
  return live(g) && g.noir.phase === 'tail' ? van(g.noir.progress) : null
}
export function noirTarget(g) {
  if (!live(g)) return null
  const s = g.noir
  const p = noirCar(g) ?? pins[site[s.phase]]
  if (!p) return null
  return {
    x: p.x,
    z: p.z,
    frontX: p.frontX,
    name: p.name ?? '黄面包车',
    noir: true,
    story: true,
    manual: s.phase === 'tail' || s.phase === 'ambulance',
  }
}
export function noirNearby(g) {
  const p = noirTarget(g)
  return !!p && g.noir.phase !== 'tail' && distance(g, p) < 6.2
}
const safeRange = '保持 7–34 米'
export function noirHint(g) {
  if (!live(g)) return ''
  const s = g.noir
  if (s.phase === 'ambulance') return '送医 · ' + Math.ceil(s.seconds) + 's'
  if (s.phase !== 'tail') return jobs[s.phase] || ''
  const gap = distance(g, noirCar(g))
  if (s.risk > 0 && (gap < 7 || gap > 34)) {
    return (gap < 7 ? '离太近' : '快跟上') + ' · ' + Math.ceil(s.risk * 100) + '%'
  }
  // Warn the player at their own turn-in point. The van may already be
  // around a bend when the player is still on the previous block.
  if (g.x < 57 && g.z > -8) return '向东 · ' + safeRange
  if (g.z > -8) return '前方左转向北'
  if (g.z > -23) return '向北 · ' + safeRange
  return '左转向西'
}
function lose(s) {
  s.phase = s.phase === 'tail' ? 'lost' : 'retry'
  return s.phase === 'lost' ? '跟丢了。回饺子馆重试或改查存根。' : '救援中断。回车间重试。'
}
export function noirTick(g, dt) {
  if (!noirActive(g)) return
  const s = g.noir
  if (s.phase !== 'tail' && s.phase !== 'ambulance') return
  if (!available(g) || !g.drive || g.condition <= 0) return lose(s)
  if (s.phase === 'ambulance') {
    s.seconds -= dt
    if (s.seconds < 0 || s.health - g.condition > 15) return lose(s)
    if (noirNearby(g)) return finish(g, 1)
    return
  }
  const car = van(s.progress)
  const gap = distance(g, car)
  // A momentary wrong turn should not cost the whole surveillance leg.
  if (gap < 4) return lose(s)
  s.risk = Math.max(0, s.risk + dt * (gap < 7 ? 0.5 : gap > 34 ? 0.2 : -0.55))
  if (s.risk >= 1) return lose(s)
  s.progress = Math.min(length, s.progress + dt * car.speed)
  if (s.progress >= length) {
    if (gap > 34) return lose(s)
    s.tail = true
    s.phase = 'deck'
    return clues[0]
  }
}
function finish(g, end) {
  const s = g.noir
  if (s.end != null) return
  s.end = end
  s.phase = 'done'
  const line = endings[end],
    pay = [46, 68, 88, 118][end],
    rep = [3, 5, 7, -6][end]
  g.rep += rep
  spendItem(g, 'tape')
  if (end === 3) {
    alarm(g, 2, '收买证人')
    g.patrol.loot = pay
    hurt(g, 1, line)
  } else {
    g.cash += pay
    remember(g, 1, 3)
    note(g, 1, noirTitle, line)
  }
  note(g, 0, noirTitle, line)
  news(g, line)
  s.reward = (end === 3 ? '赃款 · ' : '') + '¥' + pay + ' · 人缘 ' + (rep > 0 ? '+' : '') + rep
  return end === 1 ? '救援成功 · ' + s.reward : s.reward
}
function evidence(s) {
  return [s.tail, s.archive, s.decoded]
    .map((yes, i) => (yes ? '✓ ' + clues[i] : ''))
    .filter(Boolean)
    .join('\n')
}
export function noirBoard(g, { onArrival, popup, message, navigate, stop, dlg }) {
  if (!available(g)) return message('先结束竞速或警情再接活。')
  stop()
  let s = g.noir
  function show(title, body, choices = [], mode = 'idle') {
    if (s && s.end == null && !s.paused && !choices.includes(pause)) choices.push(pause)
    popup(title, body, choices)
    if (dlg) cassette(dlg, mode)
  }
  function recap() {
    show(noirTitle, endings[s.end] + '\n' + s.reward + '\n' + evidence(s), [], 'end')
  }
  if (g.streetJobs?.active && s?.end == null) return message('先在传呼台搁置城外委托。')
  const pause = [
    '搁置 · 保留线索',
    () => {
      if (s.phase === 'ambulance' || s.phase === 'tail') lose(s)
      s.paused = true
      message('线索已保存。')
    },
  ]
  if (s?.end != null) return recap()
  function travel(phase) {
    s.phase = phase
    if (noirNearby(g)) return onArrival ? onArrival() : visit()
    navigate(noirTarget(g))
  }
  const papers = ['改查公交存根', () => travel('archive')]
  function tail() {
    if (!g.drive) return message('先开车到饺子馆门口。')
    Object.assign(s, { phase: 'tail', progress: 0, risk: 0 })
    message('向东跟上黄面包车 · ' + safeRange)
  }
  const collect = ['补查存根 · 解锁曝光', () => travel('archive')]
  const current = () =>
    show(noirTitle, [noirHint(g), evidence(s)].filter(Boolean).join('\n'), [
      ...(['tail', 'ambulance'].includes(s.phase) ? [] : [['继续带路', () => travel(s.phase)]]),
      ...(['tail', 'lost'].includes(s.phase) && !s.archive ? [papers] : []),
      ...(s.tail && !s.archive && ['deck', 'works', 'retry'].includes(s.phase) ? [collect] : []),
      pause,
    ])
  if (!s)
    return show(
      noirTitle,
      '1996 · 松北一厂\n“班车按点开了。可今晚的值班表上，一个人名也没有。”\n宋晓梅在饺子馆等你。',
      [
        [
          '接听传呼',
          () => {
            s = g.noir = { phase: 'diner', signal: [2, 1, 3] }
            const seed = Math.floor(g.minutes + g.role) % 3
            s.signal.push(...s.signal.splice(0, seed))
            if (g.night) g.night.focus = null
            travel('diner')
          },
        ],
      ],
      'cover',
    )
  if (s.paused)
    return show(noirTitle, evidence(s) || '线索已保存。', [
      [
        '继续调查',
        () => {
          s.paused = false
          travel(s.phase)
        },
      ],
    ])
  if (!noirNearby(g)) return current()
  function study() {
    const index = s.index || 0
    if (index === 3) {
      s.decoded = true
      return show(
        'B 面 · 原声',
        clues[2] + '\n“段长，底下还有人啊！”\n磁带咔地一声停了。',
        [['去铸造车间', () => travel('works')], ...(s.tail && !s.archive ? [collect] : []), pause],
        'evidence',
      )
    }
    const notes = s.signal.map((n) => '●'.repeat(n)).join('  /  ')
    const pick = (i) => {
      if (s.signal[index] !== i) {
        s.index = 0
        return show('磁头错位', '回到第一段。每组亮点等于该段的脉冲数。', [['重新对齐', study]], 'pulse')
      }
      s.index = index + 1
      study()
    }
    show(
      'A 面 · 校准磁头',
      '按顺序输入三组脉冲的数量。\n' + notes + '\n' + s.signal.slice(0, index).join('  ') + ' ▸ ?',
      [...[1, 2, 3].map((i) => ['◉  ' + i, () => pick(i)]), ['▶ 重听', study], pause],
      'pulse',
    )
    if (dlg || onArrival) chime(s.signal)
  }
  function close(end) {
    if (s.end == null) finish(g, end)
    recap()
  }
  function visit() {
    if (g.arms?.drawn) return message('有话好好说，先把家伙收起来。')
    switch (s.phase) {
      case 'diner':
      case 'lost':
        if (!owned(g, 'tape')) grantItem(g, 'tape')
        return show(
          '01 · 失踪的班车',
          '晓梅递来一盒磁带。\n“试炉的警铃坏了。要是车上有人，得赶紧找出来。”\n手动跟车，或去总站查底单。',
          [
            ['跟踪黄面包车 · ' + safeRange, tail],
            s.archive ? ['返回录像厅', () => travel('deck')] : papers,
            pause,
          ],
        )
      case 'archive': {
        const miss = () =>
          show('油印的底单', '底单右下角印着六月。车牌最后两位要对上。', [['重新核对', visit]], 'register')
        return show(
          '01 · 复写纸',
          '曹卫东把存根压在玻璃板上。\n“往东开，车号尾数跟月份一样。哪张是六月调来的临时车？”',
          [
            ['东行 · 0618', miss],
            ['西行 · 1806', miss],
            [
              '东行 · 1806',
              () => {
                s.archive = true
                s.phase = s.decoded ? 'works' : 'deck'
                show(
                  '复写纸',
                  clues[1],
                  [
                    [s.decoded ? '去铸造车间' : '去录像厅', () => travel(s.decoded ? 'works' : 'deck')],
                    pause,
                  ],
                  'evidence',
                )
              },
            ],
            pause,
          ],
          'register',
        )
      }
      case 'deck': {
        if (!owned(g, 'tape')) grantItem(g, 'tape')
        if (s.power) return study()
        function power() {
          s.power = true
          study()
        }
        return show('02 · 被抹掉的原声', '录像厅打烊了。小孙找出一台旧随身听，电池仓结着一层白霜。', [
          ...(owned(g, 'cell')
            ? [
                [
                  '装入电池 ×1',
                  () => {
                    if (spendItem(g, 'cell')) power()
                  },
                ],
              ]
            : []),
          ...(g.cash >= 3
            ? [
                [
                  '买电池并装入 · ¥3',
                  () => {
                    g.cash -= 3
                    power()
                  },
                ],
              ]
            : []),
          [
            '借手摇机 · 帮忙卷片',
            () => show('手摇机', '将胶片倒回片头，换十分钟用电。', [['倒带 ◀◀', power]]),
          ],
          ...(s.tail && !s.archive ? [collect] : []),
          ...(!s.tail && s.archive ? [['回饺子馆跟车', () => travel('diner')]] : []),
          pause,
        ])
      }
      case 'ambulance':
        return current()
      default:
        return show(
          '03 · 开炉前一分钟',
          '段长把钱压在磁带上。\n“八张嘴等着发工资。停了炉，这个月拿啥给他们？”\n车间里有人在敲铁门。',
          [
            ...(s.tail && s.archive
              ? [['交两份证据给高长林 · ¥88', () => close(2)]]
              : s.tail
                ? [collect]
                : []),
            [
              '拉闸 · 开车送伤员 · ¥68',
              () =>
                show(
                  '急救通道',
                  '停炉后送老班长去职工医院。手动驾驶，限时 45 秒，车损不超过 15 点。路上不要下车。',
                  [
                    [
                      '发车 · 45s',
                      () => {
                        if (!g.drive) return message('先把车开到车间。')
                        Object.assign(s, { phase: 'ambulance', seconds: 45, health: g.condition })
                        message('送医 · 职工医院')
                      },
                    ],
                    ['返回车间', visit],
                  ],
                ),
            ],
            ...(owned(g, 'wrench')
              ? [
                  [
                    '用随车工具修响汽笛 · ¥46',
                    () => {
                      if (spendItem(g, 'wrench')) close(0)
                    },
                  ],
                ]
              : []),
            ['收钱交出磁带 · ¥118 ★★', () => close(3)],
            pause,
          ],
          'evidence',
        )
    }
  }
  visit()
}
