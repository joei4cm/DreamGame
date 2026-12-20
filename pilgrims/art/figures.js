import { ink, paper, gold, colors, pen, canvas, woodcut } from './ink.js'
import { treasure } from './goods.js'

const red = '#bd452e',
  lake = '#497a89',
  olive = '#688042',
  brown = '#81442d',
  grey = '#83999d',
  purple = '#75537b',
  blue = '#3d516b',
  pelt = '#c77b3e'
const suits = [
  olive,
  lake,
  '#5c772b',
  '#437574',
  red,
  lake,
  '#527c9b',
  brown,
  grey,
  blue,
  olive,
  '#a13e38',
  red,
  paper,
  red,
  red,
  purple,
  olive,
  grey,
  brown,
  paper,
  brown,
  brown,
  red,
  brown,
  lake,
  purple,
  paper,
  grey,
  olive,
  blue,
  purple,
  ...colors,
]
const beasts = {
  8: '#75838d',
  12: '#cb582c',
  19: pelt,
  20: '#d5c5ac',
  22: '#965530',
  27: paper,
  28: '#514845',
}
export function sheep({ line: p, oval: e }) {
  for (const x of [-34, -14, 14, 30]) p('M' + x + ' 10v36h6', null, ink, 6)
  p(
    'M-36 17Q-57 9-42-3Q-60-24-35-28Q-32-51-14-37Q4-57 17-38Q40-49 41-25Q60-21 47-4Q54 12 39 13Q37 37 14 25Q-5 38-16 23Q-36 37-36 17Z',
    paper,
  )
  p('M22-19Q8-12 0-25Q17-37 33-27Q62-53 60-16Q99 11 58 14Q23 17 22-19Z', '#819292')
  for (const x of [36, 53]) {
    e(x, -19, 10, 11, paper)
    e(x + 2, -18, 4, 6, ink, null)
  }
  e(66, 0, 4, 4, ink)
}
function animal(k, id) {
  const { line: p, oval: e, at } = k,
    d = beasts[id]
  if (id === 27) {
    p('M-21 56L-11 103L19 108L-23 105L-43 46M-8 63L14 95L38 98L18 90L7 44', gold)
    p(
      'M-82-7Q-28 16-15 11Q36 18 22-53Q22-92 53-87Q85-84 73-63Q70-50 50-46Q84 86-28 72Q-92 55-82-7Z',
      paper,
      ink,
      5,
    )
    p('M-32 22L-57 24L-40 34L-49 39L-24 43L-30 54Q19 58 23 25Q29 10 10 13Z', '#e6d8bb')
    p('M67-66L103-45L62-54Z', gold)
    e(54, -71, 9, 11, paper)
    e(57, -70, 5, 6, ink, null)
    return
  }
  const fox = id === 12,
    wolf = id === 8,
    bear = id === 22,
    deer = id === 19,
    mole = id === 28
  if (fox || wolf) {
    p('M-27 38Q-125 59-95-35L-87-30L-73-59L-69-45Q-42-14-47-1Q-39 14-20 12Z', d)
    p('M-95-35L-86-31L-74-60L-60-27L-74-29L-72-14L-88-10L-86 0Z', paper)
  }
  if (deer) {
    p(
      'M12-65Q-31-74-39-117M-24-87Q-52-80-62-102M0-73L-9-117M41-72Q91-95 72-118M59-83Q78-78 97-102M53-82L51-118',
      null,
      ink,
      8,
    )
  } else if (id === 20) {
    p('M9-55Q-51-137-59-51Q-33-89 1-28ZM37-64Q82-135 97-67Q70-100 50-34Z', '#cb975f')
  }
  if (bear) e(-23, 18, 65, 59, d, ink, 4)
  if (!mole) {
    for (const x of [-50, -29, 8, 31])
      p('M' + x + ' 32l-4 28 12 43h17l-11-9 0-51Z', x === 8 || x === -50 ? d : brown)
  }
  p('M-63 33C-63-33-17 0-4-21L14-54L55-27Q73 63 14 63L-30 65L-45 77Q-70 66-63 33Z', d, ink, 4)
  if (mole) {
    e(-6, 50, 36, 34, '#b49584')
    for (const x of [-39, 40])
      at(x, 57, 1, () => p('M-18 0Q-17-22 7-18L25 1L14 0L17 9L6 6L8 19L-4 12L-9 18Z', '#dfa183'))
    p('M-104 121L-89 95L-45 85L5 90L47 80L93 105L106 121Z', '#895235')
  } else {
    p('M14-15Q73-6 45 40L30 55L24 42L14 46L-2 32Z', bear ? '#dfb689' : paper)
  }
  if (deer)
    for (const [x, y] of [
      [-48, 22],
      [-31, 27],
      [-28, 10],
      [-15, 19],
    ])
      e(x, y, 4, 5, paper, null)
  if (id === 20) p('M18 3L34 33L50 3Z', paper)
  if (fox || wolf) p('M-8-42Q-27-59-23-100L19-76L51-96L59-59Z', d)
  else if (!mole) {
    e(-7, -58, 18, 17, d)
    e(52, -57, 17, 16, d)
    e(-6, -58, 9, 9, brown, null)
    e(52, -57, 9, 8, brown, null)
  }
  p('M-8-13Q-27-62 10-73Q58-84 65-42L96-37Q103-14 63-7Q8 24-8-13Z', d, ink, 4)
  if (fox || wolf) p('M-10-24Q21-38 38-15Q67-27 87-24Q68-3 35 4L22 9L26 2L-2-4Z', paper, null)
  e(83, -28, 22, 16, mole ? '#e6a0a0' : paper)
  e(96, -34, 11, 10, mole ? '#b34c4c' : ink)
  for (const x of [24, 51]) {
    e(x, -46, 13, 15, paper)
    e(x + 5, -42, 6, 8, ink, null)
  }
  p('M-48 9l-5 10M-39 5l-6 10M-29 2l-5 9M37-9Q53-4 63-15', null, ink, 2)
}
function accessory(k, id) {
  const { line: p, oval: e, at, box: b, star } = k
  switch (id) {
    case 0:
    case 7:
      b(-6, -78, 12, 155, 5, brown)
      if (id === 0) p('M-14-77L21-77L58-99L49-26L13-50L-14-48Z', grey)
      else b(-24, -79, 53, 35, 3, grey)
      p('M-7-70H17', null, paper, 4)
      break
    case 5:
    case 11:
    case 9:
    case 16:
    case 18:
    case 29:
    case 31:
    case 14:
    case 25:
    case 13:
      at(
        4,
        -6,
        0.68,
        () => treasure(k, { 5: 1, 11: 9, 9: 3, 16: 8, 18: 0, 29: 7, 31: 2, 14: 5, 25: 4, 13: 11 }[id]),
        -0.41,
      )
      break
    case 6:
    case 17:
    case 33:
      p('M0 86L-4-94C-2-135 45-124 21-90', null, ink, 10)
      p('M0 86L-4-94C-2-135 45-124 21-90', null, pelt, 5)

      break
    case 23:
    case 4:
    case 26:
      p('M0 63L-2-89', null, ink, 8)
      if (id === 23) p('M-23-99V-62H23V-100M0-60V-114', null, red, 7)
      else star(0, -78, 6, 24, 14, gold)
      break
    case 32:
    case 24:
      p('M-58-30L-10-22L25-43L34 12L2 33L-47 26Z', olive)
      p('M-58-31L-56-39L-14-30L18-50L24-43L-10-22L0 33', paper)
      p('M-50-18L-19-13M-48-8L-17-4M-45 4L-20 7', null, ink, 2)
      break
    case 36:
      p('M-2 26L-5-41L-37-80L-7-72L-13-93L31-66Q54-79 41-47Q2-5 36 36Z', '#474338')
      e(31, -65, 7, 8, gold)
      p('M40-66L59-54L40-55Z', gold)
      break
    default:
      p('M-12-21Q4-63 21-16L36 18Q0 48-39 18Z', pelt)
      p('M-24-25L-4-51L12-42L23-51L22-26Z', oak)
      p('M-20-19L22-22M-29 1H27M-33 10H30M-17-15L-7 25M-3-18L5 24M9-16L20 20', null, ink, 2)
  }
}
const oak = '#b6814b'
const prints = []
export function figure(k, id) {
  if (!prints[id]) {
    const a = canvas(320)
    const cutter = pen(a)
    cutter.at(160, 160, 1.14, () => traveller(cutter, id))
    woodcut(a, 100 + id)
    prints[id] = a
  }
  k.c.drawImage(prints[id], -140, -140, 280, 280)
}
function traveller(k, id) {
  const { line: p, oval: e, box: b, at, star } = k
  e(0, 110, 87, 11, '#926c443a', null)
  for (let i = 0; i < 12; i++) {
    const x = -70 + i * 12
    p('M' + x + ' ' + (110 + ((i * 7) % 9)) + 'q3 -3 26 -4', null, '#5e3b287c', 1.3)
  }
  if (beasts[id]) {
    animal(k, id)
    return
  }
  const suit = suits[id],
    robe = [4, 9, 16, 24, 26, 34, 35].includes(id)
  const beast = [2, 3, 15, 23].includes(id)
  const skin = beast
    ? { 2: '#809554', 3: '#6da091', 15: paper, 23: '#de7154' }[id]
    : ['#eab484', '#ebac6d', '#cb8d5a', '#f4c292'][id % 4]
  const giant = [1, 7, 13, 18, 24, 30].includes(id)
  const hair =
    {
      4: '#e4ac45',
      6: oak,
      9: grey,
      14: oak,
      16: brown,
      26: '#deaa53',
      29: brown,
      34: grey,
      35: pelt,
      36: '#a8a293',
    }[id] || '#4a3029'
  const old = [9, 13, 21, 30, 34, 36].includes(id)
  const wide = [1, 7, 13, 24, 30].includes(id)
  const dancer = [5, 11, 14, 23].includes(id)
  const weary = [0, 3, 6, 9, 10, 17, 21, 25, 33, 34].includes(id)
  // Feet, shoulders and nose have separate origins so the older travellers
  // can lean on a crook without shortening their legs.
  const neck = weary ? 4 : old ? -2 : -14
  if (id === 4 || id === 26) {
    p('M-37-86Q-84-78-67 0L-78 58Q-35 72-24 48L-4-67Z', hair)
    p('M-48-67Q-63-38-53-6T-56 43M-38-47Q-47-27-43 0', null, brown, 2)
  }
  if (id === 23) p('M-22 56Q-99 98-110 41L-119 52L-113 18L-89 42L-103 39Q-88 83-34 44Z', red)
  if (id === 2) {
    star(-23, -15, 21, 83, 56, '#4d632e')
    p('M-60 6Q-100 22-90 52L-98 69L-81 74L-68 48L-76 46L-58 38Z', '#42602c')
    p('M-90 64L-103 82M-84 64L-94 82M-78 64L-85 82', null, ink, 3)
  }
  for (const s of [-1, 1]) {
    const swing = dancer
      ? s > 0
        ? -0.62
        : 0.66
      : giant
        ? s * -0.14
        : weary
          ? s < 0
            ? 0.5
            : -0.32
          : s * -0.19
    at(
      -12 + s * (wide ? 20 : 14),
      35,
      wide ? 1.13 : 0.92,
      () => {
        p(
          'M-9-4Q-14 7-9 21L-13 32L-7 60L7 59L5 34L10 21L14-6Z',
          dancer && s < 0 ? red : id === 32 ? olive : giant ? brown : blue,
        )
        p('M-10 19L5 22M-11 24L1 25M-8 31L1 33M-5 36L-2 53', null, '#181516', 1.6)
        p('M-12 49L11 47L10 58Q31 64 26 51Q40 55 31 69L-8 70L-9 65Z', beast ? '#3a4428' : '#543325')
        p('M-8 64Q17 68 32 62M-6 54L3 56M-7 57L3 59', null, '#dfad65', 1.8)
        if (id === 5 || id === 14)
          for (let j = 0; j < 3; j++) p('M-8 ' + (27 + j * 6) + 'l14 4', null, gold, 2)
      },
      swing,
      dancer ? 0.98 : 1.07,
    )
  }
  if ([0, 6, 10, 17, 32, 33, 35, 36].includes(id)) {
    at(
      neck - 42,
      -3,
      1,
      () => {
        p('M-23-40Q-57-18-36 27L-29 38L-4 40L20-30Z', id === 32 ? olive : brown)
        b(-47, -38, 47, 19, 8, blue)
        e(-43, -28, 8, 9, grey)
        p('M-44-31Q-34-32-43-25M-37-14L-9-16L-14-2L-34 2ZM-28-36L-28-19', null, ink, 2.6)
        p('M-29 12L-6 9M-32 21L-11 18M-24 30L-8 26', null, '#f9be76', 1.3)
      },
      -0.03,
    )
  }
  at(
    neck,
    -40,
    wide ? 1.08 : beast ? 0.95 : 0.82,
    () => {
      if (id === 1 || id === 26 || id === 18) p('M-24 0Q-53 0-68 63L-93 110L-52 99L-3 15Z', red)
      if (robe) {
        p('M-25-5L24 1Q19 28 31 56L56 126Q13 137-72 125Q-42 68-39 15Z', suit)
        p('M-22 55Q-16 83-51 118M-8 79L-19 118M3 65L11 122M16 91L34 119M-63 116Q13 132 48 116', null, ink, 2)
        p('M-62 122Q12 138 51 121', null, gold, 2)
        if (id === 4 || id === 16 || id === 26 || id === 34)
          p('M-25 55L23 55Q27 89 33 104L-7 112L-55 103Z', id === 26 ? purple : paper, ink, 2)
      } else {
        p('M-34-2Q-7-14 27-5L40 31L26 48L40 73L3 80L-7 65L-16 82L-60 74L-44 24Z', suit)
        p('M-36 7L-11 19L-3 38L-26 21L-12 42L-43 62L-26 5Z', '#3221244d', null)
        p('M-50 67L-21 72M4 69L27 65M-10 26L-24 46M10 13L21 28', null, ink, 1.5)
      }
      uniform(k, id, suit)
      p('M-37-1L-41 4Q-50 3-68 39Q-44 62-20 41L-32 29L-43 30L-23 16', suit)
      p('M-59 27L-47 34L-55 37M-50 31L-46 19M-37 27L-28 39', null, ink, 2)
      p('M-37 30L-28 25L-22 29L-16 22L-8 26L-14 39L-29 43Z', skin)
      p('M-25 32L-18 37M-20 30L-14 34', null, ink, 1.8)
      p('M24-2L46 20L77 9L78 21L37 37L21 23', suit)
      p('M31 10L40 31M47 19L53 26M67 13L71 23', null, ink, 1.7)
      const propScale = [13, 14, 16].includes(id) ? 0.63 : wide ? 0.81 : id === 0 ? 0.89 : 0.95
      if (![2, 3, 15].includes(id))
        at(
          79,
          22,
          propScale,
          () => accessory(k, id),
          id === 6 ? -0.11 : weary ? 0.03 : 0.2,
          [13, 14, 16].includes(id) ? 0.81 : 1.03,
        )
      p('M70 19Q66 7 76 3L78 8L93 7L95 21L87 26Z', skin)
      p('M81 12L93 12M82 17L93 17', null, ink, 2)
    },
    weary ? 0.15 : old ? 0.06 : -0.05,
    1.03,
  )
  if (id === 6) at(84, 84, -0.65, () => sheep(k), 0, 0.63)
  const headScale = beast ? 0.72 : wide ? 0.67 : id === 35 ? 0.72 : 0.62
  at(
    neck + (weary ? 7 : 1),
    -70,
    headScale,
    () => {
      // Hair silhouettes, the scoundrels' beards and the pilgrim hats.
      if (id === 2) star(-12, 9, 19, 80, 53, '#526228')
      if (id === 3) p('M-51 5L-69-23L-42-16L-24-54L-5-37L17-65L22-30L58-31L41 0Z', '#48716a')
      if (robe || [5, 6, 11, 32].includes(id))
        for (let i = 0; i < 11; i++)
          e(-18 + Math.cos(1 + i * 0.39) * 36, 5 + Math.sin(1 + i * 0.39) * 39, 15, 17, hair)
      if (id === 23) p('M-42-7Q-68-21-49-55L-26-21L22-17L49-54L42-4Z', paper)
      if (wide || beast) e(-3, 1, 46, 44, skin, ink, 4)
      else p('M-44-6Q-41-46-7-41Q41-41 40-8Q37 3 47 15L39 21Q39 41 18 44Q-25 49-37 20Z', skin, ink, 4)
      p('M-43 6Q-58-36-20-38L25-35L-9-18L-4-23Q-17-7-28-12L-32 6Z', hair)
      e(-42, 13, 11, 13, skin)
      p('M-47 7L-39 12L-42 16', null, brown, 2)
      const stern = [1, 2, 7, 9, 10, 17, 18, 21, 26, 30, 34, 36].includes(id)
      for (const x of [0, 28]) {
        e(x, 0, old ? 12 : 13.5, old ? 13 : 15, paper)
        e(x + (id % 3 === 0 ? -4 : 4), (stern ? 0 : 2) + (id % 3), 4.4, 6.5, ink, null)
        if (stern) p('M' + (x - 12) + ' -17l22 ' + (x ? '-6' : '5'), null, ink, 3.8)
        e(x + (id % 3 === 0 ? -3 : 5), -1, 2, 2, paper, null)
      }
      if (id === 32 || id === 30 || id === 1) p('M-36 1L-13-1M13 0H16M41-1L46 0', null, ink, 4)
      p(id % 4 === 1 ? 'M-10-22L8-18M19-15L37-22' : 'M-11-19Q-4-23 8-18M20-19Q29-26 38-22', null, ink, 4)
      if (id === 10)
        p('M-34-16Q8-6 42-19L43 10L35 11L35-7L24-9L18-4L17 10L10 11L10-7L0-10L-10-7L-10 13L-34 5Z', ink)
      if (id === 2 || id === 3) {
        p('M-27 16Q-2 40 33 21Q6 66-27 16Z', ink)
        p('M-10 25L0 38L4 29L17 37L19 27Z', paper, ink, 1)
      }
      if (id === 21) p('M-24-17L-11-5Q-16 17 3 14Q24 10 14-11L43-23Z', ink)
      if ([0, 1, 6, 7, 13, 17, 21, 24, 25, 30, 33, 36].includes(id)) {
        p('M-36 13Q-19 28-3 22Q12 14 20 23L38 19L31 41L22 39L9 53L3 47L-8 54Q-36 49-36 13Z', hair)
        p('M-26 25L-17 39M-18 31L-6 44M-8 35L1 43', null, oak, 2)
      }
      if ([5, 11, 14, 23, 35].includes(id)) p('M-7 24Q11 29 26 26Q5 49-7 24Z', paper, ink, 2)
      else if (id !== 2 && id !== 3) {
        if (stern) p('M1 34Q11 26 26 32M21 34L28 31', null, ink, 3)
        else if (id === 6 || id === 15 || id === 29) e(13, 31, 6, 5, ink)
        else p('M-2 26Q12 37 24 28', null, ink, 3)
      }
      if (id === 21 || id === 25 || id === 33)
        p('M13 16Q-13 20-21 13Q-19 35 16 25Q49 29 50 11Q40 23 13 16Z', hair)
      if (id === 32 || id === 30) {
        for (const x of [0, 28]) e(x, 0, 15, 16, '#759ea633', ink, 3)
        p('M-35 0H-15M14 0H16', null, ink, 3)
      }
      if (old) {
        p('M-22 12L-14 7M-18 14L-12 11M28 17L38 19M-24-12L-10-11M-11 16L-18 27', null, ink, 1.6)
      }
      if (id === 9 || id === 34) p('M13 8Q58 0 57 39Q48 17 17 21', skin)
      else if ([0, 3, 6, 10, 17, 33, 36].includes(id)) p('M16 1L52 13Q57 25 15 19', '#d08459')
      else e(18, 15, 12 + (id % 4), 8, beast ? '#5d6237' : '#d9865b')
      e(-18, 15, 8, 5, '#cd4f3766', null)
      if (id === 33 || id === 17 || id === 0) {
        for (const x of [-27, -19, -12, -5, 3, 11, 19]) p('M' + x + ' 36q3 2 5 8', null, '#c98d4f', 1.6)
      }
      if (id === 34 || id === 35) {
        p('M-28 28Q-55 63-32 73Q-8 64-28 28Z', hair)
        p('M-35 39l14 9l-18 4l16 7l-10 4', null, '#fff0d2', 2)
      }
      hat(k, id, suit)
    },
    ((id % 8) - 3) * 0.038 + (weary ? 0.11 : -0.04),
    headScale * 1.17,
  )
}
function uniform({ line: p, oval: e, box: b }, id, suit) {
  if ([1, 4, 26, 30].includes(id)) {
    p('M-33-5L7 9L26-5L26 9L8 23L-28 12Z', paper)
    for (let x = -21; x < 20; x += 7) p('M' + x + ' 2l3 13', null, ink, 1.3)
    p('M-29 12Q0 45 25 12', null, gold, 3)
    e(3, 27, 6, 7, gold)
  } else if (id === 7 || id === 13 || id === 16) {
    p('M-12-3L-18 28L-32 32L-40 73L-7 81L29 70L28 25L18 25L10-4Z', id === 7 ? '#604334' : paper)
    p('M-24 46L14 44L12 60L-21 63Z', null, ink, 1.5)
  } else if (id === 5 || id === 14) {
    p('M-19-3L9 6L16-4L27 31L18 70L-8 63Z', red)
    for (let j = 0; j < 4; j++) p('M-1 ' + (8 + j * 17) + 'l7 -7l9 8l-9 8Z', gold, ink, 1.4)
  } else if (id === 18) {
    p('M-29 3L9 11L29 1L24 39L4 54L-26 41Z', grey)
    p('M-26 19L24 24M3 8L-1 48', null, red, 5)
  } else if (id === 10 || id === 21 || id === 33 || id === 0) {
    p('M-39 2L-19-8Q-8 4 28-2L29 8Q11 9-1 25L-14 12L-60 19Z', id === 21 ? blue : red)
    p('M-27 6L-21 17L19 7M-20 2L-5 9', null, paper, 1.5)
    p('M-28 2L20 56', null, brown, 9)
  } else if (id === 24 || id === 9 || id === 31) {
    p('M-35-9L21-4L39 10L-4 32L-49 18Z', id === 9 ? red : brown)
    p('M-20 7L1 16L22 6M-32 13L1 24L17 14', null, ink, 2)
  } else {
    p('M-27-3L5 10L26-4L21 22L5 11L-10 22Z', paper)
    for (let i = 0; i < 3; i++) e(1, 18 + i * 10, 2.6, 2.6, gold)
    if (id === 32) p('M-13-5L12 8L22 27L8 32L0 10L-28 5Z', olive)
    if (id === 35) p('M-11 1Q-12 30 12 18L21 23L31 10L16 4Z', red)
  }
  p('M-39 43Q-3 52 28 42L31 54Q5 63-42 55Z', brown)
  b(-8, 46, 17, 12, 1, gold, ink, 2)
  p('M-3 51H11', null, ink, 2)
}
function hat({ line: p, oval: e, at }, id, suit) {
  if ([2, 3, 23, 24].includes(id)) return
  if (id === 33) {
    p('M-66-27L-39-51L-12-47L48-68L31-35L60-32L-14-16L-74-17Z', olive)
    p('M-47-31Q-11-26 27-47', null, brown, 7)
    p('M20-45Q26-83 48-90L38-65Z', red)
    return
  }
  if (id === 29) {
    e(-3, -23, 72, 11, gold)
    p('M-39-26Q-36-61-5-62Q25-64 31-25Z', gold)
    p('M-40-26L30-29', null, brown, 7)
    for (let i = 0; i < 10; i++) p('M' + (-35 + i * 7) + ' -28l5 -12', null, brown, 1.5)
    return
  }
  if (id === 4 || id === 26 || id === 1) {
    p('M-40-27L-51-59L-22-43L-6-75L10-47L40-65L32-30Q0-14-40-27Z', gold)
    e(-7, -38, 7, 8, red)
    return
  }
  if (id === 5) {
    p('M-53-18Q-58-42-78-32Q-66-83-12-41Q34-96 55-36L31-25Q-19-29-53-18Z', red)
    p('M-34-28Q-37-91 14-66Q-4-60-5-26Z', blue)
    for (const [x, y] of [
      [-79, -32],
      [54, -33],
      [15, -66],
    ])
      e(x, y, 7, 7, gold)
    return
  }
  if (id === 15) {
    p('M-68-17Q-50-84 4-76Q53-62 65-24Q13-9-68-17Z', red, ink, 5)
    e(-28, -41, 12, 10, paper)
    e(10, -59, 8, 7, paper)
    e(39, -35, 9, 8, paper)
    return
  }
  if (id === 34 || id === 16 || id === 25) {
    p('M-47 11Q-70-55-16-65Q31-76 46-23Q22-31 10-42Q-25-12-47 11Z', suit)
    p('M-37 31L1 44L42 26Q34 66 5 55L-33 70L-15 49Z', suit)
    p('M-44-5Q-13-24 11-50', null, paper, 3)
    return
  }
  if (id === 18) {
    p('M-52 2Q-61-63-5-67Q45-60 47-18L-22-15L-19 24L-50 29Z', grey)
    p('M-5-68Q-15-91-65-63L-31-68L-42-49Z', red)
    p('M-43-12V12M-33-13V10', null, ink, 4)
    return
  }
  if (id === 21) {
    p('M-64-17L-82-52L-46-43Q-18-86 25-47L59-59L42-22Z', blue)
    e(-8, -44, 10, 10, paper)
    p('M-20-23L3-38M-21-37L4-24', null, paper, 4)
    return
  }
  if ([7, 10, 13, 30].includes(id)) {
    p('M-49-17Q-46-77 26-52L43-25Q-15-31-49-17Z', suit)
    p('M-46-23Q-17-38 41-31', null, ink, 6)
    return
  }
  const point = id === 9 || id === 31
  at(
    -6,
    -26,
    1,
    () => {
      e(0, 0, 65, 11, suit)
      if (point) p('M-42-2L-23-39L24-64L52-57L18-49L28 1Z', suit)
      else p('M-43-3L-27-37Q-8-26 19-38L36-2Q-5 6-43-3Z', suit)
      p('M-36-13Q-2-5 31-14', null, ink, 7)
      p('M-29-28Q-23-20 4-24', null, paper, 2)
      if ([0, 11, 14, 17, 33, 36].includes(id)) {
        p('M-25-7Q-62-3-75-52Q-35-48-25-7Z', red)
        p('M-19-3L-61-41', null, ink, 2)
      }
      e(-21, -11, 5, 5, gold)
    },
    -0.09,
  )
}
