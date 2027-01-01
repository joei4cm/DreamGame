"""Extract shoulder glide, head stabilisation and punch arcs. See GAIT.md."""
import numpy as np
from scipy.ndimage import gaussian_filter1d
from gait import HASHES, positions, emit, centered, yaw

HASHES.update({
    "08_02":"fa3908bdd8d1842e4c9efd2c91ee94d76d82ebd4049d9468435ce82245bd11a0",
    "09_05":"d2841178b030656661f8e05810487c269563ce2e7cf03799c0129fbf02d935e5"
})


def cycle(name, start, stop):
    p = {k:v[start:stop+1] for k,v in positions(name).items()}
    hip, neck, head = p["Hips"], p["Neck"], p["Head"]
    # Remove the motion of the rib cage from both shoulder tracks.
    across = p["RightShoulder"] - p["LeftShoulder"]
    angle = yaw(across)
    z = np.stack([np.sin(angle), np.zeros_like(angle), np.cos(angle)], axis=1)
    eyes = head-neck
    clavicle = [p[side+"Arm"] - p[side+"Shoulder"] for side in ["Right","Left"]]
    channels = [
        np.arctan2(eyes[:,0], eyes[:,1]),
        np.arctan2(eyes[:,2], eyes[:,1]),
        yaw(p["RightArm"]-p["LeftArm"]),
        yaw(p["RightUpLeg"]-p["LeftUpLeg"]),
        *[(v*z).sum(1) for v in clavicle],
        *[v[:,1] for v in clavicle],
        (neck-hip)[:,0],
    ]
    rows = gaussian_filter1d(np.stack([centered(v)[:-1] for v in channels]),2,axis=1,mode='wrap')
    times = np.arange(48)*(stop-start)/48
    return np.column_stack([np.interp(times,np.arange(len(r)),r,period=len(r)) for r in rows])


def arc(p, side, start, hit, stop):
    near, far = ("Right","Left") if side==1 else ("Left","Right")
    h=p['Hips']
    wrist=p[near+'Hand']-h
    elbow=p[near+'ForeArm']-h
    cover=p[far+'Hand']-h
    face=p['Head']-h
    times=np.interp(np.arange(21),[0,9,20],[start,hit,stop])
    data=[]
    for v in [side*wrist[:,0],wrist[:,1],side*elbow[:,0],cover[:,1],cover[:,2],side*face[:,0],face[:,1]]:
        # Preserve the original guard and exact impact pose at frame 9.
        v=np.interp(times,np.arange(len(v)),gaussian_filter1d(v,.9))
        data.append(v-np.interp(np.arange(21),[0,9,20],v[[0,9,20]]))
    return np.column_stack(data)


if __name__=='__main__':
    print('// CMU Graphics Lab, generated with tools/carry.py. See GAIT.md.')
    print(emit('walkCarry',cycle('08_02',70,193)),end='')
    print(emit('runCarry',cycle('09_05',33,123)),end='')
    punch=positions('13_17')
    for name,args in [('jabArc',(-1,342,363,382)),('crossArc',(1,3341,3367,3410)),('hookArc',(1,1032,1061,1087))]:
        print(emit(name,arc(punch,*args)),end='')
