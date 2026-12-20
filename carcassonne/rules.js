// Clockwise edges start at north. Each edge has two pasture ports, clockwise
// from the NW corner. On crossing a seam, the halves exchange places.
// 'cities' names the local city features whose walls border this field.
// These links are not inferred from just being on the same tile.
const city = (sides, shield = false) => ({ type: 'C', sides, shield })
const road = (...sides) => ({ type: 'R', sides })
const river = (...sides) => ({ type: 'W', sides })
const field = (sides, ...cities) => ({ type: 'F', sides, cities })
const abbey = { type: 'M', sides: [] }
const meadow = field([0, 1, 2, 3, 4, 5, 6, 7])
const tee = [road(1), road(2), road(3)]
const bends = [field([5, 6]), field([4, 7], 0)]
const patterns = {
  A: [2, abbey, road(2), meadow],
  B: [4, abbey, meadow],
  C: [1, city([0, 1, 2, 3], true)],
  D: [4, city([0]), road(1, 3), field([2, 7], 0), field([3, 4, 5, 6])],
  E: [5, city([0]), field([2, 3, 4, 5, 6, 7], 0)],
  F: [2, city([0, 2], true), field([2, 3], 0), field([6, 7], 0)],
  G: [1, city([0, 2]), field([2, 3], 0), field([6, 7], 0)],
  H: [3, city([0]), city([2]), field([2, 3, 6, 7], 0, 1)],
  I: [2, city([0]), city([1]), field([4, 5, 6, 7], 0, 1)],
  J: [3, city([0]), road(1, 2), field([2, 5, 6, 7], 0), field([3, 4])],
  K: [3, city([0]), road(2, 3), field([2, 3, 4, 7], 0), field([5, 6])],
  L: [3, city([0]), ...tee, field([2, 7], 0), field([3, 4]), field([5, 6])],
  M: [2, city([0, 1], true), field([4, 5, 6, 7], 0)],
  N: [3, city([0, 1]), field([4, 5, 6, 7], 0)],
  O: [2, city([0, 1], true), road(2, 3), ...bends],
  P: [3, city([0, 1]), road(2, 3), ...bends],
  Q: [1, city([0, 1, 2], true), field([6, 7], 0)],
  R: [3, city([0, 1, 2]), field([6, 7], 0)],
  S: [2, city([0, 1, 2], true), road(3), field([6], 0), field([7], 0)],
  T: [1, city([0, 1, 2]), road(3), field([6], 0), field([7], 0)],
  U: [8, road(0, 2), field([1, 2, 3, 4]), field([5, 6, 7, 0])],
  V: [9, road(2, 3), field([5, 6]), field([7, 0, 1, 2, 3, 4])],
  W: [4, ...tee, field([7, 0, 1, 2]), field([3, 4]), field([5, 6])],
  X: [1, road(0), ...tee, field([7, 0]), field([1, 2]), field([3, 4]), field([5, 6])],
  // Appendix variant. The four-page rules specify the deal, not a manifest
  // of the ten interior tiles. These are the routes used by this edition.
  Spring: [1, river(2), meadow],
  Lake: [1, river(0), meadow],
  River: [2, river(0, 2), field([1, 2, 3, 4]), field([5, 6, 7, 0])],
  RiverCity: [1, river(0, 2), city([1]), field([1, 4], 1), field([5, 6, 7, 0])],
  RiverTowns: [1, river(0, 2), city([1]), city([3]), field([1, 4], 1), field([5, 0], 2)],
  RiverBridge: [1, river(0, 2), road(1, 3), field([1, 2]), field([3, 4]), field([5, 6]), field([7, 0])],
  RiverAbbey: [1, river(0, 2), abbey, road(1), field([1, 2, 3, 4]), field([5, 6, 7, 0])],
  RiverBend: [1, river(0, 1), field([1, 2]), field([3, 4, 5, 6, 7, 0])],
  RiverWall: [1, river(0, 1), city([2]), field([1, 2]), field([3, 6, 7, 0], 1)],
  RiverKeep: [1, river(0, 1), city([2, 3]), field([1, 2]), field([3, 0], 1)],
  RiverRoad: [1, river(0, 1), road(2, 3), field([1, 2]), field([5, 6]), field([3, 4, 7, 0])],
}
export const tileIds = Object.keys(patterns)
const expand = (ids) => ids.flatMap((id) => Array(patterns[id][0]).fill(id))
export const supply = expand(tileIds.filter((id) => id.length === 1))
const rapids = expand(tileIds.filter((id) => id.startsWith('River')))
export const riverTiles = ['Spring', ...rapids, 'Lake']

