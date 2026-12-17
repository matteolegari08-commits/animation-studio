import * as T from 'three';
import {V,group,matte,lit,box,ball,cyl,line,torus,tex,plane,halo,batch,rng,ease} from 'core/kit';
import {director} from 'cinema/lens';
import {stage} from 'cinema/stage';
import {blendPoses,sampleAnimation} from 'actors/animations';
const ink=0x171d24,slate=0x425262,bone=0xeee7d7,steel=0x899093,wood=0x765844;
const shot=(at,eye,end,aim,to=aim,blur=4,roll=0)=>({at,eye:[eye,end],aim:[aim,to],blur,roll});
const shots=[
 shot(0,[-.5,2.25,7],[.25,1.8,6.1],[0,1.51,0],[0,1.54,0],1),
 shot(1.53,[.37,1.25,4.7],[-.2,1.63,4.2],[0,1.8,0],[0,1.92,0]),
 shot(3,[-.15,1.16,6.53],[1.35,1.47,5.78],[-.46,1.31,-.35],[-.21,1.34,0]),
 shot(4.57,[.5,1.58,3.55],[.15,1.74,3.12],[0,1.96,0],[0,2.01,0]),
 shot(6,[1.36,2.18,4.89],[.72,1.74,4.47],[0,1.18,0]),
 shot(7.08,[-.52,1.07,3.87],[.08,1.48,3.28],[0,1.61,0],[0,1.74,0]),
 shot(9,[-.62,1.66,4.45],[.42,1.86,3.83],[0,1.77,0],[0,1.93,0]),
 shot(10.63,[.47,1.97,2.34],[.32,1.93,2.12],[0,1.81,0],[0,1.84,0],7),
 shot(12,[.47,1.5,6.6],[.14,2.65,7.58],[0,1.69,0],[0,2.97,-1.1],.6),
 shot(13.45,[-.38,4,3.64],[.03,4.21,3.49],[0,4.26,-1.45],[0,4.27,-1.45],.2),
 shot(16,[.91,2.2,4.65],[.24,1.46,3.58],[0,1.7,0],[0,1.92,0]),
 shot(18,[-.27,1.64,3.1],[.18,1.94,2.87],[0,2.07,0],[0,2.09,0],5,[-3,1]),
 shot(20,[.84,1.19,3.9],[.16,1.57,3.6],[0,1.89,0],[0,1.94,0]),
 shot(21.83,[0,1.74,3.11],[0,1.85,3.38],[0,2.04,0]),
 shot(23,[.32,5.83,4.15],[.06,5.36,3.05],[0,1.14,0],[0,1.36,0],2)
];
const captions=[[0,'Imagine everyone'],[1.16,'had a price tag'],[2.12,'above their head.'],[3,'The richest man'],[3.74,'in town?'],[4.47,'Just one dollar.'],[6,'The homeless guy?'],[7.16,'Eight million'],[8.1,'dollars.'],[9,"You’d probably think"],[10.08,'those numbers'],[10.68,'were wrong.'],[12,'Until you saw'],[13.08,'the auction screen'],[14.14,'behind him.'],[16,"Those weren’t"],[16.65,'their prices.'],[18,'They were'],[18.4,'the bids.'],[20,'And someone'],[21.12,'had just'],[21.72,'bought you.'],[23,'Delivery starts now.']];
function district(scene){
 const g=group(scene),rand=rng(317),glass=matte(0x243039),stone=matte(0x736f69),edge=matte(0xa6a098),light=lit(0xffdda5,1.45),dark=matte(ink);
 box(g,0x353c44,0,-.17,0,45,.2,48);
 for(let j=0;j<7;j++)for(let i=-5;i<=5;i++)box(g,stone,i*1.52+j%2*.76,-.065,j*1.08-2.75,1.51,.13,1.07,.009);
 for(let i=-6;i<=6;i++)box(g,edge,i*.79,-.025,-3.39,.78,.15,.19);
 for(let i=-7;i<=7;i++)box(g,edge,i*2,-.067,-4.45,1,.01,.09);
 for(let j=0;j<12;j++){
  const y=1.55+j*1.98;
  box(g,dark,0,y,-12.1,5.7,1.94,.18);
  for(let i=-2;i<=2;i++){
   box(g,(j+2*i)%5===0?light:glass,i*1.1,y,-11.98,.94,1.65,.12);
   box(g,stone,i*1.1+.53,y,-11.92,.1,2,.19);
   box(g,dark,i*1.1,y+.31,-11.88,1,.045,.04)
  }
  box(g,edge,0,y-.92,-11.88,5.68,.125,.23)
 }
 for(let side of [-1,1])for(let n=0;n<6;n++){
  const h=10+rand()*12, x=side*(4.4+n*4.85),z=-7-rand()*3;
  box(g,[0x777570,0x595e64,0x9c9081][n%3],x,h/2,z-3,4.81,h,6);
  for(let j=0;j<h-1;j+=2.4){
   box(g,stone,x,j+.1,z,4.88,.17,.42);
   for(let i=-1;i<=1;i++){
    box(g,rand()<.22?light:glass,x+1.49*i,j+1.26,z,1.08,1.64,.09);
    box(g,dark,x+1.49*i,j+1.25,z+.06,.046,1.68,.06);
    box(g,edge,x+1.49*i,j+.41,z+.04,1.24,.1,.26);
   }
  }
  box(g,dark,x,2.53,z+.26,4.8,.29,.88);
  box(g,light,x,2.39,z+.68,4.7,.045,.04)
 }
 for(let i=-4;i<=4;i++){
  const x=i*3.1,h=12+rand()*16,z=-19+rand()*5;
  box(g,stone,x,h/2,z,3,h,4);
  for(let j=0;j<9;j++)box(g,j%4?glass:light,x,1+j*1.33,z+2,2.55,.61,.05)
 }
 for(const x of [-2.47,2.47,-6,6]){
  cyl(g,dark,x,2,-3,.044,4);cyl(g,dark,x,.35,-3,.12,.7,.07);
  cyl(g,light,x,4.01,-3,.15,.44,.2);cyl(g,dark,x,4.28,-3,.25,.13,.06);
  halo(g,0xffdca0,x,4,-2.84,1.7,.65);
  line(g,dark,[x,3.95,-3],[x*1.6,4.35,-8],.011)
 }
 batch(g);g.traverse(o=>{if(o.isMesh)o.castShadow=false});
}
function coupe(p){
 const g=group(p,-.1,0,-2.36),paint=matte(0x303d4b,{metalness:.38,roughness:.19}),chrome=matte(0xb7b7ad,{metalness:.33}),glass=matte(0x16222e,{roughness:.12}),rubber=matte(0x0e1013),lamp=lit(0xe5f7ff,2);
 g.rotation.y=-.68;
 box(g,paint,0,.53,0,2.08,.76,4.97,.23);box(g,paint,0,.82,.22,2,.34,4.42,.16);
 box(g,glass,0,1.12,-.29,1.79,.88,2.75,.39);box(g,paint,0,1.52,-.35,1.57,.14,1.99,.067);
 box(g,chrome,0,.55,2.47,1.08,.67,.085,.035);box(g,rubber,0,.55,2.52,1,.59,.04);
 for(let i=-8;i<=8;i++)box(g,chrome,i*.056,.55,2.55,.019,.55,.013);
 for(const s of [-1,1]){
  box(g,lamp,s*.778,.74,2.45,.39,.098,.064,.03);halo(g,0xf5faff,s*.78,.74,2.56,1.02,.58);
  box(g,chrome,1.035*s,.36,0,.03,.046,4.39);
  box(g,chrome,1.03*s,.81,.24,.05,.05,.31,.023);
  box(g,paint,1.02*s,1.08,.77,.34,.15,.23,.06);
  line(g,chrome,[s*.88,.94,1.14],[s*.73,1.52,.55],.034);
  for(let z of [-1.57,1.57]){
   const w=group(g,s*1.01,.413,z);w.rotation.y=s*1.57;
   torus(w,rubber,0,0,0,.32,.115);cyl(w,chrome,0,0,.05,.26,.12).rotation.x=1.57;
   cyl(w,rubber,0,0,.119,.23,.02).rotation.x=1.57;
   for(let i=0;i<8;i++)box(w,chrome,0,0,.14,.026,.477,.02).rotation.z=i*.393;
   ball(w,chrome,0,0,.153,.083,.083,.032)
  }
 }
}
const common={hat:false,skin:'#e6dfcf',blush:false,ink:'#1a2028',eyeSize:.83,showNeck:true,showScarf:false,headSize:.92,sole:'#3b3937',bottom:'pants',bottomColor:'#222931',top:'jacket',topColor:'#384853',accent:'#aea48f'};
function bench(p,player){
 const b=group(p);
 for(let i=0;i<4;i++){box(b,wood,0,.474,-.17+i*.149,2.9,.072,.135,.017);box(b,wood,0,.64+i*.15,-.34,2.9,.13,.075,.015)}
 for(let x of [-1.18,1.18]){
  box(b,ink,x,.236,0,.09,.47,.54,.04);box(b,ink,x,.79,-.398,.082,.86,.084);
  for(let i=0;i<4;i++)ball(b,steel,x,.64+i*.15,-.296,.017);
 }
 box(b,0x897961,-.79,.062,.61,.93,.03,.61).rotation.y=.14;
 cyl(b,0xc0ad8e,-.77,.194,.62,.096,.245,.139);cyl(b,ink,-.77,.318,.62,.124,.006);
 const bag=box(b,0x494941,.91,.77,0,.52,.56,.47,.13);
 torus(b,ink,.91,1.04,0,.095,.026);box(b,0x827765,.91,.72,.24,.37,.22,.07,.03);
 const man=player(b,{...common,top:'hoodie',topColor:'#665950',hat:false,showScarf:true,scarf:'#786a54'});
 const cap=group(man.head);ball(cap,0x394147,0,.256,-.026,.482,.321,.475);
 cyl(cap,0x555d5d,0,.235,0,.49,.136,.474);box(cap,0xa99473,.13,.23,.47,.113,.083,.016);
 const pose=t=>man.pose(t,{y:-.31,bob:.009*Math.sin(3*t),mood:'worry',pitch:.22-.27*ease(6.6,7.65,t),yaw:.26*Math.cos(t*1.7),blink:Math.max(0,1-15*Math.abs(t-6.75)),hands:[[-.19,.88,.39],[.16,.89,.41]],feet:[[-.27,.418,.48],[.27,.418,.48]]});
 return {b,man,pose}
}
let portrait;
async function preload(){
 const c=document.createElement('canvas');
 const photo=stage(c,{duration:1,shots:[shot(0,[.4,1.44,2.83],[.4,1.44,2.83],[0,1.38,0])],setup({scene,player}){
  scene.background=new T.Color(0x424b51);const m=bench(scene,player);
  return ()=>{m.pose(8);return {sat:.22,heat:.45}}
 }},360);
 photo.renderAt(0);portrait=c;photo.renderer.dispose();
}
const camera=new T.PerspectiveCamera(40,9/16,.05,60),frame=director(camera,shots,25);
let tags=[];
const cash=n=>'$'+n.toLocaleString('en-US');
const ticks=[16.55,17.1,17.6,18,18.34,18.65,18.92,19.17,19.39,19.6,19.8,20,20.2,20.4,20.6,20.8,21,21.2,21.4];
function setup({scene,key,fill,hemi,rim,player}){
 scene.background=new T.Color(0xd0cec5);scene.fog=new T.FogExp2(0x8996a1,.055);
 hemi.color.set(0xdce9fa);hemi.groundColor.set(0xbab1a2);hemi.intensity=1.09;
 key.color.set(0xffebce);key.position.set(-3.9,5,2.52);key.intensity=2.04;
 rim.color.set(0xcbe3fa);rim.intensity=2.14;fill.color.set(0xffebd8);fill.intensity=.48;
 district(scene);
 const crowd=group(scene),people=[[-1.09,-.73,420,'#625f55'],[1.16,-1.23,7600,'#444443'],[-.63,-3.3,36,'#827567'],[.67,-4.4,59,'#5e5f67'],[-2.25,-2,900,'#4e4b46']].map(([x,z,n,color],i)=>({x,z,n,a:player(crowd,{...common,topColor:color,top:i%2?'hoodie':'jacket',glasses:i===1?'sun':null,skin:i%2?'#b9aa96':'#e5decb'},i)}));
 const hero=player(scene,{...common,top:'hoodie',topColor:'#42596a'});
 const rich=group(scene);coupe(rich);
 const boss=player(rich,{...common,topColor:'#171b21',glasses:'sun'});
 const shirt=boss.sockets.chest;
 for(let s of [-1,1])box(shirt,bone,s*.056,-.055,.128,.113,.083,.045,.009).rotation.z=s*.62;
 box(shirt,ink,0,-.17,.165,.053,.24,.02,.009);
 torus(boss.sockets.right,steel,0,.079,0,.091,.022).rotation.x=1.57;
 const poor=bench(scene,player);
 const screen=group(scene,0,4.27,-1.47);
 for(let x of [-.67,.67])box(screen,ink,x,-2.14,0,.13,4.28,.13);
 box(screen,ink,0,0,0,1.98,2.64,.18,.06);
 const map=tex(720,960,()=>{});plane(screen,new T.MeshBasicMaterial({map}),0,0,.1,1.87,2.5);
 const c=map.image.getContext('2d');
 function board(t){
  const k=Math.max(0,Math.floor((t-12.76)/.66)+1);
  c.fillStyle='#101923';c.fillRect(0,0,720,960);c.fillStyle='#ebe3ce';c.fillRect(0,0,720,135);
  c.fillStyle='#121b25';c.textAlign='center';c.font='bold 83px "Liberation Sans", Arial';c.fillText('LIVE AUCTION',360,99,665);
  c.drawImage(portrait,0,82,360,360,36,162,398,398);
  c.fillStyle='#efe6d2';c.font='bold 34px monospace';c.fillText('LOT  08',575,213);
  c.font='bold 28px monospace';c.fillText('BIDDERS',575,346);c.font='bold 86px "Liberation Sans", Arial';c.fillText(37+k,575,435);
  for(let i=0;i<34;i++)c.fillRect(465+i*6.4,495,2+i%4,56);
  c.fillRect(36,594,648,3);c.font='bold 36px monospace';c.fillText('CURRENT BID',360,663);
  c.font='bold 125px "Liberation Sans", Arial';c.fillText(cash(8000000+k*125000),360,799,665);
  c.fillStyle='#8ba3b4';c.fillRect(36,917,648,13);c.fillStyle='#fff5d8';c.fillRect(36,917,648*(1-((t-12)%1)),13);
  for(let i=0;i<960;i+=6){c.fillStyle='#00000024';c.fillRect(0,i,720,2)}
  map.needsUpdate=true
 }
 return (t,{ramp,hold,keys,pulse})=>{
  frame(t);camera.updateMatrixWorld();tags=[];
  const tag=(a,n,size,dy=.63,sold=false)=>tags.push({pos:a.head.getWorldPosition(V()).add(V(0,dy,0)).project(camera),n,size,sold});
  rich.visible=t>=3&&t<6;crowd.visible=t<3;poor.b.visible=t>=6&&t<9||t>=12&&t<16;
  screen.visible=t>=12&&t<16;hero.root.visible=!rich.visible&&!poor.b.visible;
  if(crowd.visible)people.forEach(({a,x,z,n},i)=>{
   const u=t+i*.35,phase=u%1.2;
   let pose=sampleAnimation('walk',phase);
   pose.feet=pose.feet.map((p,j)=>{
    let v=(phase+.6*j+.3)%1.2;
    return [p[0],.111+(v<.6?.117*Math.sin(v*Math.PI/.6):0),v<.6?-.24+.48*ease(0,.6,v):.24-.8*(v-.6)]
   });
   a.pose(t,{...pose,x,z:z+.8*t,yaw:.13*Math.sin(u),mood:'side'});
   if(i<2&&t<1.53)tag(a,n,61,.96)
  });
  if(rich.visible){
   let u=hold(3.21,3.98,4.33,4.98);
   boss.act(t,{mood:'smirk',yaw:-.34+.67*ramp(3,4.52),pitch:-.14+.27*u,hands:[[-.29+.48*u,.82+.42*u,.1+.25*u],[.3-.26*u,.81+.32*u,.12+.32*u]]});
   if(t>=4.57)tag(boss,1,146+22*pulse(4.57),.63)
  }
  if(poor.b.visible){
   poor.pose(t);if(t>=7.08&&t<9)tag(poor.man,8000000,120+10*pulse(7.08),.71);
   if(screen.visible)board(t)
  }
  if(hero.root.visible){
   const fear=ramp(16,19.2),guard=ramp(22.98,24.29),shrug=hold(9.42,10.48,11.3,11.95);
   const idle=sampleAnimation('idle',t%3),pose=blendPoses(idle,sampleAnimation('gesture',t%3),shrug*.35);
   const turn=keys([0,-.23],[1.14,.31],[2.43,.04],[9,-.59],[9.62,-.52],[9.99,.6],[10.49,.52],[11.04,.04],[11.97,.46],[16,.24],[16.75,-.16],[17.31,.16],[18,-.07],[20,.18],[21.5,0],[22.5,-.06],[23,.26],[24.5,-.05]);
   const jolt=pulse(21.83,.47);
   hero.pose(t,{...pose,mood:t<1.6?'side':t<3?'idea':t<10?'side':t<11.38?'worry':t<17.45?'shock':t<18.32?'worry':t<21.83?'shock':t<22.32?'freeze':'shock',
    yaw:turn,pitch:keys([0,.05],[1.5,-.11],[2.32,-.32],[9,-.04],[10.26,.14],[11.45,-.08],[12,-.36],[16,-.05],[16.66,-.42],[17.63,-.21],[18.4,-.37],[20,-.18],[21.58,-.38],[22.04,.04],[22.84,-.23],[24.5,-.86]),
    tilt:pose.tilt-.18*shrug+.03*fear*Math.sin(t*7),look:Math.sign(turn)*Math.min(1,Math.abs(turn)*2.1),
    blink:Math.max(0,...[.92,2.07,9.78,11.28,16.3,19.42,21.95].map(v=>1-16*Math.abs(t-v))),
    sway:pose.sway+.083*Math.sin(t*3)*shrug+.046*Math.sin(t*6)*fear,bob:pose.bob-.078*jolt-.055*guard+.018*fear*Math.sin(t*10),
    hands:[-1,1].map((s,i)=>[s*(.33+.21*shrug-.14*fear+.18*guard+.035*Math.sin(t*5+i)),.79+.41*shrug+fear*(.32+.094*Math.sin(t*5+i))+.15*jolt+.44*guard,.12+.27*shrug+.29*fear+.04*guard])});
   let k=ticks.filter(v=>t>=v).length;
   if(t<10.63||t>=16&&t<23)tag(hero,1000000+Math.round(k*160/19)*25000,t<1.53?74:115,.64,t>=21.83)
  }
  const shade=ramp(23.45,24.5);key.intensity=2.04*(1-shade);hemi.intensity=1.09-.91*shade;
  return {heat:.41,sat:.58,bloom:.17,exposure:.89-.47*shade,vig:.4+.27*shade}
 }
}
function overlay(c,t){
 c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
 for(const {pos,n,size,sold} of tags){
  c.save();c.font='bold '+size+'px "Liberation Sans", Arial';
  const w=Math.min(860,Math.max(211,c.measureText(cash(n)).width+74)),h=size*1.28;
  let x=Math.max(w/2+27,Math.min(1053-w/2,540*(1+pos.x))),y=Math.max(h+86,960*(1-pos.y)+6*Math.sin(5*t+n));
  c.translate(x,y);
  c.fillStyle=sold?'#d21f2d':'#fff6df';c.shadowColor='#080c16a0';c.shadowBlur=c.canvas.width*.018;
  c.beginPath();c.roundRect(-w/2,-h,w,h,16);c.fill();c.shadowBlur=0;
  c.beginPath();c.moveTo(-22,-1);c.lineTo(0,21);c.lineTo(22,-1);c.fill();
  c.fillStyle=sold?'white':'#141c25';c.fillText(cash(n),0,-h*.46,w-38);
  if(sold){c.fillStyle='#d21f2d';c.fillRect(-202,-h-110,404,120);c.fillStyle='white';c.font='bold 111px "Liberation Sans", Arial';c.fillText('SOLD',0,-h-46)}
  c.restore()
 }
 if(t>=23){
  const y=2390-3200*ease(23.25,24.63,t);c.save();c.translate(540,y);c.scale(1,1.3);c.shadowBlur=c.canvas.width*.06;c.shadowColor='#030610';c.fillStyle='#070e1aad';c.beginPath();c.arc(0,0,338,0,7);c.fill();c.beginPath();c.ellipse(0,890,830,660,0,0,7);c.fill();c.restore();
  let g=c.createLinearGradient(0,y+90,0,y+650);g.addColorStop(0,'#04091300');g.addColorStop(1,'#030510da');
  c.fillStyle=g;c.fillRect(0,0,1080,1920)
 }
 if(t>=24.5){c.fillStyle='black';c.fillRect(0,0,1080,1920);return}
 const [at,s]=captions.findLast(v=>v[0]<=t);
 c.font='bold 81px "Liberation Sans", Arial';c.lineWidth=14;c.strokeStyle='#10141d';c.fillStyle='white';
 const cy=t>=12&&t<13.45?1555:t>=13.45&&t<16?1480:1440;c.strokeText(s,524,cy,879);c.fillText(s,524,cy,879)
}
export default {duration:25,preload,shots,setup,overlay};
