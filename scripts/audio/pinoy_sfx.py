"""Synthesized (copyright-free) SFX and music beds for the Tagalog trivia shorts.

    python scripts/audio/pinoy_sfx.py

Writes public/audio/sfx/ph-*.wav and public/audio/music/ph-*.wav (44.1 kHz mono, 16-bit).
Everything is numpy/scipy math: no samples, so nothing can be Content-ID claimed.
"""
from pathlib import Path

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, fftconvolve, lfilter

SR = 44100
ROOT = Path(__file__).resolve().parents[2]
SFX = ROOT / "public/audio/sfx"
MUSIC = ROOT / "public/audio/music"
rng = np.random.default_rng(7)


def t(sec):
    return np.arange(int(SR * sec)) / SR


def bp(x, lo, hi):
    b, a = butter(2, [lo / (SR / 2), hi / (SR / 2)], btype="band")
    return lfilter(b, a, x)


def lp(x, hz):
    b, a = butter(2, hz / (SR / 2))
    return lfilter(b, a, x)


def hp(x, hz):
    b, a = butter(2, hz / (SR / 2), btype="high")
    return lfilter(b, a, x)


def decay(n, tau):
    return np.exp(-np.arange(n) / (SR * tau))


def fade(x, a=0.005, r=0.03):
    n = len(x)
    env = np.ones(n)
    ia, ir = int(SR * a), int(SR * r)
    env[:ia] = np.linspace(0, 1, ia)
    env[n - ir:] = np.linspace(1, 0, ir)
    return x * env


def reverb(x, mix=0.25, sec=0.9):
    n = int(SR * sec)
    ir = rng.standard_normal(n) * decay(n, sec / 5)
    wet = fftconvolve(x, ir)
    wet = np.pad(wet, (0, len(x) + n - len(wet)))
    wet = lp(wet, 5000)
    wet /= max(1e-9, np.abs(wet).max())
    dry = np.pad(x, (0, n))
    return dry * (1 - mix) + wet * mix * np.abs(x).max()


def place(buf, x, at):
    i = int(SR * at)
    j = min(len(buf), i + len(x))
    buf[i:j] += x[: j - i]


def save(path, x, peak=0.89):
    x = x / max(1e-9, np.abs(x).max()) * peak
    path.parent.mkdir(parents=True, exist_ok=True)
    wavfile.write(path, SR, (x * 32767).astype(np.int16))
    print(f"{path.relative_to(ROOT)}  {len(x) / SR:.2f}s")


# ---------- SFX ----------
def firework(whistle=0.55, crackle=1.3):
    """Rising whistle, a low boom, then a sparkling crackle tail."""
    tw = t(whistle)
    f = np.linspace(900, 2600, len(tw))
    w = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.linspace(0.1, 0.5, len(tw)) * (1 + 0.3 * np.sin(2 * np.pi * 28 * tw))
    nb = int(SR * 0.9)
    boom = np.sin(2 * np.pi * np.cumsum(np.linspace(110, 38, nb)) / SR) * decay(nb, 0.2) * 1.4
    boom += lp(rng.standard_normal(nb), 900) * decay(nb, 0.09) * 0.9
    nc = int(SR * crackle)
    crack = np.zeros(nc)
    for _ in range(140):
        i = int(rng.random() ** 1.6 * (nc - 400))
        k = int(rng.integers(40, 260))
        crack[i:i + k] += rng.standard_normal(k) * decay(k, 0.002) * rng.uniform(0.2, 1)
    crack = hp(crack, 2500) * decay(nc, crackle / 2.2) * 0.8
    out = np.zeros(len(tw) + max(nb, nc))
    place(out, fade(w), 0)
    place(out, boom, whistle)
    place(out, crack, whistle + 0.05)
    return reverb(out, 0.3, 1.2)


