import { create, moves, act, finish } from './rules.js'

// 每步只展示正式规则允许的目标和付费方式。暂存区选中与落子是两个操作。
export const steps = [
  {
    cell: 18,
    move: { op: 'start', i: 18 },
    name: '建立庄园',
    tip: '点中央城堡作为起点。接下来要用船取货，赚到建塔的钱。',
  },
  {
    target: 't0-0',
    move: { op: 'get', h: 0, i: 0, j: 0 },
    name: '拿一艘船',
    tip: '每轮有两颗骰子。点 1 号仓库的船，确认用 1 点拿取。',
  },
  { target: 'slot0', name: '准备放船', tip: '船已进暂存区。点选这艘船，用另一颗骰子放置。' },
  {
    cell: 19,
    move: { op: 'place', i: 19, s: 0, j: 1 },
    name: '开辟航道',
    tip: '点城堡旁的蓝色 5 点格。放置要同色、相邻，骰点也要匹配。',
  },
  {
    target: 'port0',
    move: { op: 'load', h: 0 },
    name: '到港取货',
    tip: '船能从任意港口免费取货。点 1 号港，收下这件 4 号货物。',
  },
  {
    target: 'end',
    name: '结束首轮',
    tip: '货仓最多放三种货物，同号可叠加。结束回合，教学会快进对手行动。',
  },
  {
    target: 'sell4',
    move: { op: 'sell', i: 4, j: 0 },
    name: '用工人改点',
    tip: '点货仓的 4 号货物。花 1 名工人把 3 点调到 4 点，一次卖光。',
  },
  {
    target: 'work',
    move: { op: 'work', j: 1 },
    name: '招募工人',
    tip: '卖货赚了 6 分和 1 枚银币。点「领工人」，任意骰可换 2 名工人。',
  },
  {
    target: 't6-0',
    move: { op: 'buy', h: 6, i: 0 },
    name: '逛黑市',
    tip: '点黑市的瞭望塔。花 2 枚银币购买，不用骰子，每回合限一次。',
  },
  { target: 'end', name: '留待下轮', tip: '暂存区能留三块板块。点「结束回合」，下轮再建塔。' },
  { target: 'slot0', name: '选中瞭望塔', tip: '点暂存区的瞭望塔。找一找城堡旁只有一格的米色城镇。' },
  {
    cell: 11,
    move: { op: 'place', i: 11, s: 0, j: 0 },
    name: '完成城镇',
    tip: '点金边的 3 点格建塔。铺满这片城镇，还能拿到区域分和阶段奖励。',
  },
]
export function practiceGame() {
  const g = create()
  g.players[0].dice = [1, 5]
  g.players[0].cargo = [0, 0, 0, 1, 2, 0, 0]
  g.ports[g.white - 1][g.delivery]--
  g.white = 1
  g.delivery = 4
  g.ports[0][4]++
  g.supply[0] = [{ k: 2 }, { k: 1 }]
  g.supply[6] = [{ k: 4, v: 1 }, { k: 3, v: 2, n: 3 }, { k: 0 }, { k: 4, v: 6 }]
  return g
}
export function practiceOptions(g, index) {
  // 选中暂存板块时也需要下一步的合法落点。
  const step = steps[index]
  const move = step?.target === 'slot0' ? steps[index + 1].move : step?.move
  return move
    ? moves(g).filter((m) => Object.entries(move).every(([key, value]) => m[key] === value))
    : []
}
export function practiceNextRound(g) {
  finish(g)
  // 对手练习招募，保留教学用的板块与先手顺序。
  for (let i = 0; i < 2; i++)
    act(
      g,
      moves(g).find((m) => m.op === 'work'),
    )
  finish(g)
  g.players[0].dice = g.round === 1 ? [3, 6] : [3, 1]
}
