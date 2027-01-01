import * as THREE from 'three';
import { WORLD_HALF, CAMPSITES } from './data.js';

export const LAKE = { x: 20, z: 14, rx: 7.4, rz: 5.8 };
export const DOCK = { x: 12.2, z: 14, w: 3.4, d: 2.2 };
export const BRIDGE = { x: 2, z: 10, w: 4.8, d: 3.6 };

export function distToRiver(x, z) {
  // Winding river running roughly north-south around x = 2 + sin(z * 0.16) * 2.4
  const rx = 2 + Math.sin(z * 0.14) * 2.2;
  if (z < -4 || z > WORLD_HALF - 4) return 99;
  return Math.abs(x - rx);
}

export function isOnBridge(x, z) {
  return Math.abs(x - BRIDGE.x) < BRIDGE.w * 0.56 && Math.abs(z - BRIDGE.z) < BRIDGE.d * 0.65;
}

export function isOnDock(x, z) {
  return Math.abs(x - DOCK.x) < DOCK.w * 0.6 && Math.abs(z - DOCK.z) < DOCK.d * 0.65;
}

export function isInWater(x, z) {
  if (isOnBridge(x, z) || isOnDock(x, z)) return false;
  const lx = (x - LAKE.x) / (LAKE.rx - 0.3);
  const lz = (z - LAKE.z) / (LAKE.rz - 0.3);
  if (lx * lx + lz * lz < 1) return true;
  if (z > -2 && z < WORLD_HALF - 6 && distToRiver(x, z) < 1.95) return true;
  return false;
}

export function getTerrainHeight(x, z) {
  // Base gentle hills kept well above water plane (-0.38)
  let h = 0.45 + Math.sin(x * 0.08) * Math.cos(z * 0.08) * 0.45 + Math.sin(x * 0.18 + z * 0.12) * 0.16;

  // Starlight Summit plateau in north-east
  const dSummit = Math.hypot(x - 21, z + 18);
  if (dSummit < 18) {
    const t = Math.max(0, 1 - dSummit / 18);
    h += t * t * 3.8;
  }

  // Flatten campsite clearings nicely above water
  for (const c of CAMPSITES) {
    const d = Math.hypot(x - c.x, z - c.z);
    if (d < 9.5) {
      const target = c.id === 'summit_camp' ? 3.4 : 0.42;
      const t = Math.max(0, 1 - d / 9.5);
      h = h * (1 - t * t) + target * (t * t);
    }
  }

  // Clamp base land safely above water level (-0.38) before carving water bodies
  h = Math.max(0.22, h);

  // Carve lake bed below water level (-0.38)
  const lx = (x - LAKE.x) / LAKE.rx;
  const lz = (z - LAKE.z) / LAKE.rz;
  const ld = lx * lx + lz * lz;
  if (ld < 1.2) {
    const t = Math.max(0, 1 - ld / 1.2);
    h = h * (1 - t * 1.15) + (-1.5) * Math.min(1, t * 1.15);
  }
  // Carve river channel only along the river Z span
  const rd = distToRiver(x, z);
  if (rd < 3.4) {
    const t = Math.max(0, 1 - rd / 3.4);
    h = h * (1 - t * 0.95) + (-1.35) * (t * 0.95);
  }

  // Rim mountains around outer edge
  const edge = Math.max(Math.abs(x), Math.abs(z));
  if (edge > WORLD_HALF - 8) {
    const t = (edge - (WORLD_HALF - 8)) / 8;
    h += t * t * 4.5;
  }

  return h;
}

