// Themes are local to a screen. Edition and forecast come from the host.
export const themes = [
  ['classic', '季风航线', '#318681', '#ffe3a1', '#305a57'],
  ['lantern', '南洋灯市', '#402559', '#ff9761', '#211737'],
  ['jade', '翡翠群岛', '#39bebb', '#fff3a2', '#146653'],
]
export const tradeRules = [
  ['丰富版 · 季风商会', '每航竞价前公布一次预报。点顶部公报查看本航事件、各船首段修正和公开合约。'],
  [
    '风向与港务',
    '顺风或逆风让所有船首段多走或少走一步。横风或回流只影响 A、C 两船，方向相反。港务或修船奖励给有船停靠的对应工位各加 4 元，保险赔付不变。',
  ],
  [
    '贸易合约',
    '排好起点后，从船长起每人可以付 2 元选一船，或放弃。让自己的船员随这艘船正常入港，且未被劫，才能领赏。失败不退签金。',
  ],
  ['签约顺序', '赏金为 12 减起点步数，再减该船已有合约数，最低 4 元。起点越远、签得越早，赏金越高。'],
]
export function themeDeck(active) {
  return themes
    .map(
      ([
        id,
        name,
        sky,
        sun,
        sea,
      ]) => `<button data-key="theme/${id}" aria-pressed="${id === active}" style="--sky:${sky};--sun:${sun};--ocean:${sea}">
   <svg class="port" aria-hidden="true" viewBox="0 0 76 44" fill="none">
    <rect width="76" height="44" rx="3" fill="var(--sky)"/>
    <circle cx="53" cy="15" r="11" fill="var(--sun)"/>
    <path d="M0 26 9 17 17 24 29 20 54 30 68 22 76 24V44H0Z" fill="var(--ocean)"/>
    <path d="M38 4V32M20 31H57L52 36H27Z" stroke="#361e16" stroke-width="2" fill="#71352b"/>
    <path d="M36 7Q32 17 21 27L36 25ZM40 9Q54 16 55 26L40 24Z" fill="var(--sun)" stroke="#5c321a" stroke-width=".8"/>
    <path stroke="#ffdc9c" d="M8 34h11M53 38h16M24 40h19M60 32h10"/>
    ${id === 'lantern' ? '<path d="M0 0 Q38 17 76 0" stroke="#34172b"/><g fill="#ffb040" stroke="#d64424" stroke-width="2"><circle cx="10" cy="8" r="4"/><circle cx="23" cy="11" r="4"/><circle cx="66" cy="8" r="4"/></g>' : ''}
    ${id === 'jade' ? '<path d="M9 32Q9 20 14 13M4 14Q10 6 15 13Q24 8 25 17M14 13L11 5M15 12L20 4" stroke="#104839" stroke-width="3"/>' : ''}
   </svg><span>${name}</span></button>`,
    )
    .join('')
}
