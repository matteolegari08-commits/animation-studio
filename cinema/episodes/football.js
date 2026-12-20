import * as T from 'three'
import {group,box,ball,line,torus,cyl,matte,lit,plane,tex,batch,ease,mix,rng} from 'core/kit'
import {createObject} from 'sets/objects'
import {createArchitecture} from 'sets/architecture'
import {sampleAnimation} from 'actors/animations'
import {matchBall} from 'cinema/football-kit'
const rand=rng(54),white=matte(0xf6f1dc),iron=matte(0x243241),red=matte(0xf47931),lamp=lit(0xe4f6ff,3)
function field(scene){
 const turf=tex(1024,1024,c=>{
  for(let i=0;i<16;i++){c.fillStyle=i%2?'#497854':'#55835c';c.fillRect(0,i*64,1024,64)}
  for(let i=0;i<90000;i++){c.fillStyle=i%2?'#d9de9936':'#14271e32';c.fillRect(rand()*1024,rand()*1024,1,3)}
  c.strokeStyle='#e7e5cd';c.lineWidth=3;c.strokeRect(130,100,764,824);c.strokeRect(310,758,404,166);c.strokeRect(401,865,222,59);c.beginPath();c.arc(512,512,102,0,7);c.stroke();c.fillStyle=c.strokeStyle;c.fillRect(130,511,764,3)
 })
 const floor=plane(scene,matte(0xffffff,{map:turf}),0,0,-8,40,40);floor.rotation.x=-Math.PI/2;floor.receiveShadow=true
 const goal=group(scene,0,0,8),net=matte(0xced8d6)
 for(let s of [-3,3]){cyl(goal,white,s,1.14,0,.059,2.28);line(goal,white,[s,2.28,0],[s,0,1.1],.035)}
 box(goal,white,0,2.28,0,6.12,.115,.115)
 for(let i=0;i<=36;i++)box(goal,net,i/6-3,1.14,.55,.013,2.53,.013).rotation.x=-.45
 for(let i=0;i<=15;i++)box(goal,net,0,i*.152,1.1-i*1.1/15,6,.013,.013)
 batch(goal)
 const town=group(scene),academy=group(scene),stands=group(scene),tunnel=group(scene)
 for(let s of [-1,1]){
  for(let j=0;j<8;j++){
   let x=j*4-14
   town.add(createObject('tree',{position:[x,0,s*11],scale:1+rand()*.65}))
   let h=createArchitecture('house',{height:2+rand()*3,wallColor:j%2?'#b69379':'#baa995'}).root;h.position.set(x,0,s*15);town.add(h)
  }
  for(let j=-15;j<=15;j+=2)box(town,iron,j,1.05,s*10,.05,2.1,.05)
  for(let j=0;j<11;j++)box(town,iron,0,.18*j,s*10,32,.016,.02)
  box(academy,iron,0,2.2,s*13,34,4.4,3)
  for(let i=-16;i<17;i++)box(academy,i%4?lit(0xffd697):white,i,2.5,s*11.45,.88,1.36,.1)
  box(academy,white,0,4.4,s*12,34,.21,4)
  for(let j=0;j<5;j++)cyl(academy,red,s*(.42+j*.12),.18,j*1.45-4,.16,.36,.027)
  for(let j=0;j<7;j++){
   box(tunnel,iron,s*1.7,1.8,-j*1.4, .25,3.6,1.4)
   box(tunnel,lamp,s*1.54,1.65,-j*1.4,.04,3.3,.07)
   box(tunnel,iron,0,3.56,-j*1.4,3.5,.18,1.4)
   box(tunnel,lamp,0,3.43,-j*1.4,3.35,.04,.07)
  }
 }
 for(let g of [town,academy,tunnel])batch(g)
 const seats=tex(2048,512,c=>{
  c.fillStyle='#132237';c.fillRect(0,0,2048,512)
  for(let y=0;y<48;y++)for(let x=0;x<220;x++){
   if(x%22<2||y%16<3)continue
   c.fillStyle=['#a45842','#7393aa','#243448','#e7c9a0','#476183'][Math.floor(rand()*5)]
   c.fillRect(x*9.3,y*10.65,7,9);c.fillStyle='#d3b396';c.fillRect(x*9.3+2,y*10.65-2,3,3)
  }
  for(let y of [11,180,350]){c.fillStyle='#7798aa';c.fillRect(0,y,2048,5)}
 });seats.wrapS=T.RepeatWrapping;seats.repeat.x=3
 const bowl=new T.Mesh(new T.CylinderGeometry(23,13,13,64,1,true),new T.MeshBasicMaterial({map:seats,side:T.DoubleSide}));bowl.position.y=6.5;stands.add(bowl)
 for(let i=0;i<48;i++){
  const a=i*Math.PI/24,g=group(stands,21*Math.sin(a),13,21*Math.cos(a));g.rotation.y=a
  box(g,iron,0,.65,0,2.84,.32,6)
  box(g,lamp,0,.38,-2.8,2.73,.11,.14)
  if(i%4===0)for(let k=-3;k<=3;k++)for(let j=0;j<3;j++)box(g,lamp,k*.37,-j*.36,-2.65,.3,.28,.13)
  batch(g)
 }
 return {town,academy,stands,tunnel,goal}
}
const shot=(at,a,b,c,d=c,blur=.86)=>({at:at*1.05,eye:[a,b],aim:[c,d],blur,ease:.12})
const shots=[
 shot(0,[1.55,1.08,-1.34],[1.84,.49,.59],[0,.78,-4.75],[-.6,.68,-3]),
 shot(1.09,[-4.6,.72,-1.44],[-4.5,.97,.53],[-.42,.74,-2.75],[0,.78,-.68]),
 shot(2.16,[2.12,.33,-.14],[1.89,.26,.61],[.13,.29,-.51],[.16,.24,.49]),
 shot(2.667,[-1.28,1.21,-2.6],[-.42,1.7,3.4],[0,1.14,6],[1.2,1.19,8]),
 shot(3.67,[.31,1.46,2],[0,19,1],[0,1.19,0],[0,0,0]),
 shot(5,[0,20,.02],[0,26,.02],[0,0,0]),
 shot(7.98,[0,25,.03],[0,17,.03],[0,0,0]),
 shot(10.73,[-3,1.2,-4],[-1.3,1.14,-2],[0,1.12,0]),
 shot(12.22,[.7,1.66,2.4],[.25,1.48,1.7],[0,1.28,0]),
 shot(13.54,[3.7,.43,-4.8],[3.5,.82,-2.36],[0,.83,-5.7],[0,.84,-3.12]),
 shot(14.93,[-1,1.32,1.62],[.38,.55,2.77],[0,.42,-1.8],[0,.32,.5]),
 shot(16.34,[2.16,.85,-3.2],[.29,1.68,.56],[0,.62,2],[1,1.5,8]),
 shot(17.46,[-.65,1.92,2.4],[.35,1.91,1.98],[0,1.75,0]),
 shot(19.06,[0,15,.1],[0,23,.1],[0,0,0]),
 shot(21.92,[0,17,.05],[0,25,.05],[0,0,0]),
 shot(25.25,[0,24,.04],[0,19,.04],[0,0,0]),
 shot(27.4,[-.62,.21,-2.32],[.32,.27,-1.46],[0,.23,-4],[0,.28,-2.96]),
 shot(28.46,[.17,1.9,-.66],[-.48,1.68,.54],[0,1.68,-2.94],[0,1.64,-1.8]),
 shot(29.69,[.5,1.31,-4.21],[-.29,1.2,-2.51],[0,1.49,.1],[0,2.5,3]),
 shot(30.99,[2.43,2.02,2.93],[-2.63,1.33,3.43],[0,1.66,1],[0,1.62,1]),
 shot(32.63,[-2.8,1.4,-2.65],[1,13,-15],[0,1.53,1],[0,6.3,1],.2)]
