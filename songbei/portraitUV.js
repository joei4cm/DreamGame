// Anchors in cast.webp, top-left pixel origin. Eye line, nostrils, lip seam
// and chin are measured independently; the cast do not share face proportions.
// [left & right iris X, eyes Y, nose X/Y, mouth X/Y, half mouth, chin, half nose, lid height]
export const principals = [
  [143, 243, 189, 194, 263, 194, 309, 40, 379, 18, 8],
  [529, 632, 207, 582, 282, 583, 322, 42, 390, 16, 10],
  [909, 1017, 181, 965, 257, 966, 306, 45, 384, 20, 7],
  [1297, 1403, 192, 1353, 270, 1352, 317, 42, 384, 17, 9],
  [149, 254, 700, 202, 775, 203, 822, 49, 901, 22, 7],
  [527, 637, 700, 584, 780, 582, 833, 48, 909, 21, 8],
  [916, 1019, 718, 969, 796, 969, 834, 40, 899, 16, 10],
  [1296, 1401, 711, 1350, 796, 1350, 837, 46, 911, 21, 8],
]
const clamp = (t) => Math.max(0, Math.min(t, 1))
const lerp = (a, b, t) => a + (b - a) * clamp(t)
export function paintFace(id, x, y) {
  const [l, r, eyes, nx, nose, mx, mouth, half, chin, wing, lid] = principals[id]
  const ax = Math.abs(x),
    eye = (l + r) * 0.5,
    span = (r - l) / 0.588
  const bridge = clamp(-y / 0.461),
    lower = clamp((-y - 0.461) / 0.26)
  const center = lerp(lerp(eye, nx, bridge), mx, lower)
  const width = lerp(lerp(span, wing / 0.1, bridge), half / 0.224, lower)
  const side = clamp((ax - 0.25) / 0.32)
  const u = center + x * lerp(width, span, side)
  const v =
    y >= 0
      ? eyes - y * span
      : y > -0.461
        ? lerp(eyes, nose, bridge)
        : y > -0.721
          ? lerp(nose, mouth, lower)
          : lerp(mouth, chin, (-y - 0.721) / 0.451)
  // Wrap each lid up to the lash line instead of projecting the iris on
  // moving eyelid skin. The independent eyeballs rotate underneath.
  const offset = ax - 0.294
  const w = clamp(1 - (offset / 0.157) ** 2)
  const d = y + 0.006 - 0.079 * offset
  const border = lid * w
  const above = d > 0
  const eyelid =
    eyes -
    0.076 * offset * span +
    (above ? -1 : 1) * (border + Math.max(0, Math.abs(d) * span - 0.033 * span * w))
  const blend = clamp((0.18 - Math.abs(d)) / 0.12) * clamp((0.19 - Math.abs(offset)) / 0.06)
  return [u / 1536, 1 - lerp(v, eyelid, blend) / 1024]
}
