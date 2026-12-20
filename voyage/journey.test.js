import test from 'node:test'
import assert from 'node:assert/strict'
import { create, act } from './rules.js'
import { arrivalFrame, decodeFilm, encodeFilm, itinerary } from './journey.js'
import { negative } from './photos.js'
import { timeline } from './reel.js'
import { snapshot } from './room.js'

test('一次移动只记录一次，六人合影同步，停留者不产生虚假路线', () => {
  const game = create(6)
  const seats = game.players.map(() => ({ name: '朋友', online: true }))
  const state = (id) => structuredClone(snapshot({ game, limit: 6, seats, version: 1 }, id).game)
  game.players.forEach((p) => (p.at = p.id ? 4 : 5))
  game.step = 'move'
  game.players[0].hand.fill(3)
  const before = state(0)
  assert.ok(act(game, { type: 'move', to: 4 }))
  const shot = negative(before, state(0), seats, 0)
  assert.equal(shot.photo.guests, 62)
  for (let i = 1; i < 6; i++) {
    assert.deepEqual(negative(before, state(i), seats, i), shot)
    const m = itinerary(game.trail, i)
    assert.equal(m.shots.length, 1)
    assert.equal(m.route.length, 0)
    assert.equal(m.start, 4)
    assert.deepEqual(decodeFilm(encodeFilm(m)), m)
  }
  assert.ok(act(game, { type: 'move', to: 3 }))
  assert.equal(game.trail.length, 2)
  assert.equal(itinerary(game.trail, 5).shots.length, 1)
  assert.ok(!act(game, { type: 'move', to: 37 }))
  assert.equal(game.trail.length, 2)
  assert.equal(itinerary(game.trail, 0).shots[0].guests, 62)
})

test('长局与联机重连保留整段路线，分享只携带所在画面和公开行程', () => {
  const g = create(2)
  const p = g.players[0]
  p.at = 5
  g.players[1].at = 25
  for (let i = 0; i < 150; i++) {
    g.round = i + 1
    const next = i % 2 ? 5 : 4
    arrivalFrame(g, p, next, 1700000000000)
    p.at = next
  }
  const m = itinerary(JSON.parse(JSON.stringify(g)).trail, 0)
  assert.equal(m.route.length, 150)
  assert.equal(m.places, 2)
  assert.deepEqual(decodeFilm(encodeFilm(m)), m)
  assert.equal(timeline(m).scenes.length, 152)
  assert.equal(timeline(m).duration, 427)
  assert.equal(decodeFilm(encodeFilm(m).slice(0, -1)), undefined)
  assert.equal(decodeFilm('1.6.' + 'A'.repeat(16)), undefined)
  assert.equal(decodeFilm('1.0.' + 'A'.repeat(16)), undefined)
  assert.equal(decodeFilm('1.0.' + 'A'.repeat(66000)), undefined)
})
