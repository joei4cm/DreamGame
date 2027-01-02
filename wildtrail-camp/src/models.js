import { outfit } from './trailKit.js';
import * as THREE from 'three';
import { PET_TYPES } from './data.js';

function shadow(mesh, receive = false) {
  mesh.castShadow = true;
  mesh.receiveShadow = receive;
  return mesh;
}

export function createExplorer(jacket = 0x3b7660) {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf7d6b5, roughness: 0.72 });
  const jacketMat = new THREE.MeshStandardMaterial({ color: jacket, roughness: 0.78 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x4b4036, roughness: 0.85 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x613e25, roughness: 0.82 });
  const hatMat = new THREE.MeshStandardMaterial({ color: 0xe6b65c, roughness: 0.75 });
  const bandMat = new THREE.MeshStandardMaterial({ color: 0xb84c35, roughness: 0.7 });
  const bagMat = new THREE.MeshStandardMaterial({ color: 0xc97b36, roughness: 0.82 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x4a3122, roughness: 0.88 });

  // Legs
  const leftLeg = new THREE.Group(); leftLeg.position.set(-0.18, 0.52, 0);
  const rightLeg = new THREE.Group(); rightLeg.position.set(0.18, 0.52, 0);
  const legGeo = new THREE.CylinderGeometry(0.11, 0.1, 0.44, 8);
  const bootGeo = new THREE.BoxGeometry(0.22, 0.16, 0.3);
  [leftLeg, rightLeg].forEach(leg => {
    const l = shadow(new THREE.Mesh(legGeo, pantsMat)); l.position.y = -0.22; leg.add(l);
    const b = shadow(new THREE.Mesh(bootGeo, bootMat)); b.position.set(0, -0.44, 0.05); leg.add(b);
    bodyPivot.add(leg);
  });

  // Torso
  const torso = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.331, 0.36, 0.72, 16), jacketMat));
  torso.position.y = 0.86;
  bodyPivot.add(torso);

  // Arms
  const leftArm = new THREE.Group(); leftArm.position.set(-0.368, 1.105, 0);
  const rightArm = new THREE.Group(); rightArm.position.set(0.368, 1.105, 0);
  const armGeo = new THREE.CapsuleGeometry(.104,.386,3,9);
  [leftArm, rightArm].forEach(arm => {
    const a = shadow(new THREE.Mesh(armGeo, jacketMat)); a.position.y = -0.188; arm.add(a);
    const h = shadow(new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), skinMat)); h.position.y = -0.493; arm.add(h);
    bodyPivot.add(arm);
  });

  // Backpack + rolled sleeping pad
  const pack = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.62, 0.32), bagMat));
  pack.position.set(0, 0.92, -0.34);
  bodyPivot.add(pack);
  const pad = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.62, 10), new THREE.MeshStandardMaterial({ color: 0xe8d8a8, roughness: 0.85 })));
  pad.rotation.z = Math.PI / 2;
  pad.position.set(0, 1.3, -0.34);
  bodyPivot.add(pad);

  // Head
  const head = shadow(new THREE.Mesh(new THREE.SphereGeometry(0.33, 14, 12), skinMat));
  head.position.y = 1.5;
  bodyPivot.add(head);

  const hair = shadow(new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.435), hairMat));
  hair.position.set(0, 1.522, -0.012);
  hair.rotation.z=.075;
  bodyPivot.add(hair);

  // Eyes
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x241812, roughness: 0.25 });
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), eyeMat); eyeL.position.set(-0.11, 1.5, 0.29);
  const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), eyeMat); eyeR.position.set(0.11, 1.5, 0.29);
  bodyPivot.add(eyeL, eyeR);

  // Fine face details read best when the journal camera comes close.
  const smile = new THREE.Mesh(new THREE.TorusGeometry(.059,.009,5,14,Math.PI*.73),eyeMat);
  smile.rotation.z=1.135*Math.PI;
  smile.position.set(0,1.435,.315);
  bodyPivot.add(smile);
  const blush=new THREE.MeshStandardMaterial({color:0xed9476});
  for (const sign of [-1,1]){
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(.041,8,6),blush);
    cheek.scale.set(1,.55,.46);
    cheek.position.set(.184*sign,1.444,.267);
    bodyPivot.add(cheek);
    const glint=new THREE.Mesh(new THREE.SphereGeometry(.013,6,4),new THREE.MeshBasicMaterial({color:0xfff5db}));
    glint.position.set(.11*sign-.009,1.512,.326);
    bodyPivot.add(glint);
  }

  // Safari Hat
  const brim = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.58, 0.06, 16), hatMat));
  brim.position.y = 1.72;
  bodyPivot.add(brim);
  const crown = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.26, 14), hatMat));
  crown.position.y = 1.86;
  bodyPivot.add(crown);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.345, 0.345, 0.06, 14), bandMat);
  band.position.y = 1.78;
  bodyPivot.add(band);

  // Scarf accent
  const scarf = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.065, 8, 14), bandMat));
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 1.22;
  bodyPivot.add(scarf);
  outfit(bodyPivot,jacketMat);

  return {
    root,
    parts: { bodyPivot, leftLeg, rightLeg, leftArm, rightArm, jacketMat },
  };
}

