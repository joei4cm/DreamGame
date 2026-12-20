"""Regenerate performance cues from the shipped mono transfers (NumPy/SciPy + FFmpeg)."""
from pathlib import Path
import subprocess
import numpy as np
from scipy.ndimage import gaussian_filter1d

# Vocal phrases annotated against each transfer, in seconds. Suppress
# woodwind melodies and shellac noise in the instrumental passages.
PHRASES = {
    "sentimental1922": [],  # instrumental, no vocal phrases
    "fado1919": [
        (12.47,17.08), (17.48,22.24), (22.59,27.85), (28.17,32.42),
        (32.78,37.68), (38.07,42.38), (43.05,48.07), (48.49,53.34),
        (53.73,59.5), (59.75,66.48), (70.53,74.98), (75.5,79.94),
        (80.41,85.38), (85.64,90.85), (92.46,95.06), (95.34,100.24),
        (100.46,104.84), (105.13,110.24), (110.79,115.59), (115.98,121.15),
        (121.77,124.9), (125.59,130.24), (130.38,134.92), (135.29,139.38),
        (140.36,144.49), (145.02,149.8), (150.12,154.45), (154.62,158.86),
        (159.37,164.76), (165.54,170.28), (170.47,175.96),
    ],
    "hilario1916": [
        (11.81,16.75), (17.05,21.0), (22.19,25.79), (26.71,30.07),
        (31.41,35.84), (36.06,39.53), (41.38,46.63), (47.07,50.95),
        (53.64,57.47), (58.63,62.97), (64.04,68.98), (69.56,74.84),
        (75.48,80.48), (80.52,85.32), (86.24,90.77), (91.57,95.68),
        (96.81,101.75), (102.18,106.52), (107.16,111.99), (112.34,116.92),
        (128.26,132.91), (133.31,137.57), (138.11,142.78), (143.17,147.39),
        (148.12,153.05), (153.36,157.95), (158.26,163.7), (164.16,170.28),
    ]
}


def cues(stem, phrases):
    root = Path(__file__).parent
    data = subprocess.check_output(["ffmpeg", "-v", "error", "-i", str(root / (stem + ".mp3")),
                                    "-ar", "12000", "-ac", "1", "-f", "f32le", "-"])
    samples = np.frombuffer(data, "<f4")
    windows = np.lib.stride_tricks.sliding_window_view(np.pad(samples, 512), 1024)[::400]
    spectrum = abs(np.fft.rfft(windows * np.hanning(1024)))[:, :320]
    times = np.arange(len(windows)) / 30
    gate = np.zeros_like(times)
    for start, end in phrases:
        gate[(times >= start) & (times < end)] = 1
    # Strong harmonic peaks carry the voice. Map soft & sustained vowels
    # to different apertures; consonants and silence close the mouth.
    lo, hi = (23, 55) if stem == 'fado1919' else (9, 23)
    bins = np.arange(lo, hi)
    energy = spectrum[:, bins] + spectrum[:, 2*bins]*.85 + spectrum[:, 3*bins]*.45
    pitch = energy.argmax(axis=1)
    voice = energy.max(axis=1)
    low, high = np.percentile(voice[gate == 1], [9, 91]) if phrases else (0, 1)
    mouth = gaussian_filter1d(np.clip((voice - low)*1.3/(high-low), 0, 1)**.65 * gate, 1.1)
    # Two different attack envelopes for bass and treble gestures.
    flux = np.maximum(0, np.diff(spectrum, axis=0, prepend=spectrum[:1]))
    def attacks(section):
        hit = gaussian_filter1d(section.sum(axis=1), 1)
        return np.clip((hit-np.percentile(hit,25))/np.percentile(hit,91), 0, 1)
    columns = [mouth, gaussian_filter1d(pitch/(hi-lo), 2), attacks(flux[:, 9:32]), attacks(flux[:, 45:190])]
    (np.column_stack(columns)*255).round().astype('uint8').tofile(root / (stem + '.bin'))


if __name__ == "__main__":
    for name, sections in PHRASES.items():
        cues(name, sections)
