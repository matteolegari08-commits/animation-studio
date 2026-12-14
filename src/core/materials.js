import * as T from 'three';
export const materials={wood:[ '#93613c',.76,0],stone:['#888b91',.94,0],sand:['#d8b77d',.98,0],snow:['#e8f4ff',.85,0],concrete:['#a4a4a0',.91,0],metal:['#aebac7',.32,.8],glass:['#b9e5ee',.12,.05],fabric:['#8b536a',.98,0],grass:['#688e43',.95,0]};
Object.assign(materials,{brick:['#a35c46',.9,0],plaster:['#e2d4bd',.9,0],asphalt:['#42454b',.95,0]});
const cache=new Map();
function texture(kind){
 if(cache.has(kind))return cache.get(kind);
 const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');let seed=12345;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
 const im=x.createImageData(256,256);
 for(let y=0;y<256;y++)for(let i=0;i<256;i++){let v=180+(rand()-.5)*35;
 if(kind==='wood')v+=35*Math.sin(i*.15+3*Math.sin(y*.025))+15*Math.sin(i*.49+y*.013);
 if(kind==='fabric')v+=18*Math.sin(i*2.1)*Math.sin(y*2.1);
 if(kind==='stone'||kind==='concrete')v+=20*Math.sin(i*.09)*Math.cos(y*.11);
 if(kind==='grass')v+=24*Math.sin(i*.7+y*.3);
 const p=(y*256+i)*4;im.data[p]=im.data[p+1]=im.data[p+2]=v;im.data[p+3]=255;}
 x.putImageData(im,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;cache.set(kind,t);return t;
}
function proceduralMaterial(kind,options={}){
 const [color,roughness,metalness]=materials[kind]??materials.concrete;
 const t=texture(kind).clone();t.repeat.set(options.repeat??2,options.repeat??2);t.needsUpdate=true;
 const glass=kind==='glass';
 return new T.MeshStandardMaterial({color:options.color??color,roughness:options.roughness??roughness,metalness:options.metalness??metalness,map:glass?null:t,bumpMap:glass?null:t,bumpScale:options.bump??.025,transparent:glass,opacity:glass?(options.opacity??.38):1,depthWrite:!glass});
}

 // External PBR maps are optional; procedural fallback remains available offline.
 export const pbrSources={
 wood: 'Wood034',
 concrete: 'Concrete034',
 brick: 'Bricks037',
 plaster: 'Concrete012',
 stone: 'Concrete037',
 asphalt: 'Concrete049'
};
export const pbrLibrary=Object.fromEntries(Object.keys(pbrSources).map(k=>[k,Object.fromEntries(['color','normal','roughness'].map(m=>[m,new URL('../../assets/pbr/'+k+'/'+m+'.jpg',import.meta.url).href]))]));
 const loader=new T.TextureLoader();
 export function registerPBR(kind,maps){pbrLibrary[kind]={...maps}}
 export function makeMaterial(kind,options={}){
 const m=proceduralMaterial(kind,options),maps=options.maps??pbrLibrary[kind];
 if(!maps||kind==='glass')return m;
 let disposed=false;const owned=new Set([m.map].filter(Boolean));
 m.addEventListener('dispose',()=>{disposed=true;for(const t of owned)t.dispose();owned.clear()});
 for(const [key,field] of [['color','map'],['normal','normalMap'],['roughness','roughnessMap'],['metalness','metalnessMap']]){
 if(!maps[key])continue;
 loader.load(maps[key],t=>{if(disposed){t.dispose();return}t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.setScalar(options.repeat??2);t.colorSpace=key==='color'?T.SRGBColorSpace:T.NoColorSpace;t.anisotropy=4;owned.add(t);m[field]=t;if(key==='normal'){m.bumpMap=null;m.normalScale.setScalar(options.normalStrength??.7)}if(key==='color')m.color.set(options.color??'#ffffff');if(key==='roughness')m.roughness=1;m.needsUpdate=true;options.onLoad?.()},undefined,()=>options.onError?.(key));
 }
 return m;
 }
