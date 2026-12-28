"""Register body scans to the winter outfit. See HUMANS.md for inputs."""

import json, sys, numpy as np
from pathlib import Path
from PIL import Image


def load(k):
    f = Path(k)
    d = json.load(open(f / "scene.gltf"))
    raw = (f / "scene.bin").read_bytes()

    def data(i):
        a = d["accessors"][i]
        b = d["bufferViews"][a["bufferView"]]
        return np.frombuffer(
            raw,
            {5126: "f4", 5123: "u2", 5121: "u1", 5125: "u4"}[a["componentType"]],
            offset=a.get("byteOffset", 0) + b.get("byteOffset", 0),
            count=a["count"]
            * {"VEC3": 3, "VEC2": 2, "VEC4": 4, "SCALAR": 1}[a["type"]],
        ).reshape(a["count"], -1)

    points = []
    rgb = []
    for m in d["meshes"]:
        for p in m["primitives"]:
            a = p["attributes"]
            xyz = data(a["POSITION"])
            points.append(xyz)
            if "images" not in d:
                rgb.append(np.ones_like(xyz) * 190)
            elif "COLOR_0" in a:
                rgb.append(data(a["COLOR_0"])[:, :3] * 255)
            else:
                i = (
                    d["materials"][p["material"]]
                    .get("pbrMetallicRoughness", {})
                    .get("baseColorTexture", {})
                    .get("index", 0)
                )
                tex = np.array(
                    Image.open(
                        f / d["images"][d["textures"][i]["source"]]["uri"]
                    ).convert("RGB")
                )
                u, v = data(a["TEXCOORD_0"]).T % 1
                rgb.append(
                    tex[
                        (v * tex.shape[0]).astype(int) % len(tex),
                        (u * tex.shape[1]).astype(int) % tex.shape[1],
                    ]
                )
    return np.vstack(points), np.vstack(rgb)


import base64
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter

# Ankles, knees, hips, waist, shoulders, face and crown in centimetres.
# Posed sources are registered by bone, never projected in world space.
fits = {
    "6cf55": [
        (9, 11, -1),
        (9, 48, 0),
        (9, 81, 0),
        (0, 99, 1),
        (0, 142, 1),
        (0, 151, 5),
        (0, 175, 5),
        (48, 104, 0),
        (21, 139, 0),
    ],
    "37ef8": [
        (9, 11, -3),
        (9, 48, 1),
        (9, 81, 0),
        (0, 99, 0),
        (0, 142, 1),
        (0, 151, 4),
        (0, 175, 4),
        (68, 145, 0),
        (22, 145, 0),
    ],
    "9a27e": [
        (5, 11, -6),
        (6, 48, -3),
        (10, 81, 0),
        (0, 99, 1),
        (0, 142, 3),
        (1, 151, 9),
        (1, 175, 9),
        (23, 99, 10),
        (21, 138, 3),
    ],
    "6f3bc": [
        (4, 11, -6),
        (5, 48, -5),
        (6, 81, -4),
        (-4, 99, -4),
        (-4, 142, -4),
        (-4, 151, 2),
        (-4, 175, 2),
        (66, 144, -4),
        (16, 144, -4),
    ],
    "2c752": [
        (4, 11, 17),
        (6, 48, 13),
        (9, 81, 9),
        (0, 99, 7),
        (0, 142, 6),
        (0, 151, 9),
        (0, 175, 9),
        (-24, 95, 17),
        (-18, 139, 6),
    ],
    "9a6e9": [
        (3, 11, 2),
        (5, 48, 1),
        (8, 81, -3),
        (0, 99, -3),
        (0, 142, -3),
        (-1, 151, 4),
        (-1, 175, 4),
        (-22, 99, -13),
        (-19, 139, -6),
    ],
    "e842d": [
        (11, 11, -2),
        (10, 48, 0),
        (10, 81, 1),
        (0, 99, 2),
        (0, 142, -3),
        (1, 151, 1),
        (1, 175, 1),
        (24, 95, 3),
        (22, 138, -4),
    ],
    "8d279": [
        (7, 11, 0),
        (9, 48, 2),
        (10, 81, 1),
        (0, 99, 0),
        (-4, 142, 0),
        (-10, 151, 3),
        (-10, 175, 3),
        (-20, 101, 5),
        (-22, 137, 2),
    ],
}


