// Original miniature illustrations for the printed surfaces, in board coordinates.
import { fame } from './rules.js'
import { likeness, tuning } from './balance.js'
export const dyes = ['#169ec0', '#ffbd21', '#819139', '#8c54b0']
export const woodcuts = ['#b9b8b4', '#211c25', '#a35324', '#ffa08c']
const black = '#211623',
  cream = '#fff2cc',
  brass = '#ecab38'
export const stations = [
  [356, 187],
  [844, 187],
  [341, 388],
  [859, 388],
  [312, 640],
  [509, 680],
  [691, 680],
  [1040, 645],
]
function tools(c) {
  const fill = (p, color, stroke, w = 2) => {
    if (color) {
      c.fillStyle = color
      c.fill(p)
    }
    if (stroke) {
      c.strokeStyle = stroke
      c.lineWidth = w
      c.stroke(p)
    }
  }
  function rect(x, y, w, h, color, r = 0, line, sw) {
    const p = new Path2D()
    if (p.roundRect) p.roundRect(x, y, w, h, r)
    else p.rect(x, y, w, h)
    fill(p, color, line, sw)
  }
  function dot(x, y, w, h, color, r = 0, line, sw) {
    const p = new Path2D()
    p.ellipse(x, y, w, h, r, 0, 2 * Math.PI)
    fill(p, color, line, sw)
  }
  function path(d, ...args) {
    fill(new Path2D(d), ...args)
  }
  function label(s, x, y, size, color, max = 1000, face = 'Georgia,serif') {
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = 'bold ' + size + 'px ' + face
    c.fillStyle = color
    c.fillText(s, x, y, max)
  }
  function shade(y, h, a, b) {
    const g = c.createLinearGradient(0, y, 0, y + h)
    g.addColorStop(0, a)
    g.addColorStop(1, b)
    return g
  }
  function glow(x, y, r, ink = '#ffcf48ab') {
    const g = c.createRadialGradient(x, y, 1, x, y, r)
    g.addColorStop(0, ink)
    g.addColorStop(1, '#ffbc2300')
    rect(x - r, y - r, 2 * r, 2 * r, g)
  }
  function place(x, y, s, fn, angle = 0) {
    c.save()
    c.translate(x, y)
    c.scale(s, s)
    c.rotate(angle)
    fn()
    c.restore()
  }
  function star(x, y, size, ink = brass) {
    const p = new Path2D()
    for (let i = 0; i < 10; i++) {
      const r = size * (i % 2 ? 0.51 : 1)
      p.lineTo(Math.sin(i * 0.6283) * r + x, y - Math.cos(i * 0.6283) * r)
    }
    p.closePath()
    fill(p, ink, '#542d1f', 1.5)
  }
  function lamp(x, y, s, n) {
    place(x, y, s, () => {
      const frame = '#0b332a'
      glow(0, 0, n ? 29 : 66)
      path('M-15 -9L-11 12L0 18L11 12L15 -9L3 -17L0 -25L-3 -17Z', frame, '#091a23')
      path(
        'M-10 -8L10 -8L7 9L0 12L-7 9Z',
        shade(-8, 19, n && n % 5 ? '#fff3a3' : cream, n && n % 5 ? '#ffb72a' : '#f9fcda'),
      )
      if (n) label(n, 0, 1, 15, black, 16)
      else path('M-6 -8L-3 11M6 -8L3 11', null, frame, 1.8)
    })
  }
  function meeple(x, y, s, ink) {
    place(x, y, s, () => {
      path(
        'M-7 -11C-21 -7 -25 9 -17 7L-10 3L-17 23L-5 23L0 13L5 23L17 23L10 3L17 7C25 9 21 -7 7 -11C18 -29 -18 -29 -7 -11Z',
        ink,
        cream,
        1.6,
      )
      path('M-11 -6L-16 0M-4 -17Q-2 -21 3 -19', null, '#fff6', 2)
    })
  }
  function notation(i, x, y, s, ink = black) {
    place(x, y, s, () => {
      if (i === 0) {
        path(
          'M-3 16C7 21 4 9 -1 -5Q-6 -16 1 -20C13 -9 -12 -6 -9 5C-6 14 10 10 6 3Q2 -3 -3 4',
          null,
          ink,
          2.4,
        )
        dot(-3, 16, 2.5, 2.5, ink)
        return
      }
      for (let j = 0; j < i; j++) {
        const q = (j - (i - 1) / 2) * (i === 3 ? 10 : 14)
        dot(q - 1, 9 - q * 0.12, 5.3, 3.9, ink, -0.45)
        rect(q + 2, -10 - q * 0.12, 2, 19, ink)
      }
      if (i > 1) path(i === 2 ? 'M-5 -9L11 -11V-6L-5 -4Z' : 'M-8 -9L14 -12V-7L-8 -4Z', ink)
      if (i === 3) label(3, 1, -16, 11, ink)
    })
  }
  function portrait(type, variant, x, y, size, beat = 0, voice = 0.38) {
    place(x, y, size, () => {
      const singer = type === 1,
        suit = ['#221824', '#213937', '#612337', '#172030', '#331427', '#453029'][variant % 6]
      const face = ['#ec8755', '#fec38b', '#c66c45', '#ffb278', '#ffc498', '#d57e56'][variant % 6]
      const hair = ['#48202a', '#231622', '#955028', '#221927', '#552029', '#90817a'][variant % 6]
      dot(0, 42, 31, 5, '#140c2077')
      if (singer) {
        const jacket = variant === 1 || variant === 3
        if (jacket) {
          path('M-11 -10H10L12 10L9 38L16 42H4L0 14L-4 42H-15L-10 38Z', suit)
          path('M-5 -10L5 -10L1 4Z', cream)
        } else path('M-10 -9Q-15 5 -9 10L-20 41Q-2 47 18 40L8 10L11 -10Z', suit)
        path('M-3 5L-2 41L10 40Z', '#fff1')
        path('M-3 -9L-2 -22L6 -23L5 -7Z', face)
        place(
          0,
          -21,
          1,
          () => {
            dot(-6, -8, 12, 14, hair)
            if (!jacket) for (let i = 0; i < 4; i++) dot(-15 + i, -6 + i * 7, 6 - i * 0.65, 6, hair)
            path('M-7 -8Q3 -19 9 -9L15 -3L11 -3Q11 8 2 6L-8 0Z', face)
            path('M-6 -9Q4 -10 11 -14Q8 -23 -8 -18Q-18 -10 -9 1Z', hair)
            dot(9, 1, 2.3, 0.6 + voice * 3.4, '#9c1630')
            path('M3 -6Q6 -4 9 -7', null, black, 1.4)
            if (!jacket) {
              for (let i = 0; i < 5; i++)
                dot(-12 + Math.sin(i * 1.26) * 4, -5 + Math.cos(i * 1.26) * 4, 3.6, 3.6, '#bb1736')
              dot(-12, -5, 2, 2, brass)
              dot(-6, 2, 2, 4, brass)
            } else if (variant === 3) rect(3, -9, 8, 6, null, 2, black, 1.5)
            else dot(8, -1, 3.4, 1.2, hair)
          },
          -0.2 + beat * 0.1,
        )
        path('M-10 -9Q-27 6 -10 6L6 -7L1 -10L-12 -2Z', face)
        place(
          8,
          -7,
          1,
          () => path('M-2 2Q12 14 18 -5L21 -18L19 -21L14 -12L11 -16L13 -7L7 -2L-3 -4Z', face),
          -0.22 * beat,
        )
        if (!jacket) {
          path('M-13 -3L13 -10L13 -2L-12 17Z', black)
          for (let j = 0; j < 6; j++) rect(-12 + j * 4, 9 - j * 2, 1, 12, '#170f19')
        }
      } else {
        rect(-26, 17, 36, 5, '#642718')
        rect(-24, 22, 4, 19, '#713220')
        path('M-19 10Q-16 24 10 22L13 38L27 39L20 34L19 13L0 10Z', '#100e1b')
        path('M-19 11L-8 24L-15 41H-2L-6 37L3 20Z', suit)
        path('M-19 14Q-31 1 -22 -11L-12 -17L0 -14L11 13Z', suit)
        path('M-13 -13L0 3L-1 -14Z', cream)
        place(
          -7,
          -22,
          1,
          () => {
            dot(0, -2, 11, 13, face)
            path('M-11 2Q-20 -16 -5 -18Q10 -21 12 -10L-5 -8L-6 0Z', hair)
            path('M-6 -1Q-1 12 9 2Q4 19 -4 10Z', hair)
            path('M0 -3Q2 0 5 -3M7 -3L10 -4', null, black, 1.5)
            if (type === 2 || variant === 3)
              for (let i = 0; i < 2; i++) rect(i * 8 - 1, -5, 8, 6, null, 2, black, 1.7)
          },
          0.28 + beat * 0.1,
        )
        place(
          1,
          5,
          1,
          () => {
            rect(0, -3, 42, 6, '#371922')
            rect(36, -5, 12, 10, woodTone, 2)
            for (let i = 0; i < 3; i++) for (let d of [-1, 1]) dot(38 + i * 4, d * 6, 1.4, 1, cream)
            path(
              type === 0
                ? 'M15 -3C-25 -41 -32 42 15 3Z'
                : 'M12 -5Q8 -14 0 -10C-20 -22 -21 23 0 10Q10 14 12 5Z',
              type === 0 ? '#e29a31' : '#b3481f',
              '#6d231a',
            )
            dot(2, 0, 5, 5, black, 0, '#ffe299', 1.4)
            for (let i = -1; i <= 1; i++) rect(-9, i * 1.4, 46, 0.5, cream)
          },
          type === 0 ? -0.84 : -1.02,
        )
        dot(16, -15, 4, 7, face, 0.36)
        path('M-23 -9Q-37 8 -12 15L-8 8L-21 2Z', suit)
        dot(-7, 10 + beat * 3, 7, 4, face, 0.43)
      }
    })
  }
  const woodTone = '#89411b'
  return { rect, dot, path, label, shade, glow, place, star, lamp, meeple, notation, portrait }
}

