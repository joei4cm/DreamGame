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
for (const f of ['index.html', 'style.css', 'coast.svg']) copyFileSync(f, 'dist/' + f)
