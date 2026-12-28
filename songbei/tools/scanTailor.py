"""Unpose the eight CC BY models and sew a separate winter shell on each.

Usage: python tools/scanTailor.py SOURCE_DIR (layout in HUMANS.md).
The rest frame is +Y up, +Z forward. The landmarks below are in cm.
"""

import base64
import json
import sys
from pathlib import Path

import numpy as np
from scipy.spatial import Delaunay, cKDTree
from scipy.ndimage import gaussian_filter, map_coordinates
from castBodies import load

# source, ankle / knee / hip, wrist / elbow / shoulder, belt / collar,
# jacket hem, chest ease, leg ease, arm ease, knee and elbow flex widths.
# Each limb is expressed in its own local frame to undo the pose of the scan.
actors = [
    (
        "6cf55",
        [[9, 10, 0], [10, 46, -1], [9, 83, 0]],
        [[53, 104, 10], [39, 117, 1], [21, 139, 0]],
        [[0, 89, 1], [0, 147, 1]],
        0.844,
        1,
        1,
        1,
        0.215,
        0.191,
    ),
    (
        "9a27e",
        [[6, 11, -1], [5, 46, -3], [10, 84, 1]],
        [[23, 97, 4], [22, 117, -4], [19, 140, 1]],
        [[0, 85, 1], [0, 147, 3]],
        0.803,
        1.054,
        1.055,
        1.071,
        0.256,
        0.236,
    ),
    (
        "37ef8",
        [[10, 10, -2], [10, 47, 1], [9, 84, 1]],
        [[69, 145, -2], [44, 145, -2], [20, 144, 0]],
        [[0, 89, 0], [0, 147, 0]],
        0.855,
        0.979,
        1.012,
        1.025,
        0.198,
        0.208,
    ),
    (
        "6f3bc",
        [[4, 11, -6], [4, 48, -4], [5, 83, -4]],
        [[63, 145, -5], [41, 144, -5], [14, 144, -5]],
        [[-4, 86, -4], [-4, 147, -4]],
        0.771,
        0.966,
        0.961,
        0.968,
        0.203,
        0.182,
    ),
    (
        "2c752",
        [[5, 10, -23], [9, 47, -9], [10, 84, 4]],
        [[-24, 92, 15], [-21, 115, 7], [-15, 139, 4]],
        [[2, 88, 4], [1, 146, 5]],
        0.825,
        0.948,
        0.933,
        0.96,
        0.191,
        0.211,
    ),
    (
        "9a6e9",
        [[4, 10, 2], [6, 45, 1], [9, 82, -2]],
        [[-22, 99, -13], [-22, 114, -10], [-19, 139, -6]],
        [[0, 88, -3], [0, 146, -3]],
        0.839,
        1.047,
        1.041,
        1.064,
        0.238,
        0.211,
    ),
    (
        "e842d",
        [[11, 11, -2], [10, 48, 0], [10, 85, 1]],
        [[21, 93, 5], [24, 114, -6], [21, 138, -4]],
        [[0, 86, 2], [0, 146, -3]],
        0.799,
        1.035,
        1.03,
        1.06,
        0.251,
        0.251,
    ),
    (
        "8d279",
        [[7, 10, 1], [10, 48, 2], [9, 84, 0]],
        [[-21, 99, 5], [-23, 119, 0], [-22, 137, 2]],
        [[-2, 86, 0], [-4, 146, 0]],
        0.787,
        0.958,
        0.99,
        0.964,
        0.214,
        0.202,
    ),
]
root = Path(sys.argv[1])
dest = Path(__file__).resolve().parents[1]
tau = np.pi * 2


def smooth(x):
    t = np.clip(x, 0, 1)
    return t * t * (3 - 2 * t)


def scan(key):
    pos, rgb = load(root / key)
    if key in ("9a27e", "8d279", "9a6e9"):
        pos = pos[:, [0, 2, 1]] * [1, 1, -1]
    if key == "2c752":
        pos = pos * [1, -1, -1]
    if key == "e842d":
        pos = (pos - pos.mean(axis=0))[:, [1, 0, 2]] @ np.array(
            [
                [-0.8238777, -0.52745944, -0.20739347],
                [0.4861169, -0.8457706, 0.21991466],
                [-0.29140335, 0.08036532, 0.9532185],
            ]
        )
    pos = pos.astype(float)
    pos[:, 1] -= pos[:, 1].min()
    pos *= 177 / np.ptp(pos[:, 1])
    if key == "8d279":
        # The other person obscures the anterior torso. Reconstruct that area
        # from tailoring measurements. Never attach the occluder to a bone.
        x, y, z = pos.T
        keep = ((y < 85) & (np.abs(x) < 18)) | ((y >= 85) & (x < 6) & (z < -4))
        pos, rgb = pos[keep], rgb[keep]
    return pos, np.log(8 + rgb.mean(axis=1))


