import * as T from 'three';
import {V,ball,box,cyl,group,lit,matte,halo,batch,tex,plane,put,mix,rng,fabric} from 'core/kit';
import {shade,decal,ring} from 'cinema/bakery';
import {chair} from 'cinema/firstdate';
import {createObject} from 'sets/objects';
import {createArchitecture} from 'sets/architecture';
import {makeMaterial} from 'core/materials';
import {walker,independentShadow,dayNight} from 'cinema/umbra';
const {sin,cos,PI}=Math, sides=[-1,1];
const shot=(at,a,b,c,d=c,fov=39,roll=0,blur=11)=>({at,eye:[a,b],aim:[c,d],fov,roll,blur});
const shots=[
 shot(0,[.84,4.55,5.63],[-.44,4.34,5.95],[0,.68,.88],[0,.8,.96],40,[3,-2]),
 shot(2.4,[-.24,4.86,.59],[.11,4.54,.48],[0,0,1.41],[0,0,1.42],42,[5,-5]),
 shot(4,[-.39,3.79,5.72],[.6,4.2,5.79],[0,.78,1.02],[-.05,.61,1.36],42),
 shot(5.8,[.95,2.38,3],[.42,2.11,2.56],[0,1.69,.06],[0,1.83,.133],40,[-4,1],16),
 shot(7.5,[.18,4.75,1.38],[-.1,4.35,1.57],[0,0,2.25],[0,0,2.48],41,[-3,3]),
 shot(9,[1.84,3.67,5.64],[1.48,4.13,5.28],[0,.71,1.23],[0,.64,1.29],44,[-5,2]),
 shot(10.8,[1.67,1.24,2.54],[.64,1.25,2.35],[0,.97,.45],[0,.92,.4],43,[-6,4]),
 shot(12.1,[.18,4.55,1.41],[-.04,3.9,1.55],[0,0,2.22],[0,0,2.38],42,[-4,1]),
 shot(13.6,[.21,2.29,3.32],[-.55,1.78,2.69],[0,1.82,.12],[0,1.86,.13],39),
 shot(15,[.74,3.83,5.76],[.24,.57,5.21],[-.15,.28,.7],[0,1.2,0],46,[5,-3]),
 shot(17.9,[-.43,.57,3.79],[.16,1.57,2.34],[0,1.41,0],[0,1.94,.1],39,[-6,2]),
 shot(19.33,[-.15,1.97,2.83],[.16,1.97,2.11],[0,1.84,.11],[0,1.94,.1],40,[2,-5],17),
 shot(20.5,[0,1.98,2.09],[0,1.96,1.65],[0,1.96,.28],[0,1.96,.29],42),
 shot(21,[-.5,1.03,4.94],[.65,1.6,4.36],[0,1.32,-.06],[0,1.45,0],43,[-6,5]),
 shot(23.1,[3.32,.37,.1],[3.23,.57,.91],[0,.5,-.05],[0,.76,0],43,[7,-5]),
 shot(24.1,[.31,1.41,3.55],[-.52,1.97,2.68],[0,1.62,0],[0,1.59,.18],42,[-4,5]),
 shot(25.67,[-.69,2.79,5.31],[.05,.43,4.76],[0,1.16,-.49],[0,1.31,0],44,[7,-6]),
 shot(27.4,[.15,1.98,3.08],[.02,1.71,2.74],[0,1.7,.17],[0,1.79,.24],42),
 shot(28,[.54,1.25,4.55],[-.35,1.7,4.19],[0,1.35,-.3],[0,1.31,0],43,[-3,2]),
 shot(29.33,[1.54,1.49,1.86],[1.41,1.48,1.41],[.75,1.35,.2],[.76,1.35,.21],40,[5,-3]),
 shot(30.17,[-.93,1.34,4.63],[.83,1.12,4.33],[0,1.42,0],[0,1.48,0],42),
 shot(32,[.34,2,2.85],[-.35,1.98,2.66],[0,1.8,.14],[0,1.9,.15],39,[1,-3]),
 shot(33.53,[-.36,1.49,3.83],[.15,1.59,3.34],[0,1.53,0],[0,1.58,0],40,[-2,5]),
 shot(34.84,[.16,1.92,2.86],[.1,1.76,1.79],[0,1.83,.1],[0,1.77,.04],42,[4,-12]),
 shot(36,[-.23,1.86,2.42],[.44,1.49,3.24],[0,1.92,.17],[0,1.66,0],39,[-3,2]),
 shot(37.5,[.74,3.46,5.22],[-.21,4.62,5.97],[0,.76,.76],[0,.61,1.08],43,[2,-3]),
 shot(38.8,[.14,4.65,.71],[.01,3.65,1.12],[0,0,1.49],[0,0,1.69],40,[-5,2])
];
function street(parent){
 const root=group(parent),block=group(root),tiles=group(root),rand=rng(206);
 const trim=matte(0xffe6b7),post=matte(0x24324c),bulb=lit(0xffbe53,3),glass=lit(0x477790),awning=matte(0xcf3541);
 const paving=tex(1024,1024,(c,w,h)=>{
  c.fillStyle='#987e80';c.fillRect(0,0,w,h);
  for(let i=0;i<8;i++)for(let j=-1;j<5;j++){
   let x=j*256+(i%2)*128,y=i*128;
   c.fillStyle=['#dcb899','#ebc6a3','#e2b9a2','#f1cbb0'][Math.floor(rand()*4)];
   c.beginPath();c.roundRect(x+1.6,y+1.6,253,125,8);c.fill();
   c.fillStyle='#70434215';for(let k=0;k<790;k++)c.fillRect(x+rand()*256,y+rand()*128,2,2)
  }
 });
 paving.wrapT=T.RepeatWrapping;paving.repeat.y=10;
 plane(tiles,matte(0xffffff,{map:paving,roughness:.69}),0,0,0,5,50).rotation.x=-PI/2;
 for(let s of sides){
  const road=createArchitecture('road',{width:2.5,depth:44,position:[s*3.48,-.17,0]});root.add(road.root);
  for(let j=-6;j<=2;j++){
   const z=j*4.6;
   const facade=group(block,s*4.38,0,z);facade.rotation.y=-s*PI/2;
   let b=createArchitecture(j%2?'building':'house',{width:4.54,height:3.26,depth:3,wallColor:['#eb8054','#508695','#bb5065','#ffd278'][(j+6)%2+(s+1)],floors:3,position:[0,-.1,-1.5]});
   facade.add(b.root);
   for(let k=-1;k<=1;k+=2){
    box(facade,glass,k*1.32,1.34,.12,1.12,1.84,.09);
    for(let n=-1;n<=1;n++)box(facade,trim,k*1.32+n*.56,1.32,.2,.055,1.9,.07);
    box(facade,trim,k*1.32,.39,.2,1.35,.097,.33);
    box(facade,trim,k*1.32,1.8,.2,1.12,.04,.06)
   }
   for(let n=-6;n<=6;n++){
    box(facade,n%2?trim:awning,n*.322,2.49,.45,.325,.094,1.12).rotation.x=.32;
    box(facade,n%2?trim:awning,n*.322,2.23,.971,.325,.24,.062)
   }
   box(facade,trim,0,3.31,0,4.57,.14,.4);
   const pole=group(block,2.13*s,0,z+.73);
   cyl(pole,post,0,1.56,0,.051,3.12,.034);cyl(pole,post,0,.21,0,.15,.42,.089);
   cyl(pole,post,0,3.05,0,.12,.19,.23);cyl(pole,bulb,0,3.34,0,.157,.43,.212);
   cyl(pole,post,0,3.66,0,.32,.23,.04);ball(pole,post,0,3.79,0,.065);
   halo(pole,0xff9827,0,3.34,.02,1.8,.66);
   block.add(createObject(j%2?'tree':'bush',{seed:45+j,position:[s*2.15,0,z-1.42],scale:j%2?1.27:.82}));
   if(j%2)block.add(createObject('grass',{position:[s*2,0,z-1.26]}));
   batch(facade)
  }
 }
 for(let n=0;n<118;n++){
  let a=rand()*4-2,z=rand()*32-18;
  ball(block,n%3?awning:trim,a,.007,z,.027,.003,.054,8).rotation.y=n*2.4
 }
 block.traverse(a=>{a.castShadow=false;a.receiveShadow=false});batch(block);tiles.children[0].receiveShadow=false;
 return {root,move(distance,night){
  block.position.z=distance%9.2;paving.offset.y=distance/5;
  glass.color.set(0x35668a).lerp(new T.Color(0xff9835).multiplyScalar(1.7),night)
 }}
}
function home(parent){
 const root=group(parent),wood=fabric('#73333b','wood'),gold=matte(0xf99225,{metalness:.37}),cream=matte(0xffecc8);
 root.add(createArchitecture('room',{width:5.7,depth:5,height:4.7,wallColor:'#2b6874',position:[0,-.1,.48]}).root);
 const door=group(root,-.9,0,-1.62);
 box(door,wood,.9,1.56,0,1.8,3.12,.14,.05);
 for(let y of [.79,2.2]){
  box(door,gold,.9,y,.076,1.51,1.25,.04,.018);box(door,wood,.9,y,.1,1.45,1.19,.04,.018)
 }
 ball(door,gold,1.59,1.28,.215,.107);
 for(let s of sides){
  box(root,wood,.96*s,1.62,-1.67,.16,3.24,.23);
  chair(root).root.position.set(1.84*s,0,-1.21)
 }
 box(root,wood,0,3.17,-1.67,2.06,.16,.23);
 const toggle=group(root,.839,1.38,.21);
 box(toggle,wood,0,-.673,0,.097,1.38,.11);
 box(toggle,cream,0,0,0,.31,.426,.11,.041);
 const lever=box(toggle,gold,0,0,.089,.147,.228,.102,.018);
 const lamps=[-1,1,0].map((s,i)=>{
  const x=s*1.35,y=s?2.36:3.14,z=s?-.62:-.33;
  cyl(root,gold,x,3.93,z,.012,(3.93-y)*2);
  const a=cyl(root,lit(0xffca74),x,y,z,.321,.361,.154);
  const g=halo(root,0xff9837,x,y-.12,z+.06,2.49);
  const v=ball(root,lit(0xffc954),x,y-.19,z,.127);
  return t=>{
   const on=t>29.63+.34*i;
   g.material.opacity=on?.8:0;a.material.color.set(on?0xff9842:0x493544).multiplyScalar(on?2:1);
   v.material.color.set(on?0xffefaa:0x504357).multiplyScalar(on?4:1)
  }
 });
 return {root,tick(t,r){
  door.rotation.y=-1.52*(1-r(28.26,28.76));lever.rotation.x=t<29.63?-.48:.48;
  lamps.forEach(f=>f(t))
 }}
}
const cues=[
 [0,.92,'In this town,'],[.92,1.72,'your shadow'],[1.72,2.66,'has a life'],[2.66,3.8,'of its own.'],
 [5.82,6.35,'Hey!'],[6.35,7.36,"We're late!"],[7.81,8.52,"You can't"],[8.52,9.42,'just quit.'],
 [10.84,11.98,'Come on!'],[13.55,14.23,'What do you'],[14.23,15.03,'mean, no?'],
 [18.83,19.65,'Why are you'],[19.65,20.56,'standing up?'],
 [23.96,25.09,'I take it back!'],[25.09,26.35,'You can quit!'],
 [29.16,30.23,'Every light.'],[30.4,31.12,'Every single'],[31.12,31.81,'light.'],
 [32.44,33.2,'You forgot'],[33.2,33.91,'one.'],[36.31,36.86,'Hey!'],[36.86,37.83,"We're late!"],[38.81,40,'Let me out!']
].map(([a,b,s])=>[a,b,s,s.split(' ').length-1,a<2.4?.536:a<4||a>=38.8?.832:.758,a<15?'#ffcd57':a>32&&a<34?'#ff5256':'#72faff']);
export default {duration:40,shots,cues,setup({scene,key,rim,hemi,fill}){
 const town=street(scene),room=home(scene),cycle=dayNight(scene),man=walker(scene),ghost=independentShadow(scene);
 const contact=shade(scene,0,.009,0,1.18,.71,.64),shade2=shade(scene,0,.008,0,1.45,.89,.65);
 const gleams=sides.map(s=>ball(man.head,lit(0x5dffff,4),s*.148,.02,.488,.052,.025,.025));
 const trail=Array.from({length:44},(_,i)=>ball(scene,i%6?matte(0x19102c):lit(0x5cefff,1.9),0,0,0,.05,.05,.05,10));
 return (t,{ramp:r,hold:h,pulse:q,keys:k})=>{
  const inside=t>=28&&t<36,after=t>=36,run=t>=21&&t<28,solo=t>=15&&t<19.33||t>=20.5&&t<21;
  const dusk=after?0:r(13.9,16.2),night=after?0:r(17.12,20.8),lights=inside?r(29.59,29.7)*.4+r(29.97,30.06)*.3+r(30.28,30.38)*.3:0;
  town.root.visible=cycle.root.visible=!inside;room.root.visible=inside;
  const distance=after?(t-36)*1.13:t<5.7?t*1.18:6.726+Math.max(0,t-21)*4.3;
  town.move(distance,night);room.tick(t,r);cycle.tick(t,{dusk,night,scene,key,rim,hemi});
  key.position.set(-2.6,5.1,3.8);fill.position.set(1.22,2.37,1.25);
  fill.intensity=.93+night*1.72;fill.color.set(night>.8?0xff4076:0xffae76);
  if(inside){
   scene.fog.density=.027;key.intensity=.48+lights*2.7;key.color.set(0xffd994);hemi.intensity=.54+lights;rim.intensity=2.3;
   fill.intensity=1.1+lights*2;fill.color.set(0xffab56);
  }
  const pull=h(9,9.85,12.7,13.69),tug=q(9.92,.71)+q(10.86,.97)+q(12.04,.63),grab=r(34.02,34.54);
  const phase=run?t*15.7:t*6.28,walk=after?1:1-r(5.23,5.78),panic=r(19.25,19.67);
  const talking=cues.some(([a,b])=>t>=a&&t<b&&a>4&&a<32||t>=a&&t<b&&a>36&&a<38);
  const mouth=talking?.16+.56*Math.abs(sin(t*16.8)*cos(8*t)):(run?.36:.12);
  const blink=Math.max(...[1.52,4.76,7.3,9.94,14.85,18.75,22.64,28.78,31.68,36.82].map(a=>q(a,.164)));
  const x=run?.15*sin(t*4):0,z=inside?-1.17*(1-r(28,28.81))-.54*r(34.81,35.63):0;
  man.root.visible=contact.visible=!solo;man.root.position.set(x,0,z);contact.position.set(x,.009,z);
  man.root.rotation.y=run?.19*cos(t*4):inside?.53*h(28.83,29.35,29.78,30.32):.105*sin(phase)*walk;
  man.tick(t,{phase,stride:run?1:inside?1-r(28.36,28.84):walk,run:+run,
   pull,lean:pull*(.62-.46*tug)+(run?.24:0)-.16*grab,roll:run?.09*sin(phase):.074*sin(phase)*walk+.11*tug+.15*grab*sin(22*t),
   nod:after?.07:.44*h(4.54,5.56,15,16)+.17*pull-.15*tug-(run?.2:0)-.22*grab,
   yaw:run?.91*sin(3*t)*h(23,23.98,25.7,26.2):inside?.6*h(28.7,29.2,29.66,30.1)-.59*h(32.4,33.39,34,34.66):.18*sin(3*t),
   tilt:.17*h(5.4,5.91,7,7.53)-.2*h(13.5,13.91,14.7,15),down:after?.69:h(4.15,4.83,15,16),gaze:inside?-r(32.21,32.62):.44*sin(t*3),
   smile:after?1.39:1-1.6*r(4.14,5.21)+1.2*h(30.4,31.52,32.34,32.91)-.44*grab,
   raise:after?-.81:r(4.4,5.5)+.47*panic-tug*1.61,doubt:h(5.33,5.72,8,8.71)+h(13.25,13.69,14.9,15),
   blink:Math.max(blink,tug*.89),open:after?mouth+.22:Math.max(mouth,.86*grab,.41*panic*(1-lights)),round:grab+.55*panic*(1-grab),sweat:after?0:h(19.4,20.2,30,31),
   panic:after?0:Math.max(grab,h(19.4,19.81,20.9,21)),reach:after?0:h(28.8,29.29,29.76,30.24)+.84*h(6,6.34,7.2,7.7)
  });
  gleams.forEach(a=>a.visible=after&&t<37.13||t>=35.27&&t<36);
  const rise=after?0:r(15.45,17.92);
  ghost.root.visible=t<15||solo||run||inside&&t>=32.87||after;
  const gz=inside?z-1.08+.24*grab:run?mix(-3.52,-1.17,r(21,27.7)):solo?0:after?0:.93*h(4.12,5.64,9.1,10);
  const gx=solo?1.62*sin(PI*rise)*cos(PI*rise/2):inside?-.5*h(32.87,33.69,34,34.66):run?.48*cos(t*3.1):0;
  ghost.tick(t,{rise,angle:PI*(1-rise),phase,run:+run,stride:run?1:after?.42:0,
   dance:1-r(3.84,4.36),roll:.19*sin(phase)*(1-r(4,4.63))+(run?.16*cos(phase):0),cross:h(7.46,7.96,8.91,9.26)+h(11.78,12.35,16.48,17.34),
   yaw:.42*sin(16*t)*h(7.49,7.68,8.42,8.95)+.14*sin(6*t),tilt:.16*sin(phase),
   lean:run?.36:inside?.17:0,reach:run?.94:h(16,17.32,18.6,19.33),grab:inside?grab:0,
   trapped:after,panic:after?.72+.28*sin(phase*2):0,stretch:1+.16*pull-.115*tug+(inside?.29:run?.21:0),
   blink:q(8.57,.18)+q(12.72,.17)
  });
  ghost.root.position.x=gx;ghost.root.position.z=gz;
  if(inside)ghost.root.position.y+=-2.9*(1-r(32.87,33.81));
  if(pull){
   // Lift both shadow ankles into Jake's grasp while keeping its head pinned.
   const tilt=pull*(.135+.265*tug);
   ghost.root.rotation.x=tilt;ghost.root.position.y+=2.97*sin(tilt);
   ghost.root.position.z+=.58*pull-.12*tug
  }else ghost.root.rotation.x=0;
  // Constrain the hands to the ankle pivots while pulling.
  if(pull>0 || inside){
   const take=inside?h(29.08,29.42,29.72,30.01):pull;
   man.root.updateMatrixWorld(true);ghost.root.updateMatrixWorld(true);
   for(const [i,arm] of man.rig.arms.entries()){
    if(inside&&arm.s<0)continue;
    const foot=ghost.actor.rig.legs[1-i].leg.userData.foot;
    const target=inside?V(.846,1.38,.42):foot.localToWorld(V(0,.039,0));
    arm.hand.position.lerp(man.chest.worldToLocal(target),take);
    const start=arm.elbow.position,end=arm.hand.position;
    arm.lower.position.lerpVectors(start,end,.5);arm.lower.scale.y=start.distanceTo(end);
    arm.lower.quaternion.setFromUnitVectors(V(0,1,0),end.clone().sub(start).normalize())
   }
  }
  shade2.visible=ghost.root.visible&&rise>.41;shade2.position.set(gx,.008,gz);
  trail.forEach((v,i)=>{
   v.visible=ghost.root.visible&&rise>.05&&!after;
   const a=i*2.435+t*2,u=(i*.5341+t*1.16)%1;
   v.position.set(gx+(.25+.44*u)*cos(a),Math.max(0,ghost.root.position.y)+u*2.86,gz+.49*sin(a)-u*(run?2.18:.21));
   v.scale.setScalar((.021+.042*sin(i*3)**2)*sin(PI*u));v.scale.y*=1.8
  });
  return {heat:.69-.59*night+.6*lights,bloom:.26+night*.14,sat:1.13,exposure:.84+.16*night+q(29.62,.3)+q(30.31,.27)+1.58*q(35.86,.18),vig:.39+.21*night}
 }
}};
