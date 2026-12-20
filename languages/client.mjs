// Runs before the game's first canvas texture is painted, even in a standalone HTML export.
export function startLanguage(book) {
  const root = document.documentElement
  const key = 'dreamgame.gameLanguage'
  const languages = { zh: '中文', en: 'English', ja: '日本語', pt: 'Português', es: 'Español' }
  const query = new URL(location.href)
  const supported = (code) => book.languages.includes(code)
  let locale = query.searchParams.get('lang')
  if (!supported(locale))
    try {
      locale = localStorage.getItem(key) || localStorage.getItem('dreamgame.lobbyLanguage')
    } catch {}
  if (!supported(locale)) locale = 'zh'
  const originals = new WeakMap()
  const ignored = 'script,style,textarea,code,[translate=no],[contenteditable=true]'
  const attrs = [
    'title',
    'placeholder',
    'aria-label',
    'alt',
    'data-tip',
    'aria-description',
    'aria-valuetext',
  ]
  function rewrite(node, attr) {
    const raw = attr ? node.getAttribute(attr) : node.data
    if (!raw) return
    let store = originals.get(node)
    const saved = store?.[attr]
    const source = saved?.output === raw ? saved.source : raw
    if (!/[\u3400-\u9fff]/.test(source)) return
    const output = book.t(source)
    if (!store) {
      store = {}
      originals.set(node, store)
    }
    store[attr] = { source, output }
    if (output === raw) return
    if (attr) node.setAttribute(attr, output)
    else node.data = output
  }
  function paint(el) {
    if (el.nodeType === 3) {
      if (!el.parentElement?.closest(ignored)) rewrite(el, '')
      return
    }
    if (el.nodeType !== 1 || el.matches(ignored)) return
    if (el.hasAttributes()) for (const a of attrs) if (el.hasAttribute(a)) rewrite(el, a)
    for (const node of el.childNodes) paint(node)
  }
  const observer = new MutationObserver((records) => {
    if (locale === 'zh') return
    for (const r of records) {
      if (!r.target.isConnected) continue
      if (r.type === 'childList') {
        for (const node of r.addedNodes) if (node.isConnected) paint(node)
      } else if (r.type === 'attributes') {
        if (!r.target.closest(ignored)) rewrite(r.target, r.attributeName)
      } else paint(r.target)
    }
  })
  function select(code) {
    locale = code
    observer.disconnect()
    root.lang = code === 'zh' ? 'zh-CN' : code
    book.select(code)
    paint(root)
    if (code !== 'zh')
      observer.observe(root, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: attrs,
      })
  }
  window.dreamLanguage = book
  select(locale)
  document.addEventListener(
    'DOMContentLoaded',
    () => {
      // A native picker in its own shadow tree keeps game-wide button rules and delegated clicks out.
      const host = document.createElement('dg-language')
      const shadow = host.attachShadow({ mode: 'open' })
      shadow.innerHTML = `<style>
    :host {position:fixed;right:env(safe-area-inset-right,0px);top:var(--language-y,35%);z-index:10000;display:block;pointer-events:auto;line-height:1}
    label{display:flex;align-items:center;gap:5px;background:#112c32ec;color:#fff0ca;padding:8px 7px;border-radius:10px 0 0 10px;border:1px solid #dec28b99;border-right:0;box-shadow:0 2px 8px #0004;font:600 12px system-ui;cursor:pointer}
    label:focus-within,label:hover{background:#204e58;outline:2px solid #ffd584}
    select{inset:0;position:absolute;width:100%;height:100%;opacity:0;cursor:pointer;font:16px system-ui}
    @media(max-width:650px),(max-height:500px){label{flex-direction:column;padding:6px 5px;font-size:10px;gap:1px}}
    </style><label><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="10" cy="10" r="8.5"/><ellipse cx="10" cy="10" rx="4" ry="8.5"/><path d="M2 10H18"/></svg><span></span><select aria-label="Language · 语言"></select></label>`
      const picker = shadow.querySelector('select')
      for (const [code, name] of Object.entries(languages)) picker.add(new Option(name, code))
      function show() {
        picker.value = locale
        shadow.querySelector('span').textContent = locale.toUpperCase()
        host.title = languages[locale]
        host.lang = root.lang
      }
      show()
      picker.onchange = () => {
        if (!supported(picker.value)) return
        select(picker.value)
        try {
          localStorage.setItem(key, locale)
        } catch {}
        if (query.searchParams.has('lang')) {
          const url = new URL(location.href)
          url.searchParams.set('lang', locale)
          history.replaceState(history.state, '', url)
        }
        show()
        window.dispatchEvent(new Event('dream-language'))
        window.dispatchEvent(new Event('resize'))
      }
      for (const event of [
        'pointerdown',
        'pointerup',
        'click',
        'keydown',
        'keyup',
        'touchstart',
        'touchend',
      ])
        host.addEventListener(event, (e) => e.stopPropagation())
      document.body.append(host)
    },
    { once: true },
  )
}
