const { chromium } = require('playwright')
const assert = require('node:assert/strict')

// Use the fixed Xi'an → Beijing arrival to exercise a pickup followed by four events.
async function check() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  try {
    const page = await browser.newPage({
      viewport: { width: 1707, height: 830 },
      reducedMotion: 'no-preference',
    })
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto(new URL('#drill', process.env.BASE_URL || 'http://127.0.0.1:4581/').href)
    await page.waitForSelector('#window.board')
    const click = (op) =>
      page
        .locator('[data-do="' + op + '"]:visible')
        .first()
        .click()
    const size = await page.locator('#stage').boundingBox()
    assert.ok(size.width > 1150)
    const missed = await page.locator('.marker').evaluateAll((markers) =>
      markers
        .filter((marker) => {
          const rect = marker.getBoundingClientRect()
          return (
            document
              .elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2)
              ?.closest('.marker') !== marker
          )
        })
        .map((el) => el.dataset.city),
    )
    assert.deepEqual(missed, [])
    await click('pack-0')
    assert.equal(await page.locator('.empty-slot').count(), 6)
    await click('close')
    await page.evaluate(() => {
      window.arrival = []
      new MutationObserver((records) => {
        for (const record of records)
          for (const el of record.addedNodes) {
            if (el.matches?.('.harvest,.dispatch')) window.arrival.push(el.className)
          }
      }).observe(document.body, { childList: true, subtree: true })
    })
    await click('end')
    await page.waitForFunction(() => window.arrival.includes('dispatch'))
    assert.deepEqual(await page.evaluate(() => window.arrival), ['harvest', 'dispatch'])
    await click('pack-0')
    assert.equal(await page.locator('.sleeves button').count(), 1)
    await click('kept-0-0')
    assert.match(await page.locator('.country').innerText(), /北京/)
    await click('returnpack-0')
    assert.equal(await page.locator('.empty-slot').count(), 5)
    assert.deepEqual(errors, [])
    console.log('Desktop map, event order and collection passed')
  } finally {
    await browser.close()
  }
}
check().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
