import * as T from 'three';
import {compileEpisode} from 'cinema/episode-api';
export function streetScene(spec,city=false,planter=false){
 const film=compileEpisode(spec);
 const setup=film.setup;
 film.setup=ctx=>{
  const {scene,key,fill,rim,hemi}=ctx;
  const tick=setup(ctx);
  function block(x,y,z,w,h,d,color,lit=false){
   const mat=lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:.48});
   const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),mat);
   mesh.position.set(x,y,z);mesh.receiveShadow=true;scene.add(mesh);return mesh;
  }
  block(5,-.102,city?-.88:0,44,.2,city?3.14:9,city?0x495063:0x394765);
  for(let i=-6;i<19;i++)block(i,0,.62,.94,.006,.035,0x8292ae);
  if(planter)block(.8,.5,0,.49,1,.4,0x637b95);
  if(city){
   block(5,-.137,6,44,.2,5,0x263044);
   scene.background.set(0x071429);scene.fog.color.set(0x142141);
   hemi.intensity=.78;key.color.set(0xead8ff);key.intensity=2.05;
   rim.color.set(0x46caff);rim.intensity=4.8;
   fill.color.set(0xff7240);fill.intensity=3.1;
   for(let i=-1;i<5;i++){
    const x=i*4.6-1.6,c=i%2?0xff9160:0x59ddfa;
    block(x,1.75,-1.63,.085,3.5,.085,0x18263d);
    block(x,3.49,-1.63,.5,.13,.32,c,true);
    block(x,2.65,-1.62,.043,1.35,.105,c,true);
    const lamp=new T.PointLight(c,6,5);lamp.position.set(x,3.25,-1.29);scene.add(lamp);
    for(let k=0;k<4;k++)block(x+1.4+k*.34,3.8,-2.25,.25,.055,.05,c,true);
   }
  }
  return t=>{
   const grade=tick(t);
   const pos=positionAt(spec.assets[0],t);
   key.position.x=pos.x-2.6;key.target.position.x=pos.x;
   rim.position.x=pos.x+2.6;rim.target=key.target;
   fill.position.x=pos.x+1.25;
   return city?{...grade,heat:.31,exposure:.99,vig:.53}:grade;
  };
 };
 return film;
}
import {positionAt} from 'cinema/ensemble';
