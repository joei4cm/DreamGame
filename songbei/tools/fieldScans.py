"""Bake the three CC BY sources listed in HUMANS.md into game-space relief."""

import io
import json
import struct
import sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as blur, distance_transform_edt
from scipy.interpolate import griddata
from pathlib import Path


def meshes(path):
    if path.name.endswith("glb"):
        with path.open("rb") as f:
            f.seek(12)
            length = struct.unpack("<II", f.read(8))[0]
            doc = json.loads(f.read(length))
            f.read(8)
            buff = f.read()
    else:
        doc = json.loads((path / "scene.gltf").read_text())
        buff = (path / "scene.bin").read_bytes()

    def view(k):
        v = doc["bufferViews"][k]
        a = v.get("byteOffset", 0)
        return memoryview(buff)[a : a + v["byteLength"]]

    def data(k):
        t = doc["accessors"][k]
        v = doc["bufferViews"][t["bufferView"]]
        u = t.get("byteOffset", 0)
        components = {"VEC3": 3, "VEC2": 2, "SCALAR": 1}[t["type"]]
        fmt = np.dtype({5126: "f4", 5123: "u2", 5125: "u4"}[t["componentType"]])
        return np.ndarray(
            (t["count"], components),
            dtype=fmt,
            buffer=view(t["bufferView"]),
            offset=u,
            strides=(v.get("byteStride", fmt.itemsize * components), fmt.itemsize),
        )

    for mesh in doc["meshes"]:
        for p in mesh["primitives"]:
            a = p["attributes"]
            pos = data(a["POSITION"])
            uv = data(a["TEXCOORD_0"])
            i = doc["materials"][p["material"]]["pbrMetallicRoughness"][
                "baseColorTexture"
            ]["index"]
            img = doc["images"][doc["textures"][i]["source"]]
            im = Image.open(
                io.BytesIO(view(img["bufferView"]))
                if "bufferView" in img
                else path / img["uri"]
            ).convert("RGB")
            yield pos, uv, data(p["indices"]).reshape(-1, 3), np.asarray(im)


# Orthographic z-buffer bake. Preserve the original UV seams while capturing
# shape, fabric and occlusion in anatomical coordinates.
def project(source, transform, size):
    out = np.zeros((size, size, 4), float)
    out[:, :, 3] = -1e6
    for pos, uv, tri, tex in meshes(source):
        pos = transform(pos)
        px = pos[tri, :2] * size
        lo = np.maximum(np.ceil(px.min(1)).astype(int), 0)
        hi = np.minimum(np.floor(px.max(1)).astype(int), size - 1)
        bounds = hi - lo + 1
        areas = np.prod(bounds, 1)
        take = np.where((bounds.min(1) > 0) & (areas < 50000))[0]
        for chunk in np.array_split(take, max(1, int(areas[take].sum() / 250000))):
            if not len(chunk):
                continue
            idx = np.repeat(chunk, areas[chunk])
            delta = np.arange(len(idx)) - np.repeat(
                np.cumsum(areas[chunk]) - areas[chunk], areas[chunk]
            )
            x, y = lo[idx].T
            x = x + delta % bounds[idx, 0]
            y = y + delta // bounds[idx, 0]
            a, b, c = px[chunk].transpose(1, 0, 2)
            u, v = (b - a).T
            r, t = (c - a).T
            det = u * t - v * r
            det[np.abs(det) < 1e-12] = 1e-12
            inv = np.stack((t, -r, -v, u), axis=1) / det[:, None]
            A, B, C, D = np.repeat(inv, areas[chunk], axis=0).T
            X = x - px[idx, 0, 0]
            Y = y - px[idx, 0, 1]
            k = A * X + B * Y
            l = C * X + D * Y
            ok = (k >= 0) & (l >= 0) & (k + l <= 1.000001)
            ids = tri[idx[ok]]
            w = np.stack((1 - k[ok] - l[ok], k[ok], l[ok]), axis=1)
            z = (pos[ids, 2] * w).sum(1)
            order = z.argsort()
            X = x[ok][order]
            Y = y[ok][order]
            mask = z[order] > out[Y, X, 3]
            X = X[mask]
            Y = Y[mask]
            o = order[mask]
            a, b = np.einsum("ijk,ij->ik", uv[ids[o]], w[o]).T
            out[Y, X, 3] = z[o]
            out[Y, X, :3] = tex[
                (b * len(tex)).astype(int) % len(tex),
                (a * tex.shape[1]).astype(int) % tex.shape[1],
            ]
    return out


