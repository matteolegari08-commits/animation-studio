# Choose Your Prison

35 seconds, 30 fps. From cinema/ run

```sh
python episodes/prison-mix.py /path/to/Liam-Prison.mp3
python -c "from build import pack;open('prison.html','w').write(pack('episodes/prison.wav','prison'))"
```

Use the original 36.32 s recording delivered separately. No speech request is made by the script. The eight edits in prison-mix.py and the English cues in prison.js refer to this take. Keep the final WAV local.

The offline HTML is the scene player. For deterministic capture use renderAt(i/30) for i = 0…1049 at 1080 × 1920 and the generated stereo WAV. The production encode uses master.master with zero-padded four-digit JPEG names. No network assets are needed during playback.

Sections start at frames 0, 120, 360, 600 and 870. The final comparison uses three live camera views. The sound design is generated locally with a fixed seed. The urban, mansion and orbital effects can be adjusted independently in the mix script.
