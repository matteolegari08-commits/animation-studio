# Compact resource index — V20
Read only the relevant group and its factory documentation. IDs are stable.
- Characters: stickman, duck (cast.js), probe-pip-v1, angler-v1 (abyss.js; SOS.md).
- Food/interior: donut, saucer, cup, cafe (bakery.js).
- Underwater: lure-v1, reef-v1 (abyss.js; SOS.md).
- Effects: parasol, splash (effects.js).
- Terrain: terrain-{plain,hills,dunes,mountains,snow,island}.
- Nature: object-{tree,pine,palm,cactus,rock,bush,grass}; scatter- uses the same suffixes.
- Architecture: arch-{house,room,building,wall,floor,road}.
- Materials: material-{wood,stone,sand,snow,concrete,metal,glass,fabric,grass,brick,plaster,asphalt}.
- Custom: custom-pedestal-v1.
Base factory options: library.js and relevant sets module. New resources: update this index and resource-extensions.js together. Never read every episode or packed HTML merely to discover assets.

- Imported vehicles: kenney-race-v1 (Kenney CC0; imported.js). Await film.preload() before setup, or preloadResources(['kenney-race-v1']). A live panel fetches the local asset file. The standalone player uses CAE_GLB for embedded models. See offline test below.

## Additional CC0 GLB vehicles
`kenney-police-v1`, `kenney-truck-v1`, `kenney-race-future-v1`, `kenney-debris-tire-v1`. Source: https://kenney.nl/assets/car-kit. Preload before setup. Use literal IDs in episode source for offline packing.

## Fuga al sale • fuga.js
- Characters: `gino-turbo-v1` (option `cop`, tick controls fear, look, turn, blink, boost, talk), `salt-shaker-v1` (jump and salt crystals).
- Environment: `neon-viaduct-v1` (motion along +Z, tick accepts time, distance, carX, carZ, flash).
- Offline packed rendering of `kenney-police-v1` tested with this episode. No rigged import tested.

## Whatiffly 001 • firstdate.js
- Seated characters `whatiffly-jake-v1` (option chef for the pastry cameo) and `whatiffly-mia-v1`. Forward +Z. tick(seconds, {dropY, yaw, tilt, nod, lean, roll, gaze, down, blink, raise, doubt, smile, open, round, sweat, gesture, flail, kick}). Rotations in radians.
- `whatiffly-chair-v1` (option fragile for taped joints). tick(seconds,{strain, broken, age}) returns seat drop in scene units. Both controls 0–1, age in seconds since fracture.
- `whatiffly-trattoria-v1` city dining room, camera faces -Z. `whatiffly-dinner-v1` dinner for two with candle, tumblers and plates. tick(seconds,{shake,jump}) takes shake amplitude and elapsed seconds from impact.

### Whatiffly character variants
Jake and Mia accept options skinTone, hairColor, shirtColor, pantsColor, eyeColor (CSS hex colors), scale (0.5–2). Existing defaults preserved. Seated rig; no standing/walking support yet. Reuse these factories rather than duplicating geometry.

- death-timer-v1 (hourglass.js): Death Timer. Local +Z. tick(seconds,{value,color}) accepts years or a formatted countdown.

- dusk-junction-v1 (dusk.js): Incrocio al tramonto con vicolo. Crossing at origin. Alley on x=8 from z=5.3 to 13.

- metro-taxi-v1 (dusk.js): Taxi urbano. 4.52 units long. Forward +X.
