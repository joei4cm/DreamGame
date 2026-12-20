import { test } from 'node:test'
import assert from 'node:assert/strict'
import { loadRows } from '../languages/build.mjs'
import { road } from './story.js'
test('every chapter and encounter has translated story text', () => {
  const rows = new Map(loadRows('.').map(([k, ...v]) => [k, v]))
  for (const c of road) {
    for (const key of [c.name, c.weather, ...c.steps.flatMap((q) => [q.name, q.text, q.wrong])]) {
      if (key) assert.equal(rows.get(key)?.length, 4, key)
    }
  }
})
