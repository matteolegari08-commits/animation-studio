import * as T from 'three';
import {V,ball,box,cyl,mesh,group,line,link,lit,matte,torus,halo,batch,tex,fabric,rng,plane} from 'core/kit';
import {ring,shade,lathe,saucer,decal,pastry} from 'cinema/bakery';

const gold=matte(0xffbc47,{metalness:.4,roughness:.27}), ink=matte(0x200f22), cream=matte(0xffedd2);
const both=[-1,1], {sin,cos,PI}=Math;
function arc(p,m,points,r){
 return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>V(...a))),16,r,9),m)
}
// Canvas mapped on the cheek surface. The nose, lashes, eyes and brows are separate meshes.
function complexion(girl,chef,skinTone){
 const tone=skinTone??(girl?'#bc6040':'#f1996c'), canvas=tex(1024,512,()=>{}), c=canvas.image.getContext('2d');
 function draw(smile,open,round){
  c.fillStyle=tone;c.fillRect(0,0,1024,512);
  c.save();c.translate(256,256);c.scale(163,163);
  for(const s of both){
   const blush=c.createRadialGradient(.61*s,.215,0,.61*s,.215,.32);
   blush.addColorStop(0,girl?'#e83a51ca':'#fb5455ad');blush.addColorStop(1,'#ff424200');
   c.fillStyle=blush;c.fillRect(.61*s-.33,-.14,.66,.72);
   c.fillStyle=girl?'#652435':'#ba5140';
   for(const [x,y] of [[.5,.21],[.61,.26],[.68,.17]]){c.beginPath();c.arc(x*s,y,.018,0,7);c.fill()}
  }
  c.translate(0,.39);c.lineJoin=c.lineCap='round';
  let w=(.207+.078*Math.abs(smile)+.045*open)*(1-.59*round),lift=.139*smile,h=.015+open*.27;
  c.beginPath();c.moveTo(-w,-lift);c.quadraticCurveTo(0,lift-h*.45,w,-lift);
  c.bezierCurveTo(w*.8,h+lift*.28,-w*.8,h+lift*.28,-w,-lift);
  c.fillStyle='#380f25';c.fill();c.strokeStyle=girl?'#8f213d':'#632635';c.lineWidth=girl?.05:.027;c.stroke();
  if(open>.12){
   c.clip(); c.fillStyle='#f65d69';c.beginPath();c.ellipse(0,h*.88,w*.71,h*.38,0,0,7);c.fill();
   if(round<.58){c.fillStyle='#fff9dc';c.beginPath();c.moveTo(-w,-lift-.12);c.lineTo(w,-lift-.12);c.lineTo(w,-lift+.055);c.quadraticCurveTo(0,lift+.07,-w,-lift+.055);c.fill()}
  }
  c.restore();canvas.needsUpdate=true
 }
 return {tone,draw,mat:matte(0xffffff,{map:canvas,roughness:.68})}
}
export const jake=(p,o)=>diner(p,false,o);
export const mia=(p,o)=>diner(p,true,o);
function diner(p,girl,{chef=false,skinTone,hairColor,shirtColor,pantsColor,eyeColor,scale=1}={}){
 const root=group(p),hips=group(root),chest=group(hips),head=group(chest,0,1.14,0);
 const face=complexion(girl,chef,skinTone), skin=matte(face.tone), hair=matte(hairColor??(girl?0x321427:0x432028),{roughness:.46}),
 cloth=fabric(shirtColor??(girl?'#f89918':chef?'#ec5143':'#057d82')),pants=matte(pantsColor??(girl?0x842544:0x192743));
 const dark=matte(girl?0x51182d:0x32151b),shoe=matte(0x361b29,{roughness:.28});
 ball(head,face.mat,0,0,0,.423,.465,.408,64);
 ball(head,girl?0xc55942:0xf18a64,0,-.068,.402,.067,.053,.063);
 const eyes=[],arms=[],legs=[];
 for(const s of both){
  ball(head,skin,s*.408,-.054,-.02,.083,.101,.064);
  ball(head,girl?0x8c3830:0xc96049,s*.438,-.055,.019,.041,.061,.03);
  if(girl) torus(head,gold,s*.441,-.193,.012,.069,.014).rotation.y=.52*s;
  const socket=group(head,.158*s,.024,.37);socket.rotation.y=.35*s;
  ball(socket,ink,0,.009,0,.126,.153,.063);
  ball(socket,0xfff8ee,0,0,.004,.123,.149,.063);
  if(girl)arc(socket,ink,[[.06*s,.122,0],[.119*s,.085,.012],[.153*s,.103,0]],.012);
  const pupil=group(socket);
  ball(pupil,ink,0,0,0,.076,.094,.035);
  ball(pupil,eyeColor??(girl?0x9a4716:0x147e82),0,-.004,.01,.068,.084,.032);
  ball(pupil,ink,0,.006,.02,.055,.073,.03);
  ball(pupil,lit(0xffffff,1.6),-.024,.042,.049,.022);
  ball(pupil,lit(0xffffff),.027,-.023,.049,.009);
  const brow=group(head,s*.158,.2,.34);
  arc(brow,hair,[[-.093,0,0],[-.025,.028,.008],[.05,.026,.008],[.1,0,0]],girl?.016:.024);
  eyes.push({socket,pupil,brow,s});
  // Seated tailoring, shoe soles and cuffs
  const leg=group(hips,.143*s,.09,.04);
  ball(leg,pants,0,0,.2,.125,.116,.308);
  ball(leg,pants,0,-.253,.42,.099,.31,.102);
  ball(leg,shoe,0,-.599,.49,.108,.096,.197);
  box(leg,girl?0x351322:0xf9dfaa,0,-.673,.49,.213,.053,.37,.025);
  for(let n=0;n<3;n++)box(leg,girl?gold:cream,0,-.538+n*.007,.585-n*.037,.113,.013,.017,.006);
  legs.push({leg,s});
  const hand=group(chest),upper=cyl(chest,cloth,0,0,0,.089,1,.079),lower=cyl(chest,girl?skin:cloth,0,0,0,.08,1,.063);
  const elbow=ball(chest,cloth,0,0,0,.084);
  ball(hand,skin,0,0,0,.083,.093,.092);
  ball(hand,skin,-s*.058,.049,.026,.041,.055,.041);
  for(let k=0;k<3;k++)ball(hand,skin,s*.024,.05-.044*k,.057,.058,.027,.049);
  arms.push({s,upper,lower,hand,elbow});
 }
 ball(head,hair,0,.114,-.143,.454,.434,.397);
 if(girl){
  const rand=rng(43);
  for(let i=0;i<18;i++){
   const a=PI*i/9;
   ball(head,i%3?hair:dark,.335*cos(a),.448+.19*sin(a),-.104+.12*sin(2*a),.137+rand()*.05,.145,.207);
  }
  ring(head,gold,.027,.557,-.119,.229,.031);
  for(let i=0;i<10;i++)ball(head,i%2?hair:dark,.04+.129*cos(i*PI/5),.695+.102*sin(i*PI/5),-.11,.141,.129,.15);
  for(let s of both){
   ball(head,hair,s*.222,.343,.215,.254,.12,.166).rotation.z=-s*.39;
   arc(head,hair,[[.345*s,.281,.171],[.398*s,.163,.16],[.376*s,.035,.153],[.4*s,-.035,.13]],.026)
  }
 }else{
  for(const s of both)ball(head,hair,s*.356,.176,.007,.084,.193,.199);
  for(let i=0;i<5;i++){
   const tuft=ball(head,i===3?dark:hair,-.29+i*.126,.366+.107*sin(i*.88),.175,.169,.145,.211);
   tuft.rotation.z=.57;tuft.rotation.x=.12
  }
  ball(head,hair,-.09,.408,.263,.335,.132,.16).rotation.z=.34;
  ball(head,hair,.21,.529,.101,.24,.093,.117).rotation.z=.48;
  if(chef){
   for(const s of both)torus(head,gold,s*.17,.018,.446,.151,.012).rotation.y=.31*s;
   line(head,gold,[-.04,.04,.48],[.04,.04,.48],.012);
   for(let i=0;i<9;i++)ball(head,0xf83983,.22*sin(i*3),-.208+.032*cos(i),.296+.063*(1-Math.abs(sin(i*3))),.022)
  }
 }
 const drop=ball(head,0x88e9ff,-.333,.1,.24,.03,.062,.032);
 cyl(chest,skin,0,.754,0,.111,.266);
 ball(chest,cloth,0,.397,0,.298,.407,.205);
 ball(hips,pants,0,.108,0,.283,.119,.211);
 if(girl){
  ball(chest,skin,0,.699,0,.188,.09,.136);
  arc(chest,gold,[[-.145,.735,.061],[-.086,.648,.161],[0,.6,.185],[.086,.648,.161],[.145,.735,.061]],.009);
  ball(chest,gold,0,.588,.194,.036,.047,.016);
  ball(hips,cloth,0,.156,.174,.304,.116,.305)
 }else{
  for(let s of both)box(chest,cream,s*.084,.676,.14,.132,.171,.053,.023).rotation.z=-s*.54;
  for(let n=0;n<3;n++)ball(chest,gold,0,.218+.106*n,.197,.018);
  for(let s of both)ball(chest,0xe53046,s*.072,.649,.206,.083,.065,.044).rotation.z=.29*s;
  ball(chest,0xb71435,0,.65,.235,.043)
 }
 const treat=chef?pastry(chest):null;
 if(treat){treat.scale.setScalar(.52);treat.rotation.x=1.1;treat.position.set(.192,.458,.391)}
 function tick(t,{dropY=0,yaw=0,tilt=0,nod=0,lean=0,roll=0,gaze=0,down=0,blink=0,raise=0,doubt=0,smile=.6,open=0,round=0,sweat=0,gesture=0,flail=0,kick=0}={}){
  hips.position.y=.625-dropY;
  chest.rotation.set(lean+.013*sin(4*t),0,roll);
  head.rotation.set(nod+.018*sin(3.8*t),yaw,tilt+.015*sin(5*t),'YXZ');
  face.draw(smile,open,round);drop.visible=sweat>0;drop.position.y=.14-.23*sweat;
  for(const {socket,pupil,brow,s} of eyes){
   socket.scale.y=Math.max(.08,(1-blink)*(1+.12*raise-.26*doubt));
   socket.children[1].visible=blink<.72;pupil.visible=blink<.72;pupil.position.set(gaze*.042-.012*s,-down*.046,.052-.01*Math.abs(gaze));
   brow.position.y=.202+.055*raise+s*.058*doubt;
   brow.position.z=.347-.77*(brow.position.y-.202);
   brow.rotation.set(-.42,.383*s,-s*.22*raise+.22*doubt,'YXZ')
  }
  for(const {s,upper,lower,hand,elbow} of arms){
   let u=s===(girl?1:-1)?gesture:0;
   let a=V(.224*s,.613,0),b=V(s*(.339+.18*flail),.29+.14*u+.33*flail,.095+.04*cos(5*t)),
    d=V(s*(.25+.41*flail-.117*u),.261+.372*u+.646*flail+.017*sin(6*t+s),.422-.148*u-.33*flail);
   if(chef&&s===1)d.set(.31,.445,.357);
   link(upper,a,b);link(lower,b,d);elbow.position.copy(b);hand.position.copy(d)
  }
  for(const {leg,s} of legs)leg.rotation.set(-kick*(.99+.14*s),s*(.12+kick*.39),0)
 }
 root.scale.setScalar(Number.isFinite(scale)?Math.max(.5,Math.min(2,scale)):1);tick(0);return {root,head,tick,hips,chest,arms,legs}
}

