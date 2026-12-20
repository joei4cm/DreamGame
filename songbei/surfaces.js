import * as T from 'three'
import { randomSequence } from './geometry.js'

function paint(w, h, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  draw(canvas.getContext('2d'), w, h)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}

function gradient(ctx, h, ...colors) {
  const g = ctx.createLinearGradient(0, 0, 0, h)
  colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c))
  return g
}
function rect(ctx, color, ...args) {
  ctx.fillStyle = color
  ctx.fillRect(...args)
}
function text(ctx, s, x, y, size, color, width) {
  ctx.fillStyle = color
  ctx.font = '900 ' + size + 'px "Noto Serif CJK SC",serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(s, x, y, width)
}

// One repeat spans the intersection and four half-streets. Ruts continue through the crossing.
export function pavement(scene) {
  const rand = randomSequence(12)
  const map = paint(2048, 2048, (c, w, h) => {
    rect(c, '#35425b', 0, 0, w, h)
    for (let i = 0; i < 11500; i++) {
      rect(
        c,
        rand() < 0.5 ? '#17172f26' : '#a1bfd315',
        rand() * w,
        rand() * h,
        rand() * 60,
        rand() * 12,
      )
    }
    c.translate(w / 2, h / 2)
    c.scale(w / 40, h / 40)
    for (let j = 0; j < 4; j++) {
      c.rotate(Math.PI / 2)
      rect(c, '#ce9759', -0.065, 11, 0.13, 10)
      for (let i = 0; i < 9; i++) rect(c, '#abb8c5', -6 + i * 1.4, 8, 0.69, 1.95)
      rect(c, '#a9b4c4', -6.8, 10.65, 13.6, 0.11)
      rect(c, '#93a7bc', 7.04, 7, 0.12, 14)
      for (const x of [2.55, 4.04, 5.46, 6.98]) {
        rect(c, '#0d18323b', x, 0, 0.34, 20)
        for (let i = 0; i < 1800; i++)
          rect(
            c,
            rand() < 0.7 ? '#20264126' : '#c6edf224',
            x + rand() * 0.61 - 0.14,
            rand() * 20,
            0.04,
            0.22,
          )
      }
      for (let i = 0; i < 6000; i++)
        rect(
          c,
          '#bfdbed28',
          7.6 - Math.pow(rand(), 3) * 1.42,
          7.4 + rand() * 13,
          rand() * 0.28,
          0.07,
        )
      for (let i = 0; i < 4900; i++)
        rect(c, '#17162728', rand() * 20, rand() * 20, rand() * 0.3, 0.05)
      for (let i = 0; i < 14; i++) {
        let x = rand() * 7,
          y = rand() * 18
        c.beginPath()
        c.moveTo(x, y)
        for (let n = 0; n < 9; n++) c.lineTo((x += rand() * 0.45 - 0.15), (y += rand() * 0.32))
        c.lineWidth = 0.026
        c.strokeStyle = '#161f3577'
        c.stroke()
      }
      rect(c, gradient(c, 19, '#8ea1bf', '#dae4ed'), 7.48, 7.48, 13, 13)
      for (let i = 0; i < 2000; i++)
        rect(c, '#646a8730', 7.5 + rand() * 12.5, 7.5 + rand() * 12.5, rand() * 0.31, 0.055)
    }
  })
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.repeat.set(5, 7)
  const street = new T.Mesh(new T.PlaneGeometry(200, 280), new T.MeshLambertMaterial({ map }))
  street.position.z = 40
  street.receiveShadow = true
  street.rotation.x = -Math.PI / 2
  scene.add(street)
  return street.material
}

