import test from 'node:test'
import { strict as assert } from 'node:assert'
import { createGame, actions, apply, hidden, ai, GOODS, DOCK, REPAIR } from './rules.js'

const game = (options = {}) => createGame({ count: 3, seed: 1234, ...options })
function take(g, ...steps) {
  for (const id of steps) assert.ok(apply(g, id), g.phase + ' did not offer ' + id)
}
function deny(g, id, seat = g.turn) {
  const before = structuredClone(g)
  assert.equal(apply(g, id, seat), false)
  assert.deepEqual(g, before)
}
function sail(count = 3, variant = false) {
  const g = game({ count, variant })
  take(g, 'bid:1', ...Array(count - 1).fill('pass'), 'skip', 'load:3', 'start:2:3:4')
  return g
}
function leg(g, number, positions) {
  g.turn = g.master
  g.phase = 'roll'
  g.leg = number
  g.rng = 1
  g.boats.forEach((b, i) => (b.pos = positions[i]))
  return g
}

test('初始设置 · 只混合每种三股，牌库守恒，暗牌隔离', () => {
  for (const count of [3, 4, 5]) {
    for (let seed = 0; seed < 16; seed++) {
      const g = game({ count, seed, first: 2 })
      assert.equal(g.turn, 2)
      for (const i of [0, 1, 2, 3]) {
        assert.ok(g.stock[i] >= 2)
        assert.equal(
          g.players.reduce((s, p) => s + p.shares[i], g.stock[i]),
          5,
        )
      }
      for (const [i, p] of g.players.entries()) {
        assert.equal(p.cash, 30)
        assert.equal(p.workers, count === 3 ? 4 : 3)
        const v = hidden(g, i)
        assert.ok(!('rng' in v))
        assert.deepEqual(v.players[i].shares, p.shares)
        assert.equal(v.players[(i + 1) % count].shares, null)
        assert.equal(v.players[(i + 1) % count].loans, null)
        if (i !== g.turn) assert.deepEqual(v.actions, [])
        v.players[i].cash = 999
        assert.equal(p.cash, 30)
      }
    }
  }
  assert.throws(() => game({ count: 2 }))
  assert.throws(() => game({ count: 6 }))
})
test('轮转竞价 · 可贷额度、被动抵押与非法动作回滚', () => {
  const g = game()
  deny(g, 'bid:55')
  deny(g, 'bid:1', 1)
  deny(g, { id: 'bid:-1', amount: -1 })
  take(g, { id: 'bid:54', amount: 1 })
  deny(g, 'bid:54')
  take(g, 'pass', 'pass')
  assert.equal(g.master, 0)
  const p = g.players[0]
  assert.equal(p.cash, 0)
  assert.equal(p.loanCount, 2)
  assert.equal(p.shareCount, 0)
  assert.deepEqual(
    actions(g).map((a) => a.id),
    ['skip'],
  )
  take(g, 'skip', 'load:3')
  deny(g, 'start:6:2:1')
  deny(g, 'start:5:5:0')
  take(g, 'start:5:4:0')
  assert.ok(actions(g).find((a) => a.id === 'boat:0').stowaway)
  take(g, 'boat:0')
  assert.equal(p.cash, 0)
  assert.deepEqual(g.boats[0].crew, [0])
})
test('贷款可指定股票、赎回成本与船长一股限购', () => {
  const g = game()
  const p = g.players[0],
    i = p.shares.findIndex(Boolean)
  take(g, 'mortgage:' + i)
  assert.equal(p.cash, 42)
  assert.equal(p.loans[i], 1)
  const other = hidden(g, 1)
  assert.equal(other.players[0].loans, null)
  assert.ok(!JSON.stringify(other.log).includes(GOODS[i].name))
  take(g, 'redeem:' + i, 'bid:3', 'pass', 'pass', 'buy:3')
  assert.equal(p.cash, 19)
  assert.equal(p.shareCount, 3)
  deny(g, 'buy:3')
})
test('三人多派一轮，船员逐格付费，跳过不补派，占用位置不可再用', () => {
  const g = sail()
  take(g, 'boat:0', 'boat:0', 'insurance')
  assert.equal(g.phase, 'place')
  assert.equal(g.players[2].cash, 40)
  assert.equal(g.players[0].cash, 29 - GOODS[0].fees[0])
  assert.equal(g.players[1].cash, 30 - GOODS[0].fees[1])
  deny(g, 'insurance')
  take(g, 'boat:0')
  deny(g, 'boat:0')
  take(g, 'skip', 'dock:2')
  assert.equal(g.phase, 'roll')
  assert.equal(g.turn, g.master)
  take(g, 'roll')
  assert.equal(g.leg, 2)
  deny(g, 'dock:2')
  take(g, 'skip', 'skip', 'skip')
  assert.equal(g.phase, 'roll')
  const four = sail(4)
  take(four, 'skip', 'skip', 'skip', 'skip')
  assert.equal(four.phase, 'roll')
})
test('第二航段停在 13，海盗可依序登船并递补，超过 13 直接靠岸', () => {
  const g = leg(sail(), 2, [11, 10, 12]) // Seed 1 gives 2,3,4.
  g.pirates = [2, 1]
  take(g, 'roll')
  assert.deepEqual(g.dice, [2, 3, 4])
  assert.equal(g.turn, 2)
  assert.equal(g.boats[2].dock, 0)
  deny(g, 'board:2')
  take(g, 'board:0')
  assert.equal(g.turn, 1)
  take(g, 'skip')
  assert.deepEqual(g.pirates, [1, null])
  assert.deepEqual(g.boats[0].crew, [2])
  assert.equal(g.phase, 'place')
  assert.equal(g.turn, g.master)
  deny(g, 'dock:0')
  deny(g, 'boat:2')
  take(g, 'pirate')
  assert.deepEqual(g.pirates, [1, 0])
})
test('默认满船不能挤，变体后登船者不得挤下海盗船长', () => {
  for (const variant of [false, true]) {
    const g = leg(sail(3, variant), 2, [11, 0, 0])
    g.boats[0].crew = [1, 2, 2]
    g.pirates = [0, 2]
    take(g, 'roll')
    if (!variant) {
      assert.equal(g.phase, 'place')
      continue
    }
    take(g, 'board:0:1')
    deny(g, 'board:0:1')
    take(g, 'board:0:0')
    assert.deepEqual(g.boats[0].crew, [2, 0, 2])
    assert.deepEqual(g.pirates, [null, null])
  }
})
test('小领航先行，大领航可分两船，恰好 13 进港且不受海盗影响', () => {
  const g = sail(4)
  g.leg = 3
  g.placement = 8
  g.pilots = [3, 2]
  g.pirates = [0, 1]
  g.boats[0].pos = 12
  g.boats[1].pos = 12
  take(g, 'skip', 'skip', 'skip', 'skip')
  assert.equal(g.phase, 'pilot')
  assert.equal(g.turn, 3)
  deny(g, 'pilotMove:2:0:0')
  take(g, 'pilotMove:1:0:0')
  assert.equal(g.boats[0].dock, 0)
  assert.equal(g.turn, 2)
  deny(g, 'pilotMove:-1:0:0')
  take(g, 'pilotMove:0:1:-1')
  assert.equal(g.boats[1].dock, 1)
  assert.equal(g.boats[2].pos, 3)
  assert.equal(g.phase, 'roll')
  take(g, 'roll')
  assert.deepEqual(g.dice.slice(0, 2), [0, 0])
})
test('末段多船遭劫，海盗平分，分流后不重复领船员薪水', () => {
  const g = leg(sail(), 3, [11, 10, 1])
  g.pirates = [0, 2]
  g.boats[0].crew = [2, 1]
  g.boats[1].crew = [1, 1]
  const balances = g.players.map((p) => p.cash)
  take(g, 'roll')
  assert.equal(g.phase, 'plunder')
  assert.equal(g.turn, 0)
  assert.deepEqual(g.boats[0].crew, [])
  assert.equal(g.boats[2].repair, 0)
  const split = (GOODS[0].pay + GOODS[1].pay) / 2
  assert.equal(g.players[0].cash, balances[0] + split)
  take(g, 'send:0', 'send:1', 'pay')
  assert.deepEqual(
    g.players.map((p) => p.cash),
    [balances[0] + split, balances[1], balances[2] + split],
  )
  assert.deepEqual(g.prices, [5, 0, 0, 0])
  assert.equal(g.round, 2)
  assert.equal(g.turn, 0)
})
test('未遇海盗，终段恰好 13 进港；工人重复登船按人均分', () => {
  const g = leg(sail(), 3, [11, 12, 0])
  g.boats[0].crew = [2, 2, 1]
  g.dock = [1, 1, null]
  g.repair = [0, null, null]
  const before = g.players.map((p) => p.cash)
  take(g, 'roll', 'pay')
  const earnings = [REPAIR[0].pay, GOODS[0].pay / 3 + DOCK[0].pay + DOCK[1].pay, (GOODS[0].pay * 2) / 3]
  assert.deepEqual(g.ledger, earnings)
  assert.deepEqual(
    g.players.map((p, i) => p.cash - before[i]),
    earnings,
  )
  assert.deepEqual(g.prices, [5, 5, 0, 0])
})
test('保险需承担全部修理费，强制借款后仍不足由银行代付', () => {
  const g = leg(sail(), 3, [0, 0, 0])
  g.insurer = 0
  g.repair = [2, null, 1]
  g.players[0].cash = 1
  take(g, 'roll', 'pay')
  assert.equal(g.players[0].cash, 0)
  assert.equal(g.players[0].loanCount, 2)
  assert.equal(g.players[1].cash, 30 + REPAIR[2].pay)
  assert.equal(g.players[2].cash, 30 + REPAIR[0].pay)
  assert.ok(g.log.some((s) => s.includes('代付')))
})
test('末轮结算后允许赎回，仍抵押的股票不计市价且每股扣 15', () => {
  const g = leg(sail(), 3, [11, 0, 0])
  g.prices = [20, 0, 0, 0]
  for (let i = 0; i < 2; i++)
    Object.assign(g.players[i], {
      shares: [1, 0, 0, 0],
      loans: [1, 0, 0, 0],
      shareCount: 1,
      loanCount: 1,
      cash: 15,
    })
  take(g, 'roll', 'pay')
  assert.equal(g.phase, 'redeem')
  take(g, 'redeem:0', 'skip')
  assert.equal(g.phase, 'end')
  assert.equal(g.players[0].score, 60)
  assert.equal(g.players[1].score, 30)
  assert.deepEqual(hidden(g, 1).players[0].shares, [2, 0, 0, 0])
  deny(g, 'roll')
})
test('完整电脑对局 · 3–5 人、轮换首家、股票守恒和信息隔离', () => {
  for (const count of [3, 4, 5])
    for (const seed of [12, 74, 113, 9001]) {
      const g = game({ count, seed, variant: seed % 2, first: seed % count })
      while (g.phase !== 'end' && g.seq < 800) {
        const proposed = ai(g)
        assert.deepEqual(ai(hidden(g, g.turn)), proposed)
        assert.ok(apply(g, proposed))
        assert.ok(g.players.every((p) => Number.isInteger(p.cash) && p.cash >= 0 && p.workers >= 0))
        const occupied = [
          ...g.pirates,
          ...g.pilots,
          g.insurer,
          ...g.dock,
          ...g.repair,
          ...g.boats.flatMap((b) => b.crew),
        ]
        for (const [seat, p] of g.players.entries()) {
          assert.equal(p.workers + occupied.filter((i) => i === seat).length, count === 3 ? 4 : 3)
          assert.equal(
            p.shareCount,
            p.shares.reduce((a, b) => a + b, 0),
          )
          assert.equal(
            p.loanCount,
            p.loans.reduce((a, b) => a + b, 0),
          )
        }
        for (let i = 0; i < 4; i++)
          assert.equal(g.stock[i] + g.players.reduce((n, p) => n + p.shares[i] + p.loans[i], 0), 5)
      }
      assert.equal(g.phase, 'end')
      assert.ok(g.prices.includes(30))
      assert.ok(g.winners.length)
      assert.deepEqual(actions(g), [])
    }
})
test('同次到港无海盗时，13 与越线按船序进入空港', () => {
  const g = leg(sail(), 3, [11, 12, 9])
  take(g, 'roll')
  assert.deepEqual(
    g.boats.map((b) => b.dock),
    [0, 1, 2],
  )
})
test('海盗船长离开即时递补，挤下的工人、遇劫船员与终局工人归队', () => {
  const g = leg(sail(3, true), 2, [11, 0, 0])
  g.boats[0].crew = [1, 1, 2]
  g.pirates = [0, 2]
  g.players[1].workers = 2
  take(g, 'roll', 'board:0:0')
  assert.deepEqual(g.pirates, [2, null])
  assert.equal(g.players[1].workers, 3)
  deny(g, 'board:0:0')
  take(g, 'skip')
  leg(g, 3, [11, 12, 0])
  g.prices[1] = 20
  take(g, 'roll')
  assert.equal(g.players[1].workers, 4)
  take(g, 'send:0', 'pay')
  assert.equal(g.phase, 'end')
  assert.ok(g.players.every((p) => p.workers === 4))
  assert.ok(g.boats.every((b) => b.crew.length === 0))
  assert.deepEqual(g.pirates, [null, null])
})
test('修船工收入已有保障，电脑不重复计入保险净收益', () => {
  const g = leg(sail(), 3, [2, 3, 4])
  g.phase = 'place'
  g.repair = [0, 0, 0]
  assert.notEqual(ai(g).id, 'insurance')
})
test('末段有海盗，领航员保护 12 上的船员并绕开劫船', () => {
  const g = leg(sail(), 3, [12, 3, 4])
  g.phase = 'pilot'
  g.pirates = [2, null]
  g.boats[0].crew = [0, 0]
  assert.equal(ai(g).id, 'pilotMove:1:0:0')
})
