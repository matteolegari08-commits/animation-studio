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
  }
].map(Object.freeze));
const catalogIds=new Set(importedCatalog.map(a=>a.id));
export const isImported=id=>catalogIds.has(id);
const loaded=new Map();
export async function preloadCatalog(id){if(!isImported(id))throw Error('Unknown imported model');if(loaded.has(id))return loaded.get(id);const encoded=globalThis.CAE_GLB?.[id]??await fetch('./imported-assets/'+id+'.glb.b64').then(r=>{if(!r.ok)throw Error('Missing model');return r.text()});return preloadGLB(id,Uint8Array.from(atob(encoded.trim()),c=>c.charCodeAt(0)).buffer)}
let cloneRig;
export async function preloadGLB(id,source){
 if(loaded.has(id))return loaded.get(id);
 const task=(async()=>{
  const {GLTFLoader}=await import('cinema/GLTFLoader');
  const {clone}=await import('cinema/SkeletonUtils');cloneRig=clone;
  const bytes=source instanceof ArrayBuffer?source:await fetch(source).then(r=>{if(!r.ok)throw Error('GLB download failed: '+id);return r.arrayBuffer()});
  return new GLTFLoader().parseAsync(bytes,'');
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
