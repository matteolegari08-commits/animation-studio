"""Original 48 kHz score and foley. No libraries of samples or voice service."""

from pathlib import Path
import numpy as np
from scipy import signal
from scipy.io import wavfile

C = Path(__file__).resolve().parent
SR = 48000
DURATION = 25
N = SR * DURATION
tau = 2 * np.pi
s = np.sin
rng = np.random.default_rng(69232)
music, fx, vox = [np.zeros((N, 2)) for _ in range(3)]


def clock(d):
    return np.arange(round(d * SR)) / SR


def env(t, atk=0.005, rel=0.04):
    return np.minimum(1, t / atk) * np.minimum(1, (t[-1] - t) / rel)


def tone(n):
    return 440 * 2 ** ((n - 69) / 12)


def norm(x):
    return x / (np.max(abs(x)) + 1e-10)


def place(track, start, wave, gain, pan=0):
    i = round(start * SR)
    if i >= N:
        return
    v = wave[: N - i] * gain
    track[i : i + len(v)] += v[:, None] * np.sqrt([1 - pan, 1 + pan])


def noise(t, lo=80, hi=4000):
    x = rng.normal(size=len(t))
    return norm(
        signal.sosfilt(
            signal.butter(2, [lo, hi], fs=SR, btype="bandpass", output="sos"), x
        )
    )


def sweep(t, *freq):
    return tau * np.cumsum(np.interp(t, np.linspace(0, t[-1], len(freq)), freq)) / SR


def note(start, key, gain=0.105, d=0.49, kind="wood", pan=0, track=music):
    f = tone(key)
    t = clock(d)
    p = t * tau * f
    if kind == "bass":
        p += 0.19 * (1 - np.exp(-66 * t))
        x = (
            0.78 * s(p)
            + 0.46 * s(2 * p) * np.exp(-3 * t)
            + 0.225 * s(3 * p) * np.exp(-9 * t)
            + 0.15 * noise(t, 140, 1100) * np.exp(-42 * t)
        )
        x *= np.exp(-4.2 * t) * env(t, 0.006, 0.081)
    elif kind == "bell":
        x = (
            s(p + 0.46 * s(p * 2.016) * np.exp(-13 * t))
            + 0.3 * s(p * 3.01) * np.exp(-11 * t)
            + 0.22 * s(4.09 * p) * np.exp(-14 * t)
        )
        x *= env(t, 0.002, 0.064) * np.exp(-4.2 * t) * (1 + 0.058 * s(31 * t))
    elif kind == "keys":
        x = (
            s(p + 0.94 * s(2 * p) * np.exp(-6 * t))
            + 0.27 * s(p * 1.005)
            + 0.12 * s(3 * p)
        )
        x *= env(t, 0.014, 0.1) * np.exp(-3.85 * t)
    elif kind == "reed":
        p = p + 0.026 * f / 250 * s(tau * 5 * t)
        x = (
            (s(p) + 0.41 * s(3 * p) + 0.09 * s(5 * p) + 0.04 * noise(t, 1600, 3900))
            * env(t, 0.032, 0.069)
            * np.exp(-2.2 * t)
        )
    else:
        x = (
            s(p)
            + 0.28 * s(3.96 * p) * np.exp(-25 * t)
            + 0.1 * s(9.1 * p) * np.exp(-70 * t)
            + 0.16 * noise(t, 500, 4500) * np.exp(-113 * t)
        )
        x *= env(t, 0.0013, 0.058) * np.exp(-9.8 * t)
    place(track, start, x, gain, pan)


def brush(start, amount=0.05, open=False):
    t = clock(0.246 if open else 0.13)
    place(
        music,
        start,
        noise(t, 5600, 12400) * np.exp(-(17 if open else 39) * t) * env(t, 0.002, 0.03),
        amount,
        0.28,
    )


def tick(start, g=0.06):
    t = clock(0.12)
    place(
        music,
        start,
        (noise(t, 950, 2600) + 0.41 * s(tau * 460 * t))
        * env(t, 0.001, 0.02)
        * np.exp(-45 * t),
        g,
        -0.3,
    )