const faces = {}
for (const [id, [, ...parts]] of Object.entries(patterns)) {
  faces[id] = Array.from({ length: 4 }, (_, r) => {
    const edges = ['F', 'F', 'F', 'F']
    const features = parts.map((part) => {
      const factor = part.type === 'F' ? 2 : 1
      const sides = part.sides.map((i) => (i + factor * r) % (4 * factor))
      if (part.type !== 'F') for (const i of sides) edges[i] = part.type
      return { ...part, sides }
    })
    return { edges: edges.join(''), features }
  })
}
export const shape = (id, r = 0) => faces[id][r & 3]
const key = (x, z) => x + ',' + z
const stepX = [0, 1, 0, -1],
  stepZ = [-1, 0, 1, 0]
const adjacent = (p, side) => key(p.x + stepX[side], p.z + stepZ[side])
const byPlace = (board) => new Map(board.map((t) => [key(t.x, t.z), t]))
const face = (tile) => shape(tile.id, tile.r)
const opposite = (side) => (side + 2) % 4

function matches(board, tile) {
  const edges = face(tile).edges
  let touches = false
  for (let s = 0; s < 4; s++) {
    const near = board.get(adjacent(tile, s))
    if (!near) continue
    if (face(near).edges[opposite(s)] !== edges[s]) return false
    touches = true
  }
  return touches
}

function riverStep(board, tail, id, previousBend) {
  const stream = face(tail).features.find((f) => f.type === 'W')
  const dir = stream?.sides.find((s) => !board.has(adjacent(tail, s)))
  if (dir == null) return []
  const x = tail.x + stepX[dir],
    z = tail.z + stepZ[dir]
  const moves = []
  for (let r = 0; r < 4; r++) {
    const t = { id, x, z, r }
    if (!matches(board, t)) continue
    const out = face(t).features[0].sides.find((s) => s !== opposite(dir))
    const bend = out == null ? 0 : (out - dir + 4) % 4
    if (bend && bend === previousBend) continue
    moves.push({ tile: t, bend })
  }
  return moves
}

// Check the remaining river for a dead end, so that the lake will always fit.
// Only bends branch, with at most 16 routes to try over the entire prelude.
function riverMoves(g, board) {
  const next = (tail, previousBend, i) => {
    if (tail.id === 'Lake') return true
    return riverStep(board, tail, g.deck[i], previousBend).some(({ tile, bend }) => {
      board.set(key(tile.x, tile.z), tile)
      const ok = next(tile, bend, i + 1)
      board.delete(key(tile.x, tile.z))
      return ok
    })
  }
  const choices = []
  for (const { tile, bend } of riverStep(board, g.board.at(-1), g.current, g.bend)) {
    const { x, z, r } = tile
    board.set(key(x, z), tile)
    if (next(tile, bend, 0)) choices.push({ x, z, r })
    board.delete(key(x, z))
  }
  return choices
}

export function placements(g) {
  if (g.over || !g.current) return []
  const board = byPlace(g.board)
  if (g.current.length > 1) return riverMoves(g, board)
  const seen = new Set(board.keys()),
    moves = []
  for (const t of g.board)
    for (let d = 0; d < 4; d++) {
      const k = adjacent(t, d)
      if (seen.has(k)) continue
      seen.add(k)
      const x = t.x + stepX[d],
        z = t.z + stepZ[d]
      for (let r = 0; r < 4; r++) if (matches(board, { id: g.current, x, z, r })) moves.push({ x, z, r })
    }
  return moves
}

function draw(g) {
  while (g.deck.length) {
    g.current = g.deck.shift()
    if (placements(g).length) return
    g.discarded.push(g.current)
  }
  g.current = null
  g.over = true
}

export function newGame(n, river = false, seed = Math.floor(Math.random() * 4294967296)) {
  if (!Number.isInteger(n) || n < 2 || n > 5) throw new RangeError('需要 2 至 5 名玩家')
  let state = seed >>> 0
  const shuffle = (tiles) => {
    for (let i = tiles.length - 1; i > 0; i--) {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0
      const j = Math.floor((state / 4294967296) * (i + 1))
      const held = tiles[i]
      tiles[i] = tiles[j]
      tiles[j] = held
    }
    return tiles
  }
  const deck = supply.slice()
  deck.splice(deck.indexOf('D'), 1)
  shuffle(deck)
  if (river) deck.unshift(...shuffle(rapids.slice()), 'Lake')
  const g = {
    board: [{ id: river ? 'Spring' : 'D', x: 0, z: 0, r: 0 }],
    seed,
    river,
    bend: 0,
    deck,
    discarded: [],
    current: null,
    turn: 0,
    scores: Array(n).fill(0),
    left: Array(n).fill(7),
    over: false,
  }
  draw(g)
  return g
}

