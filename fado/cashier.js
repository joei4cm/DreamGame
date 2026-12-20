import { printed, patrons, destination } from './pieces.js'
import { dinner, quote, price, fame } from './rules.js'
import { house } from './balance.js'
const signed = (n) => (n > 0 ? '+' + n : String(n).replace('-', '−'))
const line = (s, n) =>
  '<div class="charge"><span>' +
  printed(s) +
  '</span><b class="' +
  (n > 0 ? 'earned' : '') +
  '">' +
  signed(n) +
  ' 元</b></div>'
const cash = (n, className) =>
  '<span class="' +
  className +
  '" data-value="' +
  n +
  '" aria-hidden="true">' +
  (n ? '' : '空') +
  '</span>'
export function tray(g, id, slip) {
  const p = g.ps[id],
    { paid, rate, count, total } = dinner(g, p)
  const entry = p.book?.entries[0]
  const last = entry ? entry.title + ' ' + signed(entry.after - entry.before) : '开局资金'
  const attr = slip?.spent ? 'data-transfer="' + slip.spent + '"' : slip?.income ? 'data-drop' : ''
  return (
    '<button class="cashtray" ' +
    attr +
    ' data-do="book:' +
    id +
    '" aria-label="我的钱盘，现有 ' +
    p.money +
    ' 元，查看账簿">' +
    cash(p.money, 'cash-coins') +
    '<span class="balance"><small>我的钱盘</small><strong>' +
    p.money +
    ' <em>元</em></strong></span>' +
    '<span class="lastmoney"><small>最近一笔</small>' +
    last +
    '</span>' +
    '<span class="dues"><small>' +
    (paid ? '已收' : count + ' 客 × ' + rate + ' 元') +
    '</small>' +
    (paid ? '到账 ' : '待收 ') +
    '<b>' +
    total +
    '</b></span><span class="book-spine">账簿</span></button>'
  )
}
export function statement(g, id, me, fast) {
  const p = g.ps[id],
    b = p.book ?? { opening: p.money, earned: 0, spent: 0, entries: [] },
    meal = dinner(g, p)
  return (
    '<div class="tabs">' +
    g.ps
      .map(
        (q) =>
          '<button data-do="book:' +
          q.id +
          '" class="' +
          (q.id === id ? 'sel' : '') +
          '">' +
          house(g, q.id) +
          (q.id === me ? ' · 我' : '') +
          '</button>',
      )
      .join('') +
    '</div>' +
    '<div class="statement"><h3>现有 ' +
    p.money +
    ' 元　折算 ' +
    Math.floor(p.money / 5) +
    ' 声望</h3>' +
    '<p>期初 ' +
    b.opening +
    ' 元　收入 +' +
    b.earned +
    ' 元　支出 −' +
    b.spent +
    ' 元</p>' +
    '<p>每剩 5 元在终局得 1 分。' +
    (meal.paid ? '本次餐费已入账。' : '关店还可收 ' + meal.due + ' 元。') +
    '</p>' +
    (id === me
      ? '<button data-do="fast" class="speed">' +
        (fast ? '已开快速结算 · 点此恢复逐笔确认' : '逐笔确认收付款 · 点此开启快速结算') +
        '</button>'
      : '') +
    '<h3>收支流水</h3>' +
    (!p.book ? '<p>旧存档从本次余额开始记账。</p>' : '') +
    (b.entries.length
      ? b.entries
          .map(
            (r) =>
              '<details><summary>第 ' +
              r.round +
              ' 轮　' +
              r.title +
              '　<strong>' +
              signed(r.after - r.before) +
              ' 元</strong></summary>' +
              r.lines.map((l) => line(...l)).join('') +
              '<div class="charge">余额变化<b>' +
              r.before +
              ' → ' +
              r.after +
              ' 元</b></div></details>',
          )
          .join('')
      : '<p>还没有收支。先去市集雇乐手，或接客后关店收款。</p>') +
    '<p>保留最近 36 笔明细，累计收支包含更早的交易。</p></div>'
  )
}
export function invoice(deal, round) {
  const pay = deal.spent > 0,
    n = pay ? deal.spent : deal.income
  const hint = !n
    ? '本次没有餐费'
    : pay
      ? '将钱盘里的金币拖到这里，或点下方付款'
      : '将金币拖进我的钱盘，或点下方收款'
  return (
    '<div class="bill-top"><h2>' +
    deal.title +
    '</h2><button data-do="back">返回</button></div>' +
    '<div class="slip" ' +
    (pay ? 'data-drop' : '') +
    '><div class="serial">CASA DE FADO　 ·　 第 ' +
    round +
    ' 轮</div>' +
    deal.lines.map((l) => line(...l)).join('') +
    '<div class="charge subtotal">钱盘余额<b>' +
    deal.before +
    ' → ' +
    deal.after +
    ' 元</b></div>' +
    (n
      ? '<button class="coin-pad" data-do="settle" ' +
        (pay ? '' : 'data-transfer="' + n + '"') +
        '>' +
        cash(n, 'bill-coins') +
        '<strong>' +
        n +
        ' 元</strong></button>'
      : '') +
    '<small>' +
    hint +
    '</small></div>' +
    '<button class="commit" data-do="settle">' +
    (pay ? '支付 ' + n + ' 元' : n ? '收取 ' + n + ' 元' : '确认关店') +
    '</button>'
  )
}
export function budgetHelp(g) {
  const p = g.ps[g.actor]
  if (g.phase === 'place' && p.money < 2) {
    const { due } = dinner(g, p)
    return (
      '<div class="tip">' +
      (due
        ? '关店可收 ' + due + ' 元。若关店格有人，先把他调走。'
        : '雇乐手至少要 2 元。先上街接客，关店收餐费。') +
      '</div>'
    )
  }
  if (g.phase !== 'action' || g.destination >= 2) return ''
  const missing = g.market
    .slice(g.destination, g.destination + 2)
    .flat()
    .filter(
      (m) =>
        !p.band[m.type] && fame(m) < 6 && price(m) > p.money && (!m.id || !p.band.some((b) => b?.id)),
    )
    .sort((a, b) => price(a) - price(b))[0]
  return missing
    ? '<div class="tip">' +
        missing.name +
        ' 要 ' +
        price(missing) +
        ' 元，还差 ' +
        (price(missing) - p.money) +
        ' 元。待收餐费要关店后才能用。</div>'
    : ''
}
export function optionFace(g, action, label, detail) {
  const [k, r] = action
  label = printed(label)
  detail = printed(detail)
  if (k === 'seat') detail = patrons(action.slice(3)) + ' → ' + detail.split(' → ')[1]
  if (k === 'clap') detail = patrons(action.slice(2))
  if (k === 'place') {
    const sign = destination(r)
    const who = g.board[r][0]
    const mark = who ? '<i class="worker owner' + (g.ps[who.owner].color ?? who.owner) + '"></i>' : ''
    return (
      '<span class="medal">' +
      sign +
      '</span><b>' +
      label +
      '</b>' +
      mark +
      '<small>' +
      detail +
      '</small>'
    )
  }
  const deal = quote(g, action)
  if (!deal) return '<b>' + label + '</b><small>' + detail + '</small>'
  const value = deal.spent || deal.income
  const heading = ['bar', 'bonusNote', 'raise'].includes(k)
    ? label
    : k === 'critic'
      ? label.split(' · ')[0]
      : deal.title
  return (
    '<b>' +
    heading +
    '</b><small>' +
    detail +
    '</small><span class="tag ' +
    (deal.spent ? 'out' : 'in') +
    '">' +
    (value ? (deal.spent ? '付 ' : '收 ') + value + ' 元' : '0 元') +
    '</span>'
  )
}
