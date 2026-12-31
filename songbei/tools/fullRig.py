"""Build original-topology costume rigs. Source keys and licences in cast-LICENSE.txt.
Run from songbei: python3 tools/fullRig.py SOURCE_ROOT
Packed positions in metres, indexed UV seams and four quantized influences.
"""

from pathlib import Path
import json, sys, struct
import numpy as np
from PIL import Image

root = Path(sys.argv[1])
out = Path("wardrobe")
out.mkdir(exist_ok=True)


def smooth(a, b, x):
    u = np.clip((x - a) / (b - a), 0.0, 1.0)
    return u * u * (3 - 2 * u)


def read(k):
    folder = root / k
    j = json.loads((folder / "scene.gltf").read_text())
    raw = (folder / "scene.bin").read_bytes()

    def field(i):
        a = j["accessors"][i]
        b = j["bufferViews"][a["bufferView"]]
        n = {"VEC2": 2, "VEC3": 3, "VEC4": 4, "MAT4": 16, "SCALAR": 1}[a["type"]]
        size = {5126: "<f4", 5123: "<u2", 5125: "<u4"}[a["componentType"]]
        return np.frombuffer(
            raw,
            dtype=size,
            count=n * a["count"],
            offset=b.get("byteOffset", 0) + a.get("byteOffset", 0),
        ).reshape(-1, n)

    xyz = []
    uv = []
    tri = []
    for mesh in j["meshes"]:
        for prim in mesh["primitives"]:
            attrib = prim["attributes"]
            tri.append(field(prim["indices"]).reshape(-1, 3) + sum(map(len, xyz)))
            xyz.append(field(attrib["POSITION"]))
            uv.append(field(attrib["TEXCOORD_0"]))
    rig = None
    if j.get("skins"):
        inv = (
            field(j["skins"][0]["inverseBindMatrices"])
            .reshape(-1, 4, 4)
            .transpose(0, 2, 1)
        )
        rig = (
            np.linalg.inv(inv)[:, :3, 3].astype(float),
            field(attrib["JOINTS_0"]),
            field(attrib["WEIGHTS_0"]),
        )
    tex = Image.open(folder / j["images"][0]["uri"]).convert("RGB")
    return np.vstack(xyz).astype(float), np.vstack(uv), np.vstack(tri), rig, tex


def save(name, p, uv, tri, weights, rest, tex):
    # Reuse boundary normals at UV seams, including inside trouser legs.
    ids, idx = np.unique(tri.ravel(), return_inverse=True)
    idx = idx.reshape(-1, 3)
    p = p[ids]
    uv = uv[ids]
    weights = weights[ids]
    assert len(ids) < 65536 and np.all(np.isfinite(p))
    _, groups = np.unique((p * 1e5).round(), axis=0, return_inverse=True)
    normal = np.zeros_like(p)
    a, b, c = p[idx].transpose(1, 0, 2)
    cross = np.cross(b - a, c - a)
    for i in range(3):
        np.add.at(normal, groups[idx[:, i]], cross)
    n = normal[groups]
    n /= np.maximum(1e-10, np.linalg.norm(n, axis=1)[:, None])
    joints = np.argsort(-weights, axis=1)[:, :4]
    w = np.take_along_axis(weights, joints, axis=1)
    assert w.sum(1).min() > 0.5 and uv.min() > -2 and uv.max() < 3
    w = np.rint(w / w.sum(1)[:, None] * 255).astype(int)
    w[:, 0] += 255 - w.sum(1)
    with (out / (name + ".bin")).open("wb") as f:
        f.write(struct.pack("<II", len(p), idx.size))
        for ar, fmt in [
            (rest, "<f4"),
            (np.round(p * 15000), "<i2"),
            (np.round(uv * 10000), "<i2"),
            (n * 127, "i1"),
            (joints, "u1"),
            (w, "u1"),
            (idx, "<u2"),
        ]:
            f.write(np.asarray(ar, dtype=fmt).tobytes())
    tex.thumbnail((1536, 1536), Image.Resampling.LANCZOS)
    tex.save(out / (name + ".webp"), quality=89, method=5)
    print(name, len(p), len(idx), p.min(0).round(2), p.max(0).round(2))