export function createPetModel(type) {
  const cfg = PET_TYPES[type] || PET_TYPES.fox;
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const bodyMat = new THREE.MeshStandardMaterial({ color: cfg.bodyColor, roughness: 0.72 });
  const bellyMat = new THREE.MeshStandardMaterial({ color: cfg.bellyColor, roughness: 0.8 });
  const earMat = new THREE.MeshStandardMaterial({ color: cfg.earColor, roughness: 0.78 });
  const tipMat = new THREE.MeshStandardMaterial({ color: cfg.tailTipColor, roughness: 0.82 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x221712, roughness: 0.2 });
  const noseMat = new THREE.MeshStandardMaterial({ color: type === 'cat' ? 0xf29cb0 : 0x2c201b, roughness: 0.35 });

  // Torso
  const torso = shadow(new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), bodyMat));
  torso.scale.set(0.92, 0.8, 1.32);
  torso.position.set(0, 0.44, 0);
  bodyPivot.add(torso);

  const chest = shadow(new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8), bellyMat));
  chest.position.set(0, 0.42, 0.28);
  bodyPivot.add(chest);

  // Legs
  const legs = [];
  const legPos = [[-0.19, 0.24, 0.24], [0.19, 0.24, 0.24], [-0.19, 0.24, -0.24], [0.19, 0.24, -0.24]];
  const legGeo = new THREE.CylinderGeometry(0.075, 0.065, 0.32, 8);
  legPos.forEach(([x, y, z]) => {
    const leg = new THREE.Group();
    leg.position.set(x, y, z);
    const m = shadow(new THREE.Mesh(legGeo, bodyMat));
    m.position.y = -0.09;
    leg.add(m);
    const paw = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), bellyMat);
    paw.position.set(0, -0.22, 0.03);
    leg.add(paw);
    bodyPivot.add(leg);
    legs.push(leg);
  });

  // Head group
  const head = new THREE.Group();
  head.position.set(0, 0.72, 0.36);
  bodyPivot.add(head);

  const skull = shadow(new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 12), bodyMat));
  skull.scale.set(1.06, 0.94, 0.98);
  head.add(skull);

  const muzzle = shadow(new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), bellyMat));
  muzzle.scale.set(1.1, 0.78, 1.18);
  muzzle.position.set(0, -0.08, 0.26);
  head.add(muzzle);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 8), noseMat);
  nose.position.set(0, -0.04, 0.41);
  head.add(nose);

  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), eyeMat); eyeL.position.set(-0.12, 0.05, 0.25);
  const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), eyeMat); eyeR.position.set(0.12, 0.05, 0.25);
  head.add(eyeL, eyeR);

  for(const eye of [eyeL,eyeR]){
    const glint=new THREE.Mesh(new THREE.SphereGeometry(.012,6,4),new THREE.MeshBasicMaterial({color:0xfff6e8}));
    glint.position.set(-.01,.014,.039);
    eye.add(glint);
  }

  // Ears
  const earGeo = type === 'fox'
    ? new THREE.ConeGeometry(0.11, 0.34, 6)
    : type === 'cat'
      ? new THREE.ConeGeometry(0.1, 0.24, 5)
      : new THREE.ConeGeometry(0.1, 0.22, 6);
  const earL = shadow(new THREE.Mesh(earGeo, earMat)); earL.position.set(-0.18, 0.3, 0.02); earL.rotation.z = 0.25;
  const earR = shadow(new THREE.Mesh(earGeo, earMat)); earR.position.set(0.18, 0.3, 0.02); earR.rotation.z = -0.25;
  head.add(earL, earR);

  // Tail
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.52, -0.44);
  bodyPivot.add(tailPivot);
  if (type === 'fox') {
    const t = shadow(new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.65, 8), bodyMat));
    t.rotation.x = -Math.PI * 0.62; t.position.set(0, 0.14, -0.24); tailPivot.add(t);
    const tip = shadow(new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), tipMat));
    tip.position.set(0, 0.28, -0.5); tailPivot.add(tip);
  } else if (type === 'shiba') {
    const t = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.065, 8, 12, Math.PI * 1.4), bodyMat));
    t.position.set(0, 0.14, -0.06); t.rotation.y = Math.PI / 2; tailPivot.add(t);
  } else {
    const t = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.58, 8), bodyMat));
    t.rotation.x = -0.45; t.position.set(0, 0.24, -0.14); tailPivot.add(t);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), tipMat);
    tip.position.set(0, 0.48, -0.26); tailPivot.add(tip);
  }

  // Unlockable Accessories
  const scarf = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.055, 8, 14), new THREE.MeshStandardMaterial({ color: 0xe04b4b, roughness: 0.7 })));
  scarf.rotation.x = Math.PI / 2; scarf.position.set(0, 0.56, 0.24); scarf.visible = false;
  bodyPivot.add(scarf);

  const hat = new THREE.Group();
  const hBrim = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.04, 14), new THREE.MeshStandardMaterial({ color: 0xf4ca68, roughness: 0.78 })));
  const hTop = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.15, 12), new THREE.MeshStandardMaterial({ color: 0xe7b64a, roughness: 0.78 })));
  hTop.position.y = 0.09;
  hat.add(hBrim, hTop);
  hat.position.set(0, 0.28, 0.04);
  hat.visible = false;
  head.add(hat);

  const starBadge = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.12, 0),
    new THREE.MeshStandardMaterial({ color: 0xffe066, emissive: 0xffb703, emissiveIntensity: 0.8, roughness: 0.2 })
  );
  starBadge.position.set(0, 1.38, 0.26);
  starBadge.visible = false;
  bodyPivot.add(starBadge);

  return {
    root,
    parts: { bodyPivot, head, legs, tailPivot, scarf, hat, starBadge },
  };
}

