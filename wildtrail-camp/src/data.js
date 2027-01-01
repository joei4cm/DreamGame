export const WORLD_HALF = 44;

export const PET_TYPES = {
  fox: {
    name: '赤耳狐',
    emoji: '🦊',
    bodyColor: 0xe27031,
    bellyColor: 0xfff0d4,
    earColor: 0x4b2f21,
    tailTipColor: 0xfff6e8,
    speedBonus: 1.0,
    gatherBonus: 0.45,
    fishBonus: 0.0,
    trait: '嗅觉敏锐：采集时 45% 概率额外获得 1 份',
  },
  shiba: {
    name: '暖阳柴',
    emoji: '🐕',
    bodyColor: 0xe4a24c,
    bellyColor: 0xfff6e2,
    earColor: 0xb86f28,
    tailTipColor: 0xfff6e2,
    speedBonus: 1.18,
    gatherBonus: 0.15,
    fishBonus: 0.0,
    trait: '活力满满：主角与伙伴移动速度 +18%',
  },
  cat: {
    name: '云朵猫',
    emoji: '🐱',
    bodyColor: 0xebe6dd,
    bellyColor: 0xffffff,
    earColor: 0xdf9ea0,
    tailTipColor: 0xc9bca8,
    speedBonus: 1.04,
    gatherBonus: 0.15,
    fishBonus: 0.45,
    trait: '治愈达人：垂钓更易上钩且更容易钓到双份',
  },
};

export const ITEMS = {
  berry:      { name: '山野浆果', icon: '🍓', hunger: 18, energy: 8,  bond: 5 },
  mushroom:   { name: '松林蘑菇', icon: '🍄', hunger: 16, energy: 10, bond: 4 },
  wood:       { name: '干燥柴火', icon: '🪵', hunger: 0,  energy: 0,  bond: 0 },
  herb:       { name: '风铃草药', icon: '🌿', hunger: 10, energy: 18, bond: 6 },
  fish:       { name: '溪流鲜鱼', icon: '🐟', hunger: 26, energy: 16, bond: 10 },
  starberry:  { name: '星光果实', icon: '✨', hunger: 32, energy: 30, bond: 18 },
  roastBerry: { name: '蜜烤浆果串', icon: '🍢', hunger: 34, energy: 22, bond: 14, cooked: true },
  shroomSoup: { name: '营地蘑菇汤', icon: '🍲', hunger: 42, energy: 36, bond: 18, cooked: true },
  grilledFish:{ name: '炭烤松湖鱼', icon: '🐠', hunger: 55, energy: 45, bond: 26, cooked: true },
  starPicnic: { name: '星光野餐盒', icon: '🍱', hunger: 80, energy: 75, bond: 42, cooked: true },
};

export const RECIPES = [
  { id: 'roastBerry',  need: { berry: 2, wood: 1 }, xp: 28 },
  { id: 'shroomSoup',  need: { mushroom: 2, herb: 1, wood: 1 }, xp: 40 },
  { id: 'grilledFish', need: { fish: 1, herb: 1, wood: 1 }, xp: 58 },
  { id: 'starPicnic',  need: { starberry: 1, berry: 1, fish: 1 }, xp: 95 },
];

export const BIOMES = [
  { id: 'camp',   name: '向阳主营地', x: -16, z: 12 },
  { id: 'birch',  name: '溪畔白桦林', x: 2,   z: 18 },
  { id: 'meadow', name: '风鸣花谷',   x: -4,  z: -16 },
  { id: 'lake',   name: '松林瀑布湖', x: 20,  z: 14 },
  { id: 'summit', name: '星辉观景台', x: 22,  z: -18 },
];

export const CAMPSITES = [
  { id: 'base_camp',   name: '向阳主营地', en: 'BASE CAMP',      x: -16, z: 12,  tentColor: 0xd9663e },
  { id: 'flower_camp', name: '花谷小帐篷', en: 'MEADOW CAMP',    x: -4,  z: -16, tentColor: 0xe6b44a },
  { id: 'summit_camp', name: '星辉露营点', en: 'STARLIGHT CAMP', x: 20,  z: -16, tentColor: 0x5c8ec9 },
];

export const LANDMARKS = [
  { id: 'spot_camp',   name: '晨光篝火',   x: -13, z: 8,   biome: '向阳主营地', emoji: '🔥', desc: '旅程的起点，松香和暖火的味道。' },
  { id: 'spot_bridge', name: '白桦木桥',   x: 2,   z: 10,  biome: '溪畔白桦林', emoji: '🌉', desc: '清澈的小溪穿过白桦林，流水叮咚。' },
  { id: 'spot_meadow', name: '风鸣石灯笼', x: -1,  z: -19, biome: '风鸣花谷',   emoji: '🏮', desc: '风吹过花海时，能听见远方的风铃声。' },
  { id: 'spot_dock',   name: '松林观水台', x: 13,  z: 14,  biome: '松林瀑布湖', emoji: '🏞️', desc: '瀑布激起水雾，湖面映出云影与星光。' },
  { id: 'spot_summit', name: '星辉观景台', x: 25,  z: -21, biome: '星辉观景台', emoji: '🔭', desc: '站在最高处，整个山谷和银河都尽收眼底。' },
];

export const WEATHERS = [
  { id: 'sunny',  name: '晴朗', icon: '☀️' },
  { id: 'breeze', name: '微风', icon: '🍃' },
  { id: 'rain',   name: '小雨', icon: '🌧️' },
  { id: 'clear',  name: '晴空', icon: '🌤️' },
];

export const ACCESSORIES = [
  { lv: 2, name: '探险红丝巾' },
  { lv: 3, name: '编织小草帽' },
  { lv: 4, name: '星光徽章' },
];
