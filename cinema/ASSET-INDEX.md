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

## Kenney batch 95 (CC0)
- kenney-furniture-kit-bathroomcabinet-v1 — Bathroomcabinet Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-bathroomcabinetdrawer-v1 — Bathroomcabinetdrawer Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-bathroommirror-v1 — Bathroommirror Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-bathroomsink-v1 — Bathroomsink Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-bathroomsinksquare-v1 — Bathroomsinksquare Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-bathtub-v1 — Bathtub Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-bear-v1 — Bear Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-bedbunk-v1 — Bedbunk Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-beddouble-v1 — Beddouble Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-bedsingle-v1 — Bedsingle Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-bench-v1 — Bench Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-benchcushion-v1 — Benchcushion Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-benchcushionlow-v1 — Benchcushionlow Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-bookcaseclosed-v1 — Bookcaseclosed Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-bookcasecloseddoors-v1 — Bookcasecloseddoors Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-bookcaseclosedwide-v1 — Bookcaseclosedwide Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-bookcaseopen-v1 — Bookcaseopen Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-bookcaseopenlow-v1 — Bookcaseopenlow Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-books-v1 — Books Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-cabinetbed-v1 — Cabinetbed Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-cabinetbeddrawer-v1 — Cabinetbeddrawer Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-cabinetbeddrawertable-v1 — Cabinetbeddrawertable Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-cabinettelevision-v1 — Cabinettelevision Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-cabinettelevisiondoors-v1 — Cabinettelevisiondoors Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-cardboardboxclosed-v1 — Cardboardboxclosed Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-cardboardboxopen-v1 — Cardboardboxopen Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-ceilingfan-v1 — Ceilingfan Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-chair-v1 — Chair Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-chaircushion-v1 — Chaircushion Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-chairdesk-v1 — Chairdesk Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-chairmoderncushion-v1 — Chairmoderncushion Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-chairmodernframecushion-v1 — Chairmodernframecushion Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-chairrounded-v1 — Chairrounded Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-coatrack-v1 — Coatrack Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-coatrackstanding-v1 — Coatrackstanding Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-computerkeyboard-v1 — Computerkeyboard Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-computermouse-v1 — Computermouse Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-computerscreen-v1 — Computerscreen Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-desk-v1 — Desk Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-deskcorner-v1 — Deskcorner Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-doorway-v1 — Doorway Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-doorwayfront-v1 — Doorwayfront Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-doorwayopen-v1 — Doorwayopen Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-dryer-v1 — Dryer Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-floorcorner-v1 — Floorcorner Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-floorcornerround-v1 — Floorcornerround Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-floorfull-v1 — Floorfull Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-floorhalf-v1 — Floorhalf Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-hoodlarge-v1 — Hoodlarge Kenney — https://kenney.nl/assets/furniture-kit
- kenney-furniture-kit-hoodmodern-v1 — Hoodmodern Kenney — https://kenney.nl/assets/furniture-kit
- kenney-nature-kit-bed-v1 — Bed Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-bed-floor-v1 — Bed Floor Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-bridge-center-stone-v1 — Bridge Center Stone Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-bridge-center-stoneround-v1 — Bridge Center Stoneround Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-bridge-center-wood-v1 — Bridge Center Wood Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-bridge-center-woodround-v1 — Bridge Center Woodround Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-bridge-side-stone-v1 — Bridge Side Stone Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-bridge-side-stoneround-v1 — Bridge Side Stoneround Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-bridge-side-wood-v1 — Bridge Side Wood Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-bridge-side-woodround-v1 — Bridge Side Woodround Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-bridge-stone-v1 — Bridge Stone Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-bridge-stonenarrow-v1 — Bridge Stonenarrow Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-bridge-stoneround-v1 — Bridge Stoneround Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-bridge-stoneroundnarrow-v1 — Bridge Stoneroundnarrow Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-bridge-wood-v1 — Bridge Wood Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-bridge-woodnarrow-v1 — Bridge Woodnarrow Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-bridge-woodround-v1 — Bridge Woodround Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-bridge-woodroundnarrow-v1 — Bridge Woodroundnarrow Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cactus-short-v1 — Cactus Short Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-campfire-bricks-v1 — Campfire Bricks Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-campfire-logs-v1 — Campfire Logs Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-campfire-planks-v1 — Campfire Planks Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-campfire-stones-v1 — Campfire Stones Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-canoe-v1 — Canoe Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-canoe-paddle-v1 — Canoe Paddle Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-blockcave-rock-v1 — Cliff Blockcave Rock Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-blockcave-stone-v1 — Cliff Blockcave Stone Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-blockdiagonal-rock-v1 — Cliff Blockdiagonal Rock Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-blockdiagonal-stone-v1 — Cliff Blockdiagonal Stone Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-blockhalf-rock-v1 — Cliff Blockhalf Rock Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-blockhalf-stone-v1 — Cliff Blockhalf Stone Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-blockquarter-rock-v1 — Cliff Blockquarter Rock Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-blockquarter-stone-v1 — Cliff Blockquarter Stone Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-blockslopehalfwalls-rock-v1 — Cliff Blockslopehalfwalls Rock Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-blockslopehalfwalls-stone-v1 — Cliff Blockslopehalfwalls Stone Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-blockslopewalls-rock-v1 — Cliff Blockslopewalls Rock Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-blockslopewalls-stone-v1 — Cliff Blockslopewalls Stone Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-blockslope-rock-v1 — Cliff Blockslope Rock Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-blockslope-stone-v1 — Cliff Blockslope Stone Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-block-rock-v1 — Cliff Block Rock Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-block-stone-v1 — Cliff Block Stone Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-cave-rock-v1 — Cliff Cave Rock Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-cave-stone-v1 — Cliff Cave Stone Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-cornerinnerlarge-rock-v1 — Cliff Cornerinnerlarge Rock Kenney — https://kenney.nl/assets/nature-kit
- kenney-nature-kit-cliff-cornerinnerlarge-stone-v1 — Cliff Cornerinnerlarge Stone Kenney — https://kenney.nl/assets/nature-kit

