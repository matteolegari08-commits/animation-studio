# Whatiffly 003 · Everyone Has a Death Timer

40 s · 30 fps · 1080 × 1920 · 29 shots

Run from the cinema directory with the existing Studio environment. Use the second authorized Liam take (15.68 s, original timing) as a local input. No speech request is made by the mixer.

```sh
python episodes/score003.py /private/path/liam-take-2.mp3
python render.py --episode whatiffly003 --width 360 --preflight
python produce.py whatiffly003 --width 1080
```

The measured production used WebKitGTK software WebGL for frame generation because the local Chromium executable was missing. The standard Studio master and offline HTML packer were used. The benchmark lists the measured run separately from the commands above.

Use the gallery for silent review. Check 0.63 s for the curb, 2.16 s for the wrist, 3.8 s for the first transfer, 16 s for the target, 26.63 s for the dead end, 32.3 s for the counter-grip and 36 s for the final balance. The displayed year counters are rounded to whole years. The short countdown after impact is shown in seconds.

Registration has been applied on this branch. The three IDs are in the episode manifest. No need to rerun registration. Keep the paid take, mixed WAV, offline HTML and final video out of version control.