def kick(start):
    t = clock(0.26)
    place(
        music,
        start,
        (
            s(tau * (55 * t + 1.6 * (1 - np.exp(-58 * t))))
            + 0.3 * noise(t, 100, 2000) * np.exp(-99 * t)
        )
        * env(t, 0.001, 0.03)
        * np.exp(-16 * t),
        0.133,
    )


def bar(start, beat, bass, chord, level=1):
    for k, n in enumerate(bass):
        a = start + beat * k
        note(a, n, 0.169 * level, beat * 1.19, "bass", -0.03)
        if k % 2 == 0:
            kick(a)
        else:
            tick(a, 0.102 * level)
        brush(a, 0.059 * level, k % 2)
        brush(a + beat * 0.644, 0.034 * level)
    for k in [0.64, 1.66, 3]:
        for j, n in enumerate(chord):
            note(
                start + beat * k + 0.008 * j,
                n,
                0.036 * level,
                beat * 1.45,
                "keys",
                -0.23 + j * 0.085,
            )


def phrase(at, beat, notes, kind="wood", gain=0.11, pan=-0.12):
    for b, n in notes:
        note(
            at + beat * b,
            n,
            gain * (0.86 + 0.14 * rng.random()),
            0.64 if kind == "bell" else 0.39,
            kind,
            pan,
        )


def compose():
    # A rising sixth followed by two short offbeats. Return it in a different register after the dive.
    phrase(
        0.03,
        0.375,
        [(0, 72), (0.65, 76), (1, 81), (2, 84), (2.65, 83), (3, 79)],
        "bell",
        0.085,
    )
    for k, n in enumerate([48, 52, 55, 59, 62]):
        note(0.04 + k * 0.033, n, 0.038, 1.23, "keys", k * 0.11 - 0.22)
    bar(1.5, 0.375, [36, 43, 45, 46], [52, 57, 62, 67])
    bar(3, 0.375, [38, 45, 48, 44], [53, 57, 60, 64], 0.83)
    bar(4.5, 0.375, [43, 38, 41, 43], [53, 59, 62, 68], 0.8)
    bar(6, 0.375, [36, 40, 43, 47], [52, 57, 62, 67], 0.9)
    phrase(
        1.5,
        0.375,
        [(0, 72), (0.66, 76), (1, 81), (1.65, 79), (2.65, 76), (3, 74), (3.66, 72)],
    )
    phrase(
        3,
        0.375,
        [(0, 69), (2.66, 72), (3.66, 74), (4, 71), (6.66, 67), (7, 68)],
        "wood",
        0.082,
        0.23,
    )
    phrase(6, 0.375, [(0, 67), (1, 72), (2.67, 76), (3, 79)], "reed", 0.069, -0.27)
    # A little silence before the reveal.
    for i, n in enumerate([55, 54, 53]):
        note(8.06 + i * 0.25, n, 0.10, 0.26, "wood")
    phrase(9.02, 0.16, [(0, 64), (1, 67), (2, 72), (3, 76)], "bell", 0.052)
    for k, n in enumerate([52, 55, 60, 64, 69]):
        note(10.49 + k * 0.06, n, 0.052, 1.41, "keys", 0.2)
    bar(11, 0.5, [41, 48, 45, 48], [57, 60, 64, 67], 0.64)
    bar(13, 0.5, [38, 45, 43, 47], [53, 57, 60, 64], 0.76)
    phrase(
        11,
        0.5,
        [
            (0, 76),
            (1, 72),
            (2.66, 69),
            (3, 72),
            (3.65, 76),
            (4, 77),
            (6, 74),
            (6.65, 71),
            (7, 67),
        ],
        "bell",
        0.057,
    )
    # Mock spy riff with a muted chromatic bass.
    for i, n in enumerate([40, 40, 43, 46, 45, 43, 42, 41, 40, 40, 43, 46]):
        a = 15.28 + i * 0.211
        note(a, n, 0.19, 0.202, "bass")
        if i % 2:
            brush(a, 0.088)
        if i % 4 == 0:
            kick(a)
    for i, n in enumerate([59, 65, 68, 71]):
        note(15.7 + 0.013 * i, n, 0.086, 0.36, "reed", 0.14)
    for i in range(16):
        t = clock(0.106)
        place(
            music,
            17.74 + 0.042 * i,
            noise(t, 350, 4900) * env(t, 0.0009, 0.03) * np.exp(-27 * t),
            0.02 + i * 0.008,
            (-1) ** i * 0.19,
        )
    for i, n in enumerate([76, 77, 79, 80, 83, 84, 86, 88]):
        note(18.41 + i * 0.067, n, 0.048, 0.3, "wood", -0.29 + i * 0.08)
    for i, n in enumerate([53, 52, 51, 50, 45]):
        note(20.64 + i * 0.14, n, 0.101, 0.41, "reed", -0.14)
    note(21.86, 36, 0.12, 0.43, "bass")
    bar(22.7, 0.405, [36, 43, 45, 47], [52, 57, 62, 67])
    phrase(
        22.7,
        0.405,
        [
            (0, 72),
            (0.65, 76),
            (1, 81),
            (1.66, 79),
            (2.66, 76),
            (3, 79),
            (3.66, 83),
            (4, 84),
        ],
        "bell",
        0.093,
    )
    for j, n in enumerate([36, 52, 55, 60, 64, 69, 74]):
        note(24.34 + j * 0.007, n, 0.084, 0.63, "keys", -0.27 + j * 0.08)
    note(24.77, 72, 0.084, 0.22, "wood")


