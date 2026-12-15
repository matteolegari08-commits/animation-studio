"""Compare identical poses without changing final render defaults."""
import argparse, json, statistics, math
from render import run

def benchmark(episode, duration, width=1080):
    if not math.isfinite(duration) or duration <= 0:
        raise ValueError("Invalid duration")
    times = sorted(set(round((duration-1/30)*i/11*30)/30 for i in range(12)))
    result = {}
    for gpu in (False, True):
        mode = "gpu-requested" if gpu else "cpu"
        try:
            folder, count = run(width=width, episode=episode, gpu=gpu, stills=times)
            samples = json.loads((folder/"samples.json").read_text())
            result[mode] = {"median_seconds":statistics.median(s["seconds"] for s in samples),
                            "renderer":json.loads((folder/"render.json").read_text()),
                            "proof":str(folder)}
        except Exception as exc:
            result[mode] = {"error":str(exc)}
    print(json.dumps(result, indent=2))
    return result

if __name__ == "__main__":
    p=argparse.ArgumentParser()
    p.add_argument("episode")
    p.add_argument("--duration",type=float,required=True)
    p.add_argument("--width",type=int,default=1080)
    benchmark(**vars(p.parse_args()))
