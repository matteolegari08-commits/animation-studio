# Every Step Doubles in Length

30 seconds, 900 frames at 30 fps. Use Animation Studio from cinema with the existing dependencies. Supply the original Liam-Steps.mp3 take privately. Other takes require different trims.

```sh
python episodes/steps-mix.py /path/to/Liam-Steps.mp3
python render.py --episode steps --width 360 --preflight
python produce.py steps --width 1080
```

The episode exports starts (zero-based start frame per step) and distance(n) (one-based step to English display value). The source of truth is the integer number of decimetres. Each step is measured independently. The final conversion uses a Julian light-year. The last thirty numbers advance every two frames until 60, which holds for the last second.

The lamp posts, street, football pitches, city, Earth, Moon, stars, clouds and HUD are built locally. The car is adapted from the earlier price episode. Scale changes are illustrative, especially the Earth and Moon diameters, the trajectory height and the visible gap. Hero and fly are two instances of the same unscaled Studio character for the street and orbital camera setups.

The normal browser workflow may differ in typography, lens precision and texture filtering from the headless Mesa render. Click or press Space in the offline HTML. Keep the paid voice, mixed audio and renders outside Git.
