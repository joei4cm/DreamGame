import { ink, paper, gold, sepia, random } from './ink.js'
import { treasure } from './goods.js'
import { figure, sheep } from './figures.js'
import { icon } from './sigils.js'
const red = '#b64639',
  blue = '#346279',
  brown = '#894738',
  leaf = '#56844d',
  cream = '#e8bd83'
function house({ line: p, box: b }, tower = false) {
  b(-32, -67, 64, 67, 2, cream, ink)
  b(21, -67, 11, 67, 1, '#9c7254', null)
  p(tower ? 'M-42-64L0-123L42-64Z' : 'M-44-63L-20-91L21-91L44-63Z', red)
  p('M-34-59V0H32V-58M-10 0V-18Q0-33 10-18V0', brown)
  for (const x of [-22, -3, 15]) b(x, -53, 10, 16, 2, gold)
  p('M-36-68L37-68M-30-73L30-73M-22-80H22M-9-90H10', null, sepia, 2)
}
function pine({ line: p }) {
  p('M-4 2L-2-50L6 1Z', brown)
  p('M0-92L21-47L14-49L28-28L17-31L34-8L0-13L-30-8L-19-26L-26-24L-13-50L-18-44Z', leaf, '#223a33', 2)
  p('M0-82L0-9M0-24L16-36M1-38L-9-45M0-51L9-59', null, '#31402d', 2)
}
export function landscape(k, type, seed) {
  const { c, at, oval: e, line: p, box: b, wash, star } = k,
    rand = random(seed + 85)
  const night = type === 2,
    green = type === 1
  c.save()
  if (type > 3) c.globalAlpha = 0.37
  else
    b(
      0,
      0,
      360,
      350,
      0,
      wash(
        240,
        84,
        275,
        ...(night ? ['#548698', '#172c53'] : green ? ['#fff0bc', '#9ecaa5'] : ['#fff2c7', '#7bb7ce']),
      ),
      null,
    )
  e(245, 101, 32, 32, night ? paper : '#ffcf61', null)
  if (night) for (let i = 0; i < 40; i++) star(rand() * 360, rand() * 190, 4, rand() * 4, 1, paper, null)
  for (let i = 0; i < 9; i++) {
    const x = 360 * rand(),
      y = 40 + rand() * 126
    at(x, y, 0.4 + rand() * 0.82, () =>
      p('M-49 0Q-53-9-23-9Q-9-33 11-12Q39-19 36-5L61 0Z', '#fff1cc99', '#fff4dc99', 1),
    )
  }
  for (let i = -1; i < 6; i++) {
    at(60 * i + 10, 229, 0.75 + rand() * 0.55, () => {
      p('M-84 0L-21-82L0-100L12-86L26-76L89 0Z', night ? '#365576' : '#729289', '#3c5d5d', 1.5)
      p(
        'M-36-64L-21-82L0-100L26-76L17-67L11-76L1-62L-11-73L-24-68L-18-80Z',
        night ? '#babab9' : '#ffe7c6',
        null,
      )
      p('M-1-64L-16 0H70L26-76L17-67L11-76Z', '#0528433b', null)
    })
  }
  p('M0 215Q130 166 245 211L360 176V380H0Z', night ? '#1d4151' : green ? '#86a65e' : '#9faa63', '#37493b', 2)
  for (let i = 0; i < 26; i++) {
    const x = rand() * 390 - 15,
      y = 194 + rand() * 63
    at(x, y, 0.18 + rand() * 0.39, () => {
      if (rand() < 0.2) house(k)
      else pine(k)
    })
  }
  p(
    'M0 253Q100 217 201 254Q264 241 360 230V370H0Z',
    night ? '#38533f' : green ? '#749248' : '#b5ba71',
    '#38402e',
    2,
  )
  p(
    'M230 221Q14 266 172 268Q337 278 78 364L255 365Q393 266 182 257Q67 254 230 221Z',
    night ? '#91a5a3' : '#ffe4ad',
    '#855233',
    2,
  )
  for (let i = 0; i < 190; i++) {
    const x = rand() * 360,
      y = 245 + rand() * 102
    at(x, y, 0.36 + rand(), () => p('M-4-5L0 0L2-6', null, i % 2 ? '#22362377' : '#fff2c28a', 1.2))
  }
  for (const x of [5, 355]) at(x, 290, 1.25, () => pine(k))
  if (type === 5) {
    p('M-10 216Q155 200 360 228V373H-10Z', blue)
    for (let i = 0; i < 70; i++)
      at(350 * rand(), 223 + rand() * 118, 1, () => p('M-10 0Q-2 6 24 0', null, paper, 2))
  }
  if (type === 6)
    for (let i = 0; i < 14; i++)
      at(rand() < 0.5 ? rand() * 73 : 288 + rand() * 72, 250 + rand() * 104, 0.8 + rand(), () => pine(k))
  if (type === 7)
    for (let i = 0; i < 40; i++) star(rand() * 360, rand() * 360, 4, 8 + rand() * 16, 4, paper, sepia, 1)
  c.restore()
}
export function scene(k, n, level) {
  const { at, line: p, oval: e, box: b, star, c } = k
  const dark = [5, 9, 10, 12, 18, 23, 25, 26, 31].includes(n)
  landscape(k, dark ? 2 : level === 2 ? 1 : 0, n)
  const person = (id, x, y, s = 1, flip = false) => at(x, y, flip ? -s : s, () => figure(k, id), 0, s)
  const relic = (id, x, y, s = 1, a = 0) => at(x, y, s, () => treasure(k, id), a)
  const stamp = (id, x, y, s) => c.drawImage(icon(id), x - s, y - s, s * 2, s * 2)
  const cottage = (x, y, s = 1, tower = false) => at(x, y, s, () => house(k, tower))
  const water = () => {
    p('M0 258Q70 238 116 253Q180 262 256 245L360 240V345H0Z', blue)
    for (let i = 0; i < 17; i++)
      at((45 * i) % 380, 256 + ((i * 37) % 79), 1, () => p('M-21 0Q-11 6 22 0', null, '#ffeeca99', 2))
  }
  const castle = () => {
    for (let i = 0; i < 3; i++) cottage(148 + i * 61, 270, i === 1 ? 1.48 : 0.98, true)
    cottage(210, 303, 1.13)
  }
  if ([0, 22, 24].includes(n)) {
    p('M55 354Q94 266 145 229Q202 188 256 221L355 356Z', '#b39e89', ink, 4)
    p(
      'M140 266L165 247L156 280L108 329M181 262L196 247L251 242L271 284L258 266M234 288L261 314M233 296L247 317',
      null,
      '#665443',
      3,
    )
  }
  switch (n) {
    case 0:
      at(184, 169, 1.24, () => sheep(k))
      person(6, 89, 286, 0.35)
      break
    case 1:
      person(11, 172, 194, 0.99)
      person(27, 291, 252, 0.48, true)
      stamp('notes', 283, 125, 32)
      break
    case 2:
      person(17, 107, 198, 0.9)
      at(
        224,
        161,
        1,
        () => {
          for (let i = 0; i < 4; i++) b(-72 + i * 38, -7 - i * 5, 44, 14 + i * 10, 3, i % 2 ? brown : gold)
          e(88, 0, 8, 24, '#8ccee5')
        },
        -0.3,
      )
      break
    case 3:
      person(5, 122, 211, 0.82)
      person(16, 245, 207, 0.8, true)
      stamp('notes', 193, 104, 25)
      break
    case 4:
      person(31, 100, 208, 0.7)
      relic(4, 231, 203, 0.78, -0.55)
      star(260, 90, 5, 21, 8, gold)
      break
    case 5:
      person(6, 93, 219, 0.64)
      person(34, 278, 216, 0.73, true)
      stamp('fire', 183, 242, 71)
      break
    case 6:
      water()
      cottage(206, 262, 1.66)
      stamp('wheel', 124, 205, 83)
      person(13, 306, 250, 0.44, true)
      break
    case 7:
      stamp('bird', 192, 148, 80)
      person(36, 92, 243, 0.53)
      person(28, 290, 268, 0.37, true)
      break
    case 8:
      cottage(201, 322, 1.89, true)
      p('M180 151Q184 122 207 142L227 194L239 204H157L172 189Z', gold)
      e(197, 209, 8, 7, brown)
      stamp('notes', 285, 149, 25)
      break
    case 9:
    case 30:
      water()
      stamp('boat', 212, 188, 112)
      person(n === 9 ? 35 : 21, 113, 253, 0.56)
      if (n === 30) relic(4, 280, 289, 0.25, -1.6)
      break
    case 10:
      water()
      p('M135 300L167 127H218L244 305Z', paper)
      p('M165 137H222L229 183H156ZM152 215H231L235 248H146Z', red)
      b(161, 96, 62, 40, 6, gold)
      p('M145 95L193 66L242 95Z', brown)
      p('M207 115L358 83V144Z', '#fff4b17f', null)
      break
    case 11:
      cottage(114, 259, 1.1)
      cottage(194, 263, 1.41)
      cottage(276, 269, 1.18)
      person(25, 230, 224, 0.69, true)
      person(29, 117, 252, 0.54)
      break
    case 12:
      stamp('fire', 217, 219, 108)
      person(24, 102, 217, 0.77)
      break
    case 13:
      for (let i = 0; i < 9; i++) at(195, 187, 1, () => p('M0-176V0', null, paper, 2), i * 0.698)
      for (let i = 0; i < 5; i++) star(195, 187, 9, 30 + 30 * i, 23 + 24 * i, null, paper, 2)
      p(
        'M160 177L144 152L118 174M162 201L129 197L112 224M214 188L239 160L257 168M220 202L250 200L261 219',
        null,
        ink,
        6,
      )
      e(189, 195, 40, 33, ink)
      for (const x of [178, 207]) {
        e(x, 195, 12, 14, paper)
        e(x - 3, 194, 5, 7, ink)
      }
      break
    case 14:
      relic(4, 186, 198, 0.85)
      for (let i = 0; i < 13; i++) e(220 + ((i * 34) % 68), 195 + ((i * 19) % 92), 13, 13, '#804581')
      break
    case 15:
      person(32, 91, 223, 0.6)
      relic(6, 217, 141, 0.76, 0.5)
      break
    case 16:
      person(15, 106, 204, 0.78)
      person(34, 275, 211, 0.71, true)
      relic(11, 184, 251, 0.5)
      break
    case 17:
      person(15, 225, 191, 0.91, true)
      person(3, 77, 258, 0.42)
      for (let i = 0; i < 7; i++) star(112 + i * 32, 136 + Math.sin(i) * 34, 4, 12, 3, gold)
      break
    case 18:
      p('M95 206L307 65L137 187Z', '#fff2ba', gold)
      star(142, 176, 6, 56, 23, gold)
      person(35, 280, 235, 0.58, true)
      break
    case 19:
      p('M175 174Q141 98 89 96Q118 155 175 174Q257 168 276 91Q215 98 184 156Q213 86 172 77Z', leaf)
      p('M184 308Q172 268 137 254C22 194 152 139 182 167C250 138 333 200 222 255Z', '#c44153')
      p('M118 209Q109 186 143 184M149 239L209 247M158 219L184 226', null, '#f3ab8d', 4)
      person(28, 265, 269, 0.39, true)
      break
    case 20:
      water()
      p('M140 196Q235 114 284 135L251 186L289 215L153 201Z', gold)
      e(182, 188, 70, 52, '#f2aa2e', ink, 4, -0.19)
      e(145, 182, 14, 15, paper)
      e(140, 181, 6, 7, ink)
      p(
        'M123 207Q145 225 157 208M167 153Q192 199 161 225M184 166Q207 172 189 184M195 191Q215 200 204 209',
        null,
        ink,
        3,
      )
      break
    case 21:
      person(22, 133, 211, 0.91)
      relic(11, 240, 241, 0.64)
      break
    case 22:
      person(6, 166, 146, 0.63)
      break
    case 23:
    case 33:
      p('M65 331L104 127L154 84L238 80L303 138L338 331Z', '#725851')
      p('M113 329L132 157Q165 89 237 127L275 182L291 326Z', ink)
      for (let i = 0; i < 5; i++) b(137 + i * 28, 128 - [0, 23, 30, 25, 6][i], 24, 34, 5, cream)
      person(n === 33 ? 18 : 10, 166, 238, 0.66)
      if (n === 23) stamp('fire', 253, 182, 38)
      else {
        e(230, 163, 19, 12, gold)
        e(230, 163, 4, 11, ink)
      }
      break
    case 24:
      relic(7, 198, 155, 0.72)
      for (let i = 0; i < 6; i++) star(102 + i * 39, 122 + 56 * Math.sin(i * 2), 4, 15, 5, gold)
      break
    case 25:
      castle()
      person(11, 104, 238, 0.61)
      stamp('notes', 270, 114, 30)
      break
    case 26:
      person(10, 107, 215, 0.74)
      p(
        'M197 216L155 155L192 161Q233 91 261 129L284 91L282 181Q344 247 278 315L216 310Q299 263 234 200L209 213Z',
        leaf,
      )
      e(210, 154, 13, 14, gold)
      e(205, 153, 6, 7, ink)
      for (let i = 0; i < 13; i++) e(158 + ((i * 17) % 100), 266 + ((i * 7) % 42), 11, 7, gold)
      break
    case 27:
      p('M76 217L171 309L260 241L304 191L125 183Z', brown)
      e(187, 197, 115, 32, leaf)
      cottage(180, 202, 1.23)
      for (let i = 0; i < 6; i++) relic(7, 110 + i * 31, 196, 0.27)
      break
    case 28:
      relic(0, 198, 189, 0.89)
      p('M102 248L87 185L138 216L158 168L188 214L225 174L214 248Z', gold)
      e(161, 223, 9, 10, red)
      break
    case 29:
      person(19, 125, 218, 0.75)
      person(33, 258, 199, 0.8, true)
      stamp('green', 178, 101, 25)
      break
    case 31:
      for (let i = 0; i < 6; i++) b(78 + i * 18, 80 + i * 20, 226 - i * 36, 229 - i * 32, 14, null, leaf, 12)
      person(28, 209, 241, 0.67)
      stamp('star', 119, 126, 25)
      break
    case 32:
      person(18, 102, 201, 0.75)
      person(21, 279, 208, 0.81, true)
      relic(0, 229, 195, 0.62, -0.94)
      star(201, 133, 6, 28, 9, gold)
      break
    case 34:
      cottage(236, 223, 1.5)
      person(33, 124, 221, 0.85)
      break
    case 35:
      p('M0 233L330 266V350H0Z', paper, null)
      person(8, 240, 204, 0.85, true)
      person(8, 116, 229, 0.61)
      for (let i = 0; i < 100; i++) e((i * 103) % 350, (i * 73) % 326, 2, 2, paper, null)
      break
    case 36:
      person(26, 186, 193, 1)
      for (const side of [-1, 1])
        for (let i = 0; i < 10; i++)
          e(
            178 + side * (32 + 86 * Math.sin(i * 0.27)),
            303 - 21 * i,
            12,
            23,
            leaf,
            ink,
            2,
            side * (i % 2 ? 0.66 : -0.31),
          )
  }
}
