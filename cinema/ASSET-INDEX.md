# Compact resource index — V20
Read only the relevant group and its factory documentation. IDs are stable.

## Motion (not model IDs)
- [UAL](UAL.md) lists the 43 clip IDs for Stickman. Use them in actions[].clip, never as resource types.
- [Motion guide](MOTION.md) covers ensemble.js, blending, planted feet, coordinated contacts and the JSON example. Compare in [motions.html](motions.html). The 297 imported models remain in imported.js.
- [Blue Hour](episodes/blue-hour.js) demonstrates a custom Downtown scene. The gallery manifest is independent of this example.

## Resources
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

## Quaternius Downtown City MegaKit Standard (CC0)
[Preview](downtown.html) · [Manifest](IMPORT-DOWNTOWN.json). Shared PNGs in imported-assets/downtown/. Preload literal IDs before setup for offline packing.
- quaternius-downtown-brick-90angle-l-v1 — Mattoni — Brick 90Angle L · Downtown
- quaternius-downtown-brick-90angle-r-v1 — Mattoni — Brick 90Angle R · Downtown
- quaternius-downtown-brick-bottomtrim-v1 — Mattoni — Brick Bottom Trim · Downtown
- quaternius-downtown-brick-column-redbricks-v1 — Mattoni — Brick Column Red Bricks · Downtown
- quaternius-downtown-brick-column-small-v1 — Mattoni — Brick Column Small · Downtown
- quaternius-downtown-brick-column-trimbricks-v1 — Mattoni — Brick Column Trim Bricks · Downtown
- quaternius-downtown-brick-cornercolumn-bottom-v1 — Mattoni — Brick Corner Column Bottom · Downtown
- quaternius-downtown-brick-cornercolumn-cap-v1 — Mattoni — Brick Corner Column Cap · Downtown
- quaternius-downtown-brick-cornercolumn-capshort-v1 — Mattoni — Brick Corner Column Cap Short · Downtown
- quaternius-downtown-brick-cornercolumn-center-v1 — Mattoni — Brick Corner Column Center · Downtown
- quaternius-downtown-brick-cornercolumn-center-half-v1 — Mattoni — Brick Corner Column Center Half · Downtown
- quaternius-downtown-brick-cornercolumn-top-v1 — Mattoni — Brick Corner Column Top · Downtown
- quaternius-downtown-brick-corner-plain-v1 — Mattoni — Brick Corner Plain · Downtown
- quaternius-downtown-brick-halfcolumn-bottom-v1 — Mattoni — Brick Half Column Bottom · Downtown
- quaternius-downtown-brick-halfcolumn-center-v1 — Mattoni — Brick Half Column Center · Downtown
- quaternius-downtown-brick-halfcolumn-top-v1 — Mattoni — Brick Half Column Top · Downtown
- quaternius-downtown-brick-halftrim-v1 — Mattoni — Brick Half Trim · Downtown
- quaternius-downtown-brick-inset-v1 — Mattoni — Brick Inset · Downtown
- quaternius-downtown-brick-inset-window-v1 — Mattoni — Brick Inset Window · Downtown
- quaternius-downtown-brick-inset-window-curved-v1 — Mattoni — Brick Inset Window Curved · Downtown
- quaternius-downtown-brick-inset-window-curved-small-v1 — Mattoni — Brick Inset Window Curved Small · Downtown
- quaternius-downtown-brick-interiorwall-1-v1 — Mattoni — Brick Interior Wall 1 · Downtown
- quaternius-downtown-brick-interiorwall-3-v1 — Mattoni — Brick Interior Wall 3 · Downtown
- quaternius-downtown-brick-interiorwall-4-v1 — Mattoni — Brick Interior Wall 4 · Downtown
- quaternius-downtown-brick-ornament-horizontal-v1 — Mattoni — Brick Ornament Horizontal · Downtown
- quaternius-downtown-brick-plain-1-v1 — Mattoni — Brick Plain 1 · Downtown
- quaternius-downtown-brick-plain-3-v1 — Mattoni — Brick Plain 3 · Downtown
- quaternius-downtown-brick-plain-3-nowear-v1 — Mattoni — Brick Plain 3 no Wear · Downtown
- quaternius-downtown-brick-plain-4-v1 — Mattoni — Brick Plain 4 · Downtown
- quaternius-downtown-brick-redwhite-doublewindow-v1 — Mattoni — Brick Red White Double Window · Downtown
- quaternius-downtown-brick-toptrim-v1 — Mattoni — Brick Top Trim · Downtown
- quaternius-downtown-brick-toptrim-90angle-l-v1 — Mattoni — Brick Top Trim 90Angle L · Downtown
- quaternius-downtown-brick-toptrim-90angle-r-v1 — Mattoni — Brick Top Trim 90Angle R · Downtown
- quaternius-downtown-brick-toptrim-corner-v1 — Mattoni — Brick Top Trim Corner · Downtown
- quaternius-downtown-brick-window-curveddouble-v1 — Mattoni — Brick Window Curved Double · Downtown
- quaternius-downtown-brick-window-square-single-v1 — Mattoni — Brick Window Square Single · Downtown
- quaternius-downtown-brick-window-trim-v1 — Mattoni — Brick Window Trim · Downtown
- quaternius-downtown-brick-window-trim-single-v1 — Mattoni — Brick Window Trim Single · Downtown
- quaternius-downtown-building-large-2-v1 — Edifici — Building Large 2 · Downtown
- quaternius-downtown-building-medium-2-001-v1 — Edifici — Building Medium 2 001 · Downtown
- quaternius-downtown-building-small-1-v1 — Edifici — Building Small 1 · Downtown
- quaternius-downtown-cornice-brick-90angle-l-v1 — Cornici — Cornice Brick 90Angle L · Downtown
- quaternius-downtown-cornice-brick-90angle-r-v1 — Cornici — Cornice Brick 90Angle R · Downtown
- quaternius-downtown-cornice-brick-center-v1 — Cornici — Cornice Brick Center · Downtown
- quaternius-downtown-cornice-brick-l-v1 — Cornici — Cornice Brick L · Downtown
- quaternius-downtown-cornice-brick-r-v1 — Cornici — Cornice Brick R · Downtown
- quaternius-downtown-cornice-metal-90angle-l-v1 — Cornici — Cornice Metal 90Angle L · Downtown
- quaternius-downtown-cornice-metal-90angle-r-v1 — Cornici — Cornice Metal 90Angle R · Downtown
- quaternius-downtown-cornice-metal-center-v1 — Cornici — Cornice Metal Center · Downtown
- quaternius-downtown-cornice-metal-l-v1 — Cornici — Cornice Metal L · Downtown
- quaternius-downtown-cornice-metal-r-v1 — Cornici — Cornice Metal R · Downtown
- quaternius-downtown-cornice-trim-90angle-l-v1 — Cornici — Cornice Trim 90Angle L · Downtown
- quaternius-downtown-cornice-trim-90angle-r-v1 — Cornici — Cornice Trim 90Angle R · Downtown
- quaternius-downtown-cornice-trim-center-v1 — Cornici — Cornice Trim Center · Downtown
- quaternius-downtown-cornice-trim-l-v1 — Cornici — Cornice Trim L · Downtown
- quaternius-downtown-cornice-trim-r-v1 — Cornici — Cornice Trim R · Downtown
- quaternius-downtown-decal-arrowforwardleft-v1 — Segnaletica — Decal Arrow Forward Left · Downtown
- quaternius-downtown-decal-arrowforwardright-v1 — Segnaletica — Decal Arrow Forward Right · Downtown
- quaternius-downtown-decal-arrowstraight-v1 — Segnaletica — Decal Arrow Straight · Downtown
- quaternius-downtown-decal-arrowturnleft-v1 — Segnaletica — Decal Arrow Turn Left · Downtown
- quaternius-downtown-decal-arrowturnright-v1 — Segnaletica — Decal Arrow Turn Right · Downtown
- quaternius-downtown-decal-bikelane-v1 — Segnaletica — Decal Bikelane · Downtown
- quaternius-downtown-decal-brokenline-straight-v1 — Segnaletica — Decal Broken Line Straight · Downtown
- quaternius-downtown-decal-crosswalk-v1 — Segnaletica — Decal Crosswalk · Downtown
- quaternius-downtown-decal-crosswalk-wide-v1 — Segnaletica — Decal Crosswalk Wide · Downtown
- quaternius-downtown-decal-curve-2lane-stripe-v1 — Segnaletica — Decal Curve 2Lane Stripe · Downtown
- quaternius-downtown-decal-curve-4laneshort-v1 — Segnaletica — Decal Curve 4Lane Short · Downtown
- quaternius-downtown-decal-curve-4laneshort-doubleyellow-v1 — Segnaletica — Decal Curve 4Lane Short Double Yellow · Downtown
- quaternius-downtown-decal-curve-4laneshort-stripe-v1 — Segnaletica — Decal Curve 4Lane Short Stripe · Downtown
- quaternius-downtown-decal-doubleyellow-straight-v1 — Segnaletica — Decal Double Yellow Straight · Downtown
- quaternius-downtown-decal-only-v1 — Segnaletica — Decal Only · Downtown
- quaternius-downtown-decal-slow-v1 — Segnaletica — Decal Slow · Downtown
- quaternius-downtown-decal-stop-v1 — Segnaletica — Decal Stop · Downtown
- quaternius-downtown-doorframe-metal-single-v1 — Ingressi — Door Frame Metal Single · Downtown
- quaternius-downtown-doorframe-trim-v1 — Ingressi — Door Frame Trim · Downtown
- quaternius-downtown-doorframe-wooden-v1 — Ingressi — Door Frame Wooden · Downtown
- quaternius-downtown-door-1-v1 — Ingressi — Door 1 · Downtown
- quaternius-downtown-door-2-v1 — Ingressi — Door 2 · Downtown
- quaternius-downtown-door-3-v1 — Ingressi — Door 3 · Downtown
- quaternius-downtown-entrance-concrete-2x1-v1 — Ingressi — Entrance Concrete 2x1 · Downtown
- quaternius-downtown-entrance-concrete-2x2-v1 — Ingressi — Entrance Concrete 2x2 · Downtown
- quaternius-downtown-floor-2x2-v1 — Pavimenti — Floor 2x2 · Downtown
- quaternius-downtown-floor-4x4-v1 — Pavimenti — Floor 4x4 · Downtown
- quaternius-downtown-floor-inset-v1 — Pavimenti — Floor Inset · Downtown
- quaternius-downtown-metal-column-bottom-v1 — Facciate metalliche — Metal Column Bottom · Downtown
- quaternius-downtown-metal-column-center-v1 — Facciate metalliche — Metal Column Center · Downtown
- quaternius-downtown-metal-column-small-bottom-v1 — Facciate metalliche — Metal Column Small Bottom · Downtown
- quaternius-downtown-metal-column-small-center-v1 — Facciate metalliche — Metal Column Small Center · Downtown
- quaternius-downtown-metal-column-small-top-v1 — Facciate metalliche — Metal Column Small Top · Downtown
- quaternius-downtown-metal-column-top-v1 — Facciate metalliche — Metal Column Top · Downtown
- quaternius-downtown-metal-firstfloor-wall-v1 — Facciate metalliche — Metal First Floor Wall · Downtown
- quaternius-downtown-metal-firstfloor-wall-1-v1 — Facciate metalliche — Metal First Floor Wall 1 · Downtown
- quaternius-downtown-metal-firstfloor-window-v1 — Facciate metalliche — Metal First Floor Window · Downtown
- quaternius-downtown-metal-fullwindow-v1 — Facciate metalliche — Metal Full Window · Downtown
- quaternius-downtown-metal-plain-1-v1 — Facciate metalliche — Metal Plain 1 · Downtown
- quaternius-downtown-metal-plain-3-v1 — Facciate metalliche — Metal Plain 3 · Downtown
- quaternius-downtown-metal-window-v1 — Facciate metalliche — Metal Window · Downtown
- quaternius-downtown-metal-window-half-v1 — Facciate metalliche — Metal Window Half · Downtown
- quaternius-downtown-prop-acunit-v1 — Arredo urbano — Prop ACUnit · Downtown
- quaternius-downtown-prop-bollard-v1 — Arredo urbano — Prop Bollard · Downtown
- quaternius-downtown-prop-drain-v1 — Arredo urbano — Prop Drain · Downtown
- quaternius-downtown-prop-manholecover-v1 — Arredo urbano — Prop Manhole Cover · Downtown
- quaternius-downtown-prop-planter-single-v1 — Arredo urbano — Prop Planter Single · Downtown
- quaternius-downtown-roof-2x2-v1 — Tetti — Roof 2x2 · Downtown
- quaternius-downtown-roof-2x2-90angle-center-v1 — Tetti — Roof 2x2 90Angle Center · Downtown
- quaternius-downtown-roof-2x2-90angle-l-v1 — Tetti — Roof 2x2 90Angle L · Downtown
- quaternius-downtown-roof-2x2-90angle-r-v1 — Tetti — Roof 2x2 90Angle R · Downtown
- quaternius-downtown-roof-4x4-v1 — Tetti — Roof 4x4 · Downtown
- quaternius-downtown-roof-slatecornice-center-v1 — Tetti — Roof Slate Cornice Center · Downtown
- quaternius-downtown-roof-slatecornice-corner-v1 — Tetti — Roof Slate Cornice Corner · Downtown
- quaternius-downtown-roof-slatecornice-innercorner-v1 — Tetti — Roof Slate Cornice Inner Corner · Downtown
- quaternius-downtown-roof-slatecornice-window-1-v1 — Tetti — Roof Slate Cornice Window 1 · Downtown
- quaternius-downtown-roof-slate-center-v1 — Tetti — Roof Slate Center · Downtown
- quaternius-downtown-roof-slate-corner-v1 — Tetti — Roof Slate Corner · Downtown
- quaternius-downtown-roof-slate-innercorner-v1 — Tetti — Roof Slate Inner Corner · Downtown
- quaternius-downtown-roof-slate-window-1-v1 — Tetti — Roof Slate Window 1 · Downtown
- quaternius-downtown-sidewalk-corner-flat-3m-v1 — Marciapiedi — Sidewalk Corner Flat 3m · Downtown
- quaternius-downtown-sidewalk-corner-flat-3m-stripe-v1 — Marciapiedi — Sidewalk Corner Flat 3m Stripe · Downtown
- quaternius-downtown-sidewalk-corner-round-3m-v1 — Marciapiedi — Sidewalk Corner Round 3m · Downtown
- quaternius-downtown-sidewalk-corner-round-3m-stripe-v1 — Marciapiedi — Sidewalk Corner Round 3m Stripe · Downtown
- quaternius-downtown-sidewalk-nocurb-3m-v1 — Marciapiedi — Sidewalk No Curb 3m · Downtown
- quaternius-downtown-sidewalk-planter-v1 — Marciapiedi — Sidewalk Planter · Downtown
- quaternius-downtown-sidewalk-straight-3m-v1 — Marciapiedi — Sidewalk Straight 3m · Downtown
- quaternius-downtown-sidewalk-straight-3m-stripe-v1 — Marciapiedi — Sidewalk Straight 3m Stripe · Downtown
- quaternius-downtown-stairs-entrance-concrete-v1 — Scale — Stairs Entrance Concrete · Downtown
- quaternius-downtown-stairs-rails-metal-v1 — Scale — Stairs Rails Metal · Downtown
- quaternius-downtown-stairs-rails-metal-straight-1-v1 — Scale — Stairs Rails Metal Straight 1 · Downtown
- quaternius-downtown-stairs-rails-metal-straight-2-v1 — Scale — Stairs Rails Metal Straight 2 · Downtown
- quaternius-downtown-street-2lane-v1 — Strade — Street 2Lane · Downtown
- quaternius-downtown-street-2lane-nosidewalk-v1 — Strade — Street 2Lane no Sidewalk · Downtown
- quaternius-downtown-street-4lane-v1 — Strade — Street 4Lane · Downtown
- quaternius-downtown-street-4lane-nosidewalk-v1 — Strade — Street 4Lane no Sidewalk · Downtown
- quaternius-downtown-street-4wayintersection-v1 — Strade — Street 4Way Intersection · Downtown
- quaternius-downtown-street-asphalt-6x6-v1 — Strade — Street Asphalt 6x6 · Downtown
- quaternius-downtown-street-asphalt-9x9-v1 — Strade — Street Asphalt 9x9 · Downtown
- quaternius-downtown-street-asphalt-curve-2lane-v1 — Strade — Street Asphalt Curve 2Lane · Downtown
- quaternius-downtown-street-asphalt-curve-4lane-short-v1 — Strade — Street Asphalt Curve 4Lane Short · Downtown
- quaternius-downtown-street-curve-2lane-v1 — Strade — Street Curve 2Lane · Downtown
- quaternius-downtown-street-curve-2lane-curb-v1 — Strade — Street Curve 2Lane Curb · Downtown
- quaternius-downtown-street-curve-4laneshort-v1 — Strade — Street Curve 4Lane Short · Downtown
- quaternius-downtown-street-curve-4lane-short-curb-v1 — Strade — Street Curve 4Lane Short Curb · Downtown
- quaternius-downtown-street-tintersection-v1 — Strade — Street TIntersection · Downtown
- quaternius-downtown-trim-90angle-topcover-v1 — Finiture — Trim 90Angle Top Cover · Downtown
- quaternius-downtown-trim-column-bottom-v1 — Finiture — Trim Column Bottom · Downtown
- quaternius-downtown-trim-column-center-v1 — Finiture — Trim Column Center · Downtown
- quaternius-downtown-trim-column-top-v1 — Finiture — Trim Column Top · Downtown
- quaternius-downtown-trim-corner-v1 — Finiture — Trim Corner · Downtown
- quaternius-downtown-trim-firstfloor-wall-v1 — Finiture — Trim First Floor Wall · Downtown
- quaternius-downtown-trim-firstfloor-window-001-v1 — Finiture — Trim First Floor Window 001 · Downtown
- quaternius-downtown-trim-firstfloor-window-columns-v1 — Finiture — Trim First Floor Window Columns · Downtown
- quaternius-downtown-trim-plain-3-v1 — Finiture — Trim Plain 3 · Downtown
- quaternius-downtown-trim-wall-guard-v1 — Finiture — Trim Wall Guard · Downtown
- quaternius-downtown-trim-window-v1 — Finiture — Trim Window · Downtown

