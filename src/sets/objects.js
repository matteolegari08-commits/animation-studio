import * as T from 'three';
export const objectTypes=['tree','pine','palm','cactus','rock','bush','grass'];
const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
const geometries={ball:new T.IcosahedronGeometry(1,2),trunk:new T.CylinderGeometry(.65,1,1,10),cone:new T.ConeGeometry(1,1,9),leaf:new T.SphereGeometry(1,8,5)};
const mats=new Map();
function material(color){if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.92}));return mats.get(color)}
export function createObject(type,options={}){
 const g=new T.Group(),rand=rng(options.seed??1),green=options.color??'#56883c',wood=options.wood??'#795338';
 function part(shape,color,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0){const m=new T.Mesh(geometries[shape],material(color));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.rotation.set(rx,ry,rz);m.castShadow=type!=='grass';m.receiveShadow=true;g.add(m);return m}
 if(type==='tree'){part('trunk',wood,0,.9,0,.16,1.8,.16);for(let i=0;i<5;i++){const a=i*2.4;part('trunk',wood,Math.cos(a)*.18,1.35,Math.sin(a)*.18,.065,.75,.065,Math.sin(a)*.55,0,-Math.cos(a)*.55)}for(let i=0;i<12;i++){const a=i*2.4,r=.22+rand()*.48,y=1.65+rand()*.9;part('ball',[green,'#729c46','#416c38','#88a953'][i%4],Math.cos(a)*r,y,Math.sin(a)*r,.35+rand()*.22,.38+rand()*.25,.35+rand()*.22,0,a,.15)}}
 if(type==='pine'){part('trunk',wood,0,.65,0,.12,1.3,.12);for(let i=0;i<3;i++)part('cone',green,0,1+i*.58,0,.8-i*.19,1.25,.8-i*.19)}
 if(type==='palm'){part('trunk',wood,0,1.2,0,.11,2.4,.11,0,0,-.08);for(let i=0;i<8;i++){const a=i*Math.PI/4;const leaf=part('leaf',green,.1+Math.cos(a)*.48,2.35,Math.sin(a)*.48,.78,.065,.19,0,-a,-.25);leaf.rotation.order='YXZ'}}
 if(type==='cactus'){part('trunk',green,0,.85,0,.19,1.7,.19);part('ball',green,0,1.68,0,.13,.16,.13);for(const s of [-1,1]){part('trunk',green,s*.25,.85,0,.11,.5,.11,0,0,s*Math.PI/2);part('trunk',green,s*.45,1.05,0,.11,.5,.11)}}
 if(type==='rock'){part('ball',options.color??'#89867e',0,.26,0,.55,.38,.43,.2,rand()*6,.1);part('ball','#77756e',.23,.14,.12,.32,.24,.3,.3,rand()*6,.2)}
 if(type==='bush')for(let i=0;i<5;i++){const a=i*2.4;part('ball',green,Math.cos(a)*.24,.25+rand()*.15,Math.sin(a)*.24,.35,.33,.35)}
 if(type==='grass')for(let i=0;i<5;i++)part('cone',green,(rand()-.5)*.2,.15,(rand()-.5)*.2,.035,.3+rand()*.15,.035,0,0,(rand()-.5)*.6);
 g.scale.setScalar(options.scale??1);g.rotation.y=options.rotation??0;g.position.set(...(options.position??[0,0,0]));return g;
}
export function scatterObjects(type,options={}){
 const {count=30,size=20,seed=1,heightAt=()=>0,clearRadius=2.2,minHeight=-Infinity}=options,rand=rng(seed),root=new T.Group(),batches=new Map(),placed=[];
 for(let i=0,attempt=0;i<count&&attempt<count*30;attempt++){
 const x=(rand()-.5)*size,z=(rand()-.5)*size,y=heightAt(x,z);
 if(Math.hypot(x,z)<clearRadius||y<minHeight||placed.some(p=>Math.hypot(x-p[0],z-p[1])<(options.spacing??.65)))continue;
 placed.push([x,z]);i++;
 const g=createObject(type,{...options,seed:Math.floor(rand()*1e6),scale:(options.scale??1)*(.7+rand()*.6),rotation:rand()*Math.PI*2,position:[x,y,z]});g.updateMatrixWorld(true);
 g.traverse(o=>{if(!o.isMesh)return;const k=o.geometry.uuid+o.material.uuid;if(!batches.has(k))batches.set(k,{geo:o.geometry,mat:o.material,matrices:[],shadow:o.castShadow});batches.get(k).matrices.push(o.matrixWorld.clone())});
 }
 for(const b of batches.values()){const mesh=new T.InstancedMesh(b.geo,b.mat,b.matrices.length);b.matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.castShadow=b.shadow;mesh.receiveShadow=true;root.add(mesh)}
 return {root,count:placed.length,dispose(){root.children.forEach(m=>m.dispose())}};
}
