// Usage: node tools/profile.cjs path/to/old/dist dist
// Compare two production bundles with identical game time, inputs and viewport.
// A pixel read is deliberately synchronous. This measures completed work,
// including the fence, not the pipelined frame rate of a physical phone.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const roots = process.argv.slice(2).map((s) => path.resolve(s));
assert.equal(roots.length, 2, 'Pass baseline and candidate build directories');
const lang = process.env.LANG_GAME || 'zh';
const size = process.env.DESKTOP ? [1280, 720, 1] : [390, 844, 1.5];

function setup() {
  let seed = 737;
  Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let frame,
    time = 0,
    draws = 0,
    edits = 0;
  window.requestAnimationFrame = (callback) => {
    frame = callback;
  };
  for (const method of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced']) {
    const proto = WebGL2RenderingContext.prototype,
      original = proto[method];
    proto[method] = function (...args) {
      draws++;
      return original.apply(this, args);
    };
  }
  window.ready = () => {
    const canvas = document.getElementById('gameCanvas'),
      hud = document.getElementById('hudRoot');
    const gl = canvas.getContext('webgl2'),
      pixel = new Uint8Array(4);
    const observer = new MutationObserver((records) => (edits += records.length));
    observer.observe(hud, { subtree: true, childList: true, characterData: true });
    document.getElementById('btnStartNew').click();
    // First tick always falls above the simulation's 50ms clamp, regardless of page load time.
    time = performance.now() + 100;
    window.step = async (capture) => {
      edits = draws = 0;
      const start = performance.now();
      frame((time += 1000 / 60));
      await Promise.resolve();
      await Promise.resolve();
      void hud.offsetWidth;
      const submit = performance.now();
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      const end = performance.now();
      if (gl.getError() !== gl.NO_ERROR || gl.isContextLost()) throw Error('WebGL error');
      return {
        submit: submit - start,
        ms: end - start,
        draws,
        edits,
        width: canvas.width,
        height: canvas.height,
        labels: hud.innerText,
        picture: capture ? canvas.toDataURL() : null,
      };
    };
  };
}

async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM,
    args: process.env.SOFTWARE ? ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] : [],
  });
  try {
    const [width, height, dpr] = size;
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: dpr,
      hasTouch: !process.env.DESKTOP,
    });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    await page.addInitScript(setup);
    await page.route('**/*', (route) => {
      const u = new URL(route.request().url());
      if (u.origin !== 'http://127.0.0.1:8765') return route.abort();
      if (u.pathname === '/')
        return route.fulfill({
          contentType: 'text/html',
          body: [0, 1]
            .map(
              (n) =>
                `<iframe width="${width}" height="${height}" src="/${n}/index.html?lang=${lang}"></iframe>`,
            )
            .join(''),
        });
      const [, id, ...rest] = u.pathname.split('/');
      if (!roots[id] || !rest.length) return route.fulfill({ status: 204 });
      const file = path.resolve(roots[id], ...rest);
      if (!file.startsWith(roots[id] + path.sep)) return route.abort();
      return route.fulfill({ path: file });
    });
    await page.goto('http://127.0.0.1:8765/');
    const results = await page.evaluate(
      async ({ width, height, dpr }) => {
        const windows = [frames[0], frames[1]];
        const rows = [];
        for (const w of windows) w.ready();
        const median = (a) => a.toSorted((x, y) => x - y)[a.length >> 1];
        const stats = (points, field) => median(points.map((p) => p[field]));
        const tick = async (i, capture = false) => {
          const pair = [];
          for (const j of i % 2 ? [0, 1] : [1, 0]) pair[j] = await windows[j].step(capture);
          if (pair[0].labels !== pair[1].labels) throw Error('HUD mismatch');
          if (pair.some((p) => p.width !== Math.floor(width * dpr) || p.height !== Math.floor(height * dpr)))
            throw Error('Resolution changed');
          return pair;
        };
        for (let i = 0; i < 6; i++) await tick(i);
        for (const action of ['camp', 'walk', 'turn']) {
          const key = action === 'walk' ? 'w' : action === 'turn' ? 'q' : '';
          if (key) for (const w of windows) w.dispatchEvent(new w.KeyboardEvent('keydown', { key }));
          const pairs = [];
          for (let i = 0; i < 16; i++) pairs.push(await tick(i, i === 15));
          if (key) for (const w of windows) w.dispatchEvent(new w.KeyboardEvent('keyup', { key }));
          const pixels = await Promise.all(
            pairs.at(-1).map(async (p) => {
              const img = new Image();
              img.src = p.picture;
              await img.decode();
              const c = document.createElement('canvas');
              c.width = img.width;
              c.height = img.height;
              const ctx = c.getContext('2d');
              ctx.drawImage(img, 0, 0);
              return ctx.getImageData(0, 0, c.width, c.height).data;
            }),
          );
          let sum = 0,
            max = 0;
          for (let i = 0; i < pixels[0].length; i++) {
            const diff = Math.abs(pixels[0][i] - pixels[1][i]);
            sum += diff * diff;
            max = Math.max(max, diff);
          }
          const values = windows.map((_, j) => {
            const pts = pairs.map((pair) => pair[j]);
            return {
              medianMs: stats(pts, 'ms'),
              submitMs: stats(pts, 'submit'),
              draws: stats(pts, 'draws'),
              edits: pts.reduce((s, p) => s + p.edits, 0),
            };
          });
          rows.push({
            action,
            before: values[0],
            after: values[1],
            medianRatio: median(pairs.map(([a, b]) => b.ms / a.ms)),
            faster: pairs.filter(([a, b]) => b.ms < a.ms).length,
            rmse: Math.sqrt(sum / pixels[0].length),
            max,
          });
        }
        return rows;
      },
      { width, height, dpr },
    );
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ size, lang, results }, null, 2));
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
