import { kits, leader, depot, equip, manufacture, invoke } from './command.js'
import { weatherAt } from './weather.js'
const el = (id) => document.getElementById(id)
const pictos = {
  balm: 'M9 2h6v7h7v6h-7v7H9v-7H2V9h7Z',
  shield: 'M12 1 22 5v5q0 8-10 13Q2 18 2 10V5Zm0 3v16q7-4 7-10V7Z',
  arrows: 'M22 2l-3 10-2-3L8 18v3l-6 1 1-6h3l9-9-3-2Z',
}
export function workshop(game, selected, notify, refresh) {
  const buttons = []
  let last = ''
  function change(message) {
    el('workTip').textContent = message
    notify(message)
    refresh()
  }
  const storage = () => depot(game().stores[game().side])
  el('talent').onclick = () => {
    const g = game()
    const { title, tip } = leader(g, g.side)
    if (invoke(g, g.side)) change(title + ' · ' + tip)
  }
  el('focusWork').onclick = () => {
    const a = storage()
    a.focus = a.focus === 1 ? -1 : a.focus + 1
    refresh()
  }
  for (const [k, [name, f, w, time, tip]] of Object.entries(kits)) {
    const entry = document.createElement('div')
    entry.innerHTML =
      '<button data-make="' +
      k +
      '"><svg viewBox="0 0 24 24"><path d="' +
      pictos[k] +
      '"/></svg>' +
      name +
      '<small>' +
      f +
      ' 粮 · ' +
      w +
      ' 木</small></button><button data-use="' +
      k +
      '"></button>'
    const [make, use] = entry.children
    make.title = tip + ' · ' + time + 's'
    use.title = tip
    make.onclick = () => {
      const g = game()
      change(manufacture(g, g.side, k) || name + ' · ' + tip)
    }
    use.onclick = () => {
      const g = game()
      change(equip(g, g.side, k, selected()) || name + ' · ' + tip)
    }
    el('craft').appendChild(entry)
    buttons.push({ k, make, use })
  }
  return () => {
    const g = game(),
      d = storage(),
      c = leader(g, g.side)
    const n = Math.ceil(Math.max(0, d.ready - g.time))
    const info = weatherAt(g).detail
    const key = JSON.stringify([
      g.chapter,
      g.side,
      d.focus,
      d.stock,
      d.job?.k,
      Math.ceil(d.job?.left),
      n,
      g.duel,
      info,
    ])
    if (last === key) return
    last = key
    el('forecast').textContent = info || ''
    el('focusWork').textContent = ['主伐木', '均衡', '主屯粮'][d.focus + 1]
    el('talent').textContent = c.name + ' · ' + c.title + (n ? ' ' + n + 's' : '')
    el('talent').disabled = !!n || g.duel
    el('talentTip').textContent = c.tip
    for (const { k, make, use } of buttons) {
      make.disabled = !!d.job || d.stock[k] >= 3 || g.duel
      use.disabled = !d.stock[k] || g.duel
      use.textContent = '使用 ×' + d.stock[k]
      const [name, f, w] = kits[k]
      make.lastChild.textContent =
        d.job?.k === k ? Math.ceil(d.job.left) + 's' : f + ' 粮 · ' + w + ' 木'
    }
  }
}
