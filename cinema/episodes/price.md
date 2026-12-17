# Everyone Has a Price Tag

25 s • 30 fps • 15 camera setups • 9:16

From cinema, use the existing Animation Studio environment. The original, untrimmed Liam-Price.mp3 take belongs in private storage. The mix script reads that exact take and writes episodes/price.wav. A different recording requires revised time ranges.

```sh
python episodes/price-mix.py /path/to/Liam-Price.mp3
python render.py --episode price --width 360 --preflight
python produce.py price --width 1080
```

The auction portrait is rendered by the episode during preload. All geometry, captions and camera keys live in price.js. The film uses the original Studio rig and procedural motion. The Studio browser path can differ from the cloud Mesa render in fonts, shadow filtering and shader precision. Space or click toggles playback in the offline HTML. Keep audio, rendered HTML and movies out of Git.
