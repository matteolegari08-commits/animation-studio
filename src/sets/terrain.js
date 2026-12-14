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
 const land=new T.Mesh(geo,makeMaterial(p.material,{repeat:size/3,...p.materialOptions}));
// Natural terrain colors, using multiple spatial scales rather than repeating stripes.
if(['plain','hills','mountains'].includes(name)){
 const colors=[],c=new T.Color(),low=new T.Color(name==='plain'?'#83b94f':'#658d40'),high=new T.Color(name==='plain'?'#b4d77b':'#9db963'),rock=new T.Color('#96938b'),darkRock=new T.Color('#686b65');
 for(let i=0;i<pos.count;i++){
 const x=pos.getX(i),z=pos.getZ(i),y=pos.getY(i),seed=p.seed;
 const noise=.5+.22*Math.sin(x*.49+Math.sin(z*.32+seed)*2)+.17*Math.cos(z*.73+x*.24)+.08*Math.sin(x*2.7+z*1.9);
 c.copy(low).lerp(high,T.MathUtils.clamp(noise,0,1));
 if(name==='mountains'){
 const slope=Math.hypot(heightAt(x+.15,z)-heightAt(x-.15,z),heightAt(x,z+.15)-heightAt(x,z-.15))/.3;
 const amount=T.MathUtils.smoothstep(y,.25,Math.max(.7,p.height*.43))*.75+T.MathUtils.smoothstep(slope,.25,1.1)*.25;
 const stone=darkRock.clone().lerp(rock,T.MathUtils.clamp(noise+.12*Math.sin(y*12+x*.8),0,1));
 c.lerp(stone,amount);
 }
 colors.push(c.r,c.g,c.b);
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 land.material.map?.dispose();land.material.dispose();
 land.material=new T.MeshStandardMaterial({vertexColors:true,roughness:.96});
}
land.receiveShadow=true;root.add(land);
 if(p.water){const water=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshStandardMaterial({color:p.waterColor??'#328ea8',roughness:.22,metalness:.15,transparent:true,opacity:.88}));water.rotation.x=-Math.PI/2;water.position.y=p.waterLevel??-.18;root.add(water)}
 return {root,heightAt,dispose(){root.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}})}};
}
