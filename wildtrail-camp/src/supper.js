import { field } from './patch.js';
import { RECIPES, ITEMS, CAMPSITES } from './data.js';
import { DOCK } from './world.js';
import { paths, randomSource } from './grove.js';

export const neighbors = [
  {
    id: 'post',
    icon: '🦝',
    name: '邮差阿栗',
    x: -14.23,
    z: 15.85,
    food: 'roastBerry',
    gift: '风车信箱',
    line: '最后一封信是给你的。要不要在这里办一场星灯晚餐？我想闻闻浆果烤出糖汁的味道。',
    thanks: '我来挂风车信箱。去花谷看看吧，绒绒一直在等人尝她种的香草。',
  },
  {
    id: 'garden',
    icon: '🐰',
    name: '花匠绒绒',
    x: -2.23,
    z: -12.15,
    food: 'shroomSoup',
    gift: '花篮',
    line: '山里的夜很凉。两朵蘑菇、一把香草，就能熬一锅热汤。',
    thanks: '我会带花来。山顶的熊师傅说，要是有人能钓到鲜鱼，他就带上压箱底的餐具。',
  },
  {
    id: 'chef',
    icon: '🐻',
    name: '熊师傅',
    x: 21.77,
    z: -12.15,
    food: 'grilledFish',
    gift: '野餐布',
    line: '我的第一份工作是在松湖摆渡。把鱼皮烤到焦脆，才有小时候的香味。',
    thanks: '好香！野餐布和餐具就交给我。我们在向阳主营地的篝火边碰头。',
  },
];

export const friend = (s, n) => s.friends?.[n.id];
export const fullHouse = (s) => neighbors.every((n) => friend(s, n));
export const festive = (s) => s.supperDay === s.day;
export const need = (s, n) =>
  s.inv[n.food] > 0
    ? []
    : Object.entries(RECIPES.find((r) => r.id === n.food).need).filter(([k, v]) => !(s.inv[k] >= v));

export function visit(s, n) {
  if (friend(s, n)?.day === s.day || need(s, n).length) return false;
  if (s.inv[n.food] > 0) s.inv[n.food]--;
  else {
    for (const [k, v] of Object.entries(RECIPES.find((r) => r.id === n.food).need)) s.inv[k] -= v;
    s.stats.cooked++;
  }
  const hearts = Math.min(3, (friend(s, n)?.hearts || 0) + 1);
  (s.friends ??= {})[n.id] = { hearts, day: s.day };
  if (hearts > 1) s.inv.starberry += hearts - 1;
  return true;
}
export function banquet(s) {
  if (!fullHouse(s) || festive(s) || Math.hypot(s.player.x + 16, s.player.z - 12) > 6.5) return false;
  s.supperDay = s.day;
  s.inv.starPicnic++;
  s.pet.bond = Math.min(100, s.pet.bond + 16);
  return true;
}

export function guide(s, items) {
  const n = neighbors.find((n) => !friend(s, n));
  if (!n) return s.supperDay ? null : { ...CAMPSITES[0], hint: '回主营地，点亮星灯' };
  const key = need(s, n)[0]?.[0];
  if (!key) return { ...n, hint: ['招待邮差阿栗', '给绒绒送蘑菇汤', '给熊师傅送烤鱼'][neighbors.indexOf(n)] };
  if (key === 'fish') return { ...DOCK, name: '松湖栈道', hint: '去湖边钓一条鱼' };
  let best,
    dist = Infinity;
  for (const c of items) {
    if (c.type !== key || c.picked) continue;
    const d = (c.x - s.player.x) ** 2 + (c.z - s.player.z) ** 2;
    if (d < dist) {
      best = c;
      dist = d;
    }
  }
  return {
    ...(best ?? n),
    name: ITEMS[key].name,
    hint: { wood: '捡些干柴', herb: '采一株风铃草药', berry: '收集山野浆果', mushroom: '在林下找蘑菇' }[key],
  };
}
// Offset labels have short leader lines so the location under a pin stays exact.
export const stops = [
  { ...CAMPSITES[0], icon: '🦝', label: '主营地', dx: -10, dz: 7 },
  { ...CAMPSITES[1], icon: '🐰', label: '花谷', dx: -6, dz: -7 },
  { ...CAMPSITES[2], icon: '🐻', label: '山顶', dx: 4, dz: -7 },
  { ...field, icon: '🌱', label: '菜地', dx: 0, dz: 9 },
  { ...DOCK, name: '松湖栈道', icon: '🎣', label: '松湖', dx: 7, dz: 7 },
];

