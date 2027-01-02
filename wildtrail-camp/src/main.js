import {vegetableGarden,grow,field} from './patch.js';
import {village} from './neighbors.js';
import {hosting} from './hosting.js';
import {lodge} from './lodge.js';
import {forest,treeNursery,plantMeadow} from './grove.js';
import { expression } from './camper.js';
import { filterGroundShadows } from './softSun.js';
import { displayBudget } from './display.js';
import { reel, reelMeter, fishJournal } from './angling.js';
import { makeTrail, followClue, route, trailState, trails, claimCache, closeToClue } from './trails.js';
import { orbit } from './orbit.js';
import { takePhoto, photoURL } from './postcard.js';
import * as THREE from 'three';
import { makeValleyWeather } from './valleySky.js';
import './style.css';
import './builder.css';
import { createParty } from './party.js';
import { invitation } from './circle.js';
import { roomPanel, visitors } from './caravan.js';
import './party.css';
import './cozy.css';
import { createBuilder, applyBuild, validLayout } from './builder.js';
import {
  WORLD_HALF, PET_TYPES, ITEMS, RECIPES, BIOMES, CAMPSITES, LANDMARKS, WEATHERS, ACCESSORIES,
} from './data.js';
import { SoundEngine } from './audio.js';
import {
  buildTerrainMesh, buildWaterAndStructures, getTerrainHeight, isInWater, distToRiver, LAKE, DOCK, isOnDock, isOnBridge,
} from './world.js';
import {
  createExplorer, createPetModel, createCampSite, createCollectibleMesh, createLandmarkPedestal,
} from './models.js';

const SAVE_KEY = 'wildtrail_3d_save_v1';
const sfx = new SoundEngine();

// =========================================================================
//  Renderer & Scene Setup
// =========================================================================
const canvas = document.getElementById('gameCanvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
const compactShadows = Math.min(innerWidth,innerHeight) <= 540 || matchMedia('(pointer:coarse)').matches;
const budget = displayBudget(compactShadows);
function tuneDisplay(){
  const next = budget.ratio(innerWidth,innerHeight,devicePixelRatio);
  if (Math.abs(renderer.getPixelRatio()-next) > .01) renderer.setPixelRatio(next);
}
tuneDisplay();
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x90ccf0);
scene.fog = new THREE.FogExp2(0x9ed2f2, 0.0115);

const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.22, 220);
let camYaw = 0;
let camDist = 10.8;
let cameraLift=0;
const camTarget = new THREE.Vector3(-16, 1.7, 16.5);
const fillLight=new THREE.DirectionalLight(0xffebc9,1.28);
scene.add(fillLight);
const hemiLight = new THREE.HemisphereLight(0xd9f0ff, 0x567d46, 0.85);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfff1cc, 1.85);
sunLight.position.set(28, 38, 22);
sunLight.castShadow = true;
// Keep the same texel density around a traveller on smaller displays.

const shadowSize = compactShadows ? 1024 : 2048;
sunLight.shadow.mapSize.set(shadowSize,shadowSize);
sunLight.shadow.camera.near = 5;
sunLight.shadow.camera.far = 110;
const sc = 21;
sunLight.shadow.camera.left = -sc;
sunLight.shadow.camera.right = sc;
sunLight.shadow.camera.top = sc;
sunLight.shadow.camera.bottom = -sc;
sunLight.shadow.bias = -0.0006;
scene.add(sunLight);
scene.add(sunLight.target);

// =========================================================================
//  World Building
// =========================================================================
const terrain = buildTerrainMesh();
filterGroundShadows(sunLight.shadow, terrain.material);
scene.add(terrain);
const { group: waterGroup, water } = buildWaterAndStructures();
scene.add(waterGroup);

// Populate Trees (deterministic pretty layout)
let seed = 7331;
const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

const lodges=[[-21,3],[-8,-24],[28,-14]].map(([x,z],i)=>({
  x,z,r:2.04,object:lodge(scene,x,z,getTerrainHeight(x,z),i)
}));
const createTree=treeNursery();
const sway=plantMeadow(scene,getTerrainHeight,(x,z)=>isInWater(x,z)||isOnDock(x,z)||isOnBridge(x,z));
const trees = [];
for (let i = 0; i < 302; i++) {
  const x = (rand() - 0.5) * (WORLD_HALF * 1.85);
  const z = (rand() - 0.5) * (WORLD_HALF * 1.85);
  if (isOnDock(x,z)||isInWater(x, z) || distToRiver(x, z) < 3.6) continue;
  if (CAMPSITES.some(c => Math.hypot(x - c.x, z - c.z) < 7.2)) continue;
  if (LANDMARKS.some(l => Math.hypot(x - l.x, z - l.z) < 3.6)) continue;
  if (Math.abs(z - 10) < 2.8 && x > -18 && x < 14) continue;
  if (Math.abs(x + 8) < 2.8 && z > -18 && z < 12) continue;
  if (Math.abs(z + 16) < 2.8 && x > -6 && x < 22) continue;
  if (Math.hypot(x - DOCK.x, z - DOCK.z) < 4.5) continue;

  if(z>15 && z<26 && Math.abs(x+16)<5 || Math.hypot(x+13,z-6)<4)continue;
  if(lodges.some(t=>Math.hypot(x-t.x,z-t.z)<5))continue;
  if(trees.some(t=>(x-t.x)**2+(z-t.z)**2<7))continue;
  const type = z < -9 && x < 4 ? 'oak' : (x > 9 || i%3===0 ? 'pine' : i%2?'cedar':'birch');
  const scale = 0.85 + rand() * 0.55;
  const t = createTree(type, scale);
  t.rotation.y = rand() * Math.PI * 2;
  if(Math.abs(x-field.x)<1.8&&Math.abs(z-field.z)<3.5)continue;
  t.position.set(x, getTerrainHeight(x, z) - 0.08, z);
  trees.push({ x:t.position.x, z, r: 0.72 * scale, object:t });
}

const packTrees=forest(scene,trees);

// Boulders
const rockMat = new THREE.MeshStandardMaterial({ color: 0x878b86, roughness: 0.92, flatShading: true });
for (let i = 0; i < 28; i++) {
  const x = (rand() - 0.5) * (WORLD_HALF * 1.8);
  const z = (rand() - 0.5) * (WORLD_HALF * 1.8);
  if (isInWater(x, z) || CAMPSITES.some(c => Math.hypot(x - c.x, z - c.z) < 7)) continue;
  if(Math.hypot(x+16,z-16)<7)continue;
  const r = 0.48 + rand() * 0.6;
  if(Math.abs(x-field.x)<2&&Math.abs(z-field.z)<3.6)continue;
  const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), rockMat);
  rock.castShadow = true; rock.receiveShadow = true;
  rock.position.set(x, getTerrainHeight(x, z) + r * 0.3, z);
  rock.scale.set(1.2, 0.75, 1.0);
  scene.add(rock);
}

// Campsites
const campObjects = CAMPSITES.map(c => {
  const obj = createCampSite(c);
  obj.group.position.set(c.x, getTerrainHeight(c.x, c.z), c.z);
  scene.add(obj.group);
  return { ...c, ...obj };
});

const occluders=[...trees,...lodges,...campObjects.map(c=>({x:c.x-2.5,z:c.z-1.15,r:1.08,object:c.tent}))];
function walkable(x,z){
  return !isInWater(x,z) && !lodges.some(c=>Math.abs(c.x-x)<3 && Math.abs(c.z-z)<2.5);
}
// Landmarks
const landmarkObjects = LANDMARKS.map(l => {
  const obj = createLandmarkPedestal();
  obj.group.position.set(l.x, getTerrainHeight(l.x, l.z), l.z);
  scene.add(obj.group);
  return { ...l, ...obj };
});

// Collectibles
const collectibles = [];
function spawnCollectibleBatch(type, cx, cz, spread, count) {
  let added = 0, tries = 0;
  while (added < count && tries < 60) {
    tries++;
    const a = rand() * Math.PI * 2;
    const dist = 2.6 + rand() * spread;
    const x = cx + Math.cos(a) * dist;
    let z = cz + Math.sin(a) * dist;
    // Leave the invitation clearing free and validate the final position.
    if(Math.abs(x+16)<3.5 && z>16 && z<19)z+=2.25;
    if (Math.abs(x) > WORLD_HALF - 5 || Math.abs(z) > WORLD_HALF - 5) continue;
    if(Math.abs(x-field.x)<1.65&&Math.abs(z-field.z)<2.7)continue;
    if (isInWater(x, z)||lodges.some(t=>Math.hypot(x-t.x,z-t.z)<4.2)||trees.some(t=>Math.hypot(x-t.x,z-t.z)<1.05)) continue;
    if (CAMPSITES.some(c=>Math.hypot(c.x-x,c.z-z)<5.2))continue;
    if (collectibles.some(c => Math.hypot(c.x - x, c.z - z) < 2.2)) continue;
    const mesh = createCollectibleMesh(type);
    const y = getTerrainHeight(x, z);
    mesh.scale.setScalar(.81);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    collectibles.push({ type, x, z, y, mesh, picked: false, respawn: 0, phase: rand() * 6.28 });
    added++;
  }
}
spawnCollectibleBatch('berry', -15, 12, 8.5, 6);
spawnCollectibleBatch('wood', -17, 13, 9, 5);
spawnCollectibleBatch('mushroom', 2, 18, 9, 6);
spawnCollectibleBatch('herb', -4, -16, 9, 6);
spawnCollectibleBatch('berry', -3, -15, 7, 3);
spawnCollectibleBatch('mushroom', 16, 6, 8, 4);
spawnCollectibleBatch('starberry', 22, -18, 7, 4);

