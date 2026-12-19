# Death Star steel experiment

30 s at 30 fps. From cinema/ in the existing Animation Studio environment, with the original 28.32 s Liam take supplied separately and kept outside Git

    python episodes/steel-mix.py ../Steel-Liam.mp3
    python render.py --episode steel --width 360 --preflight
    python produce.py steel --width 1080

The standard browser path uses Chromium. The delivered cloud render uses Studio pack, Three.js and the same stage with Mesa EGL readback. The offline HTML includes the WAV and the city GLB. Keep renders and the original recording out of the repository.

## Assets

Kenney City Kit Suburban building-type-b, CC0, https://kenney.nl/assets/city-kit-suburban . The episode reads positions, normals and indices from that specific bundled model and applies the film palette. The other city view uses the street and vehicle factories adapted from cinema/choose-your-prison. Earth and stars are adapted from cinema/how-fast-is-santa. One procedural station, an animated steel cube, the mill, pyramid and launch vehicle use Studio primitives. The city footprints are schematic. The 100 tiles represent equal volume shares, not a physical sectional area. The pyramid age is a timeline comparison only. The last two shots illustrate future transport and construction.

## Model

160 km assumed diameter. Volume 4π(80 km)³/3. Steel occupies 1% at 7850 kg/m³. All quantities are metric. Cube edges are cube roots of volumes. The model rounds annual output up from 1.849 billion tonnes in 2025 to 2 billion tonnes. Time includes steel supply only. No efficiency losses, transport or assembly.

https://worldsteel.org/data/world-steel-in-figures/world-steel-in-figures-2026/
