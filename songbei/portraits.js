// Small cut-paper portraits, drawn from the same stable IDs as the address book.
const coats = ['#396878', '#ac4b31', '#24504c', '#57537a', '#9b433e', '#8c6539', '#314668']
export function face(id, x = 0, y = 0, size = 1) {
  const c = coats[id % 7],
    hair = ['#382932', '#4d3025', '#1f2730'][id % 3]
  const long = id % 4 === 1 || [4, 8, 16, 28].includes(id)
  return `<g transform="translate(${x} ${y}) scale(${size})">
 <path fill="${hair}" d="M13 45Q4 -3 42 6Q76 8 67 49L${long ? '72 71H8' : '62 41H19'}Z"/>
 <path fill="${c}" d="M0 94Q-1 61 38 61T80 94Z"/>
 <path fill="#e4ab7d" d="M30 50H50V70L40 82 30 70Z"/>
 <path fill="#ffd29f" d="M16 32Q17 8 40 10T64 32V47Q61 65 40 67Q16 64 16 43Z"/>
 <path fill="${hair}" d="${['M12 38Q8 1 44 6Q72 6 67 36L49 18Q35 36 12 38', 'M13 39Q6 8 33 5Q72 0 67 39Q40 33 31 18L13 39', 'M11 37Q11 5 41 5Q72 3 69 36L58 27 44 31 48 24 23 32 22 26Z'][id % 3]}"/>
 ${[-1, 1].map((d) => `<g transform="translate(${40 + 12 * d} 42)"><path stroke="${hair}" stroke-width="2" d="M-5 -6l10 ${(id % 3) - 1}"/><ellipse rx="2" ry="3" fill="#332531"/><ellipse cy="7" rx="6" ry="2.5" fill="#eb936d" opacity=".62"/></g>`).join('')}
 ${id % 5 === 0 ? '<path fill="none" stroke="#573d32" stroke-width="2" d="M18 39h18v7q-8 11-18 0zM44 39h18v7q-9 11-18 0zM36 42h8"/>' : ''}
 <path d="M34 55q6 ${(id % 6) + 3} 12 0" fill="none" stroke="#a43f36" stroke-width="2" stroke-linecap="round"/>
 <path d="M22 63L40 75 58 63 63 73 40 86 17 72Z" fill="#ffe5ae"/>
 ${id % 4 === 0 ? '<path d="M10 29Q7 3 40 1T70 29Z" fill="' + c + '"/><path d="M9 30Q39 18 69 30" fill="none" stroke="#203445" stroke-width="6"/>' : ''}</g>`
}
export function photo(g, id, pair = false) {
  const f = g.block.family,
    child = pair && f?.child
  return `<svg viewBox="0 0 320 100" aria-hidden="true">
 <rect width="320" height="100" fill="${pair ? '#94312e' : '#2e5d60'}"/>
 <circle cx="160" cy="83" r="90" fill="#ffdd9d" opacity=".25"/>
 ${[28, 292, 62, 258].map((x, j) => `<g transform="translate(${x} ${j < 2 ? 29 : 9})"><path d="M0 -35V35" stroke="#ffe18e" stroke-width="2"/><ellipse rx="14" ry="18" fill="#ef6b31"/><ellipse rx="7" ry="18" fill="#ffa43c"/><path d="M-6 18H6" stroke="#ffdaa1" stroke-width="4"/></g>`).join('')}
 ${pair ? face(36 + g.role, 80, 6) : ''}${face(id, pair ? 161 : 120, 6)}
 ${child ? face(43, 137, 49, 0.56) : ''}
 <text x="24" y="86" fill="#ffe2a5" font-weight="bold" font-size="13">松 北</text>
 <text x="253" y="86" fill="#ffe2a5" font-size="14">1996</text></svg>`
}
