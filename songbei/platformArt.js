// Hand-painted layers share a 1000 × 435 aperture. Only the torch mask,
// foreground flakes, lamps and actors need to move.
export function plate() {
  const c = document.createElement('canvas')
  c.width = 1000
  c.height = 435
  return c
}
function ink(c) {
  const box = (x, y, w, h, col, r = 0) => {
    c.fillStyle = col
    c.beginPath()
    c.roundRect(x, y, w, h, r)
    c.fill()
  }
  const oval = (x, y, w, h, col) => {
    c.fillStyle = col
    c.beginPath()
    c.ellipse(x, y, w, h, 0, 0, 7)
    c.fill()
  }
  const text = (msg, x, y, size, col) => {
    c.fillStyle = col
    c.font = 'bold ' + size + 'px serif'
    c.textAlign = 'center'
    c.fillText(msg, x, y)
  }
  const fade = (y, h, a, b) => {
    const l = c.createLinearGradient(0, y, 0, y + h)
    l.addColorStop(0, a)
    l.addColorStop(1, b)
    return l
  }
  const lamp = (x, y, r, color) => {
    const g = c.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, color)
    g.addColorStop(1, 'transparent')
    box(x - r, y - r, r * 2, r * 2, g)
  }
  return { box, oval, text, fade, lamp }
}
export function stillLife() {
  const plateCanvas = plate(),
    c = plateCanvas.getContext('2d')
  const { box, oval, text, fade, lamp } = ink(c)
  let seed = 86
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 6; i++) {
    const y = i * 84
    box(0, y, 1000, 84, fade(y, 84, '#76402d', '#372426'))
    for (let j = 0; j < 110; j++)
      box(
        random() * 1000,
        y + random() * 84,
        random() * 240,
        random() * 2,
        random() > 0.5 ? '#170b1138' : '#ffc86e1a',
      )
    box(0, y, 1000, 3, '#201620')
  }
  function prop(x, y, a, draw) {
    c.save()
    c.translate(x, y)
    c.rotate(a)
    c.shadowBlur = 13
    c.shadowColor = '#100b10db'
    c.shadowOffsetY = 10
    draw(() => {
      c.shadowBlur = 0
      c.shadowOffsetY = 0
      c.shadowColor = 'transparent'
    })
    c.restore()
  }
  prop(756, 154, 0.14, (clear) => {
    box(-178, -176, 350, 368, '#153739', 8)
    clear()
    box(-166, -159, 325, 338, '#9e8061')
    box(-162, -163, 321, 335, fade(-165, 346, '#c6ab77', '#ecdfb3'))
    text('松 北 站   •   寄 存 簿', 0, -92, 23, '#353734')
    for (let j = -62; j < 171; j += 40) box(-141, j, 285, 1, '#645843')
    for (let j = -140; j < 144; j += 67) box(j, -62, 1, 229, '#645843')
    for (let i = 0; i < 5; i++) text('0' + (316 + i), -107, -34 + i * 40, 20, '#343735')
    box(-144, -21, 279, 38, '#a4362427')
    text('02', -42, 6, 21, '#282939')
    for (let j = 0; j < 6; j++)
      if (j !== 1)
        for (let i = 0; i < 23; i++)
          box(42 + random() * 70, j * 40 - 47 + random() * 8, random() * 9, random() * 4, '#293247bd')
    box(-34, -161, 68, 12, '#bf9757', 3)
  })
  prop(383, 79, -0.16, (clear) => {
    box(-132, -92, 264, 184, '#10141a', 14)
    clear()
    box(-126, -88, 252, 174, fade(-88, 155, '#47504e', '#252529'), 12)
    box(-114, -73, 228, 122, '#a69672', 5)
    box(-111, -69, 222, 112, '#272928', 5)
    for (let x = -95; x <= 100; x += 12) box(x, -54, 4, 64, '#131719')
    box(0, -60, 100, 95, '#292426')
    box(7, -53, 84, 43, '#eaa957')
    for (let i = 0; i < 15; i++) box(11 + i * 5, -48, 1, i % 4 ? 10 : 19, '#632620')
    box(33, -53, 2, 43, '#a32414')
    text('FM  96', 47, -16, 13, '#1d2017')
    for (const x of [24, 72]) {
      oval(x, 12, 20, 20, '#bb9459')
      oval(x, 12, 15, 15, '#222526')
    }
    text('红 星    •    1996', 0, 73, 17, '#dbb476')
  })
  prop(98, 100, 0, (clear) => {
    box(-102, -22, 68, 70, '#d1d1b6', 24)
    box(-91, -11, 60, 48, '#432728', 24)
    oval(0, 0, 79, 77, '#1a2530')
    clear()
    oval(0, 0, 74, 71, '#efe7c7')
    oval(0, 0, 62, 59, '#99704f')
    oval(0, 2, 57, 54, '#2d1611')
    lamp(-21, -27, 43, '#ecc07299')
    oval(18, 32, 21, 3, '#bb7a41')
  })
  prop(241, 304, -0.19, (clear) => {
    box(-127, -71, 254, 142, '#e1b084', 5)
    clear()
    for (let i = -111; i < 118; i += 8) box(i, -62, 1, 124, '#8d3e3221')
    for (const y of [-61, 60]) box(-117, y, 234, 2, '#973c32')
    text('松 北    →    哈 尔 滨', 0, -25, 20, '#33282c')
    text('№ 0317', -47, 31, 22, '#87271c')
    c.rotate(-0.25)
    box(12, -5, 87, 41, '#a62b1f')
    box(15, -2, 81, 35, '#e5b28c')
    text('注销', 56, 25, 26, '#97231a')
    oval(-115, 0, 11, 11, '#48222a')
  })
  prop(531, 353, -0.42, (clear) => {
    box(-10, -9, 100, 18, '#af7135', 4)
    clear()
    box(4, -8, 84, 4, '#ffdd95')
    for (const x of [54, 66, 80]) box(x, -4, 9, x === 66 ? 18 : 30, '#d5a153')
    oval(-18, 0, 28, 26, '#e0b565')
    oval(-18, 0, 18, 16, '#51312a')
    box(-104, -33, 78, 62, '#164449', 9)
    box(-99, -28, 68, 52, '#316362', 7)
    text('02', -66, 10, 32, '#eeddab')
  })
  prop(906, 369, -0.85, (clear) => {
    box(-100, -17, 204, 34, '#242d36', 12)
    clear()
    box(-100, -13, 204, 7, '#777779', 3)
    box(-47, -17, 6, 34, '#e8b86c')
    box(-99, -16, 57, 4, '#f5cc81')
  })
  for (let i = 0; i < 11000; i++) box(random() * 1000, random() * 435, 1.4, 1.5, '#301b192a')
  return plateCanvas
}
export function sweep(c, art, pos, finds, objects) {
  const { box, text } = ink(c)
  c.drawImage(art, 0, 0)
  const g = c.createRadialGradient(...pos, 42, ...pos, 265)
  for (const [at, col] of [
    [0, '#ffd79022'],
    [0.39, '#ffc77815'],
    [0.55, '#11233386'],
    [1, '#041321da'],
  ])
    g.addColorStop(at, col)
  box(0, 0, 1000, 435, g)
  objects.forEach(([x, y, w, h], i) => {
    if (!(finds & (1 << i))) return
    c.strokeStyle = '#e2cd8d'
    c.lineWidth = 3
    c.beginPath()
    c.ellipse(x, y, w + 8, h + 12, 0, 0, 7)
    c.stroke()
    text('✓', x + w - 8, y - h + 14, 38, '#ffdf96')
  })
}
export function stationPlate() {
  const a = plate(),
    c = a.getContext('2d')
  const { box, text, fade, lamp, oval } = ink(c)
  box(0, 0, 1000, 435, fade(0, 300, '#101d32', '#637c80'))
  for (let i = 0; i < 19; i++) {
    const x = i * 56,
      h = 43 + Math.sin(i * 57) * 25
    box(x, 117 - h, 58, h + 40, '#172d3d')
    for (let j = 0; j < 3; j++) box(x + 8 + j * 14, 128 - h, 8, 12, (i + j) % 3 ? '#2a4152' : '#d88e52')
  }
  box(0, 125, 1000, 187, fade(125, 187, '#3f5d62', '#0f2529'))
  box(0, 137, 1000, 4, '#bea566')
  for (let i = 0; i < 9; i++) {
    const x = 15 + i * 111
    box(x, 149, 90, 66, '#102328', 6)
    box(x + 5, 153, 80, 56, fade(153, 56, '#b27146', '#f7d291'), 5)
    box(x + 43, 152, 5, 58, '#282626')
    box(x + 4, 169, 83, 5, '#36372f')
    oval(x + 67, 193, 10, 11, '#554137')
    box(x + 53, 201, 31, 9, '#554137', 4)
    lamp(x + 33, 183, 110, '#efaf591f')
  }
  box(0, 228, 1000, 7, '#d6ad6a')
  box(0, 290, 1000, 145, fade(290, 145, '#b1c4c4', '#23394c'))
  for (let i = 0; i < 110; i++) box((i * 13) % 995, 295 + ((i * 119) % 142), 36, 1.5, '#e2eeff33')
  box(0, 302, 1000, 5, '#ffe7af')
  for (const x of [140, 640]) {
    box(x - 9, 0, 19, 320, '#101b28')
    box(x - 16, 280, 34, 44, '#1a2630')
    box(x - 107, 55, 214, 17, '#112231')
    for (const dx of [-86, 86]) {
      lamp(x + dx, 75, 139, '#efac5ba1')
      box(x + dx - 22, 72, 44, 10, '#fff6ce', 5)
    }
    box(x - 64, 92, 128, 45, '#172f43')
    text('松 北  Ⅱ', x, 123, 25, '#edead7')
  }
  return a
}
export function tracking(c, a, s, time, gl, watch) {
  const { box, oval, lamp } = ink(c)
  const offset = (s.metres * 67) % 1000
  c.drawImage(a, -offset, 0)
  c.drawImage(a, 1000 - offset, 0)
  const x = 687 - s.gap * 49
  oval(687, 345, 74, 8, '#11202a8c')
  oval(x, 362, 70, 9, '#1023317d')
  if (!gl) {
    for (const [px, y, col] of [
      [687, 345, '#34394a'],
      [x, 362, '#843d2b'],
    ]) {
      c.save()
      c.translate(px, y)
      const stride = Math.sin((px === x ? s.metres - s.gap : s.metres) * 4.2) * 21
      for (const k of [-1, 1]) {
        c.strokeStyle = '#162032'
        c.lineWidth = 16
        c.beginPath()
        c.moveTo(0, -82)
        c.lineTo(stride * k, -6)
        c.stroke()
      }
      box(-27, -163, 54, 95, col, 19)
      oval(0, -177, 18, 24, '#c89e74')
      oval(watch && px !== x ? -5 : 5, -194, 26, 9, '#171c29')
      box(-22, -162, 45, 13, '#96532f', 6)
      c.restore()
    }
  }
  for (let i = 0; i < 122; i++) {
    const X = (i * 123.8 + 1000 - ((time * ((i % 4) + 1) * 13) % 1000)) % 1000
    oval(X, (i * 173 + time * ((i % 7) + 2) * 15) % 435, 1 + (i % 3), 1 + (i % 3), '#effafa80')
  }
  lamp(925, 250, 245, '#ffb77166')
  box(0, 0, 1000, 110, ink(c).fade(0, 110, '#050b18a8', '#080e1600'))
  box(0, 373, 1000, 62, ink(c).fade(373, 62, '#080e1600', '#061522'))
}

