"""Crop CC0 MakeHuman wrist and fingers, aligned to the game's relaxed forearm."""
import sys
import numpy as np
from head import read_model

p,faces=read_model()
# Wrist to middle finger, with the palm facing inward at rest.
v=np.array([.45,-.6,.79])
v/=np.linalg.norm(v)
side=np.cross(v,[0,1,0])
side/=np.linalg.norm(side)
front=np.cross(v,side)
q=(p-[4.92,2.65,2.05]) @ np.stack([-side,-v,front],axis=1)
selected=[f for f in faces if p[f,0].min()>4.0 and q[f,1].max()<.19]
mapping={}
tris=[]
for face in selected:
    ids=[mapping.setdefault(i,len(mapping)) for i in face]
    for i in range(1,len(ids)-1):
        tris.extend([ids[0],ids[i+1],ids[i]])
hand=q[list(mapping)]
print(hand.min(0),hand.max(0))
with open(sys.argv[1],'wb') as f:
    np.array([len(mapping)],'<u2').tofile(f)
    (hand*990).round().astype('<i2').tofile(f)
    np.array(tris,'<u2').tofile(f)
