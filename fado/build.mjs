import { localize } from '../languages/build.mjs'
import { build } from 'esbuild'
import { copyFileSync, readFileSync } from 'node:fs'
await build({
  entryPoints: ['main.js'],
  bundle: true,
  minify: true,
  outfile: 'dist/game.js',
  banner: {
    js:
      '/* ' +
      readFileSync('node_modules/peerjs/LICENSE', 'utf8') +
      readFileSync('node_modules/three/LICENSE', 'utf8') +
      ' */',
  },
})
for (const name of [
  'sentimental1922.mp3',
  'sentimental1922.bin',
  'fado1919.mp3',
  'hilario1916.mp3',
  'fado1919.bin',
  'hilario1916.bin',
  'guitars.mp3',
  'MUSIC.md',
  'RULES.md',
  'index.html',
  'style.css',
  'tabletop.css',
  'cover.jpg',
])
  copyFileSync(name, 'dist/' + name)

localize()
