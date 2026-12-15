import * as T from 'three';
import {V,put,group,mesh,ball,cyl,box,matte,lit,rng} from 'core/kit';
const {sin,cos,PI}=Math;
const coat=(color,r=.32,m=.18)=>matte(color,{roughness:r,metalness:m});
function tube(p,m,points,r,n=18){
  const curve=new T.CatmullRomCurve3(points.map(v=>V(...v)));
  return mesh(p,new T.TubeGeometry(curve,n,r,8),m);
}
function hoop(p,m,x,y,z,r,w){
  return mesh(p,new T.TorusGeometry(r,w,10,64),m,x,y,z);
}
function barrel(p,m,x,y,z,r,length,front=r){
  const a=cyl(p,m,x,y,z,r,length,front,48);a.rotation.x=PI/2;return a;
}
// A brushed two-scale finish, seeded independently of the episode.
function enamel(color,seed,amount){
  const random=rng(seed),n=512,pixels=new Uint8Array(n*n*4);
  for(let j=0;j<n;j++){
    const line=random()*.22;
    for(let i=0;i<n;i++){
      const v=255*(1-amount*(line+random()*.72));
      pixels.set([v,v,v,255],4*(j*n+i));
    }
  }
  const map=new T.DataTexture(pixels,n,n);map.magFilter=T.LinearFilter;
  map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.needsUpdate=true;
  return matte(color,{map,roughness:.36,metalness:.18,bumpMap:map,bumpScale:.0018});
}
let glowMap;
export function halo(p,color,size,x=0,y=0,z=0){
  if(!glowMap){
    const c=document.createElement('canvas');c.width=c.height=128;
    const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64);
    for(const [d,a] of [[0,1],[.14,.6],[.38,.2],[.7,.04],[1,0]])g.addColorStop(d,'rgba(255,255,255,'+a+')');
    ctx.fillStyle=g;ctx.fillRect(0,0,128,128);glowMap=new T.CanvasTexture(c);
  }
  const a=put(p,new T.Sprite(new T.SpriteMaterial({map:glowMap,color,transparent:true,blending:T.AdditiveBlending,depthWrite:false})),x,y,z);
  a.scale.setScalar(size);return a;
}
export function probe(p,o={}){
  const root=group(p),shell=enamel(o.color??0xffac0c,o.seed??13,.22),dark=coat(0x182338,.27,.54),
    brass=coat(0xe98918,.26,.45),silver=coat(0x98b8bd,.24,.68),white=coat(0xffefd2),
    visor=coat(0x071731,.18,.38),led=lit(0x6dfaff,2.1),cherry=coat(0xf33723);
  ball(root,shell,0,0,0,.62,.56,.585,64);
  barrel(root,dark,0,0,-.55,.39,.39,.46);
  for(const z of [-.68,-.58,-.48])hoop(root,brass,0,0,z,.42,.023);
  const rotor=group(root,0,0,-.765);
  for(let i=0;i<5;i++){
    const blade=group(rotor);blade.rotation.z=i*PI*.4;
    ball(blade,silver,0,.18,0,.082,.175,.025).rotation.y=.55;
  }
  ball(rotor,brass,0,0,0,.105);
  hoop(root,dark,0,0,-.77,.377,.043);
  const face=group(root,0,.015,0);face.scale.y=.87;
  barrel(face,brass,0,0,.398,.538,.135,.515);
  hoop(face,shell,0,0,.438,.52,.039);
  hoop(face,dark,0,0,.49,.468,.055);
  ball(face,visor,0,0,.474,.464,.464,.169,64);
  hoop(face,silver,0,0,.527,.459,.013);
  for(let i=0;i<14;i++){
    const a=2*PI*i/14;
    barrel(face,silver,.499*sin(a),.499*cos(a),.514,.017,.024);
  }
  const eyes=[],fins=[],lights=[];
  for(const s of [-1,1]){
    const eye=group(face,s*.174,.036,.635);
    ball(eye,led,0,0,0,.054,.107,.016);
    ball(eye,lit(0xffffff,3),-.01,.05,.013,.024);
    eyes.push(eye);
    const cheek=group(face,s*.279,-.099,.616);cheek.rotation.y=s*.25;
    for(let j=-1;j<2;j++)box(cheek,lit(0xff654b,1.65),j*.028,0,0,.013,.047,.009,.004).rotation.z=-.33;
    const side=group(root,s*.564,0,-.04);side.rotation.y=s*PI/2;
    barrel(side,dark,0,0,0,.215,.12);barrel(side,brass,0,0,.073,.178,.06);
    hoop(side,silver,0,0,.11,.14,.012);
    barrel(side,dark,0,0,.112,.123,.02);
    for(let j=-2;j<=2;j++)box(side,silver,0,j*.036,.13,.17-.012*j*j,.012,.014,.005);
    const fin=group(root,s*.49,-.13,-.24);fins.push(fin);
    box(fin,shell,s*.2,0,0,.47,.085,.38,.04);
    box(fin,white,s*.338,0,0,.061,.089,.385,.012);
    box(fin,cherry,s*.42,0,0,.105,.093,.37,.036);
    const lamp=group(root,s*.36,-.337,.316);
    barrel(lamp,dark,0,0,0,.094,.2);hoop(lamp,silver,0,0,.11,.076,.013);
    ball(lamp,lit(0xffdf8d,4),0,0,.111,.069,.069,.035);
    lights.push(halo(lamp,0xffbd4a,.55,0,0,.16));
    box(root,dark,s*.26,-.493,-.04,.073,.174,.26,.03);
    box(root,silver,s*.26,-.59,-.02,.087,.07,.63,.033);
  }
  const smile=tube(face,led,[[-.083,-.104,.649],[0,-.15,.651],[.083,-.104,.649]],.014);
  const gasp=hoop(face,led,0,-.138,.66,.045,.014);
  const mast=group(root,0,.52,-.082);
  cyl(mast,dark,0,.035,0,.119,.09,.092);cyl(mast,silver,0,.178,0,.035,.28);
  cyl(mast,dark,0,.296,0,.077,.068);
  ball(mast,lit(0xff3117,2.5),0,.344,0,.073,.084,.073);
  const pulse=halo(mast,0xff3f19,.55,0,.36,.065);
  return {root,tick(t,{blink=0,look=0,up=0,alarm=0,spin=t*20,bank=0}={}){
    eyes.forEach((eye,i)=>{
      eye.position.x=(i?1:-1)*.174+.073*look;eye.position.y=.036+up*.07;
      eye.position.z=.491+.169*Math.sqrt(1-(eye.position.x**2+eye.position.y**2)/.464**2);
      eye.rotation.y=eye.position.x*.98;
      eye.scale.set(1+.25*alarm,(1-blink*.96)*(1+.29*alarm),1);
      eye.rotation.z=(i?1:-1)*(.08+.17*alarm);
    });
    smile.visible=alarm<.3;gasp.visible=!smile.visible;gasp.scale.set(.73+alarm*.38,.7+alarm*.8,1);
    mast.rotation.z=bank*.38+.085*sin(t*4.3);
    rotor.rotation.z=spin;
    fins.forEach((f,i)=>f.rotation.z=(i?1:-1)*(.14*sin(t*5)+bank*.68));
    pulse.material.opacity=.35+.55*Math.pow(Math.cos(t*4),6);
    lights.forEach(l=>l.material.opacity=.49+.07*sin(t*6));
  }};
}
export function beacon(p,o={}){
  const root=group(p),m=lit(o.color??0x3bffe5,3);
  ball(root,m,0,0,0,.137,.16,.137,40);
  ball(root,lit(0xffffff,3),-.042,.045,.118,.026,.034,.018);
  const aura=halo(root,0x04ffeb,1.7,0,0,.14);
  const cap=coat(0x177c91);
  for(let i=0;i<7;i++){
    const b=group(root);b.rotation.y=i*PI*2/7;
    ball(b,cap,0,.133,.066,.032,.066,.026).rotation.x=-.48;
  }
  return {root,tick(t,power=.65+.35*sin(t*4)){
    m.color.set(o.color??0x3bffe5).multiplyScalar(.35+power*4);
    aura.material.opacity=.09+.46*power;
    root.scale.setScalar(.91+.12*power);
  }};
}
export function angler(p,o={}){
  const root=group(p),r=rng(o.seed??36),skin=enamel(o.color??0x384781,32,.43),
    lip=coat(0x753561,.38),deep=coat(0x210f29,.57),tooth=coat(0xffedc4,.34),
    stripe=coat(0x13526a,.4),freckle=lit(0x39dfda,.64),black=coat(0x0d1020,.16);
  ball(root,skin,0,.03,-1.7,2.38,1.98,1.93,64);
  const eyes=[],fins=[];
  for(const s of [-1,1]){
    const fin=group(root,s*2.02,-.18,-1.86);fins.push(fin);
    for(let i=0;i<6;i++){
      const ray=group(fin);ray.rotation.z=s*(.41-i*.24);
      ball(ray,stripe,s*.64,0,0,.8-.034*i,.17,.13).rotation.y=s*.3;
      ball(ray,skin,s*.64,.034,.093,.74-.034*i,.055,.086).rotation.y=s*.3;
    }
    const socket=group(root,s*.955,.906,-.255);
    ball(socket,skin,0,0,0,.799,.8,.666,48);
    ball(socket,deep,0,0,.269,.606,.607,.453,48);
    const eye=group(socket,0,0,.395);eyes.push(eye);
    ball(eye,lit(0xff9229,1.58),0,0,0,.528,.53,.409,48);
    const gaze=group(eye,0,0,.32);eye.userData.gaze=gaze;
    ball(gaze,black,0,0,0,.261,.389,.132,40);
    ball(gaze,lit(0xfffbc3,2),-.09,.163,.124,.082);
    ball(gaze,lit(0xffe6a8),.07,-.206,.112,.036);
    const lid=tube(socket,skin,[[-.44,.05,.65],[0,-.09,.734],[.44,.05,.65]],.043);eye.userData.lid=lid;
    const brow=tube(socket,skin,[[-s*.52,.24,.46],[-s*.14,.54,.48],[s*.38,.59,.32],[s*.8,.97,-.08]],.136);
    eye.userData.brow=brow;
    for(let i=0;i<9;i++){
      const a=i*.295;
      ball(socket,freckle,s*.65*cos(a),.69*sin(a),.36,.027+r()*.036);
    }
    for(let row=0;row<3;row++)for(let i=0;i<7;i++){
      const x=1.63+row*.16+.12*cos(i*.8),y=.33-.19*i;
      const z=1.93*Math.sqrt(Math.max(0,1-(x/2.38)**2-((y-.03)/1.98)**2))-1.7;
      ball(root,freckle,s*x,y,z,.027+r()*.052);
    }
  }
  for(let i=0;i<10;i++){
    const a=i*.31;
    const spine=mesh(root,new T.ConeGeometry(.244,.52+.24*r(),10),stripe,0,1.98*cos(a),-1.7-1.89*sin(a));
    spine.rotation.x=-a;
  }
  // Upper and lower sets travel independently. Teeth stay attached to their gums.
  const maw=group(root,0,-.415,.294);
  const throat=ball(maw,deep,0,0,0,1.605,.95,.19,64);
  const tongue=ball(maw,lip,0,-.51,.133,.82,.29,.094,36);
  const jaws=[];
  for(const s of [-1,1]){
    const jaw=group(maw);jaws.push(jaw);
    const arc=u=>[1.555*cos(u),s*.92*sin(u),.026+.13*sin(u)];
    tube(jaw,lip,Array.from({length:29},(_,i)=>arc(PI*i/28)),.115,48);
    for(let i=1;i<=17;i++){
      const a=PI*i/18,[x,y,z]=arc(a),h=.22+.24*(i%2)+.16*r();
      const fang=mesh(jaw,new T.ConeGeometry(.112,h,18),tooth,x*.953,y-s*h*.36,z+.125);
      fang.rotation.z=(s>0?PI:0)+s*.46*cos(a);
    }
  }
  return {root,tick(t,{open=.9,blink=0,wink=0,look=0,bite=.5+.3*sin(t*3)}={}){
    eyes.forEach((eye,i)=>{
      eye.scale.y=.001+.999*open*(1-blink)*(1-(i?wink:0));
      eye.visible=eye.scale.y>.025;eye.userData.brow.position.y=-.24+.25*eye.scale.y;
      eye.userData.lid.visible=eye.scale.y<.24;
      eye.userData.gaze.position.x=(i?-.095:.095)+.11*look;
      eye.userData.gaze.position.y=-.052+.04*sin(t*2);
      fins[i].rotation.y=(i?1:-1)*.34*sin(4*t+i*.7);
    });
    const h=.41+.79*bite;
    jaws.forEach(j=>j.scale.y=h);
    throat.scale.y=.95*h;tongue.position.y=-.55*h;tongue.scale.y=.28*h;
  }};
}
// Outcrop with branching coral, finger sponges and point-like polyps.
export function reef(p,o={}){
  const root=group(p),r=rng(o.seed??17),basalt=coat(0x183655,.71,0),
    coral=coat(o.color??0xd84369,.42,0),tip=lit(0xff658c,.95),blue=coat(0x0c8191);
  const rock=new T.DodecahedronGeometry(1,1);
  for(let j=0;j<12;j++){
    const a=mesh(root,rock,basalt,r()*2-1,-.46-r()*.74,r()*1.5-.75);
    a.scale.set(.55+r()*.5,.53+r()*.43,.48+r()*.39);a.rotation.set(r(),r(),r());
  }
  for(let j=0;j<6;j++){
    const branch=group(root,r()*1.7-.85,-.35,r()-.5);branch.rotation.y=r()*PI;
    branch.rotation.z=r()*.8-.4;branch.scale.setScalar(.41+.71*r());
    tube(branch,coral,[[0,0,0],[.04,.45,0],[-.08,.81,0],[0,1.36,0]],.057);
    for(let i=0;i<5;i++){
      const s=i%2?1:-1,y=.32+i*.155,x=s*(.2+.22*r()),z=r()*.26;
      tube(branch,coral,[[i>1?-.06:0,y,0],[x,y+.135,z],[x,y+.41,z]],.039,8);
      ball(branch,tip,x,y+.41,z,.048);
    }
    ball(branch,tip,0,1.36,0,.067);
  }
  for(let j=0;j<12;j++){
    const h=.32+.67*r(),x=r()*2-1,z=r()+.18;
    cyl(root,blue,x,h/2-.23,z,.07,h,.12);
    hoop(root,lit(0x48ffe3,.62),x,h-.23,z,.101,.017).rotation.x=PI/2;
    cyl(root,basalt,x,h-.219,z,.084,.013);
  }
  return {root};
}
