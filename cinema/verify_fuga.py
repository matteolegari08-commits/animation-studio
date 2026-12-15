"""Offline regression check for the V20 standalone player.
Usage: python verify_fuga.py path/to/Fuga-al-sale.html [path/to/frames-1080-...]
"""
import base64
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

html = Path(sys.argv[1]).resolve()
frames = Path(sys.argv[2]) if len(sys.argv) > 2 else None
blocked, errors = [], []

def check_network(route):
    if route.request.url.startswith(('http:', 'https:')):
        blocked.append(route.request.url[:160])
        route.abort()
    else:
        route.continue_()

with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path=os.getenv('CAE_BROWSER'),
        args=['--disable-dev-shm-usage', '--enable-unsafe-swiftshader',
              '--use-gl=angle', '--use-angle=swiftshader'])
    ctx = browser.new_context(offline=True)
    page = ctx.new_page()
    page.route('**/*', check_network)
    page.on('pageerror', lambda e: errors.append(str(e)[:150]))
    page.on('console', lambda e: errors.append(e.text[:150]) if e.type == 'error' else None)
    page.goto(html.as_uri() + '?w=1080')
    page.wait_for_function('window.readyCAE===true')
    page.wait_for_function('document.querySelector("audio").readyState>=2')
    state = page.evaluate("""() => {
      const wheels = [];
      studioFilm.scene.traverse(o => { if (o.name.startsWith("wheel")) wheels.push(o.name) });
      return [Object.keys(CAE_GLB), wheels.length, DURATION, document.querySelector("audio").duration]
    }""")
    print('GLB / wheels / picture / audio', state)
    assert state == [['kenney-police-v1'], 4, 25, 25]
    samples = {}
    for i in [0, 63, 104, 144, 223, 56, 363, 482, 515, 622, 677, 713, 749, 63]:
        raw = page.evaluate("i=>renderAt(i/30).toDataURL('image/jpeg',.98).split(',')[1]", i)
        data = base64.b64decode(raw)
        if i in samples:
            assert data == samples[i], 'Non-repeatable seek'
        samples[i] = data
        if frames:
            assert data == (frames / f'{i:04d}.jpg').read_bytes(), f'Mismatch at {i}'
    page.keyboard.press('Space')
    page.wait_for_function('document.querySelector("audio").currentTime>.42')
    page.keyboard.press('Space')
    assert page.evaluate('document.querySelector("audio").paused')
    print(len(samples), 'unique samples, play/pause OK, comparison:', bool(frames))
    print('External requests:', blocked, 'Errors:', errors)
    assert not errors and not blocked
    browser.close()
