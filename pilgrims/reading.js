// John Bunyan, The Pilgrim's Progress, Part I. Source and editorial scope in README.
// A bookmark follows the table clock, never the score, hand, or route of a player.
export const textURL = 'https://standardebooks.org/ebooks/john-bunyan/the-pilgrims-progress/text/part-1'
export const leaves = [
  [
    '离开将亡城',
    'What shall I do?',
    '一个衣衫褴褛的人背着重担，捧书流泪。传道者问他能否望见远处的窄门。他只看见一点微光。传道者叫他盯着那光走。',
    'scroll',
    '#e8a163',
  ],
  [
    '灰心沼',
    'Give me thy hand',
    '同伴回头了，基督徒仍在淤泥里朝着离家更远的那一岸挣扎。一个名叫帮助的人问他为什么没有踩着石阶过来，随后伸手把他拉上坚地。',
    'stones',
    '#839f9b',
  ],
  [
    '窄门',
    'Knock, and it shall be opened unto you.',
    '门上写着叩门就给开门。基督徒叩了又叩。守门的善意把他一把拉进门里，原来附近城堡里的弓箭手正盯着门口。',
    'gate',
    '#eab86d',
  ],
  [
    '解说者之家',
    'Bring hither the water, and sprinkle the room',
    '一间从未打扫的屋子，越扫越呛人。一位姑娘洒了水，灰尘才安静下来。解说者说，屋子像人的心，洒下的水所指的是福音。',
    'water',
    '#8cbfb6',
  ],
  [
    '十字架下',
    'his burden loosed from off his shoulders',
    '坡上立着十字架，坡下有一座坟墓。基督徒走到十字架跟前，肩上的重担自行松脱，滚入墓口。他站在原地，望了又望。',
    'cross',
    '#e59874',
  ],
  [
    '艰难山',
    'The lions were chained, but he saw not the chains',
    '在半山的凉亭里，他因贪睡遗落了书卷，只好折返。临近美宫时，两头狮子挡在路旁。守门人指给他看，从路中央走就能平安经过。',
    'roll',
    '#d3ad7a',
  ],
  [
    '屈辱谷',
    'when I fall, I shall arise',
    '亚玻伦把基督徒摔倒在地，剑也飞了出去。最后一击落下之前，他重新抓住了剑。战斗结束，有人递来生命树的叶子，他把叶子敷在伤处。',
    'sword',
    '#bf7870',
  ],
  [
    '浮华市集',
    'We buy the truth.',
    '有人嘲弄地问基督徒和忠信要买什么。两人答道，我们买真理。忠信在这里殉道。看见两人言行的盼望，后来与基督徒结伴上路。',
    'stall',
    '#d79172',
  ],
  [
    '疑惑堡',
    'I have a key in my bosom, called Promise',
    '为避开硌脚的路，两人误入旁路草地，被绝望巨人囚禁。祷告了一夜，天将亮时，基督徒忽然想起，自己怀里就有一把名叫应许的钥匙。',
    'key',
    '#8692a4',
  ],
  [
    '佳美山',
    'the gates of the Celestial City',
    '牧人领两人登上清明山，借给他们一支望远镜。他们的手还在发抖。镜中似乎出现了城门，还闪着一点荣耀的光。',
    'glass',
    '#98b985',
  ],
  [
    '渡河',
    'Be of good cheer, my brother, I feel the bottom, and it is good.',
    '天城前横着一条没有桥的河。基督徒觉得自己就要沉下去。盼望托住弟兄的头，告诉他，振作起来，我已经踩到河底，地很结实。',
    'river',
    '#77b6c6',
  ],
  [
    '天城',
    'the City shone like the sun',
    '两个旅人把凭据交给守门人。门为他们开启时，做梦的人也从后面望了进去。他看见发光的城、铺金的街、人手里的棕枝和金琴。',
    'city',
    '#f4c261',
  ],
]
export const bookmark = (g) => (g ? Math.max(0, Math.min(11, (g.round - 1) * 3 + g.step - 1)) : 0)
const vignettes = {
  scroll:
    'M-37 -48H33Q51 -48 45 -33H29V40H-40Q-29 25 -29 -30Q-48 -30 -37 -48ZM-27 -30H31M-18 -14H18M-18 -3H11M-18 8H19M-18 19H5M-40 40Q-27 22 31 29Q47 38 31 44Z',
  stones:
    'M-74 37L-64 17L-25 16L-14 35L-45 42ZM-5 8L3 -7L31 -7L39 6L13 11ZM37 -17L43 -28L68 -29L74 -21L62 -16ZM-70 7L-62 -18L-50 4L-53 -29L-46 -37L-46 -8L-34 -36L-29 -33L-34 -5L-18 -19L-13 -15L-33 8Z',
  gate: 'M-47 50V-15A47 47 0 0 1 47 -15V50ZM-33 50V-14A33 33 0 0 1 33 -14V50M-20 50V-40M-6 50V-46M7 50V-46M20 50V-40M30 -15H6L10 -9H30M30 35H6L10 28H30M-25 11a7 7 0 1 0 14 0a7 7 0 1 0 -14 0',
  water:
    'M-24 -44Q-2 -30 28 -44Q15 -15 33 2C63 49 1 58 -34 39Q-60 21 -32 -4Q-10 -17 -24 -44ZM26 -24C64 -46 65 18 34 17L32 8C52 8 53 -29 25 -16ZM-38 5H32M-43 23H37M-32 7L-23 21L-13 7L0 21L14 7L25 21L31 10',
  cross: 'M-6 56V-20H-39V-32H-6V-63H6V-32H39V-20H6V56ZM-64 56Q-4 40 66 56Z',
  roll: 'M-46 -23L-31 -44L37 -6Q50 5 31 29L-41 -9Z M-26 -39Q-43 -28 -41 -9M-17 -36Q-35 -24 -32 -4M28 -10Q18 -10 12 18M-2 -26L-16 5L-26 37L-11 27L-6 43L3 7L9 -20ZM-18 1A12 12 0 1 0 6 1A12 12 0 1 0 -18 1',
  sword:
    'M-49 45L-21 17L-42 -4L-35 -11L-18 3L31 -48L55 -55L48 -32L-4 16L10 34L2 42L-16 24L-41 53ZM-15 9L44 -43M-28 25L-22 31M-34 32L-28 38M-41 39L-35 45',
  stall:
    'M-47 43V-12H-59L-42 -44H42L59 -12H47V43H38V-12H-38V43ZM-59 -12H59M-23 -44L-34 -12M0 -44V-12M23 -44L34 -12M-54 10H54V46H-54ZM-52 19H52M-41 23V43M-30 23V43M-19 23V43M-8 23V43M4 23V43M15 23V43M26 23V43M37 23V43',
  key: 'M-20 -2C-50 -4 -58 -32 -38 -48C-13 -67 17 -47 7 -22L54 25L34 47L24 36L30 28L22 21L14 28L4 18L14 10L-5 -9ZM-33 -38A13 13 0 1 0 -15 -20A13 13 0 1 0 -33 -38Z',
  glass:
    'M-61 32L-25 6L-27 1L8 -22L5 -27L46 -54L65 -21L22 1L19 -4L-16 16L-14 20L-53 42ZM39 -48L57 -18M33 -44L52 -14M-25 6L-16 16M8 -22L19 -4M-54 28L-47 38M-5 9L-27 52H-20L0 17L20 52H27L5 6',
  river:
    'M-77 -8Q-46 -34 -14 -8T48 -8L66 -20Q50 10 22 6Q0 1 -17 -5T-77 -8ZM-65 24Q-43 -3 -9 20T65 15Q28 51 -14 25Q-29 15 -65 24ZM21 -34A10 10 0 1 0 1 -34A10 10 0 1 0 21 -34',
  city: 'M-65 49V-12H-72L-50 -46L-29 -12H-37V3H-22V-30H-28L0 -66L28 -30H22V3H37V-12H29L50 -46L72 -12H65V49ZM-13 49V25A13 13 0 0 1 13 25V49M-70 -12H-32M-25 -30H25M29 -12H71M-54 5V-3H-46V5ZM46 5V-3H54V5ZM-4 -11V-21H4V-11Z',
}
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
export function vignette(i) {
  const [, , , icon, sky] = leaves[i]
  const img = document.createElement('div')
  img.className = 'vignette'
  img.setAttribute('aria-hidden', 'true')
  img.innerHTML = `<svg viewBox="0 0 620 212">
 <defs>
 <pattern id="hatch" width="7" height="9" patternUnits="userSpaceOnUse"><path d="M0 9L7 1M-1 3L4 -2" stroke="#392722" opacity=".28"/></pattern>
 <linearGradient id="dusk" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset="1" stop-color="#fff1c6"/></linearGradient>
 <path id="ridge" d="M0 144L87 77L105 90L151 60L240 131L375 142L466 53L504 91L555 56L620 105V215H0Z"/>
 <path id="fir" d="M0 0L-10 24L-5 21L-17 43L-8 41L-22 62L-3 60V74H3V60L22 62L9 40L17 43L6 21L11 24Z"/>
 </defs>
 <rect width="620" height="212" fill="url(#dusk)"/>
 <g transform="translate(310 106)" stroke="#fff7bc">${repeat(70, (n) => `<path transform="rotate(${(n * 360) / 70})" d="M0 70V${90 + ((n * 257) % 77)}" opacity=".55" stroke-width="${(n % 3) + 1}"/>`)}</g>
 <g class="cloud"><path d="M4 55q7 -14 44 -10q18 -26 40 -9q35 -5 42 14ZM437 35q17 -12 39 -10q16 -19 44 -7q17 -2 32 11Z" fill="#fff7d3" opacity=".65"/></g>
 <use href="#ridge" fill="#706358"/><use href="#ridge" fill="url(#hatch)"/>
 <path d="M0 108Q138 128 264 176Q437 113 620 126V212H0Z" fill="#4c6351"/>
 <path d="M0 159Q163 101 375 180Q465 184 620 121V212H0Z" fill="#304038"/>
 ${repeat(33, (n) => `<use href="#fir" transform="translate(${n % 2 ? 620 - ((n * 77) % 184) : (n * 39) % 181} ${80 + ((n * 47) % 95)}) scale(${0.49 + (n % 6) * 0.17})" fill="${n % 3 ? '#26342e' : '#3b5145'}" stroke="#27211f" stroke-width="2"/>`)}
 <path d="M0 179Q132 153 288 199Q468 129 620 164V212H0Z" fill="#26322f"/>
 <rect width="620" height="212" fill="url(#hatch)" opacity=".52"/>
 <g transform="translate(310 106)" stroke="#493124">
 <circle r="94" fill="#ffe0a0" stroke-width="3"/><circle r="88" fill="#ffedc2" stroke-width="5" stroke-dasharray="1 5"/>
 <circle r="82" fill="url(#hatch)" opacity=".55"/>
 <path d="${vignettes[icon]}" fill="${sky}" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>
 </g>
 <rect x="7" y="7" width="606" height="198" rx="7" fill="none" stroke="#ffdb98" stroke-width="2"/></svg>`
  return img
}
