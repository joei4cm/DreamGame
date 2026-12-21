import numpy as np, struct, json

s = open("LeePerrySmith.glb", "rb").read()
n = struct.unpack_from("<I", s, 12)[0]
j = json.loads(s[20 : 20 + n])


def data(i, k):
    return np.frombuffer(
        s,
        "<f4",
        j["accessors"][i]["count"] * k,
        28 + n + j["bufferViews"][i].get("byteOffset", 0),
    ).reshape(-1, k)


p = data(1, 3)
uv = data(3, 2)
# Fit the forehead, nose, lips and chin separately. Keep the original rig
# around the lip seam, lids and ears. Store UV and a signed depth residual.
from scipy.interpolate import LinearNDInterpolator
from pathlib import Path
import sys

game = Path(sys.argv[1])
raw = np.fromfile(game / "head.bin", dtype="<i2")
x, y, z = raw[1 : 1 + 3 * raw[0]].reshape(-1, 3).T / 1000.0
mask = (p[:, 2] > 1.18) & (p[:, 1] > -0.6) & (data(2, 3)[:, 2] > 0.13)
fit = LinearNDInterpolator(p[mask, :2], np.column_stack((uv[mask], p[mask, 2])))
a, b, h = fit(
    2.08 * x,
    np.interp(
        y, [7.11, 7.51, 7.83, 8.22, 8.66, 9.04], [-0.36, 0.37, 1.09, 1.88, 2.78, 3.54]
    ),
).T
weight = np.isfinite(h) * np.clip((z - 0.85) * 2, 0, 1) * np.clip((y - 7.09) * 6, 0, 1)
weight[-144:] = 0
for xx, yy, w, r in [
    (0, 7.53, 0.31, 0.16),
    (-0.29, 8.22, 0.22, 0.13),
    (0.29, 8.22, 0.22, 0.13),
]:
    weight *= np.clip(((x - xx) / w) ** 2 + ((y - yy) / r) ** 2 - 0.8, 0, 1)
disp = np.clip((1.55 + (h - 2.28) * 0.43 - z) * 0.14, -0.042, 0.042)
np.nan_to_num(np.column_stack((a, b, weight, disp * weight))).astype("<f4").tofile(
    game / "relief.bin"
)
