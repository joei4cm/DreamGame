import * as T from 'three'
import { paper, seed } from './terrain.js'

// Separate silhouettes leave the profile of the hat, crook, book, basket
// and wings visible even when viewed edge-on at a shallow table angle.
const cuts = [
  [
    16, 96, 15, 83, 10, 70, 12, 52, 22, 41, 18, 29, 9, 22, 14, 15, 26, 14, 35, 3, 63, 2, 71, 13, 90, 17,
    92, 26, 78, 32, 73, 42, 83, 52, 89, 71, 80, 80, 81, 96, 64, 99, 49, 97, 39, 99,
  ],
  [
    9, 96, 13, 86, 7, 60, 13, 48, 18, 46, 14, 23, 6, 17, 13, 6, 30, 10, 55, 4, 65, 10, 81, 12, 79, 23,
    67, 27, 76, 36, 67, 42, 71, 48, 86, 43, 94, 49, 89, 61, 77, 65, 75, 77, 82, 94, 74, 99, 51, 98, 34,
    99,
  ],
  [
    6, 95, 10, 86, 5, 75, 12, 51, 20, 45, 13, 34, 17, 20, 34, 6, 53, 3, 72, 8, 82, 25, 75, 42, 83, 51,
    92, 75, 90, 96, 60, 98, 41, 97, 22, 99,
  ],
  [
    8, 96, 11, 84, 4, 69, 6, 50, 13, 45, 12, 30, 5, 26, 7, 17, 19, 13, 26, 4, 53, 3, 68, 12, 80, 11, 88,
    21, 76, 29, 78, 40, 88, 52, 95, 69, 84, 81, 80, 96, 68, 99, 43, 98, 24, 99,
  ],
  [
    7, 96, 13, 81, 10, 62, 16, 45, 20, 38, 9, 32, 7, 24, 23, 19, 35, 4, 60, 4, 67, 11, 84, 3, 82, 19, 93,
    24, 85, 33, 72, 38, 71, 51, 86, 66, 85, 78, 73, 85, 81, 97, 59, 99, 46, 97, 24, 99,
  ],
  [
    3, 18, 14, 21, 25, 34, 42, 41, 46, 27, 57, 23, 65, 31, 61, 40, 78, 31, 91, 17, 99, 17, 95, 42, 86,
    57, 69, 62, 57, 67, 64, 81, 53, 92, 31, 85, 39, 67, 32, 61, 15, 58, 3, 42,
  ],
]
const ink = '#261817'
const paths = [
  [
    'M14 21Q28 30 78 23Q94 21 78 19Q67 18 63 9Q48 6 39 10Q34 16 14 21 M32 16Q51 21 68 16 M35 13Q43 18 57 15 M25 23Q20 37 36 43L44 40 M74 24Q73 34 67 38 M36 27Q32 38 47 43Q61 49 66 30 M45 43L39 49L48 53L55 46L61 51L65 45',
    'M28 46Q19 51 20 69L34 75L59 76L75 71Q84 53 67 48 M24 58L35 64 M70 55L77 60 M29 75L28 86L23 91Q26 95 44 91L45 77 M54 75L58 91Q77 95 75 90L68 84L67 74 M29 83L43 83 M57 83L67 81',
    'M31 52L49 57L66 49L69 68L50 74L33 68Z M49 57L50 74M34 58L46 61M35 62L46 65M54 60L64 56M54 65L64 61 M21 65L30 61L35 66L30 70M69 59L77 63L75 68L69 65',
  ],
  [
    'M13 14L28 19L37 11L56 9L72 16L59 22Q28 30 13 14 M25 20L28 36L34 31L36 40L43 38L50 45L62 39 Q67 38 61 32L69 31L57 23 M37 25Q35 33 46 36L53 36L62 33 M56 28L65 31 M32 40L27 47L43 52L53 46L61 52L65 45',
    'M30 47Q16 50 15 69L25 77L33 68L28 65L30 58M65 48L77 56L88 48L84 56L72 61L62 59 M35 47L25 79L68 79L61 48 M33 66L67 64L67 69L31 71Z M34 79L32 86L24 92H43L45 80M55 80L62 91L75 92L67 85L66 77',
    'M21 73L17 91 M43 66h8v5h-8Z M43 52L55 62L54 52 M35 48L65 74M63 49L53 58M57 30L65 32',
  ],
  [
    'M22 37Q16 19 44 10Q70 5 76 27L66 47L59 49Q55 45 41 44Z M27 35Q43 29 55 16L66 32Q59 48 39 40L31 43L30 37 M45 25L35 19 M33 31L28 25 M56 39Q64 40 67 34',
    'M34 44Q26 51 23 60L16 80Q47 90 83 81L68 49M29 82L24 93H42L43 85 M55 85L57 93H78L68 83 M59 48Q79 63 69 66L57 63 M21 55L54 51L50 74L26 75Z M22 58Q36 34 53 55 M28 55Q35 45 49 54',
    'M22 61L52 58M24 66L51 63M25 70L50 68M27 55L33 73M35 55L39 74M43 53L45 73 M69 36L64 54L68 49L76 56L70 41 M58 69L61 79',
  ],
  [
    'M11 22Q38 28 80 20L58 17L52 10H29L26 18Z M22 19Q37 23 62 18 M25 25Q10 30 25 42Q18 42 17 51Q24 56 30 49 M61 24Q72 32 63 40L72 45 M25 35L33 26L47 29L52 26L63 33 M32 30Q30 52 59 42L62 33 M36 43L32 50L40 54L48 46L53 51',
    'M28 48Q10 54 14 72L26 76L33 69 M21 57L32 64 M32 54L32 77L51 76 M31 76L30 87L22 92L40 93L43 77 M47 79L49 92L67 91L59 85L60 76 M48 65Q48 77 66 78Q83 78 87 63Q85 48 73 48L59 50Q52 54 48 65 M58 50L47 46L47 60L52 58 M78 49Q90 44 90 60L84 57',
    'M57 60l3 2M76 60l-3 2 M64 65L69 65L66 68Z M66 68Q61 73 58 68M66 68Q70 73 75 68M24 32L27 36 M38 56L39 70',
  ],
  [
    'M13 28Q50 35 86 26L65 23L57 10L36 11L28 24Z M29 21Q40 22 62 18M55 24Q61 13 78 10Q73 24 55 24 M58 22L72 15 M27 31L21 40L28 41Q44 58 65 37L66 30 M35 31Q42 44 61 35 M28 43L24 50L42 55L53 49L64 51',
    'M25 50L17 77L26 72L29 79L35 73L62 78L70 72L63 51 M30 77L32 85L22 92H43L47 76 M53 78L57 92H73L65 85L64 77 M26 52Q18 67 47 66L55 61L50 55L44 59L30 57 M66 58L77 69L66 74 M34 48L61 72',
    'M24 36L33 40L37 37L43 45L49 39L55 42L64 38 M51 60L57 49L61 63 M32 68L60 67L61 71H32Z M29 63L37 63 M56 33L64 36',
  ],
  [
    'M8 25Q20 45 40 44Q42 58 33 57Q17 53 13 46L29 49Q9 42 9 35L21 39L8 25 M91 24Q82 40 59 45Q58 57 69 56Q91 46 92 38L78 46L90 35L76 41Z M43 45L48 32L55 29L61 33L55 40L58 58L51 67L59 82L38 82L46 67L40 55Z',
    'M44 50L49 55L54 49 M45 58L49 62L54 58 M48 70L46 81M51 69L53 82 M58 35L63 36 M46 40L54 42 M48 35L52 36',
  ],
]
// Dark printed areas and fine incised hatching read at different scales.
// Keep the eyes free of the hat band and the edges free of ink bleed.
const blocks = [
  'M25 24Q21 38 35 43L44 41L35 36L40 33L35 30L42 25ZM60 25L65 30L65 38Q76 38 74 24ZM28 84L21 91Q32 96 44 91V85ZM57 84L57 92Q70 94 76 91L66 83ZM32 19Q52 24 70 17L68 15Q50 19 34 16Z',
  'M22 21L26 35L34 30L35 39L42 38L39 32L41 24ZM37 35Q51 43 63 34L58 40L49 46L44 38ZM27 68L69 65V69L31 72ZM32 85L21 92H43L44 86ZM59 86L62 92H77L67 85Z',
  'M28 35Q29 22 44 18L52 19Q40 33 28 35ZM30 85L22 93H44L44 87ZM54 86L56 93H79L68 83ZM35 41Q55 49 64 36Q58 53 46 50Z',
  'M23 24Q12 28 22 40Q14 43 19 51L26 48L31 38L32 31L39 25L57 30L60 38L68 42Q73 31 62 23ZM31 86L21 92L40 93L42 87ZM48 86L49 93L68 91L59 85ZM65 64H70L67 68Z',
  'M22 29Q32 31 37 41L31 42L20 39ZM34 35L40 45L46 41L51 46L56 40L62 42L64 36Q51 40 34 35ZM32 85L21 92H43L44 85ZM54 85L56 92H74L65 84ZM35 18Q50 21 62 15L64 20Q49 25 32 22Z',
  'M8 25Q20 44 45 44L40 56Q22 59 13 46L29 49Q9 42 9 35L21 39ZM91 24Q77 42 55 45L60 57Q86 50 92 38L78 46L90 35L76 41ZM47 65L38 82H59L51 65Z',
]
const strokes = [
  'M19 22L32 21M36 16L41 10M42 16L46 10M50 16L53 12M64 80L67 76M59 81L63 77M39 81L43 77M34 81L38 76M26 51L31 56M70 51L67 56',
  'M42 15L36 19M48 13L42 19M52 14L46 20M59 14L52 20M34 73L31 77M40 73L37 77M63 73L60 77M79 54L84 46L86 47M82 53L89 50',
  'M24 32Q21 19 38 14M57 12L70 25M66 15L72 25M26 77L24 80M32 77L30 81M38 77L36 82M44 77L42 82M50 76L48 82M68 70L70 79M41 35Q45 38 47 35',
  'M31 13L29 18M37 13L35 18M43 13L42 18M53 15L50 19M43 60H46M43 65H46M56 66L46 65M56 68L45 71M78 65L87 62M78 67L88 69',
  'M25 64L20 73M28 68L26 71M31 69L29 73M39 13L38 17M44 12L43 16M49 13L49 15M70 19L73 14',
  'M45 46L51 49L55 45M46 42L51 45L55 43M51 34L54 33',
]
const colors = ['#ffcf44', '#98ca51', '#f07559', '#5bc1ea', '#bd94e2', '#b497eb']
function cut(role) {
  const a = cuts[role]
  const points = []
  for (let i = 0; i < a.length; i += 2) points.push([a[i], a[i + 1]])
  // Round just the saw-cut corners, preserving sharp details in the print.
  const around = (a, b) => {
    const d = Math.hypot(a[0] - b[0], a[1] - b[1])
    const t = Math.min(0.26, 2.8 / d)
    return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
  }
  return points.flatMap((p, i) => [
    around(p, points[(i + points.length - 1) % points.length]),
    around(p, points[(i + 1) % points.length]),
  ])
}
export function print(role, color = colors[role]) {
  const c = paper(300, 300),
    r = seed(66)
  c.scale(3, 3)
  const contour = cut(role)
  c.beginPath()
  for (const [x, y] of contour) c.lineTo(x, y)
  c.closePath()
  c.fillStyle = color
  c.fill()
  c.clip()
  const g = c.createLinearGradient(20, 4, 72, 100)
  g.addColorStop(0, '#fff0b857')
  g.addColorStop(0.52, '#fff7a210')
  g.addColorStop(0.9, '#8d3a0d22')
  c.fillStyle = g
  c.fillRect(0, 0, 100, 100)
  for (let i = 0; i < 130; i++) {
    const y = r() * 100
    c.strokeStyle = i % 3 ? '#fff5ba1b' : '#6e301515'
    c.lineWidth = r() * 0.7
    c.beginPath()
    c.moveTo(0, y)
    c.bezierCurveTo(40, y - 5, 65, y + 3, 100, y - 6)
    c.stroke()
  }
  c.lineCap = c.lineJoin = 'round'
  c.strokeStyle = c.fillStyle = ink
  for (const [i, d] of paths[role].entries()) {
    c.lineWidth = i === 2 ? 1.55 : 2.26
    c.stroke(new Path2D(d))
  }
  c.fill(new Path2D(blocks[role]))
  c.lineWidth = 1.15
  c.stroke(new Path2D(strokes[role]))
  c.lineWidth = 1.8
  if (role !== 5) {
    const [x, y] = [
      [44, 33],
      [44, 27],
      [49, 32],
      [42, 33],
      [45, 33],
    ][role]
    c.beginPath()
    c.ellipse(x, y, 1.48, 2.31, 0, 0, Math.PI * 2)
    c.fill()
    c.beginPath()
    c.ellipse(x + 10, y - 1, 1.32, 2.14, 0, 0, Math.PI * 2)
    c.fill()
    c.stroke(new Path2D('M' + (x + 3) + ' ' + (y + 5) + ' q3 2 6 -1'))
  }
  return c.canvas
}
export function canvasMap(image) {
  const texture = new T.CanvasTexture(image)
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}
export function standee(role, color, image) {
  const path = new T.Shape(cut(role).map(([x, y]) => new T.Vector2(x / 100 - 0.5, 1 - y / 100)))
  const geo = new T.ExtrudeGeometry(path, {
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: 0.019,
    bevelSize: 0.01,
    bevelSegments: 2,
  })
  geo.translate(0, 0, -0.085)
  const pos = geo.attributes.position,
    uv = geo.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) + 0.5, pos.getY(i))
  // Extend the coloured silhouette under the bevel; a transparent edge
  // otherwise samples black in the mipmaps of this tiny wooden figure.
  const face = paper(300, 300)
  face.fillStyle = color || colors[role]
  face.fillRect(0, 0, 300, 300)
  face.drawImage(image, 0, 0)
  const front = new T.MeshLambertMaterial({ map: canvasMap(face.canvas) })
  const edge = new T.MeshLambertMaterial({
    color: new T.Color(color || colors[role]).multiplyScalar(0.66),
  })
  const mesh = new T.Mesh(geo, [front, edge])
  mesh.castShadow = true
  return mesh
}
