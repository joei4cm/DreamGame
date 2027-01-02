import * as THREE from 'three';
import { CAMPSITES, LANDMARKS, ITEMS } from './data.js';
import { isInWater, getTerrainHeight } from './world.js';
import { trails } from './trails.js';
import {field} from './patch.js';
import { makeFurniture } from './furniture.js';

const plans = {
  garden: { icon: '🌱', name: '香草花圃', cost: { wood: 1 }, label: '采收香草', item: 'herb', r: 1.12 },
  bed: { icon: '🛏️', name: '伙伴软床', cost: { wood: 1, herb: 1 }, label: '恢复活力', r: 1.07 },
  stall: {
    icon: '🍓',
    name: '果酱小铺',
    cost: { wood: 2, berry: 1 },
    label: '领取烤浆果',
    item: 'roastBerry',
    r: 1.28,
  },
  light: { icon: '🏮', name: '星光灯架', cost: { wood: 2 }, label: '夜采星光果', item: 'starberry', r: 1.07 },
};
const within = (p, c, d) => Math.hypot(p.x - c.x, p.z - c.z) < d;
const campsite = (p) => CAMPSITES.find((c) => within(p, c, 6.1));
const clearances = [
  [-2.3, -1.2, 2.3],
  [1.1, 0.6, 1.15],
  [1.2, 2.9, 1.18],
  [-0.2, 2.9, 0.53],
  [0, 4.4, 0.54],
];
const clues = trails.flatMap((t) => t.path.map(([x, z]) => ({ x, z })));
const legalId = (id) => typeof id === 'string' && /^[a-f0-9]{12}$/.test(id);
const plain = (o) => o !== null && typeof o === 'object' && Object.getPrototypeOf(o) === Object.prototype;
const limit = 24;
const empty = [];
// Validate full objects on receipt, including saved layouts. Never echo arbitrary peer fields.
function fits(p, layout) {
  if (
    !plain(p) ||
    Object.keys(p).length !== 5 ||
    !legalId(p.id) ||
    typeof p.type !== 'string' ||
    !Object.hasOwn(plans, p.type) ||
    typeof p.x !== 'number' ||
    !Number.isInteger(p.x * 2) ||
    typeof p.z !== 'number' ||
    !Number.isInteger(p.z * 2) ||
    !Number.isInteger(p.rot) ||
    p.rot < 0 ||
    p.rot > 7
  )
    return false;
  const c = campsite(p),
    r = plans[p.type].r;
  return (
    !!c &&
    !isInWater(p.x, p.z) &&
    !clearances.some(([x, z, d]) => within(p, { x: c.x + x, z: c.z + z }, d + r)) &&
    !clues.some((t) => within(p, t, r + 0.88)) &&
    !LANDMARKS.some((l) => within(p, l, r + 0.7)) &&
    !layout.some((q) => q.id === p.id || within(p, q, r + plans[q.type].r))
  );
}
export function validLayout(layout) {
  if (!Array.isArray(layout) || layout.length > limit) return false;
  for (let i = 0; i < layout.length; i++) if (!fits(layout[i], layout.slice(0, i))) return false;
  return true;
}
export function applyBuild(layout = [], command) {
  if (!validLayout(layout) || !plain(command) || !legalId(command.id)) return null;
  const { op, id, type, x, z, rot } = command;
  const existing = layout.find((q) => q.id === id);
  if (op === 'remove') return existing ? layout.filter((q) => q.id !== id) : null;
  if (
    op === 'add' ? existing || layout.length >= limit : op !== 'move' || !existing || existing.type !== type
  )
    return null;
  const p = { id, type, x, z, rot };
  const others = layout.filter((q) => q.id !== id);
  if (!fits(p, others)) return null;
  return [...others, p];
}
export function buildLocally(s, cmd) {
  const next = applyBuild(s.campBuild, cmd);
  if (!next) return false;
  const piece = (cmd.op === 'remove' ? s.campBuild : next).find((q) => q.id === cmd.id);
  const bill = Object.entries(plans[piece.type].cost);
  if (cmd.op === 'add' && bill.some(([k, n]) => (s.inv[k] || 0) < n)) return false;
  if (cmd.op !== 'move')
    for (const [k, n] of bill) s.inv[k] = (s.inv[k] || 0) + n * (cmd.op === 'remove' ? 1 : -1);
  s.campBuild = next;
  return true;
}
export function benefit(s, p) {
  const plan = plans[p.type];
  const used = (s.campDaily ??= {});
  // One yield per blueprint per day, even when rebuilding in a different room.
  if (used[p.type] === s.day) return '明天再来';
  if (p.type === 'light' && s.time >= 340 && s.time <= 1200) return '夜晚再来';
  if (p.type === 'bed' && s.pet.energy >= 100) return '活力已满';
  used[p.type] = s.day;
  if (plan.item) {
    s.inv[plan.item] = (s.inv[plan.item] || 0) + 1;
    const it = ITEMS[plan.item];
    return it.icon + ' ' + it.name + ' +1';
  }
  s.pet.energy = 100;
  s.pet.jump = 1;
  return '活力已满';
}