function streets(c, g) {
  const { rect, dot, label, shade, glow, place, path, star, lamp, meeple, portrait, notation } = tools(c)
  let seed = 12
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  rect(0, 0, 1200, 840, shade(0, 350, '#101a44', '#608199'))
  for (let j = 0; j < 140; j++) dot(random() * 1200, random() * 197, 1.3, 1.3, '#fffa')
  for (let i = -12; i < 1200; i += 34) {
    const y = random() * 75 + 90
    rect(i, y, 38, 246, '#132039')
    path('M' + i + ' ' + y + 'l19 -17l19 17Z', '#111c35')
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 5; k++)
        rect(i + 3 + j * 10, y + 6 + 14 * k, 5, 8, random() < 0.29 ? '#ffda8199' : '#0c1229')
  }
  path('M327 149V93Q353 41 379 93V149Z', '#142445')
  rect(350, 57, 6, 32, '#142445')
  rect(0, 324, 1200, 516, shade(324, 480, '#3f3e4d', '#171726'))
  for (let j = 0; j < 27; j++)
    for (let i = 0; i < 41; i++)
      rect(i * 31 - (j % 2) * 14, 324 + 18 * j, 29, 16, random() < 0.5 ? '#8c969416' : '#12131a32', 5)
  for (const x of [345, 855, 980, 1130]) {
    rect(x - 3, 209, 6, 116, '#151d25')
    lamp(x, 205, 1.45)
    glow(x, 314, 67, '#ffc5516e')
  }
  // Cards in three markets. Only artists still available appear here.
  for (const [type, x] of [147, 600, 1053].entries()) {
    const available = g.market[type]
    for (let i = 0; i < 6; i++) {
      const m = available[i],
        a = x + 85 * ((i % 3) - 1),
        y = 125 + 126 * Math.floor(i / 3)
      rect(a - 41, y - 59, 82, 122, '#110e1dc9', 6, '#ffedbe45')
      if (!m) continue
      rect(a - 40, y - 61, 80, 120, shade(y - 61, 118, '#9d521e', '#42202a'), 6, '#f8ce87')
      rect(a - 39, y - 1, 78, 18, '#bd9a78')
      for (let k = 0; k < 7; k++) dot(a - 33 + k * 11, y + 8, 2, 4, '#2c5a67', 0.6)
      lamp(a - 25, y - 39, 0.59)

      rect(a + 16, y - 55, 20, 21, cream, 4)
      label(fame(m), a + 26, y - 44, 17, black)
      rect(a - 38, y + 32, 76, 25, '#211423ec', 3)
      if (m.id) star(a - 26, y + 44, 8)
      else notation(m.notation, a - 27, y + 44, 0.58, cream)
      label(m.name, a + 10, y + 45, 15, cream, 53)
    }
  }
  // Four scores, notation supply and three illuminated billboards.
  rect(0, 463, 1200, 201, shade(460, 185, '#424450', '#7d624f'))
  for (let j = 0; j < 120; j++) rect(j * 10, 450, 9, 16, j % 2 ? '#602733' : '#773835', 3)
  g.songs.forEach((s, i) => {
    const x = 17 + 120 * (i % 2),
      y = 485 + 85 * Math.floor(i / 2)
    rect(x, y + 4, 115, 77, black, 6)
    if (!s) return
    rect(x, y, 115, 77, cream, 6)
    lamp(x + 15, y + 17, 0.85, s.points)
    label(s.name, x + 69, y + 17, 16, black, 81)
    for (let j = 0; j < 5; j++) rect(x + 5, y + 38 + j * 6, 105, 1, '#382421')
    s.need.forEach((n, k) => notation(n, x + 16 + k * 26, y + 50, 0.84))
  })
  for (let i = 0; i < 4; i++) {
    rect(20 + 57 * i, 698, 51, 53, cream, 5, brass)
    notation(i, 45 + 57 * i, 725, 1.21)
    if (g.stock) label(g.stock[i], 45 + 57 * i, 769, 20, cream)
  }
  for (let i = 0; i < 3; i++) {
    const x = 420 + i * 180
    rect(x - 86, 448, 172, 186, ['#0e7674', '#bb782b', '#85344f'][i], 5)
    for (let j = 0; j < 10; j++) rect(x - 86, 451 + j * 18, 172, 5, '#11152e38')
    rect(x - 62, 460, 124, 160, '#170f23a6', 12)
    for (let j = 0; j < 14; j++)
      for (const d of [-1, 1]) {
        dot(x + 66 * d, 460 + j * 12, 3, 3, cream)
        if (j < 11) dot(x - 60 + j * 12, 455, 3, 3, cream)
      }
    const chips = g.ads[i].flatMap((n, id) => Array(n).fill(dyes[g.ps[id].color ?? id]))
    for (let j = 0; j < tuning.billboardSlots; j++) {
      const u = x + (j < 5 ? -49 : 49),
        v = 480 + 18 * (j % 5)
      rect(u - 8, v - 7, 15, 15, chips[j] || '#130f2866', 2, chips[j] ? cream : '#fff3', 1.3)
    }
    glow(x, 520, 107)
    rect(x - 35, 473, 70, 98, '#15222f', 24, cream, 4)
    if (!g.bill[i]) {
      rect(x - 28, 479, 56, 82, shade(475, 80, '#feca73', '#562832'), 20)
      rect(x - 2, 474, 4, 85, black)
      rect(x - 31, 514, 62, 4, black)
      label(['Guitarra', 'Fado', 'Viola'][i], x, 558, 21, cream)
    }
    rect(x - 59, 575, 118, 42, cream, 6)
    g.awards[i].forEach((score, j, a) => lamp(x + 36 * (j - (a.length - 1) / 2), 597, 1.02, score))
  }
  // Alfama tram, tram wires and the five public milestones.
  path('M850 449Q1003 505 1200 448M1075 473L1065 560', null, black, 4)
  rect(920, 565, 311, 183, '#e8a124', 18, '#271728', 7)
  rect(912, 547, 305, 28, '#2c2432', 12)
  rect(921, 576, 280, 105, '#ffda88', 9)
  for (let i = 0; i < 5; i++) rect(935 + i * 55, 580, 48, 94, shade(580, 98, '#0f182f', '#477177'), 13)
  for (const x of [950, 1165]) {
    glow(x, 710, 83)
    dot(x, 710, 11, 11, cream, 0, black)
  }
  g.milestones.forEach((owner, i) => {
    const x = 941 + i * 54
    star(x, 507, 24, owner == null ? '#ffbf23' : dyes[g.ps[owner].color ?? owner])
  })
  // Each main space has a clover silhouette on the shared board.
  for (const [x, y] of stations) {
    glow(x, y, 106, '#ffdb7873')
    dot(x, y, 64, 64, '#100f22b5', 0, '#fff3b15c', 3)
    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) / 2
      dot(x + Math.sin(a) * 22, y + Math.cos(a) * 22, 24, 24, '#16303c', 0, '#ffe6aa', 2)
    }
    dot(x, y, 31, 31, '#16303c')
    dot(x, y, 11, 11, '#e6bb6840', 0, '#ecc467ab', 2)
  }
  for (let i = 0; i < 50; i++) {
    const x = 48 + 46 * (i % 25),
      y = i < 25 ? 31 : 811
    lamp(x, y, 1.1, i + 1)
    const occupants = g.ps.filter((p) => p.points > 0 && (p.points - 1) % 50 === i)
    occupants.forEach((p, n) =>
      dot(x + (n - (occupants.length - 1) / 2) * 13, y - 1, 11, 11, dyes[p.color ?? p.id], 0, cream, 2),
    )
  }
  rect(4, 4, 1192, 832, null, 22, '#ca9055', 5)
}
export function printBoard(canvas, g) {
  const c = canvas.getContext('2d')
  c.setTransform(canvas.width / 1200, 0, 0, canvas.height / 840, 0, 0)
  streets(c, g)
}

