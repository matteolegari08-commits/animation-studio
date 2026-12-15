// Run from the repository with Node 24. Uses the Studio import map and local Three.
import fs from 'node:fs';
import {registerHooks} from 'node:module';
import assert from 'node:assert/strict';
const url=new URL('./studio.html',import.meta.url);
const html=fs.readFileSync(url,'utf8');
const map=JSON.parse(html.split('<script type="importmap">')[1].split('</script>')[0]).imports;
registerHooks({resolve(k,c,next){
 if(map[k]||k.startsWith('./episodes/'))return {url:new URL(map[k]||k,url).href,shortCircuit:true};
 return next(k,c)
}});
const {trial}=await import('cinema/trials'),{beat}=await import('cinema/stage'),{styles,genres}=await import('cinema/profiles'),{run}=await import('cinema/ensemble'),T=await import('three');
for(const id in styles){
 const p=styles[id];
 assert.equal(run(0,p).dist,0);
 assert.equal(run(2,p).dist,run(3,p).dist);
 for(const genre in genres){
  const scene=new T.Scene(),film=trial(id,genre);
  const tick=film.setup({scene,hemi:new T.HemisphereLight(),key:new T.DirectionalLight(),rim:new T.DirectionalLight(),fill:new T.PointLight()});
  for(let i=0;i<150;i++){
   const t=i/30;
   tick(t,beat(t));scene.updateMatrixWorld(true);
   scene.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)));
  }
 }
}
// Conservative per-mesh clearance during the car pass. Units are metres.
const scene=new T.Scene(),tick=trial("cinema").setup({scene,key:new T.DirectionalLight(),hemi:new T.HemisphereLight(),rim:new T.DirectionalLight(),fill:new T.PointLight()});
const [g,c]=scene.children.filter(n=>n.isGroup);
let min=Infinity,when;
for(let i=72;i<104;i++){
 tick(i/30,beat(i/30));scene.updateMatrixWorld(true);
 let dist=99;
 g.traverse(n=>{if(n.isMesh){
 const a=new T.Box3().setFromObject(n,true);
 c.traverse(o=>{if(o.isMesh){
 const b=new T.Box3().setFromObject(o,true);
 let d=Math.hypot(...['x','y','z'].map(k=>Math.max(0,b.min[k]-a.max[k],a.min[k]-b.max[k])));
 dist=Math.min(dist,d);
 }})}});
 if(dist<min){min=dist;when=i}
}
console.log({min,when});
assert(min>0 && min<.1,'Check the clearance of the dodge');