// One graph node per feature, not per tile. A road can rejoin itself on
// another branch of the same crossing, and two separate city caps can merge.
function network(tiles) {
  const board = byPlace(tiles)
  const owners = new Map(tiles.map((t) => [t, []]))
  const groups = []
  for (const tile of tiles) {
    const features = face(tile).features
    for (let i = 0; i < features.length; i++) {
      const type = features[i].type
      if (type === 'W' || owners.get(tile)[i]) continue
      const group = { type, tiles: new Set(), people: [], open: 0, shields: 0, segments: 0 }
      if (type === 'C') group.farms = new Set()
      groups.push(group)
      owners.get(tile)[i] = group
      const pending = [[tile, i]]
      while (pending.length) {
        const [t, j] = pending.pop()
        const feature = face(t).features[j]
        group.tiles.add(t)
        group.segments++
        if (feature.shield) group.shields++
        if (t.pawn?.index === j) group.people.push(t)
        if (type === 'M') {
          for (let dx = -1; dx <= 1; dx++)
            for (let dz = -1; dz <= 1; dz++) {
              const around = board.get(key(t.x + dx, t.z + dz))
              if (around) group.tiles.add(around)
              else group.open++
            }
          continue
        }
        for (const port of feature.sides) {
          const side = type === 'F' ? Math.floor(port / 2) : port
          const n = board.get(adjacent(t, side))
          if (!n) {
            group.open++
            continue
          }
          const across = type === 'F' ? (port + 4) % 8 ^ 1 : opposite(port)
          const index = face(n).features.findIndex(
            (part) => part.type === type && part.sides.includes(across),
          )
          if (index < 0) throw new Error('边界连接错误')
          const all = owners.get(n)
          if (all[index]) continue
          all[index] = group
          pending.push([n, index])
        }
      }
    }
  }
  for (const t of tiles) {
    const links = owners.get(t)
    face(t).features.forEach((f, i) => {
      if (f.type === 'F') for (const index of f.cities) links[index].farms.add(links[i])
    })
  }
  return { groups, owners }
}

function legal(g, move) {
  if (
    !move ||
    g.over ||
    !g.current ||
    !Number.isInteger(move.x) ||
    !Number.isInteger(move.z) ||
    !Number.isInteger(move.r) ||
    move.r < 0 ||
    move.r > 3
  )
    return false
  if (g.current.length > 1)
    return placements(g).some(({ x, z, r }) => x === move.x && z === move.z && r === move.r)
  const board = byPlace(g.board)
  return !board.has(key(move.x, move.z)) && matches(board, { ...move, id: g.current })
}
const placed = (g, { x, z, r }) => ({ id: g.current, x, z, r })
export function followers(g, move) {
  if (!g.left[g.turn] || !legal(g, move)) return []
  const t = placed(g, move)
  return network([...g.board, t])
    .owners.get(t)
    .flatMap((f, i) => (f && !f.people.length ? [i] : []))
}

function majority(people) {
  const count = new Map()
  for (const t of people) {
    const p = t.pawn.player
    count.set(p, (count.get(p) ?? 0) + 1)
  }
  const most = Math.max(...count.values())
  return [...count.keys()].filter((p) => count.get(p) === most).sort((a, b) => a - b)
}

const value = (f) => (f.tiles.size + f.shields) * (f.type === 'C' && !f.open && f.segments !== 2 ? 2 : 1)

// The scoring walk is read-only. Confirming a move supplies the optional
// callback that credits players and returns scored followers to their supply.
function scoreGroups(graph, final, award) {
  for (const f of graph.groups) {
    if (f.type !== 'F' && !f.open) award(f.type, f.people, value(f), f.tiles)
  }
  if (!final) return
  for (const f of graph.groups) {
    if (f.type !== 'F' && f.open) award(f.type, f.people, value(f), f.tiles)
  }
  // Original 2000 scoring. Each completed city pays 4 only once to
  // the majority across ALL supplying farms, including disconnected farms.
  for (const f of graph.groups) {
    if (f.type !== 'C' || f.open) continue
    const farmers = [...f.farms].flatMap((farm) => farm.people)
    award('F', farmers, 4, f.tiles)
  }
}
function settle(graph, g = null) {
  const events = []
  function award(type, people, points, tiles) {
    if (!people.length) return
    const players = majority(people)
    events.push({ type, points, players, tiles: [...tiles].map(({ x, z }) => ({ x, z })) })
    if (!g) return
    for (const p of players) g.scores[p] += points
    if (type === 'F') return
    for (const tile of people) {
      g.left[tile.pawn.player]++
      delete tile.pawn
    }
  }
  scoreGroups(graph, g?.over, award)
  return events
}

