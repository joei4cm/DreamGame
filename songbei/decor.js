import { homeRoom, decorate, themes } from './living.js'
import { overlap, walker } from './life.js'
import { safe, married } from './family.js'
import { residents } from './residents.js'

export const catalogue = [
  ['君子兰', 3, '一盆橘红的花，窗台边终于有了春天。'],
  ['落地灯', 5, '米黄布罩，夜里给屋里添一圈暖光。'],
  ['书架', 8, '摆满连环画的小木架。'],
  ['金鱼缸', 9, '一对红金鱼，在水草间来回游动。'],
  ['小电视', 12, '木壳电视，玻璃屏上播着晚间节目。'],
  ['积木箱', 4, '装满彩色木头，小火车正要出发。'],
]
export const spots = [
  ['窗边', -2.7, -1.85],
  ['左墙', -3.55, 2.82],
  ['右墙', 3.55, 2.82],
]
const item = (s, i) => ({
  kind: catalogue[i][0],
  x: spots[s][1],
  z: spots[s][2],
  w: 0.66,
  l: 0.49,
  angle: 0,
})
export function layout(g, base) {
  if (!homeRoom(g)) return base
  const d = g.block.rooms[g.block.home]
  if (!d) return base
  const objects = base.objects.map((o, i) =>
    d.flip && (i === 1 || i === 2) ? { ...o, x: -o.x } : o,
  )
  for (const [s, i] of Object.entries(d.slots)) objects.push(item(s, i))
  return { ...base, objects }
}
export function occupants(g) {
  if (!homeRoom(g) || !married(g)) return []
  const f = g.block.family
  const result = [{ x: -0.93, z: -0.9, r: 0.38, id: f.id, name: residents[f.id].name }]
  if (f.child) result.push({ x: 0.86, z: 0.46, r: 0.31, name: f.child.name, child: true })
  return result
}
export function arrange(g, slot, id) {
  if (!homeRoom(g) || !safe(g) || !Number.isInteger(slot) || !spots[slot]) return false
  const b = g.block,
    d = (b.rooms[b.home] ??= { slots: {}, owned: [] })
  if (id === null) {
    delete d.slots[slot]
    return true
  }
  if (!Number.isInteger(id) || !catalogue[id] || overlap(walker(g.inside), item(slot, id)))
    return false
  if (!d.owned.includes(id)) {
    const price = catalogue[id][1]
    if (g.cash < price) return false
    g.cash -= price
    d.owned.push(id)
  }
  for (const key of Object.keys(d.slots)) if (d.slots[key] === id) delete d.slots[key]
  d.slots[slot] = id
  return true
}
export function workshop(g, show, message, back) {
  if (!homeRoom(g) || !safe(g)) return
  const b = g.block,
    d = (b.rooms[b.home] ??= { slots: {}, owned: [] })
  const done = ['看看家', () => message('按互动回到家里菜单。')]
  function open() {
    const list = spots.map(([label], i) => [
      label + '　' + (catalogue[d.slots[i]]?.[0] || '空位'),
      () => place(i),
    ])
    show(
      '装修布置 · ' + g.cash + ' 元',
      '家具随时可以挪动、收起。每套房各自保存，买过的家具再摆免费。',
      [
        ...list,
        [
          '对调床和沙发 · ' + (d.flip ? '床在左' : '床在右'),
          () => {
            d.flip = !d.flip
            open()
          },
        ],
        ...(b.owned.includes(b.home)
          ? [
              [
                '墙面与地毯 · ' + themes[b.decor[b.home] || 0],
                () =>
                  show(
                    '换一套软装',
                    '两套房分别保留。',
                    themes
                      .map((v, i) => [
                        v,
                        () => {
                          decorate(g, i)
                          open()
                        },
                      ])
                      .concat([['返回', open]]),
                  ),
              ],
            ]
          : []),
        done,
        back,
      ],
    )
  }
  function place(i) {
    show(spots[i][0] + ' · 摆什么？', '原来的物品会收进柜里。', [
      ...catalogue.map(([name, price, line], j) => [
        name + (d.owned.includes(j) ? ' · 已有' : ' · ' + price + ' 元'),
        () =>
          show(
            name,
            line + '\n放在' + spots[i][0] + '，花费 ' + (d.owned.includes(j) ? 0 : price) + ' 元。',
            [
              [
                '确认摆放',
                () => {
                  if (arrange(g, i, j)) open()
                  else
                    show(
                      '没能摆下',
                      g.cash < price && !d.owned.includes(j)
                        ? '钱不够，先去码头打个短工吧。'
                        : '你正站在这里，请先往地毯中间走。',
                      [done, ['返回', open]],
                    )
                },
              ],
              ['再挑挑', () => place(i)],
            ],
          ),
      ]),
      [
        '收起家具',
        () => {
          arrange(g, i, null)
          open()
        },
      ],
      ['返回', open],
    ])
  }
  open()
}
