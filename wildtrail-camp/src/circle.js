// Only compact poses and the shared camp cross the data channel. Photos,
// inventory and individual journals never leave a player's browser.
export const capacity = 4;
export const campKey = 'wildtrail_coop_v1';
export const validCode = (id) => typeof id === 'string' && /^[a-f0-9]{24}$/.test(id);
export const invitation = (url) => {
  const code = typeof url === 'string' && url.match(/^[^#]*#camp=([a-f0-9]{24})$/)?.[1];
  return validCode(code) ? code : null;
};
export function pose(s, wave) {
  const { player: p, pet: q } = s;
  return {
    x: p.x,
    z: p.z,
    a: p.rotY,
    moving: !!p.moving,
    pet: q.type,
    name: q.name,
    gear: Math.min(4,q.lv||1),
    u: q.x,
    v: q.z,
    b: q.rotY,
    wave: !!wave,
  };
}
export function checkedPose(p) {
  if (!p || !['fox', 'cat', 'shiba'].includes(p.pet) || typeof p.name !== 'string') return;
  if (![p.x, p.z, p.u, p.v, p.a, p.b].every((x) => Number.isFinite(x) && Math.abs(x) < 50)) return;
  return {
    x: p.x,
    z: p.z,
    a: p.a,
    moving: p.moving === true,
    pet: p.pet,
    gear: [2,3,4].includes(p.gear)?p.gear:1,
    name: p.name.slice(0, 12).replace(/[\x00-\x1f<>]/g, ''),
    u: p.u,
    v: p.v,
    b: p.b,
    wave: p.wave === true,
  };
}
export function validSky(s) {
  return (
    Number.isSafeInteger(s?.day) &&
    s.day > 0 &&
    Number.isFinite(s.time) &&
    s.time >= 0 &&
    s.time < 1440 &&
    [0, 1, 2, 3].includes(s.weatherIdx) &&
    Number.isFinite(s.weatherTimer) &&
    s.weatherTimer >= 0
  );
}
export function revision(layout, rev, request, apply) {
  if (request?.rev !== rev || !request.command) return null;
  const { op, id, type, x, z, rot } = request.command;
  if (!['add', 'move', 'remove'].includes(op) || typeof id !== 'string' || !/^[a-f0-9]{12}$/.test(id))
    return null;
  const next = apply(layout, { op, id, type, x, z, rot });
  return next ? { layout: next, rev: rev + 1 } : null;
}