export function noteFace(canvas, i) {
  const c = canvas.getContext('2d')
  c.shadowColor = '#ffb63c'
  c.shadowBlur = 13
  tools(c).notation(i, 64, 64, 2.72, '#ffec9c')
}
export function windowMural(canvas) {
  const c = canvas.getContext('2d')
  const { rect, glow, lamp, dot, path, shade } = tools(c)
  rect(0, 0, 1600, 800, shade(0, 800, '#533026', '#b67236'))
  rect(0, 500, 1600, 300, '#ceb484')
  for (let x = 0; x < 1600; x += 36)
    for (let y = 500; y < 800; y += 36) {
      rect(x, y, 36, 36, null, 1, '#8f745c', 1)
      for (const a of [-1, 1]) dot(x + 18, y + 18, 3, 12, '#295a68', a * 0.79)
      dot(x + 18, y + 18, 3, 3, brass)
    }
  const arch = 'M584 538V305A216 216 0 0 1 1016 305V538Z'
  path(arch, shade(80, 500, '#0d1534', '#375290'), '#163e34', 24)
  for (let j = 0; j < 74; j++) {
    const x = 607 + ((j * 147.15) % 385),
      y = 134 + ((j * 99.91) % 376)
    if (y < 315 && Math.hypot(x - 800, y - 305) > 194) continue
    dot(x, y, j % 3 ? 1.4 : 2, 1.9, cream)
    if (j % 6 === 0) glow(x, y, 11, '#fffceb9e')
  }
  rect(789, 86, 22, 450, '#163e34')
  rect(584, 284, 440, 21, '#163e34')
  for (const x of [424, 1176]) {
    glow(x, 292, 274)
    lamp(x, 292, 4.3)
  }
}

