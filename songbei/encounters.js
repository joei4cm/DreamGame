import { hurt, note } from './residents.js'
import { season } from './seasons.js'
import { hour } from './clock.js'
import { alarm } from './safety.js'

// Street encounters are local, optional and short-lived. No modal interrupts driving.
export const meetings = [
  [
    '散了一地的零钱',
    '一只布袋刮在自行车上，硬币滚到了路沿底下。',
    [
      ['捡齐还给失主', '街坊非塞给你两块糖钱。', { rep: 3, cash: 2 }],
      ['偷偷留下几枚 · 触发追捕', '旁边卖糖葫芦的大爷看见了。', { rep: -4, cash: 9, crime: true }],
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
      ['包两份给清扫工 · 4 元', '远处挥过来两把大扫帚。', { cash: -4, rep: 4 }],
    ],
  ],
  [
    '破了的手套',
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
    '早市摊主支不起帆布棚，一阵风掀翻了货筐。',
    [
      ['系紧风绳', '有人塞给你一副棉手套。', { rep: 2, hp: 10 }],
      ['帮忙看摊', '摊主回来了，递给你一沓零钱。', { cash: 7 }],
    ],
    'day',
  ],
  [
    '缠在线上的燕子',
    '一只沙燕风筝缠在刚冒芽的树梢。树下的人拽着线，不敢再使劲。',
    [
      ['借来晾衣竿挑线', '燕子一头扎回蓝天，尾巴抖得像在笑。', { rep: 3 }],
      ['拿报纸再糊一只', '两只燕子一高一低，最后都落在屋檐上。', { cash: -1, hp: 10, rep: 2 }],
    ],
    null,
    1,
  ],
  [
    '一把香椿芽',
    '纸包里露出几片紫红色的嫩叶。大娘说，今年头一茬，只剩这一把。',
    [
      ['买回去炒鸡蛋 · 3 元', '隔壁闻见香味，敲门送来两张春饼。', { cash: -3, hp: 24 }],
      ['帮大娘收摊', '折叠桌下面藏着一枝小花，送给你了。', { rep: 2 }],
    ],
    null,
    1,
  ],
  [
    '冰棍箱的棉被',
    '冰棍箱的棉被从后架滑下来，红豆冰棍正往下滴水。',
    [
      ['帮着吆喝', '收音机响起球赛解说，半条街的人都来买冰棍。', { cash: 6, rep: 1 }],
      [
        '买几根分给乘凉的街坊 · 4 元',
        '一排小板凳上响起整齐的咔嚓声。',
        { cash: -4, hp: 15, rep: 3 },
      ],
    ],
    null,
    2,
  ],
  [
    '江风里的露天电影',
    '放映队正找人搭银幕，白布被江风吹成一只大口袋。',
    [
      ['扶稳竹竿', '最后一根绳拉紧了。今晚给你留个头排座。', { hp: -5, rep: 3 }],
      ['帮放映员接好喇叭', '试音第一句，竟是你熟悉的老歌。', { cash: 5, hp: 6 }],
    ],
    null,
    2,
  ],
  [
    '囤秋菜',
    '一车白菜刚靠路边，楼上有人喊，给三楼也留两捆！',
    [
      ['抬上三楼', '回来时手里多了一罐腌黄瓜和几块辛苦钱。', { hp: -7, cash: 9, rep: 2 }],
      ['帮忙过秤', '秤杆高高翘起，谁家都没少给。', { rep: 3 }],
    ],
    null,
    3,
  ],
  [
    '夹在书里的红叶',
    '旧书摊上，一片红叶从书页间滑下来。叶背写着一个毕业班的名字。',
    [
      ['请摊主留给老同学', '有人认出了笔迹，一口气报出半个班的名字。', { rep: 3 }],
      ['买下书送给学校 · 2 元', '老师把那片红叶夹回原来的一页。', { cash: -2, rep: 4 }],
    ],
    null,
    3,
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
    .filter((i) => meetings[i][4] == null || meetings[i][4] === season(g))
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
  if (outcome.crime) hurt(g, n.id, '我亲眼看着你偷偷拿了失主的钱。')
  else
    note(
      g,
      n.id,
      '偶遇',
      meetings[g.meeting.id][0] + '那回，你选了「' + meetings[g.meeting.id][2][choice][0] + '」。',
    )
  if (outcome.crime) alarm(g, 1, '拾钱不还')
  g.helped = (g.helped || 0) + 1
  g.meeting = null
  g.nextMeeting = g.minutes + 34
  n.rest = 2
  return text + '\n' + result.join('　')
}
