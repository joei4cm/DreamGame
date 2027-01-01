import { execFileSync } from 'node:child_process'
import {
  cpSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { join, extname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const output = join(root, '_site')
const read = (path) => readFileSync(path, 'utf8')
const games = []
const english = JSON.parse(read(join(root, 'lobby/english.json')))

// Only ship explicitly selected web exports, never a whole project.
function local(dir, path) {
  const target = resolve(dir, path)
  if (!target.startsWith(dir + sep)) throw Error('路径必须位于项目内: ' + path)
  return target
}

function publish(src, dest) {
  cpSync(src, dest, {
    recursive: true,
    filter(path) {
      if (lstatSync(path).isSymbolicLink()) throw Error('发布目录禁止符号链接: ' + path)
      return true
    },
  })
}

rmSync(output, { recursive: true, force: true })
mkdirSync(output)
for (const entry of readdirSync(root, { withFileTypes: true })) {
  const id = entry.name
  const dir = join(root, id)
  if (!entry.isDirectory() || !existsSync(join(dir, 'game.json'))) continue
  if (id === 'covers' || !/^[a-z0-9][a-z0-9_-]*$/.test(id)) throw Error('无效的游戏目录名: ' + id)
  const meta = JSON.parse(read(join(dir, 'game.json')))
  const { title, subtitle, description, tags, instructions, cover, site } = meta
  if (
    ![title, description, cover, site].every((x) => typeof x === 'string' && x.trim()) ||
    ![tags, instructions].every(
      (a) => Array.isArray(a) && a.length && a.every((x) => typeof x === 'string'),
    )
  ) {
    throw Error(id + '/game.json 缺少必要信息，请参考 README.md')
  }

  console.log('构建游戏', id)
  if (meta.npm) {
    for (const args of [['ci'], ['test', '--if-present'], ['run', 'build']]) {
      execFileSync('npm', args, { cwd: dir, stdio: 'inherit' })
    }
  }
  const src = local(dir, site)
  const dest = join(output, id)
  mkdirSync(dest)
  if (lstatSync(src).isDirectory()) publish(src, dest)
  else if (extname(src) === '.html') publish(src, join(dest, 'index.html'))
  else throw Error(id + ' 需要独立 HTML 或网页导出目录')
  if (!lstatSync(join(dest, 'index.html')).isFile()) throw Error(id + ' 缺少 index.html')
  const entryPage = join(dest, 'index.html')
  const html = read(entryPage)
  writeFileSync(
    entryPage,
    html.replace(/<body\b[^>]*>/i, (tag) => tag + '<script defer src="../stats.js"></script>'),
  )
  const picture = id + extname(cover)
  publish(local(dir, cover), join(output, 'covers', picture))
  games.push({ id, title, subtitle, description, tags, instructions, picture, en: english[id] })
}

if (!games.length) throw Error('未发现可发布游戏')
for (const file of ['style.css', 'app.js', 'stats.js', 'CNAME'])
  publish(join(root, 'lobby', file), join(output, file))
const page = read(join(root, 'lobby/index.html')).replace('/*CATALOG*/', () =>
  JSON.stringify(games).replaceAll('<', '\\u003c'),
)
writeFileSync(join(output, 'index.html'), page)

// Check the public counting API from the hosting environment, never from local builds.
// The separate probe counter keeps automated deployments out of visitor statistics.
if (process.env.GITHUB_ACTIONS === 'true' && process.env.GITHUB_REPOSITORY === 'joei4cm/DreamGame') {
  try {
    let written
    for (const operation of ['hit', 'get']) {
      const url = 'https://countapi.mileshilliard.com/api/v1/' + operation + '/joei4cm-dreamgame-health'
      const res = await fetch(url, {
        headers: { Origin: 'https://joei4cm.github.io' },
        cache: 'no-store',
        signal: AbortSignal.timeout(8000),
      })
      const cors = res.headers.get('access-control-allow-origin')
      if (!res.ok || !['*', 'https://joei4cm.github.io'].includes(cors))
        throw Error(operation + ' HTTP ' + res.status + ', CORS ' + cors)
      const { value } = await res.json()
      if (!Number.isSafeInteger(value) || value < 1 || (written && value < written))
        throw Error(operation + ' invalid counter response')
      written = value
    }
    console.log('CountAPI browser read/write check passed')
  } catch (e) {
    console.warn('::warning::CountAPI unavailable during build — ' + e.message)
  }
}
