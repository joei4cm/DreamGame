// The illustrated opening can remain on screen without rendering a 3D street.
// Switch to the live camera only for character selection and the gallery.
export function opening({ highlight, refresh, hasDrive }) {
  const $ = (id) => document.getElementById(id)
  const panels = ['start', 'roles', 'files']
  let panel = 'start'
  const roles = [...$('roles').querySelectorAll('button')]
  let selected = 0
  function inspect(i) {
    selected = i
    roles.forEach((b, index) => b.classList.toggle('current', i === index))
    highlight(i)
    refresh()
  }
  roles.forEach((b, i) => {
    b.onfocus = () => inspect(i)
    b.onpointerenter = (e) => {
      if (e.pointerType !== 'touch') inspect(i)
    }
  })
  $('castSwitch')
    .querySelectorAll('button')
    .forEach((b, i) => {
      b.onclick = () =>
        roles[(selected + (i ? 1 : -1) + roles.length) % roles.length].focus({ preventScroll: true })
    })
  function update(next, focus = true) {
    panel = next
    for (const id of panels) $(id).hidden = id !== panel
    $('returnTitle').hidden = panel === 'start'
    document.body.classList.toggle('casting', panel === 'roles')
    document.body.classList.toggle('files', panel === 'files')
    $('roam').querySelector('span').textContent = hasDrive() ? '继续自由驾驶' : '自由驾驶'
    if (panel === 'roles') inspect(0)
    if (focus) $(panel).querySelector('button').focus({ preventScroll: true })
    refresh()
  }
  $('careers').onclick = () => update('roles')
  $('cases').onclick = () => update('files')
  function back() {
    const from = panel
    update('start', false)
    $(from === 'roles' ? 'careers' : 'cases').focus({ preventScroll: true })
  }
  $('returnTitle').onclick = back
  update('start', false)
  return {
    reset: () => update('start', false),
    key(e) {
      if (e.key === 'Escape' && panel !== 'start') return back()
      if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return
      const options = [...$(panel).querySelectorAll('button')]
      const i = options.indexOf(document.activeElement)
      const n = e.key === 'ArrowDown' ? 1 : -1
      options[i < 0 ? (n === 1 ? 0 : options.length - 1) : (i + n + options.length) % options.length].focus()
      e.preventDefault()
    },
  }
}
