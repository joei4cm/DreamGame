import { localize } from '../languages/build.mjs'
import { build } from 'esbuild'
import { readFileSync as read, mkdirSync, writeFileSync } from 'node:fs'
const {
  outputFiles: [js],
} = await build({ entryPoints: ['main.js'], bundle: true, minify: true, write: false })
const css = read('style.css', 'utf8').replace(
  './valley.png',
  'data:image/png;base64,' + read('valley.png').toString('base64'),
)
const html = read('index.html', 'utf8')
  .replace(/<link.*?>/, () => '<style>' + css + '</style>')
  .replace(/<script.*script>/, () => '<script>' + js.text + '</script>')
mkdirSync('dist', { recursive: true })
writeFileSync(
  'dist/burgundy.html',
  html +
    '<!-- ' +
    read('node_modules/three/LICENSE', 'utf8') +
    read('node_modules/peerjs/LICENSE', 'utf8') +
    ' -->',
)

localize('dist/burgundy.html')
