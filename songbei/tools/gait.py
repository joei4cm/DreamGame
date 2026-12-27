"""Bake CMU BVHs to Songbei gameplay envelopes. See GAIT.md for sources."""
from pathlib import Path
from hashlib import sha256
from scipy.ndimage import gaussian_filter1d
from scipy.spatial.transform import Rotation

import numpy as np
import json
import sys


HASHES = {
    '127_26': '23e6ca8d75a0f533e77ef33856ed7861cf3fecfa4f5db524c1071188b552bd8f',
    '139_05': '767a9a7937c8b7631197d68316e92447246f726bf8050394311c167f87516d29',
    '79_96': 'e2313880dda264137f9e592777149e09de438ec24a87d9bc936756c622511fee',
    '02_01': 'cf56db43157acc3d200b3d4215523f54d354a8926bea67e1f6c8031bd335ba7e',
    '02_03': '6f4d38b92b041221030de2e1058903e0f7a8fa08f9c6c9efabf7df9a128011ac',
    '13_17': '5eba9811c5031d661f013e7269233c21878a9b70be0a1a4bed49baaec0161634',
}


def positions(name):
    raw = (Path(sys.argv[1]) / (name + '.bvh')).read_bytes()
    if sha256(raw).hexdigest() != HASHES[name]:
        raise ValueError('Use the upstream BVH including original line endings: ' + name)
    skeleton, motion = raw.decode().split('MOTION')
    # Omit frame count, frame time (120 Hz) and cgspeed T-pose.
    pose = np.loadtxt(motion.strip().splitlines()[3:])
    stack, joints = [], {}
    for line in skeleton.splitlines():
        fields = line.split()
        if not fields:
            continue
        tag = fields[0]
        if tag in ('ROOT', 'JOINT', 'End'):
            joint = fields[1]
        elif tag == '{':
            stack.append(joint)
        elif tag == '}':
            stack.pop()
        elif tag == 'OFFSET':
            offset = np.array(fields[1:], float)
        elif tag == 'CHANNELS':
            assert fields[-3:] == ['Zrotation', 'Yrotation', 'Xrotation']
            i = 3 + len(joints) * 3
            r = Rotation.from_euler('ZYX', pose[:, i:i + 3], degrees=True)
            if len(stack) == 1:
                joints[joint] = r, pose[:, :3]
            else:
                parent, base = joints[stack[-2]]
                joints[joint] = parent * r, base + parent.apply(offset)
    # Fit the source's 14.9 unit leg chain to Songbei's two 0.409 m segments.
    return {j: p * [-.055, .055, .055] for j, (_, p) in joints.items()}


def centered(v):
    # Compensate the small baseline drift from the beginning to the end of a take.
    v = v - np.linspace(v[0], v[-1], len(v))
    return v - v.mean()


def yaw(d):
    return np.arctan2(-d[:, 2], d[:, 0])


def stride(name, start, stop, run):
    p = {j: a[start:stop + 1] for j, a in positions(name).items()}
    hip = p['Hips']
    body = [
        centered(hip[:, 1]),
        centered(hip[:, 0]),
        centered(yaw(p['RightArm'] - p['LeftArm']) - yaw(p['RightUpLeg'] - p['LeftUpLeg'])),
    ]
    channels = []
    for s, side in [(1, 'Right'), (-1, 'Left')]:
        foot = p[side + 'Foot']
        shin = foot - hip
        digits = p[side + 'ToeBase'] - foot
        pitch = np.arcsin(-digits[:, 1] / np.linalg.norm(digits, axis=1))
        # Normalise the heel line and take out the BVH toes' resting declination.
        sole = centered(foot[:, 1])
        lift = np.maximum(0, sole - np.quantile(sole, .20))
        toe = np.clip((pitch - (.34 if run else .31)) * .83, -.37, 1.05)
        # Map the lateral tracks to boot width. Keep left/right asymmetry.
        x = s * .093 + .78 * centered(shin[:, 0])
        # Lock flat contact to world travel over the planted segment. Retain
        # the captured toe-off and leg recovery either side of that window.
        phase = (np.linspace(0, 1, len(foot)) + (.5 if s == -1 else 0)) % 1
        q = np.where(phase > .82, phase - 1, phase)
        plant = .19 if run else .39
        lock = np.clip(1 + np.minimum(q, plant - q) / (.12 if run else .085), 0, 1)
        lock = lock * lock * (3 - 2 * lock)
        z = centered(shin[:, 2]) * (1.40 if run else 1.17) - (.073 if run else 0)
        z += lock * ((.292 if run else .389) - q * (3.58 if run else 1.88) - z)
        wrist = (p[side + 'Hand'] - p[side + 'Arm']) * [1.1, 1.16, 1.44]
        wrist[:, 0] += s * (.066 if run else .058)
        wrist[:, 2] += .039 if run else .013
        # Keep the glove outside the winter coat as the arm crosses the waist.
        wrist[:, 0] = s * np.maximum(s * wrist[:, 0], .071 - .49 * wrist[:, 2] ** 2)
        wrist *= np.minimum(1, .581 / np.linalg.norm(wrist, axis=1))[:, None]
        channels.extend([x, lift, z, toe, *wrist.T])
    # Keep 48 samples per stride. Low-pass the periodic seam, do not duplicate it.
    grid = np.arange(48) * (stop - start) / 48
    tracks = np.column_stack(channels + body)
    tracks = gaussian_filter1d(tracks[:-1], 1.55, axis=0, mode='wrap')
    baked = np.column_stack([np.interp(grid, np.arange(len(a)), a, period=len(a)) for a in tracks.T])
    # Before a heel strike the player travels faster than the source actor.
    # Limit the forward reach rather than stretching either shin to meet it.
    step = np.arange(len(baked)) * (2 * np.pi / len(baked)) + np.pi / 2
    for i, s in [(0, 1), (7, -1)]:
        x, y, z, toe = baked[:, i:i + 4].T
        bob, sway = baked[:, 14:16].T
        dy = .878 - .039 + bob - .102 - np.maximum.reduce([y, .222*np.sin(toe), -.093*np.sin(toe)])
        dx = x - (.082 * s + .67 * sway)
        reach = np.sqrt(.813**2 - dx**2 - dy**2) + .018 * s * np.sin(step - .34)
        # A straight blend back to the source stride used to pull the boot
        # forwards and back again just after the planted interval. Use the
        # captured rear extremum as the endpoint of a monotone release.
        path = np.roll(z, 0 if s==1 else -24)
        a, b = (8, 23) if run else (18, 30)
        u = np.linspace(0.,1.,b-a+1)
        drop = path[b] - path[a]
        slope = max(3*drop, (path[a]-path[a-1])*(b-a))
        path[a:b+1] = path[a] + drop*u*u*(3-2*u) + slope*u*(1-u)**2
        z[:] = np.minimum(np.roll(path,0 if s==1 else 24),reach)
        # Winter boots roll at the toe. Keep exaggerated mocap toe angles
        # from levering the ankle up into a high marching step.
        if not run:
            toe[:] *= np.where(toe > 0, .76, 1.)
            y[:] *= .81
    return baked


