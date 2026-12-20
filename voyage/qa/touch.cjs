// Run against a served voyage build. Chromium supplies real pointer capture transitions.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')

async function main() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  try {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
      reducedMotion: 'reduce',
    })
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto(new URL('#drill', process.env.BASE_URL || 'http://127.0.0.1:4581/').href)
    const cdp = await page.context().newCDPSession(page)
    const touch = (type, ...points) =>
      cdp.send('Input.dispatchTouchEvent', {
        type,
        touchPoints: points.map(([x, y], id) => ({ x, y, id: id + 1 })),
      })
    const pos = () =>
      page.locator('#stage').evaluate((stage) => {
        const m = new DOMMatrix(getComputedStyle(stage).transform)
        return [m.e, m.f, m.a]
      })
    for (const source of ['blank', 'dot', 'miniature', 'pinch', 'world', 'tablet']) {
      if (source === 'tablet') {
        await page.setViewportSize({ width: 820, height: 1180 })
        await page.waitForTimeout(250)
      }
      const full = source === 'world' || source === 'tablet'
      await page.tap(full ? '[data-do=world]' : '[data-do=center]')
      await page.waitForTimeout(200)
      const [x0, y0, z0] = await pos()
      let x = 122,
        y = 352
      if (source === 'dot' || source === 'miniature') {
        const r = await page.locator('.current .' + source).boundingBox()
        x = r.x + r.width / 2
        y = r.y + r.height / 2
      }
      const pinch = source === 'pinch'
      await touch('touchStart', [x, y], ...(pinch ? [[260, 352]] : []))
      for (let i = 1; i <= 8; i++)
        await touch(
          'touchMove',
          [x + (pinch ? -1 : 1) * i * 12, y + 7 * i],
          ...(pinch ? [[260 + i * 11, 352]] : []),
        )
      await touch('touchEnd')
      await page.waitForTimeout(120)
      const [x1, y1, z1] = await pos()
      if (full || pinch) assert.ok(z1 > z0, source)
      else {
        assert.ok(Math.abs(x1 - x0 - 96) < 1 && Math.abs(y1 - y0 - 56) < 1, source + ' ended early')
        assert.equal(z1, z0)
      }
      assert.equal(await page.locator('dialog[open]').count(), 0)
      console.log(source, [x0, y0, z0], '→', [x1, y1, z1])
    }
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
}
main().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
