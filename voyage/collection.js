import { icon } from './art.js'
import { model } from './atlas.js'
import { place } from './cities.js'
import { names } from './landmarks.js'
import { tint } from './paper.js'
import { guide } from './postcards.js'

// Compare the authoritative hands. One refill can push the pickup out of the event log.
export function pickup(previous, game) {
  for (const player of game.players) {
    const before = previous.players[player.id].cards.length
    if (player.cards.length > before) return { owner: player.id, city: player.cards[before] }
  }
}

export function pocket(player, goal = 6) {
  const cards = player.cards
  const tabs = cards
    .slice(-3)
    .map((city) => `<i style="${tint(city)}"></i>`)
    .join('')
  const marks = Array.from(
    { length: goal },
    (_, n) => `<i class="${n < cards.length ? 'filled' : ''}"></i>`,
  ).join('')
  return `<button class="wallet" data-do="pack-${player.id}" aria-label="打开城市卡包，已收藏 ${cards.length} 张，目标 ${goal} 张" title="城市卡包 · 已收藏 ${cards.length} 张">
 <span class="pouch">${tabs}<span>${icon('plane', 17)}</span></span>
 <span class="pack-label">卡包<span class="stitches ${goal > 6 ? 'double' : ''}">${marks}</span></span></button>`
}
function souvenir(city) {
  const c = guide[city]
  return `<span class="souvenir" style="${tint(city)}">
 <span class="print"><b>${city === 24 ? '' : '<img alt="" src="flags/' + c.flag + '.svg">'}${place(city)}</b><em>${String(city).padStart(2, '0')}</em>${model(city)}</span>
 <strong>${names[city]}</strong></span>`
}

export function contents(p, gameOver = false, goal = 6) {
  const list = p.cards
  const text = gameOver
    ? '环球归来 · 共收藏 ' + list.length + ' 张地点牌'
    : list.length >= goal
      ? '已集齐，回到' + place(p.home) + '获胜！'
      : list.length
        ? '还差 ' + (goal - list.length) + ' 张，点卡牌查看旅途故事'
        : '停在 ★ 城市，选择「收牌结束」收入卡包'
  const slots = Array.from({ length: Math.max(goal, list.length) }, (_, index) => {
    const city = list[index]
    return city
      ? `<button data-do="kept-${p.id}-${index}" style="--order:${index}" aria-label="查看收藏 · ${place(city)}">${souvenir(city)}</button>`
      : `<span class="empty-slot">${icon('world', 32)}<small>${String(index + 1).padStart(2, '0')}</small></span>`
  })
  return `<div class="folio-case"><div class="leather-lid" aria-hidden="true">${icon('plane', 45)}<b>GLOBETROTTER</b></div>
 <div class="sleeves ${Math.max(goal, list.length) > 6 ? 'extended' : ''}">${slots.join('')}</div><p>${text}</p></div>`
}

export function unfold(dialog, rect) {
  const box = dialog.getBoundingClientRect()
  const from = rect
    ? `translate(${rect.left + rect.width / 2 - box.left - box.width / 2}px,${rect.top + rect.height / 2 - box.top - box.height / 2}px)`
    : 'translateY(15vh)'
  dialog.animate(
    [
      { transform: from + ' scale(.1) rotate(-8deg)', opacity: 0.3 },
      { transform: 'none', opacity: 1 },
    ],
    { duration: 430, easing: 'cubic-bezier(.19,.8,.3,1)' },
  )
}

// Keep the old board visible until the card reaches the collecting player's pocket.
export function celebrate(city, done) {
  const origin = document.querySelector(`[data-city="${city}"] .dot`)
  const pocket = document.querySelector('#ticket .pouch')
  const rect = document.querySelector('#window').getBoundingClientRect()
  const cx = rect.left + rect.width / 2,
    cy = rect.top + rect.height / 2
  const point = (el) => {
    const r = el.getBoundingClientRect()
    return [r.left + r.width / 2 - cx, r.top + r.height / 2 - cy]
  }
  let [sx, sy] = point(origin)
  if (Math.abs(sx) > rect.width / 2 || Math.abs(sy) > rect.height / 2) {
    const goal = document.querySelector('#commissions [data-do="city-' + city + '"]')
    if (goal) [sx, sy] = point(goal)
  }
  const [tx, ty] = point(pocket)
  const el = document.createElement('div')
  el.className = 'harvest'
  el.setAttribute('role', 'status')
  el.setAttribute('aria-label', '收获城市牌 · ' + place(city))
  el.innerHTML = `<div class="gift" style="left:${cx}px;top:${cy}px"><div class="flip">${souvenir(city)}
 <span class="postmark">${icon('plane', 22)}已收藏</span><div class="reverse">${icon('world', 66)}GLOBETROTTER</div></div></div>`
  document.body.append(el)
  const gift = el.querySelector('.gift')
  const motion = gift.animate(
    [
      { transform: `translate(${sx}px,${sy}px) scale(.06) rotateZ(-18deg)`, opacity: 0.3 },
      { transform: 'translateY(-7px) scale(1.07) rotateZ(5deg)', opacity: 1, offset: 0.28 },
      { transform: 'rotateZ(-3deg)', offset: 0.39 },
      { transform: 'translateY(-4px) rotateZ(-3deg)', offset: 0.71 },
      {
        transform: `translate(${tx}px,${ty - 20}px) scale(.16) rotateZ(12deg)`,
        opacity: 1,
        offset: 0.95,
      },
      { transform: `translate(${tx}px,${ty}px) scale(.07)`, opacity: 0 },
    ],
    { duration: 1640, easing: 'ease-in-out', fill: 'forwards' },
  )
  pocket.classList.add('receiving')
  function finish() {
    if (!el.isConnected) return
    motion.cancel()
    pocket.classList.remove('receiving')
    el.remove()
    done()
  }
  motion.onfinish = finish
  return finish
}
