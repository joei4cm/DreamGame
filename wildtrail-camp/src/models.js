import {tentAt} from './lodge.js';
import {craft,contact} from './workshop.js';
export { createExplorer } from "./camper.js";
import * as THREE from 'three';
import { PET_TYPES } from './data.js';

function shadow(mesh, receive = false) {
  mesh.castShadow = true;
  mesh.receiveShadow = receive;
  return mesh;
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

  head.scale.setScalar(1.28);
  head.position.y=.819;
  const face=craft();
  for(const s of [-1,1]){
    face.ball(cfg.bellyColor,.139*s,-.088,.218,.146,.104,.061,.22*s);
    face.ball(0xfd9872,.181*s,-.031,.273,.058,.026,.013);
    face.ball(0xffb19a,.18*s,.273,.089,.043,.099,.019,-s*.25);
    face.line(0x612d21,.009,[0,-.079,.424],[s*.04,-.105,.424],[s*.079,-.083,.406]);
  }
  face.mesh(head);
  const collar=craft();
  collar.ball(0xc53e28,0,.565,.287,.339,.093,.3);
  collar.ball(0xffbe36,0,.49,.58,.073);
  collar.mesh(bodyPivot);
  contact(root,.61,.75);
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

  const tent=tentAt(g,camp);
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

  const hanger=craft();
  hanger.line(0x3f3531,.028,[0,2,0],[0,1.61,0]);
  hanger.line(0x43362a,.028,[-.29,1.19,0],[0,1.61,0],[.29,1.19,0]);
  hanger.shape(new THREE.CylinderGeometry(.347,.33,.09,14),0x91654a,0,1.23,0);
  hanger.mesh(fireGroup);
  return { group: g, tent, flameOuter, flameInner, fireLight };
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
  const sign=craft();
  sign.box(0x805433,0,.66,0,.16,1.47,.16);
  sign.box(0xac6733,0,1.18,0,1.13,.79,.24,.065);
  sign.box(0xffedba,0,1.16,.13,.73,.408,.044,.02);
  sign.box(0xffedba,0,1.37,.13,.31,.128,.04);
  sign.ball(0x23504d,0,1.16,.17,.158,.158,.03);
  sign.ball(0x74beb9,0,1.16,.21,.088,.088,.014);
  sign.mesh(g);
  const orb = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.38, 0),
    new THREE.MeshStandardMaterial({ color: 0xffe27a, emissive: 0xffb703, emissiveIntensity: 0.85, roughness: 0.2 })
  );
  orb.position.y = 1.9;
  orb.scale.setScalar(.45);g.add(orb);
  return { group: g, orb };
}