export function pocketMap(s, goal) {
  const random = randomSource(17);
  const groups = [
    [-36, -21],
    [-27, 0],
    [-27, 32],
    [-3, 33],
    [9, 4],
    [33, 1],
    [35, -13],
    [30, 30],
    [-35, 10],
  ];
  const pines = groups
    .flatMap(([x, z]) =>
      Array.from({ length: 7 }, (_, i) => {
        const dx = x + random() * 10 - 5,
          dz = z + random() * 9 - 4;
        return `<use href="#pine" x="${dx}" y="${dz}" fill="${['#348265', '#215f56', '#6ea14f'][i % 3]}"/>`;
      }),
    )
    .join('');
  const pins = stops
    .map((p, i) => {
      const x = p.x + p.dx,
        z = p.z + p.dz;
      return `<g role="button" tabindex="0" aria-label="${p.name}" data-stop="${i}">
      <path d="M${p.x} ${p.z}L${x} ${z}" stroke="#885539" stroke-width=".7"/>
      <circle cx="${p.x}" cy="${p.z}" r=".95" fill="#885539"/>
      <g transform="translate(${x} ${z})">
        <circle r="4.9" fill="#fffae2" stroke="#895b38" stroke-width=".52"/>
        <rect x="-7.2" y="3.8" width="14.4" height="4.96" rx="1.8" fill="#315948"/>
        <text text-anchor="middle" y="2.1" font-size="6">${p.icon}</text>
        <text x="0" y="7.4" fill="#fff9dc" text-anchor="middle" font-size="3.4" font-weight="bold">${p.label}</text>
        <rect x="-7.4" y="-5" width="14.8" height="14" fill="transparent"/>
      </g></g>`;
    })
    .join('');
  const goalMark = goal
    ? `<path d="M${s.player.x} ${s.player.z}L${goal.x} ${goal.z}" stroke="#8a4927" stroke-width=".67" stroke-dasharray="1 1"/><circle cx="${goal.x}" cy="${goal.z}" r="2.74" stroke="#e45e28" stroke-width=".83" fill="#ffe39491"/>`
    : '';
  return `<svg class="pocket" viewBox="-44 -44 88 88" aria-label="山谷地图">
    <defs>
      <g id="pine"><path stroke="#824d2a" stroke-width=".67" d="M0 0v2"/><path d="M-2 1L0 -4L2 1z"/><path d="M-1.6 -1L0 -5L1.6 -1z"/></g>
      <g id="summit"><path d="M-8 4L0 -8L8 4Z" fill="#758e88"/><path d="M0 -8L8 4H0Z" fill="#516e72"/>
        <path d="M-3.6 -2.6L0 -8L3.9 -2.1L1 -3L0 -1L-1.2 -3.3Z" fill="#fff6dc"/></g>
    </defs>
    <rect x="-44" y="-44" width="88" height="88" rx="4" fill="#c5db89"/>
    <path d="M-44 -40Q-12 -44 44 -39V-17Q32 -9 22 -12T-5 -18Q-34 -8 -44 -21Z" fill="#91ba85"/>
    <path d="M-39 -33Q-20 -25 2 -32T41 -32" stroke-width="9" fill="none" stroke="#659a76"/>
    ${[...Array(7)].map((_, i) => `<use href="#summit" x="${i * 11 - 33}" y="${-31 + Math.sin(i * 3.8) * 3}"/>`).join('')}
    <path d="M-43 42Q-41 26 -24 30T15 31Q35 33 42 8V42Z" fill="#8ebb6e"/>
    <ellipse cx="-6" cy="-15" rx="15" ry="10" fill="#ebcf80"/>
    ${Array.from({ length: 38 }, () => `<circle cx="${random() * 22 - 18}" cy="${random() * 12 - 20}" r=".66" fill="${random() > 0.5 ? '#ec8564' : '#fff9d6'}"/>`).join('')}
    ${pines}
    <ellipse cx="20" cy="14" rx="8.3" ry="6.3" stroke="#fff0af" stroke-width="1.16" fill="#52b0c0"/>
    <path d="M1 -4 Q6 9 2 22 T1 40" stroke="#52b0c0" stroke-width="4.5" fill="none"/>
    <path d="M17 14q1 -1 2 0t2 0m-1 -3q1 -1 2 0t2 0" fill="none" stroke="#d1fbf0" stroke-width=".55"/>
    ${paths.map((d) => `<path d="${d}" fill="none" stroke="#fff0c2" stroke-width="2" stroke-linecap="round"/>`).join('')}
    <path stroke="#946039" stroke-width="2.8" stroke-dasharray=".9 .3" d="M1 10H7"/>
    ${pins}
    <g pointer-events="none">${goalMark}
      <circle cx="${s.player.x}" cy="${s.player.z}" r="1.65" fill="#15548b" stroke="white" stroke-width=".52"/>
      <rect x="-43" y="-43" width="86" height="86" rx="3" stroke="#746f47" stroke-width=".45" stroke-dasharray=".9 .72" fill="none"/>
    </g>
  </svg>`;
}
