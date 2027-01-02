import * as T from 'three';
import { ITEMS } from './data.js';
import { getTerrainHeight } from './world.js';
import { craft, pivot } from './workshop.js';

// Garden time belongs to the traveller, even when the host changes the sky.
export const field = { x: -9.3, z: 13.8, name: '林边小菜地' };
export const crops = ['berry', 'herb', 'mushroom'];
export const ready = (p) => p?.growth >= 1;

export function tend(s, i, key) {
  if (!Number.isInteger(i) || i < 0 || i > 2) return;
  const garden = (s.garden ??= [null, null, null]);
  const plot = garden[i];
  if (!plot && crops.includes(key)) {
    garden[i] = { key, wet: s.weatherIdx === 2, growth: 0 };
    return 'sown';
  }
  if (!plot || key) return;
  if (!plot.wet) {
    plot.wet = true;
    return 'watered';
  }
  if (ready(plot)) {
    s.inv[plot.key] += 2;
    garden[i] = null;
    s.stats.gathered++;
    return 'picked';
  }
}
export function grow(s, minutes) {
  if (!(minutes > 0) || !s.garden) return;
  for (const p of s.garden) {
    if (!p || ready(p)) continue;
    if (s.weatherIdx === 2) p.wet = true;
    if (p.wet) p.growth = Math.min(1, p.growth + minutes / 60);
  }
}

export function vegetableGarden(scene, { read, modal, save, sfx }) {
  const bed = craft(),
    root = pivot(scene, field.x, getTerrainHeight(field.x, field.z), field.z);
  const plots = [-1.51, 0, 1.51].map((z, i) => {
    const base = pivot(root, 0, 0, z);
    bed.box(0x774129, 0, 0.143, z, 1.34, 0.235, 1.3);
    for (const s of [-1, 1]) {
      bed.box(0xb77139, s * 0.687, 0.095, z, 0.111, 0.427, 1.428);
      bed.box(0xe3ab61, 0, 0.095, z + s * 0.664, 1.3, 0.427, 0.104);
    }
    const bush = craft(),
      fruit = craft(),
      mushroom = craft();
    for (let k = 0; k < 5; k++) {
      const x = 0.4 * Math.sin(k * 2.4),
        d = 0.4 * Math.cos(k * 2.4);
      bush.ball(0x508a3a, x, 0.29, d, 0.246, 0.325, 0.242, x);
      bush.ball(0x9ec143, x * 0.74, 0.412, d * 0.86, 0.186, 0.249, 0.229, -x);
      fruit.ball(0xe45055, x, 0.537, d + 0.073, 0.151);
      mushroom.ball(0xffdfa3, x, 0.18, d, 0.095, 0.23, 0.107);
      mushroom.ball(0xb54d24, x, 0.326, d, 0.209, 0.147, 0.201);
      mushroom.ball(0xffe4b6, x, 0.439, d, 0.076, 0.039, 0.073);
    }
    const leaves = bush.mesh(base),
      cap = mushroom.mesh(base),
      berry = fruit.mesh(base);
    const earth = new T.Mesh(new T.BoxGeometry(1.27, 0.025, 1.22), new T.MeshLambertMaterial());
    earth.position.y = 0.26;
    base.add(earth);
    for (const mesh of [leaves, cap, berry]) mesh.position.y = 0.26;
    return (s) => {
      const p = s.garden?.[i];
      earth.material.color.setHex(p?.wet ? 0x482919 : 0x90532e);
      leaves.visible = !!p && p.key !== 'mushroom';
      berry.visible = p?.key === 'berry' && ready(p);
      cap.visible = p?.key === 'mushroom';
      if (p) (cap.visible ? cap : leaves).scale.setScalar(0.29 + 0.71 * p.growth);
    };
  });
  bed.mesh(root, true, true);
  function open() {
    const s = read();
    modal(
      field.name,
      `<p>选一包种子，浇水后生长一小时。下雨会自动浇水。</p>
      ${plots
        .map((_, i) => {
          const p = s.garden?.[i];
          const btn = (text, key = '') =>
            `<button class="btn-warm btn-sm" data-plot="${i}" data-key="${key}">${text}</button>`;
          const row = p
            ? `${ITEMS[p.key].icon} ${ITEMS[p.key].name} ${!p.wet ? btn('浇水') : ready(p) ? btn('收获 ×2') : Math.floor(p.growth * 100) + '%'}`
            : crops.map((k) => btn(ITEMS[k].icon + ' ' + ITEMS[k].name, k)).join('');
          return `<section class="modal-tile crop"><b>${i + 1}</b> ${row}</section>`;
        })
        .join('')}`,
    );
    document.querySelectorAll('[data-plot]').forEach(
      (btn) =>
        (btn.onclick = () => {
          if (!tend(s, +btn.dataset.plot, btn.dataset.key)) return;
          sfx.gather();
          save();
          open();
        }),
    );
  }
  return {
    open,
    update(s, minutes) {
      grow(s, minutes);
      for (const draw of plots) draw(s);
    },
    prompt(p) {
      return Math.abs(p.x - field.x) < 2.25 && Math.abs(p.z - field.z) < 2.56;
    },
  };
}
