"""Build additive CMU performance channels (see GAIT.md)."""

import gait
from scipy.ndimage import gaussian_filter1d
import numpy as np
import json

gait.HASHES.update(
    {
        "07_12": "704b63c1ecb291cde10625d2cd6b90d8f77d14763ba9931233ab2dc02148a578",
        "09_03": "275d24814053eb17d6c46e00f396c4138d98c62fe5d68940447fb4ec29c4c042",
        "14_31": "e8a3d8b5f4b1d9f71173e33b778b43c007e3d9fd21ebad1d15a089cd9b1ab38f",
        "80_03": "604c89ed2c293fdf36a5b7375eb43beb769a7f59d0b6cfe70136a004a4f2479c",
    }
)


def emit(name, series, cycle=False):
    arr = np.column_stack(series)
    frames = np.linspace(0, len(arr) - 1, 32, endpoint=not cycle)
    data = np.column_stack([np.interp(frames, np.arange(len(arr)), x) for x in arr.T])
    print(
        "export const "
        + name
        + "="
        + json.dumps(np.rint(1000 * data).astype(int).tolist(), separators=(",", ":"))
    )


def stride(name, clip, start, stop):
    p = {j: v[start : stop + 1] for j, v in gait.positions(clip).items()}
    h = p["Hips"]
    f = h[-1] - h[0]
    f[1] = 0
    f /= np.linalg.norm(f)

    def swing(a):
        return gait.centered(gaussian_filter1d(a, 1.7))

    neck = p["Neck"] - h
    head = p["Head"] - p["Neck"]
    channels = [
        swing(np.arctan2(neck @ f, neck[:, 1])),
        swing(np.arctan2(head @ f, head[:, 1])),
        swing(h[:, 1]),
    ]
    for side in ("Right", "Left"):
        arm = p[side + "Arm"]
        hand = p[side + "Hand"] - arm
        elbow = p[side + "ForeArm"] - arm
        channels.extend(
            [
                swing(arm[:, 1] - h[:, 1]),
                swing(hand[:, 1]),
                swing(hand @ f),
                swing(elbow @ f),
            ]
        )
    emit(name, channels, True)


stride("brisk", "07_12", 78, 182)
stride("dash", "09_03", 25, 116)


def relative(a):
    v = gaussian_filter1d(a, 2)
    v -= np.linspace(v[0], v[-1], len(v))
    return v / max(0.001, np.max(np.abs(v)))


pose = gait.positions("14_31")
for name, frames in [("sit", slice(113, 325)), ("stand", slice(980, 785, -1))]:
    h = pose["Hips"][frames]
    neck = pose["Neck"][frames] - h
    palm = pose["RightHand"][frames] - h
    seat = (h[0, 1] - h[:, 1]) / (h[0, 1] - h[-1, 1])
    bow = np.arctan2(neck[:, 2], neck[:, 1])
    emit(
        name,
        [
            np.maximum.accumulate(np.clip(seat, 0, 1)),
            np.maximum(0, relative(bow)),
            relative(palm[:, 1]),
            relative(palm[:, 2]),
        ],
    )

p = gait.positions("80_03")


# One mimed shot. Remove the gross camera-relative turn, keeping the
# lateral dip and elbow recovery independent of the original 79_96 kick.
def trace(part, axis):
    return relative((p[part] - p["Hips"])[424:471, axis])


emit(
    "settle",
    [
        trace("RightHand", 1),
        trace("RightHand", 0),
        trace("RightForeArm", 2),
        trace("RightArm", 1),
    ],
)
