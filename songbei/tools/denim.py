"""Extract folded denim profiles in cylindrical coordinates from the CC BY scan."""
import json,sys,numpy as np
from scipy.ndimage import gaussian_filter
from pathlib import Path
file=Path(sys.argv[1])
a=json.loads(file.read_text());data=(file.parent/a['buffers'][0]['uri']).read_bytes()
def read(i):
    v=a['accessors'][i];b=a['bufferViews'][v['bufferView']]
    return np.frombuffer(data,'<f4',count=v['count']*3,offset=b.get('byteOffset',0)+v.get('byteOffset',0)).reshape(-1,3)
V=np.vstack([read(p['attributes']['POSITION']) for m in a['meshes'] for p in m['primitives']])
x,y,z=(V+[.011,1,0]).T*.9
print('// rusttm88, CC BY 4.0. See visitor-LICENSE.txt and tools/denim.py.')
for lo,hi,name in [(.122,.46,'calf'),(.43,.763,'thigh')]:
    radii=[]
    for height in np.linspace(lo,hi,30):
        mask=(abs(y-height)<.012)&(x>.002)&(x<.201)
        u,v=x[mask],z[mask]
        u-=np.mean(np.percentile(u,[4,96]));v-=np.mean(np.percentile(v,[4,96]))
        angle=np.arctan2(u,v)
        radial=np.hypot(u,v)
        row=[np.median(radial[np.argsort(np.cos(angle-t))[-7:]]) for t in np.arange(20)*np.pi/10]
        radii.append(row)
    r=gaussian_filter(radii,(.53,.65),mode=('nearest','wrap'))
    print('export const '+name+'='+json.dumps(np.round(np.clip(r/np.median(r),.76,1.23)*100).astype(int).tolist(),separators=(',',':')))
