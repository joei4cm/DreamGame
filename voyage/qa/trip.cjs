const { chromium } = require('playwright')
const assert = require('node:assert/strict')
async function check() {
  const { create, active, total } = await import('../rules.js')
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  try {
    const page = await browser.newPage({
      viewport: { width: 1366, height: 820 },
      reducedMotion: 'no-preference',
    })
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    const url = process.env.BASE_URL || 'http://127.0.0.1:4581/'
    await page.goto(url)
    const click = (op) =>
      page
        .locator('[data-do="' + op + '"]:visible')
        .first()
        .click()
    await click('solo')
    assert.equal(await page.inputValue('#quota'), '6')
    await page.selectOption('#quota', '10')
    await click('solo-start')
    const key = 'voyage.journal.2'
    const read = () => page.evaluate((k) => JSON.parse(localStorage[k]).game, key)
    assert.equal((await read()).quota, 10)
    await page.evaluate(() => {
      window.transitions = []
      new MutationObserver((list) =>
        list.forEach((r) =>
          r.addedNodes.forEach((n) => {
            if (n.matches?.('.table-show')) window.transitions.push(n.className)
          }),
        ),
      ).observe(document.body, { subtree: true, childList: true })
    })
    await click('roll')
    await page.waitForSelector('.throwing', { state: 'detached' })
    assert.ok((await page.evaluate(() => window.transitions)).includes('table-show throwing'))
    const g = create(1, { quota: 10 }, () => 0.4)
    const p = active(g)
    assert.equal(p.home, 33)
    g.step = 'move'
    p.hand.fill(3)
    g.bank.fill(17)
    g.storm = [34]
    const resume = async () => {
      await page.evaluate(
        ([k, game]) => {
          localStorage[k] = JSON.stringify({ game, seats: [{ name: '我', ai: false }] })
        },
        [key, g],
      )
      await page.reload()
      await click('resume')
    }
    await resume()
    const choose = async (id) => {
      await page.locator('.marker[data-city="' + id + '"]').click()
      await click('routes-' + id)
      assert.ok((await page.locator('.option-row').count()) >= 2)
    }
    await page.evaluate(() => {
      window.snaps = 0
      new MutationObserver((records) => {
        for (const r of records)
          if (r.target.matches('.photo-stage.snapped') && !r.oldValue?.includes('snapped'))
            window.snaps++
      }).observe(document.body, {
        subtree: true,
        attributes: true,
        attributeOldValue: true,
        attributeFilter: ['class'],
      })
    })
    await choose(43)
    await click('depart-43-1')
    await page.waitForSelector('#ticket [data-do=end]')
    const after = active(await read())
    assert.equal(after.at, 43)
    assert.equal(total(after.hand), 12)
    assert.equal(await page.evaluate(() => window.snaps), 2)
    await click('photos')
    assert.equal(await page.locator('.contact-sheet canvas').count(), 2)
    await click('print-0')
    await page.waitForSelector('[data-do=replay]:enabled')
    const image = () => page.locator('.print-view canvas').evaluate((c) => c.toDataURL())
    const original = await image()
    await click('star')
    await click('replay')
    const [download] = await Promise.all([page.waitForEvent('download'), click('download')])
    assert.match(download.suggestedFilename(), /^北海道-\d+\.png$/)
    assert.equal((await image()) === original, true)
    await page.reload()
    await click('photos')
    await click('stars')
    assert.equal(await page.locator('.contact-sheet button').count(), 1)
    assert.equal(await page.locator('.contact-sheet span').textContent(), '北海道')
    await resume()
    await choose(15)
    await page.locator('[data-do="depart-15-1"]').evaluate((button) => {
      button.click()
      document.querySelector('[data-do=halt]').click()
    })
    await page.waitForSelector('#ticket [data-do=end]')
    assert.equal(active(await read()).at, 20)
    await page.setViewportSize({ width: 375, height: 667 })
    await click('pack-0')
    assert.equal(await page.locator('.empty-slot').count(), 10)
    await click('close')
    assert.ok(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <= innerWidth &&
          document.documentElement.scrollHeight <= innerHeight,
      ),
    )
    assert.deepEqual(errors, [])
    console.log(
      'Roll, goal, map, transfers, storm fare, arrival photos, replay, PNG, favorites, early stop and mobile pack passed',
    )
  } finally {
    await browser.close()
  }
}
check().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