function connect(g, move, index) {
  const tile = placed(g, move)
  const graph = network([...g.board, tile])
  if (index !== -1) {
    const feature = Number.isInteger(index) && graph.owners.get(tile)[index]
    if (!feature || !g.left[g.turn] || feature.people.length) throw new RangeError('这里不能派遣随从')
    tile.pawn = { player: g.turn, index }
    feature.people.push(tile)
  }
  return { tile, graph }
}

// Preview an already validated position, also on a remote player's public
// snapshot. This neither reveals the draw pile nor includes endgame awards.
export function forecast(g, move, index = -1) {
  return settle(connect(g, move, index).graph)
}

export function play(g, move, index = -1) {
  if (!legal(g, move)) throw new RangeError('这块地无法放在这里')
  const { tile, graph } = connect(g, move, index)
  if (g.current.length > 1) {
    const source = g.board.at(-1)
    const dir = stepX.findIndex((dx, i) => source.x + dx === tile.x && source.z + stepZ[i] === tile.z)
    const out = face(tile).features[0].sides.find((s) => s !== opposite(dir))
    g.bend = out == null ? 0 : (out - dir + 4) % 4
  }
  if (tile.pawn) g.left[g.turn]--
  g.board.push(tile)
  g.turn = (g.turn + 1) % g.left.length
  draw(g)
  return settle(graph, g)
}

// On the final placement score every legal claim against the strongest
// rival. Only the newly constructed graph is touched, never the live board.
function finish(g, graph, tile) {
  const options = [-1]
  if (g.left[g.turn])
    graph.owners.get(tile).forEach((f, i) => {
      if (f && !f.people.length) options.push(i)
    })
  let best = null
  for (const index of options) {
    const f = graph.owners.get(tile)[index]
    if (f) f.people.push({ pawn: { player: g.turn, index } })
    const scores = g.scores.slice()
    scoreGroups(graph, true, (_, people, points) => {
      if (people.length) for (const p of majority(people)) scores[p] += points
    })
    if (f) f.people.pop()
    const points = scores[g.turn]
    const margin = points - Math.max(...scores.filter((_, p) => p !== g.turn))
    if (!best || margin > best.margin || (margin === best.margin && points > best.points))
      best = { margin, points, index }
  }
  return best
}

// Value closed features, remaining openings, threatened majorities, nearby
// cloisters, farm supply, and the opportunity cost of locking a pawn.
export function ai(g) {
  if (g.over) return null
  const seat = g.turn
  const reserve = g.left[seat]
  const cost = g.deck.length < g.left.length ? 0 : reserve <= 1 ? 5 : reserve <= 3 ? 2.7 : 1.4
  let best = null,
    high = -Infinity
  let final = null
  const shapes = new Set()
  for (const move of placements(g)) {
    const t = placed(g, move)
    const signature = key(t.x, t.z) + face(t).edges
    if (shapes.has(signature)) continue
    shapes.add(signature)
    const graph = network([...g.board, t])
    if (!g.deck.length) {
      const end = finish(g, graph, t)
      if (
        !final ||
        end.margin > final.margin ||
        (end.margin === final.margin && end.points > final.points)
      ) {
        best = { ...move, index: end.index }
        final = end
      }
      continue
    }
    let score = 0,
      extra = 0,
      index = -1
    for (const f of graph.groups) {
      if (f.type === 'F' || !f.people.length || !f.tiles.has(t)) continue
      const who = majority(f.people)
      const multiplier = who.includes(seat) ? 1 : -0.83
      score += multiplier * (!f.open ? value(f) + cost : f.type === 'C' ? 1.8 : 1)
    }
    if (reserve)
      graph.owners.get(t).forEach((f, i) => {
        if (!f || f.people.length) return
        let gain = 0
        if (f.type === 'F') {
          gain = -cost * 1.7
          for (const city of graph.groups) {
            if (city.type !== 'C' || !city.farms.has(f)) continue
            const counts = g.scores.map(() => 0)
            for (const farm of city.farms) for (const p of farm.people) counts[p.pawn.player]++
            const max = Math.max(...counts)
            const closes =
              city.open === 0 ? 4 : g.deck.length < g.left.length ? 0 : 1.9 / Math.max(1, city.open)
            if (!max || counts[seat] === max - 1) gain += closes
            else if (counts[seat] === max && counts.filter((n) => n === max).length > 1)
              gain += closes * 0.8
          }
        } else {
          gain = value(f)
          if (f.open) {
            gain -= cost
            if (cost) gain += f.type === 'M' ? 2.4 : f.type === 'C' ? 3.7 / f.open : 1.45 / f.open
          }
        }
        if (gain > extra) {
          extra = gain
          index = i
        }
      })
    score += extra
    if (score > high) {
      high = score
      best = { ...move, index }
    }
  }
  return best
}
