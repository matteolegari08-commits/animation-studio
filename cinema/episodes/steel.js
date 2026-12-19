import * as T from 'three';
import {V,group,matte,lit,box,ball,cyl,line,torus,tex,plane,halo,batch,rng,ease,mix,mesh} from 'core/kit';
const sun=0xffce76,ink=0x1a2530,ivory=0xfff4db,slate=0x404f5c;
const shot=(at,eye,end,aim,to,blur=1,roll=0)=>({at,eye:[eye,end],aim:[aim,to],blur,roll,ease:.15});
const rand=rng(3871);
function coupe(p,x,z,yaw){
 const g=group(p,x,0,z),paint=matte(0x303d4b,{metalness:.38,roughness:.19}),chrome=matte(0xb7b7ad,{metalness:.33}),glass=matte(0x16222e,{roughness:.12}),rubber=matte(0x0e1013),lamp=lit(0xe5f7ff,2);
 g.rotation.y=yaw;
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
function city(g){
 const wall=[0x6a747b,0x928576,0x8c9393,0x55616f].map(v=>matte(v)),glass=matte(0x263645),bar=matte(ink),curb=matte(0x888c8a),paint=matte(0xeee7c8),lamp=basic(0xffddb4,1.3);
 box(g,0x353c43,0,-.12,-6,32,.18,60);
 for(let j=-13;j<=6;j++){
  box(g,paint,0,-.022,j*2,.087,.013,.82);
  for(let i of [-1,1])box(g,curb,i*5,.025,j*2,3,.18,1.98)
 }
 for(let i=-5;i<=5;i++)box(g,paint,i*.6,-.015,-3,.34,.02,1.83);
 for(let side of [-1,1]){
  for(let n=0;n<8;n++){
   const h=7+rand()*14,z=7-5*n,x=side*6.34;
   box(g,wall[n%4],x+side*2,h/2,z,4,h,4.92);
   for(let j=0;j<h-1;j+=2.46){
    box(g,curb,x,j+.16,z,.42,.18,5);
    for(let i=-1;i<=1;i++){
     box(g,rand()<.067?lamp:glass,x,j+1.23,z+i*1.49,.12,1.7,1.12);
     box(g,bar,x-side*.1,j+1.25,z+i*1.49,.08,1.75,.043)
    }
   }
   box(g,bar,x-side*.43,2.52,z,.92,.28,4.91);
   box(g,lamp,x-side*.865,2.42,z,.07,.06,4.85)
  }
  for(let j=-3;j<=1;j++){
   const z=j*8+1,x=side*3.84;
   cyl(g,bar,x,2.1,z,.059,4.2);line(g,bar,[x,4.16,z],[x-side*1.26,4.4,z],.05);
   box(g,bar,x-side*1.28,4.38,z,.7,.14,.27,.04);
   box(g,lamp,x-side*1.28,4.29,z,.6,.04,.22);
   halo(g,0xffdbac,x-side*1.28,4.21,z,1.66,.47)
  }
 }
 for(let i=-3;i<=3;i++)box(g,wall[2],i*4,5,-30,3.8,11+rand()*18,6);
 coupe(g,-2.16,-.32,.19);coupe(g,2.26,-6.76,-.28);coupe(g,-1.7,-14,2.66);
 for(let n=0;n<64;n++)box(g,curb,(rand()-.5)*7,-.015,rand()*17-12,.16,.01,.23).rotation.y=rand()*6;
 batch(g)
}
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
function cosmos(g){
 const earth=ball(g,matte(0xffffff,{map:globeMap(),roughness:.7}),0,0,0,1,1,1,128);
 const air=mesh(g,new T.SphereGeometry(1,112,64),new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.BackSide,
  vertexShader:'varying float edge;void main(){vec4 v=modelViewMatrix*vec4(position,1.);edge=dot(normalize(normalMatrix*normal),normalize(v.xyz));gl_Position=projectionMatrix*v;}',
  fragmentShader:'varying float edge;void main(){gl_FragColor=vec4(.15,.55,1.,pow(max(0.,1.-edge),6.)*.92);}'
 }));
 for(let m of [earth,air])m.castShadow=m.receiveShadow=false;
 const stars=tex(1024,1800,(c,w,h)=>{
  c.fillStyle='#030717';c.fillRect(0,0,w,h);
  for(let j=0;j<140;j++){
   let x=rand()*w,y=1000-x*.85+(rand()-.5)*760,q=70+rand()*380;
   let a=c.createRadialGradient(x,y,0,x,y,q);a.addColorStop(0,j%3?'#28598410':'#836a9114');a.addColorStop(1,'#03071700');c.fillStyle=a;c.fillRect(x-q,y-q,q*2,q*2)
  }
  for(let i=0;i<4600;i++){
   c.fillStyle=i%4?'#d3e6ff':'#ffe6b4';c.globalAlpha=.16+rand()*.82;
   c.beginPath();c.arc(rand()*w,rand()*h,.32+1.35*rand()**7,0,7);c.fill()
  }
 });
 const space=plane(g,new T.MeshBasicMaterial({map:stars}),0,0,-20,64,50);
 return {earth,air,space}
}
const basic=lit,amber=lit(0xffbb52,1.5),steel=matte(0x75889a,{metalness:.28,roughness:.48}),night=matte(0x172535)
function station(parent){
 const root=group(parent),body=group(root)
 const atlas=tex(2048,1024,(c,W,H)=>{
 c.fillStyle='#19212a';c.fillRect(0,0,W,H)
 for(let y=0;y<H;){
  let h=8+Math.floor(rand()*32)
  for(let x=0;x<W;){
   let w=15+Math.floor(rand()*110),l=75+rand()*83|0
   c.fillStyle='rgb('+l+','+(l+6)+','+(l+12)+')';c.fillRect(x,y,w-1,h-1)
   for(let j=0;j<20;j++){
    c.fillStyle=rand()<.11?'#ffe9b7':rand()<.6?'#26293360':'#f6fcff33'
    c.fillRect(x+rand()*w,y+rand()*h,2+rand()*12,1+rand()*3)
   }
   x+=w
  }
  y+=h
 }
 c.fillStyle='#0a1119';c.fillRect(0,505,W,15)
 for(let i=0;i<350;i++){c.fillStyle='#ffc777';c.fillRect(rand()*W,512,rand()*3,1)}
 })
 const shell=ball(body,matte(0xffffff,{map:atlas,metalness:.18,roughness:.69,transparent:true}),0,0,0,1,1,1,112)
 shell.geometry=shell.geometry.clone()
 let ribs=group(root)
 for(let j=-5;j<=5;j++){
  const y=j*.16
  torus(ribs,steel,0,y,0,Math.sqrt(1-y*y)*.994,j===0?.011:.005).rotation.x=1.571
 }
 for(let j=0;j<20;j++)torus(ribs,steel,0,0,0,.996,.0035).rotation.y=j*Math.PI/20
 let dish=group(body,-.28,.39,.876);dish.quaternion.setFromUnitVectors(V(0,0,1),dish.position.clone().normalize())
 let geo=new T.SphereGeometry(.31,64,16,0,6.283,0,1.12)
 const bowl=mesh(dish,geo,matte(0x384555,{side:T.DoubleSide}),0,0,-.116);bowl.rotation.x=1.571
 for(let j=0;j<6;j++){
  let r=.27-j*.044
  torus(dish,j===0?steel:night,0,0,Math.sqrt(.31*.31-r*r)-.111,r,j?.004:.014)
 }
 ball(dish,night,0,0,.203,.041)
 return (x,y,z,s,t,open=0,partial=false)=>{
  root.position.set(x,y,z);root.scale.setScalar(s);root.rotation.z=-.135;root.rotation.x=s>5?.93:0
  body.rotation.y=.27*Math.sin(.85*t);ribs.rotation.y=body.rotation.y
  shell.material.opacity=1-.78*open;dish.visible=!partial&&open<.7
  shell.geometry.setDrawRange(0,partial?Math.floor(shell.geometry.index.count*.58/3)*3:Infinity)
 }
}
function houseGeometry(){
 const data=Uint8Array.from(atob(globalThis.CAE_GLB['kenney-city-kit-suburban-building-type-b-v1']),c=>c.charCodeAt(0)),size=new DataView(data.buffer).getUint32(12,true)
 const gltf=JSON.parse(new TextDecoder().decode(data.subarray(20,20+size)))
 const attr=(i,F)=>new F(data.buffer,28+size+(gltf.bufferViews[i].byteOffset||0),gltf.bufferViews[i].byteLength/F.BYTES_PER_ELEMENT)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(attr(0,Float32Array),3));g.setAttribute('normal',new T.BufferAttribute(attr(1,Float32Array),3));g.setIndex(new T.BufferAttribute(attr(4,Uint16Array),1))
 return g
}
function town(parent){
 const tile=group(parent),house=houseGeometry(),wall=matte(0xbbab96),roof=matte(0x4d637a)
 box(tile,0x263647,0,-.025,0,1,.05,1)
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
  let x=i*.14,z=j*.14
  box(tile,0x576953,x,0,z,.118,.008,.118)
  if(i===0||j===0){let h=.03+rand()*.16;box(tile,roof,x,h/2,z,.088,h,.095);box(tile,wall,x,h,z,.078,.007,.084)}
  else{let m=mesh(tile,house,wall,x,.006,z);m.scale.setScalar(.061);m.rotation.y=j%2?Math.PI:0}
  ball(tile,pine,x+.049,.018,z+.041,.014,.028,.014,7)
 }
 batch(tile);return tile
}
const pine=matte(0x284942)
function mill(p){
 box(p,0x273440,0,-.1,0,28,.2,25)
 for(let j=0;j<28;j++){
  let x=rand()*18-9,z=-rand()*8-1,h=.4+rand()*2
  box(p,steel,x,h/2,z,1.6,h,1.5)
  for(let k=0;k<4;k++)box(p,k===2?amber:night,x,.23+k*.17,z+.76,1.24,.088,.034)
 }
 for(let j=0;j<5;j++){
  let x=-3+j*1.6,h=4+rand()*2
  cyl(p,steel,x,h/2,-3,.29,h,.18)
  for(let i=0;i<3;i++)cyl(p,0x963c28,x,h-.18-i*.5,-3,.214,.19)
  ball(p,amber,x,h,-3,.12)
 }
 for(let j=-3;j<=3;j++){
  cyl(p,steel,j*1.5,.87,.45,.65,1.74);torus(p,night,j*1.5,1.76,.45,.62,.045).rotation.x=1.57
  line(p,night,[j*1.5,1.74,.45],[j*1.5,2.1,1.1],.091)
 }
 box(p,night,0,.48,2.2,12,.8,1.2);batch(p)
 return Array.from({length:10},(_,i)=>box(p,amber,i,.97,2.2,1.08,.14,.77,.038))
}
function rocket(p){
 cyl(p,ivory,0,0,0,.32,2.5);cyl(p,ivory,0,1.59,0,.32,.7,.035)
 for(let i of [-1,1]){cyl(p,steel,i*.44,-.38,0,.128,1.65);cyl(p,ivory,i*.44,.63,0,.126,.39,0)}
 for(let y of [-1.12,.52,1.1])cyl(p,night,0,y,0,.325,.11)
 box(p,night,0,-.03,.31,.41,.81,.07);for(let i=0;i<4;i++)box(p,steel,0,-.31+.183*i,.36,.33,.15,.062)
 return cyl(p,amber,0,-2,0,.03,1.5,.24)
}
const O=[0,0,0],shots=[
 shot(0,[.4,1.18,5],[.2,1.45,3.8],[0,1.45,0],[0,1.76,0]),
 shot(1.02,[0,1.45,3.8],[0,1.74,2.5],[0,1.76,0],[0,16.3,-10],1,-3),
 shot(2.12,[0,1.74,2.5],[0,2.1,.5],[0,16.3,-10],[0,16.3,-10]),
 shot(3.06,[-2,.47,10],[.4,.15,11.7],O,O,.5),
 shot(5.3,[1.15,1.8,1.95],[0,3.54,.035],O,O,.54),
 shot(6.32,[0,0,12],[0,0,12],O,O,0),
 shot(9.78,[1,1,10],[-.65,.21,9],O,O,.6),
 shot(11.04,[0,.2,9],[0,0,10],O,O,0),
 shot(12.69,[4,3.9,10],[2,2.4,11],O,O,.45),
 shot(14.69,[.5,2.7,14],[0,2.24,14.2],O,O,.35),
 shot(16.46,[3,2,9.1],[-1,3.17,10],[0,1.51,.7],[0,2.1,.5]),
 shot(17.92,[.36,1.2,13.76],[0,0,13.32],O,O,.4),
 shot(20.21,[0,0,13.3],[0,0,13.07],O,O,.35),
 shot(22.13,[1,1.29,12.4],[0,.32,12.55],O,O,.35),
 shot(24.34,[2,2.26,10],[-1,1.4,10],O,O,.5),
 shot(26.47,[2,3,13.4],[-.15,2,13.8],O,O,.5),
 shot(27.5,[2,0,9.34],[0,.1,10.18],O,O,.5),
 shot(28.67,[.15,.1,10.4],[0,.24,14],O,O,.5)]
