// Change the 3D drawing buffer only. Input and labels stay in CSS pixels.
// Avoid reacting to one long shader compile, tab switches or a photo render.
export function displayBudget(compact) {
  let tier = 0,
    slow = 0,
    quick = 0;
  return {
    ratio(w, h, dpr) {
      const native = Math.min(2, dpr || 1);
      if (!compact) return native;
      const pixels = [1150000, 740000, 480000, 340000][tier];
      const desired = Math.min([2, 1.5, 1.22, 1][tier], Math.sqrt(pixels / Math.max(1, w * h)));
      return Math.min(native, Math.max(0.8, desired));
    },
    observe(ms) {
      if (!compact || !Number.isFinite(ms) || ms <= 0 || ms > 650) {
        slow = quick = 0;
        return false;
      }
      slow = ms > 33.5 ? slow + 1 : Math.max(0, slow - 2);
      quick = ms < 19 ? quick + 1 : Math.max(0, quick - 6);
      if (slow >= 6 && ms > 75 && tier < 3) tier = 3;
      else if (slow >= 9 && tier < 3) tier++;
      else if (quick >= 105 && tier > 0) tier--;
      else return false;
      slow = quick = 0;
      return true;
    },
  };
}
