import { survey, vistas, explored, veil } from './survey.js'
import { availableStop } from './tales.js'
import { local, inDistrict, recovered, west, east, symbols, used, single } from './world.js'
import { ground, path } from './land.js'
import { road } from './story.js'
import { current } from './journey.js'

const paper = new Map()
function relief(ctx, c, width, height, overview) {
  const img = ctx.createImageData(width, height)
  const dry = [4, 5, 8].includes(c)
  for (let i = 0; i < width; i++)
    for (let j = 0; j < height; j++) {
      const x = overview ? (j / height - 0.5) * 108 : (i / width - 0.5) * 108,
        d = overview ? (i / width) * 144 - 16 : 128 - (j / height) * 144
      const h = ground(c, x, d)
      const a = ground(c, x - 0.35, d) - h,
        b = ground(c, x, d + 0.35) - h
      const ridge = Math.abs(h % 1.5) < 0.046 ? -0.12 : 0
      const light = 0.94 + ridge + 0.33 * (b - a) + 0.046 * Math.sin(i * 51 + j * 91 + i * j)
      const water =
        ((c === 0 || c === 11) && Math.abs(d - 52) < 14 && h < -0.18) || (c === 7 && x > 7 && h < -0.2)
      const base = water
        ? [101, 150, 153]
        : Math.abs(x) < 10
          ? [229, 198, 145]
          : dry
            ? [190, 146, 109]
            : [173, 173, 117]
      const k = (i + j * width) * 4
      for (let n = 0; n < 3; n++) img.data[k + n] = base[n] * light
      img.data[k + 3] = 255
    }
  ctx.putImageData(img, overview ? width * c : 0, 0)
}
function panorama() {
  if (paper.has('all')) return paper.get('all')
  const canvas = document.createElement('canvas')
  canvas.width = 120 * road.length
  canvas.height = 88
  const ctx = canvas.getContext('2d')
  road.forEach((_, c) => relief(ctx, c, 120, 88, true))
  ctx.translate(0, 44)
  ctx.scale(120 / 144, 88 / 108)
  for (const f of [west, east, path]) {
    ctx.beginPath()
    road.forEach((_, c) => {
      for (let d = -16; d < 128; d++) ctx.lineTo(d + 16 + 144 * c, f(c, d))
    })
    ctx.strokeStyle = '#6b3e1f'
    ctx.lineWidth = f === path ? 5 : 1.6
    ctx.stroke()
    if (f === path) {
      ctx.lineWidth = 2.6
      ctx.strokeStyle = '#fff0ad'
      ctx.stroke()
    }
  }
  paper.set('all', canvas.toDataURL())
  return paper.get('all')
}
function chart(c) {
  if (paper.has(c)) return paper.get(c)
  // Relief drawn from the same height function as the 3D ground.
  const canvas = document.createElement('canvas')
  canvas.width = 432
  canvas.height = 576
  const ctx = canvas.getContext('2d')
  relief(ctx, c, 432, 576, false)
  for (const d of [32, 78]) {
    ctx.beginPath()
    ctx.moveTo(216 + west(c, d) * 4, 512 - d * 4)
    ctx.lineTo(216 + east(c, d) * 4, 512 - d * 4)
    ctx.strokeStyle = '#80562f88'
    ctx.lineWidth = 2
    ctx.stroke()
  }
  ctx.translate(216, 512)
  ctx.scale(4, -4)
  for (const f of [west, east, path]) {
    ctx.beginPath()
    for (let d = -16; d <= 128; d++) ctx.lineTo(f(c, d), d)
    ctx.strokeStyle = '#80562f'
    ctx.lineWidth = f === path ? 1.6 : 0.56
    ctx.stroke()
    if (f === path) {
      ctx.strokeStyle = '#ffe5ae'
      ctx.lineWidth = 0.97
      ctx.stroke()
    }
  }
  ctx.fillStyle = '#684225'
  for (const p of road[c].steps) {
    ctx.beginPath()
    ctx.arc(p.x, p.d, 0.91, 0, 7)
    ctx.fill()
  }
  ctx.strokeStyle = '#55331688'
  ctx.lineWidth = 0.4
  ctx.strokeRect(-53, -15, 106, 142)
  paper.set(c, canvas.toDataURL())
  return paper.get(c)
}
export function supplies(s) {
  const a = s.pack
  return (
    '<div class="stock">木料 × ' +
    a.wood +
    '　药草 × ' +
    a.herb +
    '　麦穗 × ' +
    a.grain +
    '　面粉 × ' +
    a.flour +
    '</div>'
  )
}
export function atlas(s, c) {
  survey(s)
  const pos = local(s)
  const coords = (p) => 'left:' + ((p.x + 54) / 108) * 100 + '%;top:' + ((128 - p.d) / 144) * 100 + '%'
  // Offset the three crowded street symbols without shifting their destinations.
  const symbolAt = (p) =>
    coords(
      p.c === 0 && p.d >= 0 && p.d < 12
        ? p.kind === 'ore'
          ? { x: 11, d: 14 }
          : { x: p.kind === 'wood' ? 11 : p.kind === 'fruit' ? -8 : -13, d: p.kind === 'fruit' ? 13 : 1 }
        : p,
    )
  const show = inDistrict[c].filter((p) =>
    p.kind === 'tale'
      ? availableStop(s, p)
      : (!single(p) || !used(s, p)) && (s.pack.pin === p.id || used(s, p) || explored(s, c, p.x, p.d)),
  )
  const pin = (p, list) =>
    '<button data-a="pin' +
    p.id +
    '" class="' +
    (s.pack.pin === p.id ? 'pinned ' : '') +
    (list ? 'site' : 'marker') +
    (p.kind === 'tale' ? ' tale-pin' : '') +
    '" ' +
    (list ? '' : 'style="' + symbolAt(p) + '" title="' + p.name + '"') +
    '><b>' +
    symbols[p.kind] +
    '</b>' +
    (list ? ' ' + p.name + ' ' + (used(s, p) ? '✓' : '') : '') +
    '</button>'
  const percent = (c, d) => ((c + (d + 16) / 144) / road.length) * 100
  return (
    '<div class="districts" style="background-image:url(' +
    panorama() +
    ')"><i style="left:' +
    percent(pos.c, pos.d) +
    '%;top:' +
    ((pos.x + 54) / 108) * 100 +
    '%"></i>' +
    road
      .map(
        (v, i) =>
          '<button title="' +
          v.name +
          '" class="' +
          (i === c ? 'chosen' : '') +
          '" data-a="district' +
          i +
          '">' +
          '<span>' +
          (i + 1) +
          '</span>' +
          '</button>',
      )
      .join('') +
    '</div>' +
    '<div class="cartography"><div class="parchment" data-region="' +
    c +
    '" style="background-image:url(' +
    veil(s, c) +
    '),url(' +
    chart(c) +
    ')">' +
    show.map((p) => pin(p, false)).join('') +
    (s.pack.point?.c === c
      ? '<b class="goal" style="' + coords(s.pack.point) + ';color:#bc2412">✚</b>'
      : '') +
    (c === s.c ? '<b class="goal" style="' + coords(current(s)) + '">◆</b>' : '') +
    (c === pos.c ? '<b class="here" style="' + coords(pos) + ';--angle:' + s.yaw + 'rad">▲</b>' : '') +
    '<strong>N</strong></div>' +
    '<div class="legend"><h3>' +
    road[c].name +
    '</h3><small>▲ 你的位置　◆ 主线目标</small>' +
    '<div class="stamps">' +
    vistas
      .filter((p) => p.c === c)
      .map(
        (p) =>
          '<button class="outline" data-a="vista' +
          p.id +
          '">' +
          (s.chart.found.includes(p.id) ? '✓ ' : '◇ ') +
          p.name +
          '</button>',
      )
      .join('') +
    '</div>' +
    supplies(s) +
    '<div class="destinations">' +
    show.map((p) => pin(p, true)).join('') +
    '</div>' +
    '<small>点图标或空地标记，按 F 引路。敲钟寻找遗物，点燃营火可在营地间往返。</small>' +
    '<div class="trip"><button class="outline" data-a="quiet">' +
    (s.pack.quiet ? '显示主线' : '隐藏主线') +
    '</button><button class="primary" data-a="resume">追踪主线</button></div>' +
    '<small>旅人遗物　' +
    recovered(s) +
    ' / 12　奔跑消耗 −' +
    Math.round((recovered(s) * 60) / 13) +
    '%</small></div></div>'
  )
}