def local(points, lum, bones, widths):
    samples = []
    for i, (start, end) in enumerate(zip(bones, bones[1:])):
        axis = end - start
        lateral = np.cross(axis, [0, 0, 1])
        lateral /= np.linalg.norm(lateral)
        front = np.cross(lateral, axis)
        front /= np.linalg.norm(front)
        d = points - start
        t = d @ axis / (axis @ axis)
        x, z = d @ lateral, d @ front
        r = np.hypot(x, z)
        expected = widths[i] + (widths[i + 1] - widths[i]) * t
        ok = (t >= 0) & (t < 1) & (r > 0.48 * expected) & (r < 1.49 * expected)
        samples.append(
            np.c_[
                np.arctan2(x[ok], z[ok]) / tau % 1,
                (i + t[ok]) / (len(bones) - 1),
                r[ok] / expected[ok],
                lum[ok],
            ]
        )
    return np.vstack(samples)


def shell(samples, part, ease, hem, flex):
    chest = part == 0
    # Keep a representative original vertex in each cell. Insert stitches
    # only where projection left a large hole or an open cuff.
    w, h = [(79, 58), (37, 75), (35, 69)][part]
    u, v, r, l = samples.T
    buckets = np.floor(np.c_[u * w, v * h]).astype(int)
    keep = np.unique(buckets, axis=0, return_index=True)[1]
    points = samples[keep, :2].copy()
    points = points[(points[:, 1] > 0.8 / h) & (points[:, 1] < 1 - 0.8 / h)]
    scale = np.array([w, h])
    grid = np.mgrid[0:w, 1:h].reshape(2, -1).T / scale
    holes = cKDTree(points * scale).query(grid * scale)[0] > 0.76
    rim = np.arange(w) / w
    points = np.vstack([points, grid[holes], np.c_[rim, rim * 0], np.c_[rim, rim * 0 + 1]])
    # Triangulate across the seam on the universal cover and weld modulo 1.
    order = np.lexsort((points[:, 0], points[:, 1]))
    points = points[order]
    tiled = np.vstack([points - [1, 0], points, points + [1, 0]])
    tri = Delaunay(tiled * scale).simplices
    mid = tiled[tri, 0].mean(axis=1)
    faces = tri[(mid >= 0) & (mid < 1)] % len(points)
    line = np.arange(1, w - 1)
    faces = np.vstack(
        [faces, np.c_[line * 0, line + 1, line], np.c_[line * 0, line, line + 1] + len(points) - w]
    )
    # Local support falls away where skin was hidden, e.g. a pocketed hand.
    lookup = np.c_[np.cos(tau * u), np.sin(tau * u), v * h * tau / w]
    a, t = np.mgrid[0:128, 0:129]
    a = a * tau / 128
    t = t / 128
    D, I = cKDTree(lookup).query(np.stack([np.cos(a), np.sin(a), t * h * tau / w], axis=-1), k=8)
    weights = 1 / (0.0006 + D**2)

    def field(values):
        return np.average(values[I], axis=-1, weights=weights)

    def blur(z, sigma):
        return gaussian_filter(z, sigma, mode=["wrap", "nearest"])

    confidence = np.exp(-12 * D[:, :, 0] ** 2)
    raw = field(r)
    grain = field(l)
    shape = blur((raw - blur(raw, 10)) * confidence, 1.9)
    detail = blur((raw - blur(raw, 3)) * confidence, 1)
    tone = blur((grain - blur(grain, 5)) * confidence, 0.95)

    def interpolate(m):
        return map_coordinates(m, points.T * 128, order=1, mode="grid-wrap")

    s, d, g = map(interpolate, (shape, detail, tone))
    # Preserve broad differences (muscle/coat volume) as well as fine folds.
    # Limit their influence near occlusions and rigid attachment points.
    volume = interpolate(blur((raw - np.median(r)) * confidence, 4))
    a, t = points.T
    a = a * tau
    x, z = np.sin(a), np.cos(a)
    shade = 1 + np.clip(g * 0.65 + d * 1.4, -0.29, 0.22)
    if chest:
        y = hem + (1.462 - hem) * t
        # Tailored front attachment points align the uniform's pockets,
        # epaulettes, pins and cuffs. The back hangs free over the belt.
        heights = [hem, hem + 0.016, 0.901, 0.968, 1.03, 1.11, 1.20, 1.29, 1.36, 1.402, 1.43, 1.462]
        width = np.interp(
            y,
            heights,
            [0.184, 0.215, 0.212, 0.188, 0.197, 0.2, 0.219, 0.226, 0.223, 0.194, 0.156, 0.071],
        )
        depth = np.interp(
            y,
            heights,
            [0.128, 0.165, 0.161, 0.144, 0.158, 0.156, 0.163, 0.158, 0.144, 0.132, 0.118, 0.075],
        )
        waist = np.exp(-(((y - 1.04) / 0.156) ** 2))
        f = smooth(z)
        band = np.exp(-(((y - 0.965) / 0.042) ** 2))
        female = hem < 0.79 or ease < 0.96
        curve = 1 + (ease - 1) * (0.86 - 0.56 * f) - (0.061 if female else 0.009) * waist
        folds = 0.009 * np.sin(89 * y + 6 * x + np.sin(5 * a)) + 0.006 * np.sin(121 * y + 4 * z)
        drape = np.clip(0.32 * volume + 0.36 * s + 0.37 * d, -0.125, 0.124)
        fit = smooth(t * 9) * smooth((1 - t) * 7) * (1 - 0.74 * f) * (1 - 0.74 * band)
        radius = 1 + fit * (drape + folds * waist)
        X = width * np.sign(x) * abs(x) ** 0.88 * curve * radius
        Z = depth * np.sign(z) * abs(z) ** 0.88 * radius * (1 + (ease - 1) * (1 - f)) - 0.017 * smooth(
            (y - 1.22) / 0.24
        )
        shade *= (
            0.94
            - 0.19 * band
            - 0.18 * smooth((y - 1.4) / 0.06)
            - 0.11 * abs(x) ** 52
            + 0.041 * np.sin(101 * y + 4 * x) * waist
        )
        weight = t
    else:
        arm = part == 2
        y = t * 2 - 1
        cuts = (
            [0.345, 0.419, 0.467, 0.519, 0.51, 0.552, 0.579, 0.52, 0.292, 0.025]
            if arm
            else [0.434, 0.508, 0.464, 0.538, 0.503, 0.573, 0.644, 0.651, 0.563, 0.37]
        )
        profile = np.interp(t, [0, 0.034, 0.107, 0.333, 0.5, 0.642, 0.794, 0.90, 0.967, 1], cuts)
        contact = np.exp(-(((y + 0.025 + 0.081 * x) / 0.20) ** 2))
        cuff = np.exp(-(((y + 0.78 + 0.049 * z) / 0.116) ** 2))
        crimp = 0.013 * contact * np.sin(y * 39 + 3 * z + np.sin(4 * a)) + 0.021 * cuff * np.sin(
            y * 46 - 1.8 * x + z
        )
        seam = abs(x) ** 68
        shape = np.clip(0.095 * volume + 0.19 * s + 0.14 * d, -0.068, 0.069)
        radius = profile * ease + (shape + crimp - 0.009 * seam) * smooth((1 - t) * 12) * smooth(t * 15)
        X = radius * x
        Z = radius * z - (0 if arm else 0.054 * np.exp(-(((y + 0.39) / 0.26) ** 2)))
        shade *= (
            0.94 - 0.136 * seam - 0.113 * contact + 2.5 * crimp - 0.29 * smooth((0.038 - t) / 0.038)
        )
        # Flexion runs behind the patella, in front of the olecranon.
        weight = smooth(
            0.5 + 0.5 * (y + (0.044 if arm else -0.037) * z + np.clip(d * 0.13, -0.014, 0.014)) / flex
        )
    coords = (np.c_[X, y, Z] * 16000).round().astype("<i2")
    attr = (np.c_[shade * 0.625, weight].clip(0, 1) * 255).round().astype("u1")
    packed = coords.tobytes() + attr.tobytes() + faces.astype("<u2").tobytes()
    return [len(points), base64.b64encode(packed).decode()]


result = []
for key, leg, arm, chest, hem, width, trouser, sleeve, knee, elbow in actors:
    xyz, lum = scan(key)
    patches = []
    for part, (chain, radii, ease, flex) in enumerate(
        [
            (chest, [15, 14], width, 0),
            (leg, [6.6, 7, 9.5], trouser, knee),
            (arm, [4.8, 5.8, 7.2], sleeve, elbow),
        ]
    ):
        samples = local(xyz, lum, np.array(chain, float), radii)
        patches.append(shell(samples, part, ease, hem, flex))
    result.append([key, *patches])
    print(key, [p[0] for p in patches])
(dest / "scanData.js").write_text(
    "// Generated by tools/scanTailor.py · CC BY 4.0, cast-LICENSE.txt\nexport default "
    + json.dumps(result)
    + "\n"
)
