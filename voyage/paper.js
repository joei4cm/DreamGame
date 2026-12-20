import { tickets, cities, place } from './cities.js'
import { guide } from './postcards.js'
import { names } from './landmarks.js'

const inks = ['#99870e', '#995685', '#ec772c', '#299c99', '#d72b35']
const cuts = [
  'M-2 6 Q2 0 6 6 T14 6',
  'M-2 2L2 -2 M0 12L12 0 M10 14L14 10',
  'M3 2v3m6 3v3',
  'M4 0V12',
  'M2 6h6M11 1v2M11 9v2',
]
export function coupon(i, n, action, disabled = false) {
  const color = inks[i]
  return `<button class="coupon" style="--inked:${color}" data-do="choose-${i}" aria-label="${action} · ${tickets[i]}票 ${n} 张" ${disabled ? 'disabled' : ''}>
 <svg viewBox="0 0 244 110" aria-hidden="true">
 <defs><pattern id="print${i}" width="12" height="12" patternUnits="userSpaceOnUse"><path d="${cuts[i]}" stroke="#4f102a" stroke-width="2.6" opacity=".14" fill="none"/></pattern>
 <path id="paper${i}" d="M10 0H234Q234 10 244 10V46a9 9 0 0 0 0 18V100Q234 100 234 110H10Q10 100 0 100V64a9 9 0 0 0 0-18V10Q10 10 10 0Z"/></defs>
 <use href="#paper${i}" fill="${color}"/><use href="#paper${i}" fill="url(#print${i})"/>
 <path d="M18 8H226Q226 18 236 18V92Q226 92 226 102H18Q18 92 8 92V18Q18 18 18 8ZM36 13V97M208 13V97" fill="none" stroke="#ffe5b4" stroke-width="1.6"/>
 <g fill="#fff0cc" font-family="Georgia,serif" font-size="10" text-anchor="middle" font-weight="bold">
 <text transform="translate(27 55) rotate(-90)">ONE PERSON</text><text transform="translate(217 55) rotate(90)">ONE PERSON</text>
 <rect x="66" y="15" width="112" height="16" rx="8"/>
 <text x="122" y="27" fill="${color}" letter-spacing=".6">GLOBETROTTER</text>
 <text x="122" y="61" font-size="32" letter-spacing="2">TICKET</text>
 <path d="M48 68H196" stroke="currentColor" stroke-width="1.7" stroke-dasharray="5 3"/>
 <text x="122" y="81" font-size="8" font-weight="400">This ticket entitles the bearer to one passage</text>
 <text x="122" y="94" letter-spacing="1">VALID FOR TRAVEL</text></g></svg>
 <span>${tickets[i]}票　× ${n}</span></button>`
}

const palette = [
  ['#763f68', '#f7cfde'],
  ['#52651e', '#f1e6a6'],
  ['#a43e54', '#f8d9ce'],
  ['#9e4730', '#ffd7ad'],
  ['#296f73', '#b9e3e6'],
  ['#a45415', '#ffe1a5'],
  ['#355776', '#d3f3ff'],
]
export function tint(i) {
  const [base, paper] = palette[i === 18 ? 0 : cities[i].region]
  return `--base:${base};--wash:${paper}`
}
export function postcard(i) {
  const c = guide[i]
  return `<article class="postcard" style="${tint(i)}">
 <div class="exhibit">
 <div class="country">${i === 24 ? '' : `<img src="flags/${c.flag}.svg" alt="">${c.country} · `}${place(i)}</div>
 <b class="folio">${String(i).padStart(2, '0')}</b>
 <canvas aria-label="左右拖动旋转地标，上下调整视角" tabindex="0" width="440" height="440"></canvas>
 <small>↔ 拖动旋转</small></div>
 <h3>${names[i]}</h3>
 <p>${c.teaser}${c.story}</p></article>`
}
