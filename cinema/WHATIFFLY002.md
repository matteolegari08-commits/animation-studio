# Whatiffly 002 · Your Shadow Is Alive

Forty seconds at 30 fps. The episode uses the Stage API with 27 shots. Resources are pending approval. Do not register them or merge before review.

## Reproduce from cinema

1. Check the existing Studio environment and SECURITY.md. Run `python voice.py episodes/whatiffly002.json whatiffly002` for the text count. No network or paid call is needed.
2. Run `python score002.py` for the 48 kHz stereo mix. The included guide uses the FFmpeg flite filter. For approved dialogue place one isolated line per file in episodes/private-002/00.wav through 10.wav in script order. Keep all audio private. The mixer uses time stretching for the slots and a separate treatment for the shadow.
3. Run `python render.py --episode whatiffly002 --width 360 --preflight`, then `python produce.py whatiffly002 --width 1080`. Use `python offline002.py outputs/whatiffly002/whatiffly002-1080.mp4` to package both the film and interactive scene. The native002 directory documents the alternate MP4 export used for the review copy.

## Candidate resources in umbra.js

| Proposed ID | Factory | Controls |
| --- | --- | --- |
| whatiffly-walker-v1 | walker | Jake wardrobe options, stride, phase, run, dance, pull, reach, cross, panic, grab |
| independent-shadow-v1 | independentShadow | Independent phase, angle, rise, trapped, blink, actor pose |
| shadow-lift-v1 | liftRig | Attach the actor to body, then drive rise from 0 to 1, angle in radians and stretch |
| day-night-v1 | dayNight | Pass scene, key, rim, hemi, dusk and night to tick |

The sole shared change exposes existing joint handles on the diner return value. The seated animation and default poses are unchanged. The production panels need their usual registration and live checks after approval. No generated audio, renders, API keys or new package installations are part of this branch.
