// Tiny enamel signs share the same artwork on the map, on a dispatch and in the journal.
import { place, regions, tickets, regionColor } from './cities.js'
import { events, phase } from './rules.js'

const signs = {
  fire: [
    '#ac301c',
    '<path class="flicker" fill="#ff9744" d="M8 35Q2 28 11 14L14 21Q21 16 18 4Q31 11 30 23L35 17Q44 39 23 40Q14 41 8 35"/><path fill="#fff398" d="M15 34Q13 29 18 24L19 29L25 17Q36 35 24 39Q17 40 15 34"/>',
  ],
  storm: [
    '#354e95',
    '<path fill="#cdeaff" d="M9 24C2 22 4 13 11 13C15 1 30 3 32 13C43 11 43 24 35 24Z"/><path class="bolt" fill="#ffdb54" d="M21 17H31L24 26H30L15 41L20 29H14Z"/><path class="rain" stroke="#9befff" stroke-width="3" d="M11 27L8 34M36 26L33 33"/>',
  ],
  nuclear: [
    '#37312e',
    '<g class="rotor" fill="#ffda4a"><path d="M13 6L19 16Q22 14 25 16L31 6Q22 1 13 6M4 22H15L19 28L13 38Q4 33 4 22M29 22H40Q40 33 31 38L25 28Z"/><circle cx="22" cy="22" r="4"/></g>',
  ],
  plague: [
    '#66317f',
    '<g class="germ" stroke="#e9aff9" stroke-width="4" stroke-linecap="round"><path d="M6 22H38M22 6V38M11 11L33 33M11 33L33 11"/><circle cx="22" cy="22" r="11" fill="#b56fda"/></g><path fill="#572869" d="M16 15h5v5h-5zM25 19h4v5h-4zM18 25h6v4h-6z"/>',
  ],
  invasion: [
    '#306943',
    '<path class="germ" fill="#bde867" d="M8 36Q3 20 13 16L10 6L20 14L31 5L30 16Q42 20 34 36Z"/><path stroke="#214330" stroke-width="5" d="M16 21v6M26 21v6"/>',
  ],
  conflict: [
    '#923339',
    '<path stroke="#ffe7ac" stroke-width="5" d="M10 9L34 36M34 9L10 36"/><path stroke="#ff994a" stroke-width="4" d="M8 24L20 36M24 36L36 24"/>',
  ],
  protest: [
    '#b45336',
    '<path stroke="#ffce77" stroke-width="5" d="M21 22L24 40"/><path fill="#fff1c2" d="M4 11L36 5L40 25L8 30Z"/><path stroke="#a33c21" stroke-width="4" d="M15 15L31 12M16 21L26 19"/>',
  ],
  prosperity: [
    '#9a5b13',
    '<circle cx="22" cy="22" r="17" fill="#ffce47"/><path class="germ" fill="#fffee2" d="M22 6L26 18L38 22L26 26L22 38L18 26L6 22L18 18Z"/>',
  ],
  ice: [
    '#157ba1',
    '<path fill="#d4fdff" d="M2 33L15 11L21 21L28 6L42 33Z"/><path fill="#68c9eb" d="M15 11L14 33H4ZM28 6L27 33H14Z"/>',
  ],
  go: [
    '#137269',
    '<path class="flicker" fill="#ffda60" d="M10 7Q23 1 35 12V27Q20 20 10 25Z"/><path stroke="#fff" stroke-width="4" d="M10 5V39"/>',
  ],
  clear: ['#167362', '<path fill="none" stroke="#defba9" stroke-width="6" d="M7 23L17 33L37 11"/>'],
}
export const persistent = ['fire', 'storm', 'nuclear', 'plague']
export function sign(kind) {
  const [ink, art] = signs[kind]
  return `<svg class="seal ${kind}" aria-hidden="true" viewBox="0 0 44 44" style="--ink-color:${ink}"><circle cx="22" cy="22" r="21" fill="${ink}" stroke="#fff1c5" stroke-width="2"/>${art}</svg>`
}
export function badges(kinds) {
  return kinds.length
    ? `<i class="weather" style="--zone:${signs[kinds[0]][0]}">${kinds.map(sign).join('')}</i>`
    : ''
}
export const effects = {
  fire: '野火封路',
  storm: '风暴 · 同色票 × 2',
  nuclear: '核污染 · 每回合弃 1 张',
  plague: '疫区 · 停留弃一半',
}
export const dangerAt = (g, i) => persistent.filter((k) => g[k].includes(i))
export function roadNote(g, i) {
  const text = []
  if (g.fire.includes(i)) return '野火封路，需绕行'
  if (g.storm.includes(i)) text.push('风暴双票')
  if (g.nuclear.includes(i) && !g.exposed) text.push('污染弃 1 张')
  if (g.plague.includes(i)) text.push('停留弃一半')
  return text.join(' · ')
}
function outcome(a) {
  const count = a.people?.length
  if (a.removed) return a.removed.length ? '撤下 ' + a.removed.map(place).join('、') : '同洲没有公开牌'
  if (a.region != null && count != null) {
    const result =
      a.kind === 'prosperity' ? '各领 1 张' + tickets[regionColor[a.region]] + '票' : '各弃 1 张票'
    return regions[a.region] + ' · ' + (count ? count + ' 名旅客' + result : '无人增减车票')
  }
  if (count != null && (a.kind === 'go' || a.kind === 'ice'))
    return count ? count + ' 名旅客免费移动' : '无人移动'
  return events[a.kind][1]
}
export function summary(g) {
  const recent = g.alerts.at(-1)
  const zones = new Set(persistent.flatMap((k) => g[k])).size
  const type = phase(g)
  if (type === 'spread' || type === 'clear') return ['plague', '疫区 · ' + g.plague.length + ' 处']
  if (recent)
    return [recent.kind, recent.detail + (g.alerts.length > 1 ? ' +' + (g.alerts.length - 1) : '')]
  return [persistent.find((k) => g[k].length) ?? 'go', zones ? '风险地点 · ' + zones : '事件手册']
}
export function journal(g) {
  const history = [...(g.reports ?? []), ...g.alerts].reverse()
  const pin = (i) => `<button data-do="locate-${i}">${place(i)} ↗</button>`
  const item = (a) =>
    `<div class="report">${sign(a.kind)}<div><strong>${a.detail}</strong> <small>${a.round ? '第 ' + a.round + ' 轮' : ''}</small><p>${outcome(a)}</p>${a.loc ? pin(a.loc) : ''}</div></div>`
  const hazards = persistent
    .filter((k) => g[k].length)
    .map(
      (k) =>
        `<div class="report">${sign(k)}<div><strong>${effects[k]}</strong><p>${events[k][1]}</p><div class="pins">${g[k].map(pin).join('')}</div></div></div>`,
    )
    .join('')
  return (
    (hazards ? '<h3>持续影响 · 点地名定位</h3>' + hazards : '') +
    (history.length ? '<h3>近期事件</h3>' + history.map(item).join('') : '') +
    `<details ${!history.length && !hazards ? 'open' : ''}><summary>十种事件与应对方法</summary><p>停在公开地点收牌后，补牌时可能翻出事件。野火、气象灾害与核污染持续到本局结束。</p>${Object.keys(
      events,
    )
      .map((k) => item({ kind: k, detail: events[k][0] }))
      .join('')}</details>`
  )
}
// Compare authoritative snapshots so a repaint, resume or reconnect never replays a draw.
export function dispatch(g, previous) {
  const fresh = g.alerts.filter((a) => a.sequence > (previous.sequence ?? 0))
  if (fresh.length) return fresh.map((a) => ({ kind: a.kind, title: a.detail, loc: a.loc }))
  const added = g.plague.find((i) => !previous.plague.includes(i))
  if (added) return [{ kind: 'plague', title: '疫情扩散 · ' + place(added), loc: added }]
  const removed = previous.plague.filter((i) => !g.plague.includes(i))
  if (removed.length)
    return [
      {
        kind: 'clear',
        title: g.plague.length ? '解除疫情 · ' + place(removed[0]) : '疫情全部解除',
        loc: removed[0],
      },
    ]
  return []
}