// Fireflies (night/dusk ambiance)
const fireflyGeo = new THREE.BufferGeometry();
const ffCount = 48;
const ffPos = new Float32Array(ffCount * 3);
const ffSeeds = [];
for (let i = 0; i < ffCount; i++) {
  const x = (rand() - 0.5) * 62;
  const z = (rand() - 0.5) * 62;
  ffPos[i * 3] = x;
  ffPos[i * 3 + 1] = getTerrainHeight(x, z) + 1.2 + rand() * 1.8;
  ffPos[i * 3 + 2] = z;
  ffSeeds.push({ baseY: ffPos[i * 3 + 1], phase: rand() * 6.28, sp: 1 + rand() * 1.4 });
}
fireflyGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
const fireflyMat = new THREE.PointsMaterial({ color: 0xffe97a, size: 0.32, transparent: true, opacity: 0 });
const fireflies = new THREE.Points(fireflyGeo, fireflyMat);
scene.add(fireflies);

// Fishing Bobber & Stick mesh
const bobber = new THREE.Mesh(
  new THREE.SphereGeometry(0.22, 10, 8),
  new THREE.MeshStandardMaterial({ color: 0xe63946, emissive: 0x550810, emissiveIntensity: 0.3 })
);
bobber.visible = false;
scene.add(bobber);

const stickMesh = new THREE.Mesh(
  new THREE.CylinderGeometry(0.06, 0.07, 0.95, 6),
  new THREE.MeshStandardMaterial({ color: 0x7c4e2a, roughness: 0.9 })
);
stickMesh.rotation.z = Math.PI / 2;
stickMesh.visible = false;
scene.add(stickMesh);

// =========================================================================
//  Player & Pet State
// =========================================================================
function createDefaultState(petType = 'fox', petName = '橘宝') {
  return {
    started: false,
    day: 1,
    time: 8.6 * 60, // minutes
    weatherIdx: 0,
    weatherTimer: 90,
    player: { x: -16, z: 16.5, rotY: .12, walkCycle: 0, moving: false },
    pet: {
      type: petType,
      name: petName || PET_TYPES[petType].name,
      x: -17.6, z: 16.2, rotY: .12, walkCycle: 0,
      lv: 1, xp: 0, xpNext: 60,
      hunger: 86, energy: 92, bond: 30,
      bubble: '', bubbleTimer: 0, jump: 0, sleeping: false,
    },
    inv: { berry: 2, mushroom: 1, wood: 2, herb: 1, fish: 0, starberry: 0, roastBerry: 0, shroomSoup: 0, grilledFish: 0, starPicnic: 0 },
    discovered: [],
    photos: {},
    stats: { gathered: 0, cooked: 0, fished: 0, petted: 0 },
  };
}

let state = createDefaultState();
let activePetChoice = 'fox';
let explorer = createExplorer();
scene.add(explorer.root);

let petModel = createPetModel(state.pet.type);
scene.add(petModel.root);

function rebuildPetModel(type) {
  scene.remove(petModel.root);
  petModel = createPetModel(type);
  scene.add(petModel.root);
}

// =========================================================================
//  Input, UI, & Helpers
// =========================================================================
const keys = {};
const touchDirs = { up: false, down: false, left: false, right: false };
let currentModal = null;
let activePrompt = null;
let lastCampId = 'base_camp';
let fishing = { active: false, phase: 'idle', timer: 0, biteWindow: 0 };
let stickState = null;
const builder = createBuilder({
  scene, camera, canvas, collectibles, sfx, read: () => state, save: saveGame, toast: showToast,
  companions: () => party.members.filter(m => m.slot !== party.slot),
  canEdit: () => state.started && (!party.active || ['host','guest'].includes(party.role)) && !currentModal && !fishing.active && !dig,
});
const plots=vegetableGarden(scene,{read:()=>state,modal:openModal,save:saveGame,sfx});
const animateVillage=village(scene);
let takeSupperPhoto=false;
const friendsClub=hosting({
  read:()=>state,items:collectibles,modal:openModal,close:closeModal,sfx,save:saveGame,addXP,
  portrait:()=>{takeSupperPhoto=true},remote:()=>party.remote,refresh:()=>{camYaw=0;updateHUD()}
});
document.getElementById('btnMap').onclick=()=>{
  if(!builder.focus&&!currentModal&&!fishing.active&&!dig)friendsClub.map();
};
const drawTrail = makeTrail(scene, explorer);
let dig = null;
const party = createParty({
  state:()=>state, apply:applyBuild, validLayout,
  toast:showToast, change:()=>room.update(),
});
const room = roomPanel({
  party, portrait:teamPortrait, clearSpot:builder.clearSpot, get:()=>state, open:openModal, close:closeModal, toast:showToast,
  visible:()=>currentModal, locked:()=>!!(builder.focus || dig || fishing.active),
});
builder.setNetwork(()=>party.active,party.submit);
const drawFriends = visitors(scene,explorer,party);
const trackButton = document.getElementById('btnTrack');

function toggleTrack() {
  if (!state.started || currentModal || fishing.active || dig) return;
  const v = trailState(state);
  v.active = !v.active;
  if (v.active) {
    document.getElementById('campBanner').classList.add('hidden');
    stickState = null;
    stickMesh.visible = false;
    state.pet.sleeping = false;
    sfx.petSound(state.pet.type);
    setPetBubble('闻到了，跟我来！', 1.6);
  } else showToast('已暂停寻宝，爪印已记下');
  saveGame();
  updateHUD();
}
trackButton.addEventListener('click', toggleTrack);

function startDig() {
  const point = route(state.trail);
  // Flank the chest on opposite sides, even if the player stood directly over it.
  const rightX = Math.cos(camYaw), rightZ = -Math.sin(camYaw);
  const side = (state.player.x-point.x)*rightX + (state.player.z-point.z)*rightZ < -.35 ? -1 : 1;
  dig = {
    point, age: 0, paid: false,
    standX: point.x + side*rightX*1.72, standZ: point.z + side*rightZ*1.72,
    petX: point.x - side*rightX*1.17, petZ: point.z - side*rightZ*1.17,
  };
  stickState = null;
  stickMesh.visible = false;
  state.pet.sleeping = false;
  state.pet.bubbleTimer = 0;
  state.pet.jump = 0;
  state.player.rotY = Math.atan2(point.x-state.player.x, point.z-state.player.z);
  sfx.petSound(state.pet.type);
}

function advanceDig(dt) {
  const old = dig.age;
  dig.age += dt;
  if (old < 1.24 && Math.floor(old*7)!==Math.floor(dig.age*7)) sfx.tone(240,.078,'triangle',.07,62);
  if (!dig.paid && dig.age >= 1.8) {
    const win=claimCache(state);
    if (!win) { dig=null; return; }
    dig.paid=true;
    const {trail, xp} = win;
    const item = ITEMS[trail.item];
    sfx.discover();
    state.pet.jump=1;
    showToast(`${trail.icon} ${trail.name} · ${item.icon} ${item.name} +1 · EXP +${xp}`, '#ffe399');
    setPetBubble('宝藏到手！', 1.6);
    addXP(xp);
  }
  if (dig.age >= 3.4) dig=null;
}

function saveGame() {
  const progress = party.forSave();
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(progress)); } catch {
    // Keep the oldest prints first. Never mutate the full in-memory album.
    try {
      const photos = {...state.photos};
      const keys = Object.keys(photos);
      for (;;) {
        if (!keys.length) throw new Error('No space for progress');
        delete photos[keys.pop()];
        try { localStorage.setItem(SAVE_KEY, JSON.stringify({...progress,photos})); break; }
        catch { /* retry without another print */ }
      }
    }
    catch { showToast('无法保存进度'); return; }
    showToast('照片仅本次可用，请下载留存');
  }
}
function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function showToast(text, color = '#fff7e0') {
  const layer = document.getElementById('toastLayer');
  const el = document.createElement('div');
  el.className = 'toast-item glass-pill';
  el.style.color = color;
  el.textContent = text;
  layer.appendChild(el);
  setTimeout(() => el.remove(), 2350);
}

function showCampBanner(title, sub) {
  const b = document.getElementById('campBanner');
  document.getElementById('campBannerTitle').textContent = title;
  document.getElementById('campBannerSub').textContent = sub;
  b.classList.remove('hidden');
  b.style.animation = 'none';
  void b.offsetWidth;
  b.style.animation = '';
  setTimeout(() => b.classList.add('hidden'), 3400);
}