def torotot():
    """Two cheap plastic party-horn honks."""
    def honk(sec, f0):
        tt = t(sec)
        f = f0 * (1 + 0.02 * np.sin(2 * np.pi * 9 * tt)) * np.minimum(1, 0.94 + tt * 1.5)
        ph = 2 * np.pi * np.cumsum(f) / SR
        x = sum(np.sin(ph * k) / k ** 0.7 for k in range(1, 9))
        return fade(bp(x, 500, 3800), 0.012, 0.05)
    out = np.zeros(int(SR * 0.95))
    place(out, honk(0.24, 392), 0)
    place(out, honk(0.55, 370), 0.32)
    return out


def kaldero(hits=(0, 0.19, 0.38, 0.62)):
    """Sandok on a metal pot: inharmonic ringing clanks."""
    out = np.zeros(int(SR * 1.3))
    for at in hits:
        n = int(SR * 0.45)
        tt = np.arange(n) / SR
        base = rng.uniform(640, 700)
        x = sum(np.sin(2 * np.pi * base * r * tt + rng.random() * 6) * decay(n, 0.11 / r ** 0.5) * a
                for r, a in ((1, 1), (2.31, 0.7), (3.87, 0.5), (5.12, 0.35), (7.4, 0.2)))
        x += hp(rng.standard_normal(n), 3000) * decay(n, 0.006) * 1.5
        place(out, x * rng.uniform(0.75, 1), at)
    return reverb(out, 0.15, 0.5)


def coin():
    n = int(SR * 0.7)
    tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * 1980 * tt) * decay(n, 0.12) + 0.7 * np.sin(2 * np.pi * 2960 * tt) * decay(n, 0.16)
    x[int(SR * 0.07):] += (np.sin(2 * np.pi * 2640 * tt) * decay(n, 0.2))[: n - int(SR * 0.07)] * 0.9
    return fade(x, 0.001, 0.05)


def pop():
    n = int(SR * 0.16)
    x = np.sin(2 * np.pi * np.cumsum(np.linspace(520, 1250, n)) / SR) * decay(n, 0.03)
    return fade(x, 0.001, 0.02)


def boing():
    n = int(SR * 0.42)
    tt = np.arange(n) / SR
    f = 180 + 420 * tt / 0.42 + 40 * np.sin(2 * np.pi * 22 * tt)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * decay(n, 0.16)
    return fade(x, 0.003, 0.04)


def wrong():
    """Low two-note 'eeengk' buzzer."""
    out = np.zeros(int(SR * 0.6))
    for at, f in ((0, 196), (0.2, 147)):
        n = int(SR * (0.18 if at == 0 else 0.36))
        tt = np.arange(n) / SR
        x = np.sign(np.sin(2 * np.pi * f * tt)) * 0.6 + np.sin(2 * np.pi * f * 1.5 * tt) * 0.3
        place(out, fade(lp(x, 1800), 0.004, 0.04), at)
    return out


def riser(sec=0.9):
    n = int(SR * sec)
    x = bp(rng.standard_normal(n), 400, 6000) * np.linspace(0, 1, n) ** 2.5
    sweep = np.sin(2 * np.pi * np.cumsum(np.linspace(200, 1400, n)) / SR) * np.linspace(0, 0.4, n) ** 2
    return fade(x + sweep, 0.01, 0.01)


def psst():
    """Sutsot: a sharp 'ps' click, then a hiss that tightens into a 't'."""
    n = int(SR * 0.42)
    tt = np.arange(n) / SR
    hiss = bp(rng.standard_normal(n), 3500, 9500)
    env = np.minimum(1, tt / 0.03) * np.exp(-((tt - 0.16) / 0.16) ** 2)
    x = hiss * env
    nc = int(SR * 0.02)
    x[:nc] += hp(rng.standard_normal(nc), 2000) * decay(nc, 0.004) * 0.9
    x[int(SR * 0.36):int(SR * 0.36) + nc] += hp(rng.standard_normal(nc), 4000) * decay(nc, 0.003) * 0.8
    return fade(x, 0.002, 0.02)