function setup({scene,key,rim,hemi,player}){
 const {town,academy,stands,tunnel,goal}=field(scene),orb=matchBall(scene).root
 const cast=[0,1].map(i=>player(scene,{hat:false,skin:i?'#c79376':'#ffe1ba',top:'shirt',topColor:i?'#285274':'#ee5625',bottom:'pants',bottomColor:'#162742',customShoes:true,shoeColor:'#f6e8cd',sole:'#182437',headSize:.85,showScarf:false,showNeck:true}))
 const shadows=[...cast,orb].map(()=>{let a=ball(scene,new T.MeshBasicMaterial({color:0x09180e,transparent:true,opacity:.32}),0,.01,0,.4,.009,.29);a.castShadow=false;return a})
 const sky=new T.Mesh(new T.SphereGeometry(42,32,20),new T.ShaderMaterial({side:T.BackSide,uniforms:{low:{value:new T.Color()},high:{value:new T.Color()}},vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v;uniform vec3 high,low;void main(){gl_FragColor=vec4(mix(low,high,smoothstep(-.1,.55,normalize(v).y)),1.);
 #include <colorspace_fragment>
 }` }));scene.add(sky)
 return time=>{
  const t=time/1.05,pro=t>=27.4,wet=t>=13.54&&t<14.93,train=t>=13.54&&t<17.46,play=t<3.67||train,walk=pro&&t<30.99
  town.visible=t<10.73;academy.visible=!town.visible&&!pro;stands.visible=pro;tunnel.visible=walk;goal.visible=!pro
  scene.fog.density=pro?.017:wet?.069:.035
  const skyCol=pro?0x182338:wet?0x708796:t<10.73||t>=12.22&&t<13.54?0xffd397:0xbadbe0
  scene.fog.color.set(skyCol);sky.material.uniforms.low.value.set(skyCol);sky.material.uniforms.high.value.set(pro?0x030713:0x36557b)
  key.color.set(pro||wet?0xb6d5ff:0xffd697);key.intensity=pro?2.45:wet?1.06:2.26;rim.intensity=pro?3:1.55
  const size=.68+.24*ease(12.2,17.4,t)+.08*ease(27,27.4,t),u=t-(train?16.57:2.65),x=train?.42*Math.sin(5*u):-1*ease(.24,.91,t)*(1-ease(1.21,2.1,t)),z=play?Math.min(u*1.91,.54):walk?t-31.4:pro?1:0
  const kick=ease(-.32,0,u)*(1-ease(.05,.46,u)),m=cast[0],p=sampleAnimation(play?'run':walk?'walk':'idle',play?((u+.54+36)%.72):walk?t%1.2:t%3)
  if(play){
   const f=p.feet[1];f[2]=mix(f[2],.54+u*1.46,kick);f[1]=mix(f[1],.17+Math.max(0,u)*2.8,kick)
   p.hands[0][0]-=.43*kick;p.hands[1][0]+=.32*kick
  }
  m.root.scale.set(size,size*(.95+.05*ease(12,18,t)),size);m.root.rotation.y=play?-.16*Math.sin(u*4):pro?.4*Math.sin(t*2):0
  m.pose(t,{...p,x,z,mood:pro?'relief':t>=17.46?'serious':'smile',pitch:play?.21:t>=17.46&&!pro?.21+.12*Math.sin(t*4):pro?-.26:.04,yaw:.22*Math.sin(t*3),blink:Math.max(0,1-15*Math.abs(t%2.1-1.6))})
  const other=cast[1];other.root.visible=t<2.16;other.root.scale.setScalar(.71);other.root.rotation.y=3.3+t*.52;other.act(t,{x:.43-.56*ease(.5,1.7,t),z:-2.09-t*.4},'walk')
  orb.visible=play
  const flight=Math.max(0,Math.min(.7,u)),bx=x+size*.2,bz=z+.76*size+.16+.16*Math.abs(Math.sin(u*4.363))
  orb.position.set(u<0?bx:.2*size+flight*2.15,.16+flight*5.4-4.9*flight*flight,u<0?bz:.76*size+.16+flight*10.48)
  orb.rotation.set(t*11,.38*t,.2)
  ;[m.root,other.root,orb].forEach((a,i)=>{let b=shadows[i];b.visible=a.visible;b.position.set(a.position.x,.012,a.position.z);b.scale.x=i===2?.165:.4;b.scale.z=i===2?.15:.28})
  return {heat:pro||wet?.05:.41,bloom:pro?.48:.23,vig:.4,sat:.88,exposure:.94+.17*ease(29.65,30.88,t)}
 }
}
const cues=[[0,'How hard is it'],[1,'to actually become'],[2,'a professional footballer?'],[3.32,''],[3.71,'Imagine ten thousand'],[4.97,'boys in England,'],[5.95,'all chasing'],[6.58,'the same dream.'],[7.7,''],[8,'Fewer than one percent'],[9.29,'of boys who play'],[10.26,'get into a'],[10.8,'professional academy.'],[12.23,"You've made it this far."],[13.65,'Years of training,'],[14.94,'early mornings,'],[16.16,'and endless matches.'],[17.49,'Yet only nine percent'],[18.73,'of academy players'],[19.92,'ever make a'],[20.34,'professional appearance.'],[21.9,'And overall?'],[22.92,'Sky Sports estimates'],[24.04,'just six boys'],[24.94,'in ten thousand'],[25.91,'turn pro.'],[27.41,'Making it to the'],[28.18,'Premier League'],[28.94,'is even harder.'],[30.18,'And remember...'],[31.13,'becoming a professional'],[32.35,"doesn't mean becoming"],[33.23,'the next Messi.']]
let atlas={}
function jersey(c,x,y,s,col){
 c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#102236';c.fillRect(-.23,.1,.46,.32);c.fillStyle=col;c.beginPath();c.moveTo(-.39,-.18);for(let p of [[-.19,-.29],[.19,-.29],[.39,-.18],[.34,.1],[.22,.04],[.22,.24],[-.22,.24],[-.22,.04],[-.34,.1]])c.lineTo(...p);c.fill();c.fillStyle='#ffe0b6';c.beginPath();c.arc(0,-.27,.17,0,7);c.fill();c.restore()
}
function grid(c,t){
 const hundred=t>=19.06&&t<21.92,last=t>=21.92,n=hundred?10:100
 if(!atlas[n]){
  const a=document.createElement('canvas');a.width=a.height=1600;let b=a.getContext('2d'),r=rng(12)
  for(let i=0;i<n*n;i++)jersey(b,(i%n+.5)*1600/n,(Math.floor(i/n)+.5)*1600/n,1600/n,i===n*n/2+n/2?'#ff6029':['#c46253','#76b9db','#ffdd8a','#cbd7d1','#7ebdac'][Math.floor(r()*5)])
  atlas[n]=a
 }
 const fade=hundred?ease(19.76,21,t):last?ease(23.62,24.91,t):ease(8.27,9.79,t),zoom=last?ease(24.37,26.83,t):0
 const w=910*(1+zoom*12)*(1+.38*(1-ease(4.85,6.16,t))),s=w/n
 c.save();c.fillStyle='#0c2524';c.globalAlpha=.72;c.fillRect(0,0,1080,1920);c.globalAlpha=1
 c.translate(532-zoom*s*.5,894-zoom*s*.5)
 c.globalAlpha=1-fade;c.drawImage(atlas[n],-w/2,-w/2,w,w);c.globalAlpha=fade
 const picks=hundred?[12,18,24,36,43,55,67,81,89]:last?[4848,4850,4852,5048,5050,5052]:Array.from({length:80},(_,i)=>4650-5+100*Math.floor(i/10)+i%10)
 for(let i of picks){
  let x=(i%n+.5-n/2)*s,y=(Math.floor(i/n)+.5-n/2)*s
  c.fillStyle='#ffe59224';c.beginPath();c.arc(x,y,s*.49,0,7);c.fill()
  jersey(c,x,y,s,i===5050||i===55?'#ff632b':'#ffce61')
 }
 c.restore()
}
function overlay(c,time){
 const t=time/1.05
 c.save()
 if(t>=13.54&&t<14.93){
  c.strokeStyle='#e3f7ff6b';c.lineWidth=2;c.beginPath()
  for(let i=0;i<370;i++){let x=(i*427-530*t+11000)%1100,y=(i*1297+t*2350)%1970;c.moveTo(x,y);c.lineTo(x-7,y+32)}c.stroke()
 }
 c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
 function txt(s,y,n,col='#fff'){c.font='900 '+n+'px "Liberation Sans",Arial';c.lineWidth=.117*n;c.strokeStyle='#081521';c.strokeText(s,526,y,895);c.fillStyle=col;c.fillText(s,526,y,895)}
 if(t>=4.86&&t<10.73||t>=19.06&&t<27.4){
  grid(c,t)
  const [big,sub]=t<8?['10,000','BOYS IN ENGLAND']:t<11?['UNDER 1%','ACADEMY ENTRY  •  ILLUSTRATION']:t<21.92?['9%','OF ACADEMY PLAYERS']:t<23.85?['10,000','BACK TO ALL BOYS']:['0.06%','6 IN 10,000  •  ESTIMATE']
  txt(big,245,143,'#ffdc87');txt(sub,369,46)
 }
 txt(cues.findLast(a=>a[0]<=t)[1],1504,72);c.restore()
}
export default {duration:36,setup,shots,overlay}
