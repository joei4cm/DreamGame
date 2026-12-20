// v12 pp. 15–16. Board IDs follow the UI, not the die. The western
// street is the seventh stop, reachable when a roll hits an occupied space.
import { tuning, areas } from './balance.js'

export const clockwise = [0, 1, 3, 6, 5, 4, 2]
const next = (r) => clockwise[(clockwise.indexOf(r) + 1) % 7]
const here = (g, r) => g.board[r].find((m) => m?.owner === 1)
const sum = (a) => a.reduce((s, n) => s + n, 0)
const option = (action, label) => ({ action, label, detail: 'Alfama', weight: 1 })

export function setupAlfama(g, roll = () => 1 + Math.floor(Math.random() * 6)) {
  const p = g.ps[1]
  p.money = p.book.opening = 0
  const dice = []
  for (let id = 0; id < 3; id++) {
    const face = roll()
    dice.push(face)
    let r = clockwise[face - 1]
    while (here(g, r)) r = next(r)
    g.board[r][0] = { id, role: 'worker', owner: 1 }
  }
  g.alfama = { dice, anchor: 2, mirror: false }
}

function bestIndex(list, eligible) {
  let best = -1
  list.forEach((m, i) => {
    if (eligible(m) && (best === -1 || m.fame > list[best].fame)) best = i
  })
  return best
}

export function alfamaAction(g, r) {
  const p = g.ps[1]
  if (r >= 7) return option(['autoClose'], '关店')
  if (r === 4) {
    const top = g.deck[0]
    if (top && sum(p.notes) >= top.need.length)
      return option(['write'], '谱写 ' + top.name + ' · +' + top.points + ' 分')
    if (g.stock.some((n) => n > 0)) return option(['wild'], '取万能音符')
    return
  }
  const a = r >= 5 ? r - 5 : r % 2
  const sides = [a, a + 1]
  if (r < 2) {
    for (const i of sides) {
      if (p.band[i]) continue
      const j = bestIndex(g.market[i], (m) => m.fame < 6)
      if (j >= 0) return option(['hire', i, j], g.market[i][j].name + ' · 万能音符')
    }
  } else if (r < 4) {
    const table = p.tables.length
    if (table >= (p.track >= 5 ? 3 : 2)) return
    const size = (i) => g.street[i].people.length
    const group = sides.sort((a, b) => size(b) - size(a) || Math.abs(a - 1) - Math.abs(b - 1))[0]
    if (!size(group)) return
    const priority = [0, 2, 1]
    const people = [...g.street[group].people]
      .sort((a, b) => priority[a] - priority[b])
      .slice(0, tuning.tables[table])
    return option(['seat', group, table, ...people.sort()], people.length + ' 位入座')
  } else {
    const i = bestIndex(
      p.band,
      (m) =>
        m &&
        sides.includes(m.type) &&
        p.track < 8 &&
        sum(g.ads[m.type]) < tuning.billboardSlots &&
        m.fame >= 2 &&
        m.fame > (g.bill[m.type]?.fame || 0),
    )
    if (i >= 0) return option(['post', i], p.band[i].name)
    for (const t of sides) {
      const m = g.bill[t]
      if (m && !p.band[t] && m.fame < 6) return option(['sign', t], '签约 ' + m.name + ' · 万能音符')
    }
  }
}

export function alfamaMove(g) {
  const { anchor, mirror } = g.alfama
  if (mirror) return { ...option(['autoClose'], '跟随玩家关店'), worker: null }
  let r = next(anchor),
    worker = here(g, 8)
  if (!worker) {
    while (!here(g, r)) r = next(r)
    worker = here(g, r)
    r = next(r)
  }
  for (let i = 0; i < 7; i++, r = next(r)) {
    if (!here(g, r) && alfamaAction(g, r)) return { ...option(['place', r], areas[r]), worker }
  }
  return { ...option(['place', 8], '关店'), worker }
}
