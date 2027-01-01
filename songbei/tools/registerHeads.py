"""Register eight licensed facial surfaces to the speaking casts. See HUMANS.md.

python tools/registerHeads.py SOURCE_ROOT /tmp/registered
SOURCE_ROOT contains the credited glTF directories plus lee.glb and jon.glb.
The outputs are metric surface samples in the expression rig's eye coordinates.
"""

import sys, json, struct
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter, map_coordinates, distance_transform_edt
from scipy.spatial.transform import Rotation

# Neutralise the pose, then locate the eye line, nasal tip, lip seam and
# chin in cm. The final measurement is the half interpupillary distance.
actors = {
    "visageM": ("lee", (0, 0, 0), 1.3, -1.6, -4.2, -8.9, 3.05),
    "visageLean": ("ryan", (-9, -4, 0), 1.1, -2.6, -5.7, -9, 2.96),
    "visageMature": ("9a27e", (26, -22, 9), -0.1, -3.55, -6.6, -10.8, 3.1),
    "visageSilver": ("jon", (4, 0, 0), 0.8, -2.9, -7.1, -11.35, 3.06),
    "visageRound": ("9a6e9", (4, -27, 1), 2.4, -1.35, -4.55, -8.71, 3.06),
    "visageBelle": ("e842d", (35, -10, 20), 1.55, -2.1, -5.6, -9.85, 3.48),
    "visageF": ("6f3bc", (0, 0, 0), 0.8, -3.8, -6.66, -10.72, 3.35),
    "visageDan": ("8d279", (-30, 12, -20), 3.8, 0.62, -2.45, -6.49, 3.16),
}


def read(path, key):
    if key in ["lee", "jon"]:
        raw = (path / (key + ".glb")).read_bytes()
        n = struct.unpack_from("<I", raw, 12)[0]
        doc = json.loads(raw[20 : 20 + n])
        offset = 28 + n
    else:
        folder = path / ("0f89f" if key == "ryan" else key)
        doc = json.loads((folder / "scene.gltf").read_text())
        raw = (folder / "scene.bin").read_bytes()
        offset = 0
    points = []
    for mesh in doc["meshes"]:
        for prim in mesh["primitives"]:
            a = doc["accessors"][prim["attributes"]["POSITION"]]
            b = doc["bufferViews"][a["bufferView"]]
            points.append(
                np.ndarray(
                    (a["count"], 3),
                    "<f4",
                    raw,
                    offset + b.get("byteOffset", 0) + a.get("byteOffset", 0),
                    strides=(b.get("byteStride", 12), 4),
                )
            )
    p = np.vstack(points).astype(float)
    if key == "jon":
        p[:, 1] *= -1
    elif key == "lee":
        p *= 5
    elif key == "ryan":
        p = p[:, [0, 2, 1]] * [10, 10, -10]
    else:
        if key in ("9a27e", "8d279", "9a6e9"):
            p = p[:, [0, 2, 1]] * [1, 1, -1]
        if key == "e842d":
            p = (p - p.mean(0)) @ np.array(
                [
                    [-0.8238777, -0.52745944, -0.20739347],
                    [0.4861169, -0.8457706, 0.21991466],
                    [-0.29140335, 0.08036532, 0.9532185],
                ]
            )
        p[:, 1] -= p[:, 1].min()
        p *= 177 / np.ptp(p[:, 1])
    if key == "8d279":
        # Only the adult's exposed left cheek and brow are usable.
        return p[(p[:, 1] > 150) & (p[:, 0] < 0) & (p[:, 2] < 8)] - [-8, 157, -3]
    p[:, 1] -= p[:, 1].max() - 12
    p = p[p[:, 1] > -14]
    p[:, 0] -= np.median(p[p[:, 1] > 3, 0])
    p[:, 2] -= np.median(p[:, 2])
    return p


def field(k, angle, eye, nose, lip, chin, half):
    p = (
        read(Path(sys.argv[1]), k)
        @ Rotation.from_euler("yxz", angle, degrees=True).as_matrix().T
    )
    centre = np.median(p[p[:, 2] > np.percentile(p[:, 2], 99), 0])
    if k == "e842d":
        centre -= 1.25
    if k == "6f3bc":
        centre = 0.63
    if k == "8d279":
        centre = -0.23
    p[:, 0] -= centre
    if k == "8d279":
        p = p[(p[:, 0] < -0.9) & (p[:, 1] > -4)]
        p = np.vstack([p, p * [-1, 1, 1]])
    # Ortho depth with a front-surface rejection pass. Do not interpolate the
    # back of the skull, oral cavity or ear across the nose.
    p = p[p[:, 2] > 1]
    tile = np.full((261, 201), -40.0)
    x, y = (np.rint(p[:, :2] * [10, -10] + [100, 130]).astype(int)).T
    good = (x >= 0) & (x < 201) & (y >= 0) & (y < 261)
    np.maximum.at(tile, (y[good], x[good]), p[good, 2])
    idx = distance_transform_edt(tile < 0, return_distances=False, return_indices=True)
    tile = gaussian_filter(tile[tuple(idx)], 1.85 if len(p) > 8000 else 2.65)
    v, u = np.mgrid[0.85:-1.25:211j, -0.84:0.84:169j]
    X = 100 + 10 * u * half / 0.294
    Y = 130 - 10 * np.interp(
        v,
        [-1.25, -1.1, -0.725, -0.36, 0, 0.85],
        [chin - 1.7, chin, lip, nose, eye, eye + 8.9],
    )
    z = map_coordinates(tile, [Y, X])
    # Register depth to the bridge between the two medial canthi. All depths
    # remain distances, including the sitter's asymmetry and nasolabial folds.
    z = (z - z[85, 84]) * 0.01 * 3.1 / half
    # Remove residual pitch using the chin and forehead, without flattening
    # the tip of the nose. Derive a neutral yaw from the two cheekbones.
    slope = (z[175, 84] - z[40, 84]) / 135
    z -= np.clip(slope, -0.00034, 0.00034) * (np.arange(211)[:, None] - 85)
    z -= np.clip(np.median(z[85:144, 119] - z[85:144, 49]), -0.012, 0.012) * u / 0.7
    return gaussian_filter(z, 1.45)


dest = Path(sys.argv[2])
dest.mkdir(exist_ok=True)
for name, args in actors.items():
    z = field(*args)
    if name == "visageBelle":
        female = z
    if name == "visageDan":
        y, x = np.mgrid[0.85:-1.25:211j, -0.84:0.84:169j]
        m = (
            np.clip((abs(x) - 0.15) / 0.21, 0, 1)
            * np.clip((0.42 - y) * 5, 0, 1)
            * np.clip((y + 0.58) * 6, 0, 1)
            * np.clip((0.54 - abs(x)) * 9, 0, 1)
        )
        z = female + gaussian_filter(
            np.clip(z - z[85, 110] - female + female[85, 110], -0.007, 0.007) * m, 4
        )
    print(
        name,
        np.round(z[[44, 85, 121, 153, 187]][:, [84, 114]] * 1000)
        .astype(int)
        .T.tolist(),
    )
    z.astype("<f4").tofile(dest / (name + ".f32"))
