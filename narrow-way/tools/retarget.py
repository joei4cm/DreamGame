"""Extract pelvis-relative joint angles from CMU/cgspeed BVH, excluding reference pose."""
import sys, json
import numpy as np
from scipy.spatial.transform import Rotation
from pathlib import Path

def capture(key):
    tree,motion=Path(key+'.bvh').read_text().split('MOTION')
    pose=np.loadtxt(motion.strip().splitlines()[3:])
    parent=[]
    offset={}
    joints={}
    for row in tree.splitlines():
        a=row.split()
        if not a:continue
        if a[0] in ('ROOT','JOINT','End'):joint=a[1]
        if a[0]=='{':parent.append(joint)
        if a[0]=='}':parent.pop()
        if a[0]=='OFFSET':offset[parent[-1]]=np.array(a[1:],dtype=float)
        if a[0]=='CHANNELS':
            i=3+3*len(joints)
            r=Rotation.from_euler('ZYX',pose[:,i:i+3],degrees=True)
            if len(parent)==1:joints[parent[-1]]=r,pose[:,:3]
            else:
                rot,pos=joints[parent[-2]]
                joints[parent[-1]]=rot*r,pos+rot.apply(offset[parent[-1]])
    def point(name):return joints[name][1]
    right=point('LeftUpLeg')-point('RightUpLeg')
    yaw=np.unwrap(np.arctan2(-right[:,2],right[:,0]))
    # Preserve spine twist relative to the hips; remove heading and translation.
    space=Rotation.from_euler('y',-yaw[:,None])
    def unit(a,b):
        v=space.apply(point(b)-point(a))
        return (v/np.linalg.norm(v,axis=1)[:,None]).T
    def angles(a,b):
        x,y,z=unit(a,b)
        return np.arctan2(-z,-y),np.arcsin(x)
    def bend(a,b,c):
        return np.arccos(np.clip((unit(a,b)*unit(b,c)).sum(axis=0),-1,1))
    x,y,z=unit('RightArm','LeftArm')
    lean=unit('Hips','Neck1')
    h=point('Hips')[:,1]
    keys=[(h-np.median(h))*.052,np.arctan2(lean[2],lean[1]),np.arctan2(-z,x),np.arcsin(y)]
    for s in ['Right','Left']:
        u,l,f,a,e,w=[s+n for n in ['UpLeg','Leg','Foot','Arm','ForeArm','Hand']]
        keys.extend([*angles(u,l),bend(u,l,f),*angles(a,e),-bend(a,e,w)])
    return np.stack(keys,axis=1),pose[:,:3]

if __name__=='__main__':
    # Selected takes. Clip boundaries are 120 Hz source frames after T pose.
    takes={'walk':('02_01',67,200),'run':('02_03',31,124),
           'cut':('02_08',112,312),'heavy':('02_07',19,212),
           'speak':('18_08',260,1220),
           'backswing':('02_09',140,348),
           'beckon':('13_27',134,663),
           'craft':('62_07',184,842),
           'brace':('13_17',14,261)}
    bundle={}
    for name,(key,start,end) in takes.items():
        tracks,_=capture(key)
        seq=tracks[start:end:4].copy()
        if name in ('walk','run'):
            # Crossfade the boundary, preserving the original footfall phase.
            for j in range(4):
                adjust=(seq[0]-tracks[end])*(1-j/4)*.5
                seq[j]-=adjust
                seq[-1-j]+=adjust
        bundle[name]=(seq*1000).round().astype(int).tolist()
    Path(sys.argv[1]).write_text(json.dumps(bundle,separators=(',',':'))+'\n')
