import * as T from 'three';
import {V,ball,box,cyl,group,lit,matte,halo,batch,tex,plane,line,torus,rng} from 'core/kit';
const pi=Math.PI, sides=[-1,1];
function print(p,text,w,h,bg,fg,x,y,z){
 const map=tex(512,128,(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);c.font='bold 86px sans-serif';c.textAlign='center';c.fillStyle=fg;c.fillText(text,256,95,475)});
 const m=lit(0xffffff);m.map=map;return plane(p,m,x,y,z,w,h)
}
export function cab(parent){
 const root=group(parent),paint=matte(0xff9a0d,{roughness:.27,metalness:.26}),iron=matte(0x282236),silver=matte(0xc3bbc5),glass=matte(0x253555,{roughness:.14}),light=lit(0xffe399,5);
 box(root,paint,0,.68,0,4.52,.8,1.96,.29);
 box(root,glass,-.19,1.19,0,2.77,1.02,1.76,.39);
 box(root,paint,-.2,1.66,0,2.26,.15,1.66,.07);
 box(root,iron,0,1.83,0,.83,.26,.4,.08);
 box(root,iron,2.23,.61,0,.09,.38,.95,.04);
 for(let i=0;i<4;i++)box(root,silver,2.28,.48+i*.082,0,.026,.023,.88);
 for(let s of sides){
  print(root,'TAXI',.74,.19,'#ffb314','#231829',0,1.83,s*.21).rotation.y=s<0?pi:0;
  box(root,paint,-.26,1.31,s*.88,.12,.67,.06);
  box(root,paint,.95,1.31,s*.83,.1,.78,.08).rotation.z=.51;
  box(root,iron,0,.795,s*.982,3.98,.14,.012);
  for(let i=-12;i<=12;i++)box(root,silver,.149*i,.795+(i%2?.035:-.035),s*.99,.074,.07,.012);
  box(root,paint,.88,1.17,s*1.03,.31,.16,.3,.075);
  box(root,light,2.224,.81,s*.623,.073,.214,.42,.035);
  halo(root,0xffb337,2.32,.81,s*.623,2,.8);
  box(root,lit(0xff2109,3),-2.226,.75,s*.64,.075,.29,.34,.033);
  for(let a of sides){
   for(let [m,r,z] of [[iron,.41,.91],[silver,.253,1.031],[iron,.178,1.047],[silver,.084,1.059]])
    cyl(root,m,a*1.43,.41,z*s,r,r>.4?.24:.036).rotation.x=pi/2;
  }
 }
 batch(root);return {root}
}
export function junction(parent){
 const root=group(parent),r=rng(113),steel=matte(0x242037),trim=matte(0xffbc8e),amber=lit(0xffad48,2.1),blue=lit(0x284062),brick=matte(0x873748),stripe=matte(0xffdeaa);
 const tile=(road=false)=>{const m=tex(768,768,(c,w,h)=>{
 c.fillStyle=road?'#464059':'#807078';c.fillRect(0,0,w,h);
 if(!road)for(let y=0;y<5;y++)for(let x=-1;x<4;x++){c.fillStyle=['#a38985','#ad948d','#9d8587'][~~(3*r())];c.fillRect(x*256+(y%2)*128,y*153.6,253,151)}
 for(let i=0;i<24000;i++){c.fillStyle=i%2?'#17132820':'#ffe6ca1a';c.fillRect(r()*w,r()*h,3,2)}
 });m.wrapS=m.wrapT=T.RepeatWrapping;m.repeat.set(10,road?2:5);return matte(0xffffff,{map:m})};
 plane(root,tile(true),0,0,-1.7,54,8).rotation.x=-pi/2;
 plane(root,tile(),0,.075,13.2,54,22).rotation.x=-pi/2;
 plane(root,tile(),0,.075,-16.65,54,22).rotation.x=-pi/2;
 for(let i=-5;i<6;i++)box(root,stripe,-.16,.009,i*.66-1.6,2.46,.014,.28);
 for(let i=-7;i<=7;i++)if(i)box(root,stripe,i*3.5,.008,-1.74,2,.01,.095);
 for(let z of [2.2,-5.7])box(root,trim,0,.004,z,54,.153,.1);
 for(let side of sides)for(let i=-4;i<=3;i++){
  if(side>0&&i===1)continue;
  const g=group(root,2.6+i*5.4,0,side>0?5.3:-7.9);if(side>0)g.rotation.y=pi;
  let col=[0xc86545,0x405275,0x984355,0xd78f66,0x386170][(i+5+side)%5],h=10+Math.floor(4*r())*2;
  box(g,col,0,h/2,-3,5.39,h,6);
  for(let j=0;j<4;j++){
   let x=(j-1.5)*1.24;
   box(g,blue,x,1.39,.02,1.15,2.6,.06);
   box(g,amber,x,2.51,.07,1.09,.075,.06);
   for(let y=4.83;y<h-.5;y+=2.35){
    box(g,r()<.25?amber:blue,x,y,.04,.86,1.44,.08);
    box(g,trim,x,y-.76,.11,1,.098,.26);box(g,steel,x,y+.235,.1,.87,.055,.05)
   }
  }
  box(g,steel,0,3.29,.1,5.31,.82,.29);
  print(g,['LUNA','BAKERY','METRO','ROAST','CINEMA'][(i+5+side)%5],3.7,.61,'#241730','#ffc471',0,3.29,.26);
  for(let j=-7;j<=7;j++)box(g,j%2?brick:trim,j*.346,2.85,.45,.348,.099,1.1).rotation.x=.29;
  if(i!==0&&!(side>0&&i===-1)){
   const pole=group(g,1.99,0,1.69);
   cyl(pole,steel,0,1.92,0,.057,3.84,.041);cyl(pole,steel,0,.3,0,.151,.6,.095);
   cyl(pole,amber,0,3.79,0,.154,.51,.222);cyl(pole,steel,0,4.12,0,.32,.21,.066);
   halo(pole,0xff8a30,0,3.8,0,2.2,.64)
  }
  g.traverse(o=>o.castShadow=false);batch(g)
 }
 const map=tex(1024,1024,(c,w,h)=>{c.fillStyle='#422337';c.fillRect(0,0,w,h);
 for(let i=0;i<32;i++)for(let j=-1;j<12;j++){c.fillStyle=['#753945','#803748','#713543','#683246'][~~(4*r())];c.fillRect(j*96+i%2*48,i*32,93,29)}});
 map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(1.7,2);
 const wall=matte(0xffffff,{map});
 for(let s of sides){
  box(root,wall,8+s*2.71,4,9.4,.16,8,7.99);
  for(let z of [6,9.61,12.36]){
   cyl(root,steel,8+s*2.43,3.6,z,.087,7.2);
   for(let y=.4;y<7;y+=1.46)cyl(root,trim,8+s*2.43,y,z,.099,.063);
   box(root,amber,8+s*2.36,3.22,z,.23,.22,.52,.06);
   halo(root,0xff8126,8+s*2.2,3.23,z,2.63,.65)
  }
 }
 box(root,wall,8,4,13.1,5.46,8,.35);
 for(let j=0;j<21;j++)box(root,steel,8,.21+j*.153,12.86,3.29,.147,.106,.019);
 print(root,'DEAD END',2.2,.56,'#ffa425','#191121',8,4.08,12.88).rotation.y=pi;
 for(let i=0;i<6;i++){
  box(root,0x915035,6.12+i%2*.77,.45+Math.floor(i/2)*.75,11.86,.74,.74,.74,.034);
  box(root,trim,6.12+i%2*.77,.45+Math.floor(i/2)*.75,11.48,.139,.74,.014)
 }
 for(let z=6;z<13;z+=2.3)for(let i=0;i<10;i++){
  const pt=i=>[5.4+i*.52,5.1-.78*Math.sin(i*pi/10),z];
  line(root,steel,pt(i),pt(i+1),.018);ball(root,amber,...pt(i),.064)
 }
 for(let i=0;i<80;i++)ball(root,i%2?brick:stripe,r()*21-9,.088,r()*2.9+2.3,.061,.006,.034,7).rotation.y=r()*6;
 batch(root);return {root}
}
