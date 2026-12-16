import {V,ball,mix,ease} from 'core/kit';

// Aperture, left/right brow lift, brow angles, lip width and corner bias.
export const expressions={
 calm:[1,0,0,.03,-.03,.22,0],
 sure:[.96,.04,.05,-.13,.14,.26,.09],
 doubt:[.85,.13,-.06,.23,.26,.19,-.12],
 surprise:[1.19,.13,.16,.08,-.09,.12,0],
 annoyed:[.68,-.08,-.07,-.32,.32,.24,-.05],
 amused:[.8,.06,.08,.15,-.13,.31,.17],
 sarcasm:[.78,-.04,.16,-.19,-.18,.27,.25]
};
const vowels={M:[.23,.019],A:[.26,.17],E:[.3,.09],O:[.15,.155],U:[.12,.09],F:[.23,.052],S:[.25,.04]};
export function visemes(words){
 // Words contain explicit phonetic shorthand, including closures. Seconds on the master clock.
 return t=>{
  const w=words.find(([a,b])=>t>=a-.035&&t<b+.035);
  if(!w)return null;
  const [a,b,seq]=w, p=Math.max(0,Math.min(seq.length-1,(t-a)/(b-a)*seq.length-.5));
  const i=Math.floor(p),left=vowels[seq[i]],right=vowels[seq[Math.ceil(p)]];
  return [...left.map((v,j)=>mix(v,right[j],ease(0,1,p-i))),ease(a-.035,a+.025,t)*(1-ease(b-.025,b+.035,t))];
 };
}
export function performer(rig,score){
 const {head,eyes,mouth}=rig, lips=visemes(score.words);
 const smile=mouth.geometry=mouth.geometry.clone();
 const base=smile.attributes.position.array.slice();
 const teeth=ball(mouth,0xfff6df,0,.51,.51,.83,.3,.49);
 const tongue=ball(mouth,0xd95168,0,-.55,.56,.67,.29,.45);
 for(const {eye} of eyes)eye.scale.x=.94;
 return {
  pose(t,{keys,pulse,hold}){
   const read=(name,zero=0)=>score[name]?keys(...score[name]):zero;
   const [lean,twist,tilt,nod,turn,shrug]=read('pose');
   const breath=read('breath')*.013;
   const accent=score.nods.reduce((x,[a,d,k])=>x+k*pulse(a,d),0);
   const hands=[-1,1].map(s=>{
    const [rise,reach,spread]=read(s<0?'left':'right',[0,0,0]);
    return [s*(.225+spread),1.115+rise,.398+reach];
   });
   rig.tick(t,{fixed:true,hip:[0,.65+breath,0],feet:[[-.15,.086,.36],[.15,.086,.36]],
    hands,lean,twist,shoulderRoll:shrug,headRoll:tilt,nod:nod+accent-lean,yaw:turn-twist});
   const face=keys(...score.emotion.map(([a,id])=>[a,expressions[id]]));
   const blink=Math.max(0,...score.blinks.map(([a,d])=>hold(a,a+d*.38,a+d*.47,a+d)));
   for(const {s,eye,brow} of eyes){
    eye.scale.y=Math.max(.045,face[0]*(1-blink));
    brow.position.set(-s*.055,.402+face[s<0?1:2]*.74,-.034);
    brow.rotation.z=face[s<0?3:4];
   }
   const [w,h,k]=lips(t)||[0,0,0];
   mouth.scale.set(mix(face[5],w,k),mix(.033,h,k),.067);
   mouth.rotation.z=face[6]*(1-k*.68);
   const curve=Math.max(0,face[6])*(1-k)*7;
   const pos=smile.attributes.position;
   for(let j=0;j<pos.count;j++)pos.setY(j,base[3*j+1]+curve*base[3*j]**2);
   pos.needsUpdate=true;
   teeth.visible=h>.04&&k>.56; tongue.visible=h>.1&&k>.55;
   head.updateWorldMatrix(true,true);
  },
  look(t,{keys},other){
   // Resolve after both bodies move. No camera input. Aim at the bridge of the nose.
   const target=other.head.localToWorld(V(0,.075,.94));
   const [dx,dy]=keys(...score.glance);
   for(const {eye,iris,glint,s} of eyes){
    const v=head.worldToLocal(target.clone()).sub(eye.parent.position).normalize();
    const x=Math.max(-.13,Math.min(.13,(v.x+dx)*.39-s*.023));
    const y=Math.max(-.105,Math.min(.105,(v.y+dy)*.34));
    const z=.087-.036*((x/.29)**2+(y/.36)**2);
    iris.position.set(x,y,z);glint.position.set(x-.034,y+.064,z+.045);
   }
  }
 };
}
export function conversation(rigs,scores){
 const cast=rigs.map((r,i)=>performer(r,scores[i]));
 return (t,b)=>{for(const p of cast)p.pose(t,b);cast.forEach((p,i)=>p.look(t,b,rigs[1-i]));};
}

// Symmetric reverse angles on the +Z side of an X-aligned pair.
export function dialogueShots(plan,spacing=.72,height=1.53){
 return plan.map(([at,type,side=0,push=0])=>{
  if(type==='two')return {at,eye:[[0,1.86,4.55]],aim:[[0,1.21,0]],fov:[48,48-push],blur:6};
  const ots=type==='shoulder',tight=type==='extreme';
  const x=side*spacing;
  return {at,eye:[[-side*(ots?1.26:.61),height+.06,ots?.81:.85]],
    aim:[[x-side*(ots?.15:tight?.24:.184),height-(ots?.115:tight?.005:.06),.04]],
    fov:[ots?47:tight?47:55,(ots?47:tight?47:55)-push],blur:10,focalOffset:-.23};
 });
}
