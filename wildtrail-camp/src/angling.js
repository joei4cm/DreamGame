// The lake has a predictable calendar. Size rewards timing, never a dice roll
// that can block completion of the journal.
const shoals = [
  ['晨溪鳟','清晨 05:00–10:00',38,'#ff9964'],
  ['金鳞鲤','白天 10:00–18:00',62,'#ffd051'],
  ['月光鲈','入夜 18:00–05:00',49,'#8bbfff'],
  ['雨纹鳅','小雨时段',27,'#8aebca'],
]
const scale = t => Math.max(0, Math.min(1, 1-t/2.6))
export function reel(state, timeLeft) {
  const i=state.weatherIdx===2?3:state.time<300||state.time>=1080?2:state.time<600?0:1
  const [name,,max]=shoals[i]
  const accuracy=Math.abs(scale(timeLeft)-.5)*2
  const perfect=accuracy<=.24
  const cm=Math.round(max*(1-.53*accuracy))
  const book=state.fishBook??={}
  const first=!book[i]
  book[i]=Math.max(book[i]||0,cm)
  const complete=first && shoals.every((_,j)=>book[j]>0)
  if (complete) state.inv.starPicnic=(state.inv.starPicnic||0)+1
  return {name,cm,perfect,complete,xp:26+(perfect?12:0)+(first?8:0)}
}
export function reelMeter(left) {
  const meter=document.getElementById('biteTrack')
  meter.hidden=left<=0
  meter.style.setProperty('--cast',scale(left)*100+'%')
}
function plate(i, ink) {
  const h=[11,15,13,7][i]
  return `<svg viewBox="0 0 96 52" width="78" aria-hidden="true" fill="${ink}">
    <path d="M22 26 6 13 9 26 6 39Z M34 22 41 4 59 14 52 20 M43 34 59 47 62 33" opacity=".8"/>
    <ellipse cx="52" cy="26" rx="34" ry="${h}"/>
    <g fill="#142722" opacity=".48">
    ${Array.from({length:5},(_,j)=>i===1||i===3?
      `<path d="M${28+j*7} ${29-h} q-6 ${h*.6} -1 ${h} l3 -2Z"/>`:
      `<circle cx="${31+j*6}" cy="${21+(j%2)*4}" r="2"/>`).join('')}</g>
    <path d="M67 18Q61 25 67 34M26 28Q44 32 60 30" fill="none" stroke="#273531" opacity=".45"/>
    <circle cx="75" cy="24" r="3" fill="#142722"/><circle cx="76" cy="23" r="1" fill="white"/>
  </svg>`
}
export function fishJournal(state) {
  const book=state.fishBook||{}
  return `<section class="lake-book"><strong>松湖鱼谱</strong>　${shoals.filter((_,i)=>book[i]>0).length}/4
    <div class="modal-grid-2">${shoals.map(([name,time,,ink],i)=>
      `<div class="modal-tile ${book[i]?'highlight':''}">${plate(i,book[i]?ink:'#7b8d79')}
      <b>${name}</b> <span>${Number(book[i])>0?Number(book[i])+' cm':'—'}</span>
      <small>${time}</small></div>`).join('')}</div>
    <small>集齐四种鱼，获得星光野餐盒</small></section>`
}