- cinematic-coupe-v1 (price-steps-assets.js): Coupé di lusso. Source price.js / steps.js (same car, registered once). Procedural, 4.97 units long, forward +Z, ground Y=0, options.color; wheels static.

- metropolitan-district-v1 (price-steps-assets.js): Quartiere metropolitano. Source price.js. Procedural facades, paved plaza and lamps; seed option, foreground at origin, camera faces -Z. No characters or car.

- football-pitches-miniature-v1 (price-steps-assets.js): Tre campi da calcio (diorama). Source steps.js. Three marked pitches with stands and lamps; miniature scale (original 9/358.4); ground Y=0, longitudinal axis +Z. Ground cropped to the diorama.

- aerial-city-miniature-v1 (price-steps-assets.js): Città in miniatura con fiume. Source steps.js. Procedural aerial city, river and bridges; fixed per-instance seed option; ground cropped to the diorama. Use overhead camera.

- stylized-earth-v1 (price-steps-assets.js): Terra con atmosfera. Source steps.js. Procedural stylized texture, radius 1, centre pivot; deterministic tick(seconds) rotates surface. No geographical accuracy claim.

- stylized-moon-v1 (price-steps-assets.js): Luna craterizzata. Source steps.js. Procedural craters, radius 1, centre pivot; deterministic tick(seconds) rotates surface. Scale separately from Earth.
