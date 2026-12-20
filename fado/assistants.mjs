// One row per action area. Index 0 is the main action space. Other
// indices are ordered kick-out spaces whose benefits belong to the base game.
// A piece is {owner:0|1, role:'worker'|'assistant', id:number}.
const assistant = (man) => man?.role === 'assistant'
const worker = (man) => man?.role === 'worker'
function check(ok, message) {
  if (!ok) throw new Error(message)
}

export function assistantsFor(owner) {
  check(owner === 0 || owner === 1, '助手变体仅供双人对局使用')
  return [0, 1, 2].map((id) => ({ owner, role: 'assistant', id }))
}

function locate(rows, piece) {
  for (const [r, row] of rows.entries()) {
    const s = row.findIndex(
      (m) => m && m.role === piece.role && m.owner === piece.owner && m.id === piece.id,
    )
    if (s !== -1) return [r, s]
  }
}

// The caller validates normal movement and supplies the worker. No changes
// are committed until the active player and the displaced owner have chosen.
export function resolveMove(board, man, destination, { leave, clear, seat } = {}) {
  const rows = board.map((row) => [...row])
  const area = rows[destination]
  check(worker(man) && area, '无效的员工或行动区')
  const owner = man.owner
  check(Number.isInteger(owner) && owner >= 0 && owner < 4, '无效的员工归属')
  check(!area.some((m) => worker(m) && m.owner === owner), '该区域已有己方员工')
  const from = locate(rows, man)
  if (from) rows[from[0]][from[1]] = null
  const displaced = area[0]
  const own = assistant(displaced) && displaced.owner === owner
  if (leave != null) {
    check(from?.[1] === 0, '只有离开主行动格的员工能留下助手')
    const token = assistantsFor(owner)[leave]
    check(token, '助手编号无效')
    const old = locate(rows, token)
    if (old) rows[old[0]][old[1]] = null
    rows[from[0]][0] = token
  }
  area[0] = man
  // A friendly assistant can return to supply or be the one left behind.
  if (!displaced || own)
    return { rows, benefit: null, returned: own && displaced.id !== leave ? displaced : null }

  let returned = null
  const indices = area.map((_, i) => i).slice(1)
  let available = indices.filter((i) => area[i] === null)
  if (!available.length) {
    const candidates = indices.filter((i) => assistant(area[i]))
    const friendly = candidates.filter((i) => area[i].owner === owner)
    const allowed = friendly.length ? friendly : candidates
    check(allowed.length, '没有可用的挤出位，不能用助手替换员工')
    if (clear == null) return { decision: 'clear', owner, options: allowed }
    check(allowed.includes(clear), '必须优先移走己方助手，不能移走员工')
    returned = area[clear]
    area[clear] = null
    available = [clear]
  }
  if (seat == null && available.length > 1)
    return { decision: 'seat', owner: displaced.owner, options: available }
  const target = seat ?? available[0]
  check(available.includes(target), '该挤出位不可用')
  area[target] = displaced
  return { rows, returned, benefit: { owner: displaced.owner, area: destination, seat: target } }
}
