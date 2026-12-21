import {
  stock,
  slots,
  owned,
  purchase,
  applyGear,
  belt,
  bindItem,
  recipes,
  benchBlock,
  assemble,
  salvage,
} from './garage.js'
import { illustration } from './kitArt.js'
import { rideName } from './vehicles.js'

const catalog = Object.keys(stock)
const sections = [
  ['all', '全部', () => true],
  ['body', '随身', (k) => ['weapon', 'coat', 'armor'].includes(k)],
  ['supplies', '补给', (k) => k === '补给' || k === 'material'],
  ['car', '车用', (k, id) => k === 'motor' || k === 'tires' || id === 'wrench'],
  ['clues', '物证', (k) => k === 'clue'],
]
const typeName = { ...slots, 补给: '补给', material: '材料', clue: '物证' }
const meter = (name, n, color) =>
  '<label style="--tint:' +
  color +
  '"><span>' +
  name +
  '</span><strong>' +
  Math.round(n) +
  '</strong><i style="--level:' +
  Math.max(0, Math.min(100, n)) +
  '%"></i></label>'
const btn = (id, html, attrs = '') =>
  '<button type="button" data-op="' + id + '" ' + attrs + '>' + html + '</button>'
const number = (n) => '<em>×' + n + '</em>'
const token = (id, q) => illustration(id, 's' + q)
function comparison(g, id) {
  const k = stock[id][1],
    wear = g.gear.wear[k]
  if (wear && wear !== id) return '替换　' + stock[wear][0] + ' · ' + stock[wear][3]
  if (k === 'weapon') return '弹匣　' + (g.arms?.clips[id] || 0) + '　·　备用　' + (g.arms?.reserve || 0)
  if (k === 'motor' || k === 'tires' || id === 'wrench')
    return rideName(g) + '　·　' + Math.round(g.condition) + '%'
  if (id === 'ammo') return '备用　' + (g.arms?.reserve || 0) + ' / 60'
  if (id === 'plates' || k === 'armor') return '护甲　' + (g.arms?.armor || 0) + ' / 100'
  if (id === 'kits') return '健康　' + Math.round(g.hp) + ' / 100'
  if (id === 'brew' && g.gear.rush > g.time) return '剩余　' + Math.ceil(g.gear.rush - g.time) + ' s'
  if (id === 'parts') return '修车铺或铸造车间每天领两件'
  return ''
}