def scan(x, y, z, center, width):
    return np.stack(
        [0.5 + (x - center[0]) / width, 0.5 - (y - center[1]) / width, z], axis=-1
    )


def shape(ryan):
    # Register the sweep to the top of the skull. Remove mean skull radius
    # per latitude; this leaves the asymmetry and silhouette of the quiff.
    a = np.vstack([p for p, *_ in meshes(ryan)])
    x, z, y = a[a[:, 2] > 15.25].T
    x = (x + 0.127) / 0.65
    z = -(z - 0.245) / 1.03
    y = (y - 15.37) / 0.993
    u = np.arctan2(x, z)
    h = np.arctan2(y, np.hypot(x, z))
    radius = np.sqrt(x * x + y * y + z * z)
    v, t = np.mgrid[0:1:31j, 0:112]
    R = griddata(
        (np.r_[u, u + 2 * np.pi, u - 2 * np.pi], np.tile(h, 3)),
        np.tile(radius, 3),
        (t * np.pi / 56, v * np.pi / 2),
        "nearest",
    )
    R = blur(R, [0.75, 1.2], mode=["nearest", "wrap"])
    relief = (
        np.clip((R - R.mean(1, keepdims=True)) * 88, -9, 9) * np.sin(v * np.pi) ** 0.55
    )
    Path("combData.js").write_text(
        "// Crown displacement in tenths of a millimetre. tools/fieldScans.py, cast-LICENSE.txt\nexport const comb="
        + json.dumps(
            np.rint(relief * 10).astype(int).ravel().tolist(), separators=(",", ":")
        )
        + "\n"
    )


def panel(src, transform, width, cloth=False):
    a = project(src, transform, 768)
    mask = a[:, :, 3] < -1e4
    a = a[
        tuple(distance_transform_edt(mask, return_distances=False, return_indices=True))
    ]
    z = a[:, :, 3] * 768 / width
    z = blur(z, 1.9) - blur(z, 27)
    val = np.log(15 + a[:, :, :3].mean(2))
    reflectance = val - blur(val, 22)
    dy, dx = np.gradient(z)
    strength = 0.13 if cloth else 0.23
    tone = 0.5 + np.clip(z, -12, 6) * 0.014 + np.clip(reflectance, -1, 1) * strength
    return np.stack([tone, 0.5 - 0.36 * dx, 0.5 + 0.36 * dy], axis=-1)


def main(jon, ryan, jacket):
    shape(ryan)
    ears = panel(jon, lambda a: scan(-a[:, 2], -a[:, 1], a[:, 0], [0, 20], 29), 29)
    cut = panel(ryan, lambda a: scan(a[:, 1], a[:, 2], a[:, 0], [0, 15.1], 3.4), 3.4)

    def cut_panel(a, back):
        x, y, z = a.T
        # Level the shoulder seam. Keep the two front halves distinct.
        h = z + 0.34 * x
        return scan((x - 0.08 * h) * 1.07, h, y if back else -y, [0.015, 0.165], 2.08)

    front = panel(jacket, lambda a: cut_panel(a, False), 2.08, True)
    back = panel(jacket, lambda a: cut_panel(a, True), 2.08, True)
    atlas = np.vstack([np.hstack([ears, cut]), np.hstack([front, back])])
    Image.fromarray(np.uint8(np.clip(atlas * 255 + 0.5, 0, 255))).save(
        "tailoring.webp", quality=95, method=6
    )


if __name__ == "__main__":
    main(*map(Path, sys.argv[1:]))