def performer(k, name):
    p, uv, f, rig, tex = read(k)
    j, bi, bw = rig
    origin = j[2].copy()
    origin[1] = p[:, 1].min()
    scale = 0.91 / (j[2, 1] - origin[1])
    length = (j[6, 1] - origin[1]) * scale - 0.91
    for v in [j, p]:
        v -= origin
        v *= scale
        v[:, 1] = (
            np.minimum(v[:, 1], 0.91) + np.maximum(0, v[:, 1] - 0.91) * 0.535 / length
        )
    w = np.zeros((len(p), 11))
    table = np.zeros(89, int)
    rest = []
    keep = p[:, 1] < 1.468
    for side, lo, up, b in [(-1, 82, 50, 1), (1, 75, 24, 6)]:
        table[lo : lo + 7] = np.array([0, 1, 2, 2, 0, 1, 0]) + b
        table[lo + 4] = 0
        table[up : up + 25] = b + 4
        table[up] = table[up + 24] = b + 3
        rest.extend(j[[lo, lo + 1, lo + 2, up, up + 1, up + 2]])
        wrist = j[up + 2]
        d = wrist - j[up + 1]
        keep &= ((p - wrist) @ d < 0.002) | (p[:, 0] * side < 0.29)
    for i in range(4):
        np.add.at(w, (np.arange(len(p)), table[bi[:, i]]), bw[:, i])
    # The game has a longer sprint than the studio poses. Spread hip
    # flexion across the centre seam to keep the seat from splitting.
    # Distribute the upper thighs' weight continuously across the waist
    # (even where the two sides of a UV seam have distinct vertex IDs).
    x, y, z = p.T
    blend = (
        smooth(0.61, 0.75, y)
        * (1 - smooth(0.96, 1.04, y))
        * (1 - smooth(0.17, 0.26, abs(x)))
    )
    right = smooth(-0.106, 0.106, x)
    pelvis = smooth(0.675, 0.968, y + 0.045 * (1.0 - np.minimum(abs(x) / 0.14, 1.0)))
    hips = w[:, [0, 1, 6]]
    total = blend * hips.sum(axis=1)
    w[:, [0, 1, 6]] = hips * (1 - blend[:, None]) + total[:, None] * np.stack(
        [pelvis, (1 - pelvis) * (1 - right), (1 - pelvis) * right], axis=1
    )
    # Bind cropped edges to the cuff. Add winter ease to sleeve cross-sections.
    for sign, start, b in [(-1, 50, 1), (1, 24, 6)]:
        for off in [0, 1]:
            o = j[start + off]
            d = j[start + off + 1] - o
            radial = p - o - np.outer((p - o) @ d / (d @ d), d)
            r = np.linalg.norm(radial, axis=1)
            width = 0.012 if name == "eric" else 0.017
            p += radial * (w[:, b + 3 + off] * width / np.maximum(0.03, r))[:, None]
    if name == "nathan":
        # Worn underneath the leather jacket, remove the hidden upper half.
        keep &= p[:, 1] < 0.995
    save(name, p, uv, f[keep[f].all(1)], w, rest, tex)


