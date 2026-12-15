import {director} from 'cinema/lens';
import * as T from 'three';
import {V,ball,box,cyl,group,lit,matte,halo,plane,line,torus,rng,put,ease,mix,tex} from 'core/kit';
import {walker} from 'cinema/umbra';
import {junction,cab} from 'cinema/dusk';
import {clock,reach,transfer} from 'cinema/hourglass';
const {sin,cos,PI}=Math,clamp=T.MathUtils.clamp;
const S=(at,eye,aim,fov=40,end=eye,to=aim,roll=0)=>({at,eye:[eye,end],aim:[aim,to],fov,roll,ease:0,blur:10});
const shots=[
 S(0,[1.34,.88,5.1],[-1.88,1.38,0],46,[.95,1.07,4.7],[-1.43,1.39,0],-5),
 S(.63,[3.63,2.35,4.58],[.034,1.27,.42],53,[3.57,2.32,4.57],[.21,1.24,.41]),
 S(1.43,[.19,1.3,4.72],[.04,1.26,0],50,[.13,1.25,4.61]),
 S(2.16,[.31,1.62,1.65],[.06,1.04,.28],40,[.23,1.43,1.51]),
 S(2.53,[.12,1.54,4.99],[.07,1.14,0],49,[-.14,1.22,4.86]),
 S(4.13,[-1.85,1.98,5.17],[.91,1.08,0],59,[-1.62,1.72,5.16],[.73,1.21,0]),
 S(5.23,[3.74,4.24,-4.76],[.71,1.47,3.35],68,[3.23,3.55,-4.29],[.87,1.48,3.35]),
 S(7.5,[.63,1.69,1.05],[1.55,1.94,3.35],43,[.94,1.85,1.45]),
 S(9.4,[4.2,4.72,4.04],[.97,.78,.13],54,[4.07,4.41,3.95]),
 S(10.73,[.46,1.52,2.3],[-.6,1.82,0],47,[.37,1.71,2.07]),
 S(12.73,[.79,1.64,1.5],[1.55,1.98,3.35],39,[.93,1.86,1.81]),
 S(14.53,[.57,1.75,2.49],[-.6,2.05,0],43,[.25,1.8,2.18]),
 S(16,[-1.98,3.07,.38],[1.55,1.89,3.35],37,[-1.52,2.82,.73],[1.55,1.97,3.35]),
 S(17.67,[.31,1.8,1.46],[-.6,1.99,0],37,[.19,1.84,1.22]),
 S(19,[6.69,1.76,-1.79],[.42,1.34,1.64],60,[5.75,1.04,-.56],[1.12,1.38,2.23]),
 S(21.3,[1.06,1.7,1.49],[2.1,1.97,3.35],42,[1.86,1.62,1.57],[2.99,1.94,3.35]),
 S(23,[2.85,1.42,-2.61],[2.12,1.34,3.35],53,[7.1,1.11,-3.02],[6.39,1.39,3.35],-5),
 S(24.55,[5.42,4.84,.76],[7.25,1.26,3.69],54,[6.54,4.41,1.21],[7.99,1.34,5.46]),
 S(25.73,[8.64,.88,9.52],[8,1.51,5.82],52,[8.54,1.17,12.58],[8,1.59,9.49],4),
 S(26.63,[6.59,3.63,6.41],[8,2.3,11.86],51,[6.91,2.49,7.75],[8,2.33,12]),
 S(28.32,[10.56,1.82,11.86],[8,1.41,10.12],79,[10.51,1.57,11.06],[8,1.46,10.97]),
 S(29.13,[9.4,1.71,11.21],[8.32,1.32,10.92],40,[9.29,1.57,11.19]),
 S(30.03,[9.21,1.81,11.86],[8,2,10.34],43,[9.09,1.86,11.77]),
 S(31.3,[9.18,1.89,10.01],[8,2,11.55],42,[9.11,1.92,10.19]),
 S(32.3,[9.73,2.13,10.65],[8.29,1.35,10.9],41,[9.58,1.95,10.76]),
 S(33.07,[9.13,1.84,11.85],[8,2.01,10.34],43,[9.04,1.86,11.72]),
 S(34,[10.53,1.67,10.91],[8,1.85,10.92],64,[10.38,1.35,10.92],[8,1.86,10.92]),
 S(36.25,[10.53,1.79,9.08],[8,1.24,10.27],71,[10.36,1.86,8.94],[8,1.09,10.31]),
 S(37.43,[8.65,1.42,9.12],[8,1.88,11.55],48,[8.25,1.74,9.34],[8,2.04,11.55])
];
const optics=director(new T.PerspectiveCamera(),shots,40);
let actors=[];
function actor(scene,shirt,hair,skin,role){
 const w=walker(scene,{shirtColor:shirt,hairColor:hair,skinTone:skin,eyeColor:role===0?0xc74420:0x168492});
 const timer=clock(scene),p=w.chest;
 timer.root.children.forEach((v,n)=>{v.renderOrder=31+n;v.material.depthFunc=T.AlwaysDepth});
 for(let a of p.children)if(a.material?.color.getHex()===0xe53046||a.material?.color.getHex()===0xb71435)a.visible=false;
 if(role===2){
  // Amber lining and hood at the back make the witness identifiable from the curb.
  const lining=matte(0xff9827);
  ball(p,lining,0,.51,-.177,.306,.23,.128);
  for(let s of [-1,1])line(p,lining,[s*.14,.12,-.166],[s*.21,.48,-.17],.02)
 }
 if(role===0||role===2){
  const lapel=matte(role?0x165577:0x401433);
  for(let s of [-1,1]){
   box(p,lapel,s*.127,.52,.182,.129,.406,.067,.027).rotation.z=-s*.42;
   box(p,lapel,s*.205,.611,.146,.125,.183,.058,.022).rotation.z=s*.62;
   line(p,0xffbc66,[s*.066,.326,.228],[s*.199,.626,.219],.008)
  }
  if(role===0){
   const beard=matte(0x341e2b);
   for(let i=-6;i<=6;i++){let u=i*.196;ball(w.head,beard,.33*sin(u),-.317+.175*u*u,.24*cos(u),.075,.103,.08)}
   for(let i=-3;i<=3;i++)ball(w.head,0xb7a3a0,.381,.13+i*.04,.109,.062,.086,.094);
  }
 }else{
  const knit=matte(hair);
  if(role===1||role===4){
   cyl(w.head,knit,0,.42,0,.467,.34,.387);ball(w.head,knit,0,.532,0,.423,.221,.417);
   cyl(w.head,knit,0,.32,0,.483,.133);box(w.head,0xffecb2,0,.323,.48,.145,.096,.018,.009)
  }else for(let i=0;i<12;i++)ball(w.head,knit,.36*sin(i*PI/6),.393,.294*cos(i*PI/6),.174,.207,.158)
 }
 const shade=plane(w.root,new T.MeshBasicMaterial({map:tex(128,128,c=>{let g=c.createRadialGradient(64,64,1,64,64,64);g.addColorStop(0,'#1b0925c9');g.addColorStop(1,'#180b2100');c.fillStyle=g;c.fillRect(0,0,128,128)}),transparent:true,depthWrite:false}),0,.01,0,1.69,.91);shade.rotation.x=-PI/2;
 actors.push({...w,timer,role,shade});return actors.at(-1)
}
function position(w,x,z,yaw,t,pose,y=0,tilt=0){
 w.root.position.set(x,y,z);w.root.rotation.set(tilt,yaw,0,'YXZ');
 w.tick(t,pose);w.shade.visible=Math.abs(tilt)<.3&&y<.1;
}
function adjust(w,u,v){
 for(let a of w.rig.arms){
  const s=a.s;reach(w,s,w.chest.localToWorld(V(s*(.154+.068*v),.58-.226*v,.298)),u,.192)
 }
}
function timers(cam,t){
 const values=transfer(t),used=[];
 for(let a of actors){
  const {root,head,timer,role:i}=a,o=timer.root;o.visible=false;
  if(i===0&&t>=25.73&&t<26.63||!root.visible||[2.16,29.13,32.3].some((x,n)=>t>=x&&t<[2.53,30.03,33.07][n]))continue;
  const h=head.getWorldPosition(V()),d=h.distanceTo(cam.position),q=h.clone().project(cam);
  if(Math.abs(q.x)>1.11||Math.abs(q.y)>1.18||q.z>1||q.z<0||d<1.17)continue;
  if(i>2&&(t<5.23||t>=7.5&&t<19&&!(t>=16&&t<17.67)||t>=21.3)||i===1&&t>5.23||i===0&&t>=37.43)continue;
  const p=h.clone().add(V(0,i===1?.82:.716,0)).project(cam);
  const w=clamp(1.91/d,.193,i>=3?.29:.388);
  if(p.y>1.17&&q.y>.47)continue;
  p.x=clamp(p.x,-.967+w,.967-w);p.y=Math.min(.882,p.y+w*.235);
  if(used.some(([x,y,v])=>Math.abs(p.x-x)<w+v&&Math.abs(p.y-y)<.211*(w+v)+.03)){if(i>2)continue;p.y-=.192}
  used.push([p.x,p.y,w]);
  const v=values[i]??[0,0,0,23,68,31][i];
  const dying=!i&&t>=.3&&t<2.59;
  const value=dying?'0:0'+Math.ceil(3.3-t):!i&&t<.3?19:v||'0:00';
  const color=dying||(!v&&t>=.3)||i===1&&t>2.5||!i&&t>=34?'#ff4946':i===2||!i&&t>=2.57?'#ffca4c':'#64fff2';
  timer.tick(t,{value,color});o.visible=true;
  const D=optics(t).focus;p.z=cam.projectionMatrix.elements[14]/D-cam.projectionMatrix.elements[10];
  o.position.copy(p.unproject(cam));o.quaternion.copy(cam.quaternion);o.rotateY(-.075*q.x);o.scale.setScalar(2*w*D/cam.projectionMatrix.elements[0]);o.updateMatrixWorld(true)
 }
}
const captions=[[.48,2.13,'I watched a dying man'],[2.13,3.56,'steal forty years'],[3.56,4.85,"of someone's life."],[5.41,6.69,'In this world,'],[6.69,8.06,'everyone has a countdown'],[8.06,9.24,'to their death.'],[11.12,12.37,'But some people know'],[12.37,13.98,'how to steal time.'],[16.33,17.51,'And apparently,'],[17.51,18.64,'fifty-seven years'],[18.64,19.65,"wasn't something"],[19.65,20.85,'he could resist.'],[37.95,39.61,"He wasn't the only one."]];
function overlay(c,t){
 const cue=captions.find(([a,b])=>t>=a&&t<b);
 if(cue){
  const [a,b,txt]=cue;c.save();c.translate(540,1516+14*(1-ease(a,a+.12,t)));
  c.font='76px Lilita';c.textAlign='center';c.lineJoin='round';c.strokeStyle='#120e22';c.lineWidth=14;c.shadowColor='#080514';c.shadowBlur=15;c.shadowOffsetY=6;
  c.strokeText(txt,0,0,933);c.shadowBlur=c.shadowOffsetY=0;c.fillStyle=/forty|fifty|only one|steal time/.test(txt)?'#ffcd65':'#fff6e8';c.fillText(txt,0,0,933);c.restore()
 }
}
export default {duration:40,shots,overlay,setup({scene,key,rim,hemi,fill}){
 actors=[];junction(scene);const taxi=cab(scene).root;
 const thief=actor(scene,'#852040','#26192a','#da8258',0),medic=actor(scene,'#209658','#e05c12','#98583b',1),hero=actor(scene,'#1382b0','#51202b','#ffad73',2);
 const extras=[actor(scene,'#df7834','#442032','#994839',3),actor(scene,'#9357cb','#342742','#fab494',4),actor(scene,'#db4354','#e68c28','#df764a',5)];
 const spark=halo(scene,0xffac20,0,0,0,2,.9), motes=Array.from({length:34},(_,i)=>ball(scene,lit(i%3?0xffab0a:0xfffce0,5),0,0,0,.02,.02,.02,8));
 scene.background=new T.Color(0xff9a73);scene.fog=new T.FogExp2(0xf17b74,.057);
 Object.assign(key.shadow.camera,{left:-5,right:5,bottom:-5,top:5,far:23});key.shadow.camera.updateProjectionMatrix();
 let time=0;scene.onBeforeRender=(renderer,scene,cam)=>{timers(cam,time)};
 return (t,{ramp:r,hold:H,pulse:P,keys:K})=>{
 time=t;
 const alley=r(24.2,27),walk=H(18.86,19.4,22.75,23.28),run=H(22.8,23.25,26.83,27.47),hunt=H(23,23.66,28.27,29.3),stand=r(3.96,4.98),fall=r(.31,1.08),dead=r(36.27,37.18),grip=H(28.91,29.59,36.16,36.54),counter=H(32.32,32.87,36.12,36.54);
 const turn=r(24.44,25.19),flee=r(22.45,23.16),back=r(27.29,28.23);
 const travel=(t,start,dur)=>clamp((t-start)/dur,0,1);
 let hx=1.55+1.31*r(20.1,22.97)+5.14*travel(t,23,1.92),hz=3.35+8.2*travel(t,24.92,2.34);
 let ax=-1.24+.64*r(.3,.96)+2.05*r(19,23.36)+6.55*travel(t,23.36,1.96),az=2.84*r(18.97,23.3)+.51*r(23.22,25.32)+6.94*travel(t,25.32,3.74);
 const blink=(...xs)=>Math.max(...xs.map(a=>P(a,.155)));
 const down=fall-stand,kneel=r(.94,1.71),die=r(3.91,4.79),hands=H(1.94,2.35,3.88,4.27),shock=r(32.55,33.57);
 taxi.position.x=-3.33-2.13*Math.pow(1-Math.min(1,t/.43),2);taxi.rotation.z=-.048*P(.2,.6);taxi.visible=t<24;
 const heroYaw=-2.62-.23*r(19,22)-1.86*flee-PI/2*turn-PI*back;
 position(hero,hx,hz,heroYaw,t,{phase:t*6.4+run*0+Math.max(0,t-23)*8,stride:.54*H(20,20.55,22.7,23.09)+run,run,lean:.21*run-.09*H(20,21,22,22.5)+.113*P(27.11,.8),yaw:.14*sin(t*2)-.35*H(28,29,36,37)-.58*H(22.14,22.54,23,23.14)-.5*H(26.9,27.4,28.3,28.9),nod:.244*(1-r(7.7,8.27))-.17*H(12.7,13.07,13.5,14)+.26*H(29,29.66,31.25,31.8)+.33*H(36.21,37.2,37.6,38.2),gaze:.45*sin(2*t),down:.66*H(28.9,29.4,31.25,31.6),smile:-.29+.48*r(31.52,32.17)+.36*r(38.33,39.49),raise:.54*H(18.9,20,30.5,31.9),doubt:.76*H(12.6,13.25,15,16)+.68*r(31.55,32.17),blink:blink(6.11,8.63,13.71,20,22.49,26.73,31.45,37.58,39.04),open:.22*run+.17*H(27.05,27.4,30.2,31.63)},.075);
 const thiefYaw=1.57-1.11*r(4.54,5.63)+.25*r(15,16.56)+.86*r(22.71,23.65)-1.57*r(24.97,25.69);
 position(thief,ax,az,thiefYaw,t,{stride:walk+.97*hunt,run:hunt,phase:t*6.2+Math.max(0,t-23)*8,panic:H(.1,.38,.76,1.5),lean:.65*down+.22*hunt+.18*P(4.08,.94)+.12*grip,yaw:-.58*H(0,.15,.48,.96)-.38*H(1,1.4,4,4.69)+.45*H(5,7,14.88,15.46)+.36*r(28.21,29),nod:.22*H(9,10.55,14.68,15.41)-.175*H(15.96,16.42,17.73,18.19)+.34*H(32.5,33.22,33.85,34.35),smile:-.7+.99*r(1.4,2.4)+.47*r(3.22,4.56)-.92*r(14.86,15.42)+1.08*r(17.94,18.95)-1.58*shock,raise:H(.05,.35,1.1,1.52)+shock,doubt:.82*H(15.2,16.54,18.55,19.24),blink:Math.max(blink(3.84,7,11.86,15.27,18.04,30.44,33.18),r(36,36.59)),open:.59*H(.03,.29,1.16,1.6)+.51*(shock-dead),gaze:-.65*H(14.73,15.01,15.68,16.1),down:.74*H(32.41,33.14,33.54,34.1)},.075*r(21.3,22.06)+.67*P(.29,.82)-.42*down+.41*dead,-.46*down-.41*P(.34,.84)-1.57*dead);
 position(medic,.8+1.96*(1-r(.36,1.69)),0,-PI/2,t,{phase:t*12,run:1-kneel,stride:1-kneel,lean:.19*(1-die),pull:kneel-die,open:.28+.56*r(2.4,3.24),round:.64,blink:r(3.65,4.13),raise:1,nod:.18-.38*r(2.42,3.17)},-.33*kneel+.744*die,-1.57*die);
 medic.root.visible=t<24;
 for(let [i,e] of extras.entries()){
  e.root.visible=t<23.2;
  const x=[-3.31,5.16,-5.18][i]+(i===1?-1:1)*(.33*r(1,5)+.43*r(7,11));
  position(e,x,[3.24,3.97,3.6][i],i===1?-2.49:2.6,t,{phase:5*t+i,stride:.31*H(1,2,4.8,5.3),panic:.82*H(3+i*.3,4+i*.34,7+i,9+i),open:.52+.13*sin(t*4+i),round:.7,raise:.81,smile:-.56,nod:.14+.08*sin(4*t+i),yaw:.23*sin(2*t+i),blink:blink(5+i*.62,10+i)},.075)
 }
 const join=V(.085,1.02+.037*sin(t*8),.335);
 reach(medic,-1,join.clone().add(V(-.105,0,0)),H(1,1.87,3.89,4.25));reach(thief,1,join.clone().add(V(.016,.083,.01)),hands);
 const j=V(8.32,1.36+.037*sin(t*6),10.92);
 reach(hero,-1,j.clone().add(V(0,-.041,-.174)),H(28.34,29.15,36.27,36.83));
 reach(thief,1,j.clone().add(V(0,.044,.094)),grip);
 reach(hero,1,j.clone().add(V(.071,.115,-.097)),counter,.22);
 adjust(thief,H(10.49,11.26,12.11,12.71),r(11.34,12.03));adjust(hero,H(37.32,37.99,38.64,39.18),r(38.06,38.59));
 const active=H(2.33,2.57,3.77,4.04)+H(33.96,34.23,35.86,36.17);
 const center=t<10?join:j;
 spark.visible=active>0;spark.position.copy(center);spark.scale.setScalar(active*(.71+.17*sin(37*t)));
 motes.forEach((m,i)=>{
  m.visible=active>0||t>.29&&t<1.31;
  let u=(t*1.63+i*.138)%1;
  if(t<1.31){u=t-.29;m.position.set(-1.59+u*(1+sin(i)*2),.68+u*(2+i%5)-5*u*u,cos(i*13)*u*2);m.visible=m.visible&&m.position.y>0;m.scale.setScalar(.032*(1-u))}
  else{m.position.copy(center);m.position[t<10?'x':'z']+=(u-.5)*(t<10?-1:1)*1.13;m.position.y+=.21*sin(i+17*t)+u*.28;m.position[t<10?'z':'x']+=.183*cos(i+17*t);m.scale.setScalar(.038*active*sin(PI*u))}
 });
 key.target.position.set(ax*.5+hx*.5,1.16,(az+hz)*.5);key.position.copy(key.target.position).add(V(-5,5.3,-4.5));
 key.color.set(0xffad6a);key.intensity=3.23-1.41*alley;rim.position.set(3.7,2.7,1);rim.color.set(0x9ccaff);rim.intensity=1.75;
 hemi.intensity=1.44-.65*alley;fill.position.copy(center);fill.color.set(0xff932d);fill.intensity=.22+active*1.1;
 scene.fog.density=.05-.023*alley;
 return {heat:.46-.19*alley,exposure:.83+.41*P(.29,.154)+.24*active,bloom:.23,sat:1.13,vig:.5}
 }
}};
