import { localize } from '../languages/build.mjs'
import { build } from 'esbuild'
import { copyFileSync, readFileSync } from 'node:fs'
await build({
  entryPoints: ['main.js'],
  bundle: true,
  minify: true,
  outfile: 'dist/game.js',
  legalComments: 'eof',
  banner: { js: '/* PeerJS\n' + readFileSync('node_modules/peerjs/LICENSE', 'utf8') + ' */' },
})
for (const f of ['index.html', 'style.css', 'ensemble.mp3', 'coast.svg', 'jerusalem.svg', 'sakura.svg', 'fjord.svg', 'nile.svg', 'inlay.css', 'journeys.css'])
  copyFileSync(f, 'dist/' + f)

localize()
