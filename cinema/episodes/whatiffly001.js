import * as T from 'three';
import {V,ease,group} from 'core/kit';
import {jake,mia,chair,trattoria,dinner} from 'cinema/firstdate';
const X=1.145;
const hits=[43/30,260/30,359/30,479/30,631/30];
const shot=(at,eye,end,aim,to=aim,fov=38,roll=0,blur=12)=>({at,eye:[eye,end],aim:[aim,to],fov,roll,blur});
function single(t,s,y,dist,to,ty=y,angle=.61,roll=0){
 const pos=(d,h)=>[s*(X-d*Math.sin(angle)),h,d*Math.cos(angle)];
 return shot(t,pos(dist,y+.2),pos(to,ty+.08),[s*X,y+(s>0?.224:.122),.06],[s*X,ty+(s>0?.224:.122),.06],39,roll,16)
}
const shots=[
 shot(0,[.48,2.01,4.12],[.08,1.805,3.8],[0,1.49,0],[0,1.47,0],39,[-3,0]),
 shot(1.43,[.1,1.53,4.47],[-.64,.77,5.08],[0,1.25,0],[0,1.17,0],41,[4,0]),
 shot(2.93,[-1.68,2.66,9.56],[.12,2.12,9.13],[.04,1.32,0],[.04,1.36,0],40),
 single(4.23,-1,1.56,3.69,3.34,1.59,.48),
 shot(5.36,[.21,.26,1.55],[.38,.33,1.29],[1.005,.354,.288],[1.04,.36,.25],37,[-3,1]),
 single(5.98,1,1.6,3.64,3.25,1.64,.75),
 single(7.23,-1,1.56,3.7,3.4,1.6,.69),
 single(8.65,-1,1.5,4.19,4.76,1.22,.34,[3,0]),
 shot(9.09,[-.62,.21,1.88],[-.86,.26,1.8],[-1.16,.5,.195],[-1.14,.453,.214],37,[1,-3]),
 single(9.67,-1,1.55,3.76,3.38,1.59,.64),
 single(11.95,-1,1.38,4.38,4.97,1.19,.28,[-4,0]),
 shot(12.42,[-1.59,.265,2.36],[-1.12,.311,2.07],[-1.158,.44,0],[-1.124,.37,.11],34,[-5,1]),
 single(13.13,1,1.64,3.19,3.02,1.66,.48),
 single(13.96,-1,1.46,3.61,3.23,1.49,.72,[-1,-3]),
 single(15.95,-1,1.24,5.44,6.11,.94,.18,[4,-1]),
 shot(16.93,[-.56,1.215,4.75],[.845,1.07,4.91],[0,1.272,0],[0,1.17,0],37,[-4,1]),
 single(17.53,-1,1.09,3.56,3.21,1.13,.37),
 single(18.64,1,1.62,3.79,3.41,1.61,.71),
 single(21.03,1,1.46,4.39,4.78,1.3,.33,[-3,1]),
 shot(21.73,[.38,.34,1.44],[.68,.301,1.23],[1.01,.325,.28],[1.025,.34,.294],37,[2,-1]),
 single(22.32,-1,1.185,3.11,2.89,1.195,.35),
 single(23.05,1,1.66,3.62,3.41,1.73,.5),
 single(24.28,1,1.315,5.32,5.86,1.07,.23,[0,4])
];
const lines=[
 [0,0.9,"In this town,"],[0.9,1.59,"every lie"],[1.59,2.92,"doubles your weight."],
 [3.04,3.71,"Jake wanted"],[3.71,4.95,"to impress his date."],
 [6.05,7.13,"Do you work out?"],[7.38,8.63,"Every single day."],
 [10.49,11.03,"I'm actually"],[11.03,11.91,"a millionaire."],
 [14.03,14.95,"And I drive"],[14.95,15.94,"a Lamborghini."],
 [18.78,19.65,"Don't worry."],[19.75,20.98,"I never lie."]
];
// Contact pass for the full-body shots. Solve the rear edge of the sole
// against the floor, then let the larger animated forward kick take over.
// The less extended leg rotates by 0.85 times the kick parameter.
function footContact(t, dropY, kick) {
 const visible=(t>=1.43&&t<2.14)||(t>=8.65&&t<9.67)||(t>=11.95&&t<13.13)||
    (t>=15.95&&t<16.85)||(t>=21.03&&t<22.32)||(t>=24.28&&t<24.84);
 if(!visible)return kick;
 const heel=.303,shin=.700,hip=.715-dropY;
 const angle=Math.acos(hip/Math.hypot(shin,heel))-Math.atan2(heel,shin);
 return Math.max(kick,angle/.85);
}
let camera,people;
function setup({scene,hemi,rim,key,fill}){
 scene.background=new T.Color(0x424784);scene.fog=new T.FogExp2(0x783259,.062);
 hemi.intensity=1.34;key.position.set(-2.2,4.5,4.21);rim.color.set(0xffae71);rim.intensity=3.3;
 fill.color.set(0xffcca2);fill.position.set(1,2.81,1.68);fill.intensity=2.79;
 trattoria(scene);
 const intro=group(scene),date=group(scene);
 const guy=jake(intro,{chef:true}), stool=chair(intro);
 const john=jake(date),girl=mia(date),a=chair(date),b=chair(date,{fragile:true}),food=dinner(date);
 for(const [who,s] of [[john,-1],[a,-1],[girl,1],[b,1]]){
  who.root.position.x=s*X;who.root.rotation.y=-s*1.24
 }
 people=[guy,john,girl];
 scene.onAfterRender=(r,sc,cam)=>{camera=cam};
 return (t,{ramp:R,pulse:P,hold:H,keys:K})=>{
  intro.visible=t<2.93;date.visible=!intro.visible;
  const blink=(...times)=>Math.max(...times.map(x=>P(x,.167)));
  function say(i,j){
   const line=lines.slice(i,j+1).find(([s,e])=>t>=s&&t<e);
   if(!line)return {};
   let [s,e,words]=line,u=(t-s)/(e-s),v=u*words.length,syllable=words[Math.floor(v)].toLowerCase();
   return {open:(.04+.84*speech[Math.min(749,Math.floor(t*30+.001))]/99)*(.7+.3*Math.abs(Math.sin(v*1.47)))*Math.min(1,19*u,21*(1-u)),round:'ouw'.includes(syllable)?.84:.04}
  }
  if(intro.visible){
   let u=R(1.43,1.65),age=t-1.83,f=R(1.83,2.14),y=stool.tick(t,{strain:u,broken:f,age});
   guy.tick(t,{dropY:y,open:t<1.38?.52+.27*Math.sin(t*23):.83,smile:1-u,round:u,raise:u,flail:.86*u,kick:footContact(t,y,f),lean:-.21*u,blink:blink(1.37,2.1),tilt:.14-.29*u,gesture:.85})
  }else{
   const first=R(8.65,8.85),second=R(11.95,12.35),last=R(15.95,16.21),fall=R(16.38,16.85),crash=P(16.79,.335);
   const her=R(21.03,21.46),snap=R(24.44,24.84);
   let dy=a.tick(t,{strain:.24*first+.63*second+.13*last+.11*P(8.69)+.12*P(12.12),broken:fall,age:t-16.38});
   const ey=b.tick(t,{strain:.14+.08*P(5.45)+.49*her+.14*P(21.92)+.24*R(23.94,24.44),broken:snap,age:t-24.44});
   const h=H(8.66,8.87,9.7,10.06)+H(12,12.4,13.16,13.89)+H(15.97,16.13,16.65,17.1);
   const embarrassed=H(16.98,17.38,19.28,20.48),proud=H(7.31,7.61,8.54,8.71)+H(10.03,10.5,11.9,12.14)+H(13.94,14.4,15.92,16.13);
   john.tick(t,{dropY:dy-.065*P(16.89),yaw:-.396-.31*h-.21*embarrassed-.16*her+.089*sin(t*3),
    nod:.25*h-.14*proud+.22*embarrassed-.125*H(18.4,18.79,25,26)+.081*P(7.85),
    lean:-.099*proud-.225*last+.22*fall+.136*crash,tilt:-.14+.24*proud+.202*embarrassed,
    gaze:.6-.98*h-.86*embarrassed-.81*H(4.44,4.53,4.76,4.92),down:.89*h+.78*embarrassed-.61*R(18.51,18.72),
    blink:blink(3.47,4.65,5.2,6.74,7.24,8.81,9.84,11.99,13.68,16.71,17.17,18.27,19.63,22.48),
    raise:.27+.76*h+.62*proud+.57*her,doubt:.59*proud+.77*her,smile:.5+.5*proud-1.15*h-1.22*embarrassed-.69*her,
    sweat:H(4.26,5.28,5.29,5.46)+H(9.75,10.63,10.68,10.99)+H(17.41,18.57,18.72,19.13),
    gesture:.83*H(4.46,4.86,5.26,5.67)+.81*proud,flail:H(16.04,16.42,16.95,17.53),kick:footContact(t,dy,fall+.22*crash),
    open:.08+.52*h+.73*H(16.1,16.31,16.95,17.54),round:h,...say(6,10)});
   const curious=H(5.8,6.16,7.17,7.44),wary=H(9.18,10,15.8,16.26),shock=H(16.09,16.51,17.69,18.64),nice=H(18.45,18.96,21,21.32),fake=H(22.9,23.54,24.42,24.55);
   girl.tick(t,{dropY:ey,yaw:.41+.13*curious+.315*her-.16*fake,
    nod:.109*curious+.23*fall-.196*nice+.08*P(19.2)-.35*snap,lean:.081*curious-.163*shock-.18*snap,tilt:.13-.31*wary+.125*nice-.17*her+.093*fake,
    gaze:-.55+.97*H(21,21.23,22.88,23.24)-.25*fake,down:.55*fall+.41*her-.86*fake,
    blink:blink(3.18,4,5.97,7.19,9.11,12.32,13.64,15.86,17.41,18.75,20.13,21.21,23.48,23.68,24.57),
    raise:.32+.43*curious+.87*shock+.54*her,doubt:.88*wary+.51*curious-.65*fake,smile:.59-.98*wary-.83*shock+.35*nice-.84*her+1.25*fake-.73*snap,
    open:.045+.7*shock+.28*fake+.73*snap,round:shock+snap,gesture:.64*curious+.85*nice,
    sweat:H(23.14,24.19,24.5,24.88),flail:.75*shock+R(24.44,24.64),kick:footContact(t,ey,snap),...say(5,5),...say(11,12)});
   food.tick(t,{shake:P(8.74,.51)*.25+P(12.18,.82)+P(16.7,.76)+snap,jump:t-16.77})
  }
  return {heat:.53,sat:1.04,bloom:.23,exposure:.785,vig:.5}
 }
}
const {sin}=Math;
function overlay(c,t){
 const i=shots.findLastIndex(x=>t>=x.at);
 c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
 const label=(txt,x,y,size,color)=>{
  c.font=size+'px Lilita';c.strokeStyle='#200f22';c.lineWidth=16;c.strokeText(txt,x,y+5);c.fillStyle=color;c.fillText(txt,x,y)
 };
 for(const k of (i<2?[0]:i===2?[1,2]:[4,8,11,15,19].includes(i)?[]:[5,12,17,18,21,22].includes(i)?[2]:[1])){
  const who=people[k],pt=who.head.localToWorld(V(0,k===2?.931:.741,0)).project(camera);
  let arr=k===0?hits.slice(0,1):k===1?hits.slice(1,4):hits.slice(4),n=arr.filter(x=>t+.000001>=x).length;
  let age=t-arr[n-1],pop=age>=0&&age<.38?sin(age/.38*Math.PI):0;
  let scale=(i===2?.84:1)+.14*pop;
  const x=Math.max(188,Math.min(810,(pt.x+1)*540)),y=Math.max(204,(1-pt.y)*960-98);
  let color=pop>.02?'#fff5cd':['#76ffe0','#ffd353','#ff9a4f','#ff565e'][n];
  c.save();c.translate(x,y);c.scale(scale,scale);
  if(pop){
   for(let j=0;j<10;j++){c.rotate(Math.PI/5);c.fillStyle='#ffdd53';c.fillRect(0,103+pop*26,11,44*pop)}
  }
  c.beginPath();c.roundRect(-155,-64,310,126,37);c.fillStyle='#18142e';c.fill();
  c.strokeStyle=color;c.lineWidth=7;c.stroke();
  c.beginPath();c.moveTo(-20,63);c.lineTo(0,83);c.lineTo(20,63);c.fillStyle=color;c.fill();
  c.fillStyle=color;c.font='98px Lilita';c.fillText(String(60*2**n),-35,3);
  c.font='53px Lilita';c.fillText('kg',90,12);c.restore()
 }
 if(t<1.39){
  c.save();c.translate(485,1096);c.rotate(-.083);
  c.beginPath();c.roundRect(-254,-62,508,125,47);c.moveTo(98,-50);c.lineTo(129,-117);c.lineTo(152,-53);
  c.fillStyle='#fff9df';c.strokeStyle='#261227';c.lineWidth=10;c.stroke();c.fill();
  c.font='71px Lilita';c.fillStyle='#be1845';c.fillText("I'm on a diet!",0,0);c.restore()
 }
 const line=lines.find(([a,b])=>t>=a&&t<b);
 if(line){
  let [a,b,txt]=line;
  const words=txt.split(' '),u=(t-a)/(b-a);
  c.save();c.translate(499,1388);c.scale(1+.048*sin(Math.PI*Math.min(1,u*5)),1+.048*sin(Math.PI*Math.min(1,u*5)));
  c.font='94px Lilita';let wid=c.measureText(txt).width;
  if(wid>804)c.scale(804/wid,804/wid);
  let offset=-wid/2,count=0;
  for(let w of words){
   const width=c.measureText(w).width;
   label(w,offset+width/2,0,94,count<=u*txt.length&&u*txt.length<count+w.length+1?'#ffde40':'#fff9ec');
   offset+=width+c.measureText(' ').width;count+=w.length+1
  }
  c.restore()
 }
}
export default {duration:25,shots,setup,overlay,cues:[]}
// Recorded dialogue amplitude by frame, 30 Hz
const speech=[11, 57, 74, 68, 67, 80, 92, 98, 98, 93, 75, 66, 50, 40, 60, 85, 95, 89, 84, 82, 82, 83, 74, 68, 36, 5, 16, 80, 97, 93, 92, 73, 63, 62, 78, 92, 89, 78, 76, 93, 98, 99, 99, 99, 98, 95, 81, 52, 32, 48, 76, 95, 99, 89, 54, 64, 92, 97, 92, 87, 80, 84, 92, 91, 90, 84, 79, 84, 96, 99, 95, 84, 83, 80, 67, 35, 34, 46, 34, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 44, 58, 60, 79, 95, 96, 84, 59, 29, 43, 73, 94, 97, 93, 90, 88, 68, 57, 61, 76, 90, 92, 83, 73, 55, 31, 47, 79, 96, 94, 77, 70, 66, 75, 76, 66, 48, 14, 11, 54, 86, 87, 79, 69, 48, 29, 16, 23, 24, 14, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 29, 42, 32, 57, 76, 80, 80, 84, 88, 91, 87, 69, 60, 80, 81, 52, 16, 30, 75, 91, 82, 79, 86, 93, 94, 84, 64, 35, 13, 32, 26, 9, 1, 0, 0, 0, 0, 2, 12, 29, 74, 90, 85, 59, 43, 45, 64, 74, 59, 60, 69, 68, 67, 65, 64, 67, 61, 60, 63, 59, 65, 71, 67, 51, 49, 67, 78, 79, 79, 79, 80, 82, 89, 83, 68, 40, 19, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 15, 78, 98, 93, 75, 80, 88, 91, 81, 47, 62, 68, 80, 90, 97, 99, 96, 85, 86, 90, 94, 97, 93, 83, 80, 86, 94, 85, 77, 80, 69, 55, 41, 36, 31, 17, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 14, 72, 96, 99, 99, 99, 99, 97, 88, 72, 71, 82, 90, 75, 80, 92, 85, 95, 96, 84, 63, 59, 82, 96, 99, 97, 85, 69, 85, 90, 86, 90, 95, 97, 92, 75, 67, 77, 77, 64, 47, 35, 62, 85, 92, 89, 85, 79, 71, 54, 37, 18, 16, 12, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 18, 78, 96, 94, 97, 98, 90, 70, 67, 72, 78, 83, 78, 71, 64, 61, 64, 70, 67, 62, 64, 66, 47, 15, 6, 1, 0, 0, 0, 13, 69, 94, 89, 84, 86, 90, 93, 96, 96, 94, 97, 99, 96, 84, 73, 80, 87, 82, 72, 71, 74, 74, 73, 71, 69, 61, 57, 51, 53, 55, 27, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
