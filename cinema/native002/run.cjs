const fs=require('fs'),{createCanvas,GlobalFonts}=require('@napi-rs/canvas');
GlobalFonts.register(fs.readFileSync('font.woff2'),'Lilita')
global.document={createElement:()=>createCanvas(1,1)};
const W=+process.argv[2],H=Math.round(W*16/9);
const write=b=>{let i=0;while(i<b.length)i+=fs.writeSync(1,b,i,b.length-i)},raw=a=>write(Buffer.from(a.buffer,a.byteOffset,a.byteLength)),I=(...a)=>raw(new Int32Array(a)),F=(...a)=>raw(new Float32Array(a));
(async()=>{
 const T=await import('./three.mjs'),{stage}=await import('./cinema_stage.mjs'),film=(await import('./episode.mjs')).default;
 const plane=new T.PlaneGeometry(1,1),tex=new Map(),geos=new Map(),vec=v=>v.toArray();
 const canvas=createCanvas(W,H);let t;
 global.draw=(scene,cam,opt)=>{
 scene.updateMatrixWorld();cam.updateMatrixWorld();
 const [hemi,key,,rim,fill]=scene.children;
 const color=l=>vec(l.color.clone().multiplyScalar(l.intensity));
 const fr=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
 let list=[],tmp=new T.Matrix4();
 scene.traverseVisible(o=>{
  if(!o.isMesh&&!o.isSprite)return;
  if(o.isSprite){
    const m=cam.matrixWorld.clone().setPosition(o.getWorldPosition(new T.Vector3())).scale(o.scale);
    list.push([o,plane,m]);return
  }
  if(!fr.intersectsObject(o))return;
  if(o.isInstancedMesh){for(let j=0;j<o.count;j++){o.getMatrixAt(j,tmp);list.push([o,o.geometry,tmp.clone().premultiply(o.matrixWorld)])}}
  else list.push([o,o.geometry,o.matrixWorld])
 });
 list.sort(([a],[b])=>+a.material.transparent- +b.material.transparent);
 I(Math.round(t*30),list.length);F(...cam.projectionMatrix.elements,...cam.matrixWorldInverse.elements,...vec(cam.position),...vec(scene.background),...vec(scene.fog.color),scene.fog.density,...color(hemi),...vec(hemi.groundColor.clone().multiplyScalar(hemi.intensity)),...color(key),...color(rim),...color(fill),...vec(fill.position),opt.heat,opt.bloom,opt.sat,opt.exposure,opt.vig,opt.focus,opt.blur);
 for(let [o,g,mat] of list){
  let m=o.material,tag=g.id+1;
  if(!geos.has(g)){
    geos.set(g,true);const a=g.attributes,n=a.position.count,idx=g.index?new Uint32Array(g.index.array):Uint32Array.from({length:n},(_,i)=>i);
    I(-tag,n,idx.length);raw(a.position.array);raw(a.normal.array);raw(a.uv.array);raw(idx)
  }else I(tag);
  const x=m.map;
  if(x&&tex.get(x)!==x.version){
    let im=x.image;tex.set(x,x.version);
    I(-x.id-1,im.width,im.height);raw(im.getContext('2d').getImageData(0,0,im.width,im.height).data)
  }else I(x?x.id+1:0);
  I(m.isMeshBasicMaterial||o.isSprite?1:0,m.transparent?o.isSprite?2:1:0,m.depthWrite?1:0);
  F(...mat.elements,...vec(m.color),m.opacity,m.roughness??1,x?.repeat.x??1,x?.repeat.y??1,x?.offset.y??0)
 }
 };
 const api=stage(canvas,film,W);
 for(let i of process.argv.slice(3).flatMap(a=>{let [x,y]=a.split(':').map(Number);return y?Array.from({length:y-x},(_,k)=>k+x):[x]})){
   t=i/30;api.renderAt(t);
   const cue=film.cues.find(([a,b])=>t>=a&&t<b);
   if(!cue)I(0,0);else{let y=Math.round(H*cue[4]-W*.087),h=Math.round(W*.174);I(y,h);raw(canvas.getContext('2d').getImageData(0,y,W,h).data)}
 }
})()
