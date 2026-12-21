"""Build the indexed head mesh from MakeHuman/MPFB's CC0 assets. See README."""
import sys
from pathlib import Path

import numpy as np


def read_model():
    vertices, faces = [], []
    group = ""
    for line in Path("base.obj").read_text().splitlines():
        if line.startswith("v "):
            vertices.append([float(n) for n in line.split()[1:4]])
        elif line.startswith("g "):
            group = line.split()[1]
        elif line.startswith("f ") and group in {"body", "helper-l-eye", "helper-r-eye"}:
            faces.append([int(v.split("/")[0]) - 1 for v in line.split()[1:]])
    positions = np.array(vertices)
    for line in Path("caucasian-male-young").read_text().splitlines():
        if line and line[0].isdigit():
            index, *offset = line.split()
            positions[int(index)] += np.array(offset, dtype=float)
    return positions, faces


def export_head(path):
    positions, faces = read_model()
    points, indices = {}, []
    for face in faces:
        if positions[face, 1].min() < 6.39:
            continue
        ids = [points.setdefault(i, len(points)) for i in face]
        for j in range(1, len(ids) - 1):
            indices.extend([ids[0], ids[j], ids[j + 1]])
    # uint16 vertex count, then signed xyz in 0.1 mm units and uint16 triangles.
    with open(path, "wb") as out:
        np.array([len(points)], "<u2").tofile(out)
        (positions[list(points)] * 1000).round().astype("<i2").tofile(out)
        np.array(indices, "<u2").tofile(out)


if __name__ == "__main__":
    export_head(sys.argv[1])
