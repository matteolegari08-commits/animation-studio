import * as T from 'three'
import {group,box,ball,line,torus,cyl,matte,lit,plane,tex,batch,ease,mix,rng} from 'core/kit'
import {createObject} from 'sets/objects'
import {createArchitecture} from 'sets/architecture'
const R=rng(245),K=28/26.5,ink=matte(0x102039),iv=matte(0xfff6df),gold=matte(0xffc326),red=matte(0xff2450),teal=matte(0x00b5ab)
const shot=(at,a,b,c,d=c,blur=1.1)=>({at:at*K,eye:[a,b],aim:[c,d],blur,ease:.15})
const shots=[
 shot(0,[.72,1.64,4.52],[.08,1.51,3.8],[0,1.35,0]),
 shot(.65,[.08,1.51,3.8],[-3.97,1.39,3.77],[0,1.35,0],[0,1.28,0]),
 shot(2.07,[-2.45,2,2.38],[.47,1.97,2.45],[0,1.8,0]),
 shot(3.66,[1.6,2.44,4.5],[-.64,1.61,3.79],[0,1.29,0]),
 shot(4.99,[.7,4.93,2.16],[-.4,4.33,1.21],[0,.64,-.25]),
 shot(6.14,[-.76,1.72,4.15],[.4,1.86,2.72],[1.33,1.43,-.3],[1.34,1.69,-.3]),
 shot(7.31,[.52,1.31,6.37],[1.31,1.69,6.12],[.6,1.36,0]),
 shot(8.64,[.71,1.72,2.48],[.58,1.91,1.95],[1.34,1.74,-.3]),
 shot(9.68,[.92,1.84,2.66],[.33,1.99,1.94],[0,1.86,0]),
 shot(10.91,[-2.21,1.17,4.14],[.44,1.49,3.91],[0,1.33,0]),
 shot(13.04,[.11,1.6,5.21],[2.65,1.91,4.47],[0,1.34,0]),
 shot(15.43,[2.27,1.92,1.62],[1.65,1.94,1.03],[0,1.91,.37]),
 shot(16.84,[1.65,1.94,1.03],[1.21,1.98,1.47],[0,1.94,.39]),
 shot(17.47,[0,0,6],[1.2,.6,4],[0,0,0]),
 shot(19.49,[1.2,.6,4],[2.7,.3,4.6],[0,0,0]),
 shot(21.07,[.46,2,2.41],[0,1.99,1.97],[0,1.89,0]),
 shot(21.98,[4.96,1.1,.94],[4.42,1.4,1.31],[0,1.22,.16]),
 shot(23.23,[1.28,1.59,3.1],[.24,1.56,2.81],[0,1.62,0]),
 shot(24.47,[.07,1.55,3.23],[-.91,1.56,3.83],[0,1.51,0]),
 shot(25.21,[-.35,1.65,7.36],[-.27,1.44,7.46],[.92,1.35,0],[1.18,1.36,0]),
 shot(26.04,[.69,1.84,2.84],[.16,1.92,2.07],[0,1.91,0])]
