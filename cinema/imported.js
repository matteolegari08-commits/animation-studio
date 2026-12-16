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
  }
,{"id":"kenney-oak-v1","label":"Albero Kenney","category":"Natura","license":"CC0","source":"https://kenney.nl/assets/nature-kit"},{"id":"kenney-cactus-v1","label":"Cactus Kenney","category":"Natura","license":"CC0","source":"https://kenney.nl/assets/nature-kit"},{"id":"kenney-house-v1","label":"Casa Kenney","category":"Edifici","license":"CC0","source":"https://kenney.nl/assets/city-kit-suburban"},{"id":"kenney-sofa-v1","label":"Divano Kenney","category":"Arredamento","license":"CC0","source":"https://kenney.nl/assets/furniture-kit"},{"id":"kenney-bed-v1","label":"Letto Kenney","category":"Arredamento","license":"CC0","source":"https://kenney.nl/assets/furniture-kit"}].map(Object.freeze));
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
