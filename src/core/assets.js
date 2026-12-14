import * as T from 'three';
export async function importAsset(file,options={}){
 const {GLTFLoader}=await import('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js');
 const data=await (typeof file==='string'?fetch(file).then(r=>{if(!r.ok)throw Error('Asset non disponibile');return r.arrayBuffer()}):file.arrayBuffer()),gltf=await new GLTFLoader().parseAsync(data,'');
 const root=new T.Group();root.add(gltf.scene);root.scale.setScalar(options.scale??1);root.updateMatrixWorld(true);
 const bounds=new T.Box3().setFromObject(root);if(!bounds.isEmpty())gltf.scene.position.y-=bounds.min.y/root.scale.y;
 root.position.set(...(options.position??[0,0,0]));root.rotation.y=options.rotation??0;
 root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
 return {root,animations:gltf.animations,dispose(){const g=new Set(),m=new Set(),t=new Set();root.traverse(o=>{if(o.geometry)g.add(o.geometry);if(o.material)for(const a of [].concat(o.material))m.add(a)});for(const a of m){for(const x of Object.values(a))if(x?.isTexture)t.add(x);a.dispose()}for(const x of g)x.dispose();for(const x of t)x.dispose()}};
}