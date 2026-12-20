// One continuous cartographic plate, in 100 by 130 units per space.
// The ink, watercolor washes, fields and buildings remain when a card is lifted.
export const depth = 1.3
export const cols = 5
export const count = cols * cols
export const valid = (n) => Number.isInteger(n) && n >= 0 && n < count
export const place = (n) => [(n % cols) - 2, (Math.floor(n / cols) - 2) * depth]
export function paper(w, h) {
  const el = document.createElement('canvas')
  el.width = w
  el.height = h
  return el.getContext('2d')
}
export function seed(n) {
  return () => (n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296
}
function grain(c, rng, amount) {
  const { width, height } = c.canvas
  const img = c.getImageData(0, 0, width, height)
  for (let i = 0; i < img.data.length; i += 4) {
    const delta = (rng() - 0.5) * amount
    img.data[i] += delta
    img.data[i + 1] += delta
    img.data[i + 2] += delta
  }
  c.putImageData(img, 0, 0)
}
export function oak() {
  const c = paper(1024, 1024),
    r = seed(391),
    n = 1024
  c.fillStyle = '#4e3027'
  c.fillRect(0, 0, n, n)
  const tones = ['#ffe4ad', '#240d0b', '#240d0b', '#af643b', '#f7b378']
  for (let y = -60; y < 1080; y += r() + 0.3) {
    const a = r() * 4 + 1,
      b = r() * 4
    c.globalAlpha = r() * 0.12
    c.strokeStyle = tones[(r() * 5) | 0]
    c.lineWidth = r() * 2 + 0.4
    c.beginPath()
    for (let x = -10; x < 1040; x += 9) {
      const l =
        Math.sin(x / 107 + y * 0.014) * a + Math.cos(x / 59) * b + Math.sin(x / 320 + y * 0.02) * 8
      const knot =
        18 * Math.exp(-(((x - 465) / 140) ** 2 + ((y - 540) / 52) ** 2)) * Math.sin((y - 540) / 23)
      c.lineTo(x, y + l + knot + r())
    }
    c.stroke()
  }
  for (let y = 84; y < n; y += 203) {
    c.globalAlpha = 0.42
    c.fillStyle = '#210d07'
    c.fillRect(0, y, n, 3)
    c.fillStyle = '#ffc488'
    c.globalAlpha = 0.17
    c.fillRect(0, y + 3, n, 1)
  }
  grain(c, r, 14)
  return c.canvas
}

export function atlas(camps) {
  const c = paper(1200, 1560),
    r = seed(945)
  const ink = '#553b27'
  c.scale(2.4, 2.4)
  c.lineJoin = c.lineCap = 'round'
  function stroke(d, color = ink, w = 0.7, fill = null) {
    const p = new Path2D(d)
    if (fill) {
      c.fillStyle = fill
      c.fill(p)
    }
    if (w) {
      c.strokeStyle = color
      c.lineWidth = w
      c.stroke(p)
    }
  }
  function stamp(x, y, s, fn) {
    c.save()
    c.translate(x, y)
    c.scale(s, s)
    fn()
    c.restore()
  }
  function wash(x, y, radius, color) {
    const g = c.createRadialGradient(x, y, 0, x, y, radius)
    g.addColorStop(0, color)
    g.addColorStop(1, color + '00')
    c.fillStyle = g
    c.fillRect(x - radius, y - radius, 2 * radius, 2 * radius)
  }
  c.fillStyle = '#d9bc87'
  c.fillRect(0, 0, 500, 650)
  wash(38, 30, 210, '#b1b6a8')
  wash(448, 105, 245, '#a68862')
  wash(151, 500, 240, '#deb879')
  wash(455, 524, 205, '#919567')
  for (let i = 0; i < 430; i++) {
    c.globalAlpha = 0.15 + r() * 0.14
    wash(r() * 500, r() * 650, r() * 63 + 14, ['#766749', '#fbe5ae', '#9a8559', '#f2d9aa'][i % 4])
  }
  c.globalAlpha = 1
  // Coast and sea
  const cliffs = 'M -4 134 Q24 143 48 113 T118 77 T140 -6'
  stroke(cliffs, ink, 1, '#8da6a1')
  stroke(cliffs, '#f8e7b6', 3)
  stroke(cliffs, ink, 0.85)
  for (let i = 0; i < 146; i++) {
    const x = r() * 142,
      y = r() * 139
    if (x + y > 139 || (x > 76 && y > 68)) continue
    stamp(x, y, 0.5 + r(), () => stroke('M-4 1Q-2 1 0 0T4 1', i % 3 ? '#ece1bb' : '#5c7469', 0.65))
  }
  // Engraved passes, caravan roads and a tributary
  const roads = [
    'M-2 221 Q66 238 62 171T110 114T158 65T247 153T355 69T502 177',
    'M-4 335Q92 326 133 359T240 331T319 256T426 325T510 363',
    'M-5 532 Q87 483 113 560T168 581Q267 529 324 553T438 570T508 515',
    'M217 -10 Q184 105 246 143T266 268T262 390T216 539T187 670',
    'M100 91 Q144 169 157 212T131 349T80 414T128 556',
    'M321 -3 Q306 186 389 157T437 293T386 455T366 596T413 659',
  ]
  for (const d of roads) {
    stroke(d, '#8f683d', 5)
    stroke(d, '#f7dda5', 4)
    c.setLineDash([1.8, 3])
    stroke(d, '#946c41', 0.8)
    c.setLineDash([])
  }
  const stream =
    'M427 -6C398 57 464 105 399 131S305 197 320 244 S302 324 351 373 S298 427 282 471 S234 527 301 558 S285 620 328 660'
  const creek = 'M513 493 C478 438 441 469 392 432 S361 395 351 373'
  for (const [d, w] of [
    [stream, 11],
    [creek, 6],
  ]) {
    stroke(d, '#886844', w + 3)
    stroke(d, '#f0dab0', w + 1)
    stroke(d, '#769690', w)
    c.setLineDash([10, 14, 6, 11])
    stroke(d, '#d7dbc3', 1)
    c.setLineDash([])
  }
  function bridge(x, y, a) {
    stamp(x, y, 0.95, () => {
      c.rotate(a)
      stroke('M-13 -5 Q-1 -8 13 -5 L13 5 Q0 8 -13 5Z', ink, 0.9, '#ba8c52')
      for (let i = -11; i <= 11; i += 2.5) stroke('M' + i + ' -5v10', ink, 0.5)
      stroke('M-13 -4 Q0 -7 13 -4', '#fce8b1', 1.3)
    })
  }
  bridge(410, 125, 0.84)
  bridge(322, 256, 0.1)
  bridge(352, 402, 0.43)
  bridge(281, 545, -0.4)
  bridge(302, 615, -0.1)
  function fir() {
    stroke('M0 0l5 1 6 -2 -6 -2Z', '#604d33', 0, '#67562e58')
    stroke(
      'M0 -15Q0 -11 -4 -6L-2 -7L-6 -3Q-3 -1 0 -2T6 -3L2 -7L4 -6Q1 -10 0 -15Z',
      ink,
      0.75,
      r() < 0.6 ? '#81805b' : '#6e7752',
    )
    stroke('M0 1V-12 M-1 -6L-3 -4M1 -8L4 -4', ink, 0.56)
    stroke('M-1 -11l-2 4', '#d5d08c', 1)
  }
  function crag() {
    const h = 29 + r() * 21
    stroke(
      'M-29 1 Q-18 -8 -12 -19 L-9 -18 L0 -' + h + ' L7 -24 L11 -23 Q15 -10 30 0',
      ink,
      0.85,
      '#baa078',
    )
    stroke(
      'M0 -' + (h - 1) + ' L-5 -18 L-9 -13L-7 -11L-15 -4L-7 -12L-2 -7L0 -11L6 -4L4 -15L10 -10L5 -21Z',
      ink,
      0.4,
      '#e7ce99',
    )
    for (let i = 0; i < 11; i++) {
      const x = i * 1.95,
        y = Math.max(-h + 4, -h + 2.7 * x + 2)
      if (y <= -5) stroke('M' + x + ' ' + y + 'l-1.5 6 3 4 -1 3', ink, 0.44)
    }
  }
  function hut() {
    stroke('M-7 -4L0 3L16 -1L7 -6', ink, 0, '#6e593e77')
    stroke('M-7 -7L-7 0L0 2L7 0V-7Z', ink, 0.7, '#e4c99b')
    stroke('M-9 -7L-4 -14L5 -14L10 -7L0 -6L-5 -12L-8 -6Z', ink, 0.9, r() < 0.5 ? '#9e522f' : '#786046')
    stroke('M0 -6V1 M-5 0V-5H-3V0M3 -3V-4H5V-3Z', ink, 0.8, '#563223')
    stroke('M-3 -13L1 -8M0 -13L4 -8M3 -13L7 -8', '#e7b078', 0.56)
  }
  for (let i = 0; i < 2550; i++) {
    const x = r() * 500,
      y = r() * 650
    if (x + y < 167) continue
    stamp(x, y, 0.35 + r() * 0.75, () =>
      stroke(i % 3 ? 'M-1 0h3' : 'M-2 -1L0 0L1 -3M1 0L3 -2', '#6147308f', 0.6),
    )
  }
  // Draw each group back to front as on a copperplate map.
  function scatter(x, y, w, h, n, draw, s) {
    const points = []
    for (let i = 0; i < n; i++) {
      const a = r() * 6.283,
        t = Math.sqrt(r())
      points.push([x + Math.cos(a) * t * w, y + Math.sin(a) * t * h])
    }
    points.sort((a, b) => a[1] - b[1]).forEach(([x, y]) => stamp(x, y, s * (0.67 + r() * 0.6), draw))
  }
  for (const [x, y, w, h, n] of [
    [208, 39, 87, 30, 12],
    [326, 96, 68, 52, 12],
    [461, 169, 46, 77, 8],
    [60, 379, 42, 43, 6],
    [186, 618, 71, 55, 7],
    [37, 617, 61, 50, 7],
  ])
    scatter(x, y, w, h, n, crag, 0.98)
  for (const [x, y, w, h, n] of [
    [119, 196, 35, 61, 42],
    [27, 178, 32, 24, 21],
    [255, 206, 32, 61, 42],
    [375, 210, 18, 45, 25],
    [470, 363, 40, 62, 61],
    [25, 280, 20, 56, 24],
    [174, 359, 35, 35, 29],
    [446, 589, 49, 61, 100],
    [31, 475, 46, 31, 38],
    [355, 503, 27, 38, 30],
    [238, 559, 23, 33, 25],
    [273, 95, 34, 25, 24],
    [105, 274, 33, 17, 15],
  ])
    scatter(x, y, w, h, n, fir, 0.95)
  for (const [x, y] of [
    [80, 147],
    [173, 125],
    [439, 57],
    [207, 248],
    [85, 330],
    [278, 320],
    [416, 306],
    [374, 406],
    [167, 455],
    [84, 559],
    [196, 502],
    [276, 612],
    [394, 631],
  ]) {
    scatter(x, y, 27, 17, 6, hut, 1)
  }
  // Tower, outbound sailboat, stained-glass abbey, mill
  stamp(30, 59, 1, () => {
    stroke('M-9 1L0 -2L10 1L3 6H-6Z', ink, 1, '#8d462c')
    stroke('M-1 0V-22L13 -5H0M-3 -16L-9 -4H-3Z', ink, 0.96, '#fff3c6')
  })
  stamp(70, 109, 1, () => {
    stroke('M-7 0L-3 -26H3L7 0Z', ink, 1, '#ead4a8')
    stroke('M-5 -29L0 -35L5 -29ZM-4 -28H4V-23H-4Z', ink, 1, '#91462d')
    stroke('M-5 -27H5', '#ffc863', 2)
    stroke('M-3 -8L4 -10M-2 -16L3 -18', ink, 2)
  })
  stamp(250, 325, 1.35, () => {
    stroke('M-22 10L-3 17L24 9L19 -4L-18 -4Z', ink, 0.8, '#957748')
    for (const [x, y] of [
      [0, -12],
      [-12, -4],
      [13, -6],
      [0, 1],
    ]) {
      stamp(x, y, 1, () => {
        stroke('M-5 6L-5 -9H5V6Z', ink, 0.7, '#f1d29f')
        stroke('M-7 -9L0 -23L7 -9Z', ink, 0.85, '#844431')
        stroke('M-1 -6V-2M2 -6V-2M0 -23V-28L8 -27L0 -25', ink, 1, '#943b2a')
      })
    }
    stroke('M-19 6V-3L-14 -3V1L-9 0V-4H-6V0H5V-4H9V0H14V-4H19V6L0 12Z', ink, 1, '#deb681')
    stroke('M-3 11V6Q0 2 3 6V11', ink, 0.8, ink)
  })
  stamp(95, 453, 1.15, () => {
    stroke('M-9 4L-5 -19L5 -19L9 4Z', ink, 1, '#dbbc83')
    stroke('M-7 -19L0 -27L7 -19Z', ink, 1, '#9d5c48')
    c.translate(0, -15)
    c.rotate(0.43)
    for (let i = 0; i < 4; i++) {
      c.rotate(Math.PI / 2)
      stroke('M0 0V-21H4V-6H0M0 -11H4M0 -16H4', ink, 1, '#f6dfb2')
    }
  })
  for (const n of camps) {
    if (!valid(n)) continue
    const [x, z] = place(n)
    stamp(x * 100 + 250, z * 100 + 325, 1, () => {
      wash(0, 0, 37, '#facf72')
      c.strokeStyle = '#fff4cc'
      c.lineWidth = 2
      c.beginPath()
      c.arc(0, 0, 23, 0, 2 * Math.PI)
      c.stroke()
      const path =
        'M-10 8Q-20 2 -12 -9L-8 -3Q-9 -10 0 -21Q1 -13 8 -7L10 -13Q18 -1 10 8Z M-15 9L12 16L14 12L-13 6Z M-14 12L13 6L15 10L-12 16Z'
      stroke(path, '#fceab8', 4, '#91391d')
      stroke(path, ink, 1)
      stroke('M-4 7Q-8 1 0 -6L1 1L5 -1Q7 5 4 7Z', '#fbd56c', 0, '#ffce6c')
    })
  }
  for (let i = 1; i < 5; i++) {
    stroke('M' + 100 * i + ' 0v650M0 ' + 130 * i + 'h500', '#513819b0', 1.5)
    stroke('M' + (100 * i + 0.6) + ' 0v650M0 ' + (130 * i + 0.6) + 'h500', '#fff0cd', 0.6)
  }
  c.strokeStyle = '#664327'
  c.lineWidth = 3
  c.strokeRect(0, 0, 500, 650)
  c.lineWidth = 0.7
  c.strokeRect(3, 3, 494, 644)
  grain(c, r, 28)
  return c.canvas
}
