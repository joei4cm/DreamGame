// Run from songbei via npm run portable. Keep the downloadable edition out
// of dist, which is published to Pages on each normal build.
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs'
import { extname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const mime = {
  '.bin': 'application/octet-stream',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.mp3': 'audio/mpeg',
  '.woff': 'font/woff',
}

export function portable(dir) {
  const files = readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(dir, join(entry.parentPath, entry.name)).replaceAll('\\', '/'))
    .sort()
  const read = (name) => {
    if (!files.includes(name)) throw Error('Unknown asset: ' + name)
    return readFileSync(join(dir, name))
  }
  const text = (name) => read(name).toString()
  const url = (name) => {
    const type = mime[extname(name)]
    if (!type) throw Error('Missing media type: ' + name)
    return 'data:' + type + ';base64,' + read(name).toString('base64')
  }
  const credits = files
    .filter((f) => f.endsWith('.txt'))
    .map((f) => f + '\n' + text(f))
    .join('\n\n')
  const cssFiles = new Set()
  const cssMedia = new Map()
  let html = text('index.html')
    .replace(/<link rel="preload" as="image" href="winter.webp" \/>/, '')
    .replace(/<link rel="stylesheet" href="([^"]+)" \/>/g, (_, name) => {
      cssFiles.add(name)
      const css = text(name).replace(/url\(([^)]+)\)/g, (_, path) => {
        if (!cssMedia.has(path)) cssMedia.set(path, '--packed-' + cssMedia.size)
        return 'var(' + cssMedia.get(path) + ')'
      })
      return '<style>' + css + '</style>'
    })
    .replace(
      '<a href="../">‹ 大厅</a>',
      () =>
        '<a download="Songbei-LICENSES.txt" href="data:text/plain;charset=utf-8;base64,' +
        Buffer.from(credits).toString('base64') +
        '">©</a>',
    )
  const vars = Array.from(cssMedia, ([file, name]) => name + ':url(' + url(file) + ')').join(';')
  html = html.replace('<body', () => '<style>:root{' + vars + '}</style><body')
  const media = []
  for (const name of files) {
    if (
      name === 'index.html' ||
      name === 'game.js' ||
      name.endsWith('.txt') ||
      cssFiles.has(name) ||
      cssMedia.has(name)
    )
      continue
    if (!/^[a-zA-Z0-9_./-]+$/.test(name)) throw Error('Unexpected filename: ' + name)
    media.push('<script type="application/octet-stream" id="media:./' + name + '">' + url(name) + '</script>')
  }
  const script = '<script src="game.js"></script>'
  if (!html.includes(script) || /<link [^>]*href="(?!data:)|<a href="\.\.\//.test(html))
    throw Error('Check standalone HTML template')
  return html.replace(
    script,
    () =>
      media.join('\n') + '\n<script>' + text('game.js').replace(/<\/script/gi, '<\\/script') + '\n</script>',
  )
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const html = portable('dist')
  mkdirSync('portable', { recursive: true })
  writeFileSync('portable/Songbei.html', html)
  console.log('portable/Songbei.html', Buffer.byteLength(html), 'bytes')
}
