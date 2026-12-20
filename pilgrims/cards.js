// V17 pp. 4–20. The manual illustrates examples, not a full manifest.
// Unillustrated cards, B leaders and solo patterns are local additions.
export const CAMPS = [1, 3, 10, 14, 21, 23]
export const MOVES = [
  { id: 'cart', name: '马车', desc: '沿横竖方向直行 1 或 2 格' },
  { id: 'horse', name: '骑马', desc: '直行 2 格后垂直转向 1 格' },
  { id: 'bird', name: '飞鸟', desc: '沿对角线飞行 1 或 2 格' },
  { id: 'walk', name: '步行', desc: '向周围八个方向走 1 格' },
]
const colors = ['red', 'blue', 'green', 'gold'],
  symbols = ['sword', 'notes', 'compass', 'star'],
  types = ['wanderer', 'noble', 'beast', 'rogue']
export const WORDS = {
  red: '力量',
  blue: '交谈',
  green: '荒野',
  gold: '万能',
  sword: '武器',
  notes: '乐器',
  compass: '行囊',
  star: '魔法',
  wanderer: '旅人',
  noble: '善心人',
  beast: '野兽',
  rogue: '捣蛋鬼',
  any: '任意同伴',
}
const itemNames =
  '长剑 战鼓 木杖 扫帚 酒瓶 手风琴 礼帽 雏菊 长鞭 鲁特琴 地图 砂锅 红宝石 蓝宝石 黄宝石 绿宝石'.split(
    ' ',
  )