function setPetBubble(msg, dur = 2.6) {
  state.pet.bubble = msg;
  state.pet.bubbleTimer = dur;
}

function addXP(amount) {
  const p = state.pet;
  p.xp += amount;
  while (p.xp >= p.xpNext) {
    p.xp -= p.xpNext;
    p.lv += 1;
    p.xpNext = Math.round(p.xpNext * 1.45);
    p.bond = Math.min(100, p.bond + 10);
    p.energy = Math.min(100, p.energy + 20);
    sfx.levelUp();
    const acc = ACCESSORIES.find(a => a.lv === p.lv);
    showToast(`🎉 ${p.name} 升到 Lv.${p.lv}！` + (acc ? ` 解锁 3D 配饰「${acc.name}」` : ''), '#ffe28a');
    setPetBubble(acc ? `新配饰: ${acc.name}!` : '变强啦! ★', 3.4);
  }
  saveGame();
}

function formatClock(mins) {
  const m = Math.floor(mins) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(Math.floor((m % 60) / 5) * 5).padStart(2, '0')}`;
}

function getBiomeName() {
  let best = BIOMES[0], bd = Infinity;
  for (const b of BIOMES) {
    const d = Math.hypot(state.player.x - b.x, state.player.z - b.z);
    if (d < bd) { bd = d; best = b; }
  }
  return best.name;
}

function getObjectiveText(goal) {
  if (dig) return dig.paid ? '打开手账查看宝藏' : '伙伴正在挖掘…';
  if (state.trail?.active) return state.trail.step === 2 ? '找到土堆，和伙伴一起挖掘' : `追踪金色爪印 · ${state.trail.step}/2`;
  if(goal)return goal.hint;
  if (state.stats.petted < 1) return '按 P 或点击伙伴，和它打个招呼';
  if (state.stats.gathered < 2) return `在附近采集 2 份物资（${state.stats.gathered}/2）`;
  if (state.discovered.length < 3) return `跟随指南针打卡风景地标（${state.discovered.length}/5）`;
  if (state.stats.cooked < 1) return '靠近篝火按 Space 烹饪露营美食';
  if (state.stats.fished < 1) return '前往「松林瀑布湖」木栈道钓鱼';
  if (state.discovered.length < 5) return `收集全部 5 处旅途明信片（${state.discovered.length}/5）`;
  return '自由露营中！陪伴伙伴解锁全部 3D 配饰 ✨';
}

// Keep the existing text node when its displayed value is unchanged.
// Write source text on changes so the shared language switch can translate it back.
function setLabel(id, value) {
  const el = document.getElementById(id);
  const text = String(value);
  if (el.textContent !== (window.dreamLanguage?.t(text) ?? text)) el.textContent = text;
}

function updateHUD() {
  const p = state.pet;
  const pt = PET_TYPES[p.type];
  setLabel('biomeName', getBiomeName());
  const goal=state.trail?.active?null:friendsClub.target();
  setLabel('objectiveText',getObjectiveText(goal));
  setLabel('clockText', formatClock(state.time));
  setLabel('dayText', `D${state.day}`);
  const isNight = state.time < 340 || state.time > 1200;
  const weather = WEATHERS[state.weatherIdx];
  setLabel('weatherIcon', isNight && weather.id !== 'rain' ? '🌙' : weather.icon);
  setLabel('weatherText', isNight && weather.id !== 'rain' ? '星空' : weather.name);
  setLabel('photoBadge', `${state.discovered.length}/${LANDMARKS.length}`);

  setLabel('petAvatar', pt.emoji);
  setLabel('petNameHud', p.name);
  setLabel('petLvHud', `Lv.${p.lv}`);
  setLabel('petMoodHud', p.sleeping ? '💤 正在打盹' : p.hunger < 28 ? '🥺 肚子饿了' : p.energy < 25 ? '😪 有点累了' : p.bond >= 70 ? '🥰 超级粘你' : '😊 心情愉快');
  document.getElementById('barHunger').style.width = `${Math.round(p.hunger)}%`;
  setLabel('valHunger', Math.round(p.hunger));
  document.getElementById('barEnergy').style.width = `${Math.round(p.energy)}%`;
  setLabel('valEnergy', Math.round(p.energy));
  document.getElementById('barBond').style.width = `${Math.round(p.bond)}%`;
  setLabel('valBond', Math.round(p.bond));
  document.getElementById('barXp').style.width = `${Math.min(100, Math.round((p.xp / p.xpNext) * 100))}%`;
  setLabel('petAccHint', `EXP ${p.xp}/${p.xpNext}`);

  // Compass bearing relative to current camera yaw
  const pressed = String(!!state.trail?.active);
  if (trackButton.getAttribute('aria-pressed') !== pressed) trackButton.setAttribute('aria-pressed', pressed);
  const target = state.trail?.active ? route(state.trail) : goal || LANDMARKS.find(l => !state.discovered.includes(l.id)) || LANDMARKS[4];
  const dx = target.x - state.player.x;
  const dz = target.z - state.player.z;
  const meters = Math.round(Math.hypot(dx, dz) * 1.4);
  const worldAngle = Math.atan2(dx, -dz);
  const relDeg = ((worldAngle + camYaw) * 180) / Math.PI;
  document.getElementById('compassArrow').style.transform = `rotate(${relDeg}deg)`;
  setLabel('compassLabel', `${target.name} · ${meters}m`);

  const cardinals = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const cIdx = Math.round((((-camYaw * 180) / Math.PI) % 360 + 360) % 360 / 45) % 8;
  setLabel('compassCardinal', cardinals[cIdx]);

  const banner = document.getElementById('interactBanner');
  const showPrompt = activePrompt && !currentModal && !fishing.active;
  banner.classList.toggle('hidden', !showPrompt);
  if (showPrompt) setLabel('interactText', activePrompt.label);
}

// =========================================================================
//  Actions: Pet / Feed / Fetch / Gather / Fish / Camp
// =========================================================================
function petCompanion() {
  const p = state.pet;
  sfx.petSound(p.type);
  p.sleeping = false;
  p.jump = 1;
  p.bond = Math.min(100, p.bond + 8);
  state.stats.petted += 1;
  const lines = ['好舒服~ ♥', '最喜欢 3D 露营啦！', '蹭蹭你的裤脚~', '继续去山顶探险吧！'];
  setPetBubble(lines[Math.floor(Math.random() * lines.length)], 2.4);
  addXP(10);
  showToast(`抚摸了 ${p.name} · 亲密度 +8`, '#ffb8c2');
  updateHUD();
}

function feedBestItem(specificKey = null) {
  const order = specificKey ? [specificKey] : ['grilledFish', 'shroomSoup', 'roastBerry', 'starPicnic', 'starberry', 'fish', 'berry', 'mushroom', 'herb'];
  const key = order.find(k => (state.inv[k] || 0) > 0 && ITEMS[k].hunger > 0);
  if (!key) { showToast('背包里没有食物啦，去采集或钓鱼吧！', '#ffd18a'); return false; }
  const item = ITEMS[key];
  state.inv[key] -= 1;
  const p = state.pet;
  p.sleeping = false;
  p.hunger = Math.min(100, p.hunger + item.hunger);
  p.energy = Math.min(100, p.energy + item.energy);
  p.bond = Math.min(100, p.bond + item.bond);
  p.jump = 1;
  sfx.eat();
  setPetBubble(`好吃！${item.icon}`, 2.5);
  addXP(item.cooked ? 22 : 12);
  showToast(`喂了 ${item.name}：饱食+${item.hunger} 亲密+${item.bond}`, '#ffe399');
  saveGame(); updateHUD();
  return true;
}

function throwStick() {
  if (dig) return;
  const pl = state.player;
  const tx = Math.max(-WORLD_HALF + 6, Math.min(WORLD_HALF - 6, pl.x + Math.sin(pl.rotY) * 6.5));
  const tz = Math.max(-WORLD_HALF + 6, Math.min(WORLD_HALF - 6, pl.z + Math.cos(pl.rotY) * 6.5));
  if (isInWater(tx, tz)) { showToast('前面是水边，换个方向丢树枝吧~', '#bfe9ff'); return; }
  stickState = { sx: pl.x, sz: pl.z, tx, tz, x: pl.x, z: pl.z, t: 0, fetched: false };
  stickMesh.visible = true;
  state.pet.sleeping = false;
  setPetBubble('我去捡回来！', 2.2);
  sfx.gather();
}

function findInteractable() {
  if (dig || builder.focus) return null;
  if (state.trail?.step===2 && closeToClue(state)) return { kind:'cache',label:'🐾 一起挖宝' };
  const pl = state.player;
  const resident=friendsClub.prompt();
  if(resident?.kind==='neighbor')return resident;
  const facility = builder.prompt();
  if(plots.prompt(pl)&&(!facility||facility.dist>=1.35))return {kind:'plant',label:'🌱 '+field.name};
  if (facility && facility.dist < 1.35) return facility;
  let nearest, distance=2.6**2;
  for (const c of collectibles) {
    if(c.picked)continue;
    const d=(pl.x-c.x)**2+(pl.z-c.z)**2;
    if(d<distance){distance=d;nearest=c}
  }
  if(nearest){
    const item=ITEMS[nearest.type];
    return {kind:'collect',obj:nearest,label:`采集 ${item.icon} ${item.name}`};
  }
  for (const l of landmarkObjects) {
    if (state.discovered.includes(l.id) && state.photos?.[l.id]) continue;
    if (Math.hypot(pl.x - l.x, pl.z - l.z) < 3.4) {
      return { kind: 'landmark', obj: l, label: `📸 拍照打卡「${l.name}」` };
    }
  }
  if (Math.hypot(pl.x - DOCK.x, pl.z - DOCK.z) < 3.2) {
    return { kind: 'fish', obj: DOCK, label: '🎣 在松林瀑布湖垂钓' };
  }
  if (facility && state.campDaily?.[facility.obj.type]!==state.day) return facility;
  for (const cp of campObjects) {
    if (Math.hypot(pl.x - cp.x, pl.z - cp.z) < 4.5) {
      return { kind: 'camp', obj: cp, label: `⛺ 进入「${cp.name}」` };
    }
  }
  return facility;
}

function triggerInteract() {
  if (currentModal) return;
  if (fishing.active) { pullFishingRod(); return; }
  activePrompt = findInteractable();
  if (!activePrompt) return;
  if(activePrompt.kind==='plant'){plots.open();return}
  if(activePrompt.kind==='neighbor'){friendsClub.talk(activePrompt.obj);return}

  if (activePrompt.kind === 'facility') { builder.use(activePrompt.obj); return; }
  if (activePrompt.kind === 'cache') { startDig(); return; }
  if (activePrompt.kind === 'collect') {
    const c = activePrompt.obj;
    c.picked = true; c.mesh.visible = false; c.respawn = 45;
    const extra = Math.random() < PET_TYPES[state.pet.type].gatherBonus ? 1 : 0;
    const total = 1 + extra;
    state.inv[c.type] = (state.inv[c.type] || 0) + total;
    state.stats.gathered += 1;
    state.pet.energy = Math.max(10, state.pet.energy - 1.5);
    sfx.gather();
    showToast(`获得 ${ITEMS[c.type].icon} ${ITEMS[c.type].name} ×${total}` + (extra ? '（伙伴嗅到啦！）' : ''), '#e9ffba');
    if (extra) setPetBubble('找到双份啦！', 2.0);
    addXP(8);
  } else if (activePrompt.kind === 'landmark') {
    const l = activePrompt.obj;
    const first = !state.discovered.includes(l.id);
    if (first) state.discovered.push(l.id);
    state.photos ??= {};
    try { state.photos[l.id] = takePhoto(renderer, scene, explorer, petModel, landmarkObjects, l, state); }
    catch (error) { console.warn('Postcard capture failed', error); }
    sfx.discover();
    setPetBubble('咔嚓！风景超赞！', 3.0);
    if (first) addXP(38);
    openPostcardModal(l, first);
  } else if (activePrompt.kind === 'fish') {
    startFishing();
  } else if (activePrompt.kind === 'camp') {
    openCampModal(activePrompt.obj);
  }
  saveGame(); updateHUD();
}

function startFishing() {
  fishing = {
    active: true,
    phase: 'waiting',
    timer: Math.max(1.2, (2.2 + Math.random() * 2.2) * (1 - PET_TYPES[state.pet.type].fishBonus * 0.4)),
    biteWindow: 0,
  };
  reelMeter(0);
  bobber.visible = true;
  bobber.position.set(DOCK.x + 3.4, -0.25, DOCK.z);
  document.getElementById('fishingPanel').classList.remove('hidden');
  document.getElementById('fishIcon').textContent = '🎣';
  document.getElementById('fishStatus').textContent = '等待鱼儿上钩…';
  setPetBubble('静静等鱼来~', 2.2);
}

function pullFishingRod() {
  if (!fishing.active) return;
  if (fishing.phase === 'bite') {
    sfx.splash();
    const lucky = Math.random() < PET_TYPES[state.pet.type].fishBonus;
    const count = lucky ? 2 : 1;
    state.inv.fish = (state.inv.fish || 0) + count;
    state.stats.fished += 1;
    const result = reel(state, fishing.biteWindow);
    const label = window.dreamLanguage?.t?.(result.name) || result.name;
    showToast(`${result.perfect?'★':'🎣'} ${label} · ${result.cm} cm　🐟 ×${count}　+${result.xp} XP`, '#b8f2ff');
    setPetBubble(result.perfect ? '漂亮！正中金区！' : '有烤鱼吃啦！', 2.6);
    if (result.complete) showToast('鱼谱收齐！获得星光野餐盒');
    addXP(result.xp);
    saveGame();
  } else {
    showToast('太早拉竿啦，鱼儿游走了~', '#d7e3fc');
  }
  fishing.active = false; fishing.phase = 'idle'; bobber.visible = false;
  document.getElementById('fishingPanel').classList.add('hidden');
}

// =========================================================================
//  Modals
// =========================================================================
function safeName(name) {
  const node=document.createElement('span');
  node.textContent=name;
  return node.innerHTML;
}

function openModal(title, html) {
  currentModal = title;
  document.getElementById('modalBody').scrollTop = 0;
  document.getElementById('modalTitle').innerHTML = title;
  document.getElementById('modalBody').innerHTML = html;
  document.getElementById('modalOverlay').classList.remove('hidden');
}
function closeModal() {
  currentModal = null;
  document.getElementById('modalOverlay').classList.add('hidden');
}

function openCampModal(camp) {
  const html = `
    <div class="modal-tile highlight" style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
      <div>
        <div style="font-weight:700;font-size:15px;">${camp.name} · ${camp.en}</div>
        <div style="font-size:12px;opacity:.8;margin-top:3px;">在篝火旁休整恢复活力、切换昼夜，或烹饪美食喂给 ${safeName(state.pet.name)}。</div>
      </div>
      <span style="font-size:30px;">🔥</span>
    </div>
    <div class="modal-grid-2">
      <button type="button" class="btn-soft modal-tile" onclick="window.restAtCamp(6.5*60)">
        <div style="font-weight:700;">🌅 睡到清晨 (06:30)</div>
        <div style="font-size:11px;opacity:.72;margin-top:3px;">恢复 100% 活力，开启新的一天</div>
      </button>
      <button type="button" class="btn-soft modal-tile" onclick="window.restAtCamp(17.5*60)">
        <div style="font-weight:700;">🌇 休整到晚霞 (17:30)</div>
        <div style="font-size:11px;opacity:.72;margin-top:3px;">最适合看山谷日落的黄金时刻</div>
      </button>
      <button type="button" class="btn-soft modal-tile" onclick="window.restAtCamp(21*60)">
        <div style="font-weight:700;">🌌 守候星空 (21:00)</div>
        <div style="font-size:11px;opacity:.72;margin-top:3px;">萤火虫与暖黄营火最迷人</div>
      </button>
      <button type="button" class="btn-warm modal-tile" onclick="window.openBagModal()">
        <div style="font-weight:700;">🍲 篝火烹饪与背包</div>
        <div style="font-size:11px;opacity:.9;margin-top:3px;">做一道热腾腾的露营料理</div>
      </button>
    </div>
    <div style="font-size:12px;color:#ffe399;font-weight:700;">快速移步其他营地</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;">
      ${CAMPSITES.map(c => `<button type="button" class="btn-soft btn-sm" onclick="window.travelToCamp('${c.id}')">⛺ ${c.name}</button>`).join('')}
    </div>
  `;
  const invite=camp.id==='base_camp'&&friendsClub.prompt()?.kind==='supper';
  openModal(`⛺ ${camp.name}`,(invite?'<button class="btn-warm btn-lg" id="banquet">点亮星灯</button>':'')+html);
  if(invite)document.getElementById('banquet').onclick=friendsClub.light;
}

window.restAtCamp = (targetTime) => {
  if (party.remote) { closeModal(); showToast('由房主调整营地时间');return; }
  grow(state,targetTime-state.time+(targetTime<=state.time?1440:0));
  if (targetTime <= state.time) state.day += 1;
  state.time = targetTime;
  state.pet.energy = 100;
  state.pet.bond = Math.min(100, state.pet.bond + 6);
  state.pet.sleeping = false;
  state.weatherIdx = Math.floor(Math.random() * WEATHERS.length);
  state.weatherTimer = 90;
  sfx.cook();
  setPetBubble('睡得真香！活力满满~', 2.8);
  addXP(15);
  showToast(`⛺ 休息好了！现在是第 ${state.day} 天 ${formatClock(state.time)}`, '#ffe8a3');
  saveGame(); closeModal(); updateHUD();
};

window.travelToCamp = (id) => {
  const c = CAMPSITES.find(x => x.id === id);
  if (!c) return;
  state.player.x = c.x; state.player.z = c.z + 4.2;
  state.pet.x = c.x - 1.6; state.pet.z = c.z + 4.2;
  showCampBanner(c.en, c.name);
  sfx.gather(); closeModal(); saveGame();
};

window.openBagModal = () => {
  const invKeys = Object.keys(ITEMS).filter(k => (state.inv[k] || 0) > 0);
  const html = `
    <div style="display:flex;justify-content:space-between;font-size:12px;color:#ffe399;">
      <span>点击食物直接喂给 ${safeName(state.pet.name)}</span>
      <span>EXP ${state.pet.xp}/${state.pet.xpNext}</span>
    </div>
    <div class="modal-grid-3">
      ${invKeys.length ? invKeys.map(k => {
        const it = ITEMS[k];
        return `<button type="button" class="btn-soft modal-tile" ${it.hunger > 0 ? `onclick="window.feedFromBag('${k}')"` : ''}>
          <div style="display:flex;justify-content:space-between;font-size:18px;"><span>${it.icon}</span><strong style="font-size:12px;color:#ffd166;">×${state.inv[k]}</strong></div>
          <div style="font-size:12px;font-weight:700;margin-top:4px;">${it.name}</div>
          <div style="font-size:10px;opacity:.72;">${it.hunger > 0 ? `饱食+${it.hunger} 亲密+${it.bond}` : '露营材料'}</div>
        </button>`;
      }).join('') : '<div style="opacity:.7;font-size:12px;">背包空空的，快去采集吧！</div>'}
    </div>
    <div style="font-size:12px;color:#ffe399;font-weight:700;margin-top:4px;">🍲 篝火料理食谱</div>
    <div style="display:flex;flex-direction:column;gap:8px;">
      ${RECIPES.map(r => {
        const out = ITEMS[r.id];
        const ok = Object.entries(r.need).every(([k, n]) => (state.inv[k] || 0) >= n);
        const req = Object.entries(r.need).map(([k, n]) => {
          const have = state.inv[k] || 0;
          return `<span class="${have >= n ? 'ok-txt' : 'bad-txt'}">${ITEMS[k].icon}${ITEMS[k].name} ${have}/${n}</span>`;
        }).join(' · ');
        return `<div class="recipe-row">
          <div>
            <div style="font-weight:700;font-size:13px;">${out.icon} ${out.name} <span style="font-size:10px;color:#ffd166;">+${r.xp}XP</span></div>
            <div style="font-size:11px;opacity:.82;margin-top:2px;">${req}</div>
          </div>
          <button type="button" class="${ok ? 'btn-warm' : 'btn-soft'} btn-sm" onclick="window.cookRecipe('${r.id}')">烹饪</button>
        </div>`;
      }).join('')}
    </div>
  `;
  openModal('🎒 营包与篝火烹饪', html);
};

window.feedFromBag = (k) => { if (feedBestItem(k)) window.openBagModal(); };
window.cookRecipe = (id) => {
  const r = RECIPES.find(x => x.id === id);
  if (!r || !Object.entries(r.need).every(([k, n]) => (state.inv[k] || 0) >= n)) {
    showToast('材料还不够哦！', '#ffd1a3'); return;
  }
  Object.entries(r.need).forEach(([k, n]) => { state.inv[k] -= n; });
  state.inv[id] = (state.inv[id] || 0) + 1;
  state.stats.cooked += 1;
  sfx.cook(); addXP(r.xp);
  showToast(`🍲 做好了 ${ITEMS[id].icon} ${ITEMS[id].name}！`, '#ffe88a');
  setPetBubble('好香啊！流口水~', 2.6);
  saveGame(); window.openBagModal(); updateHUD();
};

const mealCard={id:'supper',name:'星灯晚餐',desc:'山谷里的第一张全家福。'};
const teamCards=Array.from({length:3},(_,n)=>({
  id:'party'+n, name:'伙伴合影',desc:'手账会保留最近三张伙伴合影'
}));
function teamPortrait(){
  drawFriends(0,elapsed);
  const friends=drawFriends.nearby(state.player);
  if(!friends.length)return showToast('请先与伙伴会合');
  const spot={...state.player,name:getBiomeName(),yaw:camYaw};
  let image;
  try {image=takePhoto(renderer,scene,explorer,petModel,landmarkObjects,spot,state,friends,collectibles)}
  catch {return showToast('合影失败，请重试')}
  if(!photoURL(image))return showToast('合影失败，请重试');
  const album=state.photos??={};
  for(let i=teamCards.length-1;i>0;i--){
    const previous=photoURL(album[teamCards[i-1].id]);
    if(previous)album[teamCards[i].id]=previous;
  }
  album.party0=image;
  saveGame();
  sfx.discover();
  openPostcardModal(teamCards[0]);
}

window.openJournalModal = () => {
  const p = state.pet, pt = PET_TYPES[p.type];
  const trophies=trailState(state).count;
  const unlocked = ACCESSORIES.filter(a => p.lv >= a.lv).map(a => a.name).join('、') || '暂无（Lv.2 解锁红丝巾）';
  const html = `
    <div class="modal-tile highlight" style="display:flex;align-items:center;gap:12px;">
      <span style="font-size:36px;">${pt.emoji}</span>
      <div>
        <div style="font-weight:700;font-size:15px;">${safeName(p.name)} · ${pt.name} (Lv.${p.lv})</div>
        <div style="font-size:12px;opacity:.82;margin-top:2px;">${pt.trait}</div>
        <div style="font-size:11px;color:#ffe399;margin-top:2px;">3D 配饰：${unlocked}</div>
      </div>
    </div>
    ${photoURL(state.photos?.supper)?`<button class="photo-thumb" data-shot="supper"><img src="${photoURL(state.photos.supper)}" alt="星灯晚餐"></button>`:''}
    ${photoURL(state.photos?.party0)?`<div class="modal-tile"><strong>📸 伙伴合影</strong><div class="team-album">${teamCards.map(({id})=>{
        const url=photoURL(state.photos[id]);
        return url?`<button class="photo-thumb" data-shot="${id}"><img src="${url}" alt="伙伴合影"></button>`:'';
    }).join('')}</div></div>`:''}
    <div class="modal-tile treasure-page">
      <strong>🐾 伙伴寻宝 · ${trophies}</strong>
      <div>${trails.map((r,i)=>`<span>${i<trophies?r.icon+' '+r.name:'🔒'}</span>`).join('')}</div>
      <small>点指南针旁的爪印追踪宝藏。集齐三枚，回程还能再找！</small>
    </div>
    <div class="modal-grid-4">
      <div class="modal-tile"><div style="font-size:18px;font-weight:800;color:#ffe399;">${state.stats.gathered}</div><div style="font-size:10px;opacity:.72;">采集</div></div>
      <div class="modal-tile"><div style="font-size:18px;font-weight:800;color:#ffe399;">${state.stats.cooked}</div><div style="font-size:10px;opacity:.72;">烹饪</div></div>
      <div class="modal-tile"><div style="font-size:18px;font-weight:800;color:#ffe399;">${state.stats.fished}</div><div style="font-size:10px;opacity:.72;">垂钓</div></div>
      <div class="modal-tile"><div style="font-size:18px;font-weight:800;color:#ffe399;">${state.day}</div><div style="font-size:10px;opacity:.72;">天数</div></div>
    </div>
    <div style="font-size:12px;color:#ffe399;font-weight:700;">📸 旅途明信片 (${state.discovered.length}/${LANDMARKS.length})</div>
    <div class="modal-grid-2">
      ${LANDMARKS.map(l => {
        const found = state.discovered.includes(l.id);
        const image=photoURL(state.photos?.[l.id]);
        return `<div class="modal-tile ${found ? 'highlight' : ''}">
          ${image ? `<button class="photo-thumb" data-shot="${l.id}"><img src="${image}" alt="${l.name}"></button>` : ''}
          <div style="display:flex;justify-content:space-between;"><span>${found ? l.emoji : '🔒'}</span><span style="font-size:10px;opacity:.7;">${l.biome}</span></div>
          <div style="font-weight:700;font-size:13px;margin-top:4px;">${found ? l.name : '未探索地标'}</div>
          <div style="font-size:11px;opacity:.78;margin-top:2px;">${found ? l.desc : '跟随顶部指南针去打卡拍照'}</div>
        </div>`;
      }).join('')}
    </div>
  `;
  openModal('📖 山野旅途手账', html + fishJournal(state));
};

document.getElementById('modalBody').addEventListener('click', (e) => {
  const id=e.target.closest('[data-shot]')?.dataset.shot;
  if (!id) return;
  const l=id==='supper'?mealCard:LANDMARKS.find(s=>s.id===id) || teamCards.find(s=>s.id===id);
  if (l && photoURL(state.photos?.[id])) openPostcardModal(l,false,true);
});

function openPostcardModal(l, first = false, journal = false) {
  const image=photoURL(state.photos?.[l.id]);
  openModal(journal ? '📖 山野旅途手账' : '📸 拍到新明信片！', `
    ${image ? `<img class="souvenir" src="${image}" alt="${l.name}">` : ''}
    <div class="caption"><strong>${l.name}</strong>${first?' · EXP +38':''}<br>${l.desc}</div>
    <div class="photo-actions">
      ${image ? `<a class="btn-soft" href="${image}" download="WildTrail-${l.id}.jpg">保存合影</a>` : ''}
      <button type="button" class="btn-warm btn-lg" id="keepCard">${journal?'返回手账':'收入旅途手账 ✨'}</button>
    </div>
  `);
  document.getElementById('keepCard').onclick = journal ? window.openJournalModal : closeModal;
}

// =========================================================================
//  Event Listeners
// =========================================================================
window.addEventListener('pagehide', () => { if(state.started) saveGame(); });
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  tuneDisplay();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

window.addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if(e.target instanceof HTMLInputElement && k!=='escape')return;
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
  keys[k] = true;
  if (!state.started) return;
  if (k === 'escape' && currentModal) { closeModal(); return; }
  if (currentModal) {
    if (!e.repeat && (k===' '||k==='r'))document.getElementById('serve')?.click();
    return;
  }
  if (builder.focus) {
    if (!e.repeat) builder.key(k);
    if (k === 'enter') e.preventDefault();
    return;
  }
  if(k==='g'&&!e.repeat)document.getElementById('btnMap').click();
  else if (k === 'n' && !e.repeat) document.getElementById('btnParty').click();
  else if (k === 'b' && !e.repeat) builder.toggle();
  else if ((k === ' ' || k === 'r') && !e.repeat) triggerInteract();
  else if (k === 't' && !e.repeat) toggleTrack();
  else if (k === 'p') petCompanion();
  else if (k === 'f') feedBestItem();
  else if (k === 'c') window.openBagModal();
  else if (k === 'm') window.openJournalModal();
});
window.addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });

// Right-drag / middle-drag camera orbit & wheel zoom
orbit(canvas, angle => { camYaw += angle; }, factor => {
  camDist = Math.max(6, Math.min(32,camDist*factor));
});
window.addEventListener('blur', () => {
  for (const key of Object.keys(keys)) keys[key] = false;
  for (const dir of Object.keys(touchDirs)) touchDirs[dir] = false;
  document.querySelectorAll('.dpad-btn').forEach(btn=>btn.classList.remove('active'));
});
canvas.addEventListener('wheel', e => {
  camDist = Math.max(6, Math.min(32, camDist + e.deltaY * 0.015));
}, { passive: true });

// Touch D-Pad
document.querySelectorAll('.dpad-btn').forEach(btn => {
  const dir = btn.dataset.dir;
  const set = v => { touchDirs[dir] = v; btn.classList.toggle('active', v); };
  btn.addEventListener('pointerdown', e => { e.preventDefault(); set(true); });
  btn.addEventListener('pointerup', () => set(false));
  btn.addEventListener('pointercancel', () => set(false));
  btn.addEventListener('pointerleave', () => set(false));
});
document.getElementById('touchPlay').addEventListener('click', throwStick);
document.getElementById('touchPet').addEventListener('click', petCompanion);
document.getElementById('touchFeed').addEventListener('click', () => feedBestItem());

// UI buttons
document.getElementById('btnInteractPrompt').addEventListener('click', triggerInteract);
document.getElementById('btnPetQuick').addEventListener('click', petCompanion);
document.getElementById('btnFeedQuick').addEventListener('click', () => feedBestItem());
document.getElementById('btnPlayQuick').addEventListener('click', throwStick);
document.getElementById('petCard').addEventListener('click', petCompanion);
document.getElementById('btnBag').addEventListener('click', window.openBagModal);
document.getElementById('btnJournal').addEventListener('click', window.openJournalModal);
document.getElementById('btnModalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', e => { if (e.target.id === 'modalOverlay') closeModal(); });
document.getElementById('btnFishPull').addEventListener('click', pullFishingRod);
document.getElementById('btnCamReset').addEventListener('click', () => { camYaw = 0; camDist = 10.8; });
document.getElementById('btnAudio').addEventListener('click', () => {
  sfx.muted = !sfx.muted;
  document.getElementById('btnAudio').textContent = sfx.muted ? '🔇' : '🔊';
});

// Title screen picker
document.querySelectorAll('.pet-choice').forEach(btn => {
  btn.addEventListener('click', () => {
    activePetChoice = btn.dataset.pet;
    document.querySelectorAll('.pet-choice').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    const defaults = { fox: '橘宝', shiba: '豆豆', cat: '雪团' };
    document.getElementById('petNameInput').value = defaults[activePetChoice];
    rebuildPetModel(activePetChoice);
    sfx.petSound(activePetChoice);
  });
});

function enterGame() {
  // A previous save can place a traveller inside a newly built lodge.
  for(const c of lodges){
    if(Math.abs(state.player.x-c.x)<3&&Math.abs(state.player.z-c.z)<2.5){
      state.player.z=c.z+3.65;
      state.pet.z=c.z+3.7;
    }
  }
  document.getElementById('titleScreen').classList.add('hidden');
  document.getElementById('hudRoot').classList.remove('hidden');
  document.getElementById('touchControls').classList.remove('hidden');
  camYaw = 0;
  lastCampId = CAMPSITES.find(c=>Math.hypot(state.player.x-c.x,state.player.z-c.z)<6.5)?.id;
  room.enter();
  updateHUD();
  sfx.discover();
}

document.getElementById('btnStartNew').addEventListener('click', () => {
  const name = document.getElementById('petNameInput').value.trim();
  state = createDefaultState(activePetChoice, name);
  camYaw = 0;
  state.started = true;
  rebuildPetModel(state.pet.type);
  saveGame();
  enterGame();
});

const saved = loadGame();
if (invitation(location.href)) {
  document.querySelector('.title-sub').textContent='朋友邀请你一起建设营地';
  const start=document.getElementById('btnStartNew');
  if(saved?.pet)start.classList.add('hidden');
  document.getElementById(saved?.pet?'btnContinue':'btnStartNew').textContent='加入朋友的营地';
}
if (saved && saved.pet) {
  const cb = document.getElementById('btnContinue');
  cb.classList.remove('hidden');
  cb.addEventListener('click', () => {
    state = saved; state.started = true;
    rebuildPetModel(state.pet.type);
    enterGame();
  });
}

// =========================================================================
//  Main Animation Loop
// =========================================================================
const skyDay = new THREE.Color(0x90ccf0);
const skySunset = new THREE.Color(0xf29f6d);
const skyNight = new THREE.Color(0x16223b);
const tmpSky = new THREE.Color();
const bubbleVec = new THREE.Vector3();

let prevTime = performance.now();
let elapsed = 0;

const valleyWeather = makeValleyWeather(scene, water, sunLight, hemiLight);

function animate(now) {
  requestAnimationFrame(animate);
  if (state.started && !currentModal && !document.hidden && budget.observe(now-prevTime)) tuneDisplay();
  const dt = Math.min(0.05, (now - prevTime) / 1000);
  prevTime = now;
  elapsed += dt;

  // Camera orbit with Q/E
  if (state.started && !currentModal) {
    if (keys['q']) camYaw += dt * 1.45;
    if (keys['e']) camYaw -= dt * 1.45;
  }

  // Time & Lighting cycle
  if (state.started && !currentModal && !party.remote) {
    state.time += dt * 1.5;
    if (state.time >= 1440) { state.time -= 1440; state.day += 1; }
  }
  const h = state.time / 60;
  let nightAmt = 0;
  if (h >= 6 && h < 16.5) {
    tmpSky.copy(skyDay);
    sunLight.intensity = 1.85;
    hemiLight.intensity = 0.85;
  } else if (h >= 16.5 && h < 19.5) {
    const t = (h - 16.5) / 3;
    tmpSky.copy(skyDay).lerp(skySunset, Math.sin(t * Math.PI));
    nightAmt = THREE.MathUtils.smoothstep(t, 0.30, 1);
    tmpSky.lerp(skyNight, nightAmt);
    sunLight.intensity = 1.85 - t * 1.5;
    hemiLight.intensity = 0.85 - t * 0.51;
  } else if (h >= 19.5 || h < 5.2) {
    tmpSky.copy(skyNight);
    nightAmt = 1;
    sunLight.intensity = 0.35;
    hemiLight.intensity = 0.34;
  } else {
    const t = (h - 5.2) / 0.8;
    tmpSky.copy(skyNight).lerp(skyDay, t);
    nightAmt = 1 - t;
    sunLight.intensity = 0.35 + t * 1.5;
    hemiLight.intensity = 0.34 + t * 0.51;
  }
  fillLight.position.set(Math.sin(camYaw),.4,Math.cos(camYaw));
  fillLight.intensity=1.14-nightAmt*(state.supperDay===state.day?.13:.56);

  const wet = valleyWeather(state, state.started && !currentModal && !party.remote ? dt : 0, elapsed, nightAmt, tmpSky);
  const daylight=(1-.858*nightAmt)*(1-.38*wet);
  createTree.light(daylight);
  sway(elapsed,daylight);
  scene.background.copy(tmpSky);
  scene.fog.color.copy(tmpSky);
  fireflyMat.opacity = Math.max(0, nightAmt * 0.9) * (1 - wet);

  // Animate fireflies
  const fArr = fireflyGeo.attributes.position.array;
  for (let i = 0; i < ffCount; i++) {
    fArr[i * 3 + 1] = ffSeeds[i].baseY + Math.sin(elapsed * ffSeeds[i].sp + ffSeeds[i].phase) * 0.45;
  }
  fireflyGeo.attributes.position.needsUpdate = true;

  // The campfires are far apart. Keep all flame animations, but only
  // evaluate the nearest local light per pixel on compact displays.
  const localFire = compactShadows ? campObjects.reduce((a,b) =>
    a.group.position.distanceToSquared(camTarget) < b.group.position.distanceToSquared(camTarget) ? a : b) : null;
  // Animate campfires
  for (const cp of campObjects) {
    const f = Math.sin(elapsed * 11 + cp.x) * 0.14;
    cp.flameOuter.scale.set(1 + f * 0.6, 1 + f, 1 + f * 0.6);
    cp.flameInner.scale.set(1 - f * 0.4, 1 + f * 1.2, 1 - f * 0.4);
    cp.fireLight.visible = !localFire || cp === localFire;
    cp.fireLight.intensity = 3.8 + nightAmt * 4.5 + Math.sin(elapsed * 14) * 0.6;
  }

  // Animate landmark orbs & collectibles
  for (const l of landmarkObjects) {
    l.orb.rotation.y += dt * 1.2;
    l.orb.position.y = 1.9 + Math.sin(elapsed * 2.4 + l.x) * 0.18;
  }
  for (const c of collectibles) {
    if (c.picked) {
      c.respawn -= dt;
      if (c.respawn <= 0) { c.picked = false; c.mesh.visible = true; }
    } else {
      c.mesh.rotation.y += dt * 0.7;
      c.mesh.position.y = c.y + Math.sin(elapsed * 2.6 + c.phase) * 0.08;
    }
  }

  // Fishing logic
  if (fishing.active && !currentModal) {
    if (fishing.phase === 'waiting') {
      fishing.timer -= dt;
      bobber.position.y = -0.25 + Math.sin(elapsed * 4) * 0.05;
      if (fishing.timer <= 0) {
        fishing.phase = 'bite'; fishing.biteWindow = 2.6; reelMeter(2.6); sfx.splash();
        document.getElementById('fishIcon').textContent = '❗';
        document.getElementById('fishStatus').textContent = '鱼儿咬钩了！快收竿！';
        setPetBubble('上钩啦！！', 1.5);
      }
    } else if (fishing.phase === 'bite') {
      bobber.position.y = -0.25 + Math.sin(elapsed * 18) * 0.16;
      fishing.biteWindow -= dt;
      reelMeter(fishing.biteWindow);
      if (fishing.biteWindow <= 0) {
        fishing.active = false; fishing.phase = 'idle'; bobber.visible = false;
        document.getElementById('fishingPanel').classList.add('hidden');
        showToast('慢了一拍，鱼儿挣脱了~', '#ffd7ba');
      }
    }
  }

  // Camera-relative movement
  const pl = state.player;
  let ix = 0, iz = 0;
  if (state.started && !currentModal && !fishing.active && !dig && !builder.focus) {
    if (keys['w'] || keys['arrowup'] || touchDirs.up) iz -= 1;
    if (keys['s'] || keys['arrowdown'] || touchDirs.down) iz += 1;
    if (keys['a'] || keys['arrowleft'] || touchDirs.left) ix -= 1;
    if (keys['d'] || keys['arrowright'] || touchDirs.right) ix += 1;
  }
  const moving = ix !== 0 || iz !== 0;
  pl.moving = moving;
  if (moving) {
    const len = Math.hypot(ix, iz);
    ix /= len; iz /= len;
    const cosY = Math.cos(camYaw), sinY = Math.sin(camYaw);
    const wx = ix * cosY + iz * sinY;
    const wz = -ix * sinY + iz * cosY;
    const speed = 7.4 * PET_TYPES[state.pet.type].speedBonus;
    const nx = Math.max(-WORLD_HALF + 3, Math.min(WORLD_HALF - 3, pl.x + wx * speed * dt));
    const nz = Math.max(-WORLD_HALF + 3, Math.min(WORLD_HALF - 3, pl.z + wz * speed * dt));
    if (walkable(nx, pl.z)) pl.x = nx;
    if (walkable(pl.x, nz)) pl.z = nz;
    pl.rotY = Math.atan2(wx, wz);
    pl.walkCycle += dt * 11;
    sfx.stepTimer -= dt;
    if (sfx.stepTimer <= 0) { sfx.step(); sfx.stepTimer = 0.28; }
  }

  if (dig && !currentModal) {
    const dx = dig.standX - pl.x, dz = dig.standZ - pl.z;
    const distance = Math.hypot(dx, dz);
    if (distance > .01) {
      const stride = Math.min(1, dt * 5 / distance);
      pl.x += dx * stride;
      pl.z += dz * stride;
      pl.walkCycle += dt * 11;
      pl.moving = true;
      pl.rotY = Math.atan2(dig.point.x - pl.x, dig.point.z - pl.z);
    }
  }

  // Update Explorer 3D transform & limb swing
  explorer.root.position.set(pl.x, getTerrainHeight(pl.x, pl.z), pl.z);
  const greeting=currentModal && friendsClub.prompt()?.obj;
  const look=greeting?Math.atan2(greeting.x-pl.x,greeting.z-pl.z):pl.rotY;
  const facing=look-explorer.root.rotation.y;
  explorer.root.rotation.y+=Math.atan2(Math.sin(facing),Math.cos(facing))*(1-Math.exp(-dt*18));
  const sw = pl.moving ? Math.sin(pl.walkCycle) * 0.55 : 0;
  explorer.parts.bodyPivot.rotation.z=sw*.082;
  explorer.parts.bodyPivot.rotation.x=pl.moving?.087:0;
  explorer.parts.leftLeg.rotation.x = sw;
  expression(explorer.parts,elapsed,sw,pl.moving);
  explorer.parts.rightLeg.rotation.x = -sw;
  explorer.parts.leftArm.rotation.x = -sw * 0.7;
  explorer.parts.rightArm.rotation.x = sw * 0.7;
  explorer.parts.leftArm.rotation.z=THREE.MathUtils.damp(explorer.parts.leftArm.rotation.z,greeting?-2+.25*Math.sin(elapsed*6):0,11,dt);
  explorer.parts.bodyPivot.position.y = moving ? Math.abs(Math.sin(pl.walkCycle)) * 0.08 : Math.sin(elapsed * 2.5) * 0.02;

  // Pet AI & Stick Fetch
  const p = state.pet;
  if (state.started && !currentModal) {
    p.hunger = Math.max(0, p.hunger - dt * 0.14);
    p.energy = Math.max(0, p.energy - dt * (moving ? 0.12 : 0.025));
  }
  if (p.bubbleTimer > 0) p.bubbleTimer -= dt;
  if (p.jump > 0) p.jump = Math.max(0, p.jump - dt * 2.6);

  let targetX = pl.x - Math.sin(pl.rotY) * 2.0 + Math.cos(pl.rotY) * 0.6;
  let targetZ = pl.z - Math.cos(pl.rotY) * 2.0 - Math.sin(pl.rotY) * 0.6;
  if (!moving && !stickState) {
    targetX = pl.x - 1.38*Math.cos(camYaw);
    targetZ = pl.z + 1.38*Math.sin(camYaw) + .18;
  }
  if (stickState) {
    if (stickState.t < 1) {
      stickState.t = Math.min(1, stickState.t + dt * 2.2);
      stickState.x = stickState.sx + (stickState.tx - stickState.sx) * stickState.t;
      stickState.z = stickState.sz + (stickState.tz - stickState.sz) * stickState.t;
      stickMesh.position.set(stickState.x, getTerrainHeight(stickState.x, stickState.z) + 0.18 + Math.sin(stickState.t * Math.PI) * 1.4, stickState.z);
    }
    if (!stickState.fetched) {
      targetX = stickState.x; targetZ = stickState.z;
      if (Math.hypot(p.x - stickState.x, p.z - stickState.z) < 0.9 && stickState.t >= 1) {
        stickState.fetched = true; p.jump = 1; setPetBubble('捡到啦！', 1.8);
      }
    } else {
      stickMesh.position.set(p.x + Math.sin(p.rotY) * 0.55, getTerrainHeight(p.x, p.z) + 0.65, p.z + Math.cos(p.rotY) * 0.55);
      if (Math.hypot(p.x - pl.x, p.z - pl.z) < 2.2) {
        stickState = null; stickMesh.visible = false;
        p.bond = Math.min(100, p.bond + 6);
        sfx.petSound(p.type); addXP(12);
        showToast(`🪵 和 ${p.name} 玩了丢树枝！亲密 +6`, '#ffe399');
      }
    }
  }

  const tracking=trailState(state);
  if (state.started && !currentModal && !fishing.active && !stickState && !dig && followClue(state)) {
    sfx.gather();
    setPetBubble(tracking.step===2 ? '前面有宝藏！' : '还有一串爪印！',1.3);
    saveGame();
  }
  const clue = dig?.point || route(tracking);
  // From a distance the pet stays with the explorer, then leads the last few metres.
  const lead = !stickState && !fishing.active && (dig || (tracking.active && Math.hypot(pl.x-clue.x,pl.z-clue.z)<6.8));
  if (lead) {
    targetX = dig?.petX ?? clue.x - .95;
    targetZ = dig?.petZ ?? clue.z + .45;
    p.sleeping = false;
  }
  const pdx = targetX - p.x, pdz = targetZ - p.z;
  const pd = Math.hypot(pdx, pdz);
  const petMoving = pd > (lead ? .15 : .7);
  if (petMoving) {
    p.sleeping = false;
    const sp = Math.min(9.5, Math.max(3.8, pd * 2.4)) * PET_TYPES[p.type].speedBonus;
    p.x += (pdx / pd) * Math.min(pd,sp * dt);
    p.z += (pdz / pd) * Math.min(pd,sp * dt);
    p.rotY = Math.atan2(pdx, pdz);
    p.walkCycle += dt * 13;
  } else if (lead) {
    p.rotY=Math.atan2(clue.x-p.x,clue.z-p.z);
    if (dig && !currentModal) advanceDig(dt);
  } else if (nightAmt > 0.7 && CAMPSITES.some(c => Math.hypot(p.x - c.x, p.z - c.z) < 6) && !moving) {
    p.sleeping = true;
  }

  if (!petMoving && !lead && !stickState && !moving) p.rotY += Math.sin(camYaw+.27-p.rotY)*dt*5;
  petModel.parts.head.rotation.z=Math.sin(elapsed*1.9)*.071;
  petModel.parts.head.rotation.x=petMoving?Math.sin(p.walkCycle)*.068:Math.cos(elapsed*1.4)*.056;
  const pScale = 0.92 + Math.min(0.32, (p.lv - 1) * 0.09);
  petModel.root.position.set(p.x, getTerrainHeight(p.x, p.z) + Math.sin(p.jump * Math.PI) * 0.85, p.z);
  petModel.root.rotation.y = p.rotY;
  petModel.root.scale.setScalar(pScale);
  petModel.parts.tailPivot.rotation.y = Math.sin(elapsed * 8.5) * 0.35;
  petModel.parts.legs.forEach((leg, i) => {
    leg.rotation.x = petMoving ? Math.sin(p.walkCycle + (i % 2 === 0 ? 0 : Math.PI)) * 0.5 : 0;
  });
  petModel.parts.bodyPivot.position.y = p.sleeping ? -0.14 : (petMoving ? Math.abs(Math.sin(p.walkCycle)) * 0.06 : 0);
  const pawing=dig && !petMoving && dig.age<1.4;
  const beat=dig ? Math.sin(dig.age*22) : 0;
  petModel.parts.bodyPivot.rotation.x = pawing ? .34+.075*beat : 0;
  if (pawing) {
    petModel.parts.legs[0].rotation.x = -.58+beat*.68;
    petModel.parts.legs[1].rotation.x = -.58-beat*.68;
    petModel.parts.tailPivot.rotation.y = beat*.51;
  }
  drawTrail(tracking,clue,camYaw,elapsed,dig);
  // Unlockable 3D accessories visibility
  petModel.parts.scarf.visible = p.lv >= 2;
  petModel.parts.hat.visible = p.lv >= 3;
  petModel.parts.starBadge.visible = p.lv >= 4;
  if (p.lv >= 4) petModel.parts.starBadge.rotation.y += dt * 2.2;

  // Camp welcome banner trigger
  const nearCamp = CAMPSITES.find(c => Math.hypot(pl.x - c.x, pl.z - c.z) < 6.5);
  if (state.started && nearCamp && nearCamp.id !== lastCampId) {
    lastCampId = nearCamp.id;
    showCampBanner(nearCamp.en, nearCamp.name);
  } else if (!nearCamp) {
    lastCampId = null;
  }

  const portrait = camera.aspect < .95;
  if (!state.started) {
    camYaw = -.1 + Math.sin(elapsed * .22) * .13;
    camTarget.set(portrait ? -16.53 : -17.45, portrait ? .27 : 1.65, 16.45);
  } else {
    // Reframe the whole party while unearthing a cache, even in portrait.
    const focus = builder.focus ?? dig?.point ?? pl;
    camTarget.lerp(new THREE.Vector3(focus.x, getTerrainHeight(focus.x, focus.z) + 1.28, focus.z), Math.hypot(focus.x-camTarget.x,focus.z-camTarget.z)>8 ? 1 : Math.min(1, dt * 8));
  }
  const reveal = dig ? THREE.MathUtils.smoothstep(dig.age,0,.8) *
    (1-THREE.MathUtils.smoothstep(dig.age,2.6,3.4)) : 0;
  const frame = !state.started ? (portrait ? 7.6 : 5.65) : builder.focus ? Math.max(23, 18 / camera.aspect) : THREE.MathUtils.lerp(camDist, Math.max(11, 3.1 / (camera.aspect * Math.tan(camera.fov * Math.PI / 360))), reveal);
  // Raise the view to see over the cooking tripod when circling the fire.
  const sx=Math.sin(camYaw),sz=Math.cos(camYaw);
  let lift=0;
  if(state.started&&!builder.focus&&nearCamp){
    const dx=nearCamp.x+1.1-pl.x,dz=nearCamp.z+.6-pl.z;
    const across=Math.abs(dx*sz-dz*sx),depth=dx*sx+dz*sz;
    lift=.48*(1-THREE.MathUtils.smoothstep(across,.21,1.22))*
      THREE.MathUtils.smoothstep(depth,0,.85)*(1-THREE.MathUtils.smoothstep(depth,2.4,4.6));
  }
  cameraLift=THREE.MathUtils.damp(cameraLift,lift,9,dt);
  const pitch = !state.started ? (portrait?.159:.078) : builder.focus ? Math.PI/4 :
    THREE.MathUtils.lerp(.172+cameraLift+reveal*.26,.79,THREE.MathUtils.smoothstep(frame,10,26));
  const hDist = Math.cos(pitch) * frame;
  const vDist = Math.sin(pitch) * frame;
  camera.position.set(
    camTarget.x + Math.sin(camYaw) * hDist,
    camTarget.y + vDist,
    camTarget.z + Math.cos(camYaw) * hDist
  );
  camera.lookAt(camTarget);
  for (const tree of occluders) {
    const x=tree.x-camTarget.x,z=tree.z-camTarget.z;
    const depth=x*sx+z*sz;
    if(tree.object.coarse)tree.object.geometry=x*x+z*z>18*18?tree.object.coarse:tree.object.full;
    tree.object.visible=depth<0 || depth>hDist+2 || depth*Math.tan(pitch)>7 ||
      Math.abs(x*sz-z*sx)>tree.r*2.65+.7;
  }

  // Keep the shadow frustum centred on the current view.
  packTrees(camera,camTarget,sunLight.shadow.camera.right);
  sunLight.position.set(camTarget.x + 24, camTarget.y + 34, camTarget.z + 20);
  sunLight.target.position.copy(camTarget);
  {
    // Expand only when zoomed out, especially for the portrait building view.
    const span = Math.min(36,Math.max(18,Math.ceil(frame*Math.max(.85,camera.aspect*.54))));
    const frustum=sunLight.shadow.camera;
    if(frustum.right!==span){
      Object.assign(frustum,{left:-span,bottom:-span,right:span,top:span});
      frustum.updateProjectionMatrix();
      sunLight.shadow.bias = -.0006 * span/18;
    }
  }

  // Project 3D pet speech bubble to screen
  const bubbleEl = document.getElementById('petBubble3D');
  const showBubble = state.started && p.bubbleTimer > 0 && p.bubble;
  if (showBubble) {
    bubbleVec.set(p.x, getTerrainHeight(p.x, p.z) + 1.85, p.z).project(camera);
    const sx = (bubbleVec.x * 0.5 + 0.5) * window.innerWidth;
    const sy = (-bubbleVec.y * 0.5 + 0.5) * window.innerHeight;
    bubbleEl.style.left = `${sx}px`;
    bubbleEl.style.top = `${sy}px`;
    setLabel('petBubble3D', p.bubble);
  }
  bubbleEl.classList.toggle('hidden', !showBubble);

  if (state.started) {
    activePrompt = findInteractable();
    updateHUD();
  }

  plots.update(state,state.started&&!currentModal?dt*1.5:0);
  animateVillage(state,elapsed);
  builder.sync(dt, elapsed, nightAmt);
  drawFriends(dt,elapsed);
  if(takeSupperPhoto){
    takeSupperPhoto=false;
    state.photos??={};
    try{
      state.photos.supper=takePhoto(renderer,scene,explorer,petModel,landmarkObjects,
        {...mealCard,x:-16,z:17.28,yaw:0},state,[],collectibles);
      saveGame();showToast('星灯合影已收入手账');
    }catch{showToast('无法保存合影')}
  }
  renderer.render(scene, camera);
}

requestAnimationFrame(animate);
