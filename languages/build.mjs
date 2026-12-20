import { basename } from 'node:path'
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { phrasebook } from './core.mjs'
import { startLanguage } from './client.mjs'
export function loadRows(dir) {
  const entries = new Map()
  const files = readdirSync(dir)
    .filter((f) => f.endsWith('.tsv'))
    .sort()
  for (const file of files) {
    const lines = readFileSync(dir + '/' + file, 'utf8').split(/\r?\n/)
    lines.forEach((line, i) => {
      if (!line.trim()) return
      const row = line.split('\t').map((x) => x.trim())
      if (row.length !== 5 || row.some((x) => !x))
        throw Error(file + ':' + (i + 1) + ' expected zh, en, ja, pt, es')
      entries.set(row[0], row)
    })
  }
  return [...entries.values()]
}
export function localize(path = 'dist/index.html') {
  const rows = loadRows('.')
  if (!rows.length) throw Error('Missing translation catalog')
  const data = JSON.stringify(rows).replaceAll('<', '\\u003c')
  const js = '(' + startLanguage + ')((' + phrasebook + ')(' + data + '))'
  const css = readFileSync(new URL('game.css', import.meta.url), 'utf8')
  const html = readFileSync(path, 'utf8')
    .replace('<html ', '<html data-game="' + basename(process.cwd()) + '" ')
    .replace(/<body\b[^>]*>/i, (body) => body + '<style>' + css + '</style><script>' + js + '</script>')
  writeFileSync(path, html)
}