export function buildTerrainMesh() {
  const size = WORLD_HALF * 2;
  const segs = 96;
  const geo = new THREE.PlaneGeometry(size, size, segs, segs);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position;
  const colors = [];
  const color = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const y = getTerrainHeight(x, z);
    pos.setY(i, y);

    // Biome tinting
    const dCamp = Math.hypot(x + 16, z - 12);
    const dMeadow = Math.hypot(x + 4, z + 16);
    const dSummit = Math.hypot(x - 21, z + 18);
    const dLake = Math.hypot((x - LAKE.x) / LAKE.rx, (z - LAKE.z) / LAKE.rz);

    if (y < -0.25) {
      color.setHex(0xbba275); // sandy bed
    } else if (dLake < 1.2 || distToRiver(x, z) < 2.8) {
      color.setHex(0xcab688); // shoreline sand
    } else if (dCamp < 6.2) {
      color.setHex(0xc9b082); // camp dirt clearing
    } else if (dSummit < 9.5) {
      color.setHex(0x8ea672); // alpine grass
    } else if (dMeadow < 12) {
      color.setHex(0x81bc5e); // lush flower meadow
    } else if (Math.abs(z - 10) < 1.6 && x > -16 && x < 12) {
      color.setHex(0xcab286); // dirt trail
    } else if (Math.abs(x + 8) < 1.5 && z > -16 && z < 11) {
      color.setHex(0xcab286); // trail to meadow
    } else if (Math.abs(z + 16) < 1.6 && x > -5 && x < 20) {
      color.setHex(0xcab286); // trail to summit
    } else {
      const n = (Math.sin(x * 0.23) * Math.cos(z * 0.23)) * 0.04;
      color.setRGB(0.42 + n, 0.65 + n, 0.34 + n * 0.5);
    }
    colors.push(color.r, color.g, color.b);
  }

  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.94,
    metalness: 0.02,
    flatShading: false,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  return mesh;
}

export function buildWaterAndStructures() {
  const group = new THREE.Group();

  // Water plane
  const waterGeo = new THREE.PlaneGeometry(WORLD_HALF * 1.9, WORLD_HALF * 1.9);
  waterGeo.rotateX(-Math.PI / 2);
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x3ea2be,
    roughness: 0.16,
    metalness: 0.25,
    transparent: true,
    opacity: 0.82,
  });
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.position.y = -0.38;
  water.receiveShadow = true;
  group.add(water);

  // Wooden bridge across river
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x9b6b43, roughness: 0.88 });
  const railMat = new THREE.MeshStandardMaterial({ color: 0x6b4528, roughness: 0.9 });
  const bridge = new THREE.Group();
  bridge.position.set(BRIDGE.x, 0.15, BRIDGE.z);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(BRIDGE.w, 0.22, BRIDGE.d), woodMat);
  deck.castShadow = true; deck.receiveShadow = true;
  bridge.add(deck);
  [-1.55, 1.55].forEach(rz => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(BRIDGE.w, 0.55, 0.16), railMat);
    rail.position.set(0, 0.35, rz);
    rail.castShadow = true;
    bridge.add(rail);
  });
  group.add(bridge);

  // Lakeside fishing dock
  const dock = new THREE.Group();
  dock.position.set(DOCK.x, 0.08, DOCK.z);
  const dockDeck = new THREE.Mesh(new THREE.BoxGeometry(DOCK.w, 0.2, DOCK.d), woodMat);
  dockDeck.castShadow = true; dockDeck.receiveShadow = true;
  dock.add(dockDeck);
  [[-1.4, -0.9], [1.4, -0.9], [-1.4, 0.9], [1.4, 0.9]].forEach(([px, pz]) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.1, 7), railMat);
    post.position.set(px, 0.1, pz); post.castShadow = true;
    dock.add(post);
  });
  group.add(dock);

  // Flower tufts in Windchime Meadow
  const fColors = [0xfff2c2, 0xf7a8b8, 0xffd166, 0x9ad1d4, 0xff9f68];
  const fGeo = new THREE.DodecahedronGeometry(0.18, 0);
  for (let i = 0; i < 65; i++) {
    const a = (i * 2.3999) % (Math.PI * 2);
    const r = 2 + (i % 11) * 0.95;
    const fx = -4 + Math.cos(a) * r;
    const fz = -16 + Math.sin(a) * r;
    const f = new THREE.Mesh(fGeo, new THREE.MeshStandardMaterial({ color: fColors[i % fColors.length], roughness: 0.7 }));
    f.position.set(fx, getTerrainHeight(fx, fz) + 0.16, fz);
    group.add(f);
  }

  return { group, water };
}
