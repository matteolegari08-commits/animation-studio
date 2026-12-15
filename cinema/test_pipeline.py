"""Small end-to-end job. Use a disposable character, no storage access."""

import json, tempfile
from pathlib import Path
from scipy.io import wavfile
import numpy as np
from render import run
from master import master
from build import pack

with tempfile.TemporaryDirectory() as work:
    tmp = Path(work)
    cast = tmp / "cast.json"
    cast.write_text(
        json.dumps(
            {
                "version": 1,
                "characters": [
                    {"name": "Prova", "id": "sample", "style": {"cap": "#b33355"}}
                ],
            }
        )
    )
    source = pack(False, "prova", cast)
    cast.write_text(cast.read_text().replace("b33355", "3a5ab5"))
    if source == pack(False, "prova", cast):
        raise RuntimeError("Stale character cache")
    folder, count = run(180, episode="prova", library=cast)
    wav = tmp / "test.wav"
    t = np.arange(48000) / 48000
    wavfile.write(
        wav, 48000, (4500 * np.sin(2 * np.pi * (380 * t + 310 * t * t))).astype("<i2")
    )
    master(folder, wav, tmp / "test.mp4", count, 180)
    run(180, stills=[0, 0.4, 0.75], episode="prova", library=cast)
