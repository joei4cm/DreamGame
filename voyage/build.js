import { localize } from '../languages/build.mjs'
import { build } from 'esbuild'
import { cpSync, copyFileSync, readFileSync } from 'node:fs'
await build({
  entryPoints: ['main.js'],
  external: ['./encoder.js'],
  bundle: true,
  minify: true,
  outfile: 'dist/game.js',
  banner: { js: '/* ' + readFileSync('node_modules/peerjs/LICENSE', 'utf8') + ' */' },
})
await build({
  entryPoints: ['encoder.js'],
  bundle: true,
  minify: true,
  format: 'esm',
  outfile: 'dist/encoder.js',
  banner: {
    js: '/* Mediabunny 1.66.8, MPL 2.0. See mediabunny-LICENSE.txt and https://www.npmjs.com/package/mediabunny/v/1.66.8 */',
  },
})
copyFileSync('node_modules/mediabunny/LICENSE', 'dist/mediabunny-LICENSE.txt')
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

localize()
