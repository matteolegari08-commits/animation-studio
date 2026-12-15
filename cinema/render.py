"""One renderer and one frame clock per job. Resume only a matching scene."""

from build import C, pack
from playwright.sync_api import sync_playwright
from PIL import Image
import argparse, base64, os, time, hashlib, re, json


def cache(width, html, gpu=False):
    key = hashlib.sha256(html.encode()).hexdigest()[:14]
    return C / f"frames-{width}-{key}{'-gpu' if gpu else ''}"


def check_frame(path, width):
    if not path.exists():
        return False
    try:
        with path.open("rb") as f:
            f.seek(-2, 2)
            if f.read() != b"\xff\xd9":
                return False
        with Image.open(path) as im:
            return im.format == "JPEG" and im.size == (width, round(width * 16 / 9))
    except (OSError, ValueError):
        return False


def run(
    width=1080,
    episode="ciambella",
    gpu=False,
    stills=None,
    start=0,
    end=None,
    library=None,
    preflight=False,
):
    if not 180 <= width <= 2160 or start < 0 or (end is not None and end <= start):
        raise ValueError("Invalid size or range")
    html = pack(False, episode, library)
    folder = C / "proof" / episode / f"{width}-{'gpu' if gpu else 'cpu'}" if stills or preflight else cache(width, html, gpu)
    folder.mkdir(exist_ok=True, parents=True)
    file = folder / "scene.html"
    file.write_text(html, encoding="utf-8")
    begin = time.monotonic()
    with sync_playwright() as pw:
        flags = ["--disable-dev-shm-usage", "--enable-unsafe-swiftshader"]
        if not gpu:
            flags += ["--use-gl=angle", "--use-angle=swiftshader"]
        browser = pw.chromium.launch(
            executable_path=os.getenv("CAE_BROWSER"), args=flags
        )
        page = browser.new_page(viewport={"width": 360, "height": 640})
        errors = []

        def error(m):
            print(str(m)[:400], flush=True)
            errors.append(str(m)[:400])

        page.on(
            "pageerror",
            lambda m: error(re.sub("data:text[^: ]+", "module", m.stack or str(m))),
        )
        page.on("console", lambda m: error(m.text) if m.type == "error" else None)
        page.goto(file.as_uri() + f"?w={width}&t=0")
        page.wait_for_function("window.readyCAE===true", timeout=90000)

        def frame(t, png=False):
            data = page.evaluate(
                "([t,png])=>renderAt(t).toDataURL(png?'image/png':'image/jpeg',.98).split(',')[1]",
                [t, png],
            )
            if errors or not data:
                raise RuntimeError(errors)
            return base64.b64decode(data)

        seconds = page.evaluate("DURATION")
        count = round(seconds * 30)
        if count <= 0 or abs(seconds * 30 - count) > 1.0e-6:
            raise ValueError("Use an integer number of frames")
        info = page.evaluate(
            """()=>{const r=studioFilm.renderer,gl=r.getContext();
        return {device:gl.getParameter(gl.getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL||gl.RENDERER),hdr:!!gl.getExtension('EXT_color_buffer_float')}}"""
        )
        info.update(browser=browser.version, fps=30, frames=count, width=width)
        meta = folder / "render.json"
        if meta.exists() and not stills and not preflight and json.loads(meta.read_text()) != info:
            raise RuntimeError(
                f"Renderer changed. Move the old frame directory: {folder}"
            )
        meta.write_text(json.dumps(info, indent=2))
        print(info, flush=True)
        if preflight:
            stills = sorted(set([0, seconds*.2, seconds*.5, seconds*.8, (count-1)/30]))
        if stills:
            samples = []
            for t in stills:
                sample_start = time.monotonic()
                (folder / f"{t:g}.png").write_bytes(frame(t, True))
                samples.append({"time": t, "seconds": time.monotonic()-sample_start})
                print(t, round(time.monotonic() - begin, 2), flush=True)
            if frame(stills[0], True) != (folder / f"{stills[0]:g}.png").read_bytes():
                raise RuntimeError("Non-deterministic seek")
            (folder / "samples.json").write_text(json.dumps(samples, indent=2))
            print("Seek OK")
        else:
            print(folder, count, flush=True)
            reused = generated = 0
            for i in range(start, min(count, count if end is None else end)):
                f = folder / f"{i:04d}.jpg"
                if check_frame(f, width):
                    reused += 1
                    continue
                f.with_suffix(".tmp").write_bytes(frame(i / 30))
                f.with_suffix(".tmp").replace(f)
                generated += 1
                if i % 10 == 0 or i == count - 1:
                    print(i, round(time.monotonic() - begin, 2), flush=True)
            (folder / "performance.json").write_text(json.dumps({"reused":reused,"generated":generated,"seconds":time.monotonic()-begin},indent=2))
        browser.close()
    print("Elapsed", round(time.monotonic() - begin, 3))
    return folder, count


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--width", type=int, default=1080)
    p.add_argument("--start", type=int, default=0)
    p.add_argument("--end", type=int)
    p.add_argument("--stills", type=float, nargs="+")
    p.add_argument("--gpu", action="store_true")
    p.add_argument("--episode", default="ciambella")
    p.add_argument("--library")
    p.add_argument("--preflight", action="store_true")
    run(**vars(p.parse_args()))
