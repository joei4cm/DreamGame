// The entire town is drawn in the same print coordinates as the action spaces.
// A wide table gains a separate rack on the right. Never widen the paper itself.
export const stations = [
  [369, 216],
  [831, 216],
  [348, 389],
  [852, 389],
  [311, 626],
  [505, 695],
  [695, 695],
  [1004, 684],
]
export const districts = [157, 600, 1043]
export const artistSlot = (mid, i) => [mid + 85 * ((i % 3) - 1), 148 + 126 * Math.floor(i / 3)]
export const sheet = { width: 1200, height: 840, span: 12.16, rise: 7.36, top: -4.78 }
const ratio = (sheet.width * sheet.rise) / (sheet.height * sheet.span)
export function townProjection(w, h) {
  const side = w / h > 1.38
  const unit = Math.min(w / ((side ? 15.38 : 12.52) * ratio), h / (side ? 7.78 : 9.78))
  return { side, unit, horizontal: unit * ratio, cx: side ? 1.43 : 0, cy: side ? -1.1 : 0 }
}
export function boardPoint(x, y) {
  return { x: (x / sheet.width - 0.5) * sheet.span, d: sheet.top + (y / sheet.height) * sheet.rise }
}
export function printPoint({ x, d }) {
  return [(x / sheet.span + 0.5) * sheet.width, ((d - sheet.top) / sheet.rise) * sheet.height]
}
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
const mark = (id, x, y, s = 1) =>
  `<use xlink:href="#${id}" transform="translate(${x} ${y}) scale(${s})"/>`
