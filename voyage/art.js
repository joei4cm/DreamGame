// Original spot illustrations printed on the four postcard series.
import { cities, themes, ink } from './cities.js'
const paths = {
  plane:
    'M21 12 14 9 13 3Q12 0 11 3L10 9 2 13V15L10 13 11 19 8 21V22L12 21 16 22V21L13 19 14 13 22 15V13Z',
  book: 'M12 6Q8 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q16 3 12 6V21',
  users:
    'M12 21V18C12 13 2 13 2 18V21M7 12A4 4 0 1 0 7 4A4 4 0 1 0 7 12 M15 5A4 4 0 0 1 15 13 M16 15Q22 15 22 20',
  world: 'M22 12A10 10 0 1 0 2 12A10 10 0 1 0 22 12M2 12H22 M12 2Q3 12 12 22Q21 12 12 2',
  back: 'M21 12H3L10 5M3 12L10 19',
  sound: 'M2 9H6L12 4V20L6 15H2ZM16 8Q20 12 16 16M19 5Q25 12 19 19',
  mute: 'M2 9H6L12 4V20L6 15H2ZM16 9L22 15M22 9L16 15',
  mail: 'M2 5H22V19H2ZM2 6L12 14 22 6',
  photo: 'M2 7H7L9 4H15L17 7H22V20H2ZM16 13A4 4 0 1 0 8 13A4 4 0 1 0 16 13',
  ticket: 'M2 5H22V9Q17 12 22 15V19H2V15Q7 12 2 9Z M15 6V8 M15 11V13 M15 16V18',
  pin: 'M20 10Q20 15 12 22Q4 15 4 10A8 8 0 1 1 20 10 M15 10A3 3 0 1 0 9 10A3 3 0 1 0 15 10',
  menu: 'M3 6H21M3 12H21M3 18H21',
  close: 'M5 5L19 19M19 5L5 19',
  target: 'M20 12A8 8 0 1 0 4 12A8 8 0 1 0 20 12M1 12H7M17 12H23M12 1V7M12 17V23',
  0: 'M1 19L9 5 14 13 17 9 23 19Z M6 11L9 13 12 11',
  1: 'M2 8L12 2 22 8ZM3 21H21M5 10V18M10 10V18M15 10V18M20 10V18',
  2: 'M2 11H22Q21 20 12 20Q3 20 2 11M8 22H16M7 2Q4 5 7 8M13 2Q10 5 13 8M19 2Q16 5 19 8',
  3: 'M12 2C-2 2-2 22 11 22Q14 22 13 18Q12 14 18 15C25 15 23 2 12 2Z M6 12H7M9 7H10M15 7H16',
}
export const icon = (k, d = 19) =>
  `<svg class="ico" aria-hidden="true" width="${d}" height="${d}" viewBox="0 0 24 24" fill="${k === 'plane' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`
const scenes = [
  '<path fill="#afcbbe" d="M0 46L23 19 44 39 70 7 101 44V70H0Z"/><path fill="#246059" d="M0 58L47 8 80 55 100 42V72H0Z"/><path fill="#fff6db" d="M23 34L47 8 64 33 49 25 43 32 39 26Z"/><path fill="#75b3a8" d="M0 52H100V70H0Z"/><path fill="#123f43" d="M4 53L14 29 24 53ZM14 59L23 35 33 59ZM73 60L81 39 89 60Z"/>',
  '<path fill="#417e8c" d="M0 35H23V22H35V43H71V30H90V41H100V70H0Z"/><path fill="#174559" d="M15 35L50 13 86 35Z M20 38H80V43H20ZM23 43H30V60H23ZM37 43H44V60H37ZM54 43H61V60H54ZM70 43H77V60H70ZM16 60H84V66H16Z"/><path fill="#d6ceb1" d="M29 33L50 20 71 33Z"/>',
  '<path fill="#bd572b" d="M0 46H100V70H0Z"/><path stroke="#543b35" stroke-width="2" d="M56 40L86 8M61 40L90 15"/><ellipse cx="47" cy="39" rx="33" ry="8" fill="#de8643"/><path fill="#fff4c9" d="M14 39Q47 52 80 39Q73 62 47 62Q21 62 14 39Z"/><path stroke="#fff8c1" stroke-width="3" fill="none" d="M30 29Q35 23 30 17T30 5M45 29Q50 23 45 17T45 5M58 28Q63 22 58 16"/>',
  '<path fill="#c17969" d="M0 46Q20 25 44 40T100 27V70H0Z"/><path fill="#713857" d="M0 12Q20 30 12 68H0ZM100 10Q80 32 88 68H100Z"/><path fill="#502b49" d="M36 50Q20 50 22 57Q26 62 34 57L39 54V28L64 19V42Q48 42 50 49Q54 54 62 49L67 46V11L36 22Z"/>',
]
export function postcard(id) {
  const c = cities[id],
    i = c.theme
  return `<div class="postcard" style="--dye:${ink[i]}"><svg viewBox="0 0 100 70" aria-hidden="true"><rect width="100" height="70" fill="${['#efad70', '#eeb56c', '#efbe70', '#ecad87'][i]}"/><circle cx="73" cy="18" r="13" fill="#fff1bc"/>${scenes[i]}</svg><b>${c.code} • ${themes[i]}</b></div>`
}
