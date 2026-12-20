import { readFileSync, writeFileSync } from 'node:fs'
const data = JSON.parse(readFileSync(process.argv[2]))
const polygons = data.features
  .flatMap((f) => f.geometry.coordinates)
  .filter((p) => p.some(([, y]) => y > -58))
const point = ([x, y]) => [((x + 180) * 3.2).toFixed(1), ((83 - y) * 3.56).toFixed(1)].join(',')
const coast = polygons.map((p) => 'M' + p.map(point).join(' ') + 'Z').join('')
writeFileSync(
  'atlas.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1152 510">
<title>世界海岸线 · Natural Earth 1:110m</title>
<defs>
<pattern id="lines" width="48" height="53.4" patternUnits="userSpaceOnUse">
<path d="M48 0H0V53.4" stroke="#2c6667" fill="none" opacity=".18"/>
</pattern>
<linearGradient id="land" x2=".15" y2="1">
<stop stop-color="#f8edc8"/><stop offset=".55" stop-color="#efe2b8"/><stop offset="1" stop-color="#e2cba2"/>
</linearGradient>
<path id="world" d="${coast}"/>
<pattern id="grain" width="163" height="179" patternUnits="userSpaceOnUse"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3"/></filter><path fill="#ffd" d="M0 0H163V179H0Z" filter="url(#n)"/></pattern>
</defs>
<path fill="#91c7bf" d="M0 0H1152V510H0Z"/>
<use href="#world" stroke="#b7d8c7" stroke-width="13" stroke-linejoin="round"/>
<use href="#world" stroke="#deebd1" stroke-width="5" stroke-linejoin="round"/>
<use href="#world" fill="url(#land)" stroke="#819a7c" stroke-width=".9"/>
<path fill="url(#lines)" d="M0 0H1152V510H0Z"/>
<path opacity=".27" fill="url(#grain)" d="M0 0H1152V510H0Z"/>
</svg>`,
)
