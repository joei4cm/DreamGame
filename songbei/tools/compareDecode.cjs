// Optional local benchmark. Requires Playwright and Chromium.
const { chromium } = require('playwright')
;(async () => {
  const d = require('node:url').pathToFileURL(require('node:path').join(__dirname, '..')).href
  const { decodeBytes } = await import(d + '/bytes.js')
  const faces = (await import(d + '/faceStreams.js')).default
  const clothes = (await import(d + '/scanData.js')).default
  const hands = (await import(d + '/actingMesh.js')).palms
  const packs = [
    ...Object.values(faces).map((a) => a[3]),
    ...clothes.flatMap((a) => a.slice(1).map((v) => v[1])),
    hands,
  ]
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  try {
    const p = await b.newPage()
    await p.addScriptTag({ content: decodeBytes.toString() })
    console.log(
      await p.evaluate((data) => {
        const old = (s) => Uint8Array.from(atob(s), (x) => x.charCodeAt(0))
        const native = Uint8Array.fromBase64
        let bytes = 0
        for (const v of data) {
          const baseline = old(v)
          bytes += baseline.length
          const actual = decodeBytes(v)
          Uint8Array.fromBase64 = undefined
          const fallback = decodeBytes(v)
          Uint8Array.fromBase64 = native
          for (const a of [actual, fallback])
            if (a.length !== baseline.length || !a.every((n, i) => n === baseline[i]))
              throw Error('bytes differ')
        }
        const samples = [[], [], []]
        for (let i = 0; i < 9; i++)
          for (let j = 0; j < 3; j++) {
            const k = (j + i) % 3
            const f = k === 0 ? old : decodeBytes
            Uint8Array.fromBase64 = k === 2 ? undefined : native
            let start = performance.now(),
              total = 0
            for (const v of data) total += f(v).length
            samples[k].push(+(performance.now() - start).toFixed(2))
            if (total !== bytes) throw Error('size differs')
          }
        return {
          agent: navigator.userAgent,
          native: !!native,
          bytes,
          groups: data.length,
          samples,
          median: samples.map((s) => [...s].sort((a, b) => a - b)[4]),
        }
      }, packs),
    )
  } finally {
    await b.close()
  }
})()
