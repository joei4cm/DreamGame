import { test } from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import { readFileSync } from 'node:fs'
const script = readFileSync(new URL('./stats.js', import.meta.url), 'utf8')
test('visits are separate from foreground pulses, tabs share a pulse, network outages show no numbers', async () => {
  let now = 1_000_000,
    down = false
  const totals = { lobby: 0, presence: 105 }
  function browser() {
    let stored = ''
    return function tab() {
      const handlers = {},
        document = {
          hidden: false,
          documentElement: { lang: 'en' },
          addEventListener(k, h) {
            handlers[k] = h
          },
          querySelector: (k) => (k.includes('views') ? views : online),
        }
      const views = {},
        online = { closest: () => ({ classList: { toggle() {} } }) }
      vm.runInNewContext(script, {
        document,
        location: { hostname: 'joei4cm.github.io', pathname: '/DreamGame/' },
        navigator: { locks: { request: (_, fn) => fn() } },
        addEventListener: document.addEventListener,
        setTimeout: () => 0,
        clearTimeout() {},
        AbortController,
        Date: { now: () => now },
        localStorage: { getItem: () => stored, setItem: (_, s) => (stored = s) },
        async fetch(url, options) {
          assert.equal(options.referrerPolicy, 'no-referrer')
          assert.equal(options.credentials, 'omit')
          const [, op, key] = url.match(/^https:\/\/countapi\.mileshilliard\.com\/api\/v1\/(hit|get)\/joei4cm-dreamgame-(lobby|presence)$/)
          if (down) throw Error('offline')
          const value = op === 'hit' ? ++totals[key] : totals[key]
          return { ok: true, json: async () => ({ value }) }
        },
      })
      return { document, online, views, run: handlers.pageshow }
    }
  }
  const a = browser(),
    lobby = a(),
    second = a(),
    other = browser()()
  await lobby.run()
  assert.equal(lobby.online.textContent, '…')
  await second.run()
  await other.run()
  assert.deepEqual(totals, { lobby: 3, presence: 107 })
  now += 15000
  await second.run()
  assert.equal(second.online.textContent, '2')
  assert.equal(totals.lobby, 3)
  other.document.hidden = true
  await other.run()
  now += 15000
  await lobby.run()
  assert.equal(lobby.online.textContent, '1')
  down = true
  now += 65000
  await lobby.run()
  assert.equal(lobby.online.textContent, '—')
  assert.equal(lobby.views.textContent, '—')
})
