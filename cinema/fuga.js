// Gli interpreti di Fuga al sale. Asse di marcia +Z, tempo assoluto.
import * as T from 'three';
import {V,group,ball,box,cyl,mesh,matte,lit,plane,torus,tex,rng} from 'core/kit';
const {PI,sin,cos}=Math;
const lacquer=(c,r=.28)=>matte(c,{roughness:r,metalness:.09});
const ink=lacquer(0x160f2d),chrome=matte(0x7991ad,{roughness:.24,metalness:.52});
const gold=lacquer(0xff930e),cream=lacquer(0xfff0cc),pink=lacquer(0xff365e),white=lit(0xffffff,3);
function tube(p,m,points,r,n=28){
 return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(q=>V(...q))),n,r,9),m)
}
const lightTex=tex(128,128,c=>{
 const g=c.createRadialGradient(64,64,0,64,64,64);
 ['#fff','#ffffff96','#ffffff25','#ffffff00'].forEach((v,i)=>g.addColorStop([0,.12,.43,1][i],v));
 c.fillStyle=g;c.fillRect(0,0,128,128)
});
export function glow(p,c,x,y,z,w,h=w){
 const a=new T.Sprite(new T.SpriteMaterial({map:lightTex,color:c,depthWrite:false,blending:T.AdditiveBlending,transparent:true}));
 a.position.set(x,y,z);a.scale.set(w,h,1);p.add(a);return a
}
function mouth(p,z,y,r){
 const g=group(p,0,y,z);
 ball(g,ink,0,0,0,r,r*.79,.036);
 ball(g,pink,0,-r*.36,.028,r*.7,r*.31,.015);
 box(g,cream,0,r*.38,.026,r*1.35,r*.31,.026,.016);
 return g
}
export function snail(p,{cop=false}={}){
 const root=group(p),head=group(root,0,.53,.46),shell=group(root,0,.68,-.22);
 const skin=lacquer(cop?0xffba39:0x9fe531,.38),rim=lacquer(cop?0x324776:0xff480f),tummy=lacquer(0xffdd52,.42);
 const foot=ball(root,tummy,0,.153,-.08,.44,.155,1.01,32);
 const trunk=ball(root,skin,0,.259,-.06,.425,.196,.99,32);
 ball(head,skin,0,.068,.015,.43,.423,.389,36);
 ball(head,skin,0,-.116,-.04,.345,.328,.315);
 const lips=mouth(head,.397,.035,.133);
 const eyes=[];
 for(const s of [-1,1]){
  const stalk=group(head,s*.187,.297,.02);
  cyl(stalk,skin,0,.188,0,.092,.408,.075);
  const lens=group(stalk,0,.43,0);
  ball(lens,skin,0,0,0,.271,.279,.25,32);
  ball(lens,cream,0,0,.071,.247,.251,.22,32);
  const pupil=group(lens,0,0,.121);
  ball(pupil,lacquer(0x0e768e),0,0,.115,.152,.168,.079);
  ball(pupil,ink,0,.006,.136,.128,.148,.073);
  ball(pupil,white,-.044,.077,.198,.039);
  ball(pupil,white,.055,-.043,.204,.016);
  const brow=group(lens,0,.211,.145);
  box(brow,ink,0,0,0,.307,.06,.073,.03);
  ball(head,pink,s*.249,.056,.321,.085,.044,.032).rotation.y=s*.51;
  for(let i=0;i<3;i++)ball(head,lit(0xffe589),s*(.203+.043*i),.145-.02*(i%2),.347-.026*i,.014);
  eyes.push({stalk,lens,pupil,brow,s});
 }
 if(cop){
  const hat=group(head,0,1.009,.005);
  cyl(hat,ink,0,0,0,.4,.131,.42);cyl(hat,lacquer(0x2454ba),0,.105,0,.42,.18,.51);
  ball(hat,ink,0,-.035,.316,.376,.038,.265);
  cyl(hat,gold,0,.03,0,.425,.044);
  ball(hat,gold,0,.085,.442,.085,.095,.026);
 }
 const scarf=torus(head,rim,0,-.175,0,.365,.061);scarf.rotation.x=PI/2;
 ball(shell,rim,0,0,0,.496,.649,.65,40);
 const jets=[];
 for(const s of [-1,1]){
  const side=group(shell);side.rotation.y=s*PI/2;
  const spiral=[];
  for(let i=0;i<=72;i++){
   const a=i/72*PI*3.86,r=.04+i/72*.564;
   spiral.push([r*cos(a),r*sin(a),.495*Math.sqrt(1-(r/.65)**2)])
  }
  tube(side,gold,spiral,.047,84);
  const jet=group(shell,s*.451,-.181,-.12);
  for(const [z,r,len,m] of [[0,.175,.816,ink],[.016,.181,.482,chrome],[.289,.18,.082,gold],[-.275,.184,.086,gold],[-.403,.193,.173,chrome],[-.5,.18,.062,ink],[-.541,.146,.039,lit(0xff7c12,5)]]){
   cyl(jet,m,0,0,z,r,len,r,32).rotation.x=PI/2;
  }
  for(let i=-1;i<2;i++)box(jet,lit(0x4effff,3),s*.179,0,i*.108,.015,.139,.032,.006).rotation.x=.32;
  const flame=group(jet,0,0,-.55);
  ball(flame,lit(0xff4c03,3),0,0,-.39,.141,.141,.65);
  ball(flame,lit(0xffd848,4),0,0,-.212,.153,.151,.42);
  glow(flame,0xff5605,0,0,-.38,1.42);
  jets.push(flame);
 }
 function tick(t,{fear=.25,look=0,blink=0,boost=.15,talk=.1,turn=0}={}){
  head.rotation.set(.07*sin(t*8)-.1*fear,turn,.057*sin(6*t));
  head.position.y=.53+.021*sin(t*15);
  lips.scale.set(.84+.15*fear,.18+.85*talk+.25*fear,1);
  shell.rotation.x=-.043*sin(15*t);
  for(const {stalk,lens,pupil,brow,s} of eyes){
   stalk.rotation.set(-.15*boost+.044*sin(t*11+s),0,-s*(.239+.033*sin(t*9)));
   lens.scale.y=1-.91*blink;
   pupil.rotation.y=look*.52-s*.16;pupil.rotation.x=.05*sin(6*t)-.18*fear;
   pupil.scale.set(1-.24*fear,1-.21*fear,1);
   brow.rotation.z=s*(.38-fear*.83);
   brow.position.y=.184+fear*.092;
  }
  jets.forEach((g,i)=>{g.scale.z=boost*(.95+.18*sin(50*t+i))+.04;g.scale.x=g.scale.y=.59+.53*boost});
 }
 tick(0);return {root,head,foot,trunk,shell,tick}
}
export function salt(p){
 const root=group(p),body=group(root,0,1.28);
 const ivory=lacquer(0xffefcf,.39),red=lit(0xff1808,4);
 cyl(body,ivory,0,-.18,0,.87,1.97,.691,64);
 for(let i=0;i<22;i++){
  const g=group(body);g.rotation.y=i*PI/11;
  if(i<4||i>18)continue;
  cyl(g,cream,0,-.18,.754,.101,1.87,.08).rotation.x=-.092;
 }
 cyl(body,chrome,0,-1.176,0,.894,.19,.901,56);
 cyl(body,ink,0,.8,0,.742,.16,.74,56);
 cyl(body,chrome,0,1.03,0,.784,.396,.716,56);
 for(const y of [.866,.968,1.058])cyl(body,gold,0,y,0,.79-(y-.866)*.17,.034,.79-(y-.866)*.17,56);
 ball(body,chrome,0,1.205,0,.715,.237,.715,40);
 for(let i=0;i<9;i++){
  const a=i*PI/4,r=i===8?0:.45;
  ball(body,ink,r*cos(a),i===8?1.438:1.393,r*sin(a),.09,.025,.09);
 }
 const jaw=group(body,0,-.31,.822);
 ball(jaw,ink,0,0,0,.571,.294,.099);
 for(let j=0;j<2;j++)for(let i=-3;i<=3;i++){
  const tooth=cyl(jaw,cream,i*.133,(j?1:-1)*(.165-.01*i*i),.079,.066,.173,0,10);
  if(j)tooth.rotation.z=PI;
 }
 for(let s of [-1,1]){
  const eye=group(body,.312*s,.292,.675);eye.rotation.y=.35*s;
  ball(eye,ink,0,0,0,.303,.266,.111);
  ball(eye,red,0,0,.066,.225,.178,.073);
  ball(eye,lit(0xfffb84,6),0,0,.122,.061,.116,.048);
  box(eye,ink,0,.171,.124,.707,.151,.142,.06).rotation.z=s*.39;
  glow(eye,0xff2000,0,0,.17,.9);
 }
 const label=tex(512,192,(c,w,h)=>{
  c.fillStyle='#be1432';c.fillRect(0,0,w,h);c.fillStyle='#fff9dc';c.textAlign='center';c.font='bold 164px sans-serif';c.fillText('SALE',256,155,462);
 });
 const sign=group(body);
 box(sign,ink,0,-.888,.853,1.18,.469,.076,.036);
 plane(sign,litWithMap(label),0,-.888,.894,1.13,.418);
 function litWithMap(map){return new T.MeshBasicMaterial({map})}
 const bits=[],random=rng(881);
 for(let i=0;i<77;i++){
  const r=.024+random()*.071;
  bits.push({a:box(root,i%3?cream:white,0,0,0,r,r,r),f:random(),s:random()*2*PI})
 }
 return {root,label:sign,tick(t){
  const f=(t*1.78)%1;
  body.position.y=1.28+.67*f*(1-f);
  body.rotation.set(.13*sin(11*t),.06*sin(6*t),.17*sin(11*t));
  jaw.scale.y=.8+.24*sin(t*22);
  for(const {a,s,f} of bits){
   const u=(f+t*1.6)%1,d=.73+u*.88;
   a.position.set(d*cos(s),.08+u*(1-u)*(4+3*sin(s*16)),d*sin(s));
   a.rotation.set(9*u,s,4*u);
  }
 }}
}