## Kenney City Kit Suburban 2.0 (CC0)
[Preview](suburban.html) · [Manifest](IMPORT-SUBURBAN.json) · building-type-a = kenney-house-v1
- kenney-city-kit-suburban-building-type-b-v1 — Casa B · Suburban
- kenney-city-kit-suburban-building-type-c-v1 — Casa C · Suburban
- kenney-city-kit-suburban-building-type-d-v1 — Casa D · Suburban
- kenney-city-kit-suburban-building-type-e-v1 — Casa E · Suburban
- kenney-city-kit-suburban-building-type-f-v1 — Casa F · Suburban
- kenney-city-kit-suburban-building-type-g-v1 — Casa G · Suburban
- kenney-city-kit-suburban-building-type-h-v1 — Casa H · Suburban
- kenney-city-kit-suburban-building-type-i-v1 — Casa I · Suburban
- kenney-city-kit-suburban-building-type-j-v1 — Casa J · Suburban
- kenney-city-kit-suburban-building-type-k-v1 — Casa K · Suburban
- kenney-city-kit-suburban-building-type-l-v1 — Casa L · Suburban
- kenney-city-kit-suburban-building-type-m-v1 — Casa M · Suburban
- kenney-city-kit-suburban-building-type-n-v1 — Casa N · Suburban
- kenney-city-kit-suburban-building-type-o-v1 — Casa O · Suburban
- kenney-city-kit-suburban-building-type-p-v1 — Casa P · Suburban
- kenney-city-kit-suburban-building-type-q-v1 — Casa Q · Suburban
- kenney-city-kit-suburban-building-type-r-v1 — Casa R · Suburban
- kenney-city-kit-suburban-building-type-s-v1 — Casa S · Suburban
- kenney-city-kit-suburban-building-type-t-v1 — Casa T · Suburban
- kenney-city-kit-suburban-building-type-u-v1 — Casa U · Suburban
- kenney-city-kit-suburban-driveway-long-v1 — Vialetto lungo · Suburban
- kenney-city-kit-suburban-driveway-short-v1 — Vialetto corto · Suburban
- kenney-city-kit-suburban-fence-1x2-v1 — Recinzione 1x2 · Suburban
- kenney-city-kit-suburban-fence-1x3-v1 — Recinzione 1x3 · Suburban
- kenney-city-kit-suburban-fence-1x4-v1 — Recinzione 1x4 · Suburban
- kenney-city-kit-suburban-fence-2x2-v1 — Recinzione 2x2 · Suburban
- kenney-city-kit-suburban-fence-2x3-v1 — Recinzione 2x3 · Suburban
- kenney-city-kit-suburban-fence-3x2-v1 — Recinzione 3x2 · Suburban
- kenney-city-kit-suburban-fence-3x3-v1 — Recinzione 3x3 · Suburban
- kenney-city-kit-suburban-fence-low-v1 — Recinzione bassa · Suburban
- kenney-city-kit-suburban-fence-v1 — Recinzione · Suburban
- kenney-city-kit-suburban-path-long-v1 — Sentiero lungo · Suburban
- kenney-city-kit-suburban-path-short-v1 — Sentiero corto · Suburban
- kenney-city-kit-suburban-path-stones-long-v1 — Sentiero in pietra lungo · Suburban
- kenney-city-kit-suburban-path-stones-messy-v1 — Sentiero in pietra irregolare · Suburban
- kenney-city-kit-suburban-path-stones-short-v1 — Sentiero in pietra corto · Suburban
- kenney-city-kit-suburban-planter-v1 — Fioriera · Suburban
- kenney-city-kit-suburban-tree-large-v1 — Albero grande · Suburban
- kenney-city-kit-suburban-tree-small-v1 — Albero piccolo · Suburban
