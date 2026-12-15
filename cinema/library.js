import * as T from 'three';
import {pastry,saucer,cup,cafe} from 'cinema/bakery';
import {duck} from 'cinema/cast';
import {parasol,splash} from 'cinema/effects';
import {player} from 'cinema/stage';
export const catalog = Object.freeze({
 donut:{label:'Ciambella',category:'Oggetti',create:(p,o)=>({root:pastry(p,o.seed??8)})},
 saucer:{label:'Piattino',category:'Oggetti',create:p=>({root:saucer(p,0,0,0)})},
 cup:{label:'Tazza di cioccolata',category:'Oggetti',create:p=>cup(p,0,0,0)},
 duck:{label:'Papera',category:'Personaggi',create:p=>{const a=duck(p);return {...a,tick:t=>a.pose(t,{flap:.2,glasses:1})}}},
 parasol:{label:'Ombrellino',category:'Oggetti',create:p=>{const a=parasol(p);a.open(1);return a}},
 cafe:{label:'Caffetteria',category:'Ambientazioni',create:(p,o)=>({root:p,tick:cafe(p,o.seed??93)})},
 splash:{label:'Schizzo di cioccolata',category:'Effetti',create:(p,o)=>({root:p,tick:splash(p,new T.MeshStandardMaterial({color:0x542019,roughness:.24}),o.seed??5)})},
 stickman:{label:'Stickman',category:'Personaggi',create:(p,o)=>{const a=player(p,o.style??{},o.seed??0);return {...a,tick:t=>a.act(t,{},'idle')}}}
});
export function createResource(parent,id,options={}){
 if(!Object.hasOwn(catalog,id))throw Error('Unknown resource: '+id);
 const root=new T.Group();parent.add(root);
 try{const asset=catalog[id].create(root,options);root.position.set(...(options.position??[0,0,0]));root.rotation.y=options.rotation??0;root.scale.setScalar(options.scale??1);return {...asset,model:asset.root,root,id};}
 catch(e){parent.remove(root);throw e}
}
export function listResources(){return Object.entries(catalog).map(([id,{label,category}])=>({id,label,category}))}
