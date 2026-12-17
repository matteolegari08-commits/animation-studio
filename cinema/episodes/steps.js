import * as T from 'three';
import {V,group,matte,lit,box,ball,cyl,line,torus,tex,plane,halo,batch,rng,ease,mix,mesh} from 'core/kit';
import {director} from 'cinema/lens';
import {sampleAnimation} from 'actors/animations';

// Integer frame clock. Lengths are stored in decimetres until display.
export const starts=[0,19,40,64];
for(let f=90;f<=690;f+=120)starts.push(f,f+84,f+93,f+102,f+111);
starts.splice(30);
for(let f=810;f<870;f+=2)starts.push(f);
const grouped=x=>x.toString().replace(/\B(?=(\d{3})+(?!\d))/g,',');
export function distance(n){
 const d=7n<<BigInt(n-1);
 if(d<10000n)return (Number(d)/10).toFixed(1)+' m';
 if(d<1000000n)return '≈ '+(Number(d)/10000).toFixed(1)+' km';
 return '≈ '+grouped((d+5000n)/10000n)+' km';
}
const clock=t=>{
 const f=Math.min(899,Math.round(30*t)),j=starts.findLastIndex(x=>x<=f);
 return {n:j+1,f,u:(f-starts[j])/((starts[j+1]??900)-starts[j]),dt:(f-starts[j])/30}
};
const sun=0xffce76,ink=0x1a2530,ivory=0xfff4db,slate=0x404f5c;
const shot=(at,eye,end,aim,to,blur=1,roll=0)=>({at,eye:[eye,end],aim:[aim,to],blur,roll,ease:.15});
const shots=[
 shot(0,[2.8,1.56,4.27],[4.4,1.06,5.45],[0,1.33,0],[2.1,1.41,0],4),
 {...shot(40/30,[2.35,.93,6.45],[5.5,1.49,7.82],[2.15,1.42,0],[5.05,1.46,0],3),ease:0},
 {...shot(64/30,[5.5,1.49,7.82],[11.52,2.1,9.3],[5.05,1.46,0],[10.5,1.47,0],3),ease:0},
 shot(3,[15,2.12,6.3],[19,4.9,10.8],[10.5,1.28,0],[14.5,2.33,0],2),
 shot(4,[28,9.3,15.8],[32,15.8,16.3],[16.4,1.1,0],[18.4,1,0],1,[-12,-18]),
 shot(5.8,[29,9.7,13.8],[32,19,21],[21.7,1.08,0],[21.7,1.05,0],1,[-14,0]),
 shot(7,[1.5,3.8,7.23],[.5,17.1,4],[0,.1,3.41],[0,0,-.96],1,[9,-7]),
 shot(9.8,[.5,17.1,4],[0,21,2.2],[0,0,-.96],[0,0,-.25],.4,[-7,0]),
 shot(11,[2,4,8],[-1.3,19.4,4],[0,.2,3.4],[0,0,-1.15],1,[-8,4]),
 shot(13.8,[-1.3,19.4,4],[.4,24,1.3],[0,0,-1.15],[0,0,0],.4,[4,0]),
 shot(15,[0,0,7],[0,0,7],[0,0,0],[0,0,0],0)
];
const camera=new T.PerspectiveCamera(40,9/16,.05,60),direct=director(camera,shots,30);
const project=v=>{v.project(camera);return [540*(1+v.x),960*(1-v.y)]};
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
function streetScene(g){
 const path=matte(0xa49989),kerb=matte(0xb9ac98),asphalt=matte(0x3e4955),glass=matte(0x314251),bar=matte(ink),stripe=matte(0xe4ddca);
 box(g,asphalt,12,-.22,0,55,.2,65);
 for(let x of [10.83,21.37]){
  const dir=x<16?-1:1;
  for(let i=0;i<15;i++)for(let j=-4;j<4;j++)box(g,path,x+dir*(.8+1.6*i),-.08,j*1.6,1.58,.16,1.58,.016);
  for(let i=-8;i<8;i++)box(g,kerb,x,-.075,i*.8,.17,.19,.785,.02);
  for(let z of [-3.6]){
   let xx=x+.57*dir;
   cyl(g,bar,xx,1.74,z,.057,3.48);cyl(g,bar,xx,.21,z,.128,.42,.09);
   line(g,bar,[xx,3.41,z],[xx-dir*.85,3.68,z],.05);
   box(g,bar,xx-dir*.92,3.65,z,.59,.14,.31,.05);
   box(g,lit(ivory,1.4),xx-dir*.92,3.58,z,.5,.035,.23);
   box(g,bar,xx,2.52,z,.38,.84,.29,.07);
   for(let j=0;j<3;j++)ball(g,j===2?lit(0x9de5c8):slate,xx,2.76-j*.24,z+.15,.096,.096,.045);
  }
 }
 for(let i=0;i<12;i++)box(g,stripe,11.67+i*.8,-.112,0,.49,.01,3.25);
 for(let z=-25;z<=25;z+=3)if(Math.abs(z)>2)box(g,stripe,16.1,-.114,z,.14,.01,1.72);
 for(let x of [1,6,25,30,35,-4,-9,40]){
  const height=7+rand()*8;
  box(g,[0x9a8b7b,0x596573,0xb5ab96][Math.floor(rand()*3)],x,height/2,-8.7,4.96,height,5);
  for(let j=0;j<height-1;j+=2.35){
   box(g,path,x,j+.03,-6.11,5,.18,.41);
   for(let i=-1;i<=1;i++){
    box(g,rand()<.16?lit(0xffda9b):glass,x+i*1.54,j+1.17,-6.16,1.21,1.68,.15);
    box(g,bar,x+i*1.54,j+1.17,-6.06,.046,1.68,.05);
    box(g,bar,x+i*1.54,j+1.5,-6.06,1.21,.046,.05);
   }
  }
  box(g,bar,x,2.39,-5.7,4.84,.22,1.08);box(g,lit(0xffce8a),x,2.29,-5.17,4.7,.046,.03)
 }
 for(let x=-10;x<40;x+=3.4){
  const h=7+rand()*18;
  box(g,slate,x,h/2,-20-rand()*3,3.35,h,4)
 }
 for(let x of [-2,4.3,9,23.5,29]){
  cyl(g,0x554634,x,1.23,-4,.102,2.46,.06);
  for(let i=0;i<7;i++)ball(g,i%2?0x56694e:0x788262,x+.6*Math.sin(i),2.65+rand(),-4+.5*Math.cos(i),.79,.92,.79,9);
  box(g,bar,x,.15,-4,1.48,.3,1.48,.065)
 }
 coupe(g,13.4,-5.8,0);coupe(g,18.75,6.1,Math.PI);
 batch(g)
}
function pitches(p){
 const grass=matte(0x426756),dark=matte(0x36594f),white=matte(ivory);
 box(p,0x273c3e,0,-.085,0,50,.12,50);
 const q=9/358.4;
 const mark=(x,z,w,d)=>box(p,white,x,.023,z,w,.012,d);
 for(let j=-1;j<=1;j++){
  const z=j*117*q,L=105*q,B=68*q;
  for(let k=0;k<12;k++)box(p,k%2?grass:dark,0,0,z+L*((k+.5)/12-.5),B+.17,.03,L/12+.001);
  for(let s of [-1,1]){
   mark(s*B/2,z,.019,L);mark(0,z+s*L/2,B,.019);mark(0,z+s*(L/2-.397),1,.018);
   for(let side of [-1,1])mark(side*.49,z+s*(L/2-.2),.019,.41);
   box(p,white,0,.078,z+s*L/2,.27,.12,.038)
  }
  torus(p,white,0,.031,z,.224,.012).rotation.x=1.57;mark(0,z,B,.018)
 }
 for(let s of [-1,1]){
  for(let k=0;k<5;k++)box(p,k%2?0x536982:0x8c9797,s*(1.22+k*.155),k*.092,0,.153,.12,9.3);
  for(let j=-4;j<=4;j++){
   box(p,ink,s*1.52,.25,j*1.1,.88,.12,.087);
   cyl(p,ink,2.33*s,.65,j*1.1,.025,1.3);
   box(p,lit(ivory,2),2.33*s,1.31,j*1.1,.1,.09,.38);
   halo(p,ivory,2.33*s,1.32,j*1.1,.65,.48)
  }
 }
 batch(p)
}
function aerial(p){
 const walls=[0x747c82,0x646e79,0x998e7c,0x9aa2a2,0x56656f].map(v=>matte(v)),roof=matte(0xb9b19f),road=matte(0x3b4149),park=matte(0x445948);
 box(p,road,0,-.1,0,40,.18,40);
 for(let i=-14;i<=14;i++)for(let j=-19;j<=19;j++){
  let x=i*.49,z=j*.48;if(Math.abs(z-.38*Math.sin(x*1.35))<.55||i===0)continue;
  if(rand()<.09){box(p,park,x,.01,z,.44,.03,.43);continue}
  let h=.12+rand()**3*(.24+1.55*Math.exp(-.13*(x*x+(z+2)**2)));
  box(p,walls[Math.floor(rand()*5)],x,h/2,z,.367,h,.365);
  box(p,roof,x,h,z,.375,.022,.376);
  if(h>.35)box(p,road,x,h+.048,z,.158,.092,.124)
 }
 for(let i=-76;i<=76;i++){
  box(p,0x365e75,i*.1,.008,.38*Math.sin(i*.135),.104,.018,.82)
 }
 for(let i=-2;i<=2;i++){
  const x=i*2.45;
  box(p,roof,x,.066,0,.22,.07,2.08);
  for(let j of [-.38,.38])box(p,road,x,.16,j,.3,.28,.05)
 }
 batch(p)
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
 const moon=ball(g,matte(0xffffff,{map:globeMap(true)}),0,1.26,0,1,1,1,84);
 const air=mesh(g,new T.SphereGeometry(1,112,64),new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.BackSide,
  vertexShader:'varying float edge;void main(){vec4 v=modelViewMatrix*vec4(position,1.);edge=dot(normalize(normalMatrix*normal),normalize(v.xyz));gl_Position=projectionMatrix*v;}',
  fragmentShader:'varying float edge;void main(){gl_FragColor=vec4(.15,.55,1.,pow(max(0.,1.-edge),6.)*.92);}'
 }));
 for(let m of [earth,moon,air])m.castShadow=m.receiveShadow=false;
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
 const space=plane(g,new T.MeshBasicMaterial({map:stars}),0,0,-8,7.6,13.4);
 return (t,{keys,ramp})=>{
  const R=keys([15,4.72],[17.78,3.85],[19,1.37],[21.8,1.06],[23,.73],[25.88,.43],[27,.39],[28.75,.004],[30,.0002]);
  const cx=keys([15,0],[17.8,0],[19,0],[21.8,.12],[23,-.27],[26,-.37],[27,-.37],[28.7,0]);
  const cy=keys([15,0],[18,0],[19,0],[21.8,-.02],[23,-1.03],[26,-1.09],[27,-1.14],[28.7,0]);
  earth.position.set(cx,cy,0);earth.rotation.set(.69-.43*ramp(16,20),-.72+.66*ramp(15,20)+.1*(t-20)/5,-.17);
  earth.scale.setScalar(R);air.position.copy(earth.position);air.scale.setScalar(R*1.032);
  const m=ramp(22.1,23.62),out=ramp(27,28.75);
  moon.visible=t>=22.1;moon.position.set(.46*(1-out),mix(3.35,1.16,m)*(1-out),0);moon.scale.setScalar(.207*(1-out)+.0001);moon.rotation.y=t*.14;
  space.rotation.z=.014*(t-15);space.scale.setScalar(1.16+.2*ramp(27,30));
  return {R,cx,cy,moon:moon.position.clone()}
 }
}
let trail=[],point,planet;
function setup({scene,key,fill,hemi,rim,player}){
 const street=group(scene),fields=group(scene),city=group(scene),space=group(scene);
 streetScene(street);pitches(fields);aerial(city);
 const sky=cosmos(space);
 const style={hat:false,skin:'#efe4cf',blush:false,ink:'#1a2028',eyeSize:.92,showNeck:true,showScarf:true,scarf:'#bd7038',headSize:.92,sole:'#f6ddab',bottom:'pants',bottomColor:'#222931',top:'hoodie',topColor:'#36526a',accent:'#aea48f'};
 const hero=player(street,style),fly=player(space,style);
 hero.root.rotation.y=1.35;
 key.color.set(0xffe6bf);hemi.color.set(0xcfe8ff);hemi.groundColor.set(0xafa393);rim.color.set(0xa6d7f0);
 const fog=new T.FogExp2(0xacc4d5,.017);
 scene.background=new T.Color(0xbfced4);
 return (t,b)=>{
  const {n,u,dt}=clock(t),{keys,ramp}=b;
  direct(t);camera.updateMatrixWorld();
  street.visible=t<7;fields.visible=t>=7&&t<11;city.visible=t>=11&&t<15;space.visible=t>=15;
  scene.fog=street.visible?fog:null;
  key.intensity=t<15?2.36:2.48;hemi.intensity=t<15?1.14:.155;fill.intensity=t<15?.18:0;rim.intensity=t<15?2:.49;
  key.castShadow=t<15;
  let cx=0;
  trail=[];point=null;
  if(street.visible){
   let step=Math.min(5,n),a=.7*(2**(step-1)-1),len=.7*2**(step-1),s=n>5?1:n===5?ease(.07,2.52,dt):u;
   cx=a+len*s;const boost=ramp(5.8,7);cx+=boost*6;
   const side=step%2?1:-1,arc=Math.sin(Math.PI*s),lift=[0,.028,.12,.43,.75,1.87][step],h=arc*lift;
   const pose=sampleAnimation('idle',t%3);
   const swing=n>5?Math.cos((t-5.8)*Math.PI/.3):side*(2*s-1),stride=.345;
   hero.pose(t,{...pose,x:cx,y:h-.02+boost*8,bob:.042*arc-.052*Math.sin(Math.PI*s*2),yaw:-.34+.16*arc,wind:.56+arc*.3,pitch:-.1+.19*(s-.5),tilt:.04*side*arc,mood:step<3?'smile':n>=5?'shock':'idea',
    blink:Math.max(0,1-16*Math.abs(t-1.42),1-16*Math.abs(t-5.64)),
    hands:[-1,1].map(d=>[d*(.29+.12*arc),.88+.21*Math.max(0,-d*swing)+.21*arc,-d*swing*.48+.05]),
    feet:[-1,1].map(d=>[d*.151,.128+(d===side?.21*arc:0),d*swing*stride])});
   if(n<=5){
    for(let i=0;i<=48;i++){
     let f=s*i/48;trail.push(project(V(a+len*f,.11+lift*Math.sin(Math.PI*f),.25)))
    }
   }else{
    for(let i=0;i<=36;i++){
     let f=i/36;trail.push(project(V(21.7+boost*6*f,.13+f*boost*8,0)))
    }
   }
  }else if(t<15){
   const f=Math.min(1,(t%4>=3?t%4-3:t%4+1)/2.75);
   const cityMode=city.visible,z0=cityMode?5.1:4.5;
   for(let i=0;i<=72;i++){
    const a=i/72*f;
    trail.push(project(V(0,.15+(cityMode?2.48:1.55)*Math.sin(Math.PI*a),z0*(1-2*a))))
   }
   point=trail.at(-1);
  }else{
   planet=sky(t,b);
   fly.root.visible=t>=22.18&&t<24.62;
   if(fly.root.visible){
    let u=ramp(22.18,24.62),kick=Math.sin(u*Math.PI*2);
    fly.root.rotation.set(-.19,.8,-.4);
    fly.pose(t,{x:-1.02+.50*u,y:-3.8+6.46*u,z:1.55,wind:1,pitch:-.42,yaw:-.31,mood:'shock',
     hands:[[-.38,1.02,.41*kick],[.36,1.5,-.51*kick]],
     feet:[[-.22,.31,-.42*kick],[.26,.19,.42*kick]]})
   }
   const {R,cx:x,cy:y,moon}=planet;
   if(t<23){
    let u=ease(15,17.74,t),v=ease(19,21.74,t),zoom=ease(17.8,19,t);
    let extent=mix(.056,.92,zoom),progress=t<19?u:v;
    for(let i=0;i<=96;i++){
     let a=progress*i/96,theta=(2*a-1)*extent;
     let radius=R*(1.002+(.026+.16*zoom)*Math.sin(Math.PI*a));
     trail.push(project(V(x+radius*.79*Math.sin(theta),y+radius*.613*Math.sin(theta),radius*Math.cos(theta))))
    }
    point=trail.at(-1)
   }else if(t<27){
    let f=ease(23.61,26.24,t);
    for(let i=0;i<=72;i++){
     let a=f*i/72;
     trail.push(project(V(mix(x,moon.x-.04,a)+.39*Math.sin(a*Math.PI),mix(y+R*.96,moon.y-.33,a),.15)))
    }
    point=trail.at(-1)
   }
  }
  key.position.set(cx-3.1,4.1,2.57);key.target.position.set(cx,1,0);
  return {sat:.77,heat:.41,bloom:.23,exposure:t<15?.86:1.04,vig:.28}
 }
}
const gold='#ffcf75',white='#fffcf2',font=' "Liberation Sans", Arial, sans-serif';
function label(c,s,x,y,sz,width,color=white,outline=0){
 c.font='bold '+sz+'px'+font;c.fillStyle=color;
 if(outline){c.strokeStyle='#0a1624';c.lineWidth=outline;c.strokeText(s,x,y,width)}
 c.fillText(s,x,y,width)
}
function route(c,t){
 if(!trail.length)return;
 c.save();c.lineCap='round';c.lineJoin='round';
 c.beginPath();for(let [x,y] of trail)c.lineTo(x,y);
 c.strokeStyle='#4a2d1699';c.lineWidth=17;c.stroke();
 c.shadowColor='#ffc258';c.shadowBlur=c.canvas.width*.016;c.strokeStyle=gold;c.lineWidth=10;c.stroke();
 c.strokeStyle='#fffae2';c.lineWidth=3;c.stroke();
 for(let [x,y] of [trail[0],...(point?[point]:[])]){
  c.fillStyle=gold;c.beginPath();c.arc(x,y,15,0,7);c.fill();
  c.strokeStyle=white;c.lineWidth=3;c.beginPath();c.arc(x,y,23+5*Math.sin(10*t),0,7);c.stroke()
 }
 c.restore()
}
const stars=Array.from({length:590},()=>[rand()*Math.PI*2,rand(),rand()]);
function overlay(c,t){
 const {n,dt}=clock(t);
 c.save();c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
 c.save();c.globalAlpha=1-ease(22.27,22.64,t)+ease(23.61,23.98,t);route(c,t);c.restore();
 if(t>=23&&t<27){
  let [x,y]=project(planet.moon.clone());
  c.globalAlpha=ease(23.34,24,t);label(c,'MOON',x,y-124,41,230,white,6);c.globalAlpha=1;
  if(t>26.02)label(c,'ALMOST',391,936,61,320,gold,9)
 }
 if(t>=27){
  const u=t-27;c.save();c.translate(540,950);
  for(let [a,q,v] of stars){
   let k=(q+u*(.29+v*.34))%1,R=k**3*1420;
   let r=Math.max(0,R-(3+R*.24)*(1-ease(1.45,2.61,u)));
   c.globalAlpha=Math.min(1,k*1.6)*(1-ease(1060,1420,R));
   c.beginPath();c.moveTo(Math.cos(a)*r,Math.sin(a)*r);c.lineTo(Math.cos(a)*R,Math.sin(a)*R);c.strokeStyle=v>.74?gold:'#acd9ff';c.lineWidth=1+3*v;c.stroke()
  }
  c.restore();
  if(n===60){c.globalAlpha=ease(29,29.24,t);label(c,'≈ 42.65',540,904,173,840,white,11);label(c,'LIGHT-YEARS',540,1055,77,820,gold,9);c.globalAlpha=1}
 }
 for(const cut of [7,11,15,19,23,27]){
  const v=1-ease(0,.29,Math.abs(t-cut));
  if(v>0){
   c.save();c.translate(540,950);c.globalAlpha=.35*v;
   for(let [a,q] of stars.slice(0,98)){
    const r=330+q*750;
    c.beginPath();c.moveTo(Math.cos(a)*r,Math.sin(a)*r);c.lineTo(Math.cos(a)*r*(1+v*.39),Math.sin(a)*r*(1+v*.39));c.strokeStyle='#ffedc7';c.lineWidth=3;c.stroke()
   }
   c.globalAlpha=.16*v;c.fillStyle='#ffecce';c.fillRect(-540,-950,1080,1920);c.restore()
  }
 }
 const fade=c.createLinearGradient(0,0,0,528);fade.addColorStop(0,'#05101bf9');fade.addColorStop(.58,'#05101be0');fade.addColorStop(1,'#05101b00');c.fillStyle=fade;c.fillRect(0,0,1080,528);
 const flash=Math.max(0,1-dt*4);
 c.fillStyle=gold;c.fillRect(78,123,7,187);c.textAlign='left';
 label(c,'STEP NUMBER',111,151,35,259,white);label(c,'STEP LENGTH',427,151,35,476,white);
 label(c,String(n).padStart(2,'0'),108,257,124+flash*6,258,gold);
 if(n<40)label(c,distance(n),423,254,96,573,white);
 else {
  const num=distance(n).split(' ')[1];
  label(c,'≈ '+num,423,231,62,584,white);label(c,'km',425,298,48,130,gold)
 }
 c.fillStyle='#fffae35c';c.fillRect(393,125,2,185);
 c.textAlign='center';
 const cue=cues.findLast(([at])=>t>=at);
 if(cue)label(c,cue[1],525,1466,77,873,'#ffffff',13);
 c.restore()
}
const cues=[
 [0,'Imagine if'],[.64,'every step you took'],[1.64,'was twice as long'],[2.42,'as the last.'],
 [3.08,'By step five,'],[4.13,'you could cross'],[4.65,'an entire street'],[5.82,'without touching'],[6.28,'the road.'],
 [7,'Ten steps in,'],[8.12,'you’re crossing'],[8.91,'three football fields'],[9.92,'at once.'],
 [11,'At fifteen,'],[12.1,'you could cross'],[12.65,'an entire city'],[13.88,'in one step.'],
 [15,'At twenty,'],[15.96,'you’re covering'],[16.68,'hundreds of'],[17.17,'kilometers'],[17.79,'in a single step.'],
 [19,'Five steps later,'],[20.3,'you could cross'],[20.96,'an entire ocean.'],
 [23,'And on your'],[23.66,'thirtieth step,'],[24.7,'you could almost'],[25.58,'reach the Moon.'],
 [27.12,'Now imagine'],[27.86,'what happens'],[28.36,'at step sixty.']
];
export default {duration:30,shots,setup,overlay};
