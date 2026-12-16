import * as T from 'three';
import {V,group,ball,cyl,link,lit,matte,mix,ease,put,halo} from 'core/kit';
import {jake} from 'cinema/firstdate';
import {shade} from 'cinema/bakery';
const {sin,cos,PI}=Math;

// Keep the original shoes, sleeves, skin, facial controls and shirt.
export function walker(parent,options={}){
 const root=group(parent), rig=jake(root,options);
 const {hips,arms,legs,head,chest}=rig;
 for(const {leg} of legs){
  const [thigh,calf,...shoe]=leg.children;
  const foot=group(leg);
  for(const a of shoe){foot.add(a);a.position.sub(V(0,-.599,.49))}
  Object.assign(leg.userData,{thigh,calf,foot});
 }
 function tick(t,p={}){
  const {stride=0,run=0,phase=t*6,dance=0,cross=0,reach=0,panic=0,pull=0,grab=0}=p;
  rig.tick(t,p);
  hips.position.y=.79+(.048+.067*run)*stride*Math.abs(sin(phase))+.09*dance*sin(t*12)-.22*pull;
  for(const {leg,s} of legs){
   const {thigh,calf,foot}=leg.userData;
   const f=s*sin(phase),lift=Math.max(0,s*cos(phase));
   const y=.126-hips.position.y-leg.position.y+stride*lift*(.15+.23*run)+.31*dance*lift;
   const ankle=V(s*(.055+.16*pull+.22*dance*lift),y,stride*f*(.28+.18*run)+s*.18*pull);
   const knee=ankle.clone().multiplyScalar(.5).add(V(s*.018,0,.085+.15*lift*stride+.21*pull));
   leg.rotation.set(0,0,0);
   for(const [a,b,c] of [[thigh,V(),knee],[calf,knee,ankle]]){
    link(a,b,c);a.scale.set(.112,b.distanceTo(c)*.5+.096,.115)
   }
   foot.position.copy(ankle);foot.rotation.set(lift*run*.75,s*.16,0)
  }
  for(const {s,upper,lower,hand,elbow} of arms){
   const swing=-stride*s*sin(phase),a=V(.224*s,.613,0);
   const b=V(s*.345,.32+run*.12,swing*.25-.04),d=V(s*.37,.067+run*.42+.09*cos(phase)*stride,.145+.27*swing+.11*run);
   function pose(u,B,D){b.lerp(V(...B),u);d.lerp(V(...D),u)}
   pose(dance,[s*.53,.63+s*.21*sin(phase),.05],[s*(.65+.19*cos(phase)),.69+s*.53*sin(phase),.16]);
   pose(cross,[s*.37,.319,.17],[-s*.248,.453+.066*s,.286+s*.045]);
   pose(reach,[s*.46,.46,.21],[s*.52,.55+.21*sin(phase+s),.48]);
   pose(panic,[s*.54,.53+.11*sin(phase+s),.13],[s*.49,.93+.1*cos(phase+s),.28]);
   pose(pull,[.31*s,.31,.327],[.17*s,.014,.61]);
   pose(grab,[s*.51,.51,.55],[s*.17,.42+s*.076,.89]);
   link(upper,a,b);link(lower,b,d);elbow.position.copy(b);hand.position.copy(d)
  }
 }
 return {root,tick,head,chest,rig}
}

// The floor projection and the upright character share one skeleton.
// Collapse depth, rotate about the feet, restore volume and turn to camera.
export function liftRig(parent,{length=1}={}){
 const root=group(parent),pivot=group(root),body=group(pivot);
 function tick(t,{rise=0,angle=0,stretch=1}={}){
  root.rotation.y=angle;
  pivot.rotation.x=-PI/2*(1-rise);
  pivot.scale.set(1,mix(length,1,rise)*stretch,.012+.988*rise);
  root.position.y=.024+.31*sin(PI*rise);
 }
 return {root,body,tick}
}
export function independentShadow(parent,options={}){
 const lift=liftRig(parent,options), w=walker(lift.body);
 const ink=matte(0x110e24,{roughness:.48,metalness:.23}),edge=matte(0x312449);
 w.root.traverse(a=>{if(a.isMesh){a.material=ink;a.castShadow=false}});
 for(const {lower,hand} of w.rig.arms){
  lower.material=edge;hand.traverse(a=>{if(a.isMesh)a.material=edge})
 }
 const eyes=[],white=lit(0xa6ffff,3),gold=lit(0xffcc79,3);
 for(const s of [-1,1]){
  const eye=ball(w.head,white,s*.158,.014,.485,.092,.055,.03);
  eye.rotation.y=.27*s;eyes.push(eye);
  halo(w.head,0x33efff,s*.158,.02,.485,.32,.6)
 }
 const grin=group(w.head,0,-.16,.454);
 for(let i=-13;i<=13;i++){
  const u=i/13;
  ball(grin,white,u*.207,u*u*.084,-u*u*.058,.014,.006+.027*(1-u*u),.011,10)
 }
 const marker=group(w.chest,0,.65,.25);
 for(let s of [-1,1])ball(marker,lit(0xff2746,1.7),.077*s,0,0,.089,.059,.02).rotation.z=s*.31;
 function tick(t,p={}){
  lift.tick(t,p);w.tick(t,p);
  marker.visible=!!p.trapped;
  eyes.forEach((v,i)=>{
   v.material=p.trapped?gold:white;
   v.scale.y=(p.trapped?.108:.053)*(1-.9*(p.blink||0));
   v.rotation.z=(i*2-1)*(p.trapped?-.32:.39)
  });
  grin.rotation.z=p.trapped?PI:0;grin.scale.y=p.trapped?1.38:1
 }
 return {root:lift.root,tick,actor:w}
}

export function dayNight(parent){
 const root=group(parent),sun=ball(root,lit(0xffbe64,3),0,4,-21,2.1);
 const glow=halo(root,0xff682a,0,4,-20,19,.78);
 const col=(a,b,c,u,v)=>new T.Color(a).lerp(new T.Color(b),u).lerp(new T.Color(c),v);
 function tick(t,{dusk=0,night=0,scene=parent,key,rim,hemi}={}){
  scene.background=col(0x79cbff,0xff845e,0x142558,dusk,night);
  scene.fog=new T.FogExp2(col(0xffdeb1,0xff5d42,0x343693,dusk,night),.035+night*.025);
  sun.position.y=mix(10,1.6,dusk)-night*6;glow.position.y=sun.position.y;
  glow.material.opacity=.86*(1-night);
  if(!key)return;
  key.color.copy(col(0xffe6c6,0xff9951,0x648aff,dusk,night));
  hemi.color.copy(col(0xe4efff,0xcb9edf,0x616de1,dusk,night));
  hemi.groundColor.copy(col(0xffc694,0xe04436,0x380d52,dusk,night));
  rim.color.copy(col(0xffbc6d,0xff4728,0x29ddff,dusk,night));
  key.intensity=2.15-night*.95;hemi.intensity=1.38-.63*dusk-.26*night;rim.intensity=3.1+night*2.7;
 }
 return {root,tick}
}