// One draw per rigid cluster, in its parent's frame. Bushes still bob
// independently, and picking up a bundle hides only that bundle.
function cluster(geometry, material, count, place) {
  const mesh = new THREE.InstancedMesh(geometry, material, count);
  const part = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    place(part, i);
    part.updateMatrix();
    mesh.setMatrixAt(i, part.matrix);
  }
  return mesh;
}

export function createCampSite(camp) {
  const g = new THREE.Group();

  // Tent
  const tent = new THREE.Group();
  tent.position.set(-2.3, 0, -1.2);
  tent.rotation.y = 0.42;
  const tentMat = new THREE.MeshStandardMaterial({ color: camp.tentColor, roughness: 0.8, flatShading: true });
  const tentGeo = new THREE.ConeGeometry(2.15, 2.5, 4);
  const tentMesh = shadow(new THREE.Mesh(tentGeo, tentMat), true);
  tentMesh.rotation.y = Math.PI / 4;
  tentMesh.scale.set(1.0, 1.0, 1.25);
  tentMesh.position.y = 1.22;
  tent.add(tentMesh);
  const flap = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.35), new THREE.MeshStandardMaterial({ color: 0x2b1d14, side: THREE.DoubleSide }));
  flap.position.set(0, 0.68, 1.62);
  flap.rotation.x = -0.35;
  tent.add(flap);
  // Warm tent lantern
  const lantern = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xffdf80, emissive: 0xffaa33, emissiveIntensity: 0.9 })
  );
  lantern.position.set(1.3, 0.52, 1.6);
  tent.add(lantern);
  g.add(tent);

  // Campfire ring
  const fireGroup = new THREE.Group();
  fireGroup.position.set(1.1, 0, 0.6);
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x7c7a74, roughness: 0.95, flatShading: true });
  const stones = cluster(new THREE.DodecahedronGeometry(0.24, 0), stoneMat, 9, (stone, i) => {
    const a = (i / 9) * Math.PI * 2;
    stone.position.set(Math.cos(a) * 0.82, 0.14, Math.sin(a) * 0.82);
  });
  fireGroup.add(shadow(stones, true));
  const logMat = new THREE.MeshStandardMaterial({ color: 0x623c20, roughness: 0.9 });
  const logs = cluster(new THREE.CylinderGeometry(0.1, 0.12, 1.3, 7), logMat, 3, (log, i) => {
    log.rotation.set(0, (i / 3) * Math.PI, Math.PI / 2.2);
    log.position.y = 0.22;
  });
  fireGroup.add(shadow(logs));

  // Animated flames
  const flameOuter = new THREE.Mesh(
    new THREE.ConeGeometry(0.45, 1.15, 7),
    new THREE.MeshStandardMaterial({ color: 0xff6b24, emissive: 0xff5a12, emissiveIntensity: 1.4, transparent: true, opacity: 0.9 })
  );
  flameOuter.position.y = 0.7;
  fireGroup.add(flameOuter);

  const flameInner = new THREE.Mesh(
    new THREE.ConeGeometry(0.25, 0.72, 6),
    new THREE.MeshStandardMaterial({ color: 0xffe066, emissive: 0xffc83d, emissiveIntensity: 1.8 })
  );
  flameInner.position.y = 0.56;
  fireGroup.add(flameInner);

  const fireLight = new THREE.PointLight(0xff9b42, 4.5, 14, 1.5);
  fireLight.position.set(0, 1.3, 0);
  fireGroup.add(fireLight);

  // Cooking Tripod & Pot
  const tripodMat = new THREE.MeshStandardMaterial({ color: 0x4b382a, roughness: 0.9 });
  const tripod = cluster(new THREE.CylinderGeometry(0.04, 0.05, 2.2, 6), tripodMat, 3, (pole, i) => {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    pole.position.set(Math.cos(a) * 0.52, 0.95, Math.sin(a) * 0.52);
    pole.rotation.set(Math.sin(a) * 0.38, 0, -Math.cos(a) * 0.38);
  });
  fireGroup.add(shadow(tripod));
  const pot = shadow(new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), new THREE.MeshStandardMaterial({ color: 0x35373a, roughness: 0.55, metalness: 0.45 })));
  pot.position.set(0, 1.12, 0);
  fireGroup.add(pot);

  g.add(fireGroup);

  // Log bench
  const bench = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 2.1, 8), new THREE.MeshStandardMaterial({ color: 0x8d5b34, roughness: 0.9 })), true);
  bench.rotation.z = Math.PI / 2;
  bench.rotation.y = -0.3;
  bench.position.set(1.2, 0.25, 2.9);
  g.add(bench);

  // Wooden signpost
  const post = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.8, 7), logMat));
  post.position.set(-0.2, 0.9, 2.9);
  const board = shadow(new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.42, 0.08), new THREE.MeshStandardMaterial({ color: 0xc89862, roughness: 0.85 })));
  board.position.set(-0.2, 1.55, 2.95);
  board.rotation.y = 0.2;
  g.add(post, board);

  return { group: g, flameOuter, flameInner, fireLight };
}

