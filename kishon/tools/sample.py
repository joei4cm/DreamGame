"""Run with Python 3 + Pillow. Input NASA SRTMGL1 tiles from the pinned mirror (README)."""
import hashlib
import json
import math
import pathlib
import sys
from PIL import Image

source = pathlib.Path(sys.argv[1])
tiles = {}
for name, digest in {
    'N28E033': '4d29279bbf6c72850f3924f8eca4e572057fb262',
    'N32E034': 'c330dde5db3f1c2d081c13585929e0be39112552',
    'N33E035': '02673db17b19890cad6acc037d1b09147bf5a177',
    'N32E035': '3c605c1802f436fdcd37945df74d30b5a6b72dc2',
    'N31E034': 'abc5fa9e745cf3484f673e152c012ebb305ac435',
    'N31E035': 'ad1dfac2bdb6b663d41d71d969c4f41c6102595e'
}.items():
    path = source / (name + '.tif')
    raw = path.read_bytes()
    if hashlib.sha1(f'blob {len(raw)}\0'.encode() + raw).hexdigest() != digest:
        raise ValueError('Unexpected elevation file ' + name)
    tiles[name] = Image.open(path).load()


def sample(lat, lon):
    tile = tiles['N%dE%03d' % (lat, lon)]
    return tile[round((lon % 1)*3600), round((1-lat % 1)*3600)]


# latitude, longitude, metres per unit, bearing in degrees clockwise from true north
grids = []
for idx, (lat, lon, scale, bearing) in enumerate([
    (32.614, 35.254, 380, 242), (32.574, 35.353, 130, 5), (31.688, 34.952, 58, 180),
    (33.248, 35.652, 52, 8),   # Dan
    (28.712, 33.719, 83, 72),  # Sinai, regional illustration only
    (31.87, 35.444, 40, 267),  # Jericho
    (31.917, 35.26, 54, 179),  # et-Tell
    (31.883, 35.112, 90, 280), # Beth Horon
    (33.018, 35.57, 96, 27),   # west of Hula
    (31.89, 35.536, 43, 90),   # Jordan
    (32.241, 35.665, 78, 115), # Gilead
    (32.385, 35.607, 70, 95),  # Jabesh
    (31.865, 35.28, 39, 16),   # Michmash
    (32.491, 35.418, 97, 355), # Gilboa
    (31.588, 35.003, 49, 255), # Keilah
    (31.741, 35.191, 57, 220), # Rephaim
    (32.197, 35.715, 85, 245), # Gilead woodland, uncertain
    (31.592, 34.899, 82, 220), # Mareshah
    (32.276, 35.19, 44, 356),  # Samaria
    (31.627, 35.238, 80, 128), # Tekoa
    (32.415, 35.238, 48, 213), # Dothan
    (31.773, 35.218, 51, 316), # Jerusalem, western approach
    (31.564, 34.85, 35, 223),  # Lachish
    (32.583, 35.189, 105, 228),# Megiddo
    (31.768, 35.237, 36, 118), # Jerusalem, eastern approach
    (31.774, 35.23, 32, 352),  # Jerusalem, north
    (28.32, 33.18, 65, 95),   # West Sinai, regional context only. Not a proposed crossing site.
]):
    step = 2 if idx >= 3 else 1
    s, c = math.sin(math.radians(bearing)), math.cos(math.radians(bearing))
    def read(x,z):
        return sample(lat + (x*c-z*s)*scale/111200, lon + (x*s+z*c)*scale/(111200*math.cos(math.radians(lat))))
    rows = []
    for z in range(-72, 73, step):
        row = []
        for x in range(-96, 97, step):
            values = [read(x+dx*step, z+dz*step) for dz in [-.32,0,.32] for dx in [-.32,0,.32]]
            row.append(round(sum(values)/len(values)))
        rows.append(row)
    grids.append(dict(lat=lat,lon=lon,scale=scale,bearing=bearing,rows=rows))
pathlib.Path(__file__).resolve().parents[1].joinpath('relief.json').write_text(json.dumps(grids,separators=(',',':'))+'\n')
