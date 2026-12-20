import { features, picture, films } from './journey.js'
import { place, ids } from './cities.js'
import { colors } from './transport.js'
import { icon } from './art.js'
import { guide } from './postcards.js'
import { prepare, expose, shutterTime } from './viewfinder.js'

// Photos are private to the device. One record per shutter avoids overwriting
// another tab's film. No room code, peer credential or player name is saved.
const prefix = 'voyage.photo.1.'
const temporary = new Map()
const valid = (p) =>
  p &&
  ids.includes(p.to) &&
  ids.includes(p.from) &&
  (p.guests == null ||
    (Number.isInteger(p.guests) && p.guests > 0 && p.guests < 64 && !(p.guests & (1 << p.id)))) &&
  Number.isInteger(p.id) &&
  !!colors[p.id] &&
  Number.isSafeInteger(p.round) &&
  p.round > 0 &&
  Number.isSafeInteger(p.taken) &&
  p.taken > 0 &&
  p.taken < 8640000000000000
const keyOf = (p) => prefix + [p.taken, p.id, p.to].join('.')
export function readPhotos() {
  const photos = new Map()
  try {
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith(prefix)) continue
      try {
        const p = JSON.parse(localStorage.getItem(key))
        if (valid(p) && key === keyOf(p)) photos.set(key, p)
      } catch {
        /* Ignore a single damaged record. */
      }
    }
  } catch {
    /* Private browsing may prohibit storage. */
  }
  for (const [key, p] of temporary) photos.set(key, p)
  return [...photos.values()].sort((a, b) => b.taken - a.taken)
}
export function keep(p) {
  const key = keyOf(p)
  try {
    localStorage.setItem(key, JSON.stringify(p))
    temporary.delete(key)
    return true
  } catch {
    temporary.set(key, p)
    return false
  }
}
export function negative(previous, g, seats, localId, taken = Date.now()) {
  const a = g.flight
  if (!a || previous.players[a.id].at === g.players[a.id].at) return
  const frame = g.trail?.at(-1)
  const photo = frame
    ? picture(frame)
    : { id: a.id, from: a.from, to: a.to, round: previous.round, taken }
  const mine =
    localId == null ? seats.some((s, i) => !s.ai && features(photo, i)) : features(photo, localId)
  return { photo, mine }
}

// Recover group shots missed during a disconnect. Preserve any local favorites.
export function restorePhotos(trail, seat) {
  if (!trail?.length) return
  const existing = new Set(readPhotos().map(keyOf))
  for (const frame of trail) {
    const p = picture(frame)
    if (valid(p) && features(p, seat) && !existing.has(keyOf(p))) keep(p)
  }
}
const camera = (selector) => document.querySelector(selector)
function film(canvas, photo, assets, short, sound, done) {
  let frame,
    clicked = false
  const start = performance.now()
  const duration = short ? 670 : 1330
  let last = -100
  // A busy renderer can miss the last requestAnimationFrame on a short transfer.
  // Schedule the shutter before the exit timer, independently of the frame rate.
  const shutter = setTimeout(() => {
    cancelAnimationFrame(frame)
    expose(canvas, photo, assets)
    sound('shutter')
    done()
  }, duration)
  function draw(now) {
    const t = Math.max(0, Math.min(1, (now - start) / duration))
    frame = requestAnimationFrame(draw)
    if (now - last < 33) return
    last = now
    expose(canvas, photo, assets, shutterTime * t, 1 - 0.2 * (1 - t) ** 3)
    if (t > 0.7 && !clicked) {
      sound('focus')
      clicked = true
    }
  }
  draw(start)
  return () => {
    clearTimeout(shutter)
    cancelAnimationFrame(frame)
  }
}

