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
  '<svg class="patron c' +
  i +
  '" role="img" aria-label="' +
  (shades[i] || '任意') +
  '客人" viewBox="0 0 30 34"><path d="M11 10C6 11 -2 25 6 22L9 20L5 32H12L15 26L18 32H25L21 20L24 22C32 25 24 11 19 10C26 -1 4 -1 11 10Z" fill="var(--paint)" stroke="#e3c796" stroke-width="1.4"/></svg>'
export const patrons = (list) => list.map(guest).join('') || '空'
const destinations = [
  '<g transform="rotate(39 12 12)"><path d="M11 2H14V14H11ZM9 1H16L15 5H10ZM9 10Q0 22 12 23Q24 22 15 10Z"/><circle cx="12" cy="15" r="2.7" fill="#21423a"/><path stroke="#21423a" d="M9 20H15"/></g>',
  '<path d="M2 10L5 8V16L2 14ZM6 8L14 4V20L6 16ZM17 6Q24 12 17 18L16 15Q20 12 16 9Z"/><path d="M11 16L20 21L17 23L9 18Z"/>',
  '<path d="M6 8C-2 13 0 17 5 14L2 21H7L9 17L11 21H15L12 14C19 17 17 12 12 8C17 0 1 0 6 8ZM17 10C13 3 25 3 21 10Q27 17 21 15L23 21H19L17 18L16 20L14 15Z"/>',
  '<path d="M6 19V5L21 2V16H18V7L9 9V19Z"/><ellipse cx="5" cy="19" rx="4.4" ry="3.6"/><ellipse cx="17" cy="16" rx="4.4" ry="3.6"/>',
  '<path d="M12 0L15 4L22 8L18 19L12 24L6 19L2 8L9 4Z"/><path d="M7 9H17L15 17L12 19L9 17Z" fill="#21423a"/><path d="M12 9V18" stroke="currentColor" stroke-width="2"/>',
  '<path d="M2 15H22Q22 8 13 6V5H15V3H9V5H11V6Q2 8 2 15ZM1 17H23V20H1Z"/>',
]
export const destination = (i) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" width="74%" height="74%" fill="currentColor">' +
  destinations[[0, 1, 2, 2, 3, 4, 4, 5][Math.min(i, 7)]] +
  '</svg>'