function city(root){
 const road=createArchitecture('road',{width:6,depth:48}).root
 road.rotation.y=Math.PI/2;road.position.set(0,-.105,-4.63);root.add(road)
 const tile=matte(0xdac9b6),glass=matte(0x095598),stripe=matte(0xff6233)
 for(let s of [1,-1]){
  box(root,tile,0,-.11,s>0?1.38:-10.82,44,.22,6.17)
  for(let j=-10;j<=10;j++)box(root,iv,j*1.72,.002,s>0?1.4:-10.82,.018,.006,6)
  for(let j=-4;j<=4;j++){
   let x=j*4.4,z=s>0?12:-13
   const h=createArchitecture('building',{width:4.34,depth:4,height:2.33,floors:2+Math.floor(R()*3),wallColor:['#ff7041','#119dd1','#f6bf37','#22bda7','#ff546b'][j+4>4?j-1:j+4]}).root
   h.position.set(x,0,z);root.add(h)
   for(let k=-4;k<=4;k++)box(root,k%2?iv:stripe,x+k*.45,2.1,z-s*2.39,.45,.16,.89).rotation.x=-s*.18
   if(j%2)root.add(createObject('tree',{scale:1.55,position:[x,0,s>0?8.54:-8.32],color:'#47c821'}))
  }
 }
 for(let i=0;i<8;i++)box(root,iv,3,-.022,-2.05-i*.71,2.15,.012,.34)
 for(let x of [-2.9,5.1]){
  cyl(root,ink,x,1.61,-1.34,.052,3.22);ball(root,iv,x,3.26,-1.34,.19)
  box(root,ink,x,2.62,-1.3,.32,.81,.21,.05)
  for(let j=0;j<3;j++)ball(root,lit([0xff1326,0xffcb16,0x05db65][j]),x,2.88-j*.25,-1.17,.094,.094,.04)
 }
 batch(root)
 return [gold,red,teal].map(m=>{
  let car=group(root)
  box(car,m,0,.49,0,3.61,.68,1.52,.23);box(car,glass,0,.92,0,2.07,.75,1.4,.2);box(car,m,0,1.27,0,1.84,.12,1.31,.06)
  for(let s of [-1,1]){
   box(car,m,0,.98,s*.706,.094,.58,.035)
   for(let d of [-1,1]){
    let x=d*1.12;cyl(car,ink,x,.329,s*.73,.35,.19).rotation.x=1.57;cyl(car,iv,x,.329,s*.84,.18,.04).rotation.x=1.57
    box(car,d>0?iv:red,d*1.79,.58,s*.47,.071,.18,.3)
   }
  }
  return car
 })
}
function dream(scene){
 const cash=group(scene),bed=group(scene),green=matte(0x1aba66),band=matte(0xffdc53),silk=matte(0x2135b7)
 for(let i=0;i<56;i++){
  const x=(i%2?1:-1)*(.46+R()*.97),z=R()*2-1,h=R()*1.08+.22
  box(cash,green,x,h/2,z,.49,h,.26,.012);box(cash,band,x,h/2,z,.09,h+.01,.268)
  let a=box(cash,green,x*1.2,1.2+R()*2,z-.62,.37,.183,.012);a.rotation.set(R(),R(),R()*4)
 }
 batch(cash)
 box(bed,ink,0,.23,0,2.45,.39,3.12,.08);box(bed,iv,0,.51,0,2.46,.33,3.13,.14)
 box(bed,silk,0,.98,-1.57,2.56,1.76,.18,.08)
 for(let i=-3;i<=3;i++)box(bed,gold,i*.358,1.21,-1.47,.026,1.26,.025)
 for(let s of [-1,1])box(bed,iv,s*.48,.74,-.91,.96,.26,.78,.12)
 box(bed,silk,0,.92,.6,2.4,.48,1.9,.18);box(bed,gold,0,1.16,.96,2.25,.017,.089)
 return {bed,cash}
}
function setup({scene,key,rim,hemi,player}){
 const town=group(scene),cars=city(town),{bed,cash}=dream(scene),heroGroup=group(scene)
 const [hero,girl,guy,extra]=['#ff5a08','#fa1458','#6230e3','#00dbb4'].map((color,i)=>player(i?scene:heroGroup,{hat:false,skin:['#ffe0b0','#ffbf93','#a96142','#d6834e'][i],hair:['none','waves','curly','slick'][i],hairColor:i===1?'#60183d':'#231930',top:i===0?'hoodie':'shirt',topColor:color,bottom:i===1?'skirt':'pants',bottomColor:i===1?'#841249':'#172454',showScarf:false,showNeck:true,customShoes:true,shoeColor:'#ffffff',headSize:.92}))
 const rose=group(hero.sockets.right)
 line(rose,teal,[0,0,0],[0,.4,0],.022);ball(rose,red,0,.42,0,.116)
 for(let i=0;i<5;i++)ball(rose,red,.09*Math.cos(i*1.257),.39,.09*Math.sin(i*1.257),.082)
 const birds=Array.from({length:6},()=>{let b=group(town);ball(b,iv,0,0,0,.18,.08,.08);ball(b,gold,.19,0,0,.06,.028,.03);for(let d of [-1,1])ball(b,ink,0,.09,d*.13,.09,.04,.22).rotation.x=-d*.56;return b})
 const micro=group(scene),air=group(scene),dots=[]
 for(let i=0;i<78;i++){
  const g=group(i<53?micro:air),m=i%4?matte(0x09d6fa):matte(0xff3d63)
  for(let d of [-1,1])ball(g,m,d*.104,0,0,.133,.133,.133,14)
  dots.push([g,R()*6-3,R()*6-3,R()*3-1.6])
 }
 const rays=group(scene)
 for(let j=0;j<3;j++){
  const y=1.94+(j-1)*.52
  line(rays,lit(0xfaa528),[.14,1.94,.45],[.14,y,2.4],.006)
  for(let k=0;k<6;k++)ball(rays,lit(0xffe41b,2),.14,0,0,.026)
 }
 return time=>{
  const t=time/K,mini=t>=17.47&&t<21.07,dark=t>=16.84&&t<24.47,rest=t>=4.99&&t<6.14,rich=t>=3.66&&t<4.99,dating=t>=6.14&&t<9.68,final=t>=24.47
  const w=Math.min(t,.58)+Math.max(0,Math.min(t,13.65)-6.99)+Math.max(0,t-24.47)
  scene.background.set(dark?0x06102f:rest?0x6e26bc:rich?0x008874:0x039cff);scene.fog.color.copy(scene.background);scene.fog.density=dark?.055:.023
  town.visible=!mini&&!rest&&!rich&&!dark;bed.visible=rest;cash.visible=rich;cash.rotation.y=.27*(t-4);key.intensity=dark?1.38:2.33;hemi.intensity=dark?.78:1.55;rim.intensity=dark?3:1.35
  key.color.set(dark?0x63acff:0xfff0cc)
  cars.forEach((g,i)=>g.position.set(((w*5+i*4.8+8.65)%15)-11,.01,i===1?-5.87:-3.36))
  birds.forEach((g,i)=>{g.position.set((w*2.7+i*2.5)%15-8,2.82+.53*Math.sin(i*4+w*3),-2-i*.57);g.rotation.x=.71*Math.sin(w*10+i)})
  extra.root.visible=town.visible&&!final;extra.root.rotation.y=1.57;extra.act(w,{x:(w*1.3+2.55)%9-4.5,z:-1.19},'walk')
  girl.root.visible=guy.root.visible=town.visible;guy.root.visible=final||t<3.66
  let exit=Math.max(0,t-24.47),deny=ease(8.42,8.91,t)
  girl.root.rotation.y=final?1.28:-.73+deny*.91
  girl.act(w,{x:final?.33+exit*.65:dating?1.34:2.16,z:final?-1.03:-.3,mood:final?'relief':deny?'angry':'side',yaw:final?0:.39*Math.sin(19*t)*deny,tilt:-.14*deny,...(dating?{hands:[[-.46,.92,.16],[.27,.85+.77*deny,.52]]}:{})},final?'walk':'idle')
  guy.root.rotation.y=1.29;guy.act(w,{x:final?1.35+exit*.65:-2.1+w,z:-1.02,mood:'smirk'},'walk')
  heroGroup.visible=!mini;heroGroup.rotation.x=rest?-1.57:0;heroGroup.position.set(0,rest?.91:0,rest?1.02:0)
  const snap=[.58,6.99,13.65,24.47].reduce((a,b)=>a+ease(b-.39,b-.08,t)*(1-ease(b+.1,b+.48,t)),0),flirt=ease(7.31,7.86,t)*(1-ease(9.33,9.76,t)),push=ease(21.86,22.37,t)*(1-ease(22.67,23.18,t)),choke=ease(23.03,23.44,t)*(1-ease(24.47,24.71,t))
  hero.root.rotation.y=flirt*.92+(final?.83*ease(25,25.9,t):0);rose.visible=flirt>.12
  hero.pose(t,{mood:rest||rich?'relief':t<8.6?'smirk':t<10.9||t>26?'worry':dark||final?'shock':'idea',bob:.021*Math.sin(5*t)-.08*push-.072*choke*Math.sin(17*t),yaw:.24*Math.sin(t*4),pitch:rest?0:final?-.17:.03,tilt:.16*Math.sin(3*t),blink:rest?1:Math.max(0,1-Math.abs(t%2.1-1.64)*14),hands:[[-.37,.78+.68*push+.53*choke,.1+.54*push+.21*choke],[.36+.14*snap,.81+.89*snap+.46*flirt+.59*push+.49*choke,.09+.38*snap+.55*flirt+.53*push+.14*choke]],feet:[[-.21,.128,.03],[.21,.128+.17*push,.35*push]]})
  if(t>26)hero.root.rotation.y=0
  micro.visible=mini;air.visible=t>=21.98&&t<24.47;rays.visible=t>=15.43&&t<17.47
  const a=Math.min(19.49,t)
  dots.forEach(([g,x,y,z],i)=>{
   if(i<53)g.position.set(x+.51*Math.sin(6*a+i),y+.51*Math.cos(4*a+i),z+.23*Math.cos(a*6))
   else{g.position.set((t>=23.23?(i%2?1:-1)*(.49+i%3*.065):(i%3-1)*.37),(i-53)*.123,.86);g.scale.setScalar(.68)}
   g.rotation.set(i,a*2+i,a*3+i)
  })
  rays.children.forEach((b,i)=>{if(i%7){let f=((i%7-1)/6+8-Math.min(t-15.43,1.14)*1.76)%1;b.position.set(.14,1.94+(Math.floor(i/7)-1)*.52*f,.45+1.95*f)}})
  return {sat:1.26,vig:.28,heat:dark?.08:.48,bloom:dark?.46:.18,exposure:dark?.78:.95}
 }
}
const cues=[[0,'What if you could'],[.86,'stop time?'],[2.1,"Every guy’s dream, right?"],[3.83,'Unlimited money,'],[4.97,'unlimited sleep...'],[6.28,'and finally,'],[7.31,'a girlfriend.'],[8.74,'Actually,'],[9.22,"you’d still have"],[9.92,'zero game.'],[10.99,"But there’s a"],[11.53,'much bigger problem.'],[13.12,'Imagine everything'],[14.18,'around you froze.'],[15.75,'Even light would'],[16.48,'stop moving.'],[17.57,'Air molecules'],[18.4,'would stop moving too.'],[19.59,"They’d be locked in place."],[21.18,"You couldn’t see,"],[21.97,'move through the air,'],[23.31,'or even breathe.'],[24.77,'Worst superpower'],[25.99,'ever.']]
function overlay(c,time){
 const t=time/K
 c.save();c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
 function txt(s,y,n,col='#fff'){c.font='900 '+n+'px "Liberation Sans",Arial';c.lineWidth=.117*n;c.strokeStyle='#071128';c.strokeText(s,533,y,899);c.fillStyle=col;c.fillText(s,533,y,899)}
 for(let b of [.58,6.99,13.65,24.47]){
  let f=(t-b)/.38;if(f<0||f>1)continue
  c.globalAlpha=1-f;c.strokeStyle='#82fcff';c.lineWidth=28*(1-f);c.beginPath();c.arc(947,666,30+1440*f,0,7);c.stroke();c.globalAlpha=1
 }
 if(t>.62&&t<3.5||t>=13.65&&t<15.43||t>=19.49&&t<21.07){c.fillStyle='#9dfbff';for(let i of [0,1])c.fillRect(481+61*i,209,36,99)}
 if(t>=17.47&&t<19.49)txt('AIR',277,94,'#93fffc')
 if(t>=16.84&&t<17.47||t>=21.07&&t<21.98){let g=c.createRadialGradient(540,923,62,540,923,850);g.addColorStop(0,'#0008264a');g.addColorStop(1,'#000219fa');c.fillStyle=g;c.fillRect(0,0,1080,1920)}
 txt(cues.findLast(a=>a[0]<=t)[1],1500,74);c.restore()
}
export default {duration:28,setup,shots,overlay}
