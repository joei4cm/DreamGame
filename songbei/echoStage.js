import { witness } from './testimony.js'
import { strips } from './echo.js'
import { cueSound } from './siren.js'

function recording(s) {
  const [a, b] = strips(s)
  function trace(row, y, color) {
    const wave = row
      .map((h, i) => {
        const x = 24 + 41 * i
        return Array.from({ length: 12 }, (_, j) => {
          const height = (0.04 + 0.96 * Math.sin((j * Math.PI) / 12) ** 2) * h * 2.18
          return 'M' + (x + j * 3.3) + ' ' + (y - height) + 'v' + 2 * height
        }).join('')
      })
      .join('')
    return '<path d="' + wave + '" stroke="' + color + '" stroke-width="1.9"/>'
  }
  return `<svg viewBox="0 0 376 126" aria-hidden="true">
 <rect width="376" height="126" fill="#071617" rx="6"/>
 <path stroke="#204032" d="${Array.from({ length: 9 }, (_, i) => 'M' + (24 + 41 * i) + ' 22v91').join('')}M20 48h336M20 94h336"/>
 <g font-family="monospace" font-size="10" fill="#fae0a0"><text x="10" y="15">● REC   00:17:03</text>
 <text x="272" y="15">B  ${s.offset ? '−' : '='}  ${s.offset}/8</text><text x="7" y="52">A</text><text x="7" y="98">B</text></g>
 ${trace(a, 48, '#ffc178')}${trace(b, 94, s.offset ? '#7cdada' : '#ffe3a4')}
 <path d="M24 24v90" stroke="#fafcff" opacity=".55" class="playhead"/></svg>`
}
function paper(s) {
  const n = s?.found.length ?? 0
  return `<svg viewBox="0 0 376 68" aria-hidden="true">
 <rect width="376" height="68" fill="#d9c79f" rx="4"/>
 <path stroke="#9c654e" d="M0 16h376 M0 49h376 M32 0v68 M188 0v68" opacity=".52"/>
 <g font-family="monospace" fill="#3d3930"><text x="44" y="39" font-size="18">SB 96 · 017</text>
 ${[0, 1, 2].map((k) => '<circle cx="' + (215 + 34 * k) + '" cy="33" r="9" fill="' + (k < n ? '#874238' : 'none') + '" stroke="#874238"/>').join('')}
 <text x="339" y="38" font-size="14" text-anchor="middle">${n}/3</text></g>
 ${[9, 33, 58].map((y) => '<circle cx="16" cy="' + y + '" r="5" fill="#152329"/>').join('')}</svg>`
}
export function echoStage(dlg, scene, s, gl) {
  dlg.className = 'wire'
  const tape = scene === 'tape'
  if (Array.isArray(scene)) {
    if (!s || s.found.length === 0 || scene[2] === 'box') cueSound()
    witness(dlg, scene[0], scene[1], scene[2], gl)
    if (dlg.querySelector('.witness')) return
  }
  const figure = document.createElement('figure')
  figure.className = 'replay'
  figure.innerHTML = tape ? recording(s) : paper(s)
  dlg.querySelector('p').before(figure)
  if (tape) {
    dlg.classList.add('tracks')
    cueSound(strips(s))
  }
}