def punches():
    p = positions('13_17')
    shoulder = yaw(p['RightArm'] - p['LeftArm'])
    heading = np.mean(shoulder)
    forward = np.array([np.sin(heading), 0., np.cos(heading)])
    # Short jab, right straight and a broad horizontal swing. Only the
    # simulated reach and rotation weights are needed for target-relative IK.
    def window(side, onset, contact, end):
        delta = p[side + 'Hand'] - p['Hips']
        phase = np.linspace(0, 1, 21)
        time = np.interp(phase, [0, .45, 1], [onset, contact, end])
        def fit(track):
            a = np.interp(time, np.arange(len(track)), track)
            a -= np.interp(phase, [0, 1], [a[0], a[-1]])
            return np.clip(a / np.max(a), 0, 1)
        extension = fit(delta @ forward)
        extension[:9] = np.minimum(extension[:9], .988)
        extension[9] = 1
        return np.column_stack([extension, fit(shoulder * (1 if side == 'Left' else -1))])
    return {
        'jab': window('Left', 342, 363, 382),
        'cross': window('Right', 3341, 3367, 3410),
        'hook': window('Right', 1032, 1061, 1087),
    }


def draw():
    p = positions('139_05')
    y = (p['RightHand'] - p['Hips'])[:, 1]
    # Wrist rising from the holster, before the actor starts turning.
    grip = np.interp(np.linspace(136, 170, 21), np.arange(len(y)), y)
    return (grip - grip[0]) / (grip[-1] - grip[0])


def recoil():
    p = positions('79_96')
    support = p['LeftHand'] - p['Hips']
    # Shortening of support-hand reach leading the upward wrist motion.
    pull = -np.linalg.norm(support[:, ::2], axis=1)
    time = np.interp(np.linspace(0, 1, 21), [0, .20, 1], [292, 298, 337])
    grip = np.interp(time, np.arange(len(pull)), pull)
    grip -= np.linspace(grip[0], grip[-1], len(grip))
    return np.clip(grip / grip.max(), 0, 1)


def leap():
    p = positions('127_26')
    times = np.linspace(43, 133, 21)
    def lift(side, bone):
        height = (p[side + bone] - p[side + 'UpLeg'])[:, 1]
        track = np.interp(times, np.arange(len(height)), height)
        track -= np.linspace(track[0], track[-1], len(track))
        return np.clip(track / track.max(), 0, 1)
    # Left knee breaks the plane first, then the right heel tucks.
    return lift('Left', 'Leg'), lift('Right', 'Foot')


def emit(name, data):
    rows = np.rint(data * 1000).astype(int).tolist()
    return 'export const ' + name + ' = [\n' + ''.join(
        '  ' + json.dumps(row, separators=(',', ':')) + ',\n' for row in rows
    ) + ']\n'


if __name__ == '__main__':
    text = '// Generated by tools/gait.py. CMU Graphics Lab / cgspeed, see GAIT.md.\n'
    text += emit('walk', stride('02_01', 69, 199, False))
    text += emit('sprint', stride('02_03', 5, 99, True))
    for key, curve in punches().items():
        text += emit(key, curve)
    text += emit('draw', draw())
    text += emit('recoil', recoil())
    front, back = leap()
    text += emit('front', front)
    text += emit('back', back)
    sys.stdout.write(text)