def swoosh(start, d, gain, lo=250, hi=3200, pan=0):
    t = clock(d)
    u = t / d
    x = noise(t, lo, hi) * s(np.pi * u) ** 2
    place(fx, start, x, gain, pan)


def bloop(a, f, g, d=0.142, pan=0):
    t = clock(d)
    p = sweep(t, 0.65 * f, f, f * 1.26)
    place(
        fx,
        a,
        (s(p) + 0.23 * s(p * 2)) * env(t, 0.004, 0.03) * np.exp(-5.1 * t / d),
        g,
        pan,
    )


def spring(start, d, f0, f1, power=0.16):
    t = clock(d)
    u = t / d
    p = sweep(t, f0, f1, f1 * 0.92, f1 * 1.1, f1) + 2.2 * s(tau * u * 4) * (1 - u)
    x = (
        (s(p) + 0.37 * s(2 * p) + 0.15 * s(3 * p))
        * env(t, 0.004, 0.047)
        * np.exp(-1.86 * u)
    )
    place(fx, start, x, power)


def sparkle(a, pan=0.19):
    for i, n in enumerate([96, 103, 108]):
        note(a + 0.049 * i, n, 0.048, 0.63, "bell", pan, fx)


def quack(at, d=0.26, base=538, g=0.17, pan=0):
    t = clock(d)
    u = t / d
    p = sweep(t, *np.array([0.67, 1.07, 1.04, 0.94, 0.77, 0.71]) * base) + 0.057 * s(
        tau * 47 * t
    )
    bark = np.tanh(2.6 * (s(p) + 0.64 * s(2 * p) + 0.19 * s(3 * p)))
    rasp = signal.sosfilt(
        signal.butter(2, [740, 3450], fs=SR, btype="bandpass", output="sos"), bark
    )
    x = (
        (rasp + 0.35 * s(p) + 0.15 * noise(t, 1150, 4000))
        * env(t, 0.015, 0.081)
        * (1 + 0.075 * s(tau * 58 * t))
    )
    place(vox, at, norm(x), g, pan)


# Formant synthesis, not samples. Characters speak in pitched nonsense syllables.
def syllable(at, d, f0, f1, vowel, g, pan):
    t = clock(d)
    u = t / d
    formants = {
        "a": [850, 1350, 2630],
        "i": [330, 2310, 3040],
        "o": [510, 925, 2440],
        "u": [365, 808, 2300],
        "e": [545, 2050, 2800],
        "m": [275, 1050, 1870],
    }
    pitch = np.interp(
        u, [0, 0.2, 0.6, 1], [f0 * 0.91, f0, 0.48 * (f0 + f1) * 1.1, f1]
    ) * (1 + 0.012 * s(36 * t))
    phase = tau * np.cumsum(pitch) / SR
    x = np.zeros(len(t))
    for k in range(1, 17):
        freq = pitch * k
        amp = 0.37 / k**1.42
        for formant, width, level in zip(
            formants[vowel], [149, 202, 297], [0.61, 0.3, 0.119]
        ):
            amp += level * np.exp(
                -0.5 * ((freq - formant * (1.15 if pan < 0 else 1)) / width) ** 2
            )
        x += s(phase * k) * amp
    x = x + noise(t, 820, 4600) * (0.07 + 0.34 * np.exp(-115 * t))
    place(
        vox, at, norm(x) * env(t, 0.019, 0.042) * (0.88 + 0.12 * s(np.pi * u)), g, pan
    )


