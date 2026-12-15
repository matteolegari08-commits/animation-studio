# Optional EP002 export on a headless Linux machine

Use the standard Studio render first. This fallback was used because the Chromium binary was absent. No installer is included. Only use an existing approved environment containing Node with @napi-rs/canvas, Mesa EGL desktop OpenGL compatibility, g++, FFmpeg and the Studio Python environment. Run only on trusted local Studio sources. The internal binary stream is a private pipe between the included producer and consumer, never a file import format.

From cinema, prepare the audio with `python score002.py`. Then from this directory run

```sh
python prep.py
bash compile
python verify.py
bash render 1080 0:1200
python master002.py
```

The adapter unpacks the local import map into temporary modules for Node, substitutes the draw step in a temporary copy of stage and streams the Three.js scene matrices, textures, materials, lights, camera and the Studio caption layer to EGL. It reuses the Studio lens finish shader. The lighting approximation lacks shadow maps and bump mapping. This is separate from the default WebGL implementation. No production module or panel is patched by this script.
