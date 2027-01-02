import {
  neighbors,
  friend,
  guide,
  visit,
  fullHouse,
  banquet,
  need,
  festive,
  stops,
  pocketMap,
} from './supper.js';
import { RECIPES, ITEMS } from './data.js';

export function hosting({ portrait, read, items, modal, close, sfx, save, addXP, remote, refresh }) {
  const el = (id) => document.getElementById(id);
  const hearts = (n) => '♥'.repeat(friend(read(), n)?.hearts || 0).padEnd(3, '♡');
  const here = () => Math.hypot(read().player.x + 16, read().player.z - 12) < 6.5;
  let pin;
  function target() {
    const s = read();
    if (pin && Math.hypot(s.player.x - pin.x, s.player.z - pin.z) < 2.15) pin = null;
    return pin || guide(s, items);
  }
  const card = (n) => {
    const s = read(),
      food = ITEMS[n.food];
    return `<div class="order"><span>${n.icon} ${n.name}</span><strong>${hearts(n)}</strong>
      <div>${food.icon} ${food.name}</div><div class="ingredients">${Object.entries(
        RECIPES.find((r) => r.id === n.food).need,
      )
        .map(
          ([k, v]) => `<span class="${s.inv[k] < v ? 'missing' : ''}">${ITEMS[k].icon} ${s.inv[k]}/${v}</span>`,
        )
        .join('')}</div>
      </div>`;
  };
  function map() {
    const s = read(),
      goal = target();
    const ready = fullHouse(s) && !festive(s);
    modal(
      '星灯晚餐',
      `<div class="mapSpread">${pocketMap(s, goal)}
      <div>${neighbors.map(card).join('')}</div></div>
      <div class="trailHint">点图标导航</div><div class="trailHint">${goal?.hint ?? '每天都能招待老朋友，收下星光果实。'}</div>
      ${ready ? (here() ? '<button class="btn-warm btn-lg" id="banquet">点亮星灯</button>' : '<p>回主营地，点亮星灯</p>') : ''}`,
    );
    if (el('banquet')) el('banquet').onclick = light;
    for (const icon of document.querySelectorAll('[data-stop]')) {
      icon.onclick = () => {
        const stop = stops[+icon.dataset.stop];
        pin = { ...stop, hint: stop.name };
        if (s.trail) s.trail.active = false;
        sfx.gather();
        close();
      };
      icon.onkeydown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') icon.onclick();
      };
    }
  }
  function light() {
    const s = read();
    if (!banquet(s)) return;
    if (!remote()) {
      s.time = Math.max(1190, s.time);
      s.weatherIdx = 3;
      s.weatherTimer = 105;
    }
    Object.assign(s.player, { x: -16, z: 17.28, rotY: 0.08 });
    s.pet.jump = 1;
    portrait();
    sfx.discover();
    addXP(95);
    close();
    refresh();
    save();
  }
  function done(n) {
    if (!visit(read(), n)) return;
    sfx.cook();
    addXP(40);
    save();
    refresh();
    const regular = friend(read(), n).hearts > 1;
    modal(
      n.icon + ' ' + n.name + '　' + hearts(n),
      `<div class="chat"><p>${regular ? '明天再来吧，树上的星光果又要熟了。' : n.thanks}</p>
      <strong>🎁 ${regular ? '星光果实' : n.gift}</strong>
      <button id="nextStop" class="btn-warm btn-lg">山谷地图</button></div>`,
    );
    el('nextStop').onclick = map;
  }
  function grill(n) {
    modal(
      ITEMS[n.food].name,
      `<div class="chat"><p id="recipeTip">指针到金色区时起锅</p>
      <div class="heat"><i></i></div><button class="btn-warm btn-lg" id="serve">起锅</button></div>`,
    );
    const needle = document.querySelector('.heat i');
    const motion = needle.animate([{ left: '0%' }, { left: '100%' }], {
      duration: 1550 - neighbors.indexOf(n) * 175,
      direction: 'alternate',
      iterations: Infinity,
    });
    el('serve').onclick = () => {
      if (Math.abs(motion.effect.getComputedTiming().progress - 0.5) <= 0.18) done(n);
      else {
        el('recipeTip').textContent = '再试一次，食材还在锅里。';
        sfx.step();
      }
    };
  }
  function talk(n) {
    sfx.greeting(neighbors.indexOf(n));
    const s = read(),
      old = friend(s, n);
    const cooked = s.inv[n.food] > 0,
      can = !need(s, n).length;
    const line = old ? '今天还想和你一起做饭。我给你留了星光果。' : n.line;
    modal(
      n.icon + ' ' + n.name,
      `<div class="chat"><p>${line}</p>${card(n)}
      <button class="btn-warm btn-lg" id="shareDish">${can ? (cooked ? '分享料理' : '一起生火做饭') : '山谷地图'}</button></div>`,
    );
    el('shareDish').onclick = can ? () => (cooked ? done(n) : grill(n)) : map;
  }
  return {
    map,
    talk,
    light,
    target,
    prompt() {
      const s = read();
      if (festive(s)) return;
      const n = neighbors.find(
        (n) => Math.hypot(n.x - s.player.x, n.z - s.player.z) < 2.45 && friend(s, n)?.day !== s.day,
      );
      if (n) return { kind: 'neighbor', label: n.icon + ' ' + n.name, obj: n };
      if (fullHouse(s) && here()) return { kind: 'supper', label: '点亮星灯' };
    },
  };
}
