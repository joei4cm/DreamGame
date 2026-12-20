import { ink, gold, paper, sepia, canvas, pen, woodcut } from './ink.js'
const oak = '#b3733b',
  wood = '#743e29',
  silver = '#c3ccd0',
  blue = '#386582',
  red = '#bb4030'
const prints = []
export function treasure(k, id) {
  if (!prints[id]) {
    const img = canvas(320)
    const marker = pen(img)
    marker.at(160, 160, 1, () => objectPrint(marker, id))
    woodcut(img, id + 12)
    prints[id] = img
  }
  k.c.save()
  k.c.shadowColor = '#32171d5c'
  k.c.shadowOffsetY = 4
  k.c.shadowOffsetX = 3
  k.c.shadowBlur = 2
  k.c.drawImage(prints[id], -160, -160)
  k.c.restore()
}
function objectPrint(k, id) {
  const { line: p, oval: e, at, box: b, wash, star } = k
  // Supports for the original 16 distinct objects. Width ~180, height ~240.
  function object() {
    switch (id) {
      case 0:
        p('M0-132L17-99L13 48H-14L-17-102Z', silver, ink, 5)
        p('M0-121L0 39L-12 39L-13-97Z', '#fffbdf', null)
        p('M0-90L0 40L8 41L12-88Z', '#829299', null)
        p('M-14-60L-3-73M4-36L13-45M-14 19L0 6M-14 29L-6 21M0-113L0 26', null, ink, 1.2)
        b(-10, 46, 20, 69, 7, wood, ink, 4)
        for (let i = 0; i < 5; i++) p('M-9 ' + (61 + i * 9) + 'l18 -7', null, '#fbcd74', 3)
        p('M-41 35Q-5 45 42 31L51 45Q18 59 0 51Q-18 61-52 49Z', gold, ink, 4)
        e(0, 45, 13, 13, blue)
        e(-3, 40, 4, 4, paper, null)
        e(0, 116, 15, 14, gold, ink, 4)
        e(1, 116, 7, 7, blue)
        break
      case 1:
        p('M-92-16L-85 66C-71 106 70 105 85 65L92-16Z', red, ink, 5)
        for (let i = -3; i <= 3; i++) {
          const x = i * 26,
            y = 86 - i * i * 2
          p('M' + x + ' ' + y + 'l-13 -64l26 0Z', i % 2 ? '#792223' : '#933526', gold, 3)
        }
        p('M-86 51C-42 89 42 88 86 50L85 66C45 108-56 102-86 65Z', oak)
        e(0, -10, 94, 45, oak, ink, 4)
        e(0, -20, 94, 44, paper, ink, 5)
        e(0, -19, 85, 37, null, sepia, 2)
        for (const i of [-1, 1]) {
          at(
            i * 28,
            -11 + 9 * i,
            1,
            () => {
              b(-6, -106, 12, 110, 7, oak)
              e(0, 3, 13, 14, wood)
              p('M-3-90V-18', null, gold, 2)
            },
            i * 0.49,
          )
        }
        break
      case 2:
        p(
          'M-12 123L-8 19L-15-46L-4-80Q-35-86-21-109Q2-131 32-109Q53-88 18-75L8-38L17-19L6 9L2 119Z',
          oak,
          ink,
          5,
        )
        p('M-5 91L1-11L-8-44L6-82Q36-100 12-106Q-2-108-6-99Q-9-88 10-91', null, wood, 4)
        p('M-12-50L16-56L12-37L-12-34Z', gold)
        p('M-7-27Q-74-14-39 24L-28-12L-21 20L0-22Z', red)
        e(-1, -30, 10, 10, '#4aafa4')
        break
      case 3:
        p('M-9 36Q-21 12-6-29Q-8-70-5-111L1-129L9-122L10-91L6-65Q15-22 4-7L12 40Z', oak, ink, 4)
        p('M-3-107L2-112M1-48Q5-16-5 8', null, wood, 2)
        p(
          'M-18 22Q-19 66-57 102L-39 96L-42 108L-16 105L-24 118L2 113L11 123L25 108L44 112L41 100L59 101Q21 67 18 24Z',
          '#dba446',
          ink,
          4,
        )
        for (let i = -4; i < 5; i++)
          p(
            'M' + i * 3 + ' 37 q' + i + ' 40 ' + i * 6 + ' ' + (69 - 2 * Math.abs(i)),
            null,
            i % 2 ? sepia : paper,
            3,
          )
        b(-23, 25, 46, 17, 5, red, ink, 4)
        p('M-20 29L21 37M-18 37L20 28', null, ink, 2)
        break
      case 4:
        b(-18, -121, 36, 43, 4, oak)
        p(
          'M-21-90H20L18-39Q24-23 45-15L55 1L53 107Q16 125-51 107L-52-1Q-50-16-27-30Q-14-37-21-90Z',
          '#80c3ad',
          ink,
          5,
        )
        b(-27, -100, 54, 20, 7, '#b3dcc4', ink, 4)
        p('M-46 6Q0 -3 47 5V102Q5 119-47 101Z', '#9f5b25', ink, 2)
        b(-49, 28, 97, 53, 4, paper)
        star(0, 54, 6, 24, 12, red, sepia, 2)
        p('M-34 18V-4L-23-15M-9-66L-9-49M-36 39V62', null, '#ffffffaa', 8)
        break
      case 5:
        p('M-85-64Q-10-47 87-82L95 80Q-8 41-87 74Z', paper, ink, 5)
        for (let i = -4; i <= 4; i++) {
          const x = i * 13,
            y = 50 + i * i * 1.2
          p('M' + x + ' ' + -y + 'l7 -6v' + 2 * y + 'l-7 5Z', i % 2 ? wood : red)
        }
        for (const x of [-83, 83]) b(x - 22, -75, 44, 150, 9, oak, ink, 5)
        for (let i = -4; i <= 4; i++) {
          b(-98, i * 14 - 6, 29, 14, 2, paper, ink, 2)
          if (i % 3) b(-99, i * 14, 18, 8, 0, ink)
          e(78 + 11 * (i % 2), i * 14, 4, 4, paper, ink, 2)
        }
        break
      case 6:
        e(0, 46, 110, 37, oak, ink, 5)
        p('M-77 42Q-65 17-67-42Q-66-84-31-84Q3-82 26-95Q71-95 67-56L75 35Q18 68-77 42Z', oak, ink, 5)
        p('M-62-44Q-64-82-29-75Q20-74 45-86Q-12-52-62-44Z', '#e5aa66', null)
        p('M-71 14Q-18 31 70 4L75 33Q-12 65-76 42Z', blue)
        b(17, 14, 35, 31, 3, blue, gold, 6)
        p('M35 26Q83-18 63-68Q103-54 101-36L94-39Q91-6 51 5Z', red)
        p('M35 25L83-43', null, ink, 3)
        break
      case 7:
        p('M-18 120Q-34 51 7-35', null, ink, 12)
        p('M-18 120Q-34 51 7-35', null, '#6e8f46', 7)
        p('M-14 71Q10 20 72 49Q46 93-14 71ZM-14 60Q-72 63-90 5Q-27-2-14 60Z', '#769c34')
        p('M-13 72Q10 57 52 53M-12 61L-70 18', null, ink, 2)
        at(5, -43, 1, () => {
          for (let i = 0; i < 10; i++)
            at(
              0,
              0,
              1,
              () => {
                p('M-13-8C-44-76 27-107 18-57L14-9Z', i % 2 ? '#e8dbba' : '#fffde3')
                p('M-7-17Q-18-46-2-62M1-15L8-45', null, '#9a7c59', 1.8)
              },
              i * 0.628,
            )
          e(0, 0, 25, 23, gold)
          for (let i = 0; i < 25; i++)
            e(Math.cos(i * 2.4) * i * 0.8, Math.sin(i * 2.4) * i * 0.8, 2, 2, ink, null)
        })
        break
      case 8:
        p(
          'M-37 109C-45 61 102 65 90-30C78-148-90-107-85-18C-82 57 56 46 58-23C58-97-61-75-57-13C-54 27 25 23 31-12Q29-56-22-26L-33-16',
          null,
          ink,
          14,
        )
        p(
          'M-37 109C-45 61 102 65 90-30C78-148-90-107-85-18C-82 57 56 46 58-23C58-97-61-75-57-13C-54 27 25 23 31-12Q29-56-22-26L-33-16',
          null,
          wood,
          8,
        )
        at(
          -14,
          84,
          1,
          () => {
            b(-13, -50, 26, 96, 8, oak)
            for (let i = -4; i < 5; i++) p('M-12 ' + i * 9 + 'l24 -9', null, ink, 2)
            b(-16, -49, 32, 13, 3, gold)
          },
          0.84,
        )
        break
      case 9:
        p(
          'M-47 23Q-86 46-76 86Q-57 123 2 120Q84 118 82 70Q82 39 47 26Q77-13 34-32Q-15-49-50-27Q-77-3-47 23Z',
          oak,
          ink,
          5,
        )
        p('M-43 27Q-58-29-24-24Q24-38 44-14Q53-1 39 26C113 128-109 123-43 27Z', '#e9b153', sepia, 2)
        b(-12, -94, 24, 120, 2, wood)
        b(-21, -122, 42, 40, 8, oak)
        for (const i of [-1, 1]) for (let j = 0; j < 3; j++) e(i * 26, j * 13 - 115, 6, 5, gold)
        e(0, 33, 26, 26, wood)
        e(0, 33, 20, 20, ink)
        b(-32, 78, 64, 10, 3, wood)
        for (const i of [-2, -1, 0, 1, 2]) p('M' + i * 4 + ' -112V82', null, paper, 1.6)
        break
      case 10:
        p('M-101-62L-35-89L36-63L99-91L106 66L31 90L-32 61L-102 89Z', '#ecc27f', ink, 5)
        p('M-35-88L-32 61L31 88L35-64Z', '#d1995f', sepia, 3)
        p('M-88 57C-79-4-61 50-37-14Q-9-41 14 5T70 26', null, sepia, 5)
        p('M-90-15L-75-50L-68-41L-59-55L-46-28M-4 48L14 25L25 52', null, wood, 3)
        p('M46 30L77 1M45 1L79 31', null, red, 9)
        star(63, -41, 8, 21, 6, ink)
        break
      case 11:
        for (const i of [-1, 1]) e(i * 85, 9, 25, 16, null, ink, 11)
        p('M-87-17L-74 15Q-114 110 2 104Q111 110 75 15L88-17Z', oak, ink, 6)
        p('M-75 16Q6 55 76 15M-85 47Q4 86 83 47M-83 58Q4 96 81 58', null, wood, 5)
        e(2, -13, 94, 37, '#c18445', ink, 5)
        e(2, -16, 89, 26, ink)
        p('M-70-30Q-48-48-9-52L65-95L76-84L3-30Z', '#a5794d')
        p('M-80-31L58-71Q77-50 48-32Q12-23-80-31Z', '#cc965a')
        e(-16, -77, 23, 14, wood)
        break
      default: {
        const tones = ['#ee756a', '#68afe2', '#ffdf6b', '#68bd78']
        const hues = tones.slice(id - 12).concat(tones.slice(0, id - 12))
        p('M0-113L76 5L0 116L-76 5Z', hues[0], ink, 6)
        p('M0-110L-47 15L-73 4Z', hues[2])
        p('M1-108L46 14L73 4Z', hues[3])
        p('M-74 4L-45 15L0 113Z', hues[1])
        p('M45 14L0 115L74 4Z', hues[2])
        p('M-46 16Q0 24 45 14L0 113Z', hues[3])
        p('M-39 8L-7-81L-16-11Z', paper, null)
        p('M0-112L45 14L-45 16Z', null, ink, 2)
        star(43, -54, 4, 26, 6, paper, sepia, 1)
        star(-57, 26, 4, 17, 5, paper, sepia, 1)
      }
    }
  }
  const angle = [0.52, -0.13, 0.3, 0.5, 0.22, -0.2, -0.15, 0.13, 0.14, 0.46, -0.17, -0.04][id] || 0
  at(5, 4, 0.94, object, angle)
}
