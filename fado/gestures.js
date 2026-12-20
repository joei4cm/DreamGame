import { choices, active, title, price, fame } from './rules.js'
import { shades, instruments, tuning } from './balance.js'

// The table exposes the same legal packets as the accessible action list.
// A selected party consists of physical seat indices, even for equal colours.
export function layout(g) {
  const p = active(g),
    actions = choices(g).map((o) => o.action)
  const kind =
    g.phase === 'action' && g.destination < 2
      ? 'market'
      : g.phase === 'action' && g.destination < 4
        ? 'guests'
        : 'town'
  const pieces = [],
    targets = []
  if (kind === 'town') {
    for (let j = 0; j < 3; j++) {
      const from = g.board.findIndex((row) =>
        row.some((m) => m?.owner === p.id && m.role === 'worker' && m.id === j),
      )
      pieces.push({
        key: 'w' + j,
        id: j,
        from,
        enabled: g.phase === 'source' ? from >= 0 : g.phase === 'place' && (p.turns >= 3 || from < 0),
        label: from < 0 ? '待命 ' + (j + 1) : title(from),
      })
    }
    for (const i of [0, 1, 4, 7 + p.id, 2, 3, 5, 6]) targets.push({ id: i, label: title(i) })
  } else if (kind === 'market') {
    for (const t of [g.destination, g.destination + 1]) {
      g.market[t].forEach((m, j) => {
        const action = actions.find((a) => a[0] === 'hire' && a[1] === t && a[2] === j)
        pieces.push({
          key: 'm' + t + '-' + j,
          id: j,
          type: t,
          action,
          enabled: !!action,
          label: m.name,
          cost: price(m),
          fame: fame(m),
          symbol: m.notation,
          promo: m.id,
        })
      })
    }
    instruments.forEach((instrument, i) =>
      targets.push({ id: i, label: p.band[i]?.name || instrument, occupied: !!p.band[i] }),
    )
  } else {
    for (const group of [g.destination - 2, g.destination - 1]) {
      const street = g.street[group]
      const list = [...street.people, ...(street.critic ? [3] : [])]
      list.forEach((color, j) => {
        const critic = color === 3
        pieces.push({
          key: 'g' + group + '-' + j,
          group,
          id: j,
          color,
          critic,
          label: critic ? '评论家' : shades[color] + '客',
          enabled: actions.some(
            (a) =>
              a[1] === group &&
              (critic ? a[0] === 'critic' : a[0] === 'seat' && a.slice(3).includes(color)),
          ),
        })
      })
    }
    tuning.tables.forEach((capacity, i) => {
      const occupied = p.tables.find((t) => t.table === i)?.people || (p.criticAt === i ? [3] : null)
      targets.push({
        id: i,
        label: i === 2 && p.track < 5 ? '待解锁' : capacity + ' 人桌' + (occupied ? ' · 满' : ''),
        occupied,
      })
    })
  }
  return { kind, pieces, targets, p, actions, g }
}
export function drop({ kind, actions, p, g }, selected, to) {
  const [piece] = selected
  if (kind === 'town') {
    if (g.phase === 'source')
      return actions.find((a) => a[0] === 'source' && a[1] === piece?.id && g.destination === to)
    const action = actions.find((a) => a[0] === 'place' && a[1] === to)
    if (!action) return
    if (piece) return piece.enabled ? [...action, piece.id] : undefined
    return action
  }
  if (kind === 'market' && !piece && p.band[to]) return actions.find((a) => a[0] === 'end')
  if (!piece || selected.some((s) => !s.enabled)) return
  if (kind === 'market') return piece.type === to ? piece.action : undefined
  if (selected.some((s) => s.group !== piece.group) || new Set(selected).size !== selected.length) return
  if (piece.critic)
    return selected.length === 1
      ? actions.find((a) => a[0] === 'critic' && a[1] === piece.group && a[2] === to)
      : undefined
  const colors = selected
    .map((s) => s.color)
    .sort()
    .join()
  return actions.find(
    (a) => a[0] === 'seat' && a[1] === piece.group && a[2] === to && a.slice(3).sort().join() === colors,
  )
}
export function party(plan, selected, piece) {
  if (selected.includes(piece)) return selected
  if (
    plan.kind !== 'guests' ||
    selected[0]?.group !== piece.group ||
    piece.critic ||
    selected[0]?.critic
  )
    return [piece]
  return [...selected, piece]
}
export function motionPath(plan, event) {
  const [k, x, y, ...rest] = event.action || []
  const { pieces, kind } = plan
  if (kind === 'town' && (k === 'place' || k === 'source')) {
    const worker = pieces.find((s) => s.id === (k === 'source' ? x : y)) || pieces.find((s) => s.enabled)
    if (worker && (k === 'source' || plan.p.turns < 3 || y != null))
      return { pieces: [worker], to: k === 'source' ? plan.g.destination : x }
  }
  if (kind === 'market' && k === 'hire')
    return { pieces: pieces.filter((s) => s.type === x && s.id === y), to: x }
  if (kind === 'guests' && (k === 'seat' || k === 'critic')) {
    const pool = pieces.filter((s) => s.group === x)
    const people = (k === 'critic' ? [3] : rest).map((c) => {
      const i = pool.findIndex((s) => s.color === c)
      return i >= 0 ? pool.splice(i, 1)[0] : null
    })
    if (people.every(Boolean)) return { pieces: people, to: y }
  }
}
