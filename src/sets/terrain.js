import * as T from 'three';
import {makeMaterial} from '../core/materials.js?v=70';
export const terrains={plain:{height:.12,material:'grass'},hills:{height:1.6,material:'grass'},dunes:{height:1.2,material:'sand'},mountains:{height:3.5,material:'stone'},snow:{height:1.4,material:'snow'},island:{height:1.8,material:'sand',water:true}};
export function createTerrain(name='plain',options={}){
 const p={size:32,resolution:80,seed:1,frequency:1,...(terrains[name]??terrains.plain),...options};
 const root=new T.Group(),size=Math.max(8,p.size),n=Math.max(8,Math.min(160,Math.round(p.resolution)));
 const geo=new T.PlaneGeometry(size,size,n,n);geo.rotateX(-Math.PI/2);
 function heightAt(x,z){
 const a=x*.28*p.frequency,b=z*.28*p.frequency,s=p.seed;
 const dist=Math.hypot(x,z),fade=T.MathUtils.smoothstep(dist,1.8,5);
 let h=(Math.sin(a+s)*Math.cos(b-s)+.38*Math.sin(a*2.1+b*.8+s)+.18*Math.cos(b*3-a))*p.height*.55;
 if(name==='dunes')h=Math.sin(a+b*.35+s)*p.height*.55+.22*Math.sin(a*2-b*.4)*p.height;
 if(name==='mountains')h=Math.abs(h)*1.6;
 if(name==='island')return Math.max(-1.3,(1-dist/(size*.38))*p.height-.35+h*.2)*fade;
 return h*fade;
 }
 const pos=geo.attributes.position;for(let i=0;i<pos.count;i++)pos.setY(i,heightAt(pos.getX(i),pos.getZ(i)));pos.needsUpdate=true;geo.computeVertexNormals();
 const land=new T.Mesh(geo,makeMaterial(p.material,{repeat:size/3,...p.materialOptions}));land.receiveShadow=true;root.add(land);
 if(p.water){const water=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshStandardMaterial({color:p.waterColor??'#328ea8',roughness:.22,metalness:.15,transparent:true,opacity:.88}));water.rotation.x=-Math.PI/2;water.position.y=p.waterLevel??-.18;root.add(water)}
 return {root,heightAt,dispose(){root.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}})}};
}
