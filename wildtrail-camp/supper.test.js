import { test } from 'node:test';
import assert from 'node:assert/strict';
import { neighbors, visit, banquet, guide, need } from './src/supper.js';
import { tend, grow, ready } from './src/patch.js';
import { DOCK } from './src/world.js';
const fresh = () => ({
  day: 1,
  player: { x: -16, z: 16 },
  pet: { bond: 90 },
  stats: { cooked: 0, gathered: 0 },
  inv: { berry: 2, herb: 2, mushroom: 2, wood: 3, fish: 1, starberry: 0, starPicnic: 0 },
});
test('旧档可从第一份料理开始，缺少食材不扣费，指南针绕过已采的材料', () => {
  const s = fresh();
  assert.equal(guide(s, []).id, 'post');
  s.inv.wood = 0;
  assert.equal(visit(s, neighbors[0]), false);
  assert.equal(s.inv.berry, 2);
  const wood = (x) => ({ x, z: 15, type: 'wood' });
  assert.equal(guide(s, [{ ...wood(-16), picked: true }, wood(-23), wood(-18)]).x, -18);
  s.inv.roastBerry = 1;
  assert.equal(need(s, neighbors[0]).length, 0);
  assert.ok(visit(s, neighbors[0]));
  assert.equal(s.stats.cooked, 0);
  assert.equal(s.inv.roastBerry, 0);
});
test('可以任意顺序邀约，晚餐限主营地，存档后每天一次', () => {
  const s = fresh();
  s.inv.fish = 0;
  assert.ok(visit(s, neighbors[1]));
  assert.ok(visit(s, neighbors[0]));
  assert.equal(guide(s, []).x, DOCK.x);
  assert.equal(banquet(s), false);
  s.inv.fish++;
  assert.ok(visit(s, neighbors[2]));
  assert.equal(s.stats.cooked, 3);
  assert.equal(s.inv.wood, 0);
  s.player.x = 20;
  assert.equal(banquet(s), false);
  s.player.x = -16;
  assert.ok(banquet(s));
  const restored = JSON.parse(JSON.stringify(s));
  assert.equal(banquet(restored), false);
  assert.equal(restored.inv.starPicnic, 1);
  assert.equal(restored.pet.bond, 100);
  restored.inv.grilledFish = 4;
  assert.equal(visit(restored, neighbors[2]), false);
  for (const day of [2, 3, 4]) {
    restored.day = day;
    assert.ok(visit(restored, neighbors[2]));
    assert.ok(banquet(restored));
  }
  assert.equal(restored.friends.chef.hearts, 3);
  assert.equal(restored.inv.starberry, 5);
  assert.equal(restored.inv.grilledFish, 1);
});
test('未浇水不生长，雨水浇灌、跨夜成熟、收获和补种彼此独立', () => {
  const s = fresh();
  assert.equal(tend(s, 0, 'fish'), undefined);
  assert.equal(tend(s, 0, 'berry'), 'sown');
  assert.equal(tend(s, 0, 'herb'), undefined);
  assert.equal(tend(s, 1, 'herb'), 'sown');
  assert.equal(tend(s, 0), 'watered');
  grow(s, 59);
  assert.equal(s.garden[1].growth, 0);
  assert.equal(tend(s, 0), undefined);
  s.weatherIdx = 2;
  grow(s, 1);
  assert.ok(ready(s.garden[0]));
  const r = structuredClone(s);
  assert.equal(tend(r, 0), 'picked');
  assert.equal(tend(r, 0), undefined);
  assert.equal(r.inv.berry, 4);
  assert.equal(tend(r, 0, 'mushroom'), 'sown');
  r.weatherIdx = 0;
  grow(r, 690);
  assert.ok(ready(r.garden[0]) && ready(r.garden[1]));
});
