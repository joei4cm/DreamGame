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
      ['three', 'peerjs']
        .map((id) => readFileSync('node_modules/' + id + '/LICENSE', 'utf8'))
        .join('\n') +
      ' */',
  },
})
for (const f of ['index.html', 'style.css', 'cover.webp', 'ensemble.mp3', 'MUSIC.md'])
  copyFileSync(f, 'dist/' + f)

localize()
