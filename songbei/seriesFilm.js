// A 35 mm proof strip. White sprocket holes remain outside the darkroom exposure,
// and the printed exposure scale is redundant with the numeric readout.
function worker(x, y, coat = 0) {
  return `<g transform="translate(${x} ${y})">
    <path fill="#1c2527" d="M-13 19Q-13 9 -6 9L5 8Q13 8 14 20V31H-13Z"/>
    <path fill="${['#554339', '#68584e', '#3c4d51'][coat]}" d="M-11 24Q-11 12 -6 11L-1 16L6 11Q11 12 12 24V31H-11Z"/>
    <path fill="#c49466" d="M-6 -1H6V5Q3 13 0 12Q-5 11 -6 4Z"/>
    <path fill="#f4c170" d="M-9 1V0L-7 -1Q-7 -7 0 -7Q7 -7 7 -1L10 1Z"/>
    <path d="M0 -6V-1M-7 1H8M-4 4L-2 4M2 4L4 4M-1 8H2M-7 10L0 17L6 9M0 17V30" stroke="#322c28" fill="none"/>
    </g>`
}
function print(phase, light, target, end) {
  const over = (light - target) / target
  const offset = 72 + target * 18
  const mark = 72 + light * 18
  const paper = phase === 'witness'
  return `<rect x="6" y="12" width="328" height="87" fill="url(#evening)"/>
  <path d="M6 46L50 35L78 39L121 26L168 45L164 99H6Z" fill="#66564e"/>
  <g fill="#403d3e"><path d="M25 43L28 18H35L37 41H56L57 23H62L63 39L73 49L6 60V41Z"/>
  <path d="M113 35H208V29H322V95H105Z"/>
  <path d="M198 23H318L334 32H207Z" fill="#302e2d"/>
  <path d="M211 35H328V87H211Z" fill="#c9b693"/>
  ${Array.from({ length: 5 }, (_, i) => `<rect x="${214 + 23 * i}" y="38" width="21" height="28" fill="#5b6b65"/><rect x="${216 + 23 * i}" y="40" width="16" height="5" fill="#b0c0ad"/>`).join('')}
  <path d="M60 33L88 24V29L109 24V29L135 24V46H60Z"/>
  <path stroke="#e9bd83" stroke-width="6" stroke-dasharray="5 4" d="M70 36H131"/>
  <circle cx="188" cy="32" r="13" fill="#ffdfac" stroke="#4c4237" stroke-width="3"/>
  <path d="M188 25V32L196 32" stroke="#3e3731" stroke-width="2" fill="none"/>
  <path d="M10 78L320 66V92H6Z" fill="#948674"/>
  </g>
  ${[1, 0, 2, 0, 2, 1, 2, 1].map((coat, i) => worker(32 + 26 * i, 52 + 3 * (i % 2), coat)).join('')}
  <g transform="translate(283 52) rotate(-9)">
  <path fill="#162429" d="M-13 26Q-14 7 -6 4H5L13 25H9L7 13L9 27L1 33H-4L-6 16L-8 27Z"/>
  <path d="M-6 -4H6V2Q2 8 -3 5L-6 2Z" fill="#cfa97c"/>
  <path d="M-7 -3Q-10 -12 3 -10Q9 -8 6 -3Z" fill="#312a23"/>
  <path fill="#79593c" stroke="#332d27" d="M-44 10L39 -4L42 4L-41 19Z"/>
  <path d="M-8 11L-4 6L-1 16L8 10" fill="none" stroke="#cfa97c" stroke-width="4"/>
  ${end === 0 ? '<rect x="-10" y="-7" width="22" height="8" fill="#110f0e"/>' : ''}
  </g>
  <rect x="6" y="12" width="328" height="87" fill="url(#shade)"/>
  ${paper ? '<path d="M72 60l195 -31 4 33L76 93Z" fill="#eddaaa" stroke="#675639" stroke-dasharray="3 3"/><text x="95" y="80" font-family="monospace" font-size="17" fill="#493329" transform="rotate(-9 95 80)">7  ─  ?  ─  9</text>' : ''}
  ${
    phase === 'film'
      ? `<rect x="6" y="12" width="328" height="87" fill="${over > 0 ? '#13090a' : '#ffede2'}" opacity="${Math.min(0.96, Math.abs(over))}"/>
    <path d="M72 89H252" stroke="#21221b" stroke-width="8"/>
    <path d="M72 89H254" stroke="#fac876" stroke-width="4" stroke-dasharray="2 16"/>
    <rect x="${offset - 5}" y="84" width="10" height="10" fill="#ce3620" stroke="#ffdc99"/>
    <path d="M${mark - 5} 76h10l-5 8Z" fill="#fff" stroke="#1b1511"/>`
      : '<text x="16" y="95" fill="#f7ce90" font-size="9" font-family="monospace">SN 1996 • 35 mm</text>'
  }
  `
}
export function negative(dlg, s, chapter) {
  const field = document.createElement('fieldset')
  field.style.cssText = 'border:none;padding:0;margin:5px 0;min-width:0'
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  field.innerHTML = `<svg viewBox="0 0 340 111" aria-hidden="true" style="display:block;width:100%;max-height:18vh">
    <defs>
    <linearGradient id="evening" x2="0" y2="1"><stop stop-color="#739294"/><stop offset="1" stop-color="#f1c187"/></linearGradient>
    <radialGradient id="shade"><stop offset=".34" stop-color="#f5ca94" stop-opacity=".1"/><stop offset="1" stop-color="#231714" stop-opacity=".55"/></radialGradient>
    </defs>
    <rect width="340" height="111" rx="5" fill="#191311"/>
    <path stroke="#e6bc7f" stroke-dasharray="7 6" stroke-width="5" d="M11 6H287M11 105H335"/>
    <text x="292" y="9" fill="#ffab5a" font-family="monospace" font-size="8">▸ 0${chapter + 1} • A</text>
    <g>${!still ? '<animate attributeName="opacity" dur=".33s" values=".55;1"/>' : ''}
      ${print(s?.phase, s?.light, s?.target, s?.end)}
    </g>
    </svg>`
  dlg.querySelector('h2').after(field)
}
