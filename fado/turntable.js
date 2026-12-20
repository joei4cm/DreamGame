import { currentRecord, discTime, seekDisc, phrase } from './audio.js'

const time = (seconds) =>
  Math.floor(seconds / 60) + '∶' + String(Math.floor(seconds % 60)).padStart(2, '0')

// Only mounted in the sound dialog. No second audio player, even when seeking.
export function turntable(article) {
  const disc = currentRecord()
  if (!disc) return
  const deck = document.createElement('section')
  deck.className = 'phonograph'
  deck.innerHTML = `<div class="cabinet" aria-hidden="true">
    <div class="shellac"><b>FADO<small>LISBOA</small></b></div>
    <i class="needle"></i></div>
    <div class="now-spinning"><small>CASA DE FADO　✦　LISBOA</small>
    <b></b><div class="groove"><span></span><em></em></div>
    <input type="range" min="0" max="1000" value="0" aria-label="唱片播放位置"></div>`
  deck.querySelector('.now-spinning b').textContent = disc.title
  const range = deck.querySelector('input')
  const duration = deck.querySelector('em')
  const label = deck.querySelector('span')
  const vinyl = deck.querySelector('.shellac')
  const needle = deck.querySelector('.needle')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const modal = article.closest('dialog')
  range.oninput = () => seekDisc(Number(range.value) / 1000)
  article.prepend(deck)
  let last = -100
  function animate(ms) {
    if (!deck.isConnected || !modal.open) return
    requestAnimationFrame(animate)
    if (ms - last < (reduce.matches ? 350 : 55)) return
    last = ms
    const { elapsed, length, spinning } = discTime()
    const ratio = length ? elapsed / length : 0
    const phase = phrase(ms / 1000)
    if (!range.matches(':active')) range.value = Math.round(ratio * 1000)
    range.disabled = !length
    range.setAttribute('aria-valuetext', time(elapsed) + ' / ' + time(length))
    duration.textContent = time(elapsed) + ' / ' + time(length)
    label.textContent = !spinning
      ? '停转'
      : disc.instrumental
        ? '器乐'
        : elapsed < disc.entry
          ? '前奏'
          : phase.melody
            ? '唱段'
            : '伴奏'
    if (!reduce.matches) {
      vinyl.style.transform = 'rotate(' + (360 * elapsed) / 5 + 'deg)'
      needle.style.transform = 'rotate(' + (spinning ? 24 + ratio * 16 : 9) + 'deg)'
    }
  }
  requestAnimationFrame(animate)
}
