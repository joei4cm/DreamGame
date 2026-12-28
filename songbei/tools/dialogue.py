"""After dub.py, trim long TTS rests in complete viseme frames."""

from pathlib import Path
import json, subprocess
from itertools import groupby
import numpy as np

root = Path(__file__).resolve().parents[1]
tracks = json.loads((root / "speech.json").read_text())
for key, (rate, frames) in tracks.items():
    path = root / "speech" / (key + ".mp3")
    keep = np.ones(len(frames), dtype=bool)
    i = 0
    pause = 0
    for rest, group in groupby(frames, lambda x: x < 5):
        j = i + len(list(group))
        if rest and j - i >= 21:
            if j >= len(frames) - 1:
                length = 6
            elif key == "call":
                length = [10, 14, 20][pause]
            elif key in ("tender", "truth", "reveal", "sealed", "cold", "refuse"):
                length = 17
            elif key in ("push", "dodge", "caught", "chase", "stage", "snap"):
                length = 8
            else:
                length = 11 + 2 * (pause % 2)
            pause += 1
            start = i + length // 2
            keep[start : j - (length - length // 2)] = False
        i = j
    if keep.all():
        continue
    command = ["ffmpeg", "-loglevel", "error", "-y"]
    pcm = subprocess.check_output(
        command + ["-i", str(path), "-ar", str(rate), "-f", "f32le", "-"]
    )
    audio = np.frombuffer(pcm, np.float32)
    goal = len(keep) * 600
    assert abs(len(audio) - goal) < 8
    audio = np.pad(audio[:goal], (0, max(0, goal - len(audio)))).reshape(-1, 600)
    # Short ramps at cuts to avoid clicks from room tone.
    for i in np.flatnonzero(np.diff(keep)):
        if keep[i]:
            audio[i, -96:] *= np.linspace(1, 0, 96)
        else:
            audio[i + 1, :96] *= np.linspace(0, 1, 96)
    subprocess.run(
        command
        + [
            "-ar",
            str(rate),
            "-f",
            "f32le",
            "-i",
            "-",
            "-ar",
            "24000",
            "-b:a",
            "64k",
            str(path),
        ],
        input=audio[keep].tobytes(),
        check=True,
    )
    tracks[key][1] = np.asarray(frames)[keep].tolist()
(root / "speech.json").write_text(json.dumps(tracks, separators=(",", ":")) + "\n")
