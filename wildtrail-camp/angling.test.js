import test from 'node:test';
import assert from 'node:assert/strict';
import { fishJournal, reel } from './src/angling.js';

test('钓鱼看时段，小雨优先，收集奖励只发一次', () => {
  const s={inv:{},time:599,weatherIdx:1};
  assert.match(fishJournal(s),/0\/4/);
  for(const [time,sky,name] of [[599,1,'晨溪鳟'],[600,3,'金鳞鲤'],[1080,0,'月光鲈'],[1080,2,'雨纹鳅']]){
    s.time=time;
    s.weatherIdx=sky;
    assert.equal(reel(s,1.3).name,name);
  }
  assert.equal(s.inv.starPicnic,1);
  const save=JSON.parse(JSON.stringify(s));
  const small=reel(save,2.4);
  assert.ok(!small.perfect && small.cm<save.fishBook[3]);
  assert.equal(save.inv.starPicnic,1);
  assert.match(fishJournal(save),/4\/4/);
});
test('越靠近金区中心收竿，鱼越大，首钓经验更高',()=>{
  const s={inv:{},time:720};
  const first=reel(s,1.3);
  assert.equal(first.cm,62);
  assert.ok(first.perfect && first.xp>reel(s,1.3).xp);
  assert.ok(reel(s,.4).cm<first.cm);
});
