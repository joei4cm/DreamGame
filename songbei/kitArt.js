// Individually engraved icons share enamel, rubber and brushed aluminium finishes.
const chrome = ['#72858d', '#f7f4df', '#aebec2', '#455463', '#99acb5']
const brass = ['#9b5623', '#ffdf80', '#c78332', '#ffdf82', '#864215']
const black = ['#636c76', '#313b47', '#131d25', '#091219']
const red = ['#ffa965', '#db5339', '#952930']
const teal = ['#7ac8bb', '#307a7b', '#194959']
const blue = ['#60abc2', '#25558a', '#182442']
const walnut = ['#ce8141', '#824225', '#43231e']
const ink = '#13202c',
  paper = '#ffeac3'
const path = (d, fill = 'none', stroke = ink, width = 1.25) =>
  '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + width + '"/>'
const box = (x, y, w, h, r, f, s = ink) =>
  '<rect x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  w +
  '" height="' +
  h +
  '" rx="' +
  r +
  '" fill="' +
  f +
  '" stroke="' +
  s +
  '"/>'
const disc = (x, y, r, f, s = ink) =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" stroke="' + s + '"/>'
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')
const turn = (deg, art) => '<g transform="rotate(' + deg + ' 50 40)">' + art + '</g>'
export function illustration(id, position) {
  let defs = '',
    seq = 0
  function finish(stops, axis = '0%') {
    const key = 's96-' + position + '-' + seq++
    defs +=
      '<linearGradient id="' +
      key +
      '" x2="' +
      axis +
      '" y2="100%">' +
      stops
        .map(
          (color, i) =>
            '<stop offset="' + (i * 100) / (stops.length - 1) + '%" stop-color="' + color + '"/>',
        )
        .join('') +
      '</linearGradient>'
    return 'url(#' + key + ')'
  }
  const metal = finish(chrome, '15%'),
    dark = finish(black, '40%')
  function shape() {
    switch (id) {
      case 'kits':
        return turn(
          -8,
          box(32, 11, 36, 17, 4, dark) +
            box(37, 15, 26, 10, 3, metal) +
            box(13, 23, 74, 46, 7, '#61232a') +
            box(13, 20, 74, 44, 7, finish(red)) +
            box(16, 23, 68, 36, 6, 'none', '#ffb770') +
            [24, 70]
              .map(
                (x) =>
                  box(x, 18, 7, 47, 2, walnut[1]) +
                  box(x - 1, 30, 9, 9, 1, metal) +
                  box(x + 2, 32, 3, 4, 1, ink),
              )
              .join('') +
            disc(50, 42, 16, '#ffecc5', '#8a3630') +
            path('M46 30h8v8h8v8h-8v8h-8v-8h-8v-8h8z', '#c5332a', 'none'),
        )
      case 'wrench':
        return turn(
          9,
          box(10, 22, 80, 40, 5, dark) +
            box(10, 18, 80, 40, 5, finish(teal)) +
            box(15, 23, 70, 30, 3, '#193440', '#9cc6b8') +
            times(4, (i) => box(21 + 10 * i, 25, 7, 13, 2, metal)) +
            turn(
              -31,
              path(
                'M18 37q4-10 13-6l-7 6 4 5 8-5h27q5-11 17-7l-9 8 4 6 9-6q0 16-19 9l-28-1q-13 11-19-3Z',
                metal,
              ) + path('M37 42h27', 'none', '#55667a', 2),
            ) +
            box(45, 54, 14, 6, 2, metal),
        )
      case 'brew':
        return turn(
          14,
          path(
            'M41 7h18v14q11 9 11 15v31q-18 9-40 0V36q0-5 11-15z',
            finish(['#d6f0b7', '#ffb631', '#ab390b']),
            '#69371e',
            2,
          ) +
            box(39, 5, 22, 7, 2, finish(red)) +
            times(5, (i) => path('M' + (42 + i * 4) + ' 6v5', 'none', '#ffd56e')) +
            path('M32 37q18 6 36 0v20q-18 5-36 0Z', paper) +
            disc(50, 49, 8, '#f48817', '#ba3915') +
            path('M48 41q5-7 11-3l-10 6', '#479650') +
            path('M45 15v8l-9 10v29', 'none', '#fffdd996', 3),
        )
      case 'pistol':
        return turn(
          -12,
          path('M45 38q6 14-13 13m7-12 2 6', 'none', metal, 3) +
            path('M10 22h72v14H36L29 63H9l7-29z', dark) +
            box(10, 19, 76, 12, 2, metal) +
            box(78, 16, 5, 4, 1, dark) +
            times(5, (i) => path('M' + (15 + i * 3) + ' 22l-2 7', 'none', ink)) +
            path('M17 37H31L26 59H12Z', finish(walnut)) +
            disc(21, 51, 2, metal),
        )
      case 'coach':
        return turn(
          -28,
          path('M4 40l25-7 9 4h33v8H39L7 54Z', finish(walnut)) +
            box(32, 31, 64, 5, 1, metal) +
            box(32, 36, 64, 4, 1, dark) +
            box(30, 30, 14, 15, 3, finish(brass)) +
            path('M44 43q6 10-12 6m6-6 1 4', 'none', ink, 2),
        )
      case 'ammo':
        return turn(
          -8,
          times(
            6,
            (i) =>
              box(21 + 10 * i, 13, 8, 33, 4, finish(brass)) + box(21 + 10 * i, 21, 8, 16, 1, finish(red)),
          ) +
            box(14, 33, 72, 30, 3, finish(teal)) +
            box(19, 37, 62, 20, 2, '#345552', paper) +
            times(3, (i) => disc(34 + 16 * i, 47, 6, finish(brass)) + disc(34 + 16 * i, 47, 2, '#8a5226')),
        )
      case 'vest':
      case 'jacket':
      case 'wind': {
        const vest = id === 'vest',
          sport = id === 'wind',
          fabric = finish(vest ? teal : sport ? blue : walnut, '30%')
        return (
          (vest ? '' : path('M34 13L15 23 6 60l14 4 12-27M66 13l19 10 9 37-14 4-12-27', fabric)) +
          path('M26 16L39 9Q50 14 61 9L74 16 70 34 76 42 74 69H26L24 42 30 34Z', fabric) +
          (vest
            ? box(33, 27, 34, 12, 2, dark) +
              times(
                4,
                (i) =>
                  box(29 + 11 * i, 45, 9, 17, 1, finish(teal)) + box(29 + 11 * i, 45, 9, 6, 1, teal[1]),
              ) +
              path('M34 12l2 14m30-14-2 14', 'none', dark, 5)
            : path('M36 11l14 23 14-23-14 3Z', dark) +
              path('M50 33V69M32 58l8-10M68 58l-8-10', 'none', metal, 2) +
              (sport
                ? path('M29 28l21 14 21-14M27 18l-9 6-8 34M73 18l9 6 8 34', 'none', paper, 3)
                : path('M40 10l10 24-14-9 4-4-7-6ZM60 10L50 34l14-9-4-4 7-6Z', finish(walnut))))
        )
      }
      case 'plates':
        return turn(
          8,
          path('M23 25l9-13h33l9 13v44H23Z', dark) +
            turn(
              -18,
              path('M26 28l8-13h33l9 13v39H26Z', metal) +
                path('M31 29h39M31 58h39M31 54h39', 'none', ink, 2) +
                disc(49, 40, 7, dark),
            ),
        )
      case 'guard':
        return turn(
          -10,
          box(12, 26, 76, 29, 8, dark) +
            box(7, 22, 86, 9, 4, metal) +
            box(7, 49, 86, 9, 4, metal) +
            times(6, (i) => box(21 + 10 * i, 35, 6, 9, 2, '#10171e')) +
            times(2, (i) => box(22 + 49 * i, 15, 9, 50, 3, metal) + disc(26 + 49 * i, 26, 2, ink)),
        )
      case 'race':
        return turn(
          -18,
          path('M45 35H82V61H38Q10 60 19 27L32 9 47 19Z', metal) +
            box(51, 31, 9, 31, 2, dark) +
            box(65, 28, 25, 37, 3, finish(red)) +
            times(5, (i) => path('M' + (68 + 4 * i) + ' 31v31', 'none', '#601f21', 2)) +
            disc(34, 23, 14, metal) +
            disc(34, 23, 10, ink),
        )
      case 'wheels':
      case 'slick':
        return turn(
          -6,
          disc(57, 41, 32, dark) +
            disc(47, 41, 32, dark) +
            disc(47, 41, 27, '#17212b', id === 'wheels' ? '#cfefff' : '#e9973c') +
            disc(47, 41, 20, metal) +
            disc(47, 41, 16, ink) +
            times(
              6,
              (i) =>
                '<g transform="rotate(' +
                i * 60 +
                ' 47 41)">' +
                path('M43 40l2-15h4l2 15Z', metal) +
                '</g>',
            ) +
            disc(47, 41, 6, metal) +
            disc(47, 41, 3, red[1]) +
            times(7, (i) =>
              path('M' + (81 - Math.abs(3 - i) * 2) + ' ' + (22 + i * 6) + 'l6-2', 'none', '#8a9399'),
            ),
        )
      case 'cell':
        return [26, 51]
          .map((x) =>
            turn(
              15,
              box(x + 5, 10, 9, 8, 2, metal) +
                box(x, 14, 20, 52, 3, dark) +
                box(x, 16, 20, 17, 2, finish(brass)) +
                path(
                  'M' + (x + 10) + ' 19v10m-5-5h10M' + (x + 6) + ' 39h9l-7 8h5l-8 12 3-10h-6Z',
                  paper,
                  '#d5e8de',
                ),
            ),
          )
          .join('')
      case 'tape':
        return turn(
          -10,
          box(10, 15, 80, 51, 4, dark) +
            box(13, 18, 74, 35, 3, paper) +
            box(15, 38, 70, 12, 1, '#ce4e27', 'none') +
            box(22, 31, 56, 16, 8, '#2a333d') +
            box(41, 35, 18, 8, 1, metal) +
            disc(31, 39, 6, paper) +
            disc(69, 39, 6, paper) +
            path('M25 65l5-10h40l5 10Z', dark) +
            path('M21 25h36m6 0h10', 'none', '#9e4f25', 2),
        )
      case 'parts':
        return [31, 65]
          .map(
            (x, i) =>
              '<g transform="translate(' +
              x +
              ' ' +
              (47 - i * 16) +
              ')">' +
              times(
                9,
                (j) =>
                  '<g transform="rotate(' +
                  40 * j +
                  ')">' +
                  box(-4, -24, 8, 10, 1, i ? metal : finish(brass)) +
                  '</g>',
              ) +
              disc(0, 0, 18, i ? metal : finish(brass)) +
              disc(0, 0, 10, dark) +
              disc(0, 0, 6, '#131e26') +
              '</g>',
          )
          .join('')
    }
  }
  const art = shape()
  return (
    '<svg aria-hidden="true" viewBox="0 0 100 80"><defs>' +
    defs +
    '</defs><g stroke-linejoin="round" stroke-linecap="round">' +
    art +
    '</g></svg>'
  )
}