def driver():
    # Dennis has one hand in a pocket and one shoe pointing outwards.
    # Refit the two legs separately below the jacket instead of rotating
    # the captured pose around a single pelvis and stretching the knees.
    p, uv, f, _, tex = read("9a27e")
    p = p[:, [0, 2, 1]] * [1, 1, -1]
    p[:, 1] -= p[:, 1].min()
    p *= 1.77 / p[:, 1].max()
    x, y, z = p.T
    limit = 0.219 - 0.043 * smooth(0.635, 0.77, y)
    keep = (
        (y < 0.916)
        & (abs(x) < limit)
        & (z > -0.124 - 0.044 * (1 - smooth(0.55, 0.75, y)))
    )
    f = f[keep[f].all(1)]
    o = np.interp(
        y,
        [0, 0.17, 0.36, 0.55, 0.64, 0.84],
        [0.001, -0.002, -0.013, -0.031, -0.041, 0.001],
    )
    # Bisector of the oblique soles below the ankles.
    left = x < o - (z + 0.065) * 0.32 * (1 - smooth(0.04, 0.3, y))
    f = f[(y[f].min(1) > 0.668) | (np.ptp(left[f].astype(int), axis=1) == 0)]
    w = np.zeros((len(p), 11))
    w[:, 0] = smooth(0.69, 0.861, y)
    divider = (x - o) + (z + 0.065) * 0.32 * (1 - smooth(0.04, 0.3, y))
    blend = smooth(0.60, 0.69, y)
    right = np.where(
        blend > 0, smooth(-0.064, 0.064, divider) * blend + (1 - blend) * (~left), ~left
    )
    original = p.copy()
    rest = []
    for side, b, mask in [(-1, 1, left), (1, 6, ~left)]:
        hip = np.array([side * 0.085, 0.905, 0])
        knee = np.array([side * 0.081, 0.493, 0])
        ankle = np.array([side * 0.09, 0.102, 0])
        rest.extend(
            [
                hip,
                knee,
                ankle,
                [0.2 * side, 1.36, 0],
                [0.41 * side, 1.16, 0],
                [0.62 * side, 0.99, 0],
            ]
        )
        weight = (right if side > 0 else 1 - right) * (1 - w[:, 0])
        w[:, b] = smooth(0.38, 0.56, y) * weight
        w[:, b + 2] = (1 - smooth(0.09, 0.18, y)) * weight
        w[:, b + 1] = weight - w[:, b] - w[:, b + 2]
        levels = [0.115, 0.225, 0.45, 0.62, 0.84]
        cx, cz = (
            (
                [-0.058, -0.07, -0.111, -0.11, -0.09],
                [-0.096, -0.082, 0.04, 0.053, 0.038],
            )
            if side < 0
            else (
                [0.06, 0.061, 0.054, 0.071, 0.09],
                [-0.046, -0.035, -0.036, 0.006, 0.037],
            )
        )
        h = y[mask]
        offset = p[mask][:, [0, 2]] - np.stack(
            [np.interp(h, levels, cx), np.interp(h, levels, cz)], 1
        )
        angle = (0.96 if side < 0 else -0.13) * (1 - smooth(0.08, 0.23, h))
        p[mask, 0] = (
            offset[:, 0] * np.cos(angle) + offset[:, 1] * np.sin(angle) + side * 0.087
        )
        p[mask, 2] = -offset[:, 0] * np.sin(angle) + offset[:, 1] * np.cos(angle)
    # Close the exposed hip underneath the new hem. Dennis's original
    # thumb and pockets meet the leg here. Taper the extra fabric inside
    # the trousers rather than letting it jut out when the leg bends.
    cap = smooth(0.61, 0.765, y)
    original[:, 2] -= 0.019
    p[:] = p * (1 - cap[:, None]) + original * cap[:, None]
    cap = smooth(0.67, 0.825, y)
    p[:, 0] = np.clip(p[:, 0], -0.186, 0.186)
    p[:, 2] = np.clip(p[:, 2], -0.137, 0.142) * cap + p[:, 2] * (1 - cap)
    save("dennis", p, uv, f, w, rest, tex)


def jacket(k, name):
    p, uv, f, _, tex = read(k)
    x, y, z = p.T
    y -= y.min()
    y *= 0.684 / y.max()
    y += 0.826
    x *= 0.644
    z *= 0.666
    w = np.zeros((len(p), 11))
    arm = smooth(0.165, 0.272, abs(x)) * smooth(
        0.89, 1.075, y + np.maximum(abs(x) - 0.25, 0) * 0.64
    )
    arm = np.maximum(arm, smooth(0.19, 0.26, abs(x)) * (1 - smooth(1.22, 1.375, y)))
    elbow = smooth(0.348, 0.514, abs(x))
    rest = []
    for s, b in [(-1, 1), (1, 6)]:
        is_hide = name == "hide"
        elbow_y = 1.17 if is_hide else 1.21
        cuff_y = 1.054 if is_hide else 1.097
        rest.extend(
            [
                [s * 0.09, 0.91, 0],
                [s * 0.09, 0.5, 0],
                [s * 0.09, 0.1, 0],
                [s * 0.195, 1.36, 0],
                [s * 0.413, elbow_y, -0.029],
                [s * 0.593, cuff_y, 0.052],
            ]
        )
        w[:, b + 3] = (1 - elbow) * arm * (x * s > 0)
        w[:, b + 4] = elbow * arm * (x * s > 0)
    w[:, 0] = 1 - arm
    save(name, p, uv, f, w, rest, tex)
    normal = Image.open(next((root / k / "textures").glob("*normal.png"))).convert(
        "RGB"
    )
    normal.thumbnail((1024, 1024), Image.Resampling.LANCZOS)
    normal.save(out / (name + "-n.webp"), quality=90)


for k, name in [("6cf55", "eric"), ("37ef8", "nathan"), ("6f3bc", "sophia")]:
    performer(k, name)
driver()
jacket("e4462", "hide")
jacket("b1b77", "work")
