// Keep the same buttons and listeners when the table changes shape.
export function arrangeTable() {
  const table = document.querySelector('#table')
  const byId = (id) => document.getElementById(id)
  const desktop = matchMedia('(min-width: 1000px) and (min-height: 610px)')
  const wide = matchMedia('(min-aspect-ratio: 19/10) and (min-width: 1200px)')
  function arrange() {
    const split = desktop.matches && wide.matches
    const dock = byId('dock'),
      east = byId('east'),
      sea = byId('ocean')
    table.classList.toggle('desk', desktop.matches)
    table.classList.toggle('spread', split)
    dock.hidden = !desktop.matches
    east.hidden = !split
    if (!desktop.matches) {
      table.insertBefore(byId('commissions'), sea)
      for (const id of ['itinerary', 'news', 'sight', 'neighbours', 'zoom'])
        sea.insertBefore(byId(id), byId('legend'))
      return
    }
    dock.append(byId('commissions'))
    const details = split ? east : dock
    details.append(byId('sight'), byId('neighbours'))
    dock.append(byId('news'), byId('itinerary'))
    table.querySelector('header').insertBefore(byId('zoom'), byId('room'))
  }
  desktop.addEventListener('change', arrange)
  wide.addEventListener('change', arrange)
  arrange()
}