function houses() {
  // The stepped roofs beyond the Tagus, with only a few lit windows.
  return repeat(36, (i) => {
    const y = 115 - Math.round(16 * Math.cos(1.9 * i) + 7 * Math.sin(i))
    return `<g transform="translate(${34 * i},${y})">
      <path d="M0 42V0L18 -12L36 0V42" fill="#17203b"/>
      ${repeat(6, (j) => `<rect x="${5 + (j % 3) * 10}" y="${5 + Math.floor(j / 3) * 12}" width="4" height="7" fill="${(i * i + 7 * j) % 5 ? '#111931' : '#ffc575'}"/>`)}
    </g>`
  })
}
function facade(x, color, i) {
  return `<g transform="translate(${x} 0)">
    <path d="M-90 639V446H90V639Z" fill="${color}" stroke="#22182c" stroke-width="4"/>
    <path d="M-90 446L-73 414H76L90 446" fill="url(#roofs)"/>
    <path d="M-90 448H90M-90 633H90" stroke="#f7c396" stroke-width="5"/>
    ${repeat(2, (j) => mark('dormer', j * 58 - 29, 409))}
    <rect x="-78" y="455" width="156" height="173" rx="7" fill="url(#tile)" opacity=".42"/>
    <rect x="-61" y="461" width="122" height="160" rx="32" fill="#25152d" stroke="#f6bc75" stroke-width="2"/>
    <path d="M-32 565V501A32 32 0 0 1 32 501V565Z" fill="url(#glass)" stroke="#ffc877" stroke-width="3"/>
    <path d="M0 470V560M-32 503H32M-32 537H32" stroke="#2d1d29" stroke-width="5"/>
    ${repeat(14, (j) => mark('bulb', -66, 460 + j * 12) + mark('bulb', 66, 460 + j * 12))}
    ${repeat(10, (j) => mark('bulb', -54 + j * 12, 458))}
    <path d="M-55 546Q0 533 55 546L57 570Q0 557 -57 570Z" fill="#101e32" stroke="#eebb75" stroke-width="1.5"/>
    <text x="0" y="559" font-family="serif" font-style="italic" font-weight="bold" font-size="21" text-anchor="middle" fill="#fff5cf">${['Guitarra', 'Fado', 'Viola'][i]}</text>
  </g>`
}
export function alfamaSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="2400" height="1680" viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid meet">
 <defs>
  <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#141538"/><stop offset=".43" stop-color="#324b8b"/><stop offset="1" stop-color="#ed9465"/></linearGradient>
  <linearGradient id="water" x2="0" y2="1"><stop stop-color="#364163"/><stop offset="1" stop-color="#132341"/></linearGradient>
  <linearGradient id="glass" x2="0" y2="1"><stop stop-color="#ffe397"/><stop offset="1" stop-color="#9f4634"/></linearGradient>
  <radialGradient id="light"><stop stop-color="#ffdf7a" stop-opacity=".75"/><stop offset="1" stop-color="#ffa223" stop-opacity="0"/></radialGradient>
  <pattern id="calçada" width="38" height="20" patternUnits="userSpaceOnUse"><path d="M0 0H38V20H0Z" fill="#171b2a"/><path d="M0 0H38V20H0ZM0 10H38M20 0V10M10 10V20M30 10V20" stroke="#433948" stroke-width="1" fill="none"/><path d="M1 1H19V9H1Z" fill="#272839"/></pattern>
  <pattern id="tile" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 11L11 0L22 11L11 22ZM7 11L11 7L15 11L11 15Z" fill="none" stroke="#ffd695"/><path d="M0 0Q10 0 0 10M22 22Q12 22 22 12" fill="#271c30"/></pattern>
  <pattern id="roofs" width="10" height="12" patternUnits="userSpaceOnUse"><path d="M0 0H10V12H0Z" fill="#843439"/><path d="M1 0V8Q6 14 9 8V0" fill="#a34d41" stroke="#472131"/></pattern>
  <g id="dormer"><path d="M-20 32V5L0 -4L20 5V32Z" fill="#e6ae83" stroke="#151931" stroke-width="4"/><path d="M-11 30V9H11V30Z" fill="#1c273e"/><path d="M0 9V31" stroke="#d58254" stroke-width="2"/></g>
  <g id="bulb"><circle r="7.5" fill="url(#light)"/><circle r="3" fill="#fff9cf"/></g>
  <g id="lamp"><path d="M0 0V60M-12 61H12" stroke="#141726" stroke-width="5"/><circle r="50" fill="url(#light)"/><path d="M-11 -8L0 -20L11 -8L7 10H-7Z" fill="#ffe7a5" stroke="#171424" stroke-width="4"/><path d="M-11 -8H11M0 -8V10" stroke="#241935" stroke-width="2"/></g>
  <g id="tree"><path d="M-13 0L-5 -31L-26 -68L0 -40L19 -72L6 -32L10 0Z" fill="#231523"/><path d="M-16 -42C-34 -36 -57 -60 -45 -74Q-49 -96 -23 -95C-16 -135 23 -122 25 -99Q55 -92 41 -74C52 -46 23 -35 13 -47Z" fill="#0a3135"/><path d="M-44 -70Q-48 -99 -22 -93C-18 -117 14 -128 25 -97Q4 -102 -4 -83Q-26 -92 -44 -70" fill="#28605b"/></g>
  <g id="space">
   <circle r="83" fill="url(#light)" opacity=".55"/>
   <circle r="60" fill="#121a2c" stroke="#d4a067" stroke-width="2"/>
   <circle r="55" fill="none" stroke="#ffeebb" stroke-width="2" stroke-dasharray="2 6"/>
   <path d="M0 -47Q23 -47 22 -22C52 -21 55 19 22 22C22 54 -22 54 -22 22C-54 20 -53 -21 -22 -22Q-23 -47 0 -47Z" fill="#16313f" stroke="#ffe9bd" stroke-width="2"/>
   <path d="M0 -21L11 -6L22 0L9 7L0 21L-9 7L-22 0L-10 -6Z" fill="#c29359"/>
  </g>
 </defs>
 <rect width="1200" height="224" fill="url(#sky)"/>
 ${repeat(110, (i) => `<circle cx="${(i * 437) % 1194}" cy="${(i * 71) % 108}" r="${i % 3 === 0 ? 1.6 : 0.8}" fill="#e9effe"/>`)}
 <circle cx="837" cy="83" r="49" fill="url(#light)"/><circle cx="837" cy="83" r="16" fill="#fff1bc"/>
 ${houses()}
 <path d="M324 143V112H340Q340 94 354 90L369 87V78H374V87Q404 93 404 112H418V144" fill="#121c38"/>
 <path d="M740 127H985M778 133V82M897 133V82M742 114L778 88Q835 135 897 88L940 120" fill="none" stroke="#172640" stroke-width="4"/>
 <rect y="139" width="1200" height="174" fill="url(#water)"/>
 ${repeat(85, (i) => `<path d="M${(i * 47) % 1200} ${143 + ((i * 27) % 111)}h${9 + (i % 27)}" stroke="${i % 4 ? '#ffcb84' : '#ffc584'}" opacity=".33" stroke-width="2"/>`)}
 <path d="M0 278H1200V346H0Z" fill="#6f5560"/>
 <path d="M0 278H1200" stroke="#19192a" stroke-width="18" stroke-dasharray="3 7"/>
 <path d="M0 267H1200M0 337H1200" stroke="#f5c680" stroke-width="3"/>
 ${mark('tree', 428, 329, 0.88)}${mark('tree', 900, 330, 0.66)}
 ${mark('lamp', 302, 273)}${mark('lamp', 767, 273)}
 <path d="M309 308H367M314 299H364M317 305V322M360 305V322" stroke="#160f23" stroke-width="6"/>
 <path d="M0 339H1200V840H0Z" fill="url(#calçada)"/>
 <path d="M0 471L178 446L292 513L371 481V654H0M794 502L1200 429V659H794" fill="#774836"/>
 <path d="M0 471L178 446L292 513L371 481V654H0M794 502L1200 429V659H794" fill="url(#tile)" opacity=".35"/>
 <path d="M0 475L180 446L298 511M812 508L1200 430" stroke="url(#roofs)" stroke-width="24" fill="none"/>
 ${mark('tree', 873, 626)}${mark('lamp', 816, 566)}${mark('lamp', 271, 530)}
 ${[420, 600, 780].map((x, i) => facade(x, ['#108782', '#c28235', '#a63c65'][i], i)).join('')}
 <path d="M897 433Q1035 508 1200 429M1104 462L1155 565" stroke="#120f23" stroke-width="4" fill="none"/>
 <path d="M880 760H1200M858 774H1200" stroke="#8e735e" stroke-width="3"/>
 <g stroke="#30172a" stroke-width="5">
  <circle cx="961" cy="739" r="22"/><circle cx="1160" cy="739" r="22"/>
  <rect x="919" y="561" width="307" height="183" rx="20" fill="#efa124"/>
  <rect x="909" y="550" width="313" height="24" rx="10" fill="#603739"/>
  <path d="M922 577H1200V676H922Z" fill="#ffd689"/>
  ${repeat(5, (i) => `<rect x="${935 + i * 55}" y="582" width="44" height="86" rx="18" fill="url(#water)"/>`)}
  <path d="M920 730H1200" stroke-width="10"/>
  <circle cx="950" cy="710" r="12" fill="#ffffdb"/><circle cx="1165" cy="710" r="12" fill="#ffffdb"/>
 </g>
 <path d="M1096 687H1141V720H1096Z" fill="#422439"/>
 <text x="1119" y="712" text-anchor="middle" fill="#fff6ca" font-weight="bold" font-family="serif" font-size="24">28</text>
 ${stations.map(([x, y]) => mark('space', x, y)).join('')}
 <path d="M23 12H1177M23 789H1177" stroke="#9a7344" stroke-width="3"/>
 <rect x="4" y="4" width="1192" height="832" rx="18" fill="none" stroke="#dfae6a" stroke-width="6"/>
 </svg>`
}
