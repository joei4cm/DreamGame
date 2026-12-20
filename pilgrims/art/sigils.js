import { ink, paper, gold, dyes, sepia, canvas, pen } from './ink.js'

const stamps = new Map()
export function icon(key) {
  if (stamps.has(key)) return stamps.get(key)
  const a = canvas(128),
    k = pen(a)
  k.at(64, 64, 1.24, () => sigil(k, key))
  stamps.set(key, a)
  return a
}
function sigil({ line: p, oval: e, box: b, at, star, text }, key) {
  const color = dyes[key]
  switch (key) {
    case 'red':
    case 'fist':
      p(
        'M-23 27Q-23 18-35 8L-39-15Q-37-28-24-23Q-18-38-6-31Q5-44 13-31Q29-34 30-16Q47-13 34 8L22 21L23 31Q0 40-22 34Z',
        color || dyes.red,
        ink,
        5,
      )
      p(
        'M-24-24L-22-4L-11-5L-8-10M-7-31L-6-11L7-13L10-17L11-31M30-17Q5-21-4-5Q-3 3 14 1Q-1 5 2 20M-22 23L20 20',
        null,
        ink,
        4,
      )
      break
    case 'blue':
    case 'talk':
      p('M-21 21C-54 1-29-36 6-34C49-33 54 9 16 21L-4 24L-31 39Z', color || dyes.blue, ink, 5)
      p('M-21-7Q-11-24 8-21', null, paper, 4)
      break
    case 'green':
    case 'leaf':
      p('M-37-12Q-19-41 6-29Q23-23 25 1L42 18Q16 36-9 26Q-33 18-32 0L-43-6Z', color || dyes.green, ink, 5)
      p('M-42-20Q-16 0 15 12M-5 4L-9-15M-2 6L-18 10', null, ink, 4)
      break
    case 'gold':
    case 'coin':
      e(0, 0, 39, 38, gold, ink, 5)
      e(0, 0, 31, 31, '#f9d452', '#b9772c', 3)
      p('M-16 14L-22-10L-7-3L0-19L8-4L24-11L17 14Z', gold, ink, 5)
      break
    case 'notes':
      p(
        'M-30 10L-30-24L32-36L34 16C30 40-6 35 2 15Q9 4 23 6L22-15L-18-6L-17 24C-22 45-51 39-42 18Q-38 12-30 10Z',
        ink,
      )
      break
    case 'sword':
      p('M-26 16L-4-9L21-38L42-43L37-21L-13 24Z', paper, ink, 5)
      p('M37-36L-17 17L-11 22L36-22Z', ink)
      p('M-39 2L-31-3L5 30L-4 38L-18 26L-33 43L-42 35L-25 19Z', ink)
      break
    case 'star':
      star(0, 3, 5, 44, 21, ink)
      e(0, 2, 9, 9, gold, null)
      break
    case 'compass':
      e(0, 0, 36, 37, paper, ink, 6)
      e(0, 0, 26, 26, null, sepia, 2)
      p('M21-23L9 9L-19 23L-9-9Z', ink)
      p('M15-16L5 5L-5-5Z', paper, null)
      break
    case 'wanderer':
      p(
        'M-8-22Q-30-49-14-44L-6-37L3-43L1-27L39 23L33 30L-4-16C12 3 13 42-20 36Q-55 23-27-9Z',
        sepia,
        sepia,
        4,
      )
      p('M-22 1Q-34 11-30 17', null, paper, 4)
      break
    case 'noble':
      p('M0 38C-78-12-22-50 0-22C23-52 72-8 0 38Z', sepia, sepia)
      p('M-25-11Q-24-20-16-21', null, paper, 5)
      break
    case 'beast':
      for (const x of [-31, -11, 10, 31]) e(x, Math.abs(x) - 36, 8, 13, sepia, null, 0, x * 0.015)
      p('M-4-3C6-6 30 12 31 25Q31 43 9 35Q0 29-13 35C-59 45-23-1-4-3Z', sepia, null)
      break
    case 'rogue':
      p('M-43-24L0-15L44-26Q41 15 23 24L0 13L-22 24Q-39 19-43-24Z', sepia, sepia)
      for (const x of [-20, 20]) e(x, 0, 11, 6, paper, null, 0, -x * 0.02)
      break
    case 'any':
      text('?', 0, 2, 86, sepia)
      break
    case 'clover':
      p('M-25 42Q-5 31 2 0', null, ink, 9)
      for (let i = 0; i < 4; i++)
        at(
          0,
          -4,
          1,
          () => {
            p('M0 1C-43-18-17-48 0-31C18-48 39-17 0 1Z', i % 2 ? '#67b33b' : '#93cc3e', ink, 4)
            p('M0-7L0-21', null, '#448039', 3)
          },
          (i * Math.PI) / 2 + 0.25,
        )
      break
    case 'fire':
      p('M0-45Q21-31 18-8L31-21Q49 20 21 32Q1 42-21 34Q-48 20-25-23L-19-6Q-2-20 0-45Z', '#ec5831', ink, 4)
      p('M5-16Q25 21 8 28Q-28 29-11 2L-6 9Z', gold, null)
      p('M-38 41L31 28M33 41L-32 28', null, ink, 6)
      break
    case 'sun':
    case 'vp':
      star(0, 0, key === 'sun' ? 12 : 8, 46, key === 'sun' ? 26 : 30, '#ed9c25', ink, 3)
      e(0, 0, 28, 27, '#ffe560', sepia, 3)
      if (key === 'sun') p('M-16 4Q0 22 16 4M-10-8V-4M9-9V-4', null, ink, 4)
      break
    case 'map':
    case 'journey':
      p('M-41-23L-14-37L13-25L39-38L42 28L13 36L-13 26L-42 37Z', '#fad699', ink, 4)
      p('M-14-35L-12 24M13-25L14 34', null, sepia, 3)
      p('M-33 11L-27 10M-18 6L-13 1M-6-5L2-8M22-15L35-2M34-15L22-1', null, '#ae4125', 5)
      break
    case 'hat':
    case 'companion':
    case 'leader':
      e(0, 16, 43, 14, gold, ink, 5, -0.12)
      p('M-27 15L-26-14Q-25-26-13-22Q-2-20 8-28Q19-31 22-21L29 8Q7 22-27 15Z', '#c18444', ink, 4)
      p('M-24 4Q-4 6 25-5', null, ink, 8)
      break
    case 'quill':
    case 'quest':
      p('M-26 21Q-29-22 37-41L25-10L13-7L22-3Q8 22-26 21Z', '#d16c33', ink, 4)
      p('M-37 38L17-22', null, ink, 5)
      break
    case 'item':
      p('M0-39L35-20L32 20L0 40L-35 19L-36-19Z', '#c37b3d', ink, 4)
      p('M-34-19L0 0L33-20L0-39Z', gold, ink, 4)
      p('M0 0V40', null, ink, 4)
      break
    case 'adventure':
    case 'reserve':
      p('M-30-24Q-36-39-19-39H35L26 25Q23 39 14 39H-37L-31 22H-24L-20-24Z', paper, ink, 4)
      p('M22-24H38Q42-42 29-38L24-32ZM-23 22H10L14 38H-28Q-43 38-36 22Z', '#deac67')
      star(3, -3, 5, 17, 8, sepia, sepia)
      break
    case 'walk':
    case 'boot':
    case 'foot':
      p('M-27-35L9-31L3 3Q10 11 30 10Q43 11 38 26Q17 39-32 31L-32 7Z', '#ae6841', ink, 5)
      p('M-31-35L12-32L11-18L-32-21Z', '#f6cea6')
      p('M-30 21Q14 31 37 20M-5-8H4M-7 2H2', null, ink, 5)
      break
    case 'cart':
    case 'wheel':
    case 'wagon':
    case 'carriage':
      e(0, 0, 37, 37, '#bb7039', ink, 5)
      e(0, 0, 29, 29, paper, ink, 4)
      for (let i = 0; i < 4; i++) at(0, 0, 1, () => p('M0-30V30', null, sepia, 5), i * 0.785)
      e(0, 0, 9, 9, gold)
      break
    case 'horse':
    case 'ride':
      p('M9 37L42 23L33 13L41 13L22-19L14-41L4-30L-18-43L-17-22L-40 11Q-44 29-25 30L3 15Z', '#ac6941', ink, 4)
      p('M-17-25Q0-32 17-20L39-11L27-9L42 7L28 6L34 22L16 31Q23-8-17-25Z', ink)
      e(-11, -6, 6, 6, paper)
      e(-12, -5, 3, 4, ink, null)
      e(-32, 13, 3, 3, ink, null)
      break
    case 'bird':
    case 'fly':
      p(
        'M-42-14L-18-9Q-25-29-13-38L-1-14Q4-14 15-32L37-38L24-19L43-23Q38-8 18-1L1 7L-8 24L-28 30L-18 14L-36 11L-24 2L-47-7Z',
        '#b67a45',
        ink,
        4,
      )
      e(-8, -6, 3, 3, paper, null)
      break
    case 'boat':
    case 'sail':
    case 'ship':
    case 'raft':
      p('M-42 10Q-3 24 43 9L26 33H-28Z', '#c27837', ink, 4)
      p('M0 18V-39L34 2L0 4M-5 3H-31L-5-30Z', paper, ink, 4)
      break
    default:
      star(0, 0, 8, 39, 18, gold, sepia, 4)
      e(0, 0, 10, 10, sepia)
  }
}