def line(start, seq, high=False, g=0.188):
    for offset, span, f0, f1, v in seq:
        syllable(start + offset, span, f0, f1, v, g, -0.2 if high else 0.18)


def voices():
    line(2.42, [(0, 0.27, 286, 430, "m")], True, 0.127)
    line(2.65, [(0, 0.29, 175, 240, "m")], False, 0.146)
    line(
        3.27,
        [
            (0, 0.15, 379, 482, "a"),
            (0.16, 0.18, 460, 370, "i"),
            (0.35, 0.14, 396, 358, "o"),
            (0.54, 0.24, 420, 530, "a"),
            (0.8, 0.12, 435, 455, "i"),
            (0.94, 0.28, 480, 316, "o"),
        ],
        True,
    )
    line(
        4.67,
        [
            (0, 0.19, 220, 340, "e"),
            (0.19, 0.2, 332, 264, "o"),
            (0.42, 0.125, 212, 191, "m"),
            (0.58, 0.197, 264, 228, "a"),
            (0.8, 0.28, 262, 320, "a"),
            (1.085, 0.16, 227, 163, "o"),
        ],
    )
    line(
        6.26,
        [
            (0, 0.127, 232, 284, "u"),
            (0.136, 0.22, 285, 247, "o"),
            (0.4, 0.13, 258, 283, "a"),
            (0.58, 0.162, 210, 231, "m"),
            (0.77, 0.31, 235, 414, "a"),
        ],
        g=0.164,
    )
    quack(7.68, 0.22, 415, 0.159)
    line(7.98, [(0, 0.15, 290, 527, "i")], True, 0.143)
    line(8.02, [(0, 0.184, 179, 308, "o")], False, 0.123)
    quack(9.59, 0.257, 573, 0.224)
    quack(9.94, 0.298, 469, 0.214)
    line(
        11.13,
        [
            (0, 0.25, 355, 481, "o"),
            (0.25, 0.33, 474, 381, "u"),
            (0.68, 0.127, 401, 380, "m"),
            (0.815, 0.225, 440, 397, "a"),
            (1.06, 0.12, 355, 347, "i"),
            (1.22, 0.274, 409, 313, "e"),
        ],
        True,
        0.179,
    )
    quack(11.91, 0.191, 538, 0.097)
    line(
        13.13,
        [
            (0, 0.235, 236, 319, "e"),
            (0.247, 0.154, 278, 257, "i"),
            (0.52, 0.179, 232, 248, "e"),
            (0.784, 0.19, 254, 286, "u"),
            (0.978, 0.234, 279, 194, "a"),
        ],
        g=0.17,
    )
    quack(14.32, 0.186, 610, 0.131)
    line(14.55, [(0, 0.145, 337, 447, "a"), (0.164, 0.16, 430, 344, "a")], True, 0.118)
    line(16.82, [(0, 0.46, 203, 307, "m")], False, 0.17)
    quack(17.91, 0.303, 358, 0.189)
    line(18.5, [(0, 0.465, 296, 554, "o")], True, 0.133)
    line(18.63, [(0, 0.51, 186, 367, "o")], False, 0.132)
    line(
        20.94,
        [
            (0, 0.19, 219, 362, "a"),
            (0.211, 0.143, 311, 288, "m"),
            (0.36, 0.237, 333, 409, "i"),
            (0.625, 0.17, 354, 319, "o"),
            (0.816, 0.154, 340, 315, "o"),
            (1, 0.234, 342, 360, "a"),
            (1.25, 0.337, 343, 164, "a"),
        ],
        False,
        0.207,
    )
    quack(24.28, 0.25, 546, 0.21, 0.17)
    quack(24.62, 0.23, 429, 0.225, 0.21)


