import { localized } from '../languages/display.js'
import { clock, daylight } from './clock.js'
import { pins } from './addresses.js'
import { available } from './night.js'

const films = [
  ['松北彩负', 'saturate(1.25) contrast(1.08) sepia(.17)'],
  ['银盐黑白', 'grayscale(1) contrast(1.24)'],
  ['冬日蓝调', 'saturate(.76) contrast(1.14) hue-rotate(12deg)'],
]
export function location(g) {
  const range = (p) => Math.hypot(p.x - g.x, p.z - g.z)
  const closest = pins.reduce((a, b) => (range(a) < range(b) ? a : b))
  return range(closest) < 10 ? pins.indexOf(closest) : -1
}
export function expose(g) {
  const i = location(g)
  if (!available(g) || i < 0) return '走到地标 10 米内，可为《松北晚报》投稿。'
  const roll = (g.night.roll ??= {})
  const bit = daylight(g) > 0.5 ? 1 : 2
  const previous = roll[i] || 0
  const title = pins[i].name + (bit === 1 ? ' · 白昼' : ' · 夜色')
  if (previous & bit) return title + ' 已刊登，换个时段试试。'
  roll[i] = previous | bit
  const paid = previous ? 9 : 3
  g.cash += paid
  if (previous) g.rep++
  return title + (previous ? ' 凑齐日夜对照，人缘 ＋1' : ' 已刊登') + '，稿费 ' + paid + ' 元。'
}

// Capture only the WebGL scene. Never store raster images in the role save.
export function camera(g, source, { popup, dialog, stop, persist }) {
  stop()
  const original = document.createElement('canvas')
  const portrait = source.height > source.width
  const scale = Math.min(1, 1720 / Math.max(source.width, source.height))
  original.width = Math.round(source.width * scale)
  original.height = Math.round(source.height * scale)
  original.getContext('2d').drawImage(source, 0, 0, original.width, original.height)
  const title = pins[location(g)]?.name || '松北街头'
  const stamp = '1996　/　腊月　' + clock(g)
  function preview(index, hint) {
    const roll = Object.values(g.night.roll || {})
    const status =
      roll.length +
      ' / ' +
      pins.length +
      ' 个地标　·　' +
      roll.filter((i) => i === 3).length +
      ' 组日夜对照'
    popup('松北照相馆', hint || status, [
      ['切换胶卷　·　' + films[index][0], () => preview((index + 1) % films.length)],
      [
        '投稿晚报',
        () => {
          const text = expose(g)
          persist()
          preview(index, text)
        },
      ],
      [
        '冲印保存',
        () => {
          const link = document.createElement('a')
          link.download = '松北往事-' + title + '-' + films[index][0] + '.jpg'
          link.href = photo.toDataURL('image/jpeg', 0.94)
          link.click()
          preview(index)
        },
      ],
    ])
    dialog.classList.add('album', 'photography')
    const photo = document.createElement('canvas')
    dialog.querySelector('h2').after(photo)
    const ctx = photo.getContext('2d'),
      w = original.width,
      h = original.height
    const pad = Math.round(w * 0.025),
      base = Math.round(w * (portrait ? 0.12 : 0.08))
    photo.width = w + pad * 2
    photo.height = h + pad + base
    ctx.fillStyle = '#f9ecd1'
    ctx.fillRect(0, 0, photo.width, photo.height)
    ctx.save()
    ctx.filter = films[index][1]
    ctx.drawImage(original, pad, pad)
    ctx.restore()
    const shadow = ctx.createRadialGradient(
      photo.width / 2,
      h / 2,
      0,
      photo.width / 2,
      h / 2,
      Math.hypot(w, h) * 0.51,
    )
    shadow.addColorStop(0.5, '#100b2000')
    shadow.addColorStop(1, index === 2 ? '#0e2c56a6' : '#190b1a91')
    ctx.fillStyle = shadow
    ctx.fillRect(pad, pad, w, h)
    ctx.fillStyle = '#722e25'
    ctx.font = 'bold ' + Math.floor(base * 0.42) + 'px serif'
    ctx.fillText(localized(title), pad, pad + h + base * 0.64)
    ctx.fillStyle = '#574942'
    ctx.textAlign = 'right'
    ctx.font = Math.floor(base * 0.32) + 'px monospace'
    ctx.fillText(localized(stamp), pad + w, pad + h + base * 0.63)
  }
  preview(0)
}
