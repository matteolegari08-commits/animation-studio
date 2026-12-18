import * as T from 'three';
import {V,group,matte,lit,box,ball,cyl,line,torus,tex,plane,halo,batch,rng,ease,mix,mesh} from 'core/kit';
const rand=rng(3871);
function globeMap(moon=false){
 const r=rng(moon?715:691);
 return tex(moon?1024:2048,moon?512:1024,(c,w,h)=>{
  const table=Float32Array.from({length:65536},()=>r()-.5);
  function noise(x,y){
   const i=Math.floor(x),j=Math.floor(y),a=ease(0,1,x-i),b=ease(0,1,y-j),k=(j*256+i)&65535;
   return mix(mix(table[k],table[k+1&65535],a),mix(table[k+256&65535],table[k+257&65535],a),b)
  }
  function fb(x,y){
   let s=0;for(let i=0,k=.59;i<7;i++,k*=.59){s+=k*noise(x,y);let v=1.81*x-.92*y;x=.92*x+1.81*y;y=v}
   return s
  }
  // Stylized Atlantic view, with a second wrap for the Americas.
  const continents=[
   [[-17,14],[-9,31],[0,36],[11,37],[17,32],[31,32],[44,12],[51,11],[43,-2],[39,-15],[32,-29],[19,-35],[11,-16],[9,4],[-6,5]],
   [[-10,36],[-9,44],[-1,44],[-5,49],[7,54],[18,56],[8,60],[25,71],[41,66],[60,70],[97,76],[147,70],[175,65],[132,46],[121,24],[106,6],[91,22],[78,8],[66,24],[52,27],[45,13],[36,31],[28,40],[19,41],[15,38],[10,44],[1,40]],
   [[-81,9],[-71,12],[-59,7],[-49,0],[-35,-7],[-42,-22],[-54,-32],[-67,-55],[-75,-47],[-72,-20],[-81,-5]],
   [[-169,68],[-150,61],[-127,54],[-122,37],[-113,27],[-93,14],[-81,8],[-87,19],[-96,21],[-94,30],[-83,30],[-80,25],[-75,36],[-55,48],[-67,61],[-83,53],[-96,72],[-124,73]],
   [[-53,59],[-68,75],[-49,84],[-16,81],[-25,69]], [[-7,50],[-6,58],[0,52]], [[-25,64],[-20,67],[-13,64]],
   [[114,-23],[130,-12],[146,-18],[153,-31],[136,-37],[112,-34]]
  ];
  c.fillStyle='white';
  for(const path of continents)for(let k of [0,1]){
   c.beginPath();for(let [x,y] of path)c.lineTo(w*(.25+(x+33)/360+k),h*(.5-y/180));c.closePath();c.fill()
  }
  const mask=c.getImageData(0,0,w,h).data,img=c.createImageData(w,h),a=img.data;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   let k=(y*w+x)*4,X=x/w*32,Y=y/h*16,v=fb(X,Y),b=fb(X*5,Y*5),grain=r()-.5;
   if(moon){
    let m=161+v*116+b*51+grain*21-(v<-.08?25:0);
    a[k]=m+4;a[k+1]=m+3;a[k+2]=m;
   }else{
    let lon=(x/w-.25)*360-33,lat=90-180*y/h;
    const land=mask[((Math.max(0,Math.min(h-1,y+Math.round(b*35)))*w+(x+Math.round(v*58)+w)%w)*4)+3]>123;
    let sand=land&&lat<32&&lat>12&&lon>-19&&lon<55;
    let col=Math.abs(lat)>73+v*16?[214,225,230]:land?(sand?[179,144,99]:[75,106,82]):[14,65,112];
    let cloud=Math.max(0,Math.min(.94,(fb(X*1.6+v,Y*3.1+v*2)+.32*b-.027)*3.2));
    for(let i=0;i<3;i++)a[k+i]=mix(col[i]+(land?90:32)*v+(land?65:20)*b+grain*7,246,cloud)
   }
   a[k+3]=255
  }
  c.putImageData(img,0,0);
  if(!moon){c.fillStyle="#ffe19c";for(let i=0;i<17500;i++){let x=r()*w|0,y=r()*h|0;if(mask[(y*w+x)*4+3]>100)c.fillRect(x,y,2+r()*4,2+r()*4)}}
  if(moon)for(let j=0;j<1750;j++){
   let x=r()*w,y=r()*h,q=1+18*r()**9;
   c.fillStyle='#24273242';c.beginPath();c.arc(x,y,q,0,7);c.fill();
   c.strokeStyle='#fffae767';c.lineWidth=.21*q;c.beginPath();c.arc(x,y,q,0,2.4);c.stroke()
  }
 })
}
// Named world, edit, peak, push-off, screen time to apex, sky, horizon, ground, sunlight, fill
const worlds=[
 ['EARTH',0,.50,.56,.64,'#204675','#ffdaad',0x70834a,0xffd49c,0xa9d2fa],
 ['MARS',2.77,1.32,.52,.76,'#512b35','#ffb77c',0xb35c39,0xffca93,0xe29b88],
 ['MOON',5.33,3.03,.38,.68,'#020516','#202535',0x898783,0xffecc9,0x899ac0],
 ['PLUTO',7.43,7.91,.41,.73,'#060d20','#47709c',0x92b0bc,0xc0e8ff,0x6184be],
 ['CERES',9.83,18.17,.77,1.79,'#050818','#423c48',0x857a71,0xffdaae,0x9186a2]
]
const v=Math.sqrt(9.81),sin=Math.sin,cos=Math.cos,rad=Math.PI/180
let shots=[]
function framing(h){let span=(2.76+h)*2.60;return [span*.194,span/(2*Math.tan(29*rad))]}
function view(t,w){
 let [name,start,h,b,a]=w,dt=t-start,base=framing(-.12),peak=framing(h),u=1-(1-Math.max(0,Math.min(1,(dt-b+.11)/(a+.11))))**2
 return base.map((x,j)=>mix(x,peak[j],u))
}
for(let w of worlds){
 let [,start,h,b,a]=w
 let keys=[start,...Array.from({length:9},(_,j)=>start+b-.11+(a+.11)*j/8)]
 for(let [k,t] of keys.entries()){let e=keys[k+1]??t;
  let pair=[view(t,w),view(e,w)]
  shots.push({at:t,eye:pair.map(([y,z])=>[0,y,z]),aim:pair.map(([y])=>[0,y,0]),blur:0,fov:58,ease:0})
 }
}
function model(t){
 const w=worlds.findLast(a=>a[1]<=t),i=worlds.indexOf(w),[name,start,h,b,a]=w
 const g=v*v/(2*h),speed=v/g/a,dt=t-start,flight=Math.min(i===4?a:2*a,Math.max(0,dt-b))*speed
 const y=Math.max(0,v*flight-.5*g*flight*flight),[cy,d]=view(t,w)
 return {w,i,name,h,b,a,g,speed,dt,y,cy,d,scale:960/(d*Math.tan(29*rad))}
}
function sky(w,i){
 return tex(1024,1536,(c,W,H)=>{
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,w[5]);g.addColorStop(.63,w[6]);g.addColorStop(1,w[6])
 c.fillStyle=g;c.fillRect(0,0,W,H)
 if(i>=2)for(let k=0;k<2000;k++){
  c.fillStyle=k%3?'#dfedff':'#ffe6b4';c.globalAlpha=.16+rand()*.82
  c.beginPath();c.arc(rand()*W,rand()*H,.36+1.35*rand()**7,0,7);c.fill()
 }
 c.globalAlpha=1
 if(i!==2){
 let r=[41,31,0,5,16][i],x=735,y=531
 let f=c.createRadialGradient(x,y,0,x,y,5*r);f.addColorStop(0,'#ffffef');f.addColorStop(.21,i===3?'#c5deff88':'#ffce8455');f.addColorStop(1,'#ffecb100')
 c.fillStyle=f;c.fillRect(x-5*r,y-5*r,10*r,10*r);c.fillStyle='#fffae7';c.beginPath();c.arc(x,y,r,0,7);c.fill()
 }
 })
}
function surface(p,w,i){
 const rng2=rng(618+i),rock=new T.DodecahedronGeometry(1,0),base=new T.Color(w[7])
 let geo=new T.PlaneGeometry(68,80,154,180);geo.rotateX(-Math.PI/2);geo.translate(0,0,10)
 let pos=geo.attributes.position,cols=[]
 let holes=Array.from({length:26},()=>[(rng2()-.5)*35,-1-rng2()*17,.55+rng2()*2.2])
 for(let k=0;k<pos.count;k++){
  let x=pos.getX(k),z=pos.getZ(k),r=Math.hypot(x,z)
  let y=.14*sin(x*2+z)+.17*cos(z*2.7)+.12*rng2()
  if(i>=2)for(let [u,q,a] of holes){let l=Math.hypot(x-u,z-q)/a;y+=a*(.21*Math.exp(-55*(l-1)**2)-.33*(1-ease(.5,1,l)))}
  y+=ease(5,19,-z)*(2+1.3*sin(x*.53+z*.38)+.7*cos(x*1.6)+rng2()*.7)*(i===3?1.6:1)
  pos.setY(k,y*ease(.62,2.4,r));cols.push(...base.clone().multiplyScalar(.69+rng2()*.36+.09*sin(x+z)).toArray())
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals()
 let ground=mesh(p,geo,matte(0xffffff,{vertexColors:true,flatShading:true}));ground.castShadow=false
 let mats=[.52,.88,1.25].map(a=>matte(base.clone().multiplyScalar(a),{flatShading:true}))
 for(let k=0;k<320;k++){
  let x=rand()*28-14,z=rand()*14-10,s=.035+rand()**5*.42
  if(Math.hypot(x,z)<1.07||z>0&&Math.abs(x)<.87)continue
  let m=mesh(p,rock,mats[k%3],x,0,z);m.scale.set(s,s*(i===3?3:.66),s*.9);m.rotation.set(.16,k,.42*sin(k))
 }
 let green=matte(0x24483b),bark=matte(0x59392c)
 for(let k=0;k<53;k++){
  let x=rand()*32-16,z=-4-rand()*12,r=.49+rand()*.63
  if(i===0){
   cyl(p,bark,x,.8,z,.097,2);for(let n=0;n<3;n++)cyl(p,green,x,r*(1.15+n*.8),z,r*(.88-n*.15),r*2,0,8)
  }else if(i===1||i===3){
   let a=mesh(p,rock,mats[k%3],x,-.4,z);a.scale.set(r*1.4,r*(i===1?2:3),r);a.rotation.z=.31*sin(k)
  }
 }
 batch(p)
}
function setup({scene,key,fill,hemi,rim,player}){
 const sets=worlds.map((w,i)=>{let p=group(scene);surface(p,w,i);return [p,sky(w,i)]})
 const bg=plane(scene,lit(0xffffff),0,0,-7,1,1);bg.material.fog=false
 const earth=ball(scene,matte(0xffffff,{map:globeMap()}),0,0,-13,.86,.86,.86,72);earth.material.fog=false;earth.castShadow=false
 const man=player(scene,{hat:false,skin:'#fff1d9',top:'hoodie',topColor:'#eab14a',bottom:'pants',bottomColor:'#24354a',sole:'#e3c18d',ink:'#1a2336',showScarf:false,headSize:.94,eyeSize:.86})
 let shadow=plane(scene,new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#090819bd');g.addColorStop(1,'#08071000');c.fillStyle=g;c.fillRect(0,0,128,128)})}),0,.015,0,1.42,.84);shadow.rotation.x=-Math.PI/2
 key.position.set(3.2,5.3,2.6);key.target.position.set(0,.65,0);fill.position.set(-1,2.7,2)
 return t=>{
  let {i,w,b,a,dt,y,h,cy,d}=model(t)
  sets.forEach(([p],k)=>p.visible=k===i)
  let height=(d+7)*2*Math.tan(29*rad)
  bg.material.map=sets[i][1];bg.position.y=cy;bg.scale.set(height*.68,height*1.02,1)
  earth.visible=i===2;earth.position.set((5+d)*.193,cy+(5+d)*.139,-5);earth.rotation.y=-.63+t*.08
  scene.fog=new T.FogExp2(w[6],(i<2?.036:.021)*8/d)
  key.color.set(w[8]);key.intensity=i===3?1.68:2.47;hemi.color.set(w[9]);hemi.intensity=i===0?1.53:1.04
  fill.intensity=.93;rim.color.set(i<2?0xffdb9c:0x9bdcff);rim.intensity=2.8
  let q=dt-b,prep=ease(-b,-.14,q)*(1-ease(-.14,0,q)),land=i===4?0:ease(2*a,2*a+.1,q)*(1-ease(2*a+.1,2*a+.35,q))
  let flex=prep+land,fly=ease(0,a*.6,q)*(i===4?1:1-ease(1.3*a,2*a,q)),lift=ease(-.16,.11,q)*(i===4?1:1-ease(a,2*a,q))
  man.root.rotation.y=.33+.24*fly
  man.pose(i===4?Math.min(t,12.39):t,{y:y-.29*flex,bob:-.083*flex,pitch:.25*flex-.21*lift,tilt:-.09*fly,yaw:-.17-.22*fly,mood:lift>.6?'shock':'smile',blink:prep**5,
   hands:[[-.39-.2*lift,1.01+.84*lift,.1-.46*flex],[.38+.25*lift,1.02+.68*lift,.12-.44*flex]],
   feet:[[-.21,.128+.29*flex+.12*fly,-.26*fly],[.21,.128+.29*flex+.29*fly,.26*fly]]})
  shadow.material.opacity=.86/(1+y*.65)
  return {sat:.81,bloom:.17,heat:i<2?.46:.24,vig:.36,exposure:1.06}
 }
}
const cues=[[0,'If you can jump'],[.83,'half a meter'],[1.57,'on Earth…'],[2.77,'On Mars,'],[3.59,"you’d jump"],[4.13,'over one meter.'],[5.33,'On the Moon,'],[6.39,'three meters.'],[7.43,'On Pluto,'],[8.47,'almost eight meters.'],[9.83,'But on Ceres?'],[11.46,'Over eighteen meters.'],[13.16,'That’s a six-story'],[14.19,'building!']]
function overlay(c,t){
 const {w,i,h,name,dt,a,b,y,speed,scale}=model(t),zero=1332.48,top=zero-h*scale,now=zero-y*scale,gold='#ffd077'
 c.save();c.lineJoin='round';c.textBaseline='middle'
 function text(s,x,Y,n,col='white',max=900){c.textAlign='center';c.font='900 '+n+'px "Liberation Sans",Arial';c.lineWidth=.117*n;c.strokeStyle='#101828';c.strokeText(s,x,Y,max);c.fillStyle=col;c.fillText(s,x,Y,max)}
 function line(x,Y,X,B,color,l=4){c.strokeStyle=color;c.lineWidth=l;c.beginPath();c.moveTo(x,Y);c.lineTo(X,B);c.stroke()}
 text(name,530,188,99)
 text(h.toFixed(2)+' m',530,329,139,gold)
 text(dt>=a+b&&i===4?'APEX  /  FREEZE FRAME':speed.toFixed(1)+'×  PLAYBACK',530,436,43,'#f3f5ff')
 let step=[.1,.25,.5,1,2][i],x=173
 line(x,zero,x,Math.max(510,top),'#e1efffb0',7)
 for(let m=0;m<Math.min(h-.02,(zero-510)/scale);m+=step)line(x-16,zero-m*scale,x+18,zero-m*scale,'white',4)
 line(x,zero,x,now,gold,10);if(top>510)line(x-26,top,x+42,top,gold,7)
 c.setLineDash([12,10]);line(x,now,507,now,'#ffde8cc4',3);c.setLineDash([])
 c.fillStyle=gold;c.beginPath();c.arc(x,now,11,0,7);c.fill()
 text('0',124,zero,43)
 if(i===4&&dt>2.42){
  c.globalAlpha=ease(2.42,2.77,dt);let floor=3*scale
  for(let j=0;j<6;j++){
   let yy=zero-floor*(j+1)
   let reveal=ease(3.28+j*.21,3.55+j*.21,dt);if(!reveal)continue;c.globalAlpha=reveal
   c.fillStyle='#192940e0';c.fillRect(672,yy,184,floor);c.lineWidth=3;c.strokeStyle='#c5d8e5';c.strokeRect(672,yy,184,floor)
   for(let k=0;k<3;k++){c.fillStyle=(j+k)%3?'#ffe5a0':'#899fb5';c.fillRect(694+k*50,yy+floor*.24,29,floor*.46)}
  }
  if(dt>4.42){c.globalAlpha=ease(4.42,4.87,dt);text('≈ 6 FLOORS',768,top-42,40,gold)}
  c.globalAlpha=1
 }
 text(cues.findLast(r=>r[0]<=t)[1],520,1484,76,'white',885)
 text('SAME TAKEOFF SPEED   •   NO AIR DRAG',520,1603,34,'#f1f5ff',834)
 let opacity=1-ease(0,.15,dt);if(i&&opacity){c.fillStyle='rgba(201,226,255,'+.32*opacity+')';c.fillRect(0,0,1080,1920)}
 c.restore()
}
export default {duration:15,shots,setup,overlay}
