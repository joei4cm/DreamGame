// Optional release check with Playwright. Only the generated HTML is supplied.
// No service on this port is needed. Unexpected subrequests always fail.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { join } = require('node:path')
const { readFileSync } = require('node:fs')
const dir = join(__dirname, '..')
;(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  try {
    const page = await browser.newPage({ offline: true, viewport: { width: 1024, height: 640 } })
    const entry = 'http://127.0.0.1:9788/Songbei.html'
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.route('**/*', (r) => {
      if (r.request().url() === entry && r.request().isNavigationRequest())
        return r.fulfill({ path: join(dir, 'portable/Songbei.html'), contentType: 'text/html' })
      errors.push(r.request().url().slice(0, 120))
      return r.abort()
    })
    await page.goto(entry, { timeout: 120000 })
    await page.waitForFunction(
      () => document.querySelector('#roam')?.onclick || document.querySelector('dg-language'),
      null,
      { timeout: 60000 },
    )
    const inventory = await page.evaluate(async () => {
      const audio = new OfflineAudioContext(1, 1, 24000)
      const result = {}
      for (const tag of document.querySelectorAll('script[id^="media:./"]')) {
        const name = tag.id.slice('media:./'.length)
        const data = tag.textContent
        if (!data.startsWith('data:')) throw Error(name)
        const bytes = await (await fetch(data)).arrayBuffer()
        if (name.endsWith('.mp3')) {
          if (!(await audio.decodeAudioData(bytes.slice(0))).length) throw Error(name)
        } else if (!name.endsWith('.bin')) {
          const img = new Image()
          img.src = data
          await img.decode()
        }
        result[name] = bytes.byteLength
      }
      await document.fonts.ready
      return result
    })
    for (const [name, size] of Object.entries(inventory))
      assert.equal(size, readFileSync(join(dir, 'dist', name)).length, name)
    for (const suffix of ['mp3', 'bin', 'webp', 'png', 'jpg']) {
      const count = Object.keys(inventory).filter((name) => name.endsWith('.' + suffix)).length
      assert.ok(count, suffix)
      console.log(suffix, count)
    }
    await page.locator('#roam').click({ timeout: 60000 })
    await page.locator('article').filter({ hasText: '传呼台' }).waitFor({ timeout: 60000 })
    await page.locator('article').click()
    await page.getByRole('button', { name: '寄往外地的磁带' }).click()
    await page.getByRole('button', { name: '装入空白磁带' }).click()
    await page.getByRole('button', { name: /菜刀剁馅/ }).waitFor()
    assert.deepEqual(errors, [])
    console.log('Offline assets and street menu OK')
  } finally {
    await browser.close()
  }
})()