export function createBuilder({
  scene,
  camera,
  canvas,
  read,
  save,
  toast,
  sfx,
  canEdit,
  collectibles,
  companions,
}) {
  const dock = document.createElement('div');
  dock.id = 'buildDock';
  dock.innerHTML = `
 <div class="build-title glass-pill">🔨 <strong></strong><span id="woodStock"></span><button type="button" data-act="exit" title="退出建造">✕</button></div>
 <section class="build-tools glass-panel">
   <div class="build-picker">${Object.entries(plans)
     .map(([k, v]) => `<button type="button" data-plan="${k}">${v.icon}<b>${v.name}</b></button>`)
     .join('')}</div>
   <div class="build-note"></div>
   <div class="build-action">
     <button type="button" data-act="rotate">↻ 旋转</button>
     <button type="button" data-act="remove">拆除</button>
     <button type="button" data-act="place"></button>
   </div>
 </section>`;
  document.body.append(dock);
  const find = (q) => dock.querySelector(q);
  const badge = find('.build-title strong'),
    note = find('.build-note'),
    stock = find('#woodStock');
  const place = find('[data-act=place]'),
    remove = find('[data-act=remove]');
  const byId = new Map(),
    ray = new THREE.Raycaster(),
    pointer = new THREE.Vector2();
  const stage = new THREE.Group(),
    ghost = new THREE.Group();
  const outline = new THREE.MeshBasicMaterial({ color: 0xa1ff82, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.96, 1, 48), outline);
  ring.rotation.x = -Math.PI * 0.5;
  const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.145, 0.32, 5), outline);
  arrow.position.z = 1.18;
  arrow.rotation.x = Math.PI * 0.5;
  const points = new THREE.InstancedMesh(
    new THREE.CircleGeometry(0.083, 8),
    new THREE.MeshBasicMaterial({ color: 0xffefac }),
    500,
  );
  points.frustumCulled = false;
  const projection = new THREE.PointLight(0xffb052, 0, 5);
  projection.visible = false;
  const halo = new THREE.Mesh(
    new THREE.RingGeometry(6.04, 6.1, 96),
    new THREE.MeshBasicMaterial({ color: 0xffd688, side: THREE.DoubleSide }),
  );
  halo.rotation.x = -Math.PI * 0.5;
  ghost.add(ring, arrow);
  stage.add(ghost, points, halo);
  stage.visible = false;
  scene.add(stage, projection);
  let isOnline = () => false,
    submit = null,
    previous = null,
    home = null,
    draft = null,
    preview = null,
    down = null;
  let net = false,
    armed = false;
  const layout = () => read().campBuild ?? empty;
  const id = () =>
    Array.from(crypto.getRandomValues(new Uint8Array(6)), (n) => n.toString(16).padStart(2, '0')).join('');
  function canPlace(q) {
    // Ground props use the same deterministic placement on every client.
    return (
      campsite(q) === home &&
      // Only constrain new placements. Older layouts must still load and be movable.
      !(Math.abs(q.x-field.x)<plans[q.type].r+.7&&Math.abs(q.z-field.z)<plans[q.type].r+2.1) &&
      ![[1.77,3.85,.64],[3.35,.36,.78],[1,-.8,.9],[-4.4,1.8,.5]].some(
        ([x,z,r])=>within(q,{x:home.x+x,z:home.z+z},plans[q.type].r+r)
      ) &&
      !collectibles.some((c) => within(c, q, plans[q.type].r + 0.38)) &&
      (q.op === 'move' || layout().length < limit) &&
      fits(
        { id: q.id, type: q.type, x: q.x, z: q.z, rot: q.rot },
        q.op === 'move' ? layout().filter((m) => m.id !== q.id) : layout(),
      )
    );
  }
  function suggest(type) {
    const q = { op: 'add', type, id: id(), x: home.x, z: home.z, rot: 1 };
    let score = Infinity,
      choice;
    const pl = read().player;
    const people = [pl, read().pet];
    for (const m of companions()) people.push(m, { x: m.u, z: m.v });
    for (let z = -6; z <= 6; z++)
      for (let x = -6; x <= 6; x++) {
        const candidate = { ...q, x: home.x + x, z: home.z + z };
        if (!canPlace(candidate)) continue;
        const distance = Math.hypot(pl.x - candidate.x, pl.z - candidate.z);
        const rank =
          Math.abs(distance - 2.72) +
          0.035 * Math.hypot(x, z) +
          (people.some((p) => within(candidate, p, plans[type].r + 0.52)) ? 20 : 0);
        if (rank < score) {
          score = rank;
          choice = candidate;
        }
      }
    draft = choice || q;
    update();
  }
  function update() {
    const { x, z, type, rot, op } = draft,
      editing = op === 'move',
      plan = plans[type],
      s = read();
    const free = net || editing,
      bill = Object.entries(plan.cost);
    const affordable = free || bill.every(([k, n]) => s.inv[k] >= n);
    const ok = canPlace(draft);
    armed = false;
    if (preview?.name !== type) {
      if (preview) ghost.remove(preview);
      preview = makeFurniture(type);
      preview.name = type;
      ghost.add(preview);
    }
    ghost.position.set(x, getTerrainHeight(x, z) + 0.088, z);
    ghost.rotation.y = (rot * Math.PI) / 4;
    ring.scale.setScalar(plan.r);
    arrow.position.z = plan.r + 0.175;
    outline.color.setHex(ok && affordable ? 0x83ff76 : 0xff3519);
    for (const [i, mesh] of byId) mesh.visible = i !== draft.id;
    dock
      .querySelectorAll('[data-plan]')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.plan === type)));
    badge.textContent = home.name;
    stock.textContent = net ? '共建免费' : `🪵 ${s.inv.wood} · 🌿 ${s.inv.herb} · 🍓 ${s.inv.berry}`;
    const cost = free ? '' : bill.map(([k, n]) => ITEMS[k].icon + '×' + n).join(' ') + ' · ';
    const text = editing
      ? '点空地移动'
      : !affordable
        ? '材料不足'
        : !ok
          ? layout().length >= limit
            ? '已达建造上限'
            : '请选择亮点'
          : '点地面预览，点设施编辑';
    note.textContent = cost + text + ' · ' + plan.label;
    remove.hidden = !editing;
    remove.textContent = '拆除';
    place.disabled = !ok || !affordable;
    place.textContent = editing ? '✓ 保存位置' : '✓ 放置';
    let n = 0;
    const m = new THREE.Matrix4().makeRotationX(-Math.PI / 2);
    for (let j = -6; j <= 6; j++)
      for (let i = -6; i <= 6; i++) {
        const x = home.x + i,
          z = home.z + j;
        if (canPlace({ ...draft, x, z })) {
          m.setPosition(x, getTerrainHeight(x, z) + 0.1, z);
          points.setMatrixAt(n++, m);
        }
      }
    points.count = n;
    points.instanceMatrix.needsUpdate = true;
  }
  function close() {
    home = null;
    draft = null;
    down = null;
    stage.visible = false;
    document.body.classList.remove('placing');
    for (const mesh of byId.values()) mesh.visible = true;
  }
  function toggle() {
    if (home) {
      close();
      return;
    }
    if (!canEdit()) return;
    const s = read();
    home = CAMPSITES.find((c) => within(s.player, c, 9));
    if (!home) {
      toast('请靠近营地建造');
      return;
    }
    net = isOnline();
    const occupied = layout().find((q) => within(s.player, q, 1.5));
    stage.visible = true;
    halo.position.set(home.x, getTerrainHeight(home.x, home.z) + 0.18, home.z);
    document.body.classList.add('placing');
    if (occupied) {
      draft = { ...occupied, op: 'move' };
      update();
    } else suggest('garden');
  }
  function commit(cmd) {
    if (net !== isOnline()) {
      close();
      return;
    }
    if (cmd.op !== 'remove' && !canPlace(cmd)) return;
    if (net) {
      if (submit(cmd) === false) return;
    } else {
      if (!buildLocally(read(), cmd)) {
        toast('材料不足');
        return;
      }
      save();
      toast(cmd.op === 'remove' ? '材料已退回' : cmd.op === 'move' ? '位置已保存' : '建好啦，靠近使用');
    }
    sfx.cook();
    close();
  }
  function action(k) {
    if (k === 'exit') close();
    if (k === 'rotate') {
      draft.rot = (draft.rot + 1) % 8;
      update();
    }
    if (k === 'place' && !place.disabled) commit(draft);
    if (k === 'remove' && draft.op === 'move') {
      if (armed) commit({ op: 'remove', id: draft.id });
      else {
        armed = true;
        remove.textContent = '确认拆除';
      }
    }
  }
  dock.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!home || !b) return;
    if (b.dataset.plan) suggest(b.dataset.plan);
    else action(b.dataset.act);
  });
  document.getElementById('btnBuild').addEventListener('click', toggle);
  canvas.addEventListener('pointerdown', (e) => {
    if (!home) return;
    down = e.isPrimary && e.button === 0 ? e : null;
  });
  canvas.addEventListener('pointercancel', () => (down = null));
  canvas.addEventListener('pointerup', (e) => {
    if (
      !home ||
      !down ||
      down.pointerId !== e.pointerId ||
      Math.hypot(e.clientX - down.clientX, e.clientY - down.clientY) > 9
    )
      return;
    down = null;
    const b = canvas.getBoundingClientRect();
    pointer.set((2 * (e.clientX - b.left)) / b.width - 1, 1 - (2 * (e.clientY - b.top)) / b.height);
    ray.setFromCamera(pointer, camera);
    const hit = ray.intersectObjects(
      [...byId.values()].filter((m) => m.visible),
      true,
    )[0];
    const v = new THREE.Vector3(),
      ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), -getTerrainHeight(home.x, home.z));
    for (let i = 0; i < 4; i++) {
      if (!ray.ray.intersectPlane(ground, v)) return;
      ground.constant = -getTerrainHeight(v.x, v.z);
    }
    const existing =
      layout().find((q) => q.id === hit?.object.parent.name) ?? layout().find((q) => within(q, v, 0.85));
    if (existing && campsite(existing) === home) draft = { op: 'move', ...existing };
    else {
      draft.x = Math.round(v.x * 2) / 2;
      draft.z = Math.round(v.z * 2) / 2;
      // Small targets may be hidden by a fingertip. A near miss snaps to a lit grid point.
      if (e.pointerType === 'touch' && !canPlace(draft)) {
        const m = new THREE.Matrix4();
        let distance = 0.98;
        for (let i = 0; i < points.count; i++) {
          points.getMatrixAt(i, m);
          const x = m.elements[12],
            z = m.elements[14],
            r = Math.hypot(v.x - x, v.z - z);
          if (r < distance) {
            distance = r;
            draft.x = x;
            draft.z = z;
          }
        }
      }
    }
    update();
  });
  function sync(dt, time, night) {
    const list = layout();
    if (home && (!canEdit() || net !== isOnline())) close();
    if (previous !== list) {
      previous = list;
      const valid = validLayout(list) ? list : empty;
      for (const [k, m] of byId)
        if (!valid.some((q) => q.id === k && q.type === m.userData.type)) {
          scene.remove(m);
          byId.delete(k);
        }
      for (const q of valid) {
        let mesh = byId.get(q.id);
        if (!mesh) {
          mesh = makeFurniture(q.type);
          mesh.name = q.id;
          mesh.userData.type = q.type;
          mesh.scale.setScalar(0.08);
          scene.add(mesh);
          byId.set(q.id, mesh);
        }
        mesh.position.set(q.x, getTerrainHeight(q.x, q.z), q.z);
        mesh.rotation.y = (q.rot * Math.PI) / 4;
      }
      if (home) {
        if (draft.op === 'move' && !valid.some((q) => q.id === draft.id)) close();
        else update();
      }
    }
    let closest = Infinity;
    for (const m of byId.values()) {
      if (m.scale.x < 1) m.scale.setScalar(Math.min(1, m.scale.x + dt * 3.2));
      if (m.userData.type === 'light') {
        m.children[1].rotation.z = Math.sin(time * 2.8 + m.position.x) * 0.011;
        const d = m.position.distanceToSquared(camera.position);
        if (m.visible && d < closest) {
          closest = d;
          projection.position.copy(m.position);
          projection.position.y += 1.32;
        }
      }
    }
    projection.visible = closest < Infinity && night > 0.01;
    projection.intensity = night * 4.2;
    if (home) preview.position.y = 0.052 + 0.048 * Math.sin(time * 3);
  }
  return {
    sync,
    toggle,
    get focus() {
      return home;
    },
    clearSpot(x, z) {
      const point = { x, z };
      return (
        !collectibles.some((c) => within(c, point, 0.94)) &&
        !CAMPSITES.some((c) =>
          clearances.some(([dx, dz, d]) => within(point, { x: c.x + dx, z: c.z + dz }, d + 0.35)),
        ) &&
        !layout().some((q) => within(q, point, plans[q.type].r + 0.45))
      );
    },
    setNetwork(online, send) {
      isOnline = online;
      submit = send;
    },
    key(k) {
      if (k === 'escape' || k === 'b') close();
      else if (k === 'r') action('rotate');
      else if (k === 'enter' || k === ' ') action('place');
    },
    prompt() {
      const s = read();
      let p,
        dist = 1.95;
      for (const q of layout()) {
        const d = Math.hypot(s.player.x - q.x, s.player.z - q.z);
        if (d < dist) {
          dist = d;
          p = q;
        }
      }
      if (!p || !Object.hasOwn(plans, p.type)) return null;
      const plan = plans[p.type];
      return {
        kind: 'facility',
        obj: p,
        dist,
        label: plan.icon + ' ' + (s.campDaily?.[p.type] === s.day ? '明天再来' : plan.label),
      };
    },
    use(p) {
      toast(benefit(read(), p));
      sfx.gather();
      save();
    },
  };
}
