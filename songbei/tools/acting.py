"""Bake MakeHuman CC0 hand poses and facial tension into instanced geometry.
See HUMANS.md. Run from the directory used by humanMesh.py with weights.json
and the additional expression targets present. Units are converted to metres.
"""
from base64 import b64encode
from collections import defaultdict
from pathlib import Path
import json
import numpy as np

base, faces, groups = [], [], defaultdict(set)
for row in Path('base.obj').read_text().splitlines():
    if row.startswith('v '):
        base.append([float(v) for v in row.split()[1:4]])
    if row.startswith('g '):
        name = row.split()[1]
    if row.startswith('f '):
        poly = [int(v.split('/')[0])-1 for v in row.split()[1:]]
        groups[name].update(poly)
        if name in ('body', 'helper-l-eye', 'helper-r-eye'):
            faces.append(poly)
base = np.array(base)


def delta(name):
    out = np.zeros_like(base)
    for row in Path(name).read_text().splitlines():
        if row and row[0].isdigit():
            key, *xyz = row.split()
            out[int(key)] = np.array(xyz, dtype=float)
    return out


def unit(v):
    return v / np.linalg.norm(v)


def joint(name):
    return body[list(groups['joint-l-' + name])].mean(0)


body = base + delta('asian-male-young')
origin = joint('hand')
y = unit(origin - joint('finger-3-1'))
x = unit(np.cross(y, joint('finger-2-1') - joint('finger-5-1')))
points = (body - origin) @ np.array([x, y, np.cross(x, y)]).T * .1
ids, index = {}, []
for f in faces:
    a = points[f]
    if a[:, 1].max() > .046 or np.linalg.norm(a, axis=1).max() > .25:
        continue
    poly = [ids.setdefault(v, len(ids)) for v in f]
    for i in range(1, len(f)-1):
        index.extend([poly[0], poly[i], poly[i+1]])
weights = json.loads(Path('weights.json').read_text())['weights']


def pose(angles, trigger=False):
    # Combine each bone's world transform with its original skin weights.
    final = points.copy()
    for finger in range(1, 6):
        strength = [0, .71, .9, 1, 1.09, 1.15][finger]
        if trigger and finger == 2:
            strength = .27
        rotation, offset = np.eye(3), np.zeros(3)
        for j, a in enumerate(angles, 1):
            pivot = (points[list(groups[f'joint-l-finger-{finger}-{j}'])]).mean(0)
            a *= strength
            c, s = np.cos(a), np.sin(a)
            bend = np.array([[c, s, 0], [-s, c, 0], [0, 0, 1]])
            if finger == 1:
                bend = np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])
            offset += rotation @ (pivot - bend @ pivot)
            rotation = rotation @ bend
            for i, w in weights[f'finger{finger}-{j}.L']:
                if i in ids:
                    final[i] += w * (rotation @ points[i] + offset - points[i])
    return final[list(ids)]


data = [np.array([len(ids)], '<u2')]
for v in [points[list(ids)], pose([.21,.31,.14]), pose([1.22,1.49,.81]), pose([.88,1.26,.71], True)]:
    data.append((v * 20000).round().astype('<i2'))
data.append(np.array(index, '<u2'))

# Map expression offsets into humanMesh.py's vertex ordering.
eye = body[list(groups['helper-l-eye'] | groups['helper-r-eye'])]
center_y = (eye[:,1].min() + eye[:,1].max()) / 2
head = {}
for f in faces:
    if body[f,1].min() >= center_y - 1.5:
        for i in f:
            head.setdefault(i, len(head))
tense = (.73*(delta('eyebrows-left-down')+delta('eyebrows-right-down')) +
         .42*(delta('eye-left-slit')+delta('eye-right-slit')) + .53*delta('mouth-compression'))
def pack(morph):
    return [[v,*np.rint(morph[i]*10000)] for i,v in head.items() if np.linalg.norm(morph[i])>.0006]


sparse = pack(tense)
worry = pack(.78*(delta('eyebrows-left-inner-up')+delta('eyebrows-right-inner-up')) +
             .24*(delta('eye-left-opened-up')+delta('eye-right-opened-up')) +
             .35*delta('mouth-depression'))
smile = pack(.54*delta('mouth-corner-puller') + .25*(delta('eye-left-slit')+delta('eye-right-slit')))
purse = pack(.45*delta('mouth-pursing'))


def encode(chunks):
    return b64encode(b''.join(a.tobytes() for a in chunks)).decode()


Path(__file__).resolve().parents[1].joinpath('actingMesh.js').write_text(
    "// CC0 MakeHuman. See HUMANS.md and tools/acting.py.\n"
    "export const palms = '" + encode(data) + "'\n"
    + ''.join("export const " + key + " = '" + encode([np.array(rows, '<i2')]) + "'\n"
              for key, rows in [('expression', sparse), ('worry', worry), ('smile', smile), ('purse', purse)])
)
print(len(ids), len(index)//3, len(head), len(sparse))
