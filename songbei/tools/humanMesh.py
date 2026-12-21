"""Build humanMesh.js with Python 3 and numpy. Run from the unpacked source directory.
MakeHuman MPFB2 head/neck and eyes, CC0. Data Collection AB, Joel Palmius,
Jonas Hauquier. https://github.com/makehumancommunity/mpfb2/tree/30c159e4632ce72a6c0c6ec9650987cf432608cc/src/mpfb/data
Copy 3dobjs/base.obj, then from targets unpack these *.target.gz into files
without extensions: macrodetails/asian-{male,female}-{young,old}, plus
expression/units/asian/{eye-left-closure,eye-right-closure,mouth-open}.
"""
from base64 import b64encode
from pathlib import Path
import numpy as np

def read(name):
    data = np.zeros_like(base)
    for row in Path(name).read_text().splitlines():
        if row and row[0].isdigit():
            index, *offset = row.split()
            data[int(index)] = np.array(offset, dtype=float)
    return data

def normalized(target, sex):
    form = base + read('asian-' + sex + '-' + target)
    eye = form[list(eyes)]
    eye = eye[eye[:,0] > 0]
    center = (eye.min(0) + eye.max(0))/2
    form -= center * [0, 1, 1]
    form *= [.294/center[0], (1.158 if sex=='female' else 1), 1.13 if sex=='female' else 1]
    return form

xyz, polygons, eyes = [], [], set()
for row in Path('base.obj').read_text().splitlines():
    if row.startswith('v '):
        xyz.append([float(n) for n in row.split()[1:4]])
    if row.startswith('g '):
        group = row.split()[1]
    if row.startswith('f ') and group in ('body','helper-l-eye','helper-r-eye'):
        face = [int(n.split('/')[0])-1 for n in row.split()[1:]]
        if group != 'body':
            eyes.update(face)
        polygons.append(face)
base = np.array(xyz)
faces = [normalized(age, sex) for sex in ('male','female') for age in ('young','old')]
ids, triangles = {}, []
for f in polygons:
    if faces[0][f,1].min() < -1.5:
        continue
    idx = [ids.setdefault(i,len(ids)) for i in f]
    for j in range(1,len(f)-1):
        triangles.extend([idx[0],idx[j],idx[j+1]])

# Vertex positions relative to the corneas. Deltas use separate quantization.
points = list(ids)
first = faces[0][points]
lids = (read('eye-left-closure') + read('eye-right-closure'))[points]
jaw = read('mouth-open')[points]
arrays = [np.array([len(points),len(points)-len(eyes)],'<u2'),
          (first*2000).round().astype('<i2')]
for delta in [*(m[points]-first for m in faces[1:]), lids, jaw]:
    arrays.append((delta * 350).round().clip(-127,127).astype('i1'))
arrays.append(np.array(triangles,'<u2'))
blob = b64encode(b''.join(a.tobytes() for a in arrays)).decode()
Path(__file__).resolve().parents[1].joinpath('humanMesh.js').write_text(
    "// MakeHuman CC0. See tools/humanMesh.py for credits, sources and rebuild steps.\n"
    "export default '" + blob + "'\n"
)