// Viadotto in movimento. Le luci riflesse e la segnaletica condividono la distanza percorsa.
export function city(p){
 const root=group(p),random=rng(113);
 const horizon=tex(4096,1024,(c,w,h)=>{
  const grad=c.createLinearGradient(0,0,0,h);
  ['#050e32','#2c215c','#b84086','#ff9559','#292658'].forEach((a,i)=>grad.addColorStop([0,.39,.61,.72,.91][i],a));
  c.fillStyle=grad;c.fillRect(0,0,w,h);
  for(let i=0;i<1200;i++){
   c.fillStyle=i%8?'#fbf2cc80':'#f1ffff';c.fillRect(random()*w,random()*600,2,2);
  }
  for(const x of [926,2910]){
   const g=c.createRadialGradient(x,534,89,x,534,246);g.addColorStop(0,'#ffb86795');g.addColorStop(1,'#ff537000');
   c.fillStyle=g;c.fillRect(x-246,288,492,492);
   c.fillStyle='#ffda91';for(let j=-114;j<=114;j++){
    if(j>0&&j%13<j/12)continue;
    const r=Math.sqrt(114**2-j*j);c.fillRect(x-r,534+j,2*r,1.3);
   }
  }
  for(let k=0;k<2;k++)for(let x=0;x<w;){
   const b=17+random()*54,y=706-random()*random()*185+k*62;
   c.fillStyle=k?'#171d46':'#533369';c.fillRect(x,y,b,500);
   c.fillRect(x+b*.5,y-23,2,24);c.fillStyle='#ff7979';c.fillRect(x+b*.5,y-25,2,3);
   for(let j=y+8;j<800;j+=10)for(let i=x+3;i<x+b-5;i+=7)if(random()<.36){
    c.fillStyle=random()<.5?'#ff8b89':'#52addb';c.fillRect(i,j,4,3);
   }
   x+=b+random()*3;
  }
 });
 const sky=mesh(root,new T.CylinderGeometry(33,33,49,96,1,true),new T.MeshBasicMaterial({map:horizon,side:T.BackSide,fog:false}),0,10.6,0);
 sky.rotation.y=.344;
 const roadMat=new T.ShaderMaterial({
  uniforms:{dist:{value:0},flash:{value:0},car:{value:new T.Vector2()}},
  vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 v;uniform float dist,flash;uniform vec2 car;
  float noise(vec2 p){return fract(sin(dot(p,vec2(345.31,23.71)))*4567.34);}
  void main(){
   float x=v.x,z=-v.y-dist,ax=abs(x);
   float gr=noise(floor(vec2(x*123.,z*364.)));
   float ripple=noise(floor(vec2(x*7.,z*65.)));
   float b=.51+.29*gr+.36*ripple;
   vec3 col=vec3(.023,.026,.072)*b;
   vec3 neon=x<0.?vec3(.05,.6,1.):vec3(1.,.04,.21);
   col+=neon*b*(.045+.64*exp(-abs(ax-2.95)*2.1))*(.71+.29*sin(2.62*z));
   col+=vec3(.25,.3,.38)*smoothstep(.85,.91,cos(z*2.094))*(1.-smoothstep(.035,.05,ax));
   col+=neon*.76*(1.-smoothstep(.02,.045,abs(ax-2.85)));
   col+=neon*.41*step(.5,fract(z*.91+ax*.9))*step(3.,ax);
   vec2 d=vec2(x,-v.y)-car;
   col+=mix(vec3(.012,.33,1.),vec3(1.,.02,.04),flash)*exp(-abs(d.x)*1.8-abs(d.y-1.6)*.57)*b;
   col+=vec3(.64,.36,.25)*exp(-abs(abs(d.x)-.51)*5.-abs(d.y-2.3)*1.42)*b;
   gl_FragColor=vec4(mix(col,vec3(.145,.065,.183),smoothstep(8.,32.,abs(v.y))),1.);
  }`});
 const floor=plane(root,roadMat,0,-.005,0,7,67);floor.rotation.x=-PI/2;
 const cyan=lit(0x04dcff,2.1),fuchsia=lit(0xff1263,2.3),wall=lit(0x22224c),slab=lit(0x101532);
 const towers=[],posts=[];
 for(const s of [-1,1]){
  const m=s<0?cyan:fuchsia;
  for(const [y,h,mat] of [[.26,.55,wall],[.51,.054,m],[.082,.04,m],[.73,.093,slab],[.773,.019,m]])
   box(root,mat,3.54*s,y,0,.189,h,60);
  for(let i=0;i<12;i++){
   const g=group(root,3.48*s,0,0);posts.push([g,i]);
   box(g,slab,0,1.72,0,.173,3.43,.22);
   box(g,m,-s*.09,1.92,0,.04,2.2,.085);
   box(g,wall,-s*.492,3.41,0,1.137,.142,.222).rotation.z=-s*.18;
   box(g,white,-s*.666,3.34,0,.774,.057,.168).rotation.z=-s*.18;
   glow(g,m.color,-s*.71,3.28,0,2.28,1.2);
  }
  for(let i=0;i<22;i++){
   const w=1.6+random()*2.2,h=3+random()**2*14;
   const facade=tex(128,256,(c,W,H)=>{
    c.fillStyle=['#121936','#1e2652','#271740'][i%3];c.fillRect(0,0,W,H);
    for(let y=4;y<256;y+=10)for(let x=4;x<128;x+=13){
     if(random()<.47)continue;
     c.fillStyle=['#40baff','#fa568a','#ffce8b','#3063a2'][i%4];
     c.fillRect(x,y,9,random()<.3?5:2);
    }
    c.fillStyle='#070926';c.fillRect(62,0,6,H);
   });
   const g=group(root,s*(5.8+random()*4),0,0);towers.push([g,i]);
   box(g,new T.MeshBasicMaterial({map:facade}),0,h/2-2,0,w,h,2.1);
   box(g,i%2?fuchsia:cyan,-s*w/2,h/2-2,.94,.06,h,.053);
  }
 }
 return {root,tick(t,dist=13*t,carX=0,carZ=0,flash=0){
  roadMat.uniforms.dist.value=dist;roadMat.uniforms.car.value.set(carX,carZ);roadMat.uniforms.flash.value=flash;
  for(const [g,i] of posts)g.position.z=(i*4.8+dist)%57.6-28.8;
  for(const [g,i] of towers)g.position.z=(i*2.51+dist*.68)%55.22-27.61;
 }}
}
