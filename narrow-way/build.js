import { localize } from '../languages/build.mjs'
import { build } from 'esbuild'
import { cpSync, copyFileSync, readFileSync } from 'node:fs'
await build({
  entryPoints: ['main.js'],
  bundle: true,
  loader: { '.bin': 'binary' },
  minify: true,
  outfile: 'dist/game.js',
  banner: { js: '/* ' + readFileSync('node_modules/three/LICENSE', 'utf8') + ' */' },
})
for (const f of [
  'index.html',
  'style.css',
  'dawn.webp',
  'grove.webp',
  'sky.webp',
  'faces.webp',
  'atlas.webp',
  'title.woff',
  'FONT-LICENSE.txt',
])
  copyFileSync(f, 'dist/' + f)

for (const dir of ['surfaces', 'score', 'voices']) cpSync(dir, 'dist/' + dir, { recursive: true })
localize()
