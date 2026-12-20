import { build } from 'esbuild'
import { cpSync, copyFileSync, readFileSync } from 'node:fs'
await build({
  entryPoints: ['main.js'],
  bundle: true,
  minify: true,
  outfile: 'dist/game.js',
  banner: { js: '/* ' + readFileSync('node_modules/peerjs/LICENSE', 'utf8') + ' */' },
})
for (const name of [
  'index.html',
  'style.css',
  'desk.css',
  'collection.css',
  'effects.css',
  'photos.css',
  'cover.png',
  'atlas.svg',
  'instruments.mp3',
  'timbres.mp3',
  'lisboa.mp3',
  'MUSIC.md',
])
  copyFileSync(name, 'dist/' + name)
cpSync('flags', 'dist/flags', { recursive: true })
await import('./bake.js')
