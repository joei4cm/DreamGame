// A cassette, a strip of film and the brass dial on the station telephone.
export function caseArt(dlg, done) {
  dlg.className = 'wire ledger'
  const figure = document.createElement('figure')
  figure.className = 'replay'
  const marks = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
  const icons = [
    '<rect x="-40" y="-26" width="80" height="52" rx="4" fill="#463029"/><rect x="-36" y="-22" width="72" height="32" rx="3" fill="#fbc57a"/><path stroke="#973627" stroke-width="4" d="M-36-14H36"/><rect x="-28" y="-7" width="56" height="15" rx="7" fill="#392d2c"/><path fill="#c99156" d="M-25 23L-21 13H21L25 23Z"/>' +
      [-18, 18].map((x) => '<circle cx="' + x + '" r="5" fill="#f6dfae"/>').join(''),
    '<path fill="#282325" d="M-40-29H40V29H-40Z"/>' +
      marks(9, (i) => '<path stroke="#fae3aa" stroke-width="5" d="M' + (i * 8 - 32) + ' -26v5m0 42v5"/>') +
      '<path fill="#b77548" d="M-37-18H37V18H-37Z"/><path fill="#6e4738" d="M-37 4V-3H-20V-11H-17V-5H-8V3L8-8V5L24-7V4H37V18H-37Z"/>' +
      marks(
        9,
        (i) =>
          '<g fill="#261e21" transform="translate(' +
          (i * 8 - 32) +
          ' ' +
          (i === 8 ? -6 : 1) +
          ')"><circle cy="6" r="2.5"/><path d="M-3 16V11Q0 5 3 11V16"/></g>',
      ),
    '<rect x="-32" y="-15" rx="6" width="64" height="40" fill="#324843"/><path stroke="#22312f" stroke-width="12" fill="none" d="M-36-9Q-36-25 0-25T36-9"/><circle cy="6" r="19" fill="#db9b54"/>' +
      marks(
        10,
        (i) => '<circle transform="translate(0 6) rotate(' + 36 * i + ')" cy="-14" r="3" fill="#243831"/>',
      ) +
      '<text y="10" text-anchor="middle" font-size="10" fill="#3a2920">17</text>',
  ]
  figure.innerHTML =
    '<svg viewBox="0 0 380 106" aria-hidden="true"><path stroke="#b14932" stroke-width="3" d="M64 48L190 54L316 43"/>' +
    icons
      .map(
        (art, i) =>
          '<g transform="translate(' +
          (64 + i * 126) +
          ' 53) rotate(' +
          [-6, 3, -3][i] +
          ')" opacity="' +
          (done[i] ? 1 : 0.67) +
          '"><rect x="-52" y="-44" width="104" height="88" fill="#0c191b"/><rect x="-53" y="-47" width="104" height="87" fill="#efd4a4"/>' +
          art +
          '<circle cy="-39" r="5" fill="' +
          (done[i] ? '#b72b1d' : '#535c57') +
          '"/>' +
          (done[i] ? '<path stroke="#b32d1c" stroke-width="4" fill="none" d="M25 25l6 7 18-21"/>' : '') +
          '</g>',
      )
      .join('') +
    '</svg>'
  dlg.querySelector('p').before(figure)
}
