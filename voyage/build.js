import { build } from 'esbuild'
import { copyFileSync, readFileSync } from 'node:fs'
await build({
  entryPoints: ['main.js'],
  bundle: true,
  minify: true,
  outfile: 'dist/game.js',
  banner: { js: '/* ' + readFileSync('node_modules/peerjs/LICENSE', 'utf8') + ' */' },
})
for (const name of ['index.html', 'style.css', 'cover.png', 'atlas.svg'])
  copyFileSync(name, 'dist/' + name)
await import('./bake.js')
