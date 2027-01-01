import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { portable } from './tools/portable.mjs'
import { mediaURL } from './media.js'

test('单文件构建包含语音、纹理、模型、署名和脚本，保留常规版路径', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'songbei-pack-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  mkdirSync(join(dir, 'speech'))
  const emit = (path, data) => writeFileSync(join(dir, path), data)
  emit(
    'index.html',
    '<link rel="stylesheet" href="style.css" /><body><a href="../">‹ 大厅</a><script src="game.js"></script></body>',
  )
  emit('style.css', 'body{background:url(winter.webp)}')
  emit('game.js', 'window.example="</script>"')
  emit('speech/one.mp3', Buffer.from([0, 128, 255]))
  emit('body.bin', 'bin')
  emit('cast-LICENSE.txt', 'credit')
  assert.throws(() => portable(dir), /winter.webp/)
  emit('winter.webp', 'image')
  const html = portable(dir)
  assert.doesNotMatch(html, /src=|href="\.\.\/|url\(winter.webp\)/)
  assert.ok(html.includes('data:image/webp;base64,aW1hZ2U='))
  assert.ok(html.includes('id="media:./speech/one.mp3">data:audio/mpeg;base64,AID/'))
  assert.ok(html.includes('id="media:./body.bin">data:application/octet-stream;base64,Ymlu'))
  assert.ok(html.includes(Buffer.from('cast-LICENSE.txt\ncredit').toString('base64')))
  assert.ok(html.includes('<\\/script>'))
  assert.equal(mediaURL('./speech/one.mp3'), './speech/one.mp3')
})
