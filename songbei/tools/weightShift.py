"""Resample coordinated axial, humeral and forearm tracks. See GAIT.md."""

import numpy as np
from scipy.ndimage import gaussian_filter1d
from gait import HASHES, positions, centered, emit, yaw

HASHES.update(
    {
        "07_01": "f8d82ea6ed1aab0cb7d9ee680f476b65471e2322e1da84add8a8527a2cb0b9a2",
        "09_02": "96cc613c494a44d593c97e3dd475d10d768eb7fc7ea8c4c6eee813ae69922cb8",
        "16_15": "7459cd4be169477b4e2c629075a9cde9436e37a87cdf4e774574400f4ec942d8",
        "16_55": "03dae4cf0ce2f0a782f9eabe6ef542ed2c0fb7ed401f702127b452ad5f13b75e",
    }
)


def cycle(name, start, end):
    p = {j: v[start : end + 1] for j, v in positions(name).items()}
    root = p["Hips"]
    shoulders = p["RightArm"] - p["LeftArm"]
    spine = p["Neck"] - root
    gaze = p["Head"] - p["Neck"]
    tracks = [
        centered(x)[:-1]
        for x in (
            root[:, 0],
            root[:, 1],
            yaw(p["RightUpLeg"] - p["LeftUpLeg"]),
            yaw(shoulders),
            np.arctan2(shoulders[:, 1], shoulders[:, 0]),
            np.arctan2(spine[:, 2], spine[:, 1]),
            np.arctan2(gaze[:, 2], gaze[:, 1]),
        )
    ]
    for side in ("Right", "Left"):
        arm, elbow, wrist = [p[side + j] for j in ("Arm", "ForeArm", "Hand")]
        tracks.append(centered(arm[:, 1] - root[:, 1])[:-1])
        for v in [elbow - arm, wrist - elbow]:
            tracks.extend((v / np.linalg.norm(v, axis=1, keepdims=True))[:-1].T)
    rows = gaussian_filter1d(np.stack(tracks), 1.7, axis=1, mode="wrap")
    return np.stack(
        [
            np.interp(np.arange(48) * len(v) / 48, np.arange(len(v)), v, period=len(v))
            for v in rows
        ],
        axis=1,
    )


print("// CMU Graphics Lab, generated with tools/weightShift.py. See GAIT.md.")
for key, name, start, end in [
    ("streetWalk", "07_01", 120, 249),
    ("slowWalk", "16_15", 60, 199),
    ("streetRun", "09_02", 27, 117),
    ("easyRun", "16_55", 68, 139),
]:
    print(emit(key, cycle(name, start, end)), end="")