def sample(start, end, rx, rz, rows, columns, mask):
    up = end - start
    side = np.cross(up, [0, 0, 1])
    side /= np.linalg.norm(side)
    normal = np.cross(side, up)
    normal /= np.linalg.norm(normal)
    v = xyz - start
    h = v @ up / (up @ up)
    u, z = v @ side / rx, v @ normal / rz
    r = np.hypot(u, z)
    ok = mask & (h > -0.05) & (h < 1.05) & (r > 0.36) & (r < 1.49)
    coords = np.c_[u[ok] / r[ok], z[ok] / r[ok], h[ok] * np.linalg.norm(up) / rx]
    t, a = np.mgrid[0 : 1 : complex(rows), :columns]
    a *= 2 * np.pi / columns
    dist, ind = cKDTree(coords).query(
        np.stack((np.sin(a), np.cos(a), t * np.linalg.norm(up) / rx), axis=-1), k=8
    )
    weights = 1 / (0.012 + dist**2)

    def average(values):
        return np.average(values[ok][ind], weights=weights, axis=-1)

    def blur(m, s):
        return gaussian_filter(m, s, mode=["nearest", "wrap"])

    # Missing or obscured panels fade toward the tailor's pattern.
    confidence = np.exp(-2 * dist[:, :, 0] ** 2)
    rho = blur(average(r), 0.77)
    lum = average(np.log(1 + rgb.mean(axis=1)))
    relief = (rho - 1) * confidence
    occlusion = (lum - blur(lum, 2.8)) * confidence
    return np.stack([relief * 240, occlusion * 195], axis=-1)


if __name__ == '__main__':
    root = Path(sys.argv[1])
    output = Path(__file__).resolve().parents[1]
    credits = []
    results = []
    for k, landmarks in fits.items():
        xyz, rgb = load(root / k)
        if k in ["9a27e", "8d279", "9a6e9"]:
            xyz = xyz[:, [0, 2, 1]] * [1, 1, -1]
        if k == "2c752":
            xyz = xyz * [1, -1, -1]
        xyz = xyz.astype(float)
        if k == "e842d":
            # PCA registration fixed to the front-facing eigenvector signs.
            xyz = (xyz - xyz.mean(axis=0))[:, [1, 0, 2]] @ np.array(
                [
                    [-0.8238777, -0.52745944, -0.20739347],
                    [0.4861169, -0.8457706, 0.21991466],
                    [-0.29140335, 0.08036532, 0.9532185],
                ]
            )
        xyz[:, 1] -= xyz[:, 1].min()
        xyz *= 177 / np.ptp(xyz[:, 1])
        ankle, knee, hip, waist, neck, chin, crown, wrist, shoulder = np.array(
            landmarks, float
        )
        x, y, z = xyz.T
        torso = np.abs(x - waist[0]) < 19
        if k == "8d279":
            # Only the adult's back and uncovered side of the head and sleeve.
            torso &= (z < -5) & (x < 8)
            xyz[(y > 88) & ((x > 0) | (z > 10))] = 1e4
        surfaces = [
            sample(ankle, knee, 6.7, 7, 25, 28, x > 0),
            sample(knee, hip, 8.3, 9, 25, 28, x > 0),
            sample(waist - [0, 14, 0], neck, 17, 12.7, 41, 48, torso),
            sample(wrist, shoulder, 6.2, 6.7, 31, 24, np.abs(x) > 14),
            sample(chin, crown, 8.2, 10.3, 32, 40, abs(x - chin[0]) < 10.5),
        ]
        results.append(
            [
                base64.b64encode((v.clip(-127, 127).round() + 128).astype("uint8")).decode()
                for v in surfaces
            ]
        )
        license = next((root / "licenses").glob(k + "*")).read_text()
        assert "CC-BY-4.0" in license
        credits.append(
            k + "  " + (root / k / "source").read_text().strip() + "\n" + license.strip()
        )
    (output / "castBodies.js").write_text(
        "// Generated by tools/castBodies.py. See cast-LICENSE.txt\nexport default [\n"
        + ",\n".join(json.dumps(x) for x in results)
        + "\n]\n"
    )
    (output / "cast-LICENSE.txt").write_text(
        "Songbei cast: registered to joint space, resampled and altered for winter clothing and fictional faces.\nCC BY 4.0 https://creativecommons.org/licenses/by/4.0/\n\n"
        + "\n\n".join(credits)
        + "\n"
    )
