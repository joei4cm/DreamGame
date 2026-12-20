import { hour } from './clock.js'
import { alarm } from './safety.js'

// Street encounters are local, optional and short-lived. No modal interrupts driving.
export const meetings = [
  [
    '散了一地的零钱',
    '一只布袋刮在自行车上，硬币滚进了雪里。',
    [
      ['捡齐还给失主', '街坊非塞给你两块糖钱。', { rep: 3, cash: 2 }],
      [
        '偷偷留下几枚 · 触发追捕',
        '旁边卖糖葫芦的大爷看见了。',
        { rep: -4, cash: 9, crime: true },
      ],
    ],
  ],
  [
    '打滑的板车',
    '拉煤的板车在坡下直打转，有人招手喊你搭把手。',
    [
      ['一起推车 · 健康 −8', '手心磨红了，车总算上了坡。', { hp: -8, cash: 8, rep: 3 }],
      ['借炉灰垫车轮', '炉灰铺开，车轮稳稳地咬住了地面。', { rep: 2 }],
    ],
  ],
  [
    '烫手的烤地瓜',
    '烤地瓜刚出炉，热气从报纸缝里钻出来。',
    [
      ['买一个 · 2 元', '你在掌心来回倒着地瓜，一口下去，手脚都暖了。', { cash: -2, hp: 22 }],
      ['包两份给扫雪工 · 4 元', '远处挥过来两把大扫帚。', { cash: -4, rep: 4 }],
    ],
  ],
  [
    '冻裂的手套',
    '有人正用牙撕胶布，指尖被铁丝划破了。',
    [
      [
        '送一卷绷带',
        '伤口包好了，对方给你拧紧了车上的松螺丝。',
        { kits: -1, rep: 4, condition: 20 },
      ],
      ['帮忙去卫生所挂号', '护士带他进屋换药，给你一卷备用绷带。', { kits: 1, rep: 1 }],
    ],
  ],
  [
    '一张多余的电影票',
    '前排正中间，还能看清字幕。你接不接？',
    [
      ['转送给值夜班的工人', '他把票夹在胸前口袋里，悄悄哼起主题曲。', { rep: 3 }],
      ['帮忙退票', '售票员对了票根，退回六元跑腿费。', { cash: 6 }],
    ],
    'night',
  ],
  [
    '路口练摊',
    '早市摊主支不起帆布棚，灌进来的雪落在货上。',
    [
      ['系紧风绳', '有人塞给你一副棉手套。', { rep: 2, hp: 10 }],
      ['帮忙看摊', '摊主回来了，递给你一沓零钱。', { cash: 7 }],
    ],
    'day',
  ],
]
export const witness = (g) => g.people.find((n) => n.id === g.meeting?.person)
export function encounter(g, random = Math.random) {
  if (g.meeting) {
    if (g.meeting.until > g.minutes && !g.heat) return
    g.meeting = null
    g.nextMeeting = g.minutes + 32
  }
  if (g.heat || g.minutes < (g.nextMeeting ??= g.minutes + 14)) return
  g.nextMeeting = g.minutes + 5
  const n = g.people
    .filter(
      (n) =>
        !n.hidden &&
        !(n.hurtUntil > g.minutes) &&
        Math.hypot(n.x - g.x, n.z - g.z) < 26 &&
        [n.x, n.z].some((v) => Math.abs(v - Math.round(v / 40) * 40) >= 8),
    )
    .sort((a, b) => Math.hypot(a.x - g.x, a.z - g.z) - Math.hypot(b.x - g.x, b.z - g.z))[0]
  if (!n) return
  const shift = hour(g) >= 6 && hour(g) < 18 ? 'day' : 'night'
  const options = meetings
    .map((_, i) => i)
    .filter((i) => i !== g.lastMeeting && (!meetings[i][3] || meetings[i][3] === shift))
  const id = options[Math.floor(random() * options.length)]
  g.meeting = { id, person: n.id, until: g.minutes + 70 }
  n.rest = 35
  g.lastMeeting = id
}
export function settle(g, n, choice) {
  if (
    !g.meeting ||
    g.heat ||
    g.drive ||
    g.inside ||
    witness(g) !== n ||
    Math.hypot(g.x - n.x, g.z - n.z) > 3.5
  )
    return
  const [, text, outcome] = meetings[g.meeting.id][2][choice]
  for (const key of ['hp', 'cash', 'kits']) {
    if (g[key] + (outcome[key] || 0) < (key === 'hp' ? 1 : 0))
      return '健康、零钱或绷带不足，换个办法吧。'
  }
  const result = []
  for (const [k, name] of Object.entries({
    hp: '健康',
    cash: '现金',
    kits: '绷带',
    rep: '人缘',
    condition: '车况',
  })) {
    const before = g[k]
    g[k] = Math.min(k === 'hp' || k === 'condition' ? 100 : Infinity, before + (outcome[k] || 0))
    const change = g[k] - before
    if (change) result.push(name + (change > 0 ? ' +' : ' ') + change)
  }
  if (outcome.crime) alarm(g, 1, '拾钱不还')
  g.helped = (g.helped || 0) + 1
  g.meeting = null
  g.nextMeeting = g.minutes + 34
  n.rest = 2
  return text + '\n' + result.join('　')
}