def engine(sec, f0, f1, rough=0.35, pipe=False):
    """Small scooter engine: pulse train whose rate sweeps f0 -> f1 Hz, with exhaust noise. pipe=True = loud open pipe."""
    n = int(SR * sec)
    f = np.linspace(f0, f1, n) * (1 + 0.015 * np.sin(2 * np.pi * 11 * np.arange(n) / SR))
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = sum(np.sin(ph * k) / k for k in range(1, 12 if pipe else 7))
    x *= 0.6 + 0.4 * np.sign(np.sin(ph / 2))  # uneven firing: the putt-putt
    x += lp(rng.standard_normal(n), 1400 if pipe else 700) * rough * (0.5 + 0.5 * np.sin(ph) ** 2)
    return fade(lp(x, 3200 if pipe else 1500), 0.03, 0.12)


def rev():
    """Blip the throttle twice, then hold."""
    return np.concatenate([engine(0.35, 60, 170, pipe=True), engine(0.25, 170, 80, pipe=True), engine(0.45, 70, 210, pipe=True), engine(0.6, 210, 75, pipe=True)])


def ratchet():
    out = np.zeros(int(SR * 0.6))
    for i in range(9):
        n = int(SR * 0.03)
        place(out, bp(rng.standard_normal(n), 2200, 7000) * decay(n, 0.004) * rng.uniform(0.6, 1), i * 0.06)
    return out


def horn():
    """Two car-horn beeps (dual tone)."""
    out = np.zeros(int(SR * 0.75))
    for at, sec in ((0, 0.18), (0.26, 0.42)):
        tt = t(sec)
        x = sum(np.sign(np.sin(2 * np.pi * f * tt)) for f in (415, 520))
        place(out, fade(lp(x, 3000), 0.004, 0.03), at)
    return out


def crickets(sec=4.0):
    n = int(SR * sec)
    tt = np.arange(n) / SR
    chirp = (np.sin(2 * np.pi * 4300 * tt) + 0.5 * np.sin(2 * np.pi * 4700 * tt)) * (np.sin(2 * np.pi * 38 * tt) > 0)
    gate = ((tt % 0.9) < 0.32).astype(float)
    return fade(chirp * gate * 0.5, 0.05, 0.2)


def sad_trombone():
    """Wah, wah, wah, waaah."""
    out = np.zeros(int(SR * 2.6))
    at = 0.0
    for m, sec in ((58, 0.42), (57, 0.42), (56, 0.42), (55, 1.2)):
        tt = t(sec)
        bend = 1 - 0.035 * (tt / sec) ** 2 if sec > 1 else 1
        f = midi(m) * bend * (1 + 0.012 * np.sin(2 * np.pi * 5.5 * tt) * (tt / sec))
        ph = 2 * np.pi * np.cumsum(np.broadcast_to(f, tt.shape)) / SR
        x = sum(np.sin(ph * k) / k for k in range(1, 10))
        wah = 0.35 + 0.65 * np.minimum(1, tt / 0.12)
        b, a = butter(2, 1500 / (SR / 2))
        place(out, fade(lfilter(b, a, x) * wah, 0.02, 0.08), at)
        at += sec + 0.03
    return reverb(out, 0.15, 0.6)


def midi(m):
    return 440 * 2 ** ((m - 69) / 12)


# ---------- music ----------
def note(f, sec, bright=1.0):
    """Soft plucked tone (marimba / kulintang-ish)."""
    n = int(SR * sec)
    tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * f * tt) * decay(n, 0.28)
    x += 0.35 * bright * np.sin(2 * np.pi * f * 3.98 * tt) * decay(n, 0.05)
    x += 0.15 * bright * np.sin(2 * np.pi * f * 2 * tt) * decay(n, 0.16)
    return fade(x, 0.002, 0.03)


