import * as T from 'three';
import {makeMaterial} from '../core/materials.js?v=102';
export function createArchitecture(type='house',options={}){
 const p={width:4,depth:4,height:2.8,wallColor:'#e2d4bd',roofColor:'#985044',...options};
 const root=new T.Group(),w=p.width,d=p.depth,h=p.height,t=.16;
 const wall=makeMaterial(p.wallMaterial??'plaster',{color:p.wallColor,maps:p.wallMaps,onLoad:p.onLoad}),wood=makeMaterial('wood',{maps:p.floorMaps,onLoad:p.onLoad}),glass=makeMaterial('glass'),roof=makeMaterial('stone',{color:p.roofColor,maps:p.roofMaps,onLoad:p.onLoad}),road=makeMaterial('asphalt',{color:'#a0a0a0',maps:p.roadMaps,onLoad:p.onLoad}),white=new T.MeshStandardMaterial({color:'#eee4bc'});
 const trim=new T.MeshStandardMaterial({color:'#594538',roughness:.8}),baseMat=new T.MeshStandardMaterial({color:'#888078',roughness:.95});const owned=[wall,wood,glass,roof,road,white,trim,baseMat];
 function box(x,y,z,a,b,c,mat){const m=new T.Mesh(new T.BoxGeometry(a,b,c),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;root.add(m);return m}
 function facade(z,door=true){const opening=door?Math.min(1,w*.3):Math.min(1.5,w*.4),oh=door?Math.min(2.05,h*.8):h*.42,base=door?0:h*.3;
 const side=(w-opening)/2;for(const sign of [-1,1])box(sign*(opening+side)/2,h/2,z,side,h,t,wall);
 if(base>0)box(0,base/2,z,opening,base,t,wall);
 box(0,(h+base+oh)/2,z,opening,h-base-oh,t,wall);
 if(!door){box(0,base+oh/2,z,opening,oh,.045,glass);for(const x of [-opening/2,opening/2,0])box(x,base+oh/2,z,.065,oh+.12,t+.05,trim);for(const y of [base,base+oh,base+oh/2])box(0,y,z,opening+.12,.065,t+.05,trim);box(0,base-.07,z,opening+.25,.1,t+.22,baseMat)}
 else {for(const x of [-opening/2,opening/2])box(x,oh/2,z,.09,oh,t+.08,trim);box(0,oh,z,opening+.18,.1,t+.08,trim);if(p.doorClosed)box(0,oh/2,z,opening,oh,.08,wood)}
 }
 if(type==='road'){box(0,.035,0,w,.07,d,road);for(let z=-d/2+.5;z<d/2-.2;z+=2)box(0,.075,z,.09,.01,.8,white)}
 else if(type==='wall')facade(0,p.door!==false);
 else if(type==='floor')box(0,.05,0,w,.1,d,wood);
 else {
 box(0,.05,0,w,.1,d,wood);
 box(-w/2+t/2,h/2,0,t,h,d,wall);box(w/2-t/2,h/2,0,t,h,d,wall);
 facade(-d/2+t/2,false);
 if(type!=='room')facade(d/2-t/2,true);
 if(type==='house'){for(const x of [-w/2,w/2])for(const z of [-d/2,d/2])box(x,h/2,z,.18,h,.18,trim);for(const z of [-d/2,d/2])box(0,.15,z,w+.08,.3,.22,baseMat);box(0,.08,d/2+.24,1.35,.16,.55,baseMat);const rise=w*.24,len=Math.hypot(w/2,rise),angle=Math.atan2(rise,w/2);for(const s of [-1,1]){const m=box(s*w/4,h+rise/2,0,len+.25,.14,d+.4,roof);m.rotation.z=-s*angle}
 box(w*.23,h+rise*.75, -d*.2,.36,rise*.8+.4,.42,baseMat);box(w*.23,h+rise*1.15+.2,-d*.2,.46,.12,.52,trim);const shape=new T.Shape();shape.moveTo(-w/2,0);shape.lineTo(w/2,0);shape.lineTo(0,rise);shape.closePath();for(const z of [-d/2,d/2]){const m=new T.Mesh(new T.ShapeGeometry(shape),wall);m.position.set(0,h,z);m.material.side=T.DoubleSide;root.add(m)}}
 if(type==='building'){const floors=Math.max(1,Math.min(8,Math.round(p.floors??3)));for(let i=1;i<floors;i++){box(0,i*h+h/2,0,w,h,d,wall);for(const z of [-d/2-.025,d/2+.025])for(const x of [-w*.25,w*.25])box(x,i*h+h*.55,z,w*.23,h*.42,.06,glass)}box(0,floors*h+.08,0,w+.2,.16,d+.2,roof)}
 }
 root.position.set(...(p.position??[0,0,0]));root.rotation.y=p.rotation??0;
 return {root,dispose(){root.traverse(o=>{if(o.isMesh)o.geometry.dispose()});for(const m of owned){m.map?.dispose();m.dispose()}}};
}
