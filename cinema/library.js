import * as T from 'three';
import {pastry,saucer,cup,cafe} from 'cinema/bakery';
import {duck} from 'cinema/cast';
import {parasol,splash} from 'cinema/effects';
import {player} from 'cinema/stage';
import {createTerrain,terrains} from 'sets/terrain';
import {createObject,objectTypes,scatterObjects} from 'sets/objects';
import {createArchitecture} from 'sets/architecture';
import {makeMaterial,materials} from 'core/materials';
import {extensions} from 'cinema/resource-extensions';
import {preloadCatalog,importedResource} from 'cinema/imported';
export async function preloadResources(ids){await Promise.all([...new Set(ids)].filter(id=>["kenney-race-v1","kenney-police-v1","kenney-truck-v1","kenney-race-future-v1","kenney-debris-tire-v1"].includes(id)).map(preloadCatalog))}
const base = {
 'kenney-race-v1':{label:'Auto da corsa',category:'Veicoli GLB',create:(p,o)=>importedResource(p,'kenney-race-v1',{clip:o.clip})},
 'kenney-police-v1':{label:'Polizia',category:'Veicoli GLB',create:(p,o)=>importedResource(p,'kenney-police-v1',{clip:o.clip})},
 'kenney-truck-v1':{label:'Camion',category:'Veicoli GLB',create:(p,o)=>importedResource(p,'kenney-truck-v1',{clip:o.clip})},
 'kenney-race-future-v1':{label:'Auto futuristica',category:'Veicoli GLB',create:(p,o)=>importedResource(p,'kenney-race-future-v1',{clip:o.clip})},
 'kenney-debris-tire-v1':{label:'Pneumatico',category:'Veicoli GLB',create:(p,o)=>importedResource(p,'kenney-debris-tire-v1',{clip:o.clip})},
 ...Object.fromEntries(objectTypes.map(id=>['scatter-'+id,{label:id+' (gruppo)',category:'Vegetazione e gruppi',create:(p,o)=>{const a=scatterObjects(id,{size:10,...o,count:Math.min(200,o.count??20),position:[0,0,0],rotation:0,scale:o.objectScale??1});p.add(a.root);return a}}])),
 ...Object.fromEntries(Object.keys(terrains).map(id=>['terrain-'+id,{label:id,category:'Terreni base',create:(p,o)=>{const a=createTerrain(id,{size:12,...o,materialOptions:{maps:{},...o.materialOptions}});p.add(a.root);return a}}])),
 ...Object.fromEntries(objectTypes.map(id=>['object-'+id,{label:id,category:'Natura base',create:(p,o)=>{const a=createObject(id,{...o,position:[0,0,0],rotation:0,scale:1});p.add(a);return {root:a}}}])),
 ...Object.fromEntries(['house','room','building','wall','floor','road'].map(id=>['arch-'+id,{label:id,category:'Architettura base',create:(p,o)=>{const a=createArchitecture(id,{...o,position:[0,0,0],rotation:0,wallMaps:o.wallMaps??{},floorMaps:o.floorMaps??{},roofMaps:o.roofMaps??{},roadMaps:o.roadMaps??{}});p.add(a.root);return a}}])),
 ...Object.fromEntries(Object.keys(materials).map(id=>['material-'+id,{label:id,category:'Materiali base',create:(p,o)=>{const a=new T.Mesh(new T.SphereGeometry(.5,32,24),makeMaterial(id,{maps:{},...o.materialOptions}));p.add(a);return {root:a}}}])),
 donut:{label:'Ciambella',category:'Oggetti',create:(p,o)=>({root:pastry(p,o.seed??8)})},
 saucer:{label:'Piattino',category:'Oggetti',create:p=>({root:saucer(p,0,0,0)})},
 cup:{label:'Tazza di cioccolata',category:'Oggetti',create:p=>cup(p,0,0,0)},
 duck:{label:'Papera',category:'Personaggi',create:p=>{const a=duck(p);return {...a,tick:t=>a.pose(t,{flap:.2,glasses:1})}}},
 parasol:{label:'Ombrellino',category:'Oggetti',create:p=>{const a=parasol(p);a.open(1);return a}},
 cafe:{label:'Caffetteria',category:'Ambientazioni',create:(p,o)=>({root:p,tick:cafe(p,o.seed??93)})},
 splash:{label:'Schizzo di cioccolata',category:'Effetti',create:(p,o)=>({root:p,tick:splash(p,new T.MeshStandardMaterial({color:0x542019,roughness:.24}),o.seed??5)})},
 stickman:{label:'Stickman',category:'Personaggi',create:(p,o)=>{const a=player(p,o.style??{},o.seed??0);return {...a,tick:t=>a.act(t,{},'idle')}}}
};
export const catalog=Object.freeze({...base,...extensions});
export function createResource(parent,id,options={}){
 if(!Object.hasOwn(catalog,id))throw Error('Unknown resource: '+id);
 const root=new T.Group();parent.add(root);
 try{const asset=catalog[id].create(root,options);root.position.set(...(options.position??[0,0,0]));root.rotation.y=options.rotation??0;root.scale.setScalar(options.scale??1);return {...asset,model:asset.root,root,id};}
 catch(e){parent.remove(root);throw e}
}
export function listResources(){return Object.entries(catalog).map(([id,{label,category}])=>({id,label,category}))}
