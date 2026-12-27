"""CMU upper body, foot recovery and weight transfer. Usage in GAIT.md."""
from gait import HASHES, positions, centered, emit, yaw
import numpy as np
from scipy.ndimage import gaussian_filter1d

HASHES.update({
    '16_17': '91f57b476b9c678239b1d1353bb752acbfc91fa9e564082ccd57b5ab40124619',
    '09_01': '90641ccca814b9d8d59f63576a548bb5612477364462d142a9f741268fbe3b78',
})

def cycle(name, first, end):
    p = {k: v[first:end+1] for k, v in positions(name).items()}
    hips = p['Hips']
    shoulders = p['RightArm'] - p['LeftArm']
    hip_axis = p['RightUpLeg'] - p['LeftUpLeg']
    # Distance clock starts at right contact. Preserve independent phases
    # of the pelvis and clavicles instead of turning both as a rigid unit.
    tracks = [centered(hips[:,1]), centered(hips[:,0]), centered(yaw(hip_axis)),
              centered(yaw(shoulders)), centered(np.arctan2(shoulders[:,1],shoulders[:,0]))]
    for side in ['Right','Left']:
        wrist = p[side+'Hand'] - p[side+'Arm']
        ankle = p[side+'Foot'][:,1]
        tracks.extend([centered(wrist[:,0]),centered(wrist[:,1]),centered(wrist[:,2]),
                       np.maximum(0, ankle - np.quantile(ankle,.18))])
    cyc = gaussian_filter1d(np.array(tracks)[:,:-1],1.65,axis=1,mode='wrap')
    return np.stack([np.interp(np.arange(48)*len(v)/48,np.arange(len(v)),v,period=len(v)) for v in cyc],axis=1)

print('// CMU Graphics Lab, tools/locomotion.py, see GAIT.md.')
print(emit('amble',cycle('16_17',0,134)),end='')
print(emit('jog',cycle('09_01',34,122)),end='')
