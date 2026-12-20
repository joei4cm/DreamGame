import { localized } from '../languages/display.js'
import { canvas, ink, paper, gold, sepia, pen, age, colors, dyes, vellum } from './art/ink.js'
import { icon } from './art/sigils.js'
import { treasure } from './art/goods.js'
import { figure } from './art/figures.js'
import { landscape, scene } from './art/stories.js'

export { icon }
const cache = new Map()
globalThis.addEventListener?.('dream-language', () => cache.clear())
function token(k, id, x, y, r, bg) {
  if (bg === 'square') k.box(x - r, y - r, r * 2, r * 2, 6, paper, ink, 4)
  else if (bg) k.oval(x, y, r, r, paper, ink, 3)
  k.c.drawImage(icon(id), x - r, y - r, r * 2, r * 2)
}
export function portrait(role = 0) {
  const key = 'role' + role
  if (cache.has(key)) return cache.get(key)
  const a = canvas(224),
    k = pen(a),
    { c, oval } = k
  c.save()
  c.beginPath()
  c.arc(112, 112, 109, 0, Math.PI * 2)
  c.clip()
  oval(112, 112, 110, 110, k.wash(112, 70, 145, paper, colors[role]), null)
  k.at(119, 260, 2.33, () => figure(k, 32 + role))
  c.restore()
  oval(112, 112, 107, 107, null, ink, 5)
  oval(112, 112, 101, 101, null, paper, 5)
  age(c)
  cache.set(key, a)
  return a
}
function title(k, s, y, w = 300) {
  k.text(s, 180, y, 36, ink, w)
  const side = Math.min(134, s?.length * 18 + 20 || 0)
  for (const x of [180 - side, 180 + side]) k.star(x, y, 4, 8, 3, sepia, null)
}
function split(desc, n) {
  const phrase = localized(desc)
  if (phrase !== desc && phrase.includes(' ')) {
    const mid = Math.floor(phrase.length / 2)
    const cuts = [...phrase.matchAll(/ /g)].map((m) => m.index)
    const i = cuts.sort((a, b) => Math.abs(a - mid) - Math.abs(b - mid))[0]
    return [phrase.slice(0, i), phrase.slice(i + 1)]
  }
  const t = phrase.replaceAll('。', '').replaceAll(' ', '')
  if (t.length <= n) return [t]
  const mid = Math.ceil(t.length / 2)
  const pivot = t.indexOf('，')
  const i = pivot > 1 && pivot <= n && t.length - pivot <= n + 1 ? pivot : mid
  return [t.slice(0, i), t.slice(i).replace(/^，/, '')]
}
function character(k, d) {
  const lead = d.kind === 'leader',
    hue = lead ? colors[d.art] : sepia
  k.box(11, 11, 338, 478, 15, k.wash(150, 240, 295, '#fffaf0', '#f7ecd5', '#dac698'), hue, 4)
  k.line('M14 71Q166 78 346 70M14 396Q180 391 346 396', null, hue, 3)
  vellum(k, d.art)
  const tags = lead ? ['hat'] : d.types
  tags.forEach((id, i) => token(k, id, 46 + i * 54, 43, 28))
  k.text(d.name, 185 + tags.length * 24, 45, 35, lead ? ink : hue, 288 - tags.length * 55)
  const flip = !lead && [1, 3, 6, 9, 12, 14, 17, 21, 23, 27, 29, 31].includes(d.art)
  k.at(180, 239, flip ? -1.23 : 1.23, () => figure(k, d.art + (lead ? 32 : 0)), 0, 1.23)
  const symbols = d.symbols || []
  symbols.forEach((s, i) => token(k, s, 49 + i * 63, 441, 29, 'square'))
  const sx = 27 + symbols.length * 64
  k.line('M' + sx + ' 406l0 65', null, hue, 2)
  const info = d.desc || ''
  const lines = split(info, 9)
  lines
    .slice(0, 2)
    .forEach((s, i) =>
      k.text(s, (335 + sx) / 2, lines.length > 1 ? 424 + 34 * i : 440, 26, ink, 327 - sx),
    )
}
function item(k, d) {
  const hue = dyes[d.color]
  k.box(
    12,
    12,
    336,
    476,
    14,
    k.wash(
      175,
      245,
      310,
      paper,
      hue,
      ['#833f4b', '#215a7b', '#406a37', '#93611e'][Math.floor(d.art / 4)],
    ),
    ink,
    3,
  )
  const { c } = k
  c.save()
  c.beginPath()
  c.roundRect(14, 14, 332, 472, 14)
  c.clip()
  k.at(0, 39, 1, () => landscape(k, 4 + Math.floor(d.art / 4), d.art * 7 + 5), 0, 1.32)
  border(k, d.color)
  c.restore()
  k.box(21, 21, 318, 458, 11, null, '#fff2cb9a', 2)
  k.oval(180, 242, 160, 190, k.wash(180, 242, 169, '#ffefbac9', '#fef2bc00'), null)
  k.at(184, 247, 1.2, () => treasure(k, d.art))
  vellum(k, d.art + 27)
  token(k, d.color, 60, 61, 39, 'round')
  token(k, d.symbol, 56, 144, 31, 'square')
  const half = Math.min(
    153,
    Math.max(68, localized(d.name).length * (localized(d.name) === d.name ? 19 : 13) + 9),
  )
  k.box(180 - half, 414, half * 2, 52, 14, paper, sepia, 3)
  k.text(d.name, 180, 442, 34, ink, half * 2 - 10)
}
function price(k, cost) {
  const r = Math.min(24, 121 / cost.length),
    left = 207 - cost.length * r
  k.box(left - 6, 14, 12 + cost.length * r * 2, 54, 12, paper, ink, 2)
  cost.forEach((s, i) => token(k, s, left + r + i * r * 2, 41, r))
}
function adventure(k, d) {
  const hue = d.level === 1 ? '#548399' : '#6e883f'
  k.box(12, 12, 336, 476, 15, d.level === 1 ? '#bbdce2' : '#c3d792', hue, 4)
  k.c.save()
  k.c.beginPath()
  k.c.roundRect(12, 12, 336, 324, 13)
  k.c.clip()
  scene(k, d.art, d.level)
  k.c.restore()
  k.box(12, 336, 336, 61, 1, paper, hue, 3)
  title(k, d.name, 369)
  price(k, d.cost)
  const n = d.needs.length
  if (n + d.retire > 0) {
    k.box(16, 14, 53, 10 + 51 * n + 35 * d.retire, 9, paper, ink, 3)
    d.needs.forEach((s, i) => token(k, s, 42, 45 + i * 51, 24))
    for (let i = 0; i < d.retire; i++) k.text('×', 42, 40 + n * 51 + i * 35, 44, sepia)
  }
  k.text(d.level === 1 ? 'I' : 'II', 324, 315, 26, paper)
  if (d.improvement) {
    const lines = split(d.improvement, 9)
    lines
      ?.slice(0, 2)
      .forEach((s, i) => k.text(s, 111, lines.length > 1 ? 426 + i * 31 : 441, 24, ink, 183))
  }
  k.star(291, 441, 8, 49, 33, gold, ink, 3)
  k.text(d.vp + '', 291, 445, 43)
  for (let i = 0; i < d.clovers; i++) token(k, 'clover', 233, 418 + 38 * i, 18, true)
}
function parchment(k, d) {
  k.box(14, 14, 332, 472, 13, k.wash(180, 240, 290, paper, '#edd4a1', '#d19869'), sepia, 3)
  title(k, d.name, 110)
  if (d.cost?.length) price(k, d.cost)
  if (d.spots) {
    for (let i = 0; i < 25; i++) {
      const x = 73 + (i % 5) * 53,
        y = 171 + Math.floor(i / 5) * 53
      k.box(x - 26, y - 26, 52, 52, 6, '#6e381627', sepia, 2)
      if (d.spots.includes(i)) token(k, 'sun', x, y, 24)
    }
  } else if (d.offsets) {
    token(k, 'bird', 180, 219, 34)
    d.offsets.forEach(([x, y], i) => {
      k.box(159 + x * 46, 198 + y * 46, 42, 42, 8, '#784d78')
      k.text(String(i + 1), 180 + x * 46, 222 + y * 46, 35, paper)
    })
    k.text(d.arrow > 0 ? '→' : '←', 180, 351, 51, sepia)
    k.text(d.desc, 180, 406, 29, ink, 285)
  } else {
    token(
      k,
      { reward: 'clover', discount: 'gold', transport: 'horse', high: 'adventure' }[d.goal] ||
        d.goal ||
        'quill',
      180,
      206,
      67,
    )
    const lines =
      d.desc && (localized(d.desc) === d.desc ? d.desc.match(/.{1,10}/gu) : split(d.desc, 12))
    lines?.slice(0, 4).forEach((s, i) => k.text(s, 180, 300 + i * 33, 25, ink, 300))
  }
  if (d.vp) {
    token(k, 'vp', 185, 446, 39)
    k.text(String(d.vp), 185, 448, 34)
  }
  for (let i = 0; i < d.clovers; i++) token(k, 'clover', 243 + 50 * i, 441, 24)
  if (d.draw) token(k, 'item', 243, 445, 28)
  if (d.letter) k.text(d.letter, 313, 450, 37, sepia)
}
export function face(card) {
  const d = card || { kind: 'back', art: 0 }
  // Duplicate objects share one texture. Held items and quest signatures are separate overlays.
  const id =
    d.kind === 'item'
      ? 'i' + d.art
      : d.kind + (d.id ?? d.art) + ':' + (d.symbols || []).join() + ':' + (d.cost || []).join()
  if (cache.has(id)) return cache.get(id)
  const a = canvas(360, 500),
    k = pen(a)
  k.box(2, 2, 356, 496, 22, paper, '#5f3727', 4)
  if (d.kind === 'item') item(k, d)
  else if (d.kind === 'leader' || d.kind === 'companion') character(k, d)
  else if (d.kind === 'adventure') adventure(k, d)
  else parchment(k, d)
  age(k.c)
  cache.set(id, a)
  return a
}

