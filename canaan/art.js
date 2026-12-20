const svg = (s, view = '0 0 48 48') =>
  '<svg aria-hidden="true" viewBox="' + view + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>'
export const icons = [
  '<g stroke="#522b12" stroke-width="1.3" fill="#9a532b"><path d="M3 28l22-21 11 9-21 23zM16 32l21-19 8 10-19 20z"/><path d="M5 23L25 5l12 9-20 19z" fill="#c07a3d"/><path d="M12 23L32 6m-3 26l12-11"/><g fill="#ffd595"><circle cx="11" cy="31" r="8"/><circle cx="24" cy="36" r="8"/><circle cx="17" cy="22" r="8"/></g><circle fill="none" cx="17" cy="22" r="4"/></g>',
  '<path fill="#cabba2" d="M11 38Q-3 35 6 20Q4 8 20 9Q33 0 39 14Q51 22 42 31Q43 41 32 40Q18 48 11 38"/> <g fill="#fffbea"><circle cx="14" cy="23" r="11"/><circle cx="29" cy="17" r="11"/><circle cx="27" cy="27" r="12"/><circle cx="36" cy="22" r="8"/></g><path fill="none" stroke="#deccaf" stroke-width="2" d="M13 28Q9 17 20 18Q31 14 29 26Q24 33 19 26Q17 22 22 23"/>',
  '<g transform="rotate(33,24,24)" fill="#ffcc56" stroke="#905121"><path d="M24 43V12" stroke="#fce580" stroke-width="3"/><path d="M24 13Q16 9 24 0Q31 9 24 13"/>' +
    [9, 17, 25]
      .map(
        (y) =>
          '<path transform="translate(0,' +
          y +
          ')" d="M24 12Q10 12 12 0Q22 2 24 12Q24 2 36 0Q38 12 24 12"/>',
      )
      .join('') +
    '</g>',
  '<path fill="#a44d2d" d="M2 30l9-16 22-6 12 18-9 13-23 2z"/><path fill="#ffb372" d="M11 14l22-6 7 10-22 6z"/><path fill="#df7041" d="M2 30l9-16 7 10-5 17z"/>',
  '<path fill="#68758b" d="M3 34l8-21 16-9 13 10 6 19-16 8-17-1z"/><path fill="#d6e1ee" d="M11 13L27 4l-3 15-11 21zM27 4l13 10-16 5z"/><path fill="#a1b7c7" d="M24 19l16-5 6 19-16 8z"/>',
].map((s) => svg(s))
export const crest = svg(`<g fill="none" stroke="currentColor" stroke-width="1.4">
<path d="M8 14Q9 35 24 42Q39 35 40 14"/>
${Array.from({ length: 5 }, (_, i) => [1, -1].map((d) => '<path transform="translate(24 40) scale(' + d + ' 1) rotate(' + i * 13 + ' -25 6)" fill="currentColor" d="M2 0Q6 -6 15 -5Q11 0 2 0" />').join('')).join('')}
<path fill="currentColor" stroke="none" d="M24 3l2 12 8-3-5 7 9 2-10 2-4 12-4-12-10-2 9-2-5-7 8 3z"/></g>`)
export function dice(n) {
  return svg(
    '<rect x="1" y="1" width="46" height="46" rx="9" fill="#fff2cf"/>' +
      [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]][n - 1]
        .map(
          (i) =>
            '<circle r="4" fill="#54301d" cx="' +
            (10 + (i % 3) * 14) +
            '" cy="' +
            (10 + Math.floor(i / 3) * 14) +
            '"/>',
        )
        .join(''),
  )
}
