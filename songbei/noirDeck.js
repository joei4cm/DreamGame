// A mechanical deck for the night-shift evidence. The game remains solvable
// with muted audio, high contrast, and a reduced-motion preference.
let audio
export function chime(signal) {
  if (!globalThis.AudioContext) return
  try {
    audio?.close().catch(() => {})
    const ctx = (audio = new AudioContext())
    ctx.resume().catch(() => {})
    let t = ctx.currentTime + 0.12
    for (let n = 0; n < signal.length; n++) {
      for (let j = 0; j < signal[n]; j++) {
        const tone = ctx.createOscillator(),
          envelope = ctx.createGain()
        tone.type = 'triangle'
        tone.frequency.setValueAtTime([616, 489, 733][n], t)
        tone.frequency.linearRampToValueAtTime([611, 484, 728][n], t + 0.135)
        envelope.gain.setValueAtTime(0.001, t)
        envelope.gain.exponentialRampToValueAtTime(0.069, t + 0.012)
        envelope.gain.exponentialRampToValueAtTime(0.001, t + 0.14)
        tone.connect(envelope).connect(ctx.destination)
        tone.start(t)
        tone.stop(t + 0.15)
        t += 0.205
      }
      t += 0.29
    }
    setTimeout(
      () => {
        if (ctx === audio) {
          ctx.close().catch(() => {})
          audio = null
        }
      },
      Math.ceil(1000 * (t - ctx.currentTime)),
    )
  } catch {
    /* The printed pulse sequence is always visible. */
  }
}
function spool(x, turn) {
  return `<g transform="translate(${x} 47)">
  <circle r="17.5" fill="#1f1513" stroke="#b79261"/>
  <circle r="14" fill="#735545" stroke="#392318" stroke-width="3"/>
  <circle r="10" fill="#e7d5b5"/>
  <circle r="6" fill="#28282b"/>
  <g>${Array.from({ length: 6 }, (_, i) => `<rect x="-1.3" y="-8" width="2.6" height="4.2" rx=".5" fill="#fce8c3" transform="rotate(${i * 60})"/>`).join('')}
   ${turn ? '<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="2s" repeatCount="indefinite"/>' : ''}
  </g>
 </g>`
}
export function cassette(dlg, mode) {
  const field = document.createElement('fieldset')
  const running = mode === 'pulse' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const accent = mode === 'end' ? '#93cfb7' : mode === 'pulse' ? '#fcc66b' : '#d45e41'
  field.style.cssText = 'padding:0;border:none;margin:0 auto;min-width:0;width:100%;pointer-events:none'
  field.innerHTML = `<svg aria-hidden="true" viewBox="0 0 340 92" style="display:block;width:100%;max-height:15vh">
  <defs>
   <linearGradient id="noirShell" x2="0" y2="1">
    <stop stop-color="#656560"/><stop offset=".18" stop-color="#36383a"/>
    <stop offset="1" stop-color="#151618"/>
   </linearGradient>
   <linearGradient id="noirPaper" x2=".9" y2=".2">
    <stop stop-color="#c8b498"/><stop offset=".5" stop-color="#f4e7ce"/>
    <stop offset="1" stop-color="#b2a282"/>
   </linearGradient>
  </defs>
  <g fill="url(#noirShell)" stroke="#a78b67" stroke-width=".8">
    <rect x="1" y="3" width="338" height="86" rx="7"/>
    <rect x="9" y="11" width="172" height="62" rx="3" fill="url(#noirPaper)"/>
    <path d="M28 87l6-17h121l6 17Z" fill="#3e3832"/>
    <circle cx="44" cy="79" r="4" fill="#221c16"/>
    <circle cx="145" cy="79" r="4" fill="#221c16"/>
   </g>
   <path d="M9 49H181" stroke="${accent}" stroke-width="14"/>
   <rect x="28" y="28" rx="20" width="135" height="38" fill="#262324" stroke="#968473"/>
   ${spool(48, running)}${spool(143, running)}
   <rect x="73" y="39" width="45" height="16" rx="2" fill="#c4ab80"/>
   <path d="M74 40l11 0v14H74zm43 0h-7v14h7z" fill="#503632"/>
   <path d="M95 41v12M90 44v6M100 44v6" stroke="#534235"/>
   <path d="M28 24H174" stroke="#4c4337" stroke-width=".5"/>
   <rect x="194" y="10" width="137" height="72" rx="4" fill="#121a19" stroke="#171619" stroke-width="2"/>
   <g fill="#231e15" font-family="monospace" font-weight="bold">
    <text x="13" y="23" font-size="10">${mode === 'evidence' ? 'B' : 'A'}  /  SN-1806</text>
    <text x="135" y="22" font-size="9">C-60</text>
    <text x="202" y="26" fill="#ead6ac" font-size="10">SONGBEI  •  1996</text>
    <text x="203" y="73" fill="${accent}" font-size="10">${mode === 'end' ? '■  END' : mode === 'pulse' ? '▶  PLAY' : '●  REC'}     01:08</text>
   </g>
   <g stroke="#29342d"><path d="M199 36H326M199 44H326M199 52H326"/></g>
   ${Array.from({ length: 49 }, (_, i) => {
     const level = 3 + Math.abs(Math.sin(i * 0.67) * Math.cos(i * 0.89)) * 26
     return `<rect x="${202 + i * 2.47}" y="${44 - level / 2}" width="1.75" height="${level}" fill="${i > 38 ? accent : '#8cd3bb'}"/>`
   }).join('')}
 </svg>`
  if (mode === 'register') {
    field.innerHTML = `<svg viewBox="0 0 340 92" style="display:block;width:100%;max-height:16vh" aria-hidden="true">
   ${['→ 0618', '← 1806', '→ 1806']
     .map(
       (line, i) => `<g transform="translate(${i * 113 + 4},4) rotate(${i === 1 ? 1 : -1})">
     <rect x="0" y="0" width="106" height="83" rx="2" fill="${i === 1 ? '#e1c7bb' : '#e7d8b9'}"/>
     <rect x="4" y="4" width="98" height="75" fill="none" stroke="#806a57"/>
     <path d="M4 24H102M4 61H102" stroke="#806a57" stroke-dasharray="1 2"/>
     <g fill="#3a3933" font-family="monospace"><text x="10" y="18" font-size="10">№  00${198 + i}</text>
       <text x="10" y="48" font-size="21">${line}</text>
       <text x="10" y="74" font-size="10">1996  /  06</text>
     </g>
     <g transform="translate(84,58) rotate(-28)" fill="none" stroke="#b5322d" opacity=".68">
       <circle r="16"/><circle r="13"/><path d="M-11 0H11M-8 4H8M-8 -4H8" stroke-width="2"/>
     </g>
   </g>`,
     )
     .join('')}
  </svg>`
  }
  if (mode === 'pulse') {
    const keys = dlg.querySelectorAll('div button')
    for (const k of [...keys].slice(0, 3))
      k.style.cssText = 'width:31%;margin:1%;background:#493c2c;border-color:#bc9d70;color:#ffda99'
  }
  dlg.querySelector('h2').after(field)
}
