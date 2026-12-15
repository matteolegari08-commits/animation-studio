// Fuga al sale • time in seconds, +Z forward.
import * as T from 'three';
import {box,lit,plane,tex,put,matte} from 'core/kit';
import {createResource,preloadResources} from 'cinema/library';
import {glow} from 'cinema/fuga';
const {sin,PI}=Math;
const ids=['kenney-police-v1'];
const cues=[
 [0.12,1.48,"A duecento all’ora,",1,0.777,"#72faff"],
 [1.48,3.2,"la polizia inseguiva...",1,0.777,"#72faff"],
 [3.2,4.08,"una lumaca!",1,0.777,"#72faff"],
 [4.82,5.82,"Gino spalancò",0,0.173,"#72faff"],
 [5.82,6.66,"il gas.",1,0.777,"#72faff"],
 [6.74,7.38,"Il turbo",1,0.777,"#72faff"],
 [7.38,8.7,"diventò rovente.",1,0.777,"#72faff"],
 [8.82,9.66,"Ma la sirena",2,0.777,"#72faff"],
 [9.7,11.38,"era sempre più vicina.",3,0.777,"#72faff"],
 [11.82,12.94,"Poi, la volante",2,0.777,"#72faff"],
 [12.94,13.62,"lo superò.",1,0.777,"#72faff"],
 [14.19,15.19,"E dal finestrino",2,0.777,"#72faff"],
 [15.19,16.39,"qualcuno urlò:",1,0.811,"#72faff"],
 [16.65,18.13,"«Gino, corri!»",1,0.814,"#72faff"],
 [18.78,20.54,"Non inseguivano lui.",2,0.18,"#72faff"],
 [21.073,22.82,"Scappavano anche loro...",0,0.118,"#ffbd38"],
 [23.37,24.41,"dal sale!",1,0.858,"#ffbd38"]
];
const S=(at,eye,aim,fov,roll,blur=6)=>({at,eye,aim,fov,roll,blur});
const shots=[
 S(0,[[.26,1.31,2.59],[1.22,1.07,2.7]],[[.5,1.07,.59],[.64,1,.6]],[54,49],[-12,6]),
 S(1.42,[[.36,.41,-1.69],[-1.42,.76,-1.98]],[[-.68,.7,-4.98],[-.65,.72,-4.96]],[61,58],[7,-6]),
 S(3.05,[[3.11,1.47,2.64],[3.22,.84,.53]],[[.62,.75,0],[.65,.74,0]],[68,77],[8,-6]),
 S(4.7,[[.55,1.37,3.06],[.36,1.3,2.45]],[[.61,1.07,.55],[.64,1.22,.57]],[49,48],[3,-5],9),
 S(5.84,[[2.03,1.18,-1.96],[1.9,.45,-2.94]],[[1.04,.57,-.46],[1.13,.53,-.97]],[60,54],[-8,4]),
 S(6.78,[[2.62,.42,-.75],[3.05,.86,-1.61]],[[1.1,.64,-.37],[1.15,.56,-.96]],[58,52],[8,-4],10),
 S(8.63,[[-1.24,1.74,-2.91],[-.26,1.61,-1.62]],[[-.72,1.27,-4.38],[-.74,1.28,-3.39]],[50,51],[-5,7],9),
 S(9.78,[[.15,2.7,3.99],[-.17,2.18,4.14]],[[.06,.63,-.82],[.04,.64,-.65]],[65,67],[-5,5]),
 S(11.73,[[.03,8.06,1.61],[.06,7.42,1.73]],[[.02,0,-1.14],[.04,0,.68]],[55,55],[-6,5],4),
 S(13.71,[[2.04,.51,4.52],[1.85,1.49,4.35]],[[.12,.72,.43],[.06,.85,.51]],[69,63],[6,-3]),
 S(15.09,[[1.22,1.58,2.1],[1.1,1.32,1.52]],[[-.37,1.12,.84],[-.35,1.14,.86]],[44,41],[4,-7],9),
 S(16.57,[[1.01,1.17,1.55],[1.09,1.27,1.71]],[[-.25,1.08,.88],[-.28,1.07,.88]],[47,43],[-6,4],7),
 S(18.31,[[-.26,1.35,2.93],[1.08,1.24,2.72]],[[.62,1.09,.61],[.8,1.05,.56]],[53,48],[7,-5],8),
 S(20.64,[[.47,1.26,5.31],[.06,1.46,6.31]],[[.08,1.15,.16],[0,1.59,-.9]],[62,57],[5,-2],3),
 S(23.21,[[.03,1.99,2.73],[.22,2.15,3.01]],[[0,1.74,-2.63],[0,1.81,-2.18]],[65,64],[-5,4],4),
 S(24.43,[[.05,1.58,4.74],[.33,1.12,3.98]],[[0,1.23,.14],[.54,1.04,.62]],[65,60],[1,-7],3)
];
function setup({scene,key,rim,hemi,fill}){
 scene.background.set(0x151336);scene.fog=new T.FogExp2(0x592c67,.049);
 hemi.color.set(0xfffaff);hemi.groundColor.set(0xae72d9);hemi.intensity=1.36;
 key.position.set(-2.2,4,4.6);key.color.set(0xffebb2);key.intensity=2.3;
 rim.position.set(1.9,3,-3);rim.color.set(0x47d7ff);rim.intensity=3.78;
 fill.distance=4;fill.decay=1.4;
 const road=createResource(scene,'neon-viaduct-v1'),gino=createResource(scene,'gino-turbo-v1');
 const monster=createResource(scene,'salt-shaker-v1',{scale:1.75});
 const car=createResource(scene,ids[0]),auto=car.root;
 const wheels=[];
 auto.traverse(o=>{if(o.name.startsWith('wheel'))wheels.push(o);if(o.isMesh){o.material.roughness=.34;o.material.metalness=.13}});
 const police=createResource(auto,'gino-turbo-v1',{cop:true,scale:.424,rotation:1.19});
 const sirens=[];
 const texShadow=tex(128,128,c=>{
  const g=c.createRadialGradient(64,64,5,64,64,64);g.addColorStop(0,'#000015ee');g.addColorStop(.58,'#000015b5');g.addColorStop(1,'#00001500');c.fillStyle=g;c.fillRect(0,0,128,128)
 });
 function shadow(p,w,h){
  const a=plane(p,new T.MeshBasicMaterial({map:texShadow,transparent:true,depthWrite:false}),0,.01,0,w,h);a.rotation.x=-PI/2;
 }
 shadow(auto,2.14,3.92);shadow(gino.root,1.64,2.99);shadow(monster.root,2.64,2.6);
 const label=tex(512,120,c=>{c.fillStyle='#153890';c.fillRect(0,0,512,120);c.fillStyle='white';c.font='bold 92px sans-serif';c.textAlign='center';c.fillText('POLIZIA',256,94,474)});
 for(const s of [-1,1]){
  const m=lit(s<0?0x097aff:0xff1529,3);
  const a=box(auto,m,.269*s,1.283,-.012,.259,.126,.284,.037);
  const b=glow(auto,m.color,.254*s,1.334,.12,1.57);
  sirens.push({a,b,s});
  box(auto,lit(0xfff7ce,4),.565*s,.547,1.356,.244,.134,.05,.024);
  glow(auto,0xffd8a2,.565*s,.548,1.412,.97,.72);
  const tag=plane(auto,new T.MeshBasicMaterial({map:label}),s*.668,.541,0,1.04,.227);
  tag.rotation.y=s*PI/2;
 }
 box(auto,matte(0x101027),.529,.924,.073,.047,.459,.76,.023);
 const bounce=put(scene,new T.PointLight(0xff380f,1.8,2.6),.48,.57,-1.36);
 return (t,{keys,ramp,hold,pulse})=>{
  const fear=keys([0,.87],[3.3,.62],[4.76,.17],[5.49,0],[8.65,0],[10,1],[14,.64],[18.6,.6],[19.63,1]);
  monster.label.visible=t>=23.21;
  const boost=keys([0,.29],[5.68,.17],[6.23,1.62],[8.54,1.13],[10.23,.56],[19,.29],[23.36,.34],[24.47,1.52]);
  const dist=12*t+5*Math.max(0,t-6.02)-6*Math.max(0,t-12);
  const x=keys([0,.57],[3,.65],[9,.69],[12,.98],[17,.94],[19,.77],[24,.8])+.041*sin(6*t);
  const cx=keys([0,-.7],[10,-.71],[12,-.97],[18,-.97],[21,-.86])+.044*sin(t*5);
  const z=keys([0,-5.24],[3,-4.9],[6,-3.7],[7.2,-5.04],[8.6,-4.42],[9.78,-3.23],[11.74,-2.64],[13.74,.81],[15,.77],[18,.78],[19.7,.21],[21,.02],[24.5,.4],[25,1.1]);
  const flash=sin(21*t)>0?1:0;
  road.tick(t,dist,cx,z,flash);
  auto.position.set(cx,.018+.009*sin(25*t),z);auto.rotation.y=.025*sin(t*4);
  for(const w of wheels)w.rotation.x=dist/.3;
  for(const {a,b,s} of sirens){const on=flash===(s>0?1:0);b.material.opacity=on?.77:.065;a.material.color.set(s<0?0x107fff:0xff1227).multiplyScalar(on?4:.39)}
  fill.position.set(cx,1.65,z+.46);fill.color.set(flash?0xff163c:0x107bff);fill.intensity=3.1;
  bounce.position.set(x+.29,.48,-1.38);bounce.intensity=boost*2.7;
  const emerge=ramp(14.2,15.48);
  police.root.visible=emerge>0;police.shell.visible=false;police.foot.visible=police.trunk.visible=false;police.root.position.set(.32+.212*emerge,.41+.32*emerge,.075);
  police.tick(t,{talk:hold(16.53,16.75,18.05,18.16)*(.7+.4*sin(27*t)),fear:.85,look:.1,blink:pulse(16.17,.22)});
  gino.root.position.set(x,.017,0);gino.root.rotation.y=.08*sin(t*5)+.19*hold(3.15,3.86,4.45,4.73);
  gino.tick(t,{boost,fear,turn:-.53*hold(9.67,10.36,18.33,18.97)+.51*hold(19.2,19.84,20.54,21.14),
   look:keys([0,0],[.95,-.9],[3,.31],[5,0],[9,0],[10,-1],[18.42,-.8],[19.69,1],[21,0]),
   talk:.06+fear*.57+.25*hold(19.52,19.97,21.9,22.17),blink:pulse(.76,.19)+pulse(4.86,.19)+pulse(11.28,.21)+pulse(18.58,.22)});
  monster.root.visible=t>=20.64;
  monster.root.position.set(.12*sin(t*6),0,keys([20.64,-11],[22.75,-4.36],[23.2,-3.63],[24.41,-2.91],[25,-2.86]));
  monster.tick(t);
  if(t>=23.21&&t<24.43){auto.visible=gino.root.visible=false}
  else {auto.visible=gino.root.visible=true}
  return {heat:.42,sat:1.07,exposure:.84+.29*pulse(6.08,.39)+.24*pulse(23.24,.38),vig:.45,bloom:.32};
 }
}
// Short peripheral streaks follow the two acceleration beats.
function overlay(c,t){
 const amp=.19*Math.exp(-((t-6.53)**2)/2.8)+.145*Math.exp(-((t-.3)**2)/.26)+.14*Math.exp(-((t-24.76)**2)/.12);
 if(amp<.007)return;
 c.save();c.translate(540,916);c.globalCompositeOperation="screen";
 for(let i=0;i<42;i++){
  const a=i*2.39996,r=420+((t*1180+i*737)%712);
  c.save();c.rotate(a);c.fillStyle="rgba(210,249,255,"+amp+")";
  c.beginPath();c.moveTo(r,0);c.lineTo(r+210,3.6);c.lineTo(r+161,0);c.fill();c.restore();
 }
 c.restore()
}
export default {duration:25,overlay,preload:()=>preloadResources(ids),shots,cues,setup};