export function createTree(type, scale = 1) {
  const g = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({
    color: type === 'birch' ? 0xebe5d8 : 0x714b2e,
    roughness: 0.92,
  });

  if (type === 'pine') {
    const trunk = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 1.8, 7), trunkMat));
    trunk.position.y = 0.9;
    g.add(trunk);
    const colors = [0x2f6845, 0x3b7e53, 0x4b9460];
    colors.forEach((c, i) => {
      const cone = shadow(new THREE.Mesh(new THREE.ConeGeometry(1.65 - i * 0.36, 2.1, 7), new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, flatShading: true })), true);
      cone.position.y = 2.0 + i * 1.15;
      g.add(cone);
    });
  } else {
    const trunk = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 2.1, 7), trunkMat));
    trunk.position.y = 1.05;
    g.add(trunk);
    const leafCol = type === 'birch' ? 0x8bc462 : 0x4c944c;
    const leafMat = new THREE.MeshStandardMaterial({ color: leafCol, roughness: 0.85, flatShading: true });
    const c1 = shadow(new THREE.Mesh(new THREE.DodecahedronGeometry(1.45, 1), leafMat), true);
    c1.position.set(0, 2.9, 0);
    const c2 = shadow(new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 0), leafMat), true);
    c2.position.set(0.75, 2.6, 0.35);
    const c3 = shadow(new THREE.Mesh(new THREE.DodecahedronGeometry(0.9, 0), leafMat), true);
    c3.position.set(-0.68, 2.55, -0.3);
    g.add(c1, c2, c3);
  }
  g.scale.setScalar(scale);
  return g;
}

