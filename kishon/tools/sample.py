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
for lat, lon, scale, bearing in [(32.614, 35.254, 380, 242), (32.574, 35.353, 130, 5), (31.688, 34.952, 58, 180)]:
    s, c = math.sin(math.radians(bearing)), math.cos(math.radians(bearing))
    def read(x,z):
        return sample(lat + (x*c-z*s)*scale/111200, lon + (x*s+z*c)*scale/(111200*math.cos(math.radians(lat))))
    rows = []
    for z in range(-72, 73):
        row = []
        for x in range(-96, 97):
            values = [read(x+dx, z+dz) for dz in [-.32,0,.32] for dx in [-.32,0,.32]]
            row.append(round(sum(values)/len(values)))
        rows.append(row)
    grids.append(dict(lat=lat,lon=lon,scale=scale,bearing=bearing,rows=rows))
pathlib.Path(__file__).resolve().parents[1].joinpath('relief.json').write_text(json.dumps(grids,separators=(',',':'))+'\n')
