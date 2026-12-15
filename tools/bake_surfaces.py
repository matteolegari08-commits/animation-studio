"""Generate periodic PBR material data for Production 13. No remote dependencies."""

from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image

ROOT = Path(__file__).resolve().parents[1] / "assets/pbr"
N = 512
y, x = np.mgrid[0:N, 0:N] / N
tau = np.pi * 2


def noise(rng, sigma):
    n = gaussian_filter(rng.normal(size=(N, N)), sigma, mode="wrap")
    return n / np.std(n)


def seam(q):
    return abs((q + 0.5) % 1 - 0.5)


def tile(name, seed):
    rng = np.random.default_rng(seed)
    macro, med, fine, grain = (noise(rng, s) for s in (43, 11, 2, 0.56))
    field = 0.49 * macro + 0.39 * med + 0.25 * fine + 0.12 * grain
    if name == "wood":
        grain1 = noise(rng, (0.76, 16))
        grain2 = noise(rng, (2.75, 41))
        row = (y * 5).astype(int)
        gap = np.minimum(seam(y * 5), seam(x + row * 0.43) * 5)
        edge = 1 - np.clip(gap * 57, 0, 1)
        knots = 0
        warp = 0
        for a, b in [(0.18, 0.31), (0.72, 0.875), (0.52, 0.105), (0.89, 0.46)]:
            dx = (x - a + 0.5) % 1 - 0.5
            dy = (y - b + 0.5) % 1 - 0.5
            radius = (dx / 0.134) ** 2 + (dy / 0.045) ** 2
            knots += np.exp(-radius * 7)
            warp += 1.36 * dy * np.exp(-radius)
        phase = (y + 0.002 * macro + 0.001 * med + warp) * 34 * tau
        lines = (
            0.41 * grain1
            + 0.48 * grain2
            + 0.17 * np.sin(phase)
            + 0.26 * np.cos(phase * 3)
        )
        v = (
            lines * 0.143
            + 0.07 * macro
            + 0.015 * grain
            + 0.07 * np.cos(3 * row)
            - 0.43 * edge
            - 0.34 * knots
        )
        color = [180, 112, 68]
        z = 0.14 * grain1 + 0.11 * lines - 0.72 * edge - 0.19 * knots
        gloss = 0.53 + 0.051 * lines + 0.21 * edge
    elif name == "brick":
        yy = y * 8 + 0.014 * fine + 0.008 * grain
        row = np.floor(yy).astype(int) % 8
        xx = x * 4 + 0.5 * row + 0.008 * fine
        col = np.floor(xx).astype(int) % 4
        gap = np.minimum(seam(yy), 2 * seam(xx))
        lift = np.clip((gap - 0.039) / 0.056, 0, 1)
        lift = lift * lift * (3 - 2 * lift)
        variation = rng.uniform(-0.135, 0.135, size=(8, 4))[row, col]
        color = (
            np.array([189, 173, 146])
            + (np.array([174, 79, 49]) - np.array([189, 173, 146])) * lift[..., None]
        )
        v = 0.08 * field + 0.032 * grain + variation * lift
        z = lift * 1.25 + 0.102 * fine + 0.045 * grain + 0.15 * med
        gloss = 0.86 + v * 0.27
    elif name == "stone":
        plate = (
            x * 3 + y * 2 + 0.16 * macro + 0.041 * med + 0.012 * fine + 0.004 * grain
        )
        vein = np.exp(-seam(plate) * 36)
        color = [179, 174, 166]
        v = 0.072 * field + 0.004 * grain + 0.029 * fine - 0.22 * vein
        z = 0.19 * field - 0.09 * vein
        gloss = 0.38 + v * 0.53
    elif name == "asphalt":
        bits = noise(rng, 1.05)
        color = [68, 69, 76]
        v = 0.12 * field + 0.127 * grain + 0.22 * np.maximum(bits - 1, 0)
        z = 0.14 * bits + 0.118 * grain + 0.12 * field
        gloss = 0.854 - 0.053 * grain - 0.024 * bits
    elif name == "plaster":
        color = [244, 238, 222]
        v = 0.019 * field + 0.017 * grain + 0.011 * fine
        z = 0.052 * grain + 0.085 * fine + 0.167 * med
        gloss = 0.9 + 0.025 * grain
    else:
        pits = np.clip((-noise(rng, 1.34) - 1.96) * 0.9, 0, 1)
        color = [160, 158, 150]
        v = 0.084 * field + 0.022 * grain - 0.32 * pits
        z = 0.049 * grain + 0.094 * fine + 0.29 * med - 0.31 * pits
        gloss = 0.798 + 0.053 * field + 0.068 * pits
    # Positive tangent Y points up. The row coordinate increases downwards.
    dx = (np.roll(z, -1, 1) - np.roll(z, 1, 1)) * 0.5
    dy = (np.roll(z, -1, 0) - np.roll(z, 1, 0)) * 0.5
    normal = np.stack([-dx, dy, np.ones_like(z)], axis=-1)
    normal /= np.linalg.norm(normal, axis=-1, keepdims=True)
    return dict(
        color=np.asarray(color) * (1 + v[..., None]),
        normal=(normal + 1) * 127.5,
        roughness=255 * gloss,
    )


if __name__ == "__main__":
    for i, name in enumerate(
        ["wood", "concrete", "brick", "plaster", "stone", "asphalt"]
    ):
        dest = ROOT / name
        dest.mkdir(exist_ok=True, parents=True)
        for channel, array in tile(name, 769 + i).items():
            data = np.uint8(np.rint(np.clip(array, 0, 255)))
            im = Image.fromarray(data)
            im.save(
                dest / (channel + ".jpg"),
                quality=92 if channel == "normal" else 88,
                subsampling=0,
                optimize=True,
            )