// Etched flourishes echo the four adventure suits behind each object.
function border({ at, oval, line, star, c }, color) {
  const tint = { red: '#682a32', green: '#223b22', blue: '#172d42', gold: '#634320' }[color]
  c.globalAlpha = 0.5
  if (color === 'green') {
    for (const side of [-1, 1])
      at(
        side < 0 ? 31 : 326,
        451,
        -side,
        () => {
          for (let i = 0; i < 4; i++) {
            const w = 24 + i * 11
            line('M4 12q' + (i - 1) * 20 + ' -135 ' + w + ' -241q-26 144 3 256', null, tint, 1.9)
            for (let j = 0; j < 6; j++)
              line('M' + w * 0.75 + ' ' + (-18 - j * 37) + 'q-15 -3 -28 -27q10 3 28 27', null, tint, 1.4)
          }
        },
        0,
        1,
      )
  } else if (color === 'blue') {
    for (let i = 0; i < 14; i++)
      at(
        i % 2 ? 53 : 304,
        64 + ((i / 2) | 0) * 59,
        0.58 + (i % 4) * 0.07,
        () => {
          for (let j = 0; j < 8; j++)
            oval(Math.cos(j * 0.785) * 18, Math.sin(j * 0.785) * 18, 12, 5, null, tint, 1.4, j * 0.785)
          oval(0, 0, 6, 6, null, tint, 2)
        },
        i * 0.6,
      )
  } else if (color === 'red') {
    for (let i = 0; i < 11; i++) {
      const x = i % 2 ? 212 : 16,
        y = 25 + ((i / 2) | 0) * 22
      at(x, y, 1, () =>
        line('M0 4q6-8 16-4q22-16 49-6q30-12 70 6q-42-3-67 2q-50 6-68 2M26 1q7-5 17-3', null, tint, 1.4),
      )
    }
    for (const x of [28, 104, 254, 334])
      at(x, 372, 1, () => {
        line('M-90 0Q-48-29 0-90L27-53L72 0M-9-76L12-58L0-61L11-30L-3-45L2-23', null, tint, 1.6)
        for (let j = 0; j < 9; j++) line('M' + j * 3 + ' ' + (-74 + j * 7) + 'l24 28', null, tint, 1)
      })
  } else {
    for (let i = 0; i < 19; i++)
      at(180, 252, 1, () => line('M0-154L-8-235L13-244L0-154M5-194L6-236', null, tint, 1), i * 0.331)
    for (let i = 0; i < 10; i++)
      star(i % 2 ? 53 : 304, 54 + ((i / 2) | 0) * 85, 7, 21, 9, null, tint, 1.3)
  }
}
