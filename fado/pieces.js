import { notes, shades } from './balance.js'
// Inline paths stay legible on phones without a musical symbols font.
const shapes = [
  '<path fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" d="M9 26C15 30 18 27 16 21L11 7Q10 3 14 1Q20 7 10 13C1 19 7 26 14 23C23 20 15 11 11 17Q9 20 12 21"/><path d="M7 18Q6 15 12 11Q18 7 14 2Q17 10 9 12Z"/><circle cx="9" cy="26" r="2.25"/>',
  '<ellipse cx="10" cy="22" rx="6.3" ry="4.5" transform="rotate(-23 10 22)"/><path d="M13 22V3h3v19Z"/>',
  '<path d="M6 23V7L21 3V20H18V9L9 11V23Z"/><ellipse cx="5" cy="23" rx="4.4" ry="3.7"/><ellipse cx="17" cy="20" rx="4.4" ry="3.7"/>',
  '<path d="M4 25V11L23 8V22H21V12L15 13V23H13V13L6 14V25Z"/><ellipse cx="3" cy="25" rx="3.2" ry="3"/><ellipse cx="12" cy="23" rx="3.2" ry="3"/><ellipse cx="20" cy="22" rx="3.2" ry="3"/><path d="M8 2Q14 -2 15 2Q16 3 14 4Q17 8 9 9L8 7Q15 7 11 5V3Q15 1 9 4Z"/>',
  '<path d="M2 3h20v24H2Z" opacity=".28"/><path d="M4 7H20M4 12H20M4 17H20M4 22H20M14 7V19" stroke="currentColor" stroke-width="2"/><ellipse cx="11" cy="19" rx="4.5" ry="3"/>',
]
const names = ['高音谱号', '四分音符', '双八分音符', '三连音', '已写乐谱']
export const note = (i) =>
  '<svg class="tile-note n' +
  i +
  '" role="img" aria-label="' +
  names[i] +
  '" viewBox="-3 -2 30 34" fill="currentColor">' +
  shapes[i] +
  '</svg>'
export const notation = (list) => list.map(note).join('')
export const printed = (text) => text.replace(/谱号|♩|♫|三连音/g, (m) => note(notes.indexOf(m)))
export const guest = (i) =>
  '<i class="patron c' + i + '" role="img" aria-label="' + (shades[i] || '任意') + '客人"></i>'
export const patrons = (list) => list.map(guest).join('') || '空'
const destinations = [
  '<path d="M14 5L18 1L21 4L17 8L15 7L11 13Q16 16 12 20Q8 25 3 20Q-1 15 4 12Q3 7 9 9L14 5Z"/><circle cx="8" cy="14" r="2.4" fill="#21423a"/>',
  '<rect x="8" y="1" width="8" height="14" rx="4"/><path d="M5 10Q5 18 12 18T19 10M12 18V22M8 22H16" stroke="currentColor" stroke-width="2.3" fill="none"/>',
  '<circle cx="8" cy="7" r="4"/><circle cx="17" cy="9" r="3"/><path d="M1 20Q1 12 8 12T15 20ZM16 20L14 14Q22 11 23 20Z"/>',
  '<path d="M6 19V5L21 2V16H18V7L9 9V19Z"/><ellipse cx="5" cy="19" rx="4.4" ry="3.6"/><ellipse cx="17" cy="16" rx="4.4" ry="3.6"/>',
  '<path d="M2 3H22V16H2ZM6 17H9V22H6ZM15 17H18V22H15Z"/><path d="M12 4L14 8H18L15 11L16 15L12 13L8 15L9 11L6 8H10Z" fill="#21423a"/>',
  '<path d="M2 15H22Q22 8 13 6V5H15V3H9V5H11V6Q2 8 2 15ZM1 17H23V20H1Z"/>',
]
export const destination = (i) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" width="74%" height="74%" fill="currentColor">' +
  destinations[[0, 1, 2, 2, 3, 4, 4, 5][Math.min(i, 7)]] +
  '</svg>'
