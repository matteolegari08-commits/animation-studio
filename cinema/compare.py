"""Re-render equal timestamps in two *trusted* offline film bundles on the same host."""

from playwright.sync_api import sync_playwright
from pathlib import Path
import argparse, os, json, statistics, time


def compare(reference, candidate, width=1080, samples=12):
    records = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=os.getenv("CAE_BROWSER"),
            args=[
                "--disable-dev-shm-usage",
                "--enable-unsafe-swiftshader",
                "--use-gl=angle",
                "--use-angle=swiftshader",
            ],
        )

        def open_page(file):
            page = browser.new_page(viewport={"width": 360, "height": 640})
            page.goto(Path(file).resolve().as_uri() + f"?w={width}&t=0")
            page.wait_for_function("window.readyCAE===true", timeout=90000)
            return page

        pages = [open_page(f) for f in [reference, candidate]]
        duration = min(p.evaluate("DURATION") for p in pages)
        call = "t=>renderAt(t).toDataURL('image/jpeg',.98).split(',')[1]"
        for p in pages:
            if p.evaluate("renderAt(0).width") != width:
                raise ValueError("Different resolutions")
            p.evaluate(call, 0.2)
        for i in range(samples):
            t = round((i + 0.5) * duration * 30 / samples) / 30
            seconds = [0.0, 0.0]
            for j in ([1, 0] if i % 2 else [0, 1]):
                start = time.perf_counter()
                data = pages[j].evaluate(call, t)
                seconds[j] = round(time.perf_counter() - start, 5)
                if len(data) < 5000:
                    raise ValueError("Empty image")
            records.append([round(t, 4)] + seconds)
            print(records[-1], flush=True)
        version = browser.version
        browser.close()
    ref, film = ([r[i] for r in records] for i in [1, 2])
    return dict(
        browser=version,
        width=width,
        backend="SwiftShader",
        columns=["time", "reference_s", "candidate_s"],
        samples=records,
        mean_seconds=list(map(statistics.mean, [ref, film])),
        median_seconds=list(map(statistics.median, [ref, film])),
        change_percent=round(100 * (sum(film) / sum(ref) - 1), 2),
    )


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("reference", type=Path)
    p.add_argument("candidate", type=Path)
    p.add_argument("--width", type=int, default=1080)
    p.add_argument("--samples", type=int, default=12)
    args = p.parse_args()
    if args.samples < 2:
        p.error("Need at least two samples")
    results = compare(**vars(args))
    Path("comparison.json").write_text(json.dumps(results, indent=2))
    print(results)
