# Lee Perry-Smith, Infinite-Realities (CC BY 3.0). See HUMANS.md.
import numpy as np, struct, json, base64

s = open("LeePerrySmith.glb", "rb").read()
n = struct.unpack_from("<I", s, 12)[0]
j = json.loads(s[20 : 20 + n])


def data(i, k):
    return np.frombuffer(
        s,
        "<f4",
        j["accessors"][i]["count"] * k,
        28 + n + j["bufferViews"][i].get("byteOffset", 0),
    ).reshape(-1, k)


p = data(1, 3)
uv = data(3, 2)
# Fit the forehead, nose, lips and chin separately. Keep the original rig
# around the lip seam, lids and ears. Store UV and a signed depth residual.
from scipy.interpolate import LinearNDInterpolator
from pathlib import Path

game=Path(__file__).resolve().parents[1]
raw=base64.b64decode((game/'humanMesh.js').read_text().split("'")[1])
count,eyes=struct.unpack_from("<HH",raw)
x,y,z=np.frombuffer(raw,'<i2',offset=4,count=count*3).reshape(-1,3).T/2000
mask = (p[:, 2] > 1.18) & (p[:, 1] > -0.6) & (data(2, 3)[:, 2] > 0.13)
# Do not project interior teeth, tear ducts or the separate eyeball islands
# over the face. A nearest UV for the fade margin avoids streaks to (0,0).
mask &= (abs(uv[:,0]-.5)<.21) & (uv[:,1]>.375) & (uv[:,1]<.94)
fit = LinearNDInterpolator(p[mask, :2], np.column_stack((uv[mask], p[mask, 2])))
a,b,h=fit(2.08*x, np.interp(y,[-1.12,-.72,-.39,0,.44,.82],[-.36,.37,1.09,1.88,2.78,3.54])).T
weight=np.isfinite(h)*np.clip((z+.18)*3,0,1)*np.clip((y+1.13)*6,0,1)
weight[eyes:]=0
from scipy.spatial import cKDTree
missing = ~np.isfinite(h)
valid = np.nonzero(~missing)[0]
_,idx = cKDTree(np.column_stack((x[valid],y[valid]))).query(np.column_stack((x[missing],y[missing])))
a[missing],b[missing] = a[valid[idx]],b[valid[idx]]
for cx,cy,w,r in [(0,-.72,.31,.16),(-.29,0,.22,.13),(.29,0,.22,.13)]:
    weight*=np.clip(((x-cx)/w)**2+((y-cy)/r)**2-.8,0,1)
# Separate the shape of this sitter's skull from local surface relief.
# Reproject the residuals around cheekbones, nasolabial fold and nose,
# without flattening the distinct MPFB identities into one scanned face.
coords = np.column_stack((x[valid],y[valid]))
dist,adj = cKDTree(coords).query(coords,k=36)
kernel = np.exp(-.5*(dist/.072)**2)
surface = (h[valid[adj]]*kernel).sum(axis=1)/kernel.sum(axis=1)
detail = np.zeros_like(h)
detail[valid] = np.clip(.43*(h[valid]-surface),-.023,.023)
disp = np.clip(((h-2.28)*.43-z+.15)*.13,-.034,.034) + .77*detail
payload=np.nan_to_num(np.column_stack((a,b,weight,disp*weight))*16000).astype('<i2')
(game/'skinScan.js').write_text("// Lee Perry-Smith, Infinite-Realities, CC BY 3.0. See HUMANS.md\nexport default '"+base64.b64encode(payload.tobytes()).decode()+"'\n")
