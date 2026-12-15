import * as T from 'three';
import {V,group,lit,box,plane,tex,link,ease} from 'core/kit';
export function clock(parent,{years=57}={}){
 const root=group(parent),map=tex(512,192,()=>{}),c=map.image.getContext('2d'),m=lit(0xffffff,1.42);m.map=map;
 const shell=box(root,lit(0x28213c),0,0,-.045,1,.37,.09,.045);
 const label=plane(root,m,0,0,.002,.96,.34);
 let last='';
 function tick(t,{value=years,color='#75fff1'}={}){
  const txt=typeof value==='number'?value+' Y':value;
  if(last===txt+color)return;last=txt+color;
  c.fillStyle='#100e21';c.fillRect(0,0,512,192);c.strokeStyle=c.fillStyle=color;c.lineWidth=7;
  c.beginPath();c.roundRect(5,5,502,182,32);c.stroke();
  c.save();c.translate(82,96);c.beginPath();c.arc(0,0,50,0,7);c.stroke();
  c.beginPath();c.moveTo(0,-35);c.lineTo(0,0);c.lineTo(24,12);c.stroke();c.restore();
  c.font='139px Lilita,sans-serif';c.textAlign='center';c.fillText(txt,316,143,322);
  map.needsUpdate=true
 }
 tick(0);return {root,tick}
}
export function reach(w,s,target,u,bend=.1){
 const {upper,lower,hand,elbow}=w.rig.arms.find(a=>a.s===s);
 const d=hand.position.lerp(w.chest.worldToLocal(target.clone()),u),a=V(.224*s,.613,0);
 const b=elbow.position.lerp(a.clone().lerp(d,.48).add(V(s*.107,-bend,-.065)),u);
 link(upper,a,b);link(lower,b,d)
}
export function transfer(t){
 const a=Math.round(40*ease(2.5,3.8,t)),b=Math.round(40*ease(34,35.9,t));
 return [a-b,40-a,57+b]
}
