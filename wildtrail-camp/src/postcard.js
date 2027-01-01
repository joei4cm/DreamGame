import { PerspectiveCamera, Vector2 } from 'three';
import { getTerrainHeight } from './world.js';

// The camera looks back along the trail. The actors only pose for one render.
// Keep landmarks distinct and leave the bridge rail out of the foreground.
const angles = { spot_camp: 2.48, spot_bridge: -1.57, spot_dock: -1.1, spot_meadow: -0.44, spot_summit: 2.42 };
export function poseAt(spot, offset) {
  const a = angles[spot.id], x = spot.x + offset * Math.cos(a), z = spot.z - offset * Math.sin(a);
  return {x, z, y:getTerrainHeight(x,z), a};
}

export function takePhoto(renderer, scene, explorer, pet, markers, spot, state) {
  const actors = [explorer.root, pet.root];
  const restore = [];
  for (const actor of actors) actor.traverse(o => {
    const p=o.position.clone(), q=o.quaternion.clone();
    restore.push(()=>{ o.position.copy(p); o.quaternion.copy(q); });
  });
  const size = renderer.getSize(new Vector2()), ratio=renderer.getPixelRatio();
  for (const {group} of markers) {
    const visible = group.visible;
    restore.push(()=>{group.visible=visible;});
    group.visible=false;
  }
  // Fill shadows for the portrait without creating a new shader variant.
  const fill=scene.children.find(o=>o.isHemisphereLight);
  if (fill) {
    const original=fill.intensity;
    restore.push(()=>{fill.intensity=original});
    fill.intensity+=1.05;
  }
  try {
    const {x,y,z,a}=poseAt(spot,0);
    const camera=new PerspectiveCamera(36, 1.6, .08, 145);
    camera.position.set(x+Math.sin(a)*4.9, y+2.15,z+Math.cos(a)*4.9);
    camera.lookAt(x,y+1.15,z);
    actors.forEach((root,i)=>{
      const p=poseAt(spot,i? .77 : -.48);
      root.position.set(p.x,p.y,p.z);
      root.rotation.set(0, a+(i?-.26:.15),0);
    });
    const person=explorer.parts;
    person.bodyPivot.position.y=0;
    person.leftLeg.rotation.x=person.rightLeg.rotation.x=0;
    person.leftArm.rotation.set(-.35,0,spot.id==='spot_bridge'? -1.25:-2.43);
    person.rightArm.rotation.set(-.24,0,.2);
    pet.parts.bodyPivot.position.y=0;
    pet.parts.head.rotation.z=spot.id==='spot_camp'?.18:-.18;
    if (spot.id==='spot_summit') person.rightArm.rotation.z=2.47;
    pet.parts.legs.forEach(leg=>leg.rotation.x=0);
    const w=960,h=600;
    renderer.setSize(w/ratio,h/ratio,false);
    renderer.render(scene,camera);
    const paper=document.createElement('canvas');
    paper.width=w+40; paper.height=h+103;
    const c=paper.getContext('2d');
    c.fillStyle='#fff6df'; c.fillRect(0,0,paper.width,paper.height);
    c.drawImage(renderer.domElement,20,20,w,h);
    c.fillStyle='#1d463a'; c.font='bold 29px serif';
    c.fillText(state.pet.name+'  /  '+(window.dreamLanguage?.t?.(spot.name) || spot.name),32,670,555);
    c.textAlign='right';c.font='bold 20px monospace';c.fillStyle='#985333';
    const clock=[Math.floor(state.time/60),Math.floor(state.time%60)].map(v=>String(v).padStart(2,'0')).join(':');
    c.fillText('WILDTRAIL   •   DAY '+state.day+'   '+clock,966,668);
    return paper.toDataURL('image/jpeg',.88);
  } finally {
    restore.forEach(f=>f());
    renderer.setSize(size.x,size.y,false);
  }
}

export function photoURL(value) {
  return typeof value === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(value) ? value : '';
}