// Keep the dialog open while changing selection. This freezes the game clock
// and keeps the grid scroll and the keyboard focus under the player's control.
export function openKit(
  g,
  { popup, dlg, here, trade, canBuy, stores, counter, hub, partsRoute, giveBack, persist },
) {
  let mode = trade ? 'shop' : 'bag',
    tab = 'all',
    selected,
    binding = false
  popup('随身背包', '', [])
  dlg.classList.add('kit')
  const root = document.createElement('div')
  root.className = 'kitPanel'
  dlg.querySelector('div').append(root)
  const title = dlg.querySelector('h2')
  function detail(id, shop, make) {
    if (!id) return '<div class="kitEmpty">暂无物品</div>'
    const [name, kind, price, hint] = stock[id],
      count = owned(g, id)
    let label = '',
      lock = false
    if (shop) {
      lock = g.cash < price || count >= (slots[kind] ? 1 : 9)
      label = lock ? (count >= (slots[kind] ? 1 : 9) ? '已备齐' : '余额不足') : '买入　¥' + price
    } else if (make) {
      label = benchBlock(g, id)
      lock = !!label
      label ||= '装配'
    } else if (slots[kind]) label = g.gear.wear[kind] === id ? '卸下' : '装备'
    else if (kind === '补给') label = '使用'
    const req = make
      ? Object.entries(recipes[id])
          .map(
            ([item, n]) =>
              '<span class="' +
              (owned(g, item) < n ? 'short' : '') +
              '">' +
              stock[item][0] +
              ' ' +
              owned(g, item) +
              '/' +
              n +
              '</span>',
          )
          .join('')
      : comparison(g, id)
    return (
      '<div class="kitBox"><div class="kitIcon">' +
      token(id, 'focus') +
      '</div><div class="kitNote"><span>' +
      typeName[kind] +
      '　·　持有 ' +
      count +
      '</span><strong>' +
      name +
      '</strong><label>' +
      hint +
      '</label><div class="kitReq">' +
      req +
      '</div></div></div>' +
      '<div class="kitActions">' +
      (label ? btn('apply', label, 'class="kiPrimary" ' + (lock ? 'disabled' : '')) : '') +
      (make
        ? !g.inside && !g.heat && !g.block.boat
          ? btn('partsRoute', '去修车铺领料')
          : btn('scrap', '领零件 +2')
        : !shop && label
          ? btn('bind', binding ? '取消' : '设置快捷键', 'aria-pressed="' + binding + '"')
          : !shop && kind === 'material'
            ? btn('bench', '打开工台')
            : '') +
      '</div>'
    )
  }
  function paint(tip = '', reset = false) {
    const shop = mode === 'shop',
      make = mode === 'bench'
    const all = make ? Object.keys(recipes) : catalog.filter((id) => (shop ? stock[id][2] : owned(g, id)))
    const active = sections.find((x) => x[0] === tab)
    const filter = (fn) => all.filter((id) => fn(stock[id][1], id))
    let ids = filter(active[2])
    if (!ids.length) {
      tab = 'all'
      ids = all
    }
    if (!ids.includes(selected)) selected = ids[0]
    title.textContent = shop ? here.name : make ? '随车工台' : '随身背包'
    const oldScroll = reset ? 0 : root.querySelector('.kitGrid')?.scrollTop || 0
    const tabs = make
      ? '<span>修车铺或铸造车间每天领两件</span>'
      : sections
          .filter((x) => filter(x[2]).length)
          .map(([k, n]) => btn('tab/' + k, n, 'aria-pressed="' + (tab === k) + '"'))
          .join('')
    const tiles = ids
      .map((id) => {
        const [name, kind, price] = stock[id],
          worn = g.gear.wear[kind] === id
        const badge = shop
          ? '<em>¥' + price + '</em>'
          : make
            ? benchBlock(g, id)
              ? ''
              : '<em>✓</em>'
            : worn
              ? '<em>✓</em>'
              : number(owned(g, id))
        return btn(
          'look/' + id,
          badge + token(id, id) + '<span>' + name + '</span>',
          'class="kiTile' + (worn ? ' kiWorn' : '') + '" aria-pressed="' + (id === selected) + '"',
        )
      })
      .join('')
    const gaps = '<span class="kitGap" aria-hidden="true">+</span>'.repeat((4 - (ids.length % 4)) % 4)
    const links = []
    if (shop || make) links.push(btn('bag', '回背包'))
    if (!make) links.push(btn('bench', '工台'))
    if (!shop) {
      if (canBuy()) links.push(btn('shop', '买补给'))
      else if (!g.inside && !g.heat) links.push(btn('stores', '找商铺'))
      if (here && !g.heat) links.push(btn('counter', '收银台'))
      if (!g.inside && !g.heat) links.push(btn('hub', '街头活动'))
    }
    if (g.patrol?.loot) links.push(btn('return', '交回赃款 ¥' + g.patrol.loot))
    const quick = belt(g)
      .map((id, i) =>
        btn(
          'quick/' + (i + 1),
          '<kbd>' +
            (i + 1) +
            '</kbd>' +
            token(id, 'q' + i) +
            '<span>' +
            stock[id][0] +
            '</span>' +
            number(owned(g, id)),
          'aria-label="' + stock[id][0] + '" ' + (!binding && !owned(g, id) ? 'disabled' : ''),
        ),
      )
      .join('')
    root.innerHTML =
      '<div class="kitReadout">' +
      meter('健康', g.hp, '#9fd7b5') +
      meter('护甲', g.gear.wear.armor ? g.arms?.armor || 0 : 0, '#7ebcd7') +
      meter('车况', g.condition, '#edaa5d') +
      '<strong>¥ ' +
      g.cash +
      '</strong></div>' +
      '<div class="kitTabs">' +
      tabs +
      '</div><div class="kitWork"><div class="kitGrid">' +
      tiles +
      gaps +
      '</div><div class="kitInspect">' +
      detail(selected, shop, make) +
      '</div></div>' +
      '<div class="kitTip" role="status">' +
      (tip ||
        (binding
          ? '选择下方快捷位'
          : shop
            ? '买入后回背包装备'
            : make
              ? rideName(g) + '　·　' + (benchBlock(g, selected) || '可装配')
              : '点快捷栏直接使用')) +
      '</div>' +
      '<div class="kitQuick' +
      (binding ? ' kiSet' : '') +
      '">' +
      quick +
      '</div><div class="kitLinks">' +
      links.join('') +
      '</div>'
    const grid = root.querySelector('.kitGrid')
    grid.scrollTop = oldScroll
    if (reset) {
      const active = grid.querySelector('[aria-pressed=true]')
      if (active) grid.scrollTop = active.offsetTop - 7
    }
  }
  function run(op) {
    const [kind, v] = op.split('/')
    if (kind === 'look') {
      selected = v
      binding = false
      return paint()
    }
    if (kind === 'tab') {
      tab = v
      binding = false
      return paint('', true)
    }
    if (kind === 'shop' || kind === 'bag' || kind === 'bench') {
      if (kind === 'shop' && !canBuy()) return
      mode = kind
      tab = 'all'
      binding = false
      return paint('', true)
    }
    const link = { stores, counter, hub, partsRoute, return: giveBack }[kind]
    if (link) {
      dlg.close()
      link()
      persist()
      return
    }
    if (kind === 'bind') {
      binding = !binding
      return paint()
    }
    let msg = ''
    if (kind === 'quick') {
      msg = binding
        ? bindItem(g, +v, selected)
          ? '快捷键 ' + v + ' · ' + stock[selected][0]
          : '暂无物品'
        : applyGear(g, belt(g)[+v - 1])
    } else if (kind === 'scrap') msg = salvage(g)
    else if (kind === 'apply' && selected) {
      const name = stock[selected][0]
      if (mode === 'shop') msg = canBuy() && purchase(g, selected) ? '已买入' + name : '余额不足或已备齐'
      else if (mode === 'bench') msg = assemble(g, selected) ? '已装配 · ' + name : benchBlock(g, selected)
      else msg = applyGear(g, selected)
    }
    persist()
    binding = false
    paint(msg)
  }
  // The game key handler is suspended while this modal is visible.
  function onKey(e) {
    if (!dlg.open || !root.isConnected || e.repeat || !/^[1-4]$/.test(e.key)) return
    e.preventDefault()
    run('quick/' + e.key)
  }
  window.addEventListener('keydown', onKey)
  function detach() {
    // A previous popup can dispatch its queued close after the bag is shown.
    if (dlg.open && root.isConnected) return
    window.removeEventListener('keydown', onKey)
    dlg.removeEventListener('close', detach)
  }
  dlg.addEventListener('close', detach)
  root.onclick = (e) => {
    const target = e.target.closest('button[data-op]')
    if (!target || target.disabled) return
    const op = target.dataset.op
    run(op)
    if (e.detail === 0) root.querySelector('[data-op="' + op + '"]')?.focus()
  }
  paint()
}
