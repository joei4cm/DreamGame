import { streetBoard } from './streetStories.js'
import { stock, slots, owned, purchase, applyGear, circuits } from './garage.js'
import { isStore, offer, rob, dropLoot } from './heist.js'
import { business } from './clock.js'
import { buildings, doorway, pins } from './addresses.js'
import { dist, nearest } from './town.js'

export function storefront(g) {
  if (g.block.boat) return
  const b = g.inside
    ? buildings[g.inside.key]
    : (doorway(g) ?? buildings.find((b) => b.id >= 0 && b.id === nearest(g)))
  return isStore(b) ? b : null
}
export function dashboard(g, { popup, dlg, message, navigate, stop, refreshRoom, radio, persist, engine }) {
  const here = storefront(g)
  const canBuy = () => !g.heat && here && business(g, here).open && !(g.tills?.[here.key] > g.minutes)
  const use = (id) => {
    const text = applyGear(g, id)
    persist()
    return text
  }
  function bag(trade = false, tip = '') {
    stop()
    const sale = trade && canBuy()
    const ids = Object.keys(stock).filter((id) => (sale ? stock[id][2] : owned(g, id)))
    const gear = Object.entries(slots)
      .map(([slot, name]) => name + ' · ' + (stock[g.gear.wear[slot]]?.[0] || '—'))
      .join('　')
    popup(
      (sale ? here.name : '随身背包') + '　¥' + g.cash,
      gear +
        '\n' +
        (tip ||
          (sale ? '选购补给或改装件，回到背包装备。' : '点击物品使用或切换装备。同一栏只能装备一件。')),
      [
        ...ids.map((id) => [
          stock[id][0],
          () =>
            sale
              ? bag(true, purchase(g, id) ? '已买入' + stock[id][0] : '余额不足或已备齐')
              : bag(false, use(id)),
        ]),
        ...(g.patrol?.loot ? [['交回赃款 ¥' + g.patrol.loot, () => message(dropLoot(g))]] : []),
        ...(sale
          ? [['回背包装备', () => bag()]]
          : canBuy()
            ? [['购买补给和装备', () => bag(true)]]
            : !g.inside && !g.heat
              ? [['找营业中的店铺', stores]]
              : []),
        ...(!sale && here && !g.heat ? [['查看收银台 · 抢店', counter]] : []),
        ...(!sale && !g.inside ? [['街头活动与赛车', hub]] : []),
      ],
    )
    dlg.classList.add('inventory')
    const buttons = dlg.querySelectorAll('div button')
    ids.forEach((id, i) => {
      const [name, kind, price, hint, path] = stock[id],
        b = buttons[i]
      const wearing = g.gear.wear[kind] === id
      const badge = sale ? '¥' + price : wearing ? '已装备' : slots[kind] ? '装备' : '×' + owned(g, id)
      b.className = 'thing' + (wearing ? ' worn' : '')
      b.innerHTML =
        '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="' +
        path +
        '"/></svg><em>' +
        badge +
        '</em><strong>' +
        name +
        '</strong><span>' +
        hint +
        '</span>'
    })
  }
  function counter() {
    if (!here) return stores()
    const q = offer(g, here)
    const take = (big) => {
      stop()
      const text = rob(g, here, big)
      refreshRoom()
      engine()
      message(text)
    }
    popup(
      here.name + ' · 收银台',
      !q.available
        ? q.why
        : g.drive
          ? '先下车走到柜台旁。'
          : '抢店会立即报警。摆脱追捕才能留下赃款，目击者会记住你的选择。抓捕时会没收赃款并罚款。',
      [
        ...(canBuy() ? [['买东西 · 补给与改装', () => bag(true)]] : []),
        ...(q.available && !g.drive
          ? [
              ['抢店 · 取零钱 ¥' + q.small + '　' + '★'.repeat(q.level), () => take(false)],
              ['抢店 · 拿钱箱 ¥' + q.large + '　' + '★'.repeat(q.level + 1), () => take(true)],
            ]
          : []),
      ],
    )
  }
  function stores() {
    if (g.heat) return radio()
    if (g.inside) return message('出门后再选目的地')
    const available = buildings
      .filter((b) => offer(g, b).available)
      .sort((a, b) => dist(g, a.approach) - dist(g, b.approach))
    popup(
      '街头 · 营业店铺',
      '选店带路。到店按 F 下车，点「收银台」或按 X，可买东西或抢店。星级越高，出动的警力越多。',
      available.map((b) => [
        b.name + '　' + Math.round(dist(g, b.approach)) + ' 米　' + '★'.repeat(offer(g, b).level),
        () => navigate({ ...b.approach, counter: b.key }),
      ]),
    )
  }
  function hub() {
    if (g.heat) return radio()
    if (g.inside) return bag()
    if (g.block.boat) return message('先靠岸')
    if (g.circuit)
      return popup(
        '正在挑战 · ' + circuits[g.circuit.track][0],
        '手动驾驶通过金色路标，开到起点开始计时。',
        [
          [
            '放弃本场',
            () => {
              delete g.circuit
              message('已退赛')
            },
          ],
        ],
      )
    popup(
      '松北街头',
      '自由驾驶或跟着金标挑战计时赛。碰上警情、下车或超时会退赛。跑完三条线路，解锁红旗竞赛胎。',
      [
        ['传呼台 · 城外来信', () => streetBoard(g, { popup, message, navigate, stop })],
        ...(here ? [['这里的收银台 · ' + here.name, counter]] : []),
        ['商店 · 买装备或抢店', stores],
        ['随身背包 · 更换装备', () => bag()],
        ...circuits.map(([name, limit, prize], track) => [
          name +
            '　' +
            limit +
            ' 秒 · ¥' +
            prize +
            (g.gear.records[track] ? '　最佳 ' + g.gear.records[track].toFixed(2) : ''),
          () => {
            if (!g.drive || ['chase', 'act'].includes(g.duty?.phase))
              return message('先上车，结束值勤追踪再参赛')
            stop()
            g.circuit = { track, next: 0 }
            message('前往工农路口的金标处开始计时 · 手动驾驶')
          },
        ]),
        ['电台 · 求助与委托', radio],
      ],
    )
  }
  return { counter, bag, stores, hub, use }
}
