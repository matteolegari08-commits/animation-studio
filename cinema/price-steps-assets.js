// Reusable procedural assets extracted from the approved original Whatiffly episodes price.js and steps.js.
// No audio, external textures, story-specific captions, character copies or dependencies.
import * as T from 'three';
import {group,matte,lit,box,ball,cyl,line,torus,tex,halo,batch,rng,ease,mix,mesh} from 'core/kit';
const ink=0x171d24,slate=0x404f5c,ivory=0xfff4db;
export function coupe(p,options={}){
 const g=group(p),paint=matte(options.color??0x303d4b,{metalness:.38,roughness:.19}),chrome=matte(0xb7b7ad,{metalness:.33}),glass=matte(0x16222e,{roughness:.12}),rubber=matte(0x0e1013),lamp=lit(0xe5f7ff,2);
 // Local forward +Z; position and rotation are handled by createResource.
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
 return {root:g};
}

export function district(scene,options={}){
 const g=group(scene),rand=rng(options.seed??317),glass=matte(0x243039),stone=matte(0x736f69),edge=matte(0xa6a098),light=lit(0xffdda5,1.45),dark=matte(ink);
 box(g,0x353c44,0,-.17,0,45,.2,48);
 for(let j=0;j<7;j++)for(let i=-5;i<=5;i++)box(g,stone,i*1.52+j%2*.76,-.065,j*1.08-2.75,1.51,.13,1.07,.009);
 for(let i=-6;i<=6;i++)box(g,edge,i*.79,-.025,-3.39,.78,.15,.19);
 for(let i=-7;i<=7;i++)box(g,edge,i*2,-.067,-4.45,1,.01,.09);
 for(let j=0;j<12;j++){
  const y=1.55+j*1.98;
  box(g,dark,0,y,-12.1,5.7,1.94,.18);
  for(let i=-2;i<=2;i++){
   box(g,(j+2*i)%5===0?light:glass,i*1.1,y,-11.98,.94,1.65,.12);
   box(g,stone,i*1.1+.53,y,-11.92,.1,2,.19);
   box(g,dark,i*1.1,y+.31,-11.88,1,.045,.04)
  }
  box(g,edge,0,y-.92,-11.88,5.68,.125,.23)
 }
 for(let side of [-1,1])for(let n=0;n<6;n++){
  const h=10+rand()*12, x=side*(4.4+n*4.85),z=-7-rand()*3;
  box(g,[0x777570,0x595e64,0x9c9081][n%3],x,h/2,z-3,4.81,h,6);
  for(let j=0;j<h-1;j+=2.4){
   box(g,stone,x,j+.1,z,4.88,.17,.42);
   for(let i=-1;i<=1;i++){
    box(g,rand()<.22?light:glass,x+1.49*i,j+1.26,z,1.08,1.64,.09);
    box(g,dark,x+1.49*i,j+1.25,z+.06,.046,1.68,.06);
    box(g,edge,x+1.49*i,j+.41,z+.04,1.24,.1,.26);
   }
  }
  box(g,dark,x,2.53,z+.26,4.8,.29,.88);
  box(g,light,x,2.39,z+.68,4.7,.045,.04)
 }
 for(let i=-4;i<=4;i++){
  const x=i*3.1,h=12+rand()*16,z=-19+rand()*5;
  box(g,stone,x,h/2,z,3,h,4);
  for(let j=0;j<9;j++)box(g,j%4?glass:light,x,1+j*1.33,z+2,2.55,.61,.05)
 }
 for(const x of [-2.47,2.47,-6,6]){
  cyl(g,dark,x,2,-3,.044,4);cyl(g,dark,x,.35,-3,.12,.7,.07);
  cyl(g,light,x,4.01,-3,.15,.44,.2);cyl(g,dark,x,4.28,-3,.25,.13,.06);
  halo(g,0xffdca0,x,4,-2.84,1.7,.65);
  line(g,dark,[x,3.95,-3],[x*1.6,4.35,-8],.011)
 }
 batch(g);g.traverse(o=>{if(o.isMesh)o.castShadow=false});
 return {root:g};
}

export function pitches(parent){
 const p=group(parent);
 const grass=matte(0x426756),dark=matte(0x36594f),white=matte(ivory);
 box(p,0x273c3e,0,-.085,0,5.65,.12,10);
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
 return {root:p};
}

export function aerial(parent,options={}){
 const p=group(parent),rand=rng(options.seed??3871);
 const walls=[0x747c82,0x646e79,0x998e7c,0x9aa2a2,0x56656f].map(v=>matte(v)),roof=matte(0xb9b19f),road=matte(0x3b4149),park=matte(0x445948);
 box(p,road,0,-.1,0,15,.18,20);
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
 return {root:p};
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
// Maps are generated lazily per planet instance. Defaults retain the episode's original stylized visual.
export function earth(parent){
 const root=group(parent);
 const sphere=ball(root,matte(0xffffff,{map:globeMap(),roughness:.7}),0,0,0,1,1,1,128);
 const air=mesh(root,new T.SphereGeometry(1.032,112,64),new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.BackSide,
  vertexShader:'varying float edge;void main(){vec4 v=modelViewMatrix*vec4(position,1.);edge=dot(normalize(normalMatrix*normal),normalize(v.xyz));gl_Position=projectionMatrix*v;}',
  fragmentShader:'varying float edge;void main(){gl_FragColor=vec4(.15,.55,1.,pow(max(0.,1.-edge),6.)*.92);}'
 }));
 for(const m of [sphere,air])m.castShadow=m.receiveShadow=false;
 sphere.rotation.set(.26,-.06,-.17);
 return {root,tick(t){sphere.rotation.y=-.06+t*.12}};
}
export function moon(parent){
 const root=group(parent);
 const sphere=ball(root,matte(0xffffff,{map:globeMap(true)}),0,0,0,1,1,1,84);
 sphere.castShadow=sphere.receiveShadow=false;
 return {root,tick(t){sphere.rotation.y=t*.14}};
}
