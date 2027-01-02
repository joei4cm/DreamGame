import { expression } from './camper.js';
import * as T from 'three';
import { createExplorer, createPetModel } from './models.js';
import { getTerrainHeight, isInWater } from './world.js';
import { PET_TYPES } from './data.js';
import { invitation, validCode } from './circle.js';

const inks = ['#38735a', '#bb5140', '#4059b0', '#9150a9'];
const $ = (id) => document.getElementById(id);
function camper(member) {
  const person = createExplorer(parseInt(inks[member.slot].slice(1), 16));
  const pet = createPetModel(member.pet);
  const root = new T.Group();
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 72;
  const c = canvas.getContext('2d');
  c.fillStyle = inks[member.slot];
  c.beginPath();
  c.roundRect(3, 3, 314, 66, 30);
  c.fill();
  c.strokeStyle = '#fff2bd';
  c.lineWidth = 4;
  c.stroke();
  c.fillStyle = 'white';
  c.textAlign = 'center';
  c.font = 'bold 35px sans-serif';
  c.fillText(member.slot + 1 + ' · ' + member.name, 160, 48, 282);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  const badge = new T.Sprite(
    new T.SpriteMaterial({ map: texture, transparent: true, depthWrite: false, toneMapped: false }),
  );
  badge.scale.set(2.28, 0.51, 1);
  badge.position.y = 2.55;
  person.root.add(badge);
  root.add(person.root, pet.root);
  person.root.position.set(member.x, 0, member.z);
  pet.root.position.set(member.u, 0, member.v);
  return { root, person, pet, badge, texture, kind: member.pet, name: member.name };
}
function release(obj) {
  obj.root.removeFromParent();
  obj.texture.dispose();
  obj.root.traverse((m) => {
    if (m.isMesh) m.geometry.dispose();
    m.material?.dispose();
  });
}
function ease(obj, x, z, a, speed) {
  const pos = obj.position;
  const k = Math.hypot(pos.x - x, pos.z - z) > 7 ? 1 : speed;
  pos.x += (x - pos.x) * k;
  pos.z += (z - pos.z) * k;
  pos.y = getTerrainHeight(pos.x, pos.z);
  obj.rotation.y += Math.atan2(Math.sin(a - obj.rotation.y), Math.cos(a - obj.rotation.y)) * k;
}
function wave(parts, on, t) {
  parts.leftArm.rotation.z = on ? -2.28 + Math.sin(t * 12) * 0.44 : 0;
}
export function visitors(scene, player, party) {
  const list = new Map();
  let slot = 0;
  function update(dt, t) {
    if (slot !== party.slot) {
      slot = party.slot;
      player.parts.jacketMat.color.set(slot ? inks[slot] : 0x3b7660);
    }
    if (!party.active && !list.size && !party.waving) {
      wave(player.parts, false, t);
      return;
    }
    const others = party.members.filter((m) => m.slot !== party.slot);
    for (const [slot, obj] of list) {
      const m = others.find((p) => p.slot === slot);
      if (!m || m.pet !== obj.kind || m.name !== obj.name) {
        release(obj);
        list.delete(slot);
      }
    }
    wave(player.parts, party.waving, t);
    for (const m of others) {
      let obj = list.get(m.slot);
      if (!obj) {
        obj = camper(m);
        scene.add(obj.root);
        list.set(m.slot, obj);
      }
      const { person, pet, badge } = obj;
      const k = 1 - Math.exp(-dt * 15);
      ease(person.root, m.x, m.z, m.a, k);
      ease(pet.root, m.u, m.v, m.b, k);
      pet.parts.scarf.visible=m.gear>=2;
      pet.parts.hat.visible=m.gear>=3;
      pet.parts.starBadge.visible=m.gear>=4;
      const sw = m.moving ? Math.sin(t * 11) * 0.53 : 0;
      const a = person.parts;
      a.leftLeg.rotation.x = sw;
      expression(a,t,sw,m.moving);
      a.rightLeg.rotation.x = -sw;
      a.leftArm.rotation.x = -sw * 0.72;
      a.rightArm.rotation.x = sw * 0.72;
      a.bodyPivot.position.y = Math.abs(sw) * 0.14;
      wave(a, m.wave, t);
      badge.position.y = 2.55 + (m.wave ? 0.16 * Math.sin(t * 7) : 0);
      pet.parts.tailPivot.rotation.y = Math.sin(t * 8) * 0.37;
      pet.parts.legs.forEach((leg, i) => (leg.rotation.x = (i % 2 === 0 ? 1 : -1) * sw));
    }
  }
  update.nearby = (at) => party.members.filter(m=>m.slot!==party.slot && Math.hypot(at.x-m.x,at.z-m.z)<=8)
    .sort((a,b)=>a.slot-b.slot).map(m=>list.get(m.slot)).filter(Boolean);
  return update;
}
export function roomPanel({ get, party, portrait, clearSpot, open, close, visible, toast, locked }) {
  const button = $('btnParty');
  const title = '🏕️ 一起露营';
  let arriving = false;
  function meet(guest, quiet = false) {
    if (!guest) return;
    const s = get();
    for (let i = 0; i < 24; i++) {
      const angle = ((i + party.slot * 3) * Math.PI) / 6;
      const radius = i < 12 ? 1.85 : 3.2;
      const x = guest.x + Math.cos(angle) * radius,
        z = guest.z + Math.sin(angle) * radius;
      if (Math.max(Math.abs(x), Math.abs(z)) > 40.8 || isInWater(x, z) || !clearSpot(x, z)) continue;
      if (party.members.some((m) => m.slot !== party.slot && Math.hypot(m.x - x, m.z - z) < 1.1)) continue;
      Object.assign(s.player, { x, z, rotY: Math.atan2(guest.x - x, guest.z - z) });
      Object.assign(s.pet, { x, z });
      if (!quiet) {
        close();
        party.wave();
      }
      return;
    }
    if (!quiet) toast('附近没有空地');
  }
  function panel() {
    if (locked()) return;
    const code = party.code;
    const share = location.href.split('#')[0] + '#camp=' + code;
    const joined = party.role === 'host' || party.role === 'guest';
    const mode = party.role === 'host' ? '房主' : '访客';
    const content = joined
      ? `
      <div class="room-head"><b>${mode}</b><strong>${party.members.length} / 4</strong></div>
      <div class="room-list"></div>
      <div class="room-invite"><input id="inviteURL" readonly aria-label="邀请链接"><button id="shareRoom" class="btn-warm">复制邀请链接</button></div>
      <div class="room-actions"><button id="wave" class="btn-soft">👋 挥手打招呼</button>
      <button id="portrait" class="btn-warm" ${party.members.length<2?'disabled':''}>📸 伙伴合影</button></div>`
      : party.active
        ? `<strong>${party.status}</strong>`
        : `
      <button id="hostCamp" class="btn-warm">创建共建营地</button>
      <div class="room-invite"><input id="joinCode" maxlength="500" placeholder="粘贴邀请链接"><button id="joinCamp" class="btn-soft">加入</button></div>
      <small id="connectIssue">${party.status}</small>`;
    open(
      title,
      `<div class="party-card">${content}
      <small>最多四人，自由共建。房主保留共建布局，个人营地和手账各自保存。</small>
      <small>仅分享给信任的朋友。房主离开后，本次联机结束。</small>
      ${party.active ? '<button class="btn-soft" id="partCamp">退出联机</button>' : ''}</div>`,
    );
    if (joined) {
      $('inviteURL').value = share;
      $('shareRoom').onclick = async () => {
        try {
          await navigator.clipboard.writeText(share);
          $('shareRoom').textContent = '已复制';
        } catch {
          $('inviteURL').select();
          $('shareRoom').textContent = '请手动复制';
        }
      };
      $('portrait').onclick = portrait;
      $('wave').onclick = () => {
        party.wave();
        close();
      };
      const box = document.querySelector('.room-list');
      for (const m of party.members) {
        const row = document.createElement('div');
        row.style.borderLeftColor = inks[m.slot];
        const label = document.createElement('span');
        label.textContent = m.slot + 1 + ' · ' + PET_TYPES[m.pet].emoji + ' ' + m.name;
        row.append(label);
        const act = document.createElement(m.slot === party.slot ? 'b' : 'button');
        act.textContent = m.slot === party.slot ? '我' : '去会合';
        if (m.slot !== party.slot) act.onclick = () => meet(party.members.find((o) => o.slot === m.slot));
        row.append(act);
        box.append(row);
      }
    } else if (!party.active) {
      $('hostCamp').onclick = () => party.start();
      $('joinCamp').onclick = () => {
        const s = $('joinCode').value.trim(),
          id = invitation(s) || s;
        if (validCode(id)) party.start(id);
        else $('connectIssue').textContent = '邀请链接无效';
      };
    }
    if (party.active)
      $('partCamp').onclick = () => {
        party.leave();
        close();
      };
  }
  button.onclick = panel;
  return {
    update() {
      if (party.role === 'guest' && button.dataset.role !== 'guest') arriving = true;
      if (arriving && party.role === 'guest' && party.members.some((m) => m.slot === party.slot)) {
        arriving = false;
        const { x, z } = get().player;
        const overlap = party.members.find(
          (m) => m.slot !== party.slot && Math.hypot(m.x - x, m.z - z) < 0.95,
        );
        if (overlap) meet(overlap, true);
      }
      button.dataset.role = party.role;
      $('partyCount').textContent = party.active
        ? (party.members.length || '…') + (party.members.length ? '/4' : '')
        : '联机';
      if (visible() === title) panel();
    },
    enter() {
      const id = invitation(location.href);
      if (id) {
        party.start(id);
        panel();
      }
    },
  };
}