// The private restaurant mat. Static print is cached between frames. Only
// the performers and the notes are repainted during play.
export function restaurant(canvas, p, clock, active, resident) {
  const back = document.createElement('canvas')
  back.width = canvas.width = 820
  back.height = canvas.height = 478
  const { rect, dot, label, shade, glow, place, path, star, lamp, meeple, notation } = tools(
    back.getContext('2d'),
  )
  const suit = dyes[p.color ?? p.id]
  rect(0, 0, 820, 478, shade(5, 430, '#85411f', '#3c1922'))
  for (let i = 0; i < 45; i++)
    for (let j = 0; j < 4; j++) {
      const x = 18.25 * i,
        y = 112 + j * 18
      rect(x, y, 18, 18, '#d0a880')
      for (const a of [-1, 1]) dot(x + 9, y + 9, 1.7, 6, '#4e646a', a * 0.78)
    }
  for (let x = 0; x < 840; x += 22)
    for (let y = 186; y < 398; y += 22)
      rect(x, y, 22, 22, ((x + y - 186) / 22) % 2 ? '#6d3331' : '#59262b')
  rect(0, 0, 107, 200, suit, 9)
  for (let i = 1; i <= 6; i++) {
    const y = 209 - 31 * i
    dot(24, y, 14, 14, '#ffce5a', 0, cream)
    label(tuning.hire[i] ?? '★', 24, y, 18, black)
    label(i, 50, y, 23, cream)
    for (let k = 0; k < tuning.applause[i]; k++) meeple(70 + k * 11, y, 0.42, black)
  }
  for (const x of [132, 277, 452, 603, 788]) lamp(x, 47, 1.39)
  rect(614, 86, 206, 69, '#522420', 6, brass)
  rect(604, 85, 216, 12, '#37111c', 4)
  label('BAR', 708, 59, 34, cream)
  for (let i = 0; i < 2; i++) {
    const x = 664 + 89 * i
    rect(x - 5, 147, 10, 40, black)
    dot(x, 147, 29, 10, '#af6234')
    meeple(x, 126, 1.27, woodcuts[p.bar[i]] || '#391a1de0')
  }
  for (let i = 0; i < 3; i++) {
    const x = 146 + i * 260,
      y = 298
    if (i === 2 && p.track < 5) {
      rect(x - 110, 209, 220, 178, '#3f1923', 12, '#ffdf9c', 2)
      place(x, y, 1, () => {
        path(
          'M26 5L44 -11V-45Q0 -30 -57 -65L-31 2L28 -23V6Z',
          shade(-63, 81, '#ffbf42', '#9f4615'),
          brass,
        )
        dot(-44, -32, 23, 42, '#752327', -0.44, brass, 5)
        rect(-51, 9, 110, 36, '#8b3e1c', 4, brass)
        dot(0, 8, 54, 10, black, 0, brass)
        dot(0, 8, 15, 5, brass)
        label('名誉 5 解锁', 0, 67, 22, cream)
      })
      continue
    }
    const people = p.criticAt === i ? [3] : p.tables.find((t) => t.table === i)?.people || []
    dot(x, y + 24, 95, 63, black)
    dot(x, y, 94, 67, '#921d2f', 0, '#d5a35a', 6)
    dot(x, y, 72, 56, '#b13e30', 0, '#ffe7a7', 1)
    for (let j = 0; j < i + 2; j++) {
      const a = (j * 2 * Math.PI) / (i + 2) + 0.18
      const dx = Math.cos(a),
        dy = Math.sin(a)
      dot(x + dx * 54, y + dy * 38, 22, 15, cream, 0, brass)
      dot(x + dx * 54, y + dy * 38, 14, 10, '#dbb783')
      meeple(x + dx * 96, y + dy * 63, 1.36, woodcuts[people[j]] || '#331a22cf')
    }
    rect(x - 5, y - 26, 10, 36, cream)
    dot(x, y - 30, 4, 9, brass)
    glow(x, y - 30, 81)
  }
  rect(0, 397, 820, 81, suit, 10)
  for (let i = 0; i < 8; i++) {
    const x = 22 + 50 * i
    rect(x, 423, 40, 40, '#35122778', 5, '#fff4ae91')
    if (i >= p.track) {
      rect(x, 419, 38, 38, suit, 3, cream, 2)
      path('M' + x + ' 419l7 -5h38l-7 5Z', '#fff9')
    }
    if (i === 4) label('4人', x + 20, 411, 17, cream)
    if (i === 7) star(x + 20, 411, 13)
  }
  for (let i = 0; i < 4; i++) {
    const x = 466 + i * 75
    rect(x - 27, 409, 56, 56, p.notes[i] ? cream : '#23142c36', 5)
    notation(i, x, 437, 1.19, p.notes[i] ? black : '#fff6')
    if (p.notes[i] > 1) {
      dot(x + 21, 456, 13, 13, black)
      label(p.notes[i], x + 21, 456, 18, cream)
    }
  }
  meeple(777, 437, 1.3, suit)
  const c = canvas.getContext('2d')
  const ink = tools(c),
    motion = !matchMedia('(prefers-reduced-motion: reduce)').matches
  const lastVariants = p.band.map((m, i) => likeness(i, m?.name ?? (i === 1 ? resident : undefined)))
  let last = -1000,
    still = false
  function draw(ms) {
    if (!canvas.isConnected) return
    if (motion) requestAnimationFrame(draw)
    if (ms - last < 55) return
    const singing = motion && active()
    if (still && !singing) return
    still = !singing
    last = ms
    c.drawImage(back, 0, 0)
    const frame = singing ? clock(ms / 1000) : { count: 0, voice: 0 },
      phase = frame.count
    for (let i = 0; i < 3; i++) {
      const x = 205 + i * 155,
        m = p.band[i]
      ink.portrait(i, lastVariants[i], x, 100, 1.98, Math.sin((phase * Math.PI) / (i + 1)), frame.voice)
      if (m) {
        ink.rect(x + 28, 15, 38, 38, cream, 6)
        ink.label(fame(m), x + 47, 34, 28, black)
      }
      if (singing && (i !== 1 || frame.melody)) {
        const age = ((phase + i * 1.5) % 4) / 4
        c.globalAlpha = Math.sin(Math.PI * age)
        ink.notation(i + 1, x - 42 - 12 * Math.sin(age * 3), 94 - age * 70, 0.89, '#ffdb79')
        c.globalAlpha = 1
      }
    }
  }
  draw(performance.now())
}

