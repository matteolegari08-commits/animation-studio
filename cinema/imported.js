import * as T from 'three';
const loaded=new Map();
export async function preloadCatalog(id){if(!["kenney-race-v1","kenney-police-v1","kenney-truck-v1","kenney-race-future-v1","kenney-debris-tire-v1"].includes(id))throw Error('Unknown imported model');if(loaded.has(id))return loaded.get(id);const encoded=globalThis.CAE_GLB?.[id]??await fetch('./imported-assets/'+id+'.glb.b64').then(r=>{if(!r.ok)throw Error('Missing model');return r.text()});return preloadGLB(id,Uint8Array.from(atob(encoded.trim()),c=>c.charCodeAt(0)).buffer)}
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
