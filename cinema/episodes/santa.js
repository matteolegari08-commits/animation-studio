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
 const moon=ball(g,matte(0xffffff,{map:globeMap(true)}),.92,1.46,0,.66,.72,.72,64);
 return (t,far)=>{
  earth.rotation.set(.18,-.56+(t-4)*.26,-.32);earth.position.set(far?-.92:0,far?-2.4:0,0);
  earth.scale.setScalar(far?1.32:1.9);air.scale.setScalar(earth.scale.x*1.03);air.position.copy(earth.position);moon.visible=far
 }
}
const red=matte(0x9f1521),fur=matte(0xfff4db),gold=matte(0xe4aa51,{metalness:.48,roughness:.27}),dark=matte(0x291822),wood=matte(0x713b29),snow=matte(0xceebff),glow=lit(0xffb451,2),pine=matte(0x12413e),sin=Math.sin,cos=Math.cos;
function present(g,x,y,z,s,m=red){
 const a=group(g,x,y,z);a.scale.setScalar(s);
 box(a,m,0,0,0,1,.86,1,.045);box(a,gold,0,0,0,.16,.9,1.02);box(a,gold,0,0,0,1.02,.91,.16)
 for(let d of [-1,1])torus(a,gold,.12*d,.52,0,.112,.027).rotation.y=.3*d
 return a
}
function santa(parent,player){
 const a=player(parent,{hat:false,skin:'#ffe0c3',top:'hoodie',topColor:'#b61c29',bottom:'pants',bottomColor:'#831524',ink:'#291c22',sole:'#39272b',showScarf:false,headSize:.95,eyeSize:.87,armLength:1.18});
 let h=a.head;
 cyl(h,red,0,.49,0,.446,.55,.13).rotation.z=.15;
 line(h,red,[-.06,.69,0],[-.44,.52,0],.118);ball(h,fur,-.48,.46,.03,.133);
 torus(h,fur,0,.245,0,.404,.078).rotation.x=1.571;
 for(let d of [-1,1]){
  ball(h,fur,.334*d,-.158,.236,.13,.237,.115).rotation.z=-d*.35;
  ball(h,fur,.127*d,-.135,.454,.157,.058,.052).rotation.z=-d*.23
 }
 for(let i=-4;i<=4;i++)ball(h,fur,i*.077,-.39+.009*i*i,.31-.006*i*i,.119,.205,.112,14)
 ball(h,0xe89c7a,0,-.077,.47,.067,.053,.054);
 ball(a.root,red,0,1.095,0,.31,.36,.25);
 cyl(a.root,dark,0,.971,0,.312,.104);box(a.root,gold,0,.977,.316,.145,.105,.023);
 for(let y of [1.12,1.24,1.36])ball(a.root,gold,0,y,.252,.029);
 return a
}
function sleigh(p){
 const ship=group(p);
 box(ship,red,0,.59,0,1.34,.32,2.36,.135);
 for(let d of [-1,1]){
  box(ship,red,d*.64,.91,-.14,.12,.58,2,.07);
  box(ship,gold,d*.64,1.21,-.14,.13,.064,2.04,.03);
  for(let z of [-.79,.73])line(ship,gold,[d*.53,.55,z],[d*.53,.13,z-.13],.05)
  line(ship,gold,[d*.53,.12,-1.34],[d*.53,.12,1.28],.059)
  torus(ship,gold,d*.53,.37,1.28,.25,.055).rotation.y=1.57;
  for(let j=0;j<5;j++)ball(ship,gold,d*.716,.89,j*.37-.86,.05)
 }
 box(ship,red,0,1.02,-1,1.34,.89,.23,.08);box(ship,red,0,.89,1,1.34,.48,.21,.08)
 ball(ship,wood,0,1.33,-1.1,.69,.66,.54);
 present(ship,.24,1.87,-1,.49,pine);present(ship,-.27,1.78,-1.23,.54);
 const legs=[];
 for(let d of [-1,1]){
  let g=group(ship,d*.64,.94,3.38);
  ball(g,wood,0,0,0,.28,.31,.66);line(g,wood,[0,0,.36],[0,.6,.62],.173);
  ball(g,wood,0,.62,.68,.193,.228,.32);ball(g,dark,0,.59,.97,.097);
  torus(g,red,0,.29,.49,.18,.044).rotation.x=.46;ball(g,glow,0,.27,.73,.053);
  line(ship,dark,[d*.46,1.31,.45],[d*.65,1.23,3.82],.023);
  for(let k of [-1,1]){
   ball(g,dark,k*.157,.674,.78,.038);
   ball(g,wood,k*.2,.78,.57,.082,.155,.05).rotation.z=-k*.78;
   line(g,gold,[k*.085,.77,.62],[k*.41,1.26,.42],.031);
   for(let j=0;j<3;j++)line(g,gold,[k*(.16+.1*j),.88+.15*j,.57-.06*j],[k*(.14+.1*j),1.1+.15*j,.64-.06*j],.021)
   for(let z of [-1,1]){
    let l=group(g,k*.145,-.097,z*.395);legs.push([l,z,k,d]);
    line(l,wood,[0,0,0],[0,-.39,.08*z],.073);line(l,wood,[0,-.39,.08*z],[0,-.66,-.1],.047);
    ball(l,dark,0,-.66,-.1,.07,.07,.105)
   }
  }
 }
 return [ship,t=>legs.forEach(([l,z,k,d])=>l.rotation.x=z*(-.78+.54*sin(t*9+k+d*.6)))]
}
function tree(g,x,y,z,s){
 for(let j=0;j<4;j++){
  const r=s*(.39-.064*j),h=s*.49,Y=y+s*(.29+j*.18)
  cyl(g,pine,x,Y,z,r,h,0,10);cyl(g,snow,x,Y+.055*s,z,r*.9,h*.9,0,10)
 }
}
function village(g){
 const wall=[matte(0x743c42),matte(0x486074),matte(0xa4866f)];
 box(g,snow,0,-.2,0,85,.3,60)
 for(let i=-6;i<=6;i++)for(let j=0;j<3;j++){
  let x=5*i,z=-j*5,h=2.6+((i+6+j)%3)*.51;
  box(g,wall[(i+j+6)%3],x,h/2,z,3.69,h,3.1)
  for(let d of [-1,1]){
   box(g,snow,x+d,h+.55,z,2.51,.22,3.66).rotation.z=-d*.58
   for(let y of [.86,h-.57]){
    box(g,glow,x+d,y,z+1.566,.69,.74,.056);
    box(g,wood,x+d,y,z+1.61,.045,.75,.05);box(g,wood,x+d,y,z+1.61,.72,.053,.05)
   }
  }
  box(g,wood,x,.88,z+1.57,.82,1.76,.11);
  box(g,wood,x+.81,h+1.21,z,.57,1.5,.57);box(g,snow,x+.81,h+1.96,z,.71,.12,.71)
  if(!j){tree(g,x+2.2,0,z+2,2.7);for(let n=-5;n<=5;n++)ball(g,n%3?glow:red,x+n*.354,h-.21+.007*n*n,z+1.82,.066,.066,.066,8)}
 }
 for(let i=0;i<48;i++){
  let h=3+rand()*12,x=rand()*65-32,z=-15-rand()*12;box(g,wall[1],x,h/2,z,2,h,2)
  for(let j=1;j<h;j+=1.3)box(g,glow,x,j,z+1.01,1.45,.29,.05)
 }
 batch(g);g.traverse(m=>{m.castShadow=false})
}
function hearth(g){
 for(let j=0;j<20;j++)box(g,wood,0,-.08,j*.45-3,10,.15,.44)
 box(g,0x1d3435,0,2,-1.85,10,7,.21)
 box(g,dark,0,1.15,-1.64,3,2.4,.15)
 for(let j=0;j<18;j++)for(let i=-3;i<=3;i++){
  if(j<9&&Math.abs(i)<2)continue
  box(g,(j+i)%2?wood:0x874732,i*.68,.137+j*.28,-1.26,.669,.269,.84,.019)
 }
 box(g,wood,0,4.41,-.786,2.48,3.54,.145);box(g,dark,0,2.58,-1.21,5,.22,1.22,.055)
 for(let i=-10;i<=10;i++){
  let y=2.66+.11*cos(i*.61)
  ball(g,pine,i*.224,y,-.55,.215,.149,.124,12);ball(g,i%3?glow:red,i*.224,y-.072,-.414,.053)
 }
 for(let d of [-1,1]){
  box(g,red,d*1.52,2.09,-.66,.35,.76,.22,.077);box(g,fur,d*1.52,2.41,-.66,.415,.18,.27,.043);ball(g,red,d*1.38,1.77,-.66,.289,.156,.121)
 }
 torus(g,pine,0,3.55,-.71,.56,.154)
 for(let i=0;i<17;i++)ball(g,i%2?red:glow,.56*cos(i*.37),3.55+.56*sin(i*.37),-.53,.062)
 for(let i=0;i<5;i++)line(g,wood,[-.84,.12+i*.07,-.82],[.8,.26,-.97],.1);
 cyl(g,0x7d1926,0,.01,1,1.86,.04);torus(g,gold,0,.04,1,1.71,.022).rotation.x=1.57
 for(let d of [-1,1])present(g,1.65*d,.34,.11,.73,d<0?red:pine)
 batch(g)
 return Array.from({length:11},(_,i)=>ball(g,lit(i%2?0xff7111:0xffce52,2),(i-5)*.136,.48,-1.1,.145,.45,.116,12))
}
const shot=(at,eye,end,aim,to=aim,roll=0)=>({at,eye:[eye,end],aim:[aim,to],blur:.86,roll,ease:.25})
const shots=[
 shot(0,[6,3,15],[3,2.6,10],[0,1,0],[0,1.24,0],-5),
 shot(2,[1,2.05,6.9],[-.48,1.84,4.23],[-1.42,1.65,.04],[-1.49,1.62,.1]),
 shot(4.49,[0,.2,3.5],[0,.1,10.5],[0,0,0]),
 shot(6.32,[0,.1,10.5],[.6,0,12.4],[0,0,0]),
 shot(7.85,[4,4,13],[2,2,10],[0,.1,0],[0,.6,0],-6),
 shot(9.86,[.5,7,10],[-2,5,8],[0,-.66,-1],[0,-.8,-1],5),
 shot(12,[2,4.4,9],[1.5,3.8,7.1],[0,2.32,0],[0,1.3,0]),
 shot(13.45,[1.6,2.3,7.5],[.48,1.55,6.1],[0,2.24,0],[0,1.34,0]),
 shot(15.36,[.6,1.34,4.52],[.4,1.6,6.5],[0,1.08,0],[0,2.41,0]),
 shot(16.65,[3,2.9,13],[.4,2,10],[0,.92,0],[0,.72,0],-7),
 shot(18.64,[2,1.2,11],[-1,3,12],[0,1.25,0],[0,1,0],6),
 shot(20.37,[-1,2,10],[1,1,13],[0,.65,0],[0,.58,0],-8),
 shot(22.28,[0,-1.65,7.8],[0,0,11.6],[0,-1.7,0],[0,0,0]),
 shot(24.4,[0,0,11.6],[0,.4,10.5],[0,0,0],[0,.41,0]),
 shot(26.58,[2,1.6,7.4],[1.43,1.7,6.41],[0,1.19,.65]),
 shot(28.31,[.41,1.64,4.7],[.13,1.55,4.05],[0,1.48,.84])
]
function setup({scene,player,key,hemi,rim,fill}){
 const town=group(scene),space=group(scene),cabin=group(scene),roof=group(scene),alps=group(scene),sea=group(scene),flight=group(scene);
 const astro=cosmos(space),fire=hearth(cabin),[ship,gallop]=sleigh(flight);
 village(town)
 for(let i=0;i<70;i++){
  let x=rand()*65-32,z=-3-rand()*18,h=rand()*8+4;
  cyl(alps,0x344c6e,x,h/2-6,z,4,h,0,6);cyl(alps,snow,x,h*.84-6,z,1.33,h*.32,0,6)
 }
 box(sea,0x0c4561,0,-1,0,85,.2,64)
 for(let i=0;i<460;i++)box(sea,snow,rand()*65-32,-.87,rand()*24-20,rand()*2,.029,.079)
 for(let i=0;i<5;i++)for(let d of [-1,1])box(roof,wood,d*.79,.09+i*.22,0,.22,.214,1.71)
 box(roof,wood,0,.51,-.75,1.66,1.04,.22);box(roof,wood,0,.51,.75,1.66,1.04,.22);box(roof,snow,0,1.05,.75,1.96,.14,.33)
 for(let d of [-1,1])box(roof,snow,d*1.85,-.68,0,4,.21,6).rotation.z=-d*.35
 const man=santa(ship,player),home=santa(cabin,player),drop=santa(roof,player);
 const parcel=present(cabin,0,0,0,.49,pine);
 const snacks=group(home.sockets.right,0,.05,.091);
 ball(snacks,0xcd803e,0,0,0,.163,.16,.043);
 for(let i=0;i<8;i++)ball(snacks,dark,.114*cos(i*2.39),.104*sin(i*2.39),.039,.021)
 const mug=group(home.sockets.left,0,.044,.086);
 cyl(mug,0x387773,0,0,0,.131,.28);cyl(mug,fur,0,.143,0,.124,.012);torus(mug,0x387773,-.135,0,0,.079,.023)
 const seat=group(cabin);box(seat,0x3e5852,0,.355,.78,1.22,.69,.83,.126);box(seat,0x3e5852,0,.88,.47,1.28,1.52,.26,.12);
 const gifts=Array.from({length:7},(_,i)=>present(scene,0,0,0,.58,i%2?red:gold));
 let dots=new T.BufferGeometry(),pts=[];for(let i=0;i<2200;i++)pts.push(rand()*24-12,rand()*16-8,rand()*20-15)
 dots.setAttribute('position',new T.Float32BufferAttribute(pts,3));const flakes=new T.Points(dots,new T.PointsMaterial({color:0xc9dfff,size:.038}));scene.add(flakes)
 const star=ball(scene,lit(0xffedc4),-2,4,-10,1.25)
 const trace=group(space);
 for(let i=0;i<58;i++){let f=i/58;ball(trace,glow,-.94+1.94*f+.53*sin(f*3.14),-2.31+3.77*f,1.4,.023,.023,.023,7)}
 const firelight=new T.PointLight(0xff8423,5,5);cabin.add(firelight);firelight.position.set(-.6,.67,-.4)
 return (t,{ramp,hold})=>{
  const orbit=t>=4.49&&t<7.85,far=t>=22.28&&t<26.58,inside=t>=13.45&&t<16.65||t>=26.58,end=t>=26.58,street=t>=7.85&&t<12
  space.visible=orbit||far;cabin.visible=inside;roof.visible=t>=12&&t<13.45;
  alps.visible=t>=18.64&&t<20.37;sea.visible=t>=20.37&&t<22.28;
  town.visible=t<4.49||street||roof.visible||t>=16.65&&t<18.64
  flakes.visible=town.visible||alps.visible;flakes.position.set(-t%2,-t*.86%3,0)
  star.visible=!roof.visible&&!space.visible&&!inside;flight.visible=!(orbit||inside||roof.visible)
  scene.background.set(inside?0x371920:space.visible?0x020611:0x142946)
  scene.fog=space.visible||inside?null:new T.FogExp2(0x263e62,.046)
  key.castShadow=inside||roof.visible;key.intensity=space.visible?2.45:2;hemi.intensity=inside?1.06:1.55;rim.intensity=space.visible?.7:inside?1.6:3.1
  fill.color.set(inside?0xffa253:0xffdaae);fill.intensity=inside?3:1.3;
  astro(t,far);let f=ramp(22.47,26.03);trace.visible=far;trace.children.forEach((v,i)=>v.visible=i/58<f)
  let dx=street?(t-7.85)*2+(t-7.85)**2:t<4.49?3*t:(t-16.65)*10
  town.position.set(roof.visible?0:(street?8:6)-dx,roof.visible?-4.6:street?-4.8:-6.6,roof.visible?-7:-4)
  alps.position.x=9-(t-18.64)*11;sea.position.x=12-(t-20.37)*13
  for(let i=0;i<7;i++){
   let p=gifts[i],u=(t-8.06-i*.476)/.82;p.visible=street&&u>=0&&u<1;
   p.position.set(-1.44-.97*u,.9-4.3*u*u,1.1*u-1.7*u*u);p.rotation.z=u*4
  }
  flight.scale.setScalar(far?.195:1);flight.position.set(far?-.94+1.94*f+.53*sin(f*3.14):0,far?-2.31+3.77*f:.104*sin(t*4),far?1.65:0)
  flight.rotation.z=far?1.09:sin(t*3)*.035;ship.rotation.y=1.31;ship.position.set(-1.49,0,0);
  gallop(t);let feet=[[-.21,.38,.54],[.21,.38,.54]]
  man.pose(t,{y:-.04,yaw:-.52+.22*sin(t*3),tilt:.06*sin(t*4),mood:t>18?'shock':'smile',feet,hands:[[-.39,1.33,.49],[.39,1.32+.09*sin(t*4),.49]]})
  drop.pose(t,{y:1.14-4.1*ramp(12.1,13.43),pitch:.28,tilt:.15*sin(t*5),mood:'shock',hands:[[-.43,1.66,.16],[.44,1.69,.13]]})
  fire.forEach((p,i)=>{p.scale.y=.39+.15*sin(t*11+i*7);p.rotation.z=.14*sin(t*8+i)})
  firelight.intensity=end?5+sin(t*22):0;fire.forEach(p=>p.visible=end)
  snacks.visible=mug.visible=seat.visible=end;parcel.visible=!end
  let enter=1-ramp(13.42,14.18),exit=ramp(15.66,16.63),bend=hold(14.02,14.86,15.14,15.65)
  let bite=hold(27.27,27.98,28.19,28.68),sip=hold(28.54,29.24,29.56,29.95)
  home.pose(t,{y:end?-.129:3.12*(enter+exit)-bend*.43,z:end?.93:.18-1.60*(ramp(15.42,15.92)+1-ramp(13.71,14.18)),yaw:end?.17-.28*sip:.31,pitch:end?.13-.28*sip:bend*.28,tilt:.049*sin(t*4),mood:end?'smile':'shock',blink:Math.max(bite,sip)**6,feet:end?[[-.24,.22,.59],[.24,.22,.59]]:undefined,
  hands:end?[[-.48+.38*sip,1.14+.49*sip,.44+.1*sip],[.45-.34*bite,1.22+.46*bite,.47+.04*bite]]:[[-.37,1,.31],[.45,.95-.25*bend,.38]]})
  mug.rotation.x=.64*sip;snacks.scale.setScalar(1-.24*ramp(28,28.22))
  parcel.position.set(.56+.31*ramp(14.66,15.25),.95+2.52*enter-.675*ramp(14.02,15.19),.73-2.0*(1-ramp(13.71,14.18))+.24*ramp(14.02,15.19))
  return {heat:inside?.68:.27,sat:.85,bloom:.26,exposure:inside?.94:1.02,vig:.32}
 }
}
const cues=[[0,"How fast would Santa"],[1.16,"need to travel"],[1.93,"to deliver every"],[2.83,"Christmas present"],[3.62,"in one night?"],[4.49,"Let's say he has"],[5.42,"500 million homes"],[6.84,"to visit."],[7.85,"With 24 hours,"],[8.95,"that's almost"],[9.59,"6,000 houses"],[10.8,"every second."],[12,"He'd have just"],[12.78,"0.17 milliseconds"],[14.61,"to deliver each present"],[15.83,"and leave."],[16.65,"Even with homes"],[17.45,"just 100 meters apart,"],[19.02,"he'd need to travel"],[19.8,"at over two million"],[21,"kilometers per hour."],[22.28,"At that speed,"],[23.25,"he could cover"],[23.75,"the distance to the Moon"],[24.86,"in just 11 minutes."],[26.58,"And somehow,"],[27.77,"he still has time"],[28.69,"to eat your cookies."]]
function overlay(c,t){
 c.save();c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
 function txt(s,y,n,col='#fff',w=912){c.font='900 '+n+'px "Liberation Sans",Arial,sans-serif';c.lineWidth=n*.138;c.strokeStyle='#091321';c.strokeText(s,530,y,w);c.fillStyle=col;c.fillText(s,530,y,w)}
 const count=(a,b,n)=>Math.max(1,Math.round(n*ease(a,b,t))).toLocaleString('en-US')
 const [label,num,unit]=t<4.49?['A CHRISTMAS THOUGHT EXPERIMENT','HOW FAST','IS SANTA?']:t<7.85?['ASSUME',count(4.49,5.6,500000000),'HOMES']:t<12?['24 HOURS  /  86,400 SECONDS',count(7.85,9.54,5787),'HOMES / SECOND']:t<16.65?['SLOW MOTION','0.173 ms','PER HOME']:t<18.64?['ASSUMED AVERAGE GAP','100 m','BETWEEN HOMES']:t<20?['500,000,000 × 0.1 KM','50,000,000','KM TOTAL']:t<22.28?['50 MILLION KM ÷ 24 H  •  NO STOPS',count(20,20.92,2083333),'KM/H']:['EARTH TO MOON  •  384,400 KM',count(22.28,24.75,11),'MINUTES']
 if(t<26.58){
  if(t>=12&&t<16.65){c.translate(0,-62);c.translate(530,145);c.scale(.79,.79);c.translate(-530,-145)}
  txt(label,174,43,'#fff2d6',865);txt(num,306,t<4.49?119:145,'#ffda88');txt(unit,435,t<4.49?100:64);
  if(t>=12&&t<16.65)c.setTransform(c.canvas.width/1080,0,0,c.canvas.height/1920,0,0);
  if(t>=20&&t<22.28){for(let i=0;i<41;i++){c.fillStyle=i/40<=ease(20,20.92,t)?'#ffcd72':'#5a6776';c.fillRect(131+i*19.7,516,13, i%5?16:29)}}
 }
 txt(cues.findLast(a=>a[0]<=t)[1],1470,78,'white',880);c.restore()
}
export default {duration:30,setup,shots,overlay}
