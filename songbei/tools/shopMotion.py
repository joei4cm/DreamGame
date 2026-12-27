"""Sample hand-to-shoulder trajectories and the drink arc, see GAIT.md."""
from gait import HASHES,positions
from scipy.ndimage import gaussian_filter1d
import numpy as np,json
HASHES.update({'18_08':'b57e6ba15cf2bde4e6e4233da53425dde6d91952fb2bff17a89c5fce18a1a0ce','13_09':'d17eb6e1088323b428486815a8008533f7798aace02cb0df3b02897baf30e8d8'})
p=positions('18_08')
def tracks(p):
    axis=p['RightArm']-p['LeftArm']
    axis[:,1]=0
    axis/=np.linalg.norm(axis,axis=1)[:,None]
    forward=np.cross(axis,[0,1,0])
    for s in ['Right','Left']:
        d=p[s+'Hand']-p[s+'Arm']
        yield np.c_[np.sum(d*axis,axis=1),d[:,1],np.sum(d*forward,axis=1)]
a=np.hstack(list(tracks(p)))[1320:1960]
if a[:,2].mean()<0:a[:,2::3]*=-1
d=positions('13_09')
w=d['RightHand']-d['RightArm']
sip=np.clip((w[:,1]+.30)/.54,0,1)
def table(name,a,step):
    data=np.round(gaussian_filter1d(a,3,axis=0,mode='wrap')[::step]*1000).astype(int)
    print('export const '+name+' = '+json.dumps(data.tolist(),separators=(',',':')))
print('// CMU Graphics Lab. See GAIT.md and tools/shopMotion.py.')
table('explain',a,5)
table('drink',sip,6)
