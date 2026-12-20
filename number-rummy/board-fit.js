// Shrink only the public melds. Keep order, the rack and the drag/drop element
// geometry unchanged. At the minimum touch size the board can still scroll.
let automatic = true
let last
const observer = new ResizeObserver(([entry]) => {
  if (entry.target.isConnected) fit(entry.target)
})

const readout = (board) => [board.clientWidth, board.clientHeight,
  board.dataset.groupSizes, board.querySelectorAll('.fixed').length, innerWidth, innerHeight, automatic].join('/')

function fit(board) {
  if (!board?.firstElementChild || !board.dataset.groupSizes) return
  const key = readout(board)
  if (key === last?.key) {
    board.classList.toggle('tight', !!last.width)
    if (last.width) board.style.setProperty('--tile', last.width + 'px')
    return
  }
  // Use actual flex wrapping, borders and available height after localization.
  // Only recompute when the viewport or the number/lengths of melds change.
  board.classList.remove('tight')
  board.style.removeProperty('--tile')
  const tile = board.querySelector('.tile')
  const groups = [...board.querySelectorAll('.group')].map((el) => el.querySelectorAll('.tile'))
  const fits = () => board.scrollHeight <= board.clientHeight + 1 &&
    board.scrollWidth <= board.clientWidth + 1 &&
    groups.every((pieces) => !pieces.length || pieces.length > 13 ||
      pieces[0].offsetTop === pieces[pieces.length - 1].offsetTop)
  last = { key }
  if (!tile || !automatic || fits()) return
  let low = 24, high = tile.offsetWidth
  board.classList.add('tight')
  while (low < high) {
    const mid = Math.ceil((low + high) / 2)
    board.style.setProperty('--tile', mid + 'px')
    if (fits()) low = mid
    else high = mid - 1
  }
  board.style.setProperty('--tile', low + 'px')
  last.width = low
}

export function sizeBoard(board, draft) {
  observer.disconnect()
  board.dataset.groupSizes = draft.map((row) => row.length).join(',')
  if (draft.length) {
    fit(board)
    observer.observe(board)
  }
}

export function toggleFit(board) {
  automatic = !automatic
  fit(board)
}

export function fitControl() {
  return '<button class="fit-board" data-act="fit" aria-pressed="' + automatic +
    '" title="自动适配牌桌" aria-label="自动适配牌桌"><svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M3 9V3H9 M15 3H21V9 M21 15V21H15 M9 21H3V15"/>' +
    '<rect x="7" y="8" width="10" height="8" rx="1"/></svg></button>'
}
