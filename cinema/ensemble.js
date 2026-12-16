// Time-addressable choreography. All distances are in scene units, time in seconds.
import * as T from 'three';
import {motionPose,motions} from 'cinema/ual';
import {dynamicPose,clips} from 'actors/animations';
const V=(...v)=>new T.Vector3(...v), up=V(0,1,0), hz=60;
const clamp=(x,l=0,h=1)=>Math.max(l,Math.min(x,h));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const mix=T.MathUtils.lerp;
const catalog=new Map(motions.map(m=>[m.id,m]));
const speeds={'ual-walk-loop':.98,'ual-walk-formal-loop':1,'ual-jog-fwd-loop':3.7,'ual-sprint-loop':4.5,'ual-crouch-fwd-loop':.65,walk:.94,run:2.1};

export function positionAt(a,t){
 const keys=a.move;
 if(!keys?.length)return V(...(a.position??[0,0,0]));
 const i=keys.findLastIndex(k=>k[0]<=t);
 if(i<0)return V(...keys[0][1]);
 if(i===keys.length-1)return V(...keys[i][1]);
 const [s,p]=keys[i],[e,q]=keys[i+1];
 return V(...p).lerp(V(...q),smooth((t-s)/(e-s)));
}
function turn(a,t){
 let y=a.rotation??0;
 for(const [at,angle,d=.35] of a.turns??[]){
  if(t<at)break;
  y+=Math.atan2(Math.sin(angle-y),Math.cos(angle-y))*smooth((t-at)/Math.max(.001,d));
 }
 return y;
}
function procedural(name,t,style){
 const pose=dynamicPose(name,t%clips[name].duration,style,{clock:t});
 const {sway=0,bob=0,y=0}=pose;
 const chest=V(sway,1.338+bob+y,0),hip=V(.28*sway,.89+.6*bob+y,0);
 const body=new T.Quaternion().setFromAxisAngle(V(0,0,1),-sway);
 const head=new T.Quaternion().setFromEuler(new T.Euler(pose.pitch||0,pose.yaw||0,pose.tilt||0,'YXZ'));
 const arms=[],legs=[];
 for(let i=0;i<2;i++){
  const sign=i?1:-1,start=chest.clone().add(V(sign*.06*(style.shoulders??1),0,0));
  const hand=V(...pose.hands[i]),ankle=V(...pose.feet[i]);hand.y+=y;ankle.y+=y;
  arms.push({start,hand,elbow:bend(start,hand,V(sign,-1,-.28),.377*(style.armLength??1))});
  legs.push({ankle,knee:bend(hip,ankle,V(sign*.4,0,1),.425),yaw:sign*.21,pitch:0});
 }
 return {joints:{hip,chest,body,head,arms,legs},voice:pose.voice||0,blink:pose.blink||0};
}
function bend(start,end,pole,length){
 const axis=end.clone().sub(start),half=axis.length()*.5;
 axis.normalize();
 pole.addScaledVector(axis,-pole.dot(axis)).normalize();
 return start.clone().lerp(end,.5).addScaledVector(pole,Math.sqrt(Math.max(.0005,length*length-half*half)));
}
export function blendMotion(a,b,w){
 const x=a.joints,y=b.joints;
 for(const key of ['hip','chest'])x[key].lerp(y[key],w);
 for(const key of ['head','body'])x[key].slerp(y[key],w);
 for(let i=0;i<2;i++){
  for(const key of ['start','elbow','hand'])x.arms[i][key].lerp(y.arms[i][key],w);
  for(const key of ['ankle','knee'])x.legs[i][key].lerp(y.legs[i][key],w);
  for(const key of ['pitch','yaw']){
   const delta=y.legs[i][key]-x.legs[i][key];
   x.legs[i][key]+=Math.atan2(Math.sin(delta),Math.cos(delta))*w;
  }
 }
 x.swimming=w<.5?x.swimming:y.swimming;
 for(const key of ['voice','blink'])a[key]=mix(a[key],b[key],w);
 return a;
}
function elapsed(track,t){
 const n=clamp(t*hz,0,track.length-1),i=Math.floor(n);
 return mix(track[i],track[Math.min(i+1,track.length-1)],n-i);
}
function timeline(actor,duration,options){
 const style=actor.style??{},scale=(actor.scale??1)*(style.scale??1);
 const actions=[{at:0,clip:'ual-idle-loop'},...(actor.actions??[])];
 const count=Math.ceil(duration*hz)+1;
 const tracks=actions.map((act,i)=>{
  if(!catalog.has(act.clip)&&!Object.hasOwn(clips,act.clip))throw Error('Unknown motion '+act.clip);
  if(!Number.isFinite(act.at)||act.at<0||i&&act.at<actions[i-1].at)throw Error('Unordered motion');
  const speed=speeds[act.clip],clock=new Float64Array(count);
  const sync=speed&&actor.move?.length&&(act.sync??options.sync);
  for(let n=1;n<count;n++){
   const t=n/hz;
   const rate=sync?clamp(positionAt(actor,t).distanceTo(positionAt(actor,t-1/hz))*hz/(scale*speed),.12,1.65):1;
   clock[n]=clock[n-1]+rate*(act.rate??1)/hz;
  }
  const start=elapsed(clock,act.at),meta=catalog.get(act.clip);
  return t=>{
   const time=elapsed(clock,t)-start+(act.offset??0);
   if(!meta)return procedural(act.clip,time,style);
   return act.reverse ? motionPose(act.clip,Math.max(0,meta.duration-time),style,false)
     : motionPose(act.clip,time,style,act.loop);
  };
 });
 const index=t=>actions.findLastIndex(k=>k.at<=t);
 function sample(t,i=index(t)){
  const act=actions[i],pose=tracks[i](t);
  const d=act.blend??options.blend??.22;
  if(i>1&&d>0&&t<act.at+d)return blendMotion(sample(t,i-1),pose,smooth((t-act.at)/d));
  return pose;
 }
 const world=(v,t)=>v.clone().multiplyScalar(scale).applyAxisAngle(up,turn(actor,t)).add(positionAt(actor,t));
 const local=(v,t)=>v.clone().sub(positionAt(actor,t)).applyAxisAngle(up,-turn(actor,t)).divideScalar(scale);
 // Bake stance intervals once. No "last rendered frame" state, even on reverse seeks.
 const locks=[[],[]];
 if(options.feet){
  const frames=Array.from({length:count},(_,n)=>{
   const t=n/hz,act=actions[index(t)];
   if(!speeds[act.clip]||act.feet===false||t-act.at<(act.blend??options.blend??.22))return null;
   const legs=sample(t).joints.legs;
   return legs.map(l=>l.ankle.y<(/jog|sprint|^run/.test(act.clip)?.211:.151)?world(l.ankle,t):null);
  });
  for(let side=0;side<2;side++){
   for(let n=0;n<count;n++){
    if(!frames[n]?.[side])continue;
    const first=n;
    while(frames[n+1]?.[side])n++;
    if(n-first<3)continue;
    const anchor=frames[Math.round((first+n)/2)][side];
    locks[side].push({first:first/hz,last:n/hz,anchor});
   }
  }
 }
 function at(t){
  const pose=sample(t),j=pose.joints;
  let lower=0;
  for(let i=0;i<2;i++){
   const lock=locks[i].find(k=>t>=k.first&&t<=k.last);
   if(!lock)continue;
   const l=j.legs[i],target=local(lock.anchor,t);
   const w=smooth(Math.min(t-lock.first,lock.last-t)*20);
   target.y=.107;
   const correction=target.sub(l.ankle).clampLength(0,.27).multiplyScalar(w);
   l.ankle.add(correction);
   l.pitch*=1-w;
   lower=Math.max(lower,clamp(j.hip.distanceTo(l.ankle)-.84,0,.075)*w);
   const pole=l.knee.clone().sub(j.hip);
   l.knee.lerp(bend(j.hip,l.ankle,pole,.427),w*.75);
  }
  shift(j,V(0,-lower,0),1);
  return pose;
 }
 return {at,world,local,locks};
}
function shift(j,v,hipWeight=.45){
 j.hip.addScaledVector(v,hipWeight);j.chest.add(v);
 for(const arm of j.arms)for(const k of ['start','elbow','hand'])arm[k].add(v);
}
function reach(j,i,target,w){
 const arm=j.arms[i],pole=arm.elbow.clone().sub(arm.start);
 const length=(arm.start.distanceTo(arm.elbow)+arm.elbow.distanceTo(arm.hand))*.5;
 arm.hand.lerp(target,w);
 arm.elbow.lerp(bend(arm.start,arm.hand,pole,length),w);
}
export function ensemble(spec){
 const actors=spec.assets.filter(a=>a.type==='stickman');
 const tracks=new Map(actors.map(a=>[a.id,timeline(a,spec.duration,{...spec.motion,...a.motion})]));
 const events=[...(spec.contacts??[])].sort((a,b)=>a.at-b.at);
 for(const e of events)if(!tracks.has(e.actor)||!Number.isFinite(e.at)||(!tracks.has(e.target)&&!Array.isArray(e.point)))throw Error('Invalid contact');
 return {tracks,turn,at(t){
  const states=new Map(actors.map(a=>[a.id,tracks.get(a.id).at(t)]));
  for(const a of actors){
   const j=states.get(a.id).joints;
   for(const [start,end] of a.guard??[]){
    const w=smooth((t-start)/.2)*smooth((end-t)/.18);
    if(!w)continue;
    shift(j,V(0,-.055*w,.025*w));
    for(let i=0;i<2;i++)reach(j,i,j.chest.clone().add(V(i?.24:-.24,.015,.33)),w);
   }
  }
  for(const e of events){
   const dt=t-e.at,hand=e.hand??1,src=tracks.get(e.actor);
   const j=states.get(e.actor).joints,other=states.get(e.target)?.joints;
   if(e.point){
    const w=smooth(1+dt/.36)*smooth(1-(dt-(e.hold??.2))/.38);
    if(w)reach(j,hand,src.local(V(...e.point),t),w);
    continue;
   }
   if(dt<-.42||dt>.65)continue;
   const wind=smooth((dt+.4)/.18)*smooth(-dt/.22);
   const impact=smooth((dt+.18)/.18)*smooth(1-dt/.23);
   const recoil=smooth(dt/.105)*smooth(1-(dt-.105)/.44);
   shift(j,V(0,-.045*wind,.135*impact-.07*wind));
   const dst=tracks.get(e.target);
   const target=dst.world(other.chest.clone().add(V(0,-.11,.22)),t);
   if(e.dodge){
    const w=smooth((dt+.3)/.27)*smooth(1-dt/.38);
    shift(other,V(.43*w,-.14*w,-.31*w));
    other.body.multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),-.35*w));
   }else{
    shift(other,V(.045*recoil,-.045*recoil,-.19*recoil));
    other.head.multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),-.27*recoil));
   }
   j.head.slerp(new T.Quaternion().setFromAxisAngle(V(1,0,0),-.27),impact*.88);
   reach(j,hand,src.local(target,t),impact);
  }
  return states;
 }};
}
