"""Fit scanned fabric and scalp relief to instanced, articulated parts.
Input and credit in HUMANS.md. Needs NumPy, SciPy and Pillow.
"""
import base64
import json
from pathlib import Path
import sys

import numpy as np
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree
from PIL import Image

path = Path(sys.argv[1])
doc = json.loads(path.read_text())
raw = (path.parent / doc['buffers'][0]['uri']).read_bytes()
prims = [p for mesh in doc['meshes'] for p in mesh['primitives']]

def attr(key, size):
    def read(p):
        a = doc['accessors'][p['attributes'][key]]
        b = doc['bufferViews'][a['bufferView']]
        offset = b.get('byteOffset', 0) + a.get('byteOffset', 0)
        return np.frombuffer(raw, '<f4', count=a['count'] * size, offset=offset).reshape(-1, size)
    return np.vstack([read(p) for p in prims])

x, y, z = (attr('POSITION', 3) + [.011, 1, 0]).T * .9
uv = attr('TEXCOORD_0', 2) % 1
index = doc['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']
image = Image.open(path.parent / doc['images'][doc['textures'][index]['source']]['uri']).convert('L')
value = np.asarray(image)[(uv[:, 1]*image.height).astype(int), (uv[:, 0]*image.width).astype(int)]

def blur(data, sy, sx):
    return gaussian_filter(data, (sy, sx), mode=('nearest','wrap'))

def panel(name, select, lo, hi, height, width, center_x, center_z, rx, rz):
    # Sample in angle and height around each joint. A unit circle embeds
    # the periodic coordinate so the stitch across the back stays continuous.
    ok = select & (y >= lo) & (y <= hi)
    ys = y[ok]
    def along(controls):
        return np.interp(ys, np.linspace(lo, hi, len(controls)), controls)
    a = (x[ok]-along(center_x))/along(rx)
    b = (z[ok]-along(center_z))/along(rz)
    r = np.hypot(a,b)
    t = np.arctan2(a,b)
    valid = (r>.59)&(r<1.36)
    def query(theta,h):
        return np.column_stack((np.cos(theta), np.sin(theta), h/.104))
    tree=cKDTree(query(t[valid],ys[valid]))
    angle,levels=np.meshgrid(np.arange(width)*np.pi*2/width,np.linspace(lo,hi,height))
    _,idx=tree.query(query(angle.ravel(),levels.ravel()),k=9)
    def sample(values):
        return np.median(values[valid][idx],axis=1).reshape(height,width)
    radial=blur(sample(r),.59,.55)
    intensity=blur(sample(value[ok]),.61,.52)
    # Remove cast shadows and printed marks, retain local creases and dye.
    def residual(data):
        return data-blur(data,2.3,1.55)
    fit=.55*(radial-1)+.47*residual(radial)
    pigment=residual(np.log(25+intensity))
    pack=np.stack([np.clip(fit,-.21,.21)*550,np.clip(pigment,-.34,.34)*330],axis=-1)
    code=base64.b64encode(np.round(pack).astype('i1').tobytes()).decode()
    print(f"export const {name} = new Int8Array(Uint8Array.from(atob('{code}'),c=>c.charCodeAt(0)).buffer)")

print('// Adapted from 3d scan man 1 by rusttm88, CC BY 4.0. See visitor-LICENSE.txt and tools/bodyPanels.py.')
panel('chest', np.abs(x-.008)<.182, .89,1.443,43,48,
      [.012,.001,.015,.014,.008],[-.025,-.014,-.027,-.047,-.052],
      [.191,.169,.178,.183,.169],[.122,.122,.122,.125,.097])
panel('arm', x>.159,.854,1.39,31,24,
      [.231,.225,.23,.21,.202],[.051,.018,-.022,-.048,-.065],
      [.04,.049,.046,.055,.064],[.042,.051,.053,.061,.08])
panel('scalp',y>1.55,1.557,1.78,22,40,[.023,.014,.01], [.038,.035,.014],
      [.093,.09,.086,.082,.06],[.096,.114,.114,.104,.067])
