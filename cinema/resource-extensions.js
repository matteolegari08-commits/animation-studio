import {moon as asset_stylized_moon_v1} from "cinema/price-steps-assets";
import {earth as asset_stylized_earth_v1} from "cinema/price-steps-assets";
import {aerial as asset_aerial_city_miniature_v1} from "cinema/price-steps-assets";
import {pitches as asset_football_pitches_miniature_v1} from "cinema/price-steps-assets";
import {district as asset_metropolitan_district_v1} from "cinema/price-steps-assets";
import {coupe as asset_cinematic_coupe_v1} from "cinema/price-steps-assets";
import {cab as asset_metro_taxi_v1} from "cinema/dusk";
import {junction as asset_dusk_junction_v1} from "cinema/dusk";
import {clock as asset_death_timer_v1} from "cinema/hourglass";
// Permanent extension registry. Add imports and stable IDs here, without editing base factories.
import * as T from 'three';
import {makeMaterial} from 'core/materials';
import {probe,angler,beacon,reef} from 'cinema/abyss';
import {snail,salt,city} from 'cinema/fuga';
import {jake,mia,chair,trattoria,dinner} from 'cinema/firstdate';
export const extensions={
 "stylized-moon-v1":{label:"Luna craterizzata",category:"Oggetti",create:asset_stylized_moon_v1},
 "stylized-earth-v1":{label:"Terra con atmosfera",category:"Oggetti",create:asset_stylized_earth_v1},
 "aerial-city-miniature-v1":{label:"Città in miniatura con fiume",category:"Ambientazioni",create:asset_aerial_city_miniature_v1},
 "football-pitches-miniature-v1":{label:"Tre campi da calcio (diorama)",category:"Ambientazioni",create:asset_football_pitches_miniature_v1},
 "metropolitan-district-v1":{label:"Quartiere metropolitano",category:"Ambientazioni",create:asset_metropolitan_district_v1},
 "cinematic-coupe-v1":{label:"Coupé di lusso",category:"Oggetti",create:asset_cinematic_coupe_v1},
 "metro-taxi-v1":{label:"Taxi urbano",category:"Oggetti",create:asset_metro_taxi_v1},
 "dusk-junction-v1":{label:"Incrocio al tramonto con vicolo",category:"Ambientazioni",create:asset_dusk_junction_v1},
 "death-timer-v1":{label:"Death Timer",category:"Oggetti",create:asset_death_timer_v1},
 'whatiffly-jake-v1':{label:'Jake',category:'Personaggi',create:jake},
 'whatiffly-mia-v1':{label:'Mia',category:'Personaggi',create:mia},
 'whatiffly-chair-v1':{label:'Sedia pieghevole con rottura',category:'Oggetti',create:chair},
 'whatiffly-trattoria-v1':{label:'Ristorante al tramonto',category:'Ambientazioni',create:trattoria},
 'whatiffly-dinner-v1':{label:'Tavolo per due',category:'Oggetti',create:dinner},
 'gino-turbo-v1':{label:'Gino • lumaca turbo',category:'Personaggi',create:snail},
 'salt-shaker-v1':{label:'Saliera inferocita',category:'Personaggi',create:salt},
 'neon-viaduct-v1':{label:'Viadotto al neon',category:'Ambientazioni',create:city},
 'probe-pip-v1':{label:'Pip • drone abissale',category:'Personaggi',create:probe},
 'angler-v1':{label:'Rana pescatrice',category:'Personaggi',create:angler},
 'lure-v1':{label:'Esca bioluminescente',category:'Oggetti',create:beacon},
 'reef-v1':{label:'Scogliera abissale',category:'Ambientazioni',create:reef},
 'custom-pedestal-v1':{label:'Piedistallo modulare',category:'Risorse personalizzate',create(p,o){
 const root=new T.Group();p.add(root);
 const m=makeMaterial(o.material??'stone',{maps:{},color:o.color??'#b4a18c'});
 for(const [r,h,y] of [[.55,.12,.06],[.4,.65,.445],[.5,.1,.82]]){const mesh=new T.Mesh(new T.CylinderGeometry(r,r,h,48),m);mesh.position.y=y;mesh.castShadow=mesh.receiveShadow=true;root.add(mesh)}
 return {root};
 }}
};
