import * as T from 'three';
// Catalog metadata only; model bytes are loaded on demand.
export const importedCatalog=Object.freeze([
  {
    "id": "kenney-race-v1",
    "label": "Auto da corsa",
    "category": "Veicoli GLB",
    "license": "CC0",
    "source": "https://kenney.nl/assets/car-kit"
  },
  {
    "id": "kenney-police-v1",
    "label": "Polizia",
    "category": "Veicoli GLB",
    "license": "CC0",
    "source": "https://kenney.nl/assets/car-kit"
  },
  {
    "id": "kenney-truck-v1",
    "label": "Camion",
    "category": "Veicoli GLB",
    "license": "CC0",
    "source": "https://kenney.nl/assets/car-kit"
  },
  {
    "id": "kenney-race-future-v1",
    "label": "Auto futuristica",
    "category": "Veicoli GLB",
    "license": "CC0",
    "source": "https://kenney.nl/assets/car-kit"
  },
  {
    "id": "kenney-debris-tire-v1",
    "label": "Pneumatico",
    "category": "Veicoli GLB",
    "license": "CC0",
    "source": "https://kenney.nl/assets/car-kit"
  },
  {
    "id": "kenney-oak-v1",
    "label": "Albero Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-cactus-v1",
    "label": "Cactus Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-house-v1",
    "label": "Casa Kenney",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-sofa-v1",
    "label": "Divano Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-bed-v1",
    "label": "Letto Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-bathroomcabinet-v1",
    "label": "Bathroomcabinet Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-bathroomcabinetdrawer-v1",
    "label": "Bathroomcabinetdrawer Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-bathroommirror-v1",
    "label": "Bathroommirror Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-bathroomsink-v1",
    "label": "Bathroomsink Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-bathroomsinksquare-v1",
    "label": "Bathroomsinksquare Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-bathtub-v1",
    "label": "Bathtub Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-bear-v1",
    "label": "Bear Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-bedbunk-v1",
    "label": "Bedbunk Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-beddouble-v1",
    "label": "Beddouble Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-bedsingle-v1",
    "label": "Bedsingle Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-bench-v1",
    "label": "Bench Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-benchcushion-v1",
    "label": "Benchcushion Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-benchcushionlow-v1",
    "label": "Benchcushionlow Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-bookcaseclosed-v1",
    "label": "Bookcaseclosed Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-bookcasecloseddoors-v1",
    "label": "Bookcasecloseddoors Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-bookcaseclosedwide-v1",
    "label": "Bookcaseclosedwide Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-bookcaseopen-v1",
    "label": "Bookcaseopen Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-bookcaseopenlow-v1",
    "label": "Bookcaseopenlow Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-books-v1",
    "label": "Books Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-cabinetbed-v1",
    "label": "Cabinetbed Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-cabinetbeddrawer-v1",
    "label": "Cabinetbeddrawer Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-cabinetbeddrawertable-v1",
    "label": "Cabinetbeddrawertable Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-cabinettelevision-v1",
    "label": "Cabinettelevision Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-cabinettelevisiondoors-v1",
    "label": "Cabinettelevisiondoors Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-cardboardboxclosed-v1",
    "label": "Cardboardboxclosed Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-cardboardboxopen-v1",
    "label": "Cardboardboxopen Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-ceilingfan-v1",
    "label": "Ceilingfan Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-chair-v1",
    "label": "Chair Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-chaircushion-v1",
    "label": "Chaircushion Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-chairdesk-v1",
    "label": "Chairdesk Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-chairmoderncushion-v1",
    "label": "Chairmoderncushion Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-chairmodernframecushion-v1",
    "label": "Chairmodernframecushion Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-chairrounded-v1",
    "label": "Chairrounded Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-coatrack-v1",
    "label": "Coatrack Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-coatrackstanding-v1",
    "label": "Coatrackstanding Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-computerkeyboard-v1",
    "label": "Computerkeyboard Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-computermouse-v1",
    "label": "Computermouse Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-computerscreen-v1",
    "label": "Computerscreen Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-desk-v1",
    "label": "Desk Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-deskcorner-v1",
    "label": "Deskcorner Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-doorway-v1",
    "label": "Doorway Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-doorwayfront-v1",
    "label": "Doorwayfront Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-doorwayopen-v1",
    "label": "Doorwayopen Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-dryer-v1",
    "label": "Dryer Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-floorcorner-v1",
    "label": "Floorcorner Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-floorcornerround-v1",
    "label": "Floorcornerround Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-floorfull-v1",
    "label": "Floorfull Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-floorhalf-v1",
    "label": "Floorhalf Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-hoodlarge-v1",
    "label": "Hoodlarge Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-furniture-kit-hoodmodern-v1",
    "label": "Hoodmodern Kenney",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/furniture-kit"
  },
  {
    "id": "kenney-nature-kit-bed-v1",
    "label": "Bed Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-bed-floor-v1",
    "label": "Bed Floor Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-bridge-center-stone-v1",
    "label": "Bridge Center Stone Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-bridge-center-stoneround-v1",
    "label": "Bridge Center Stoneround Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-bridge-center-wood-v1",
    "label": "Bridge Center Wood Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-bridge-center-woodround-v1",
    "label": "Bridge Center Woodround Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-bridge-side-stone-v1",
    "label": "Bridge Side Stone Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-bridge-side-stoneround-v1",
    "label": "Bridge Side Stoneround Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-bridge-side-wood-v1",
    "label": "Bridge Side Wood Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-bridge-side-woodround-v1",
    "label": "Bridge Side Woodround Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-bridge-stone-v1",
    "label": "Bridge Stone Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-bridge-stonenarrow-v1",
    "label": "Bridge Stonenarrow Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-bridge-stoneround-v1",
    "label": "Bridge Stoneround Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-bridge-stoneroundnarrow-v1",
    "label": "Bridge Stoneroundnarrow Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-bridge-wood-v1",
    "label": "Bridge Wood Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-bridge-woodnarrow-v1",
    "label": "Bridge Woodnarrow Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-bridge-woodround-v1",
    "label": "Bridge Woodround Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-bridge-woodroundnarrow-v1",
    "label": "Bridge Woodroundnarrow Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cactus-short-v1",
    "label": "Cactus Short Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-campfire-bricks-v1",
    "label": "Campfire Bricks Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-campfire-logs-v1",
    "label": "Campfire Logs Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-campfire-planks-v1",
    "label": "Campfire Planks Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-campfire-stones-v1",
    "label": "Campfire Stones Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-canoe-v1",
    "label": "Canoe Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-canoe-paddle-v1",
    "label": "Canoe Paddle Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-blockcave-rock-v1",
    "label": "Cliff Blockcave Rock Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-blockcave-stone-v1",
    "label": "Cliff Blockcave Stone Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-blockdiagonal-rock-v1",
    "label": "Cliff Blockdiagonal Rock Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-blockdiagonal-stone-v1",
    "label": "Cliff Blockdiagonal Stone Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-blockhalf-rock-v1",
    "label": "Cliff Blockhalf Rock Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-blockhalf-stone-v1",
    "label": "Cliff Blockhalf Stone Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-blockquarter-rock-v1",
    "label": "Cliff Blockquarter Rock Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-blockquarter-stone-v1",
    "label": "Cliff Blockquarter Stone Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-blockslopehalfwalls-rock-v1",
    "label": "Cliff Blockslopehalfwalls Rock Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-blockslopehalfwalls-stone-v1",
    "label": "Cliff Blockslopehalfwalls Stone Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-blockslopewalls-rock-v1",
    "label": "Cliff Blockslopewalls Rock Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-blockslopewalls-stone-v1",
    "label": "Cliff Blockslopewalls Stone Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-blockslope-rock-v1",
    "label": "Cliff Blockslope Rock Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-blockslope-stone-v1",
    "label": "Cliff Blockslope Stone Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-block-rock-v1",
    "label": "Cliff Block Rock Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-block-stone-v1",
    "label": "Cliff Block Stone Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-cave-rock-v1",
    "label": "Cliff Cave Rock Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-cave-stone-v1",
    "label": "Cliff Cave Stone Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-cornerinnerlarge-rock-v1",
    "label": "Cliff Cornerinnerlarge Rock Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-nature-kit-cliff-cornerinnerlarge-stone-v1",
    "label": "Cliff Cornerinnerlarge Stone Kenney",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/nature-kit"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-b-v1",
    "label": "Casa B · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-c-v1",
    "label": "Casa C · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-d-v1",
    "label": "Casa D · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-e-v1",
    "label": "Casa E · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-f-v1",
    "label": "Casa F · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-g-v1",
    "label": "Casa G · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-h-v1",
    "label": "Casa H · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-i-v1",
    "label": "Casa I · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-j-v1",
    "label": "Casa J · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-k-v1",
    "label": "Casa K · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-l-v1",
    "label": "Casa L · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-m-v1",
    "label": "Casa M · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-n-v1",
    "label": "Casa N · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-o-v1",
    "label": "Casa O · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-p-v1",
    "label": "Casa P · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-q-v1",
    "label": "Casa Q · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-r-v1",
    "label": "Casa R · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-s-v1",
    "label": "Casa S · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-t-v1",
    "label": "Casa T · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-building-type-u-v1",
    "label": "Casa U · Suburban",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-driveway-long-v1",
    "label": "Vialetto lungo · Suburban",
    "category": "Percorsi",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-driveway-short-v1",
    "label": "Vialetto corto · Suburban",
    "category": "Percorsi",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-fence-1x2-v1",
    "label": "Recinzione 1x2 · Suburban",
    "category": "Recinzioni",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-fence-1x3-v1",
    "label": "Recinzione 1x3 · Suburban",
    "category": "Recinzioni",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-fence-1x4-v1",
    "label": "Recinzione 1x4 · Suburban",
    "category": "Recinzioni",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-fence-2x2-v1",
    "label": "Recinzione 2x2 · Suburban",
    "category": "Recinzioni",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-fence-2x3-v1",
    "label": "Recinzione 2x3 · Suburban",
    "category": "Recinzioni",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-fence-3x2-v1",
    "label": "Recinzione 3x2 · Suburban",
    "category": "Recinzioni",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-fence-3x3-v1",
    "label": "Recinzione 3x3 · Suburban",
    "category": "Recinzioni",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-fence-low-v1",
    "label": "Recinzione bassa · Suburban",
    "category": "Recinzioni",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-fence-v1",
    "label": "Recinzione · Suburban",
    "category": "Recinzioni",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-path-long-v1",
    "label": "Sentiero lungo · Suburban",
    "category": "Percorsi",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-path-short-v1",
    "label": "Sentiero corto · Suburban",
    "category": "Percorsi",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-path-stones-long-v1",
    "label": "Sentiero in pietra lungo · Suburban",
    "category": "Percorsi",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-path-stones-messy-v1",
    "label": "Sentiero in pietra irregolare · Suburban",
    "category": "Percorsi",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-path-stones-short-v1",
    "label": "Sentiero in pietra corto · Suburban",
    "category": "Percorsi",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-planter-v1",
    "label": "Fioriera · Suburban",
    "category": "Arredamento",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-tree-large-v1",
    "label": "Albero grande · Suburban",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "kenney-city-kit-suburban-tree-small-v1",
    "label": "Albero piccolo · Suburban",
    "category": "Natura",
    "license": "CC0",
    "source": "https://kenney.nl/assets/city-kit-suburban"
  },
  {
    "id": "quaternius-downtown-brick-90angle-l-v1",
    "label": "Brick 90Angle L · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-90angle-r-v1",
    "label": "Brick 90Angle R · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-bottomtrim-v1",
    "label": "Brick Bottom Trim · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-column-redbricks-v1",
    "label": "Brick Column Red Bricks · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-column-small-v1",
    "label": "Brick Column Small · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-column-trimbricks-v1",
    "label": "Brick Column Trim Bricks · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-cornercolumn-bottom-v1",
    "label": "Brick Corner Column Bottom · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-cornercolumn-cap-v1",
    "label": "Brick Corner Column Cap · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-cornercolumn-capshort-v1",
    "label": "Brick Corner Column Cap Short · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-cornercolumn-center-v1",
    "label": "Brick Corner Column Center · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-cornercolumn-center-half-v1",
    "label": "Brick Corner Column Center Half · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-cornercolumn-top-v1",
    "label": "Brick Corner Column Top · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-corner-plain-v1",
    "label": "Brick Corner Plain · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-halfcolumn-bottom-v1",
    "label": "Brick Half Column Bottom · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-halfcolumn-center-v1",
    "label": "Brick Half Column Center · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-halfcolumn-top-v1",
    "label": "Brick Half Column Top · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-halftrim-v1",
    "label": "Brick Half Trim · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-inset-v1",
    "label": "Brick Inset · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-inset-window-v1",
    "label": "Brick Inset Window · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-inset-window-curved-v1",
    "label": "Brick Inset Window Curved · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-inset-window-curved-small-v1",
    "label": "Brick Inset Window Curved Small · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-interiorwall-1-v1",
    "label": "Brick Interior Wall 1 · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-interiorwall-3-v1",
    "label": "Brick Interior Wall 3 · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-interiorwall-4-v1",
    "label": "Brick Interior Wall 4 · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-ornament-horizontal-v1",
    "label": "Brick Ornament Horizontal · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-plain-1-v1",
    "label": "Brick Plain 1 · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-plain-3-v1",
    "label": "Brick Plain 3 · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-plain-3-nowear-v1",
    "label": "Brick Plain 3 no Wear · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-plain-4-v1",
    "label": "Brick Plain 4 · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-redwhite-doublewindow-v1",
    "label": "Brick Red White Double Window · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-toptrim-v1",
    "label": "Brick Top Trim · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-toptrim-90angle-l-v1",
    "label": "Brick Top Trim 90Angle L · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-toptrim-90angle-r-v1",
    "label": "Brick Top Trim 90Angle R · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-toptrim-corner-v1",
    "label": "Brick Top Trim Corner · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-window-curveddouble-v1",
    "label": "Brick Window Curved Double · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-window-square-single-v1",
    "label": "Brick Window Square Single · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-window-trim-v1",
    "label": "Brick Window Trim · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-brick-window-trim-single-v1",
    "label": "Brick Window Trim Single · Downtown",
    "category": "Mattoni",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-building-large-2-v1",
    "label": "Building Large 2 · Downtown",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-building-medium-2-001-v1",
    "label": "Building Medium 2 001 · Downtown",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-building-small-1-v1",
    "label": "Building Small 1 · Downtown",
    "category": "Edifici",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-cornice-brick-90angle-l-v1",
    "label": "Cornice Brick 90Angle L · Downtown",
    "category": "Cornici",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-cornice-brick-90angle-r-v1",
    "label": "Cornice Brick 90Angle R · Downtown",
    "category": "Cornici",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-cornice-brick-center-v1",
    "label": "Cornice Brick Center · Downtown",
    "category": "Cornici",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-cornice-brick-l-v1",
    "label": "Cornice Brick L · Downtown",
    "category": "Cornici",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-cornice-brick-r-v1",
    "label": "Cornice Brick R · Downtown",
    "category": "Cornici",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-cornice-metal-90angle-l-v1",
    "label": "Cornice Metal 90Angle L · Downtown",
    "category": "Cornici",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-cornice-metal-90angle-r-v1",
    "label": "Cornice Metal 90Angle R · Downtown",
    "category": "Cornici",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-cornice-metal-center-v1",
    "label": "Cornice Metal Center · Downtown",
    "category": "Cornici",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-cornice-metal-l-v1",
    "label": "Cornice Metal L · Downtown",
    "category": "Cornici",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-cornice-metal-r-v1",
    "label": "Cornice Metal R · Downtown",
    "category": "Cornici",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-cornice-trim-90angle-l-v1",
    "label": "Cornice Trim 90Angle L · Downtown",
    "category": "Cornici",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-cornice-trim-90angle-r-v1",
    "label": "Cornice Trim 90Angle R · Downtown",
    "category": "Cornici",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-cornice-trim-center-v1",
    "label": "Cornice Trim Center · Downtown",
    "category": "Cornici",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-cornice-trim-l-v1",
    "label": "Cornice Trim L · Downtown",
    "category": "Cornici",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-cornice-trim-r-v1",
    "label": "Cornice Trim R · Downtown",
    "category": "Cornici",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-decal-arrowforwardleft-v1",
    "label": "Decal Arrow Forward Left · Downtown",
    "category": "Segnaletica",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-decal-arrowforwardright-v1",
    "label": "Decal Arrow Forward Right · Downtown",
    "category": "Segnaletica",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-decal-arrowstraight-v1",
    "label": "Decal Arrow Straight · Downtown",
    "category": "Segnaletica",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-decal-arrowturnleft-v1",
    "label": "Decal Arrow Turn Left · Downtown",
    "category": "Segnaletica",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-decal-arrowturnright-v1",
    "label": "Decal Arrow Turn Right · Downtown",
    "category": "Segnaletica",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-decal-bikelane-v1",
    "label": "Decal Bikelane · Downtown",
    "category": "Segnaletica",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-decal-brokenline-straight-v1",
    "label": "Decal Broken Line Straight · Downtown",
    "category": "Segnaletica",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-decal-crosswalk-v1",
    "label": "Decal Crosswalk · Downtown",
    "category": "Segnaletica",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-decal-crosswalk-wide-v1",
    "label": "Decal Crosswalk Wide · Downtown",
    "category": "Segnaletica",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-decal-curve-2lane-stripe-v1",
    "label": "Decal Curve 2Lane Stripe · Downtown",
    "category": "Segnaletica",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-decal-curve-4laneshort-v1",
    "label": "Decal Curve 4Lane Short · Downtown",
    "category": "Segnaletica",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-decal-curve-4laneshort-doubleyellow-v1",
    "label": "Decal Curve 4Lane Short Double Yellow · Downtown",
    "category": "Segnaletica",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-decal-curve-4laneshort-stripe-v1",
    "label": "Decal Curve 4Lane Short Stripe · Downtown",
    "category": "Segnaletica",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-decal-doubleyellow-straight-v1",
    "label": "Decal Double Yellow Straight · Downtown",
    "category": "Segnaletica",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-decal-only-v1",
    "label": "Decal Only · Downtown",
    "category": "Segnaletica",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-decal-slow-v1",
    "label": "Decal Slow · Downtown",
    "category": "Segnaletica",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-decal-stop-v1",
    "label": "Decal Stop · Downtown",
    "category": "Segnaletica",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-doorframe-metal-single-v1",
    "label": "Door Frame Metal Single · Downtown",
    "category": "Ingressi",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-doorframe-trim-v1",
    "label": "Door Frame Trim · Downtown",
    "category": "Ingressi",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-doorframe-wooden-v1",
    "label": "Door Frame Wooden · Downtown",
    "category": "Ingressi",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-door-1-v1",
    "label": "Door 1 · Downtown",
    "category": "Ingressi",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-door-2-v1",
    "label": "Door 2 · Downtown",
    "category": "Ingressi",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-door-3-v1",
    "label": "Door 3 · Downtown",
    "category": "Ingressi",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-entrance-concrete-2x1-v1",
    "label": "Entrance Concrete 2x1 · Downtown",
    "category": "Ingressi",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-entrance-concrete-2x2-v1",
    "label": "Entrance Concrete 2x2 · Downtown",
    "category": "Ingressi",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-floor-2x2-v1",
    "label": "Floor 2x2 · Downtown",
    "category": "Pavimenti",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-floor-4x4-v1",
    "label": "Floor 4x4 · Downtown",
    "category": "Pavimenti",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-floor-inset-v1",
    "label": "Floor Inset · Downtown",
    "category": "Pavimenti",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-metal-column-bottom-v1",
    "label": "Metal Column Bottom · Downtown",
    "category": "Facciate metalliche",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-metal-column-center-v1",
    "label": "Metal Column Center · Downtown",
    "category": "Facciate metalliche",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-metal-column-small-bottom-v1",
    "label": "Metal Column Small Bottom · Downtown",
    "category": "Facciate metalliche",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-metal-column-small-center-v1",
    "label": "Metal Column Small Center · Downtown",
    "category": "Facciate metalliche",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-metal-column-small-top-v1",
    "label": "Metal Column Small Top · Downtown",
    "category": "Facciate metalliche",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-metal-column-top-v1",
    "label": "Metal Column Top · Downtown",
    "category": "Facciate metalliche",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-metal-firstfloor-wall-v1",
    "label": "Metal First Floor Wall · Downtown",
    "category": "Facciate metalliche",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-metal-firstfloor-wall-1-v1",
    "label": "Metal First Floor Wall 1 · Downtown",
    "category": "Facciate metalliche",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-metal-firstfloor-window-v1",
    "label": "Metal First Floor Window · Downtown",
    "category": "Facciate metalliche",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-metal-fullwindow-v1",
    "label": "Metal Full Window · Downtown",
    "category": "Facciate metalliche",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-metal-plain-1-v1",
    "label": "Metal Plain 1 · Downtown",
    "category": "Facciate metalliche",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-metal-plain-3-v1",
    "label": "Metal Plain 3 · Downtown",
    "category": "Facciate metalliche",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-metal-window-v1",
    "label": "Metal Window · Downtown",
    "category": "Facciate metalliche",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-metal-window-half-v1",
    "label": "Metal Window Half · Downtown",
    "category": "Facciate metalliche",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-prop-acunit-v1",
    "label": "Prop ACUnit · Downtown",
    "category": "Arredo urbano",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-prop-bollard-v1",
    "label": "Prop Bollard · Downtown",
    "category": "Arredo urbano",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-prop-drain-v1",
    "label": "Prop Drain · Downtown",
    "category": "Arredo urbano",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-prop-manholecover-v1",
    "label": "Prop Manhole Cover · Downtown",
    "category": "Arredo urbano",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-prop-planter-single-v1",
    "label": "Prop Planter Single · Downtown",
    "category": "Arredo urbano",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-roof-2x2-v1",
    "label": "Roof 2x2 · Downtown",
    "category": "Tetti",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-roof-2x2-90angle-center-v1",
    "label": "Roof 2x2 90Angle Center · Downtown",
    "category": "Tetti",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-roof-2x2-90angle-l-v1",
    "label": "Roof 2x2 90Angle L · Downtown",
    "category": "Tetti",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-roof-2x2-90angle-r-v1",
    "label": "Roof 2x2 90Angle R · Downtown",
    "category": "Tetti",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-roof-4x4-v1",
    "label": "Roof 4x4 · Downtown",
    "category": "Tetti",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-roof-slatecornice-center-v1",
    "label": "Roof Slate Cornice Center · Downtown",
    "category": "Tetti",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-roof-slatecornice-corner-v1",
    "label": "Roof Slate Cornice Corner · Downtown",
    "category": "Tetti",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-roof-slatecornice-innercorner-v1",
    "label": "Roof Slate Cornice Inner Corner · Downtown",
    "category": "Tetti",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-roof-slatecornice-window-1-v1",
    "label": "Roof Slate Cornice Window 1 · Downtown",
    "category": "Tetti",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-roof-slate-center-v1",
    "label": "Roof Slate Center · Downtown",
    "category": "Tetti",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-roof-slate-corner-v1",
    "label": "Roof Slate Corner · Downtown",
    "category": "Tetti",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-roof-slate-innercorner-v1",
    "label": "Roof Slate Inner Corner · Downtown",
    "category": "Tetti",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-roof-slate-window-1-v1",
    "label": "Roof Slate Window 1 · Downtown",
    "category": "Tetti",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-sidewalk-corner-flat-3m-v1",
    "label": "Sidewalk Corner Flat 3m · Downtown",
    "category": "Marciapiedi",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-sidewalk-corner-flat-3m-stripe-v1",
    "label": "Sidewalk Corner Flat 3m Stripe · Downtown",
    "category": "Marciapiedi",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-sidewalk-corner-round-3m-v1",
    "label": "Sidewalk Corner Round 3m · Downtown",
    "category": "Marciapiedi",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-sidewalk-corner-round-3m-stripe-v1",
    "label": "Sidewalk Corner Round 3m Stripe · Downtown",
    "category": "Marciapiedi",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-sidewalk-nocurb-3m-v1",
    "label": "Sidewalk No Curb 3m · Downtown",
    "category": "Marciapiedi",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-sidewalk-planter-v1",
    "label": "Sidewalk Planter · Downtown",
    "category": "Marciapiedi",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-sidewalk-straight-3m-v1",
    "label": "Sidewalk Straight 3m · Downtown",
    "category": "Marciapiedi",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-sidewalk-straight-3m-stripe-v1",
    "label": "Sidewalk Straight 3m Stripe · Downtown",
    "category": "Marciapiedi",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-stairs-entrance-concrete-v1",
    "label": "Stairs Entrance Concrete · Downtown",
    "category": "Scale",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-stairs-rails-metal-v1",
    "label": "Stairs Rails Metal · Downtown",
    "category": "Scale",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-stairs-rails-metal-straight-1-v1",
    "label": "Stairs Rails Metal Straight 1 · Downtown",
    "category": "Scale",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-stairs-rails-metal-straight-2-v1",
    "label": "Stairs Rails Metal Straight 2 · Downtown",
    "category": "Scale",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-street-2lane-v1",
    "label": "Street 2Lane · Downtown",
    "category": "Strade",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-street-2lane-nosidewalk-v1",
    "label": "Street 2Lane no Sidewalk · Downtown",
    "category": "Strade",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-street-4lane-v1",
    "label": "Street 4Lane · Downtown",
    "category": "Strade",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-street-4lane-nosidewalk-v1",
    "label": "Street 4Lane no Sidewalk · Downtown",
    "category": "Strade",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-street-4wayintersection-v1",
    "label": "Street 4Way Intersection · Downtown",
    "category": "Strade",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-street-asphalt-6x6-v1",
    "label": "Street Asphalt 6x6 · Downtown",
    "category": "Strade",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-street-asphalt-9x9-v1",
    "label": "Street Asphalt 9x9 · Downtown",
    "category": "Strade",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-street-asphalt-curve-2lane-v1",
    "label": "Street Asphalt Curve 2Lane · Downtown",
    "category": "Strade",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-street-asphalt-curve-4lane-short-v1",
    "label": "Street Asphalt Curve 4Lane Short · Downtown",
    "category": "Strade",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-street-curve-2lane-v1",
    "label": "Street Curve 2Lane · Downtown",
    "category": "Strade",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-street-curve-2lane-curb-v1",
    "label": "Street Curve 2Lane Curb · Downtown",
    "category": "Strade",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-street-curve-4laneshort-v1",
    "label": "Street Curve 4Lane Short · Downtown",
    "category": "Strade",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-street-curve-4lane-short-curb-v1",
    "label": "Street Curve 4Lane Short Curb · Downtown",
    "category": "Strade",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-street-tintersection-v1",
    "label": "Street TIntersection · Downtown",
    "category": "Strade",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-trim-90angle-topcover-v1",
    "label": "Trim 90Angle Top Cover · Downtown",
    "category": "Finiture",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-trim-column-bottom-v1",
    "label": "Trim Column Bottom · Downtown",
    "category": "Finiture",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-trim-column-center-v1",
    "label": "Trim Column Center · Downtown",
    "category": "Finiture",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-trim-column-top-v1",
    "label": "Trim Column Top · Downtown",
    "category": "Finiture",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-trim-corner-v1",
    "label": "Trim Corner · Downtown",
    "category": "Finiture",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-trim-firstfloor-wall-v1",
    "label": "Trim First Floor Wall · Downtown",
    "category": "Finiture",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-trim-firstfloor-window-001-v1",
    "label": "Trim First Floor Window 001 · Downtown",
    "category": "Finiture",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-trim-firstfloor-window-columns-v1",
    "label": "Trim First Floor Window Columns · Downtown",
    "category": "Finiture",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-trim-plain-3-v1",
    "label": "Trim Plain 3 · Downtown",
    "category": "Finiture",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-trim-wall-guard-v1",
    "label": "Trim Wall Guard · Downtown",
    "category": "Finiture",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  },
  {
    "id": "quaternius-downtown-trim-window-v1",
    "label": "Trim Window · Downtown",
    "category": "Finiture",
    "license": "CC0",
    "source": "https://quaternius.com/packs/downtowncitymegakit.html"
  }
].map(Object.freeze));
const catalogIds=new Set(importedCatalog.map(a=>a.id));
export const isImported=id=>catalogIds.has(id);
const loaded=new Map();
export async function preloadCatalog(id){if(!isImported(id))throw Error('Unknown imported model');if(loaded.has(id))return loaded.get(id);const encoded=globalThis.CAE_GLB?.[id]??await fetch('./imported-assets/'+id+'.glb.b64').then(r=>{if(!r.ok)throw Error('Missing model');return r.text()});return preloadGLB(id,Uint8Array.from(atob(encoded.trim()),c=>c.charCodeAt(0)).buffer)}
// Downtown meshes share the same PNGs. Clone the texture settings, retaining
// the underlying Three.js Source so the renderer can reuse image data.
const downtownTextures = new Map();
function downtownManager() {
 const manager = new T.LoadingManager();
 manager.addHandler(/^downtown\/[a-f0-9]{20}\.png$/, {
  load(uri, resolve, progress, reject) {
   if (!downtownTextures.has(uri)) {
    const source = globalThis.CAE_TEXTURES?.[uri] ?? './imported-assets/' + uri;
    const task = new T.TextureLoader().loadAsync(source);
    downtownTextures.set(uri, task);
    task.catch(() => downtownTextures.delete(uri));
   }
   downtownTextures.get(uri).then(texture => resolve(texture.clone()), error => { manager.itemError(uri); reject(error); });
  }
 });
 return manager;
}
let cloneRig;
export async function preloadGLB(id,source){
 if(loaded.has(id))return loaded.get(id);
 const task=(async()=>{
  const {GLTFLoader}=await import('cinema/GLTFLoader');
  const {clone}=await import('cinema/SkeletonUtils');cloneRig=clone;
  const bytes=source instanceof ArrayBuffer?source:await fetch(source).then(r=>{if(!r.ok)throw Error('GLB download failed: '+id);return r.arrayBuffer()});
  if (!id.startsWith('quaternius-downtown-')) return new GLTFLoader().parseAsync(bytes,'');
  const manager = downtownManager();
  let failed;
  manager.onError = uri => { failed = uri; };
  const asset = await new GLTFLoader(manager).parseAsync(bytes,'');
  if (failed) throw Error('Missing Downtown texture for ' + id);
  // The kit uses vertex colors as wear masks for a custom shader.
  // Standard glTF shading would multiply the albedo by the red mask.
  asset.scene.traverse(node => {
   if (node.isMesh && node.geometry.hasAttribute('color')) node.material.vertexColors = false;
  });
  return asset;
 })();
 loaded.set(id,task);
 try{const asset=await task;loaded.set(id,asset);return asset}catch(e){loaded.delete(id);throw e}
}
export function importedResource(parent,id,options={}){
 const asset=loaded.get(id);
 if(!asset?.scene)throw Error('Preload GLB before setup: '+id);
 let skinned=false;asset.scene.traverse(o=>{if(o.isSkinnedMesh)skinned=true});
 
 const root=new T.Group(),model=skinned?cloneRig(asset.scene):asset.scene.clone(true);root.add(model);parent.add(root);
 model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
 const box=new T.Box3().setFromObject(model);
 if(!box.isEmpty())model.position.y-=box.min.y;
 root.position.set(...(options.position??[0,0,0]));root.rotation.y=options.rotation??0;root.scale.setScalar(options.scale??1);
 const mixer=new T.AnimationMixer(model),clip=asset.animations.find(a=>a.name===options.clip);
 if(clip)mixer.clipAction(clip).play();
 return {root,model,animations:asset.animations.map(a=>a.name),tick(t){if(clip&&clip.duration>0)mixer.setTime(Math.max(0,t)%clip.duration)},dispose(){mixer.stopAllAction();mixer.uncacheRoot(model);root.removeFromParent()}};
}
