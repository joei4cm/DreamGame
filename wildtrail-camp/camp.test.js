import test from 'node:test';
import assert from 'node:assert/strict';
import { Scene, Group, HemisphereLight } from 'three';
import { LANDMARKS, WEATHERS } from './src/data.js';
import { isInWater, getTerrainHeight, BRIDGE, DOCK } from './src/world.js';
import { takePhoto, poseAt, photoURL } from './src/postcard.js';
import { createPetModel, createExplorer } from './src/models.js';
import { advanceForecast } from './src/valleySky.js';

test('五处合影站位均在陆地或桥面上，桥面和栈道可以走通', () => {
  for (const spot of LANDMARKS) {
    for (const offset of [-.48, .77]) {
      const { x,y,z } = poseAt(spot, offset);
      assert.ok([x,y,z].every(Number.isFinite));
      assert.equal(isInWater(x,z), false, spot.id);
    }
  }
  for (const deck of [BRIDGE, DOCK]) {
    for (let i=-49; i<=49; i++) {
      const x=deck.x+deck.w*i/100;
      assert.equal(isInWater(x,deck.z), false);
      assert.equal(getTerrainHeight(x,deck.z), deck.y);
    }
  }
});

test('相机出错也恢复原来的视口、姿势、标记和照明', () => {
  const scene = new Scene(), light = new HemisphereLight(), group = new Group();
  const explorer=createExplorer(), pet=createPetModel('fox');
  scene.add(light, group, explorer.root, pet.root);
  explorer.root.position.set(6,7,8);
  explorer.parts.leftArm.rotation.x=1;
  const before=[];
  scene.traverse(o=>before.push([...o.position,...o.quaternion,o.visible,o.intensity]));
  let viewport;
  const renderer = {
    getSize:v=>v.set(800,600), getPixelRatio:()=>2,
    setSize:(x,y)=>{viewport=[x,y]}, render(){throw new Error('camera offline')}
  };
  assert.throws(()=>takePhoto(renderer,scene,explorer,pet,[{group}],LANDMARKS[1],{}), /camera offline/);
  assert.deepEqual(viewport,[800,600]);
  scene.traverse(o=>assert.deepEqual([...o.position,...o.quaternion,o.visible,o.intensity],before.shift()));
});

test('手账仅加载本地 JPEG', () => {
  assert.ok(photoURL('data:image/jpeg;base64,QQ=='));
  for (const v of [null,'https://example.com','data:image/jpeg;base64,x"','data:image/svg+xml,x']) {
    assert.equal(photoURL(v),'');
  }
});

test('旧存档补齐天气计时，四种天气可以循环', () => {
  const state={};
  assert.equal(advanceForecast(state,0), WEATHERS[0].id);
  for (const w of [...WEATHERS.slice(1),WEATHERS[0]]) {
    assert.equal(advanceForecast(state,state.weatherTimer),w.id);
    assert.ok(state.weatherTimer>0);
  }
});

test('四人合影暂时隐藏名牌和前景采集物，渲染失败也不改变联机站位', () => {
  const scene = new Scene(), pickup = new Group(), distant = new Group();
  const spot = {x:5, z:7, yaw:Math.PI / 2};
  pickup.position.set(6,0,7);
  distant.position.set(5,0,12);
  scene.add(pickup, distant);
  const [me, ...friends] = Array.from({length:4}, (_,i) => {
    const person = createExplorer(), pet = createPetModel('fox'), badge = new Group();
    scene.add(person.root,pet.root,badge);
    person.root.position.set(5+i,0,7);
    badge.visible = i !== 2;
    return {person,pet,badge};
  });
  const snapshot = () => {
    const all = [];
    scene.traverse(o=>all.push([...o.position,...o.quaternion,o.visible]));
    return all;
  };
  const before = snapshot();
  const renderer = {
    getSize:v=>v.set(390,844), getPixelRatio:()=>1.5, setSize(){},
    render() {
      assert.ok(friends.every(f=>!f.badge.visible));
      assert.equal(pickup.visible,false);
      assert.equal(distant.visible,true);
      assert.equal(new Set([me,...friends].map(m=>m.person.root.position.z)).size,4);
      throw new Error('offline');
    }
  };
  assert.throws(()=>takePhoto(renderer,scene,me.person,me.pet,[],spot,{},friends,
    [{mesh:pickup},{mesh:distant}]),/offline/);
  assert.deepEqual(snapshot(),before);
});
