import { PerspectiveCamera, Vector2 } from 'three';
import { getTerrainHeight } from './world.js';

// The camera looks back along the trail. The actors only pose for one render.
// Keep landmarks distinct and leave the bridge rail out of the foreground.
const angles = {
  spot_camp: 2.48,
  spot_bridge: -1.57,
  spot_dock: -1.1,
  spot_meadow: -0.44,
  spot_summit: 2.42,
};
export function poseAt(spot, offset) {
  const a = spot.yaw ?? angles[spot.id],
    x = spot.x + offset * Math.cos(a),
    z = spot.z - offset * Math.sin(a);
  return { x, z, y: getTerrainHeight(x, z), a };
}

export function takePhoto(renderer, scene, explorer, pet, markers, spot, state, friends = [], props = []) {
  const cast = [{ person: explorer, pet, name: state.pet?.name }, ...friends];
  const actors = cast.flatMap((m) => [m.person.root, m.pet.root]);
  const restore = [];
  for (const { badge } of friends) {
    const visible = badge.visible;
    restore.push(() => {
      badge.visible = visible;
    });
    badge.visible = false;
  }
  for (const actor of actors)
    actor.traverse((o) => {
      const p = o.position.clone(),
        q = o.quaternion.clone();
      restore.push(() => {
        o.position.copy(p);
        o.quaternion.copy(q);
      });
    });
  const size = renderer.getSize(new Vector2()),
    ratio = renderer.getPixelRatio();
  for (const { group } of markers) {
    const visible = group.visible;
    restore.push(() => {
      group.visible = visible;
    });
    group.visible = false;
  }
  // Fill shadows for the portrait without creating a new shader variant.
  const fill = scene.children.find((o) => o.isHemisphereLight);
  if (fill) {
    const original = fill.intensity;
    restore.push(() => {
      fill.intensity = original;
    });
    fill.intensity += 1.05;
  }
  try {
    const { x, y, z, a } = poseAt(spot, 0);
    // Do not let a ground pickup cover a pet in the front row.
    for (const { mesh } of props) {
      const dx = mesh.position.x - x,
        dz = mesh.position.z - z;
      const lateral = dx * Math.cos(a) - dz * Math.sin(a);
      const depth = dx * Math.sin(a) + dz * Math.cos(a);
      if (mesh.visible && depth > -0.52 && depth < 2.7 && Math.abs(lateral) < cast.length * 0.72 + 0.55) {
        mesh.visible = false;
        restore.push(() => {
          mesh.visible = true;
        });
      }
    }
    const group = cast.length > 1;
    const distance = spot.id==='supper'?8.9:group ? 5.25 + (cast.length - 2) * 0.64 : 4.9;
    const camera = new PerspectiveCamera(36, 1.6, group ? distance - 2.04 : 0.08, 145);
    camera.position.set(x + Math.sin(a) * distance, y + (spot.id==='supper'?2.6:group ? 2.72 : 2.15), z + Math.cos(a) * distance);
    camera.lookAt(x, y + (spot.id==='supper'?1.77:group ? 0.99 : 1.15), z);
    cast.forEach(({ person: actor, pet: companion }, index) => {
      const offset = (index - (cast.length - 1) / 2) * 1.36;
      const side = index < cast.length / 2 ? 1 : -1;
      const person = actor.parts;
      for (const [root, isPet] of [
        [actor.root, false],
        [companion.root, true],
      ]) {
        const lateral = group ? offset + (isPet ? -0.26 * side : 0) : spot.id==='supper'?(isPet?-1.29:0):isPet ? 0.77 : -0.48;
        const p = poseAt(spot, lateral);
        const step = group ? (isPet ? 0.86 : 0) + Math.abs(offset) * 0.095 : 0;
        const px = p.x + Math.sin(a) * step,
          pz = p.z + Math.cos(a) * step;
        root.position.set(px, getTerrainHeight(px, pz), pz);
        root.rotation.set(0, a + (group ? side * (isPet ? 0.33 : 0.1) : isPet ? -0.26 : 0.15), 0);
      }
      person.bodyPivot.position.y = 0;
      person.leftLeg.rotation.x = person.rightLeg.rotation.x = 0;
      person.leftArm.rotation.set(-0.35, 0, spot.id === 'spot_bridge' ? -1.25 : -2.43);
      person.rightArm.rotation.set(-0.24, 0, 0.2);
      if (group && index === cast.length - 1) {
        person.leftArm.rotation.z = -0.24;
        person.rightArm.rotation.z = 2.47;
      } else if (group && index > 0) person.leftArm.rotation.z = -0.28;
      if (spot.id === 'spot_summit') person.rightArm.rotation.z = 2.47;
      companion.parts.bodyPivot.position.y = 0;
      companion.parts.head.rotation.z = group ? 0.17 * side : spot.id === 'spot_camp' ? 0.18 : -0.18;
      companion.parts.legs.forEach((leg) => (leg.rotation.x = 0));
    });
    const w = 960,
      h = 600;
    renderer.setSize(w / ratio, h / ratio, false);
    renderer.render(scene, camera);
    const paper = document.createElement('canvas');
    paper.width = w + 40;
    paper.height = h + 103;
    const c = paper.getContext('2d');
    c.fillStyle = '#fff6df';
    c.fillRect(0, 0, paper.width, paper.height);
    c.drawImage(renderer.domElement, 20, 20, w, h);
    c.fillStyle = '#1d463a';
    c.font = 'bold 29px serif';
    c.fillText(
      cast.map((m) => m.name).join(' · ') + '  /  ' + (window.dreamLanguage?.t?.(spot.name) || spot.name),
      32,
      670,
      555,
    );
    c.textAlign = 'right';
    c.font = 'bold 20px monospace';
    c.fillStyle = '#985333';
    const clock = [Math.floor(state.time / 60), Math.floor(state.time % 60)]
      .map((v) => String(v).padStart(2, '0'))
      .join(':');
    c.fillText('WILDTRAIL   •   DAY ' + state.day + '   ' + clock, 966, 668);
    return paper.toDataURL('image/jpeg', 0.88);
  } finally {
    restore.forEach((f) => f());
    renderer.setSize(size.x, size.y, false);
  }
}

export function photoURL(value) {
  return typeof value === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(value) ? value : '';
}