export function chair(parent,{fragile=false}={}){
 const root=group(parent),seat=group(root),back=group(seat,0,0,-.268);
 const wood=fabric(fragile?'#a95328':'#723020','wood'),red=fabric('#9c2040'),legs=[],bits=[],rand=rng(29);
 box(seat,wood,0,-.097,0,.689,.102,.626,.034);
 box(seat,red,0,-.035,0,.694,.092,.64,.043);
 for(const s of both){
  cyl(back,wood,s*.292,.412,0,.031,.9);
  ball(back,gold,s*.292,.86,0,.045)
 }
 box(back,wood,0,.61,0,.67,.427,.101,.05);
 box(back,red,0,.613,.049,.603,.37,.075,.037);
 for(let i=-2;i<=2;i++)ball(back,gold,i*.12,.614,.084,.013);
 for(const x of both)for(const z of both){
  const upper=group(root),lower=group(root),sg=fragile?.76:1;
  for(const a of [upper,lower]){box(a,wood,0,0,0,.069*sg,1,.072*sg,.008)}
  box(lower,gold,0,-.404,0,.072*sg,.181,.074*sg,.008);
  if(fragile&&x===1){
   for(let j=0;j<3;j++)box(lower,j===1?0xfead31:0xffe6a8,0,.166+j*.124,0,.071,.137,.071,.009).rotation.z=(j-1)*.067;
   for(let j=0;j<3;j++)box(upper,ink,.028,-.427+j*.085,0,.006,.12,.014).rotation.x=.88*(j%2?1:-1)
  }
  legs.push({x,z,upper,lower})
 }
 for(let i=0;i<32;i++){
  const a=box(root,i%2?wood:0xf9aa56,0,0,0,.018,.034+.11*rand(),.018);
  bits.push([a,rand()*6.28,rand(),rand()])
 }
 shade(root,0,.008,0,1.58,1.49,.79);
 function tick(t,{strain=0,broken=0,age=-1}={}){
  const dropY=.139*strain+(.483-.139*strain)*broken;
  seat.position.y=.625-dropY;back.rotation.x=-.14-.21*strain-1.23*broken;
  for(const {x,z,upper,lower} of legs){
   const f=.28*x,j=.24*z,h=seat.position.y-.124, bend=Math.sqrt(Math.max(0,.251**2-(h/2)**2));
   const a=V(f,h,j),b=V(f+x*bend*.87,h*.5+.021,j+z*bend*.47),d=V(f+x*.04,.009,j+z*.04);
   if(broken>0)d.add(V(.35*broken*x,0,z*.19*broken));
   for(const [part,from,to] of [[upper,b,a],[lower,d,b]])link(part,from,to)
  }
  for(const [a,angle,v,w] of bits){
   a.visible=age>=0&&age<1.6;
   const u=Math.min(.59+.29*v,Math.max(0,age)),r=.23+(.49+v)*u;
   a.position.set(cos(angle)*r,Math.max(.019,.37+u*(1+w*2.7)-6.3*u*u),sin(angle)*r);
   a.rotation.set(u*13,angle,a.position.y<.03?PI/2:angle+u*5)
  }return dropY
 }
 tick(0);return {root,tick}
}
export function trattoria(p){
 const root=group(p),set=group(root),city=group(root),rand=rng(12);
 const walnut=fabric('#793d2b','wood'),brass=matte(0xd57733,{metalness:.34}),wall=matte(0x073942),
 bulb=lit(0xffc15e,3.8),frame=matte(0x351626),lights=[bulb,lit(0xff7954,2),lit(0x4ab4d6,1.8)];
 const floors=[0xbd7755,0xa96a49,0x985139].map(x=>matte(x,{roughness:.31}));
 for(let i=-11;i<19;i++)for(let j=-2;j<3;j++)box(set,floors[Math.floor(rand()*3)],j*2.69+(i%2)*.84,-.049,i*.353,2.685,.098,.35);
 for(let i=-13;i<=13;i++){
  const x=i*.99,y=rand()*2.9+2.6,z=-6-rand()*3;
  box(city,0x182548,x,y/2,z,.94,y,.6);
  for(let n=0;n<12;n++)box(city,lights[n%3],x+.56*(rand()-.5),y*rand(),z+.316,.086,.146,.02)
 }
 for(const s of both){
  const side=group(root,5.4*s,0,0);side.rotation.y=-s*PI/2;
  box(side,wall,0,2.5,0,11,5,.25);
  for(let j=-3;j<4;j++){
   box(side,walnut,j*1.41,2.28,.14,1.09,1.64,.07);
   box(side,brass,j*1.41,2.28,.19,.97,1.54,.05);
   box(side,frame,j*1.41,2.28,.24,.928,1.5,.06);
   ball(side,lights[1],j*1.41,2.54,.28,.317,.311,.018);
   for(let i=-1;i<2;i++)box(side,bulb,j*1.41,1.829+i*.084,.28,.49-i*.13,.017,.025)
  }
 }
 for(let i=-4;i<=4;i++){
  let x=i*1.56;
  box(set,frame,x,.582,-3.04,1.56,1.16,.22);
  box(set,brass,x,1.16,-3.03,1.56,.058,.25);
  box(set,walnut,x,2.7,-3.05,.104,3.16,.129);
  box(set,brass,x,2.49,-3.04,1.56,.049,.117);
  box(set,wall,x,.37,-2.36,1.562,.694,1.139);
  box(set,0x841d3c,x,.71,-2.374,1.56,.202,1.138,.061);
  for(let j=-3;j<=3;j++)box(set,0x9b2b40,x+.221*j,1.061,-2.87,.22,.79,.193,.085);
  let y=2.86+.25*cos(i*4);
  cyl(set,frame,x,y+.741,-1.62,.015,1.49);
  cyl(set,brass,x,y+.101,-1.62,.314,.273,.098);
  ball(set,bulb,x,y-.057,-1.62,.134);
  halo(set,0xff963a,x,y-.08,-1.57,1.64,.45);
  for(let k=0;k<6;k++){
   let a=x+k*.26,h=2.32+.18*cos(k*PI/3);
   ball(set,bulb,a,h,-2.909,.034,.044,.034,10);halo(set,0xff9023,a,h,-2.86,.46,.54);
   line(set,frame,[a,h+.048,-2.909],[a+.26,2.368+.18*cos((k+1)*PI/3),-2.909],.009)
  }
  if(i%2){
   cyl(set,walnut,x,1.051,-1.446,.555,.077);
   cyl(set,brass,x,.522,-1.446,.05,1.05);
   cyl(set,cream,x,1.225,-1.446,.061,.274);
   ball(set,bulb,x,1.4,-1.446,.038,.071,.038);
   halo(set,0xff9f33,x,1.41,-1.416,.779)
  }
 }
 for(let s of both)for(let k=0;k<3;k++){
  const x=s*(2.5+1.2*k),z=k*.6-1;
  cyl(set,0xb04625,x,.32,z,.22,.64,.323);
  for(let i=0;i<14;i++){
   let a=i*2.4;
   ball(set,i%2?0x127557:0x539432,x+.24*cos(a),1.01+rand()*.31,z+.19*sin(a),.149,.62,.061,12).rotation.set(.6*sin(a),a,-.62*cos(a))
  }
 }
 set.traverse(a=>{a.castShadow=false});city.traverse(a=>{a.castShadow=a.receiveShadow=false});
 batch(set);batch(city);
 return {root}
}
export function dinner(p){
 const root=group(p),table=group(root),ware=[];
 const copper=matte(0xb45125,{metalness:.54,roughness:.23}),top=fabric('#f3c08a','wood');
 cyl(table,copper,0,.543,0,.075,1.083);
 cyl(table,copper,0,.044,0,.376,.083,.237);
 cyl(table,top,0,1.076,0,.672,.092,.672,64);
 ring(table,gold,0,1.069,0,.671,.011);
 shade(root,0,.006,0,1.66,1.3,.65);
 for(const s of both){
  let dish=saucer(table,.36*s,1.124,.047);dish.scale.setScalar(.595);
  for(let i=0;i<7;i++)ball(dish,i%2?0xe9491e:0xfab837,.135*cos(i*2),.069,.132*sin(i*2),.094,.056,.079,14);
  for(let n=0;n<3;n++)ball(dish,0x419532,.06*cos(n*2),.119,.053*sin(n*2),.081,.018,.031).rotation.y=-n*2;
  ware.push(dish);
  const glass=group(table,s*.269,1.124,-.328);
  const crystal=matte(0xbbefff,{transparent:true,opacity:.32,roughness:.14,depthWrite:false});
  cyl(glass,crystal,0,.158,0,.084,.316,.101);
  cyl(glass,0xa10735,0,.085,0,.082,.163,.088);
  ring(glass,cream,0,.315,0,.101,.004);
  cyl(glass,lit(0xffe3ce),-.044,.193,.081,.006,.16);
  ware.push(glass);
  box(table,cream,.28*s,1.13,.377,.245,.016,.111,.008);
  box(table,gold,.28*s,1.144,.377,.267,.013,.024,.005)
 }
 cyl(table,cream,0,1.247,.026,.067,.25);
 ball(table,lit(0xffbb33,5),0,1.422,.026,.029,.067,.029);
 const flame=halo(table,0xff8134,0,1.423,.066,.732,.61);
 return {root,tick(t,{shake=0,jump=-1}={}){
  flame.material.opacity=.58+.085*sin(t*24);table.rotation.z=shake*.035*sin(48*t);
  ware.forEach((v,i)=>{
   let a=Math.max(0,jump-.029*i),f=Math.max(0,a*(2.86+i*.23-6*a));
   v.position.y=1.124+f;v.rotation.z=(i<2?1:-1)*f*1.46
  })
 }}
}