export const ITEMS = Array.from({ length: 64 }, (_, i) => {
  const art = i % 16,
    color = colors[art >> 2],
    symbol = symbols[art % 4]
  return {
    id: 'i' + i,
    kind: 'item',
    art,
    color,
    symbol,
    name: itemNames[art],
    desc: WORDS[color] + ' · ' + WORDS[symbol],
  }
})
export const EFFECT = {
  step: '横竖走 1 格',
  diag: '斜行 1 格',
  far: '横竖走 2 或 3 格',
  hop: '横竖走 2 格',
  jump: '斜行 2 格',
  leap: '横竖走 2 格或走马步',
  ride: '走马步',
  stride: '向周围走 1 格',
  passMove: '直行 2 格并拿途中物品',
  reserve: '预留冒险',
  draw: '抽 1 件物品',
  pick: '物品抽二选一',
  recruit: '同伴抽二选一',
  clover: '得 1 幸运草',
  again: '再激活另一名角色',
  paidAgain: '花 1 幸运草再激活另一名角色',
  paidDraw: '花 1 幸运草抽 1 件物品',
  nearRed: '拿相邻红色物品',
  nearBlue: '拿相邻蓝色物品',
  nearGreen: '拿相邻绿色物品',
  takeRed: '任选红色物品',
  takeBlue: '任选蓝色物品',
  takeGreen: '任选绿色物品',
  swap: '出发前可交换相邻两件物品',
  pass: '拿途中一件物品',
  extend: '可多走 1 格',
  party: '同伴上限 +1',
  shelf: '预留上限 +1',
  red: '少付 1 件红色物品',
  blue: '少付 1 件蓝色物品',
  green: '少付 1 件绿色物品',
  gold: '少付任意 1 件物品',
}
function character(art, name, t, s, e, side) {
  const kind = side ? 'leader' : 'companion'
  const effects = e.split(' ')
  return {
    id: (side ? 'l' + side : 'c') + art,
    kind,
    name,
    art,
    types: [...t].map((n) => types[n]),
    symbols: [...s].map((n) => symbols[n]),
    effects,
    held: null,
    desc: effects.map((k) => EFFECT[k]).join('，'),
  }
}
const leaders = ['书生', '游侠', '老妪', '女孩']
export const LEADERS = Object.fromEntries(
  ['A', 'B'].map((side) => [
    side,
    leaders.map((name, i) =>
      character(
        i,
        name,
        '',
        ['23', '01', '30', '12'][i],
        (side === 'A' ? 'step' : ['diag', 'hop', 'ride', 'jump'][i]) + ' reserve',
        side,
      ),
    ),
  ]),
)
export const COMPANIONS = [
  ['樵夫', '1', '0', 'jump'],
  ['领主', '3', '0', 'nearBlue nearBlue'],
  ['咆哮怪', '2', '2', 'nearGreen clover'],
  ['水鬼', '2', '3', 'draw paidAgain'],
  ['公主', '1', '12', 'hop'],
  ['小丑', '0', '1', 'jump clover'],
  ['牧羊人', '10', '2', 'step'],
  ['铁匠', '0', '021', 'pick'],
  ['灰狼', '2', '3', 'ride'],
  ['女巫', '3', '3', 'far'],
  ['盗贼', '30', '0', 'diag'],
  ['吟游诗人', '0', '1', 'step clover'],
  ['狐狸', '2', '2', 'passMove'],
  ['磨坊主', '1', '20', 'takeGreen'],
  ['传令官', '0', '1', 'stride'],
  ['蘑菇精', '2', '3', 'recruit'],
  ['织女', '1', '12', 'draw'],
  ['猎户', '0', '0', 'leap'],
  ['骑士', '1', '0', 'ride clover'],
  ['鹿', '2', '2', 'far'],
  ['山羊', '2', '1', 'nearRed clover'],
  ['海盗', '3', '0', 'takeRed'],
  ['熊', '2', '0', 'nearRed clover'],
  ['小恶魔', '3', '3', 'again'],
  ['僧侣', '1', '3', 'reserve clover'],
  ['鱼贩', '0', '1', 'takeBlue'],
  ['女王', '1', '1', 'recruit'],
  ['鹅', '23', '1', 'diag clover'],
  ['鼹鼠', '2', '2', 'hop paidDraw'],
  ['花匠', '01', '2', 'pick clover'],
  ['管家', '3', '02', 'step paidDraw'],
  ['江湖术士', '3', '3', 'draw reserve'],
].map(([name, t, s, e], art) => character(art, name, t, s, e))
const triggers = {
  cart: '乘车',
  horse: '骑马',
  walk: '步行',
  bird: '飞行',
  other: '途经或到达其他棋子',
  corner: '到达角落',
  complete: '完成其他冒险',
  ...Object.fromEntries([...colors, ...symbols].map((x) => [x, '用' + WORDS[x] + '物品激活'])),
}
// Party and cost codes preserve every occurrence, including duplicate needs.
// ? is a separate participant and may never be filled by the same card twice.
export const ADVENTURES = [
  ['走失的羊', '?', 'ggg', 0, 2, 0, 'walk clover extend'],
  ['街头卖艺', '??', 'bbb', 1, 3, 0, 'horse takeGreen'],
  ['绝美风景', '?', 'ggb', 0, 2, 2, 'always party'],
  ['村庄舞会', '???', 'bbbg', 1, 3, 0, 'always red'],
  ['力量药水', '??', 'gggb', 1, 2, 1, 'always red'],
  ['荒野篝火', '?', 'rrbg', 0, 4, 1, 'horse clover swap'],
  ['水车奇遇', '?', 'ggb', 0, 2, 0, 'cart extend clover'],
  ['空中来客', '?', 'rrrr', 0, 3, 0, 'bird clover extend'],
  ['塔楼钟声', '1', 'bbr', 0, 3, 0, 'corner draw'],
  ['夜渡', '?', 'bbg', 0, 2, 1, 'other clover'],
  ['迷雾灯塔', '0', 'grr', 0, 3, 0, 'always shelf'],
  ['小镇集市', '?', 'bbrg', 0, 3, 0, 'cart pass'],
  ['炉边传说', '??', 'bbr', 0, 2, 1, 'always blue'],
  ['密林蛛网', '2', 'ggr', 0, 3, 0, 'bird pass'],
  ['葡萄酒节', '?', 'bbr', 0, 2, 0, 'blue clover'],
  ['失落的帽子', '?', 'grb', 0, 2, 1, 'walk extend'],
  ['林间茶话', '1?', 'gbb', 1, 3, 1, 'always party'],
  ['精灵小径', '?', 'ggg', 0, 2, 0, 'corner pick'],
  ['追逐流星', '3', 'rrb', 0, 3, 0, 'bird swap'],
  ['超级甜菜', '???', 'rrrb', 1, 3, 0, 'always green'],
  ['黄金鱼', '1', 'ggggb', 0, 5, 1, 'complete clover'],
  ['冬日储备', '2', 'bbbrg', 1, 7, 1],
  ['最高的山', '0', 'gggrr', 1, 4, 1, 'compass draw'],
  ['深渊探险', '3??', 'ggggb', 1, 6, 0, 'star draw'],
  ['魔法之花', '0?', 'rrrgg', 0, 5, 0, 'green clover'],
  ['古堡禁曲', '1?', 'bbbrr', 1, 5, 0, 'notes draw'],
  ['龙穴大盗', '3?', 'rrrgg', 1, 5, 0, 'sword draw'],
  ['空中花园', '1', 'gggb', 0, 4, 1, 'always gold'],
  ['剑与王冠', '1?', 'rrrbb', 1, 6, 0, 'red clover'],
  ['森林契约', '2?', 'gggb', 0, 4, 1, 'always green'],
  ['船长的遗愿', '0?', 'bbgg', 1, 4, 0, 'horse pass'],
  ['迷宫尽头', '??', 'rrrbb', 0, 5, 1, 'other pick'],
  ['破晓决斗', '3', 'rrrr', 1, 5, 0, 'always red'],
  ['巨人之门', '02', 'rrrbg', 2, 8, 1],
  ['回乡之路', '0??', 'ggbb', 1, 5, 0, 'always blue'],
  ['雪原狼群', '22', 'gggrr', 1, 7, 2],
  ['月桂加冕', '1??', 'bbbgr', 2, 8, 0],
].map(([name, party, price, retire, vp, clovers, spec = ''], art) => {
  const [trigger, ...effects] = spec.split(' ')
  const improvement =
    (trigger && trigger !== 'always' ? triggers[trigger] + '时，' : '') +
    effects.map((k) => EFFECT[k]).join('，')
  const needs = [...party].map((x) => types[x] || 'any'),
    cost = [...price].map((x) => colors['rbg'.indexOf(x)])
  return {
    id: 'a' + art,
    kind: 'adventure',
    art,
    name,
    level: art < 20 ? 1 : 2,
    needs,
    retire,
    vp,
    clovers,
    cost,
    trigger,
    effects,
    improvement,
    desc: [vp + ' 分', clovers ? '幸运草 +' + clovers : '', improvement].filter(Boolean).join(' · '),
  }
})
export const QUESTS = [
  ...types,
  'star',
  'sword',
  'notes',
  'compass',
  'reward',
  'transport',
  'high',
  'discount',
].map((goal, art) => {
  const letter = 'ABC'[Math.floor(art / 4)]
  const name =
    letter === 'A'
      ? WORDS[goal] + '同伴'
      : letter === 'B'
        ? WORDS[goal] + '印记'
        : ['幸运草奖励', '出行改进', '二级冒险', '折扣改进'][art - 8]
  const desc =
    letter === 'C'
      ? '统计有' + name + '标记的已完成冒险，报名得 1 幸运草'
      : '统计在队及退休的' + (letter === 'A' ? name : '拥有' + name + '的同伴')
  return { id: 'q' + art, kind: 'quest', letter, art, name, desc, goal, cost: [], signers: [] }
})
export const JOURNEYS = [
  ['葡萄园小道', 1, 5, 15],
  ['环村漫步', 12, 15, 21],
  ['顺流而下', 4, 13, 22, 'draw'],
  ['渡河', 5, 12, 19, 'draw'],
  ['雪岭驿道', 0, 2, 9, 'clover'],
  ['晚钟之路', 7, 14, 23],
  ['巨石阵', 6, 12, 18],
  ['星光夜市', 1, 13, 20, 'draw'],
  ['小麦溪谷', 9, 11, 18, 'clover'],
  ['风车故乡', 8, 12, 16],
  ['鹭鸶沼泽', 0, 7, 20, 'draw'],
  ['琥珀大道', 3, 10, 21],
  ['归雁沙洲', 5, 14, 17, 'clover'],
  ['冬青牧场', 6, 17, 24],
  ['旧矿场', 2, 10, 22, 'draw'],
  ['黑松林', 4, 11, 23],
  ['晨曦河岸', 3, 8, 16, 'clover'],
  ['玫瑰花径', 7, 15, 19],
].map(([name, a, b, c, reward], art) => ({
  id: 'j' + art,
  kind: 'journey',
  art,
  name,
  spots: [a, b, c],
  vp: reward ? 2 : 3,
  clovers: reward === 'clover' ? 1 : 0,
  draw: reward === 'draw' ? 1 : 0,
  desc: reward ? '2 分 · ' + EFFECT[reward] : '3 分',
}))
// dx,dy in order of priority, relative to the current figure, never rotated.
export const SOLO = [
  ['林鸮', 1, '', [1, 0], [-1, 0]],
  ['山风', 1, '', [0, 1], [0, -1]],
  ['晨雾', -1, '', [1, -1], [-1, -1], [0, 1]],
  ['西行', 1, '', [-2, 0], [2, 0]],
  ['雪松', -1, 'clover', [0, -2], [0, 2]],
  ['牧野', 1, '', [-1, 0], [1, 0]],
  ['南翔', -1, 'clover', [-1, 1], [1, 1], [0, -1]],
  ['北归', -1, '', [1, -1], [-1, -1], [0, 1]],
  ['盘旋', 1, '', [2, 0], [-2, 0]],
  ['月影', -1, 'draw', [0, 2], [0, -2]],
  ['掠水', 1, 'draw', [-1, 1], [-1, -1], [1, 0]],
  ['长空', -1, 'clover', [2, 0], [-2, 0]],
].map(([name, arrow, reward, ...offsets], art) => ({
  id: 's' + art,
  kind: 'solo',
  art,
  name,
  letter: 'ABCD'[Math.floor(art / 3)],
  arrow,
  reward,
  offsets,
  desc: (EFFECT[reward] || '无额外奖励') + ' · ' + (arrow > 0 ? '从左到右' : '从右到左'),
}))
