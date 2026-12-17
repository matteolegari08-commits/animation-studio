import * as T from 'three';
import {V,group,matte,lit,box,ball,cyl,line,torus,tex,plane,halo,batch,rng,ease,mix,mesh} from 'core/kit';
import {director} from 'cinema/lens';
import {sampleAnimation} from 'actors/animations';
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
 return (t,inside)=>{
  earth.rotation.set(.43,-.5+.052*t,-.28);
  earth.position.set(inside?.5:1.75,inside?2.54:-4.54,-8);
  earth.scale.setScalar(inside?2.6:5.72);air.scale.setScalar(earth.scale.x*1.028);air.position.copy(earth.position)
 }
}
const warm=0xffcb82,cold=0x9bd5ed,coal=0x101821,chrome=0x8e989c,walnut=0x654130;
const basic=(color,power=1)=>lit(color,power);
function sign(g,text,x,y,z,w,h,bg='#192835',fg='#fff5cf',fs=86){
 const map=tex(768,160,(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);c.font='bold '+fs+'px "Liberation Sans",Arial';c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.fillText(text,W/2,H*.53,W*.91)});
 return plane(g,new T.MeshBasicMaterial({map}),x,y,z,w,h)
}
function light(g,x,y,z,col,pow,r){
 const lamp=new T.PointLight(col,pow,r);lamp.position.set(x,y,z);g.add(lamp);return lamp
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
function market(g){
 const shelf=matte(0xb6b8af),rail=matte(0x37444a),paper=matte(0xe4d9b8),products=[0x994e39,0xc0ad76,0x69785b,0xb88541,0x37536b,0xb08a7d].map(v=>matte(v));
 box(g,0x797d78,0,-.09,-3,10,.18,22);
 box(g,slate,0,3.65,-4,10,.12,22);
 box(g,slate,0,1.8,-8,10,3.6,.15);
 for(let side of [-1,1]){
  box(g,rail,side*1.96,1.19,-2,.12,2.39,11);
  for(let k=0;k<5;k++){
   let y=.15+k*.459;
   box(g,shelf,side*1.65,y,-2,.67,.06,11);
   box(g,rail,side*1.306,y,-2,.035,.092,11);
   for(let j=0;j<39;j++){
    let z=-7.28+j*.276,m=products[(k+Math.floor(j/4))%6];
    box(g,paper,side*1.285,y,z,.015,.054,.127);
    if(k%2===0)box(g,m,side*1.52,y+.205,z,.27,.35,.25,.013);
    else cyl(g,m,side*1.52,y+.183,z,.12,.3,.12,12);
    box(g,paper,side*1.378,y+.204,z,.012,.097,.18);
    box(g,rail,side*1.367,y+.2,z,.012,.024,.125)
   }
  }
  for(let j=-3;j<=1;j++)box(g,basic(0xfff3cf,2),side*.72,3.54,j*2,.15,.06,1.85)
 }
 for(let x of [-.88,0,.88])for(let y of [.29,.76,1.23,1.7]){
  box(g,shelf,x,y,-7.65,.85,.39,.62);
  for(let i=0;i<5;i++)box(g,products[(i+Math.floor(y*4))%6],x-.31+i*.155,y,-7.29,.129,.33,.15)
 }
 sign(g,'24 / 7    MARKET',0,2.63,-7.85,2.98,.65);
 sign(g,'01    /    GROCERIES',0,2.42,-3.11,1.47,.39);
 batch(g)
}
function forest(g){
 const trunk=matte(0x292321),green=[0x213435,0x31493e,0x405343].map(v=>matte(v));
 box(g,0x18251e,0,-.135,-5,45,.22,46);
 for(let i=0;i<125;i++){
  const x=(rand()-.5)*36,z=rand()*20-18,h=5+rand()*10;
  if(Math.abs(x)<6.6&&z>-5)continue;
  cyl(g,trunk,x,h/2,z,.184,h,.07,8);
  for(let k=0;k<5;k++)cyl(g,green[(i+k)%3],x,h*(.42+.138*k),z,1.7-k*.221,h*.44,.02,9)
 }
 batch(g)
}
function mansion(g){
 forest(g);
 const wood=matte(walnut),rock=matte(0x8b7b69),black=matte(ink),gold=basic(0xffba70,1.23),glass=basic(0x986135,1.06);
 for(let j=0;j<2;j++){
  let y=3.12*j,x=j?.67:0,w=j?8:11;
  box(g,rock,x,y+.09,-2,w,.28,5.2);
  box(g,black,x,y+3.06,-2,w+.62,.25,5.92);
  box(g,gold,x,y+2.9,.86,w,.04,.05);
  box(g,glass,x,y+1.56,-1.2,w,2.92,.1);
  for(let k=-3;k<=3;k++){
   box(g,black,x+k*w/6,y+1.54,.48,.087,3,.15);
   if(k%2===0)box(g,wood,x+k*w/6,y+1.54,-.54,.4,3,1.8)
  }
  for(let i of [-1,1]){
   box(g,rock,x+i*w*.48,y+1.58,-1.8,.47,3,4.6);
   cyl(g,gold,x+i*1.14,y+2.24,0,.23,.27,.14);
   halo(g,warm,x+i*1.14,y+2.25,.25,2.52,.68)
  }
  box(g,0xb09471,x,.68+y,-.11,2.68,.7,.76,.1)
 }
 box(g,wood,-3.08,3.3,-1.15,1.27,6.6,3.84);
 box(g,rock,0,.02,4,10,.12,7.75);
 box(g,0x0d2933,0,.11,4.26,5.54,.12,5.7);
 const water=tex(512,512,c=>{
  c.fillStyle='#175265';c.fillRect(0,0,512,512);
  for(let j=0;j<1100;j++){c.fillStyle=rand()<.18?'#ffcd7959':'#7ee2f547';c.fillRect(rand()*512,rand()*512,rand()*49,1+rand()*2)}
 });
 const pool=plane(g,new T.MeshBasicMaterial({map:water}),0,.18,4.26,5.42,5.61);pool.rotation.x=-Math.PI/2;
 for(let i of [-1,1]){
  box(g,basic(cold),i*2.7,.18,4.26,.035,.045,5.62);
  for(let z of [2.4,5.5]){
   box(g,rock,3.52*i,.29,z,.88,.36,2.1,.08);
   box(g,ivory,3.52*i,.52,z-.64,.86,.19,.73,.067).rotation.x=.36
  }
 }
 water.wrapT=T.RepeatWrapping;
 batch(g);return t=>water.offset.y=t*.034
}
function lounge(g){
 const brass=matte(0xb58a50),oak=matte(walnut),black=matte(0x191919),cream=matte(0xdac6a5),litGold=basic(warm,1.8);
 const trees=group(g,0,0,-5);forest(trees);
 box(g,oak,0,-.076,1,13,.15,9);
 for(let i=-13;i<=13;i++)box(g,black,i*.46,.002,.5,.006,.003,8);
 box(g,oak,0,4.14,0,13,.25,9);
 
 for(let i=-4;i<=4;i++)box(g,black,i*1.52,2,-2.24,.106,4,.16);
 for(let y of [.05,3.85])box(g,black,0,y,-2.24,13,.17,.22);
 for(let i of [-1,1]){
  box(g,oak,i*4.74,2,-.12,.15,4,5);
  for(let k=0;k<8;k++)cyl(g,cream,i*(3.52+k*.13),1.98,-2.07,.116,3.93);
  box(g,litGold,i*3.1,3.98,.2,.043,.05,4);
  light(g,i*2.7,2.25,.36,warm,6,5)
 }
 box(g,0x584037,0,.022,.58,5.04,.034,3.12,.012);
 for(let i=0;i<3;i++){
  box(g,cream,-1.69+i*.81,.38,.04,.79,.51,1.03,.12);
  box(g,cream,-1.69+i*.81,.75,-.426,.8,.93,.32,.11);
  box(g,i===1?walnut:0x9b785d,-1.69+i*.81,.83,-.18,.54,.48,.21,.08).rotation.z=.22
 }
 for(let x of [-2.16,.41])box(g,cream,x,.58,.04,.24,.71,1.02,.08);
 cyl(g,brass,-.6,.24,1.38,.36,.41,.3);
 cyl(g,black,-.6,.51,1.38,.81,.11,.81,64);
 cyl(g,cream,-.8,.72,1.4,.15,.36,.11);
 for(let j=0;j<7;j++)line(g,brass,[-.82,.81,1.4],[-1.11+j*.094,1.14+rand()*.36,1.4],.009);
 for(let x of [-2.6,-2.03,-1.46]){
  line(g,black,[x,4,.15],[x,2.73,.15]);ball(g,litGold,x,2.7,.15,.186);halo(g,warm,x,2.69,.2,1.7,.6)
 }
 // Entry door at right, tall glass panel to its left.
 box(g,oak,2.28,1.95,-2.12,1.47,3.9,.18);
 for(let i=0;i<10;i++)box(g,black,1.65+i*.14,1.95,-2.02,.012,3.75,.012);
 box(g,black,1.84,1.52,-1.99,.19,.56,.056,.03);
 const lever=group(g,1.84,1.67,-1.89);
 cyl(lever,brass,0,0,0,.068,.19).rotation.x=1.57;
 box(lever,brass,.188,0,.09,.43,.074,.087,.031);
 cyl(g,brass,1.84,1.37,-1.93,.051,.096).rotation.x=1.57;
 for(let i=-1;i<=1;i++)line(g,brass,[i*1.3,3.86,-2.01],[i*1.3,3.16,-2.01],.006);
 const intruder=group(g,.71,0,-2.73),shade=basic(0x05070c);
 ball(intruder,shade,0,2.53,0,.233,.397,.23);
 ball(intruder,shade,0,1.38,0,.406,1.01,.22);
 for(let s of [-1,1]){
  line(intruder,shade,[s*.3,2.1,0],[s*.55,1.17,.08],.08);
  line(intruder,shade,[s*.55,1.17,.08],[s*.48,.18,.18],.064)
 }
 for(let s of [-1,1]){
  line(intruder,shade,[s*.19,.96,0],[s*.21,-.07,0],.112);
  for(let j=0;j<4;j++)line(intruder,shade,[s*.48,.18,.18],[s*(.41+j*.045),-.11+Math.abs(j-2)*.034,.23],.014)
 }
 const aura=halo(g,0xa0cbde,.8,2.36,-3.47,5,.82);
 const clock=group(g,2.31,2.72,-1.96);
 cyl(clock,brass,0,0,0,.521,.092,.521,64).rotation.x=1.57;
 cyl(clock,black,0,0,.05,.488,.052,.488,64).rotation.x=1.57;
 for(let i=0;i<60;i++){
  const mark=group(clock);mark.rotation.z=i*Math.PI/30;
  box(mark,i%5?brass:litGold,0,.438,.083,i%5?.005:.024,i%5?.024:.071,.01)
 }
 const hands=[.246,.367,.405].map((h,i)=>{
  let a=group(clock,0,0,.101+.018*i);box(a,i===2?brass:litGold,0,h/2,0,i===2?.009:.029,h,.013);return a
 });
 ball(clock,brass,0,0,.16,.043);
 batch(g);
 return t=>{
  hands.forEach((v,i)=>v.rotation.z=Math.max(0,16.78-t)*[.009,.085,.54][i]);
  lever.rotation.z=-.49*(Math.sin(Math.PI*ease(18.65,19.04,t))+.7*Math.sin(Math.PI*ease(19.14,19.44,t))+ease(19.51,19.92,t));
  intruder.visible=t>17.31;intruder.position.x=.75+.37*(1-ease(17.31,18.36,t));
  intruder.rotation.z=.13*ease(17.46,18.44,t);
  aura.material.opacity=.46+.42*ease(17.2,17.4,t)
 }
}
function station(g){
 const hull=matte(0xd0d5d3),metal=matte(0x344a60),solar=matte(0x1b3555),lamp=basic(0x9bdfff,2);
 const s=group(g);
 for(let i=-2;i<=2;i++){
  cyl(s,hull,0,i*.84,0,.42,.8,.42,32);cyl(s,metal,0,i*.84+.34,0,.44,.114);
  for(let j=-1;j<=1;j++)box(s,lamp,j*.18,i*.84,.413,.094,.084,.049)
 }
 for(let d of [-1,1]){
  ball(s,hull,0,2.05*d,0,.4,.32,.4);
  cyl(s,metal,0,d*.73,0,.094,5.68).rotation.z=1.57;
  for(let k of [-1,1]){
   let x=d*1.91,y=.86*k;
   box(s,solar,x,y,0,2.43,1.12,.09);
   for(let j=-6;j<=6;j++)box(s,hull,x+j*.2,y,.052,.015,1.12,.017);
   for(let j=-2;j<=2;j++)box(s,chrome,x,y+j*.27,.06,2.43,.017,.013);
   halo(s,cold,x+d*1.2,y,.1,.57,.72)
  }
 }
 torus(s,metal,0,0,0,.96,.095).rotation.x=1.12;
 torus(s,hull,0,0,0,.88,.068).rotation.x=1.12;
 batch(s);return t=>s.rotation.set(.3+.23*Math.sin(t),-.23+.29*Math.cos(.8*t),-.52+.17*Math.sin(.93*t))
}
function corridor(g){
 const frame=matte(0x283a4b),hull=matte(0xc0c7ca),floor=matte(0x4d6071),bulb=basic(0xc6f4ff,2);
 for(let j=-6;j<=4;j++){
  const z=j*1.42;
  box(g,floor,0,-.095,z,4,.18,1.39);
  box(g,hull,0,3.47,z,4,.14,1.39);
  box(g,frame,0,3.31,z,.93,.19,1.4);
  box(g,bulb,0,3.19,z,.66,.054,.98);
  for(let d of [-1,1]){
   box(g,frame,d*1.95,1.7,z,.14,3.45,1.42);
   box(g,hull,d*1.81,1.7,z,.21,2.41,1.33,.047);
   for(let k of [0,1,2])box(g,frame,d*1.692,1.26+k*.28,z,.032,.06,.65);
   box(g,frame,d*1.67,1.69,z-.67,.33,3.3,.09);
   for(let k of [-1,1])box(g,hull,d*1.59,1.7+k*1.43,z,.2,1,1.396).rotation.z=d*k*.78;
   box(g,bulb,d*1.03,.008,z,.045,.02,1.39);
  }
 }
 box(g,ink,0,1.7,-9.6,4,3.5,.4);
 sign(g,'SECTOR   03',0,2,-9.33,2.5,.49);
 batch(g)
}
function stores(g){
 const unit=matte(0xc7c8bb),rib=matte(0x485966),tag=matte(0xc6984f);
 box(g,slate,0,1,-1.2,9,7,.2);
 for(let x=-3;x<=3;x++)for(let y=0;y<5;y++){
  const b=x*.91,h=.29+y*.58;
  box(g,unit,b,h,-.69,.87,.54,.68,.052);
  for(let d of [-1,1])box(g,rib,b+.326*d,h,-.34,.062,.5,.05);
  box(g,tag,b,h-.114,-.34,.38,.094,.034);
  box(g,rib,b,h+.08,-.333,.245,.063,.029)
 }
 box(g,ink,0,3.16,-.51,6.52,.47,.54);
 sign(g,'SUPPLIES   /   365 DAYS',0,3.16,-.223,2.51,.39);
 batch(g)
}
function cabin(g){
 const wall=matte(0x9ca8ae),dark=matte(0x233440),lightbar=basic(0xbbebff,1.67);
 for(let j=-2;j<5;j++){
  box(g,dark,0,-.076,j,7,.14,.994);
  for(let d of [-1,1])box(g,lightbar,d*1.78,.008,j,.055,.022,.968)
 }
 for(let d of [-1,1]){
  box(g,wall,d*3.82,2.4,-2.14,3.8,6,.46);
  box(g,dark,d*2,2.5,-1.89,.28,5,.62,.082);
  box(g,lightbar,d*1.85,2.41,-1.61,.045,4.35,.04);
  for(let y of [.51,4.35]){
   box(g,dark,d*1.62,y,-1.94,.39,1.4,.51).rotation.z=d*(y>2?.8:-.8)
  }
 }
 for(let y of [.082,4.86]){
  box(g,wall,0,y,-2.15,4.21,.68,.44);
  box(g,dark,0,y,-1.82,4.23,.72,.21);
 }
 batch(g)
}
function radio(g){
 const shell=group(g,0,1.05,0);
 box(shell,slate,0,0,0,1.52,.88,.55,.09);
 box(shell,ink,0,0,.261,1.39,.75,.057,.032);
 sign(shell,'UPLINK   /   01',-.135,.25,.296,.86,.137);
 for(let i=0;i<9;i++)box(shell,chrome,.483,-.25+i*.065,.296,.265,.022,.012);
 for(let i=0;i<4;i++)cyl(shell,chrome,-.51+i*.213,-.258,.333,.057,.09).rotation.x=1.57;
 line(shell,chrome,[-.6,.4,0],[-.76,1.38,0],.014);
 const screen=tex(512,144,()=>{});plane(shell,new T.MeshBasicMaterial({map:screen}),-.14,.027,.297,.881,.241);
 box(g,0x697882,0,.536,0,4,.13,1.55);
 const c=screen.image.getContext('2d');
 return t=>{
  c.fillStyle='#061522';c.fillRect(0,0,512,144);
  c.strokeStyle='#93e5e9';c.lineWidth=4;c.beginPath();
  for(let x=0;x<512;x++)c.lineTo(x,70+(t<26.28?Math.sin(.21*x+t*43)*Math.sin(x*.06)*48:1));
  c.stroke();if(t>=26.28){
   c.fillStyle='#0c1826';c.fillRect(0,0,512,144);c.fillStyle='#f9c87a';c.font='bold 74px "Liberation Sans",Arial';c.textAlign='center';c.fillText('NO SIGNAL',256,96,460)
  }
  screen.needsUpdate=true
 }
}
// One extra pass per destination while the portals or the comparison are visible.
function feeds(scene,sets){
 const sizes=[0xaab8c2,0x334c61,0x030615];
 const cams=sets.map((src,i)=>{
  const world=new T.Scene();world.background=new T.Color(sizes[i]);
  if(i<2)world.fog=new T.FogExp2(sizes[i],i?.045:.054);
  const clone=src.clone();world.add(clone);
  world.add(new T.HemisphereLight(i===1?0x95abce:0xd9e8ff,0x6a6274,[1.34,.61,.41][i]));
  const key=new T.DirectionalLight(i===1?0xffbe80:0xfff1d8,[1.8,.85,2.72][i]);key.position.set(-4,6,3);world.add(key);
  const camera=new T.PerspectiveCamera(42,1,.05,60);
  const target=new T.WebGLRenderTarget(384,384);
  return {world,clone,camera,target,material:new T.MeshBasicMaterial({map:target.texture})}
 });
 let time=0;
 scene.onBeforeRender=(renderer)=>{
  if(time>=4&&time<29)return;
  const last=time>=29,old=renderer.getRenderTarget(),w=renderer.domElement.width;
  const p=last?(time-29)/6:time/4;
  cams.forEach(({world,clone,camera,target},i)=>{
   const width=last?w:Math.round(w*(time>=2.4?.89:.31)),height=Math.round(width*(last?.377:time>=2.4?1.36:2.33));
   target.setSize(width,height);camera.aspect=width/height;
   camera.fov=last?[39,34,41][i]:[47,48,42][i];camera.updateProjectionMatrix();
   const pos=[[-.95+1.84*p,last?2.23:1.77,7-p*4],[4-7*p,last?3.13:3.88,last?13.5:23.1],[.8-p*1.6,.36,last?8.23:13]];
   camera.position.set(...pos[i]);camera.lookAt(...[[0,1.25,-5],[0,2.32,1],[0,-.27,0]][i]);
   clone.visible=true;
   if(i===2){clone.children.at(-1).rotation.z=-.4+p*.42;clone.children[0].rotation.y=-.6+p*.37}
   renderer.setRenderTarget(target);renderer.render(world,camera)
  });
  renderer.setRenderTarget(old)
 };
 return {materials:cams.map(c=>c.material),at:t=>time=t}
}
const shots=[
 shot(0,[.44,2.34,10.22],[0,1.65,9.54],[0,1.71,0],[0,1.83,0],.5),
 shot(2.4,[0,1.65,9.54],[.03,1.75,9.14],[0,1.83,0],[0,1.9,0],.3),
 shot(4,[-.63,2.27,6.7],[.32,1.06,2.53],[0,1.65,-4],[0,1.43,-6],1.2),
 shot(5.87,[.31,1.41,4.72],[-.27,1.34,1.63],[-.04,1.52,-1.43],[.04,1.56,-4],1.5),
 shot(8.43,[.35,1.68,7.36],[.05,1.87,6.83],[0,1.62,1.48],[0,1.74,1.48],2),
 shot(9.8,[.12,2.31,5.5],[.23,2.31,4.67],[0,1.21,-4],[0,.44,-5],.5),
 shot(11.13,[.15,1.93,4.36],[.05,1.94,3.97],[0,1.86,1.5],[0,1.89,1.5],4),
 shot(12,[5.24,5.75,27.78],[-.4,3.98,22.94],[0,2.94,1],[0,2.69,.74],.7),
 shot(14.03,[-2.63,1.52,5.06],[.24,1.68,4.83],[-.56,1.54,0],[-.32,1.6,0],1.5),
 shot(15.91,[2.06,2.46,.63],[2.31,2.7,-.11],[2.31,2.72,-1.96],[2.31,2.72,-1.96],2),
 shot(17.16,[-.22,1.83,3.43],[.71,2.03,2.18],[.88,1.95,-2.18],[.93,2.04,-2.18],2),
 shot(18.64,[2.65,1.81,.58],[2.11,1.7,-.15],[2.05,1.59,-1.86],[2.05,1.59,-1.86],3),
 shot(20,[-1.74,1.66,15.7],[.75,.22,12.58],[0,-.37,0],[0,-.22,0],.4,[-6,4]),
 shot(22.36,[0,1.52,5.45],[0,1.48,1.25],[0,1.68,-7],[0,1.7,-8],.72),
 shot(23.86,[1.32,1.88,7.68],[-.25,2.34,7.36],[0,2.1,-.57],[0,2.18,-.5],1),
 shot(25.36,[-.94,1.35,4.4],[.02,1.3,3.74],[0,1.31,0],[0,1.24,0],1.62),
 shot(26.9,[.45,2.16,3.47],[.1,1.82,3.1],[0,1.84,1],[0,1.83,1],3),
 shot(27.84,[-.68,1.48,5.89],[.45,2.1,8.08],[0,1.8,0],[0,1.93,0],.4),
 shot(29,[0,0,7],[0,0,7],[0,0,0],[0,0,0],0)
];
const camera=new T.PerspectiveCamera(40,9/16,.05,60),direct=director(camera,shots,35);
let markers=[];
function setup({scene,key,rim,hemi,fill,player}){
 const sets=Array.from({length:12},()=>group(scene));
 const [doors,avenue,shop,glass,estate,hall,orbit,deck,stock,comm,view,compare]=sets;
 city(avenue);market(shop);
 const pool=mansion(estate),house=lounge(hall),planet=cosmos(orbit),fly=station(orbit);
 planet(20,false);fly(20);
 const ship=orbit.children.at(-1),feed=feeds(scene,[avenue,estate,orbit]);
 corridor(deck);stores(stock);cabin(view);const signal=radio(comm);
 const glimpses=[];
 const palette=[0xaec6be,0xffc583,0xa5dbff];
 for(let i=0;i<3;i++){
  const x=(i-1)*1.13;
  box(doors,ink,x,2.08,0,1.092,2.38,.22,.059);
  box(doors,basic(palette[i],1.58),x,2.08,.125,1.02,2.29,.061,.031);
  plane(doors,feed.materials[i],x,2.08,.16,.948,2.213);
  const peek=group(doors,0,1.82,3.54);
  box(peek,basic(palette[i],1.24),0,0,-.025,1.86,2.52,.04);
  plane(peek,feed.materials[i],0,0,0,1.83,2.49);
  glimpses.push(peek);
  halo(doors,palette[i],x,.92,.19,1.05,.34);
  const a=7*2*Math.tan(20*Math.PI/180)/1920;
  plane(compare,feed.materials[i],0,(960-(457+i*397))*a,0,1004*a,379*a);
 }
 box(doors,0x1e2b36,0,-.071,0,18,.136,15);
 for(let i=-5;i<=5;i++){
  box(doors,slate,i*1.14,.001,2,.014,.006,7);
  box(doors,slate,0,.001,i*1.14,13,.006,.014)
 }
 for(let d of [-1,1]){
  box(glass,coal,d*.79,1.88,.8,.146,4,.21);
  box(glass,walnut,d*2,1.93,.84,1.73,4,.25);
  for(let i=0;i<5;i++)cyl(glass,0x394251,d*(.88+i*.122),1.85,1.17,.109,3.8)
 }
 box(glass,coal,0,.92,.95,3,.12,.46);box(glass,ink,0,.44,.88,4,.92,.25);
 box(glass,walnut,0,-.09,2.88,6,.18,4);
 box(glass,coal,0,2.76,.9,3,.12,.27);
 const style={hat:false,skin:'#e3dbc9',ink:'#18202c',blush:false,top:'hoodie',topColor:'#536a71',bottom:'pants',bottomColor:'#202634',headSize:.93,eyeSize:.86,showNeck:true,showScarf:false,sole:'#5f635f',accent:'#aea58d'};
 const man=player(scene,style),remote=group(man.sockets.right,0,.082,.062);
 box(remote,coal,0,0,0,.146,.307,.097,.022);
 for(let i=0;i<4;i++)box(remote,chrome,0,.067-i*.028,.052,.109,.011,.01);
 cyl(remote,coal,.048,.207,0,.012,.16);
 const fills=[0xa4bce2,0xf5c384,0x9de8ff];
 return (t,b)=>{
  const {keys,ramp,pulse}=b;
  direct(t);camera.updateMatrixWorld();feed.at(t);
  glimpses.forEach((g,i)=>{
   const age=t-2.4-i*8/15;
   g.visible=age>=0&&age<8/15;g.scale.setScalar(.91+.12*ease(0,.52,age))
  });
  const part=t<4?0:t<12?1:t<20?2:t<29?3:4;
  const isNight=t>=8.43&&t<12,inside=t>=14.03&&t<20;
  const pick=t<4?0:t<5.87?1:t<8.43?2:t<12?3:t<14.03?4:t<20?5:t<22.36?6:t<23.86?7:t<25.36?8:t<26.9?9:t<29?10:11;
  sets.forEach((g,i)=>g.visible=i===pick);
  avenue.visible=pick===1||pick===3;
  orbit.visible=pick===6||pick===10;ship.visible=pick===6;
  if(orbit.visible){planet(t,pick===10);fly(t)}
  if(pick===9)signal(t);
  if(pick===5)house(t);if(pick===4||part===0||part===4)pool(t);
  const bg=pick===1?0xa9bbc4:isNight?0x263957:part===2?0x465b70:0x070c14;
  scene.background.set(bg);scene.fog=pick===1||isNight||part===2?new T.FogExp2(bg,isNight?.05:pick===4?.019:inside?.053:.031):null;
  hemi.color.set(part===2?0xa0b2d8:0xcfdef5);hemi.groundColor.set(0x747787);
  hemi.intensity=isNight?.46:part===2?.65:pick===6?.37:1.04;
  key.color.set(part===2?warm:isNight?cold:0xffe6cd);
  key.intensity=isNight?.42:part===2?(inside?1.13:.76):part===3?1.85:2.09;
  key.position.set(-2.87,4.52,3.26);key.castShadow=[0,2,3,5,7,9,10].includes(pick);
  rim.color.set(part===2?0x7794b8:cold);rim.intensity=isNight?1.83:part===2?.72:1.36;
  fill.color.set(fills[Math.max(0,part-1)%3]);fill.position.set(.56,2.26,2.56);
  fill.intensity=isNight?.75:inside?1.54:part===3?.48:.35;
  const peeking=t>=9.8&&t<11.13,react=t>=11.13&&t<12,call=t>=26.9&&t<27.84;
  man.root.visible=pick===0||isNight&&!peeking||pick===10;
  remote.visible=call;
  if(man.root.visible){
   let back=pick===0||isNight&&!react||pick===10&&!call;
   man.root.rotation.y=back?Math.PI:0;
   const x=pick===0?-.44:isNight?(react?0:-.25):call?0:-.35;
   let yaw=keys([0,-.63],[1.14,.1],[2.25,.68],[3.88,-.36],[8.43,.05],[9.06,.22],[9.65,-.48],[11.12,-.55],[11.35,-.32],[11.6,.38],[12,.2],[26.9,.27],[27.68,-.08],[27.84,-.14],[29,-.43]);
   man.act(t,{x,z:pick===0?1.64:isNight?1.56:call?1:.13,
    mood:react?'shock':'worry',yaw,pitch:pick===0?-.27:isNight?.12:call?.27:-.4,tilt:.04*Math.sin(t*4),
    blink:Math.max(0,1-16*Math.abs(t-27.43)),hands:call?[[-.29,.83,.09],[.3,1.42-.26*ramp(27.27,27.81),.42]]:isNight?[[-.36,.93,.32],[.41,1.1+.23*ramp(9,9.62),.44]]:[[-.33,.81,.09],[.33,.81,.1]]})
  }
  markers=[-1.13,0,1.13].map(x=>{const p=V(x,2.96,.2).project(camera);return [540*(1+p.x),960*(1-p.y)]});
  const flicker=.35*pulse(8.43,.24)+.36*pulse(17.25,.22)+.33*pulse(17.49,.18);
  return {heat:part===2?.67:.35,bloom:.2,sat:part===2?.83:.68,exposure:(isNight?1.03:pick===4?1.28:.88)-flicker,vig:part===4?.15:.43}
 }
}
const names=['THE EMPTY CITY','THE MANSION','THE SPACE STATION'];
const paper='#fff6e2',honey='#ffd192';
function text(c,s,x,y,size,w,col=paper,edge=0){
 c.font='bold '+size+'px "Liberation Sans",Arial,sans-serif';c.fillStyle=col;
 if(edge){c.lineWidth=edge;c.strokeStyle='#070d15';c.strokeText(s,x,y,w)}
 c.fillText(s,x,y,w)
}
function number(c,i,x,y,r){
 c.fillStyle='#0b131fac';c.beginPath();c.arc(x,y,r,0,7);c.fill();
 c.strokeStyle=honey;c.lineWidth=4;c.stroke();text(c,''+(i+1),x,y+3,r*1.3,2*r,honey)
}
function overlay(c,t){
 c.save();c.textBaseline='middle';c.textAlign='center';c.lineJoin='round';
 if(t<4){
  text(c,'$100,000,000',540,244,143,938,honey,10);
  text(c,t<2.4?'SURVIVE ONE YEAR':'PICK ONE PLACE',540,364,63,848,paper,8);
  if(t<2.4)markers.forEach(([x,y],i)=>number(c,i,x,y,61));
  else {const k=Math.min(2,Math.floor((t-2.4)*15/8));number(c,k,540,633,63);text(c,names[k],540,1254,62,777,paper,9)}
 }else if(t<29){
  const i=t<12?0:t<20?1:2;
  const g=c.createLinearGradient(0,0,0,386);g.addColorStop(0,'#040c16ff');g.addColorStop(1,'#040c1600');
  c.fillStyle=g;c.fillRect(0,0,1080,386);number(c,i,142,194,61);
  c.textAlign='left';text(c,names[i],240,197,75,753,paper,6);c.textAlign='center';
  if(t>16.76&&t<17.16)text(c,'12:00 AM',540,1240,82,600,paper,10);
 }else{
  text(c,t<31.48?'$100,000,000':'CHOOSE WISELY',540,162,112,934,honey,7);
  for(let i=0;i<3;i++){
   let y=457+397*i;
   c.strokeStyle='#a69b83';c.lineWidth=3;c.strokeRect(38,y-189,1004,378);
   const g=c.createLinearGradient(0,y+52,0,y+190);g.addColorStop(0,'#03091300');g.addColorStop(1,'#030913ed');c.fillStyle=g;c.fillRect(40,y+52,1000,137);
   number(c,i,135,y+109,51);c.textAlign='left';text(c,names[i],214,y+118,59,736,paper,6);c.textAlign='center'
  }
  text(c,'NO SWITCHING   /   NO EARLY EXIT',540,1516,43,928,honey,4)
 }
 const row=cues.findLast(([at])=>t>=at);
 if(row)text(c,row[1],521,t>=29?1648:1447,77,878,'#fff',14);
 c.restore()
}
const cues=[[0, "You get a hundred"], [0.76, "million dollars"], [1.43, "if you survive"], [2.06, "one year"], [2.56, "in one of these"], [3.3, "three places."], [4, "Number one."], [4.79, "An abandoned city."], [6.04, "Unlimited food,"], [7.04, "electricity,"], [7.57, "and anything you need."], [8.64, "But every night,"], [9.89, "you hear footsteps"], [10.76, "outside your window."], [12, "Number two."], [12.95, "A luxury mansion"], [14.1, "with everything"], [14.77, "you could ever want."], [16, "But every night"], [16.73, "at midnight,"], [17.73, "something tries"], [18.45, "to get inside."], [20, "Number three."], [20.96, "A fully automated"], [22.14, "space station."], [22.97, "You're perfectly safe,"], [24.02, "with enough supplies"], [24.88, "for a year."], [25.79, "But you can never"], [26.92, "contact another"], [27.76, "human being."], [29, "One year."], [30.12, "A hundred million dollars."], [32.25, "No second chances."], [33.81, "Which one are you choosing?"]];
export default {duration:35,shots,setup,overlay};