export function createCollectibleMesh(type) {
  const g = new THREE.Group();
  if (type === 'berry') {
    const bush = shadow(new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 0), new THREE.MeshStandardMaterial({ color: 0x3b7a45, roughness: 0.85 })));
    bush.position.y = 0.32; g.add(bush);
    const bMat = new THREE.MeshStandardMaterial({ color: 0xe63956, emissive: 0x550818, emissiveIntensity: 0.25, roughness: 0.3 });
    const fruit = [[-0.2, 0.5, 0.28], [0.22, 0.45, 0.22], [0, 0.65, -0.1]];
    g.add(cluster(new THREE.SphereGeometry(0.11, 8, 8), bMat, fruit.length, (berry, i) => {
      berry.position.set(...fruit[i]);
    }));
  } else if (type === 'mushroom') {
    const stem = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.38, 8), new THREE.MeshStandardMaterial({ color: 0xf4ead2, roughness: 0.85 })));
    stem.position.y = 0.19;
    const cap = shadow(new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.34, 9), new THREE.MeshStandardMaterial({ color: 0xd94e3f, roughness: 0.7 })));
    cap.position.y = 0.44;
    g.add(stem, cap);
  } else if (type === 'wood') {
    const mat = new THREE.MeshStandardMaterial({ color: 0x8b5a34, roughness: 0.9 });
    const bundle = cluster(new THREE.CylinderGeometry(0.09, 0.09, 0.82, 7), mat, 3, (log, i) => {
      log.rotation.z = Math.PI / 2;
      log.position.set(0, i === 2 ? 0.25 : 0.1, i === 0 ? -0.1 : i === 1 ? 0.1 : 0);
    });
    g.add(shadow(bundle));
  } else if (type === 'herb') {
    const mat = new THREE.MeshStandardMaterial({ color: 0x45b87d, emissive: 0x155235, emissiveIntensity: 0.25, roughness: 0.75 });
    const leaves = cluster(new THREE.ConeGeometry(0.12, 0.65, 5), mat, 4, (blade, i) => {
      blade.position.set(Math.cos(i * 1.57) * 0.16, 0.32, Math.sin(i * 1.57) * 0.16);
      blade.rotation.z = (Math.random() - 0.5) * 0.45;
    });
    g.add(shadow(leaves));
  } else {
    const star = shadow(new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.MeshStandardMaterial({ color: 0xffe66d, emissive: 0xffb703, emissiveIntensity: 0.95, roughness: 0.18 })
    ));
    star.position.y = 0.58;
    g.add(star);
  }
  // Subtle sparkle ring
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.45, 0.58, 16),
    new THREE.MeshBasicMaterial({ color: 0xfff3b0, side: THREE.DoubleSide, transparent: true, opacity: 0.38 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.06;
  g.add(ring);
  return g;
}

export function createLandmarkPedestal() {
  const g = new THREE.Group();
  const base = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.9, 0.35, 8), new THREE.MeshStandardMaterial({ color: 0xa8a298, roughness: 0.9, flatShading: true })), true);
  base.position.y = 0.17;
  const pillar = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 1.1, 8), new THREE.MeshStandardMaterial({ color: 0xc8c2b4, roughness: 0.85, flatShading: true })));
  pillar.position.y = 0.85;
  const orb = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.38, 0),
    new THREE.MeshStandardMaterial({ color: 0xffe27a, emissive: 0xffb703, emissiveIntensity: 0.85, roughness: 0.2 })
  );
  orb.position.y = 1.9;
  g.add(base, pillar, orb);
  return { group: g, orb };
}
