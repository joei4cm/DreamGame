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
for (const name of ['guitars.mp3', 'MUSIC.md', 'index.html', 'style.css', 'tabletop.css', 'cover.jpg'])
  copyFileSync(name, 'dist/' + name)
