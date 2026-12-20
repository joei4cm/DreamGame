// Flat topped hexagons. Integer lattice coordinates share vertices exactly.
export const lands = ['森林', '牧场', '麦田', '丘陵', '山地', '铜矿']
export const goods = ['木材', '羊毛', '粮食', '石头', '铁矿']
export const tiles = [],
  nodes = [],
  edges = []
const lattice = new Map()
const rows = [
  [
    [2, 11],
    [0, 6],
    [4, 3],
  ],
  [
    [3, 4],
    [1, 9],
    [4, 10],
    [2, 8],
  ],
  [
    [0, 5],
    [2, 8],
    [3, 12],
  ],
  [
    [4, 6],
    [5, 3],
    [1, 5],
  ],
  [
    [2, 10],
    [0, 4],
    [4, 9],
  ],
  [
    [1, 8],
    [3, 11],
    [2, 6],
    [0, 2],
  ],
  [
    [4, 5],
    [1, 10],
    [3, 9],
  ],
]
for (const [col, row] of rows.entries())
  for (const [j, [type, num]] of row.entries()) {
    const u = (col - 3) * 3,
      v = Math.abs(col - 3) - 2 * (row.length - 1 - j)
    const t = { id: tiles.length, x: u / 2, z: (v * Math.sqrt(3)) / 2, type, num, vs: [] }
    tiles.push(t)
    for (const [dx, dz] of [
      [2, 0],
      [1, 1],
      [-1, 1],
      [-2, 0],
      [-1, -1],
      [1, -1],
    ]) {
      const key = [u + dx, v + dz].join(',')
      if (!lattice.has(key)) {
        lattice.set(key, nodes.length)
        nodes.push({
          id: nodes.length,
          x: (u + dx) / 2,
          z: ((v + dz) * Math.sqrt(3)) / 2,
          ts: [],
          es: [],
          ns: [],
        })
      }
      const id = lattice.get(key)
      nodes[id].ts.push(t.id)
      t.vs.push(id)
    }
    for (const [i, a] of t.vs.entries()) {
      const b = t.vs[(i + 1) % 6]
      if (nodes[a].ns.includes(b)) continue
      const id = edges.length
      edges.push({ id, a, b, x: (nodes[a].x + nodes[b].x) / 2, z: (nodes[a].z + nodes[b].z) / 2 })
      nodes[a].es.push(id)
      nodes[b].es.push(id)
      nodes[a].ns.push(b)
      nodes[b].ns.push(a)
    }
  }
const rim = edges.filter(({ a, b }) => nodes[a].ts.filter((i) => nodes[b].ts.includes(i)).length === 1)
const south = rim.filter((e) => e.z > 0 && Math.abs(e.x) < 4).sort((a, b) => a.x - b.x)
for (const i of [...new Set(south.flatMap((e) => [e.a, e.b]))]
  .sort((a, b) => nodes[a].x - nodes[b].x)
  .slice(0, 11))
  nodes[i].holy = true
export const ports = []
for (const [x, z, kind] of [
  [-5, 1.7, 3],
  [-5, -1, -1],
  [-3.5, -4, 1],
  [-1.5, -3.6, -1],
  [0.7, -4.4, 4],
  [3, -4, 0],
  [5, -1, -1],
  [5, 1.7, 2],
]) {
  const dist = (e) => (e.x - x) ** 2 + (e.z - z) ** 2
  const e = rim
    .filter((e) => [nodes[e.a], nodes[e.b]].every((n) => n.port == null && !n.holy))
    .sort((a, b) => dist(a) - dist(b))[0]
  nodes[e.a].port = nodes[e.b].port = kind
  ports.push({ ...e, kind })
}
