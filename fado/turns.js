import { house } from './balance.js'
import { starCount, title } from './rules.js'
import { printed } from './pieces.js'

export function order(g) {
  const ids = g.ps.map((_, i) => (g.first + i) % g.ps.length)
  const position = g.over ? ids.length : ids.indexOf(g.turn)
  const final = starCount(g) >= 3
  const next = g.over || (final && position === ids.length - 1) ? null : ids[(position + 1) % ids.length]
  return { ids, position, next, final }
}
export function currentStep(g) {
  if (g.over) return '终局计分'
  const name = house(g, g.actor)
  const step = {
    place: '选地点',
    source: '调员工',
    assistant: '留助手',
    decision: '选挤出位',
    reward: '领奖励',
    action: g.hired ? '继续雇用' : '在' + title(g.destination ?? 0) + '选择行动',
    applause: '分掌声',
    renew: '续约或解聘',
    peak: '决定去留',
    return: '送回评论家',
  }[g.phase]
  return name + ' · ' + step
}
export function banner(g) {
  const { position, final, next } = order(g)
  const owner = house(g, g.turn),
    interrupt = g.turn !== g.actor
  const after = next === null ? '结束计分' : (next === g.first ? '下轮 ' : '下一位 ') + house(g, next)
  return (
    '<button class="round-tab" data-do="log" aria-live="polite"><b>第 ' +
    g.round +
    ' 轮' +
    (final ? ' · 末轮' : '') +
    '　' +
    (g.over ? '已结束' : position + 1 + ' / ' + g.ps.length) +
    '</b><span>' +
    ('★'.repeat(starCount(g)) + '☆'.repeat(5 - starCount(g))) +
    '</span><small>' +
    (g.over
      ? '终局计分'
      : interrupt
        ? owner + '回合 · ' + currentStep(g)
        : owner + '的回合　→ ' + after) +
    '</small></button>'
  )
}
export function timeline(g, name) {
  const { ids, position, next, final } = order(g)
  const closing = ['applause', 'renew', 'return'].includes(g.phase) || g.destination >= 7
  const interrupt = g.turn !== g.actor
  const intro = g.over
    ? '本轮已完成，进入终局计分。'
    : (interrupt
        ? house(g, g.turn) +
          '的回合中，' +
          house(g, g.actor) +
          '先处理挤出，随后由' +
          house(g, g.turn) +
          '继续。'
        : currentStep(g) + '。') +
      (next === null
        ? '本回合结束后计分。'
        : '下一位是' + (next === g.first ? '下轮先手' : '') + house(g, next) + '。')
  const rows = ids
    .map(
      (id, i) =>
        '<li class="' +
        (i === position ? 'here' : '') +
        '"><b>' +
        name(id) +
        '</b><span>' +
        (i === position ? '本回合' : i < position ? '已完成' : '待行动') +
        (id === g.actor && !g.over ? ' · 正在操作' : '') +
        '</span></li>',
    )
    .join('')
  let last,
    log = ''
  for (const turn of [...(g.history || [])].reverse()) {
    if (last !== turn.round) {
      if (last) log += '</details>'
      last = turn.round
      log += '<details ' + (last >= g.round - 1 ? 'open' : '') + '><summary>第 ' + last + ' 轮</summary>'
    }
    log +=
      '<h4>' +
      name(turn.id) +
      ' 的回合</h4>' +
      turn.steps
        .map(
          ([id, what]) =>
            '<p>' + (id === turn.id ? '' : '挤出 · ' + house(g, id) + ' · ') + printed(what) + '</p>',
        )
        .join('')
  }
  return (
    '<section class="turnbook"><h3>第 ' +
    g.round +
    ' 轮' +
    (final ? ' · 末轮' : '') +
    '</h3><p>' +
    intro +
    '</p><ol>' +
    rows +
    '</ol><p>每轮每店行动一次。派出或调动员工 → 处理挤出 → 执行地点行动。拿到第三颗星时，打完本轮再计分。</p>' +
    (closing ? '<p>关店顺序为收餐费 → 分掌声 → 续约或解聘 → 审查 → 顾客离场。</p>' : '') +
    '<h3>逐轮记录</h3>' +
    (log ? log + '</details>' : '<p>派出第一名员工后开始记录。</p>') +
    '<details><summary>近期经营动态</summary>' +
    g.log.map((t) => '<p>' + printed(t) + '</p>').join('') +
    '</details></section>'
  )
}