function setup({scene,key,rim,hemi,fill,player}){
 const street=group(scene),space=group(scene),sphere=group(scene),cityBase=group(scene),works=group(scene),tower=group(scene),pyramid=group(scene),launch=group(scene)
 city(street)
 const actor=player(street,{hat:false,skin:'#ede6d9',top:'hoodie',topColor:'#c78441',bottom:'pants',bottomColor:'#2b3847',showScarf:false})
 const astro=cosmos(space),orb=station(sphere),tile=town(cityBase),ingots=mill(works),exhaust=rocket(launch)
 sphere.traverse(o=>o.castShadow=false);const cityRow=Array.from({length:16},(_,i)=>{let a=tile.clone();cityBase.add(a);a.rotation.x=Math.PI/2;return a})
 const cube=box(scene,steel,0,0,0,1,1,1),mini=box(scene,amber,0,0,0,1,1,1)
 for(let m of [cube,mini]){
  const e=new T.LineSegments(new T.EdgesGeometry(m.geometry),new T.LineBasicMaterial({color:0xffe6a8}));m.add(e)
 }
 const detail=tex(512,512,(c,w,h)=>{
 c.fillStyle='#849ab0';c.fillRect(0,0,w,h)
 for(let i=0;i<512;i++){c.fillStyle='rgba(228,239,255,'+rand()*.16+')';c.fillRect(0,i,512,1)}
 c.strokeStyle='#516578';c.lineWidth=2;for(let i=0;i<8;i++)for(let j=0;j<8;j++)c.strokeRect(i*64,j*64,64,64)
 })
 cube.material=matte(0xffffff,{map:detail,metalness:.29,roughness:.55})
 box(tower,night,0,.75,0,.49,1.5,.48)
 for(let j=0;j<33;j++)box(tower,j%4?steel:amber,0,.038+j*.044,0,.507,.022,.49)
 batch(tower)
 for(let j=0;j<43;j++)box(pyramid,j%2?0xb58a55:0xd9b070,0,-1.34+.055*j,0,3.54*(1-j/43),.055,3.54*(1-j/43))
 batch(pyramid)
 const plumes=Array.from({length:55},(_,i)=>ball(works,new T.MeshBasicMaterial({color:0xbbc5c6,transparent:true,opacity:.08,depthWrite:false}),0,0,-3,.5,.5,.5,10))
 return (t,{ramp})=>{
  const k=shots.findLastIndex(s=>s.at<=t),hook=k<3,final=k===17
  street.visible=hook;space.visible=!hook;works.visible=k===10;tower.visible=k===11;pyramid.visible=k===14;launch.visible=k>=16
  scene.background.set(hook?0x889bab:0x07121d);scene.fog=hook?new T.FogExp2(0x899eae,.021):null
  key.castShadow=hook;key.position.set(-3.8,5.1,3.6);key.intensity=hook?2.25:2.72;hemi.intensity=hook?1.55:1.04;rim.intensity=3
  actor.root.rotation.y=2.76
  actor.pose(t,{pitch:-.95*ramp(.06,1.27),yaw:.4,tilt:.1,mood:'shock',hands:[[-.4,.74,.1],[.4,1+ .6*ramp(0,1.1),.43]]})
  sphere.visible=hook||[3,5,6,7,17].includes(k)
  let r=hook?6.48:k===5?1.90:final?1.79:k===7?1.19:1.91
  orb(k===7?-.53:0,hook?19.1:k===5?.18:final?.32:0,hook?-14:0,r,t,ramp(9.92,11.38)*(final?0:1),final)
  let {earth,air}=astro
  earth.visible=air.visible=[3,16,17].includes(k)
  earth.position.set(0,k===3?-7.42:final?-6.65:-5.41,-3.6);earth.scale.setScalar(k===3?4.6:4.15)
  earth.rotation.set(.21,t*.09,-.22);air.position.copy(earth.position);air.scale.setScalar(earth.scale.x*1.024)
  cityBase.visible=[4,5,9,15].includes(k);tile.visible=k!==5
  tile.scale.setScalar(k===4?1:3.28*10/27.78345);tile.position.set(k===4?0:-1.55,k===4?0:-1.61,0)
  let width=2*r*12/Math.sqrt(144-r*r)/16
  cityRow.forEach((v,i)=>{v.visible=k===5&&t>=6.32+i*.091;v.scale.setScalar(width);v.position.set((i-7.5)*width,-2.04,0)})
  cube.visible=[8,9,11,12,13,15].includes(k)
  const side=k===11?3.17:k===12?3.12:3.28
  let scale=k===8?.28+.72*ramp(12.69,13.69):k===13?.11+.89*ramp(22.13,24.25):1
  cube.scale.setScalar(side*scale);cube.position.set(k===8||k===13?0:k===12?.35:.51,-side*(1-scale)*.5,0)
  cube.rotation.y=k===8?.55-.47*ramp(12.69,14.69):k===15?.09:0
  mini.visible=k===12;mini.scale.setScalar(side*.6339477/27.78345);mini.position.set(-1.58,-1.52,1.524)
  tower.position.set(-1.53,-1.585,1.34);pyramid.rotation.y=.56;pyramid.scale.setScalar(.78)
  ingots.forEach((o,j)=>o.position.x=(j*1.46+t*2)%14.6-7.3)
  plumes.forEach((o,j)=>{let y=(j*.65+t*.92)%3.5;o.position.set(-3+(j%5)*1.6+y*.51,4.7+y,-3);o.scale.setScalar(.17+y*.16)})
  launch.scale.setScalar(final?.11:1);launch.position.set(final?-1.31:0,final?-1.8+.51*(t-28.67):-.46+.67*ramp(27.5,28.67),final?1.7:0)
  launch.rotation.z=final?-.53:-.19;exhaust.scale.y=.8+.24*Math.sin(t*56)
  return {heat:hook?.39:.27,bloom:.23,sat:.79,exposure:hook?1:1.13,vig:.34}
 }
}
const cues=[[0,'Could humanity'],[1.07,'actually build'],[1.95,'the Death Star?'],[3.06,'At 160 kilometers wide,'],[5.29,'it could stretch across'],[6.35,'16 cities,'],[7.86,'each 10 kilometers wide.'],[9.78,'Even if only 1%'],[11.14,'of its volume were steel,'],[12.69,"we’d need about"],[13.42,'168 trillion tons.'],[16.46,'Humanity produces'],[17.41,'roughly two billion tons'],[18.99,'of steel every year.'],[20.68,'Even using all of it,'],[22.13,"we’d need"],[22.84,'84,000 years'],[24.44,'just to produce the steel.'],[26.47,"And we haven’t even"],[27.45,'transported a single piece'],[28.91,'into space.']]
function overlay(c,t){
 c.save();c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
 const k=shots.findLastIndex(s=>s.at<=t),gold='#ffcc78',white='#eff6ff'
 function txt(s,y,n,col=white,x=531,w=902){c.font='900 '+n+'px "Liberation Sans",Arial';c.lineWidth=n*.125;c.strokeStyle='#09131f';c.strokeText(s,x,y,w);c.fillStyle=col;c.fillText(s,x,y,w)}
 function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function measure(x,y,w){rect(x,y,w,5,gold);for(let p of [x,x+w])rect(p,y-17,5,37,gold)}
 const p=ease(22.14,23.53,t),num=Math.max(1,Math.round(84000*p**3)).toLocaleString('en-US')
 let titles=[
 ['THE DEATH STAR','COULD WE BUILD IT?'],['ASSUMED DIAMETER','160 KM'],['ONE MODEL CITY','10 KM WIDE'],['16 CITIES × 10 KM','160 KM'],
 ['SPHERE  /  80 KM RADIUS','2.14 MILLION KM³'],['ASSUMED STEEL SHARE','1% BY VOLUME'],
 ['2.145 × 10¹³ m³  ×  7.85 t/m³','168 TRILLION TONS'],['SOLID STEEL  /  CUBE EDGE','27.8 KM'],
 ['GLOBAL CRUDE STEEL','1.849 BILLION t'],['ROUNDED ANNUAL OUTPUT','2 BILLION TONS'],['ONE YEAR  /  TOTAL STEEL','634 M  vs  27.8 KM'],
 ['168 TRILLION ÷ 2 BILLION',num+' YEARS'],['STEEL PRODUCTION ONLY','84,000 YEARS'],
 ['ALL THAT STEEL','STILL ON EARTH'],['NEXT CHALLENGE','LIFTING IT'],['ORBITAL ASSEMBLY','STILL TO GO']]
 let [a,b]=titles[Math.max(0,k-2)]
 txt(a,186,46);txt(b,325,k<3?88:115,gold)
 if(k===3){let w=2*2637*1.91/Math.sqrt(100+34*ease(3.06,5.3,t)-3.65);measure(540-w/2,1420,w)}
 if(k===4)measure(126,1354,819)
 if(k===5){for(let j=0;j<16&&t>=6.32+j*.091;j++){c.lineWidth=3;c.strokeStyle=gold;c.strokeRect(117+j*52.87,1380,51,53)}measure(116,478,847);txt('16 EQUAL WIDTHS  /  SCHEMATIC',1340,41)}
 if(k===7){txt('≈ 21,447 KM³ OF STEEL',1380,47,gold);
  for(let i=0;i<100;i++)rect(557+i%10*39,751+Math.floor(i/10)*39,34,34,i===0?gold:'#64829d')
  txt('1 OF 100 EQUAL VOLUMES',1260,48)
 }
 if(k===8)txt('METRIC TONS  •  7,850 KG/M³',1420,44)
 if(k===9){txt('10 KM CITY',1110,39,gold,213,260);txt('27.8 KM',1270,53,white,669)}
 if(k===10)txt('WORLDSTEEL  /  2025',1306,54)
 if(k===11){txt('300 M',901,48,white,201);txt('634 M',1333,56,gold,691)}
 if(k===12){
  txt('1 YEAR',1073,46,gold,182);rect(186,1110,4,159,gold);txt('≈ 44× THE EDGE',1344,46)
 }
 if(k===13){rect(100,1360,852,25,'#25384b');rect(100,1360,852*p**3,25,gold);txt('ALL WORLD OUTPUT',1289,46)}
 if(k===14){
  txt('GREAT PYRAMID  •  ≈ 4,500 YEARS AGO',508,42)
  for(let j=0;j<19;j++){rect(97+j*46,1287,38,57,'#405467');rect(97+j*46,1287,38*Math.min(j===18?2/3:1,ease(24.34+j*.08,24.54+j*.08,t)),57,gold)}
  txt('≈ 18.7 × THAT TIME',1412,55)
 }
 if(k===15)txt('10 KM CITY',1110,40,gold,201)
 if(k>=16)txt('CONCEPT  /  NOT TO SCALE',1406,40)
 txt(cues.findLast(x=>x[0]<=t)[1],1543,75,white,531,866)
 c.restore()
}
export default {duration:30,shots,setup,overlay}