// Only the board's architecture expands with the table. These ink layers
// occupy exactly the same shop locations but keep a square screen unit.
export function liveStreet(canvas, g, spread, t, frame, night) {
  const c = canvas.getContext('2d')
  c.setTransform(canvas.width / 1200, 0, 0, canvas.height / 840, 0, 0)
  c.clearRect(0, 0, 1200, 840)
  const { rect, dot, place, glow, path, notation, portrait } = tools(c)
  const aspect = (12.16 * spread) / 7.36 / (1200 / 840)
  function puppet(x, y, draw) {
    c.save()
    c.translate(x, y)
    c.scale(1 / aspect, 1)
    draw()
    c.restore()
  }
  const beat = frame.count
  const tint = ['#ff985d', '#86e5ff', '#ffdc79'][night] ?? cream
  for (const x of [345, 855, 980, 1130]) glow(x, 205, 48 + 9 * Math.sin(t * 2 + x), '#ffcd8366')
  // The audience is made up of the actual seats left in each street group.
  function audience(color, k) {
    const coat = woodcuts[color],
      face = ['#efad7c', '#ba714d', '#f6c18e'][k % 3]
    const step = Math.sin(2 * t + k * 2.7)
    dot(0, 27, 21, 5, '#090815a6')
    for (const sign of [-1, 1]) {
      dot(sign * 7, 19 + sign * step * 2, 4, 9, black)
      dot(sign * 8, 26 + sign * step * 2, 6, 3, '#120d19')
    }
    place(
      0,
      -3 + 1.8 * step,
      1,
      () => {
        path('M-10 -7Q-18 0 -16 17Q0 23 16 17Q16 -5 10 -7Z', coat, cream, 1.5)
        path('M-7 -6L1 7L8 -6Z', '#fff1c5')
        path('M-16 16L-9 3V17Z', '#170c2744')
        dot(0, -15, 12, 13, face, 0, black, 1)
        path('M-12 -12Q-19 -33 1 -31Q16 -31 13 -15L3 -23L-7 -20L-9 -10Z', black)
        for (const s of [-1, 1]) {
          dot(s * 4, -14, 1.3, 1.9, black)
          const lift = 4 * Math.sin(beat * 1.6 + k + s)
          dot(s * 14, 3, 4.9, 10, coat, s * 0.35, cream, 1)
          dot(s * (13 + lift * 0.6), 7 + lift, 3.8, 4, face)
        }
        path('M-2 -9Q1 -6 4 -10', null, '#953927', 1.6)
        if (k % 2 || color === 3) {
          rect(-11, -34, 22, 8, coat, 3, black)
          rect(-15, -27, 30, 4, coat, 2, black)
        }
        if (color === 3) {
          for (const s of [-1, 1]) dot(s * 5, -14, 4.5, 4, null, 0, black, 1.5)
          rect(1, 0, 14, 15, cream, 2, black)
          rect(3, 5, 9, 1, black)
          rect(3, 9, 7, 1, black)
        } else dot(1, 10, 1.8, 2, brass)
      },
      0.06 * step,
    )
  }
  for (const [type, x] of [147, 600, 1053].entries()) {
    const street = g.street[type]
    const people = [...street.people, ...(street.critic ? [3] : [])]
    people.forEach((color, i) => {
      const px = x + (i - (people.length - 1) / 2) * 49
      puppet(px + Math.sin(t * 0.86 + i * 4) * 4, 376, () =>
        place(0, 0, 1.34, () => audience(color, type * 5 + i)),
      )
    })
    g.market[type].slice(0, 6).forEach((m, i) => {
      const a = x + 85 * ((i % 3) - 1),
        y = 125 + 126 * Math.floor(i / 3)
      const pulse = Math.sin((beat * Math.PI) / (type + 1) + i * 0.52)
      puppet(a, y - 10, () => portrait(type, likeness(type, m.name), 0, 0, 0.92, pulse, frame.voice))
      if (i === Math.floor(t * 0.45 + type) % g.market[type].length) {
        const u = (t * 0.64 + type * 0.26) % 1
        c.globalAlpha = Math.sin(Math.PI * u)
        puppet(a + 25 + 3 * Math.sin(6 * u), y - 5 - 39 * u, () =>
          notation(type + 1, 0, 0, 0.65, '#ffed8f'),
        )
        c.globalAlpha = 1
      }
    })
    const bx = 420 + type * 180
    const artist = g.bill[type]
    if (artist)
      puppet(bx, 518, () =>
        portrait(type, likeness(type, artist.name), 0, 0, 0.96, Math.sin(beat * 2), frame.voice),
      )
    for (let j = 0; j < 14; j++)
      for (const d of [-1, 1]) {
        if ((j + Math.floor(beat * 0.75)) % 5 > 1) continue
        const u = bx + 66 * d,
          v = 460 + j * 12
        glow(u, v, 15, '#ffdc59bf')
        dot(u, v, 3.5 / aspect, 3.5, tint)
      }
  }
  // Passing silhouettes inside the yellow funicular, warm pools of lamplight.
  for (const i of [0, 3, 4]) {
    puppet(957 + i * 55, 630 + 3 * Math.sin(t * 3 + i), () => {
      dot(0, -4, 13, 15, '#dd974f')
      dot(0, -12, 14, 10, black)
      rect(-18, 9, 36, 29, ['#662438', '#142f42', '#8e451d'][i % 3], 9)
    })
  }
  for (const x of [950, 1165]) glow(x, 710, 50 + 9 * Math.sin(t * 3), '#fff7c286')
  for (const x of [268, 915]) {
    for (let n = 0; n < 8; n++) {
      const u = (t * 0.15 + n * 0.173) % 1
      c.globalAlpha = 0.85 * Math.sin(Math.PI * u)
      puppet(x + 14 * Math.sin(t + n), 78 + 210 * u, () =>
        place(0, 0, 1, () => rect(-2, -5, 4, 10, tint), 5 * u + n),
      )
    }
  }
  c.globalAlpha = 1
}