// A skipped flight and an interrupted network snapshot both finish through
// this same path. The photo is already in the album before we begin zooming.
export function arrival(record, assets, short, sound, done) {
  const { photo, mine } = record
  const win = camera('#window')
  const rect = win.getBoundingClientRect()
  const pin = camera('[data-city="' + photo.to + '"] .dot').getBoundingClientRect()
  const dx = pin.x + pin.width / 2 - (rect.x + rect.width / 2),
    dy = pin.y + pin.height / 2 - (rect.y + rect.height / 2)
  const layer = document.createElement('section')
  layer.className = 'photo-stage'
  layer.setAttribute('aria-label', place(photo.to) + ' · 到站留影')
  layer.innerHTML =
    '<div class="negative"><canvas width="1000" height="748"></canvas><span class="focus-ring"></span><div class="developed">' +
    icon('photo') +
    (mine
      ? record.saved
        ? photo.guests
          ? '同城合影 · 已收藏'
          : '已收入旅行相册'
        : '本页暂存'
      : '旅客 ' + (photo.id + 1) + ' 留影') +
    '</div></div>'
  document.body.append(layer)
  const frame = layer.firstChild,
    canvas = frame.firstChild
  const size = Math.min(810, rect.width * 0.946, rect.height * 1.16)
  layer.style.cssText =
    'width:' + rect.width + 'px;height:' + rect.height + 'px;left:' + rect.x + 'px;top:' + rect.y + 'px'
  frame.style.width = size + 'px'
  const moves = []
  let endTimer,
    stop,
    ended = false
  function finish() {
    if (ended) return
    ended = true
    clearTimeout(endTimer)
    stop?.()
    for (const a of moves) a.cancel()
    layer.remove()
    done()
  }
  // Keep the board playable on a slow or unavailable asset connection.
  endTimer = setTimeout(finish, 1200)
  assets
    .then((images) => {
      if (ended) return
      if (!images) return finish()
      clearTimeout(endTimer)
      const duration = short ? 1110 : 2050
      const focus = 'translate(' + -dx * 1.9 + 'px,' + -dy * 1.9 + 'px) scale(1.9)'
      const pull = 'translate(' + dx + 'px,' + dy + 'px) scale(.13)'
      moves.push(
        win.animate(
          [
            { transform: 'none' },
            { transform: focus, offset: 0.27 },
            { transform: focus, offset: 0.78 },
            { transform: 'none' },
          ],
          { duration, easing: 'ease-in-out' },
        ),
      )
      layer.classList.add('loaded')
      layer.style.setProperty('--duration', duration + 'ms')
      const dest = camera('#camera').getBoundingClientRect()
      const exit =
        'translate(' +
        (dest.x + dest.width / 2 - rect.x - rect.width / 2) +
        'px,' +
        (dest.y + dest.height / 2 - rect.y - rect.height / 2) +
        'px) scale(.06) rotate(12deg)'
      moves.push(
        frame.animate(
          [
            { transform: pull, opacity: 0 },
            { transform: 'scale(1.04)', opacity: 1, offset: 0.23 },
            { transform: 'scale(1)', opacity: 1, offset: 0.31 },
            { transform: 'scale(1)', offset: 0.64 },
            { transform: 'rotate(-2deg) scale(.91)', offset: 0.73 },
            { transform: 'rotate(-2deg) scale(.91)', opacity: 1, offset: 0.84 },
            { transform: mine ? exit : 'scale(.7)', opacity: 0 },
          ],
          { duration, fill: 'both' },
        ),
      )
      stop = film(canvas, photo, images, short, sound, () => {
        layer.classList.add('snapped')
        canvas.animate([{ filter: 'brightness(1.5)' }, { filter: 'none' }], { duration: 230 })
      })
      endTimer = setTimeout(() => {
        if (mine)
          camera('#camera').animate([{ transform: 'scale(1.28)' }, { transform: 'none' }], {
            duration: 330,
          })
        finish()
      }, duration)
    })
    .catch(finish)
  return finish
}

