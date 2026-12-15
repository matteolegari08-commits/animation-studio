"""CLI for a single Short or a queue. Sequential jobs keep memory bounded."""

import shutil, time, json, re, argparse
from build import pack, C
from render import run
from master import master


def produce(episode, width=1080, library=None, gpu=False, only_html=False, preflight=False):
    if not re.fullmatch("[a-zA-Z0-9_-]+", episode):
        raise ValueError("Invalid episode identifier")
    out = C / "outputs" / episode
    out.mkdir(exist_ok=True, parents=True)
    started = time.monotonic()
    wav = C / "episodes" / (episode + ".wav")
    if not wav.exists() and episode == "ciambella":
        from score import mix

        mix()
        wav = C / "mix.wav"
    if not wav.exists():
        raise FileNotFoundError(f"Provide a matching PCM soundtrack at {wav}")
    html = out / "preview.html"
    html.write_text(pack(wav, episode, library), encoding="utf-8")
    print(html, flush=True)
    if only_html:
        return
    if preflight:
        run(episode=episode, width=360, gpu=gpu, library=library, preflight=True)
    then = time.monotonic()
    folder, count = run(episode=episode, width=width, gpu=gpu, library=library)
    rendered = time.monotonic()
    movie = out / f"{episode}-{width}.mp4"
    report = master(folder, wav, movie, count, width)
    ended = time.monotonic()
    report.update(
        render=json.loads((folder / "render.json").read_text()),
        cache=folder.name,
        seconds=dict(
            build=then - started,
            render_including_cache=rendered - then,
            master_and_test=ended - rendered,
            total=ended - started,
        ),
    )
    movie.with_suffix(".json").write_text(json.dumps(report, indent=2))
    print(movie, report["seconds"])


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("episodes", nargs="*", default=["ciambella"])
    p.add_argument("--width", type=int, default=1080)
    p.add_argument("--library")
    p.add_argument("--gpu", action="store_true")
    p.add_argument("--only-html", action="store_true")
    p.add_argument("--preflight", action="store_true")
    args = p.parse_args()
    if args.width % 18 or not 180 <= args.width <= 2160:
        p.error("Width must be a multiple of 18 in [180,2160]")
    if not args.only_html:
        for tool in ["ffmpeg", "ffprobe"]:
            if not shutil.which(tool):
                p.error(f"{tool} is missing from PATH")
    for ep in args.episodes:
        produce(ep, args.width, args.library, args.gpu, only_html=args.only_html, preflight=args.preflight)
