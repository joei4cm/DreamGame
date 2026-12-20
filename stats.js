// A page load counts once. Presence counts one pulse per active browser per interval,
// even if a player switches between games. No IDs, names, room codes or URLs are sent.
;(function () {
  const host = 'joei4cm.github.io'
  const endpoint = 'https://countapi.mileshilliard.com/api/v1/'
  const key = 'dreamgame.pulse.v2'
  const period = 15000
  const views = document.querySelector('[data-dg-views]')
  const online = document.querySelector('[data-dg-online]')
  if (
    location.hostname !== host ||
    !location.pathname.startsWith('/DreamGame/') ||
    navigator.globalPrivacyControl
  )
    return

  let memory = {}
  function load() {
    try {
      return JSON.parse(localStorage.getItem(key)) || memory
    } catch {
      return memory
    }
  }
  async function count(counter, add) {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 7000)
    try {
      const res = await fetch(endpoint + (add ? 'hit/' : 'get/') + 'joei4cm-dreamgame-' + counter, {
        cache: 'no-store',
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        signal: controller.signal,
      })
      if (!res.ok) throw Error('Counter unavailable')
      const { value: count } = await res.json()
      if (!Number.isSafeInteger(count) || count < 0) throw Error('Invalid count')
      return count
    } finally {
      clearTimeout(timeout)
    }
  }
  function show(node, n) {
    if (node)
      node.textContent = Number.isSafeInteger(n) ? n.toLocaleString(document.documentElement.lang) : '—'
  }
  function display(sample) {
    if (!online) return
    const recent = Date.now() - sample.time < period * 2
    online.closest('span').classList.toggle('live', !!(recent && sample.online))
    if (recent && sample.last != null && sample.online == null) online.textContent = '…'
    else show(online, recent ? sample.online : null)
  }
  // The delta of two consecutive increments is the number of active clients per period.
  // Never use the cumulative counter itself or a stale sample as the online count.
  async function pulse() {
    const now = Date.now()
    const prev = load()
    if (document.hidden || (prev.time <= now && now - prev.time < period)) return
    let sample = { time: now }
    try {
      const last = await count('presence', true)
      sample.last = last
      if (
        Number.isSafeInteger(prev.last) &&
        now - prev.time >= period &&
        now - prev.time < period + 3000 &&
        last > prev.last
      ) {
        sample.online = last - prev.last
      }
    } catch {}
    memory = sample
    try {
      localStorage.setItem(key, JSON.stringify(sample))
    } catch {}
    display(sample)
  }
  let timer,
    refresh = 0,
    opened = false
  async function run() {
    clearTimeout(timer)
    if (document.hidden) return
    if (views && Date.now() >= refresh) {
      refresh = Date.now() + 60000
      count('lobby', !opened)
        .then((n) => show(views, n))
        .catch(() => show(views, null))
      opened = true
    }
    display(load())
    if (navigator.locks) await navigator.locks.request(key, pulse).catch(() => {})
    else await pulse()
    const remain = (load().time || 0) + period - Date.now()
    timer = setTimeout(run, Math.max(500, Math.min(period, remain)))
  }
  addEventListener('storage', (e) => {
    if (e.key === key) display(load())
  })
  addEventListener('pageshow', run)
  document.addEventListener('visibilitychange', run)
})()