export function surfaces() {
  const materials = {},
    rand = randomSequence(121)
  const pane = (map, extra = {}) => ['pane', new T.MeshBasicMaterial({ map, ...extra })]
  const glass = paint(256, 128, (c, w, h) => {
    rect(c, gradient(c, h, '#7592ae', '#3b5876', '#1d304b', '#162032'), 0, 0, w, h)
    for (const x of [0, 118, 143, 161, 229]) {
      c.beginPath()
      c.moveTo(x, 0)
      c.lineTo(x + 76, 128)
      c.lineTo(x + 112, 128)
      c.lineTo(x + 24, 0)
      c.fillStyle = '#adddff18'
      c.fill()
    }
    for (let j = 0; j < 6; j++)
      rect(c, '#ffd38546', j * 44, 39 + rand() * 25, rand() * 7, rand() * 8)
  })
  materials.glass = ['cab', new T.MeshBasicMaterial({ map: glass })]
  const brick = paint(512, 512, (c, w, h) => {
    rect(c, '#aa9b98', 0, 0, w, h)
    for (let j = 0; j < 32; j++)
      for (let i = -1; i < 8; i++) {
        const x = i * 64 + (j % 2) * 32,
          y = j * 16
        const v = Math.floor(rand() * 52 + 188)
        rect(c, 'rgb(' + v + ',' + (v - 7) + ',' + (v - 9) + ')', x, y, 62, 14)
        rect(c, '#653d372e', x, y, 62, 2)
      }
    for (let i = 0; i < 9000; i++)
      rect(c, '#42281b16', rand() * 512, rand() * 512, rand() * 7, rand() * 4)
  })
  brick.wrapS = brick.wrapT = T.RepeatWrapping
  const wall = new T.MeshLambertMaterial({ map: brick })
  // Project the brick courses in metres, independent of the building proportions.
  wall.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      '#include <uv_vertex>',
      `#include <uv_vertex>
    vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
    vMapUv=vec2(p.x+p.z,p.y)/4.;`,
    )
  }
  materials.brick = ['box', wall]
  for (const lit of [false, true]) {
    materials[lit ? 'warm' : 'cold'] = pane(
      paint(192, 224, (c, w, h) => {
        rect(
          c,
          gradient(
            c,
            h,
            ...(lit
              ? ['#ffd17b', '#ffeaac', '#d17943', '#87392c']
              : ['#7796bc', '#303f5c', '#152238']),
          ),
          0,
          0,
          w,
          h,
        )
        if (lit) {
          for (let i = 0; i < 15; i++) rect(c, '#92392024', rand() * w, 0, rand() * 20, 224)
          for (let i = 0; i < 12; i++)
            rect(c, '#4120357a', rand() * w, 150 + rand() * 60, rand() * 22, 96)
          rect(c, '#fffbda', 56, 64, 80, 9)
        } else {
          c.fillStyle = '#d3f5ff19'
          c.beginPath()
          c.moveTo(0, 185)
          c.lineTo(120, 0)
          c.lineTo(163, 0)
          c.lineTo(10, 224)
          c.fill()
        }
        for (const x of [0, 91, 183]) rect(c, '#282635', x, 0, 9, h)
        for (const y of [0, 49, 215]) rect(c, '#2b2937', 0, y, w, 9)
        rect(c, '#130d2359', 0, 0, w, 22)
      }),
    )
  }
  for (const [name, alpha, blend] of [
    ['shade', 0.84, false],
    ['pool', 0.76, true],
    ['halo', 0.68, true],
    ['mist', 0.32, false],
  ]) {
    materials[name] = pane(
      paint(128, 128, (c, w, h) => {
        const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
        for (const [r, a] of [
          [0, 1],
          [0.23, name === 'halo' ? 0.4 : 0.84],
          [0.6, 0.22],
          [1, 0],
        ])
          g.addColorStop(r, 'rgba(255,255,255,' + a * alpha + ')')
        rect(c, g, 0, 0, w, h)
      }),
      {
        transparent: true,
        depthWrite: false,
        blending: blend ? T.AdditiveBlending : T.NormalBlending,
      },
    )
  }
  function sign(put, name, x, y, z, w, h, bg = '#932833', ink = '#ffe6a2', a = 0) {
    const key = name + bg + ink
    if (!materials[key]) {
      const vertical = h > w * 1.4
      const width = vertical ? 128 : Math.round((144 * w) / h),
        height = vertical ? Math.round((128 * h) / w) : 144
      materials[key] = pane(
        paint(width, height, (c, W, H) => {
          rect(c, bg, 0, 0, W, H)
          rect(c, gradient(c, H, '#ffffff24', '#00000000', '#14091646'), 0, 0, W, H)
          c.strokeStyle = ink
          c.lineWidth = 3
          c.strokeRect(6, 6, W - 12, H - 12)
          c.shadowColor = '#21121a'
          c.shadowOffsetY = 5
          c.shadowBlur = 6
          if (vertical)
            Array.from(name).forEach((s, i) =>
              text(c, s, W / 2, ((i + 0.53) * H) / name.length, 94, ink, W * 0.83),
            )
          else text(c, name, W / 2, H * 0.53, 100, ink, W * 0.9)
        }),
      )
    }
    put(key, x, y, z, w, h, 1, 0xffffff, a)
  }
  for (const movie of [false, true]) {
    materials[movie ? 'movie' : 'poster'] = pane(
      paint(256, 384, (c, w, h) => {
        rect(c, '#e7cd98', 0, 0, w, h)
        rect(c, movie ? '#153955' : '#ad2820', 9, 9, w - 18, h - 18)
        c.fillStyle = movie ? '#d56b33' : '#ffce64'
        c.beginPath()
        c.arc(128, 154, 96, 0, 2 * Math.PI)
        c.fill()
        text(c, movie ? '夜 班' : '1996', 128, 48, 43, '#fff3bb', 214)
        if (movie) {
          for (let i = 0; i < 13; i++) {
            const y = 106 + rand() * 108
            rect(c, '#121c37', 9 + i * 18, y, 18, 271 - y)
            for (let j = 0; j < 4; j++) rect(c, '#ffc678', 12 + i * 18, y + 7 + j * 12, 6, 5)
          }
          text(c, '今 晚 放 映', 128, 295, 37, '#ffe5bd', 212)
        } else {
          c.save()
          c.translate(128, 153)
          c.rotate(-0.785)
          rect(c, '#d42e1d', -74, -74, 148, 148)
          c.restore()
          text(c, '福', 128, 154, 125, '#ffdfa0', 153)
          text(c, '新 春 联 欢', 128, 295, 41, '#ffe3ae', 205)
        }
        text(c, movie ? '20 : 15' : '松北工人文化宫', 128, 341, 27, '#ffdb87', 221)
      }),
    )
  }
  materials.clock = pane(
    paint(256, 256, (c) => {
      rect(c, '#312332', 0, 0, 256, 256)
      c.translate(128, 128)
      c.beginPath()
      c.arc(0, 0, 121, 0, Math.PI * 2)
      c.fillStyle = '#ffe4a3'
      c.fill()
      for (let i = 0; i < 12; i++) {
        c.rotate(Math.PI / 6)
        rect(c, '#452d29', -5, -113, 10, 22)
      }
      c.rotate(Math.PI / 3)
      rect(c, '#321e28', -5, -85, 10, 90)
      c.rotate(-Math.PI)
      rect(c, '#321e28', -8, -67, 16, 74)
    }),
  )
  return { materials, sign }
}
