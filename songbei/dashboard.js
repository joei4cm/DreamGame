import { openKit } from './kitPanel.js'
import { belt, applyGear, circuits } from './garage.js'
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
export function dashboard(
  g,
  {
    popup,
    dlg,
    message,
    navigate,
    stop,
    refreshRoom,
    radio,
    persist,
    engine,
    nightShift,
    film,
    echo,
    thread,
    streetJobs,
  },
) {
  const here = storefront(g)
  const canBuy = () => !g.heat && here && business(g, here).open && !(g.tills?.[here.key] > g.minutes)
  const use = (id) => {
    const text = applyGear(g, id)
    persist()
    return text
  }
  const quick = (number) => use(belt(g)[number - 1])
  function bag(trade = false) {
    stop()
    openKit(g, {
      popup,
      dlg,
      here,
      trade: trade && canBuy(),
      canBuy,
      stores,
      counter,
      hub,
      persist,
      partsRoute: () => navigate(buildings.find((b) => b.id === 3).approach),
      giveBack: () => message(dropLoot(g)),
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
        ['两声短铃', thread],
        ['空号来电', echo],
        ['静音的夜班', nightShift],
        ['底片上的第九人', film],
        ['传呼台 · 城外来信', streetJobs],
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
  return { counter, bag, stores, hub, use, quick }
}
