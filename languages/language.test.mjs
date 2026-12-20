import { test } from 'node:test'
import assert from 'node:assert/strict'
import { phrasebook } from './core.mjs'
import { loadRows } from './build.mjs'
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { chapters } from '../kishon/chapters.js'
const root = fileURLToPath(new URL('..', import.meta.url))
test('all games have a bilingual listing and five-column catalogs', () => {
  const en = JSON.parse(readFileSync(root + 'lobby/english.json', 'utf8'))
  for (const dir of readdirSync(root)) {
    if (!existsSync(root + dir + '/game.json')) continue
    const card = en[dir]
    assert.ok(card?.title && card.instructions.length && card.tags.length && card.description, dir)
    const rows = loadRows(root + dir)
    assert.ok(rows.length > 0)
    for (const [key, ...values] of rows)
      for (const val of values) {
        for (const ref of val.match(/\{\d+\}/g) || [])
          assert.ok(key.includes(ref), dir + ' ' + key + ' ' + val)
      }
  }
})
test('exact phrases, numeric patterns, nested text and protected names switch reversibly', () => {
  const book = phrasebook([
    ['钱', 'money', '現金', 'dinheiro', 'dinero'],
    ['钱币', 'coins', '硬貨', 'moedas', 'monedas'],
    ['第 {0} 轮', 'Round {0}', '第{0}ラウンド', 'Ronda {0}', 'Ronda {0}'],
    ['来吗', 'Coming?', '来る？', 'Vens?', '¿Vienes?'],
  ])
  book.select('en')
  assert.equal(book.t('钱币，钱'), 'coins, money')
  assert.equal(book.t('来吗第2轮'), 'Coming? Round 2')
  assert.equal(book.t('第 13 轮 · 1钱币'), 'Round 13 · 1 coins')
  book.protect([{ name: '钱币' }])
  assert.equal(book.t('钱币，钱'), '钱币, money')
  book.select('ja')
  assert.equal(book.t('第12轮'), '第12ラウンド')
  book.select('zh')
  assert.equal(book.t('第 13 轮 · 1钱币'), '第 13 轮 · 1钱币')
})
test('all campaign narratives, names, verse and event text have localized display strings', () => {
  const book = phrasebook(loadRows(root + 'kishon'))
  for (const code of ['en', 'pt', 'es']) {
    book.select(code)
    for (const c of chapters) {
      for (const text of [
        c.era,
        c.leader,
        c.title,
        c.verse,
        c.intro,
        c.end,
        c.story,
        c.tip,
        c.place,
        c.weather,
        c.enemy,
        c.army,
        ...(c.objective || []),
        ...c.events.flat(),
      ]) {
        if (text) assert.doesNotMatch(book.t(text), /[一-鿿]/, text)
      }
    }
  }
})