// Close-up insert for the turn of the ticket. The dialogue clock drives
// both faces of the print so stopping or replaying the voice also stops it.
export function ticketInsert(strip) {
  const front = plate(),
    back = plate()
  for (const layer of [front, back]) {
    layer.width = 504
    layer.height = 273
    const c = layer.getContext('2d')
    const { box, text } = ink(c)
    box(0, 0, 504, 273, '#e3bb88')
    for (let j = 0; j < 33; j++) box(0, j * 9, 504, 1, '#86492629')
    c.strokeStyle = '#815436'
    c.lineWidth = 3
    c.strokeRect(10, 10, 484, 253)
    if (layer === front) {
      text('松 北    →    哈 尔 滨', 252, 88, 41, '#493b2a')
      text('№ 0317', 144, 192, 43, '#8c311e')
      c.translate(375, 182)
      c.rotate(-0.25)
      box(-91, -46, 182, 92, '#983627')
      box(-85, -40, 170, 80, '#e4b990')
      text('注 销', 0, 15, 43, '#983627')
    } else {
      text('松 北 站     •     0317', 250, 60, 25, '#74402b')
      text('周', 93, 177, 65, '#342922')
      for (let i of [0, 1]) {
        c.save()
        c.translate(236 + 152 * i, 156)
        c.rotate(i ? 0.38 : -0.46)
        c.strokeStyle = i ? '#9d251dec' : '#832615aa'
        c.lineWidth = 2.3
        for (let j = 1; j < 17; j++) {
          c.beginPath()
          c.ellipse(4 * Math.sin(j * 0.24), j * 0.44, j * 3.2, j * 4.52, 0, j * 0.68, j * 0.68 + 5.8)
          c.stroke()
        }
        c.restore()
      }
    }
    for (let i = 0; i < 3100; i++) box((i * 54.733) % 504, (i * i * 8.592) % 273, 1.9, 1.75, '#4e1d102a')
  }
  const insert = document.createElement('span')
  insert.className = 'turnTicket'
  insert.append(front, back)
  strip.append(insert)
  return (progress, still) => {
    const u = Math.max(0, Math.min(1, (progress - 0.46) * 5))
    const turn = still ? 1 : u * u * (3 - 2 * u)
    insert.style.opacity = still ? '1' : String(Math.max(0, Math.min(1, (progress - 0.29) * 11)))
    front.style.transform = 'rotateY(' + turn * 180 + 'deg)'
    back.style.transform = 'rotateY(' + (turn * 180 - 180) + 'deg)'
  }
}
