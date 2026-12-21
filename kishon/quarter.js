import { frontierOnly } from './frontier.js'
import { workshop } from './workshop.js'
import { troop, clamp } from './battle.js'
import { icon } from './effects.js'
import { projects, structures, invest, cancel, valid, income, capacity } from './strategy.js'

const el = (id) => document.getElementById(id)
const compact = () => innerWidth < 900 || innerHeight < 600
const hints = {
  stable: '需要兵营。建成后可训练战车。',
  storehouse: '辎重就近交货，缩短运输路线。',
  barracks: '解锁重装、弓手和战车。每座加快征募 32%，最多两座。',
  tower: '自动射击附近敌军，建在高处能射得更远。最多三座。',
}
const name = (k) => structures[k] || troop[k].name
const path = (d, fill) => '<svg viewBox="0 0 24 24" fill="' + fill + '"><path d="' + d + '"/></svg>'
const grain = path(
  'M11 9Q6 5 12 0Q18 5 13 9V20H11Z M10 14Q3 14 3 6Q10 7 10 14 M14 14Q21 14 21 6Q14 7 14 14 M11 21Q2 20 2 13Q10 14 11 21 M13 21Q21 20 22 13Q14 14 13 21',
  '#ffcf78',
)
const wood = path('M12 0 5 9H8L3 15H7L2 20H10V24H14V20H22L17 15H21L16 9H19Z', '#9ec09a')
const army = path('M12 2 22 6V13Q21 20 12 24Q3 20 2 13V6Z', '#b2cee1')
const tent = path('M11 0H13V3L23 18 12 15 1 18 11 3ZM3 19 11 17 6 23H3ZM21 19 13 17 18 23H21Z', '#ffe296')
const tower = path('M2 1H6V5H10V1H14V5H18V1H22V8L19 11V23H14V17H10V23H5V11L2 8Z', '#ffe296')
export function quarter(onSay, redraw, selected) {
  let g,
    place,
    revision,
    help = ''
  const refresh = workshop(
    () => g,
    selected,
    onSay,
    () => {
      redraw()
      update(g.units.filter((u) => u.hp && u.s === g.side).length)
    },
  )
  function open(on) {
    el('quarter').hidden = !on
    el('base').setAttribute('aria-expanded', on)
    if (on) place = null
    if (compact() && on) el('atlas').hidden = true
    redraw()
  }
  const hint = () => {
    el('directions').textContent =
      help ||
      (g.frontier
        ? '选辎重再点田庄或林场，送回大营或粮仓后入账。'
        : '派兵独占田庄或林场 4 秒增加收入。点队列退还未用物资。')
  }
  function reset(game) {
    g = game
    el('workTip').textContent = ''
    place = null
    revision = g.stores[g.side].revision
    help = ''
    hint()
    el('atlas').hidden = compact() || innerWidth < 1030
    for (const b of el('plans').children) b.hidden = !g.frontier && frontierOnly.includes(b.dataset.key)
    el('quick').hidden = !g.frontier
    open(false)
  }
  function target(kind) {
    open(false)
    place = kind
    onSay(kind === 'point' ? '点地图设新兵集结点' : '在我营或我军附近点地建造' + name(kind), 5)
  }
  function build(p) {
    if (!place) return false
    if (place === 'point') {
      g.stores[g.side].point = { x: clamp(p.x, -35, 35), z: clamp(p.z, -19, 19) }
      onSay('新兵将向此处集结')
    } else {
      const reason = invest(g, g.side, place, p)
      if (reason) {
        onSay(reason + ' · 重选或点营务取消')
        return true
      }
      onSay(name(place) + '开工 · ' + projects[place][2] + ' 秒')
    }
    place = null
    redraw()
    return true
  }
  el('base').onclick = el('orders').onclick = () => {
    if (place) {
      place = null
      onSay('已取消选址')
    } else open(el('quarter').hidden)
  }
  el('back').onclick = () => open(false)
  el('rendezvous').onclick = () => target('point')
  for (const [k, [food, lumber, seconds]] of Object.entries(projects)) {
    const b = document.createElement('button')
    b.dataset.key = k
    b.innerHTML =
      (k === 'tower' ? tower : k === 'barracks' ? tent : icon(k)) +
      name(k) +
      '<small>' +
      food +
      ' 粮 ' +
      lumber +
      ' 木</small>'
    const tip = (hints[k] || troop[k].tip) + ' · ' + seconds + ' 秒'
    b.title = tip
    b.onpointerenter = () => {
      help = (valid(g, g.side, k) || '') + ' ' + tip
      hint()
    }
    b.onclick = () => {
      const reason = valid(g, g.side, k)
      if (reason) {
        if (el('quarter').hidden) onSay(reason)
        help = reason + ' · ' + tip
        hint()
        return
      }
      if (structures[k]) {
        target(k)
        return
      }
      invest(g, g.side, k)
      if (el('quarter').hidden) onSay(name(k) + '已加入征募队列。')
      help = name(k) + '已加入征募队列。' + troop[k].tip
      hint()
      redraw()
    }
    el('plans').appendChild(b)
  }
  for (const key of ['barracks', 'tower', 'spear', 'bow', 'carrier', 'storehouse']) {
    const src = el('plans').querySelector('[data-key="' + key + '"]')
    const b = src.cloneNode(true)
    b.removeAttribute('data-key')
    b.dataset.quick = key
    b.onclick = src.onclick
    el('builds').appendChild(b)
  }
  function update(n) {
    const a = g.stores[g.side],
      q = a.queue
    if (a.revision !== revision) {
      revision = a.revision
      if (!place) onSay(a.report, 2)
    }
    const text = grain + Math.floor(a.food) + wood + Math.floor(a.wood) + army + n + '/' + capacity(g)
    if (text !== el('flow').dataset.text) {
      el('flow').dataset.text = text
      el('flow').innerHTML = text
    }
    const left = (item) => name(item.kind) + ' ' + Math.ceil(item.left)
    el('orders').hidden = !q.length
    if (q.length) el('orders').textContent = left(q[0])
    el('base').textContent = place ? '取消' : q.length && compact() ? '征 ' + q.length : '营务'
    if (g.frontier) {
      for (const b of el('builds').children)
        b.toggleAttribute('data-lock', !!valid(g, g.side, b.dataset.quick))
      for (const [id, kind] of [
        ['harvestFood', 'farm'],
        ['harvestWood', 'timber'],
      ]) {
        const count = g.units.filter(
          (u) => u.hp && u.s === g.side && g.sites[u.resource]?.kind === kind,
        ).length
        el(id).dataset.count = count
      }
    }
    if (el('quarter').hidden) return
    refresh()
    const [f, w] = income(g, g.side)
    el('yield').textContent =
      '每秒　粮 +' + f.toFixed(2) + '　木 +' + w.toFixed(2) + '　｜　' + q.length + '/4'
    for (const b of el('plans').children) b.toggleAttribute('data-lock', !!valid(g, g.side, b.dataset.key))
    if (el('queue').children.length !== q.length) {
      el('queue').replaceChildren()
      q.forEach((item, i) => {
        const b = document.createElement('button')
        b.title = '取消征募'
        b.onclick = () => {
          cancel(g, g.side, i)
          help = '已退还未用物资'
          hint()
          redraw()
        }
        el('queue').appendChild(b)
      })
    }
    q.forEach((item, i) => {
      const b = el('queue').children[i]
      b.textContent = left(item) + ' ×'
      b.style.background =
        'linear-gradient(90deg,#564329 ' + (1 - item.left / item.total) * 100 + '%,#101b27 0%)'
    })
  }
  return {
    open,
    reset,
    update,
    build,
    cancel: () => {
      place = null
      open(false)
    },
    get project() {
      return place
    },
    get placing() {
      return !!place
    },
  }
}