def bed(bpm, chords, pattern, bars_per_chord=1, kick=True, bright=1.0, sub=0.5):
    """Loopable bed: plucked arpeggio, round bass, soft kick, shaker. Length = whole bars, so it loops clean."""
    beat = 60 / bpm
    total = len(chords) * bars_per_chord * 4 * beat
    out = np.zeros(int(round(SR * total)) + SR * 2)
    for c, (root, tones) in enumerate(chords):
        for bar in range(bars_per_chord):
            t0 = (c * bars_per_chord + bar) * 4 * beat
            nb = int(SR * beat * 3.6)
            tb = np.arange(nb) / SR
            place(out, fade(np.sin(2 * np.pi * midi(root - 24) * tb) * decay(nb, 0.9) * sub, 0.01, 0.2), t0)
            for step, idx in enumerate(pattern):
                if idx is None:
                    continue
                vel = 0.55 if step % 2 == 0 else 0.36
                place(out, note(midi(tones[idx % len(tones)] + 12 * (idx // len(tones))), beat * 1.4, bright) * vel, t0 + step * beat / 2)
            for b in range(4):
                if kick and b in (0, 2):
                    nk = int(SR * 0.22)
                    k = np.sin(2 * np.pi * np.cumsum(np.linspace(120, 42, nk)) / SR) * decay(nk, 0.06)
                    place(out, k * 0.55, t0 + b * beat)
                ns = int(SR * 0.05)
                place(out, hp(rng.standard_normal(ns), 6000) * decay(ns, 0.012) * 0.07, t0 + (b + 0.5) * beat)
    n = int(round(SR * total))
    loop = out[:n].copy()
    loop[: SR * 2] += out[n:n + SR * 2]  # wrap the tail so the loop has no click and no gap
    return lp(loop, 9000)


if __name__ == "__main__":
    save(SFX / "ph-firework.wav", firework())
    save(SFX / "ph-firework-2.wav", firework(0.4, 1.0))
    save(SFX / "ph-torotot.wav", torotot())
    save(SFX / "ph-kaldero.wav", kaldero())
    save(SFX / "ph-coin.wav", coin())
    save(SFX / "ph-pop.wav", pop())
    save(SFX / "ph-boing.wav", boing())
    save(SFX / "ph-wrong.wav", wrong())
    save(SFX / "ph-riser.wav", riser())
    save(SFX / "ph-psst.wav", psst())
    save(SFX / "ph-idle.wav", engine(3.0, 34, 36, 0.3), 0.6)
    save(SFX / "ph-idle-pipe.wav", engine(3.0, 46, 50, 0.5, pipe=True), 0.75)
    save(SFX / "ph-rev.wav", rev())
    save(SFX / "ph-ride.wav", np.concatenate([engine(0.7, 50, 150), engine(1.6, 150, 165), engine(0.7, 165, 45)]), 0.7)
    save(SFX / "ph-ratchet.wav", ratchet())
    save(SFX / "ph-horn.wav", horn())
    save(SFX / "ph-crickets.wav", crickets(), 0.5)
    save(SFX / "ph-sad-trombone.wav", sad_trombone())
    # 96 BPM, 4 bars = 10.0 s = 300 frames at 30 fps.
    am, f, c, g = (57, [57, 60, 64]), (53, [53, 57, 60]), (60, [60, 64, 67]), (55, [55, 59, 62])
    save(MUSIC / "ph-curious.wav", bed(96, [am, f, c, g], [0, 1, 2, 3, 2, 1, 2, 4]), 0.7)
    # Darker, slower bed for misteryo / issue topics: 80 BPM, 4 bars = 12.0 s = 360 frames.
    dm, bb, gm, a = (50, [50, 53, 57]), (46, [46, 50, 53]), (43, [43, 46, 50]), (45, [45, 49, 52])
    save(MUSIC / "ph-mystery.wav", bed(80, [dm, bb, gm, a], [0, None, 2, None, 1, None, 3, None], kick=False, bright=0.5, sub=0.8), 0.7)
