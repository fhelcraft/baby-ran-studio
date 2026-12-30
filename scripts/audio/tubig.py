"""Synthesized water pour for the mindset episode (gd): a bucket emptied slowly on the soil.

    python scripts/audio/tubig.py

Writes public/audio/sfx/ph-tubig.wav (3.2 s, 44.1 kHz mono). Pure numpy/scipy, no samples.
"""
from pathlib import Path

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter

SR = 44100
ROOT = Path(__file__).resolve().parents[2]
rng = np.random.default_rng(11)


def bp(x, lo, hi):
    b, a = butter(2, [lo / (SR / 2), hi / (SR / 2)], btype="band")
    return lfilter(b, a, x)


def tubig(sec=3.2):
    n = int(SR * sec)
    tt = np.arange(n) / SR
    noise = rng.standard_normal(n)
    # the stream: band-limited hiss that wavers
    hiss = bp(noise, 900, 4200) * (0.7 + 0.3 * np.sin(2 * np.pi * 2.3 * tt) * np.sin(2 * np.pi * 0.7 * tt))
    # bubbles: short sine blips with rising pitch, scattered
    bub = np.zeros(n)
    for _ in range(90):
        at = int(rng.uniform(0.1, sec - 0.15) * SR)
        ln = int(rng.uniform(0.02, 0.06) * SR)
        f0 = rng.uniform(300, 1200)
        k = np.arange(ln) / SR
        blip = np.sin(2 * np.pi * (f0 + 900 * k / (ln / SR)) * k) * np.exp(-k * 60)
        bub[at:at + ln] += blip * rng.uniform(0.2, 0.6)
    x = hiss * 0.5 + bub * 0.6
    env = np.ones(n)
    a, r = int(SR * 0.25), int(SR * 0.6)
    env[:a] = np.linspace(0, 1, a)
    env[n - r:] = np.linspace(1, 0, r)
    return x * env


x = tubig()
x = x / max(1e-9, np.abs(x).max()) * 0.8
out = ROOT / "public/audio/sfx/ph-tubig.wav"
wavfile.write(out, SR, (x * 32767).astype(np.int16))
print(f"{out.relative_to(ROOT)}  {len(x) / SR:.2f}s")