def foley():
    sparkle(0.274)
    sparkle(0.69, -0.21)
    swoosh(1.33, 0.24, 0.21)
    for i, pan in enumerate([-0.25, 0.25]):
        a = 1.986 + 0.109 * i
        swoosh(a - 0.107, 0.154, 0.14, 410, 2600, pan)
        bloop(a, 400 + i * 117, 0.186, 0.12, pan)
    for a in [2.26, 8.17]:
        for j, k in enumerate([83, 95, 101]):
            note(a + j * 0.009, k, 0.047, 0.39, "bell", -0.1, fx)
    swoosh(3.12, 0.17, 0.155)
    swoosh(4.5, 0.18, 0.16)
    spring(5.96, 0.622, 176, 425, 0.124)
    t = clock(0.573)
    place(fx, 7.095, noise(t, 230, 1740) * np.linspace(0.025, 0.192, len(t)), 1)
    spring(7.885, 0.53, 490, 131)
    swoosh(8.934, 0.334, 0.14)
    bloop(9.158, 528, 0.22, 0.21)
    sparkle(10.3)
    spring(13.18, 0.298, 273, 663, 0.139)
    bloop(13.85, 372, 0.24, 0.213)
    swoosh(15.357, 0.33, 0.23, 1200, 8200)
    t = clock(0.084)
    place(
        fx,
        15.711,
        (noise(t, 500, 9800) + s(tau * t * 2080) * 0.43) * np.exp(-61 * t),
        0.304,
    )
    sparkle(15.82)
    swoosh(16.46, 0.263, 0.194)
    t = clock(0.71)
    for i in range(2):
        place(
            fx,
            16.78 + i * 0.43,
            s(tau * t * (63 + 27 * np.exp(-40 * t)))
            * env(t, 0.003, 0.02)
            * np.exp(-11 * t),
            0.192,
        )
    spring(18.368, 0.434, 238, 683, 0.182)
    t = clock(0.9)
    place(
        fx,
        18.48,
        s(sweep(t, 927, 1340, 1750, 1830, 1350, 544)) * env(t, 0.109, 0.137),
        0.063,
        0.09,
    )
    swoosh(19.127, 0.305, 0.25, 440, 2800)
    # Splash body, high-frequency spray and individual bubbles.
    t = clock(1.18)
    water = (
        noise(t, 80, 900) * 0.76
        + noise(t, 800, 7620) * 0.62
        + noise(t, 6000, 15000) * 0.27
    )
    place(fx, 19.43, water * env(t, 0.012, 0.2) * np.exp(-4.9 * t), 0.85)
    place(fx, 19.43, s(sweep(t, 109, 48, 35)) * np.exp(-15 * t), 0.302)
    for j in range(124):
        u = rng.random() ** 1.5
        bloop(
            19.456 + u * 0.88,
            rng.uniform(420, 3110),
            rng.uniform(0.021, 0.116) * (1 - u * 0.72),
            rng.uniform(0.04, 0.22),
            rng.uniform(-0.52, 0.68),
        )
    for j in [20.39, 20.54, 22.37, 22.59, 23.91]:
        bloop(j, rng.uniform(530, 1150), 0.146, 0.23, 0.32)
    swoosh(22.826, 0.267, 0.142, 770, 7720)
    bloop(23.125, 920, 0.128)
    sparkle(23.31, -0.27)


def mix():
    compose()
    voices()
    foley()
    t = clock(DURATION)
    # Reduce the score during dialogue; fade the final tail before the loop.
    duck = np.clip(
        signal.fftconvolve(
            np.max(abs(vox), axis=1), np.ones(10080) / 10080, mode="same"
        )
        * 6,
        0,
        0.49,
    )
    dry = music * (1 - duck[:, None]) * 0.84 + vox * 1.33 + fx * 0.94
    dry = signal.sosfilt(
        signal.butter(2, 40, fs=SR, btype="highpass", output="sos"), dry, axis=0
    )
    room = dry.copy()
    for i in range(2):
        q = clock(0.46)
        impulse = noise(q, 138, 5700) * np.exp(-14 * q)
        impulse[: round(0.014 * SR)] = 0
        impulse *= 0.116 / np.linalg.norm(impulse)
        room[:, i] += signal.fftconvolve(dry[:, i], impulse)[:N]
    room *= env(t, 0.012, 0.064)[:, None]
    master = 0.88 * np.tanh(room * 1.86)
    wavfile.write(C / "mix.wav", SR, np.round(master * 32767).astype("<i2"))


if __name__ == "__main__":
    mix()