const perPage = 6
export function scrapbook(show, sound) {
  let all = [],
    list = [],
    page = 0,
    index = 0,
    onlyStars = false,
    stopFilm
  function stop() {
    stopFilm?.()
    stopFilm = null
  }
  function open() {
    all = readPhotos()
    onlyStars = false
    page = 0
    grid()
  }
  function grid() {
    stop()
    list = all.filter((p) => !onlyStars || p.star)
    page = Math.max(0, Math.min(page, Math.ceil(list.length / perPage) - 1))
    const start = page * perPage
    const items = list.slice(start, start + perPage)
    const intro = all.length
      ? '已到访 ' + new Set(all.map((p) => p.to)).size + ' / 84 站 · ' + all.length + ' 张照片'
      : '抵达后，小怪兽会在当地拍照。换乘和跳过动画也能留下照片。'
    const cards = items
      .map(
        (p, j) =>
          '<button data-do="print-' +
          (start + j) +
          '" aria-label="查看' +
          place(p.to) +
          '留影"><canvas width="330" height="247"></canvas><span>' +
          place(p.to) +
          (p.guests ? ' · 合影' : '') +
          '</span>' +
          (p.star ? '<i>★</i>' : '') +
          '</button>',
      )
      .join('')
    show(
      'photos',
      '旅行相册',
      `<div class="scrap">
    ${films().length ? '<button class="cinema-link" data-do="cinema">▶　旅行回忆　·　' + films().length + ' 部短片</button>' : ''}
    <div class="roll-info"><b>${intro}</b>${all.length ? '<button data-do="stars" aria-pressed="' + onlyStars + '">' + (onlyStars ? '全部照片' : '★ 收藏') + '</button>' : ''}</div>
    ${cards ? '<div class="contact-sheet">' + cards + '</div>' : '<div class="empty-film">' + icon('photo', 56) + (onlyStars ? '打开照片，点星标收藏。' : '下一站，拍下第一张合影。') + '</div>'}
    <div class="photo-nav">${page ? '<button data-do="pageback">← 上一页</button>' : '<span></span>'}
     <small>${list.length > perPage ? page + 1 + ' / ' + Math.ceil(list.length / perPage) + ' · ' : ''}${temporary.size ? '部分照片仅本页可见，请下载留存' : '仅保存在本机浏览器'}</small>
     ${start + items.length < list.length ? '<button data-do="pagenext">下一页 →</button>' : '<span></span>'}
    </div></div>`,
    )
    const tiles = document.querySelectorAll('.contact-sheet canvas')
    items.forEach((photo, j) => {
      const tile = tiles[j]
      prepare(photo)
        .then((assets) => {
          if (tile.isConnected) expose(tile, photo, assets)
        })
        .catch(() => tile.setAttribute('aria-label', '画面加载失败'))
    })
  }
  function detail(n) {
    stop()
    index = (n + list.length) % list.length
    page = Math.floor(index / perPage)
    const p = list[index]
    const date = new Date(p.taken).toLocaleDateString('zh-CN')
    show(
      'print',
      place(p.to) + (p.guests ? ' · 同城合影' : ' · 旅行留影'),
      `<div class="print-view">
    <canvas width="1000" height="748" aria-label="${place(p.to)}合影"></canvas>
    <div class="photo-nav"><button data-do="previous" aria-label="上一张" ${list.length < 2 ? 'disabled' : ''}>←</button>
    <strong>${place(p.from)} → ${place(p.to)}<small>${date}　·　第 ${p.round} 轮　·　${index + 1} / ${list.length}</small></strong>
    <button data-do="following" aria-label="下一张" ${list.length < 2 ? 'disabled' : ''}>→</button></div>
    <div class="film-tools"><button data-do="backfilm">相册</button><button data-do="star" aria-pressed="${!!p.star}">${p.star ? '★ 已收藏' : '☆ 收藏'}</button><button disabled data-do="replay">重播</button><button disabled class="main" data-do="download">保存图片</button></div>
    <small class="film-status" role="status">${guide[p.to].teaser}</small></div>`,
    )
    const canvas = camera('.print-view canvas')
    prepare(p)
      .then((assets) => {
        if (!canvas.isConnected) return
        const reset = () => expose(canvas, p, assets)
        reset()
        const replay = camera('[data-do=replay]'),
          download = camera('[data-do=download]')
        replay.disabled = download.disabled = false
        replay.onclick = () => {
          stop()
          download.disabled = true
          stopFilm = film(canvas, p, assets, false, sound, () => {
            download.disabled = false
          })
        }
        download.onclick = () => {
          const link = document.createElement('a')
          link.download = place(p.to) + '-' + p.taken + '.png'
          link.href = canvas.toDataURL('image/png')
          link.click()
        }
      })
      .catch(() => {
        if (canvas.isConnected)
          camera('.film-status').textContent = '暂时无法冲印照片，请联网后重新打开。'
      })
  }
  function toggle() {
    const p = list[index]
    p.star = !p.star
    const saved = keep(p)
    const button = camera('[data-do=star]')
    button.setAttribute('aria-pressed', String(p.star))
    button.textContent = p.star ? '★ 已收藏' : '☆ 收藏'
    if (!saved) camera('.film-status').textContent = '本机存储不可用，星标仅本页有效。'
  }
  return {
    stop,
    detail,
    actions: {
      photos: open,
      backfilm: grid,
      previous: () => detail(index - 1),
      following: () => detail(index + 1),
      star: toggle,
      pageback: () => {
        page--
        grid()
      },
      pagenext: () => {
        page++
        grid()
      },
      stars: () => {
        onlyStars = !onlyStars
        page = 0
        grid()
      },
    },
  }
}
