import * as T from 'three';
import {V,put,mix,ease,group,ball,box,cyl,matte,lit,torus,tex,rng,line} from 'core/kit';
import {actor,stride} from 'cinema/ensemble';
import {styles,lighting} from 'cinema/profiles';

const shot=(at,eye,aim,fov,roll=0)=>({at,eye,aim,fov,roll,blur:1.6});
const blend=(a,b,u)=>a.map((v,i)=>mix(v,b[i],u));
const arc=u=>4*u*(1-u);
const phase=(t,a,b)=>T.MathUtils.clamp((t-a)/(b-a),0,1);
const warm=lit(0xffcc88,2), milk=0xffeed3;
function backdrop(scene,tint,density=.04){
  scene.background=new T.Color(tint);
  scene.fog=new T.FogExp2(tint,density);
}
function cafe(scene,p){
  backdrop(scene,0xffd5a5);
  for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++)
    box(scene,(i+j)%2?0xb56a55:milk,i*.65,-.049,j*.65,.646,.098,.646);
  box(scene,0x246369,0,2,-3.3,9,5,.2);
  for(let i=-3;i<=3;i++){
    box(scene,0x173744,i*1.1,1.96,-3.13,.97,2.4,.07,.03);
    for(let j=0;j<4;j++)box(scene,0x56969b,i*1.1,1+j*.53,-3.08,.88,.48,.04);
    cyl(scene,0x873828,i*1.1,1.01,-2.61,.14,.41);
    ball(scene,warm,i*1.1,2.84,-2,.137);
    cyl(scene,0xbc4441,i*1.1,3.04,-2,.32,.28,.098);
    cyl(scene,0x43232c,i*1.1,3.69,-2,.015,1.1);
  }
  box(scene,0x963747,0,.49,-2.54,8,.98,.79,.07);
  box(scene,milk,0,1,-2.54,8,.095,.85,.042);
  for(const s of [-1,1]){
    cyl(scene,0x235661,s*1.69,.44,-.65,.085,.88);
    cyl(scene,0xf5c680,s*1.69,.88,-.65,.58,.101);
    ball(scene,0xb7284a,s*1.69,1.02,-.65,.085,.145,.085);
  }
  const waiter=actor(scene,{style:'cartoon',color:0x173352,skin:0xf9a66a});
  const peel=group(scene,-.14,0,.16);
  for(let i=0;i<3;i++){
    const leaf=group(peel);
    leaf.rotation.y=i*2.094+.3;
    ball(leaf,0xffbc00,0,.034,.127,.072,.034,.17);
    ball(leaf,0xffeb73,0,.056,.127,.058,.021,.154);
    ball(leaf,0x713421,0,.027,.293,.026);
  }
  cyl(peel,0xffc20a,0,.093,0,.084,.173,.033).rotation.z=.22;
  ball(peel,0x57372a,-.021,.18,0,.033);
  const plate=group(scene);
  cyl(plate,matte(0x507088,{metalness:.55}),0,0,0,.335,.04,.36);
  torus(plate,0xffc461,0,.026,0,.35,.017).rotation.x=Math.PI/2;
  const cake=group(scene);
  cyl(cake,0x81392a,0,.096,0,.204,.156);
  cyl(cake,0xff9aa9,0,.109,0,.206,.038);
  cyl(cake,milk,0,.187,0,.214,.052);
  for(let i=0;i<8;i++)ball(cake,0xe52346,.153*Math.sin(i*.785),.232,.153*Math.cos(i*.785),.041);
  ball(cake,milk,0,.254,0,.083,.086,.083);
  ball(cake,0xec163b,0,.35,0,.061);
  return (t,{keys,ramp,hold})=>{
    const walk=stride(Math.min(t,1.2),.34,.4,p), slip=ramp(1.2,1.73),catching=ramp(2.56,3.47);
    const reset=ramp(3.83,4.44);
    const z=walk.dist-1.09+.22*slip;
    waiter.root.position.z=z;
    peel.position.x=-.14-.075*slip; peel.position.z=.12+.81*slip+.18*reset;
    peel.rotation.y=slip*2;
    const u=phase(t,1.65,3.47),air=arc(u);
    const x=keys([0,.549],[1.28,.549],[1.65,.57],[2.95,.49],[3.22,.537],[3.47,.24],[4.4,.53]);
    const y=keys([0,1.13],[1.28,1.13],[1.65,1.48],[3.47,.46],[3.64,.35],[4.36,1.16])+1.57*air+walk.bob;
    plate.position.set(x,y,z+.312+.34*catching+.177*hold(2.59,3.01,3.25,3.47));
    plate.rotation.z=-.42*Math.sin(2*Math.PI*u);
    cake.position.copy(plate.position);
    cake.position.y+=air*.31;
    cake.rotation.z=.35*Math.sin(2*Math.PI*u);
    const hip=keys([0,[0,.72,0]],[1.2,[0,.72,0]],[1.72,[.04,.5,-.05]],[2.46,[-.14,.656,0]],[3.6,[-.19,.33,.06]],[4.39,[-.064,.72,0]]);
    hip[1]+=walk.bob;
    const free=keys([0,[-.32,.68,.13]],[1.2,[-.32,.68,.13]],[1.68,[-.75,1.39,0]],[2.54,[-.62,.79,.33]],[3.47,[-.014,.35,.645]],[3.64,[-.014,.24,.645]],[4.43,[-.4,.83,.078]]);
    waiter.tick(t,{hip,roll:keys([1.2,0],[1.75,.39],[2.42,-.19],[3.59,-.34],[4.4,0]),
      lean:.31*hold(2.7,3.57,3.66,4.36),yaw:.39*hold(1.2,1.7,3.79,4.31),
      nod:-.57*hold(1.55,2,2.69,3.3)+.49*hold(2.97,3.49,3.77,4.3),
      mood:t<1.26?'joy':t<3.51?'surprise':t<3.99?'tension':'joy',blink:hold(3.47,3.55,3.65,3.79),
      hands:[free,[x,y-.101-1.57*air-.36*air,.312+.34*catching+.177*hold(2.59,3.01,3.25,3.47)]],
      feet:[blend(walk.feet[0],[-.215,.125,.76],slip).map((v,i)=>mix(v,[-.226,.068,.134][i],reset)+(i===1?.123*arc(reset):0)),blend(walk.feet[1],[.242,.068,-.125],slip)]});
  };
}
function skyline(scene,night){
  const random=rng(154);
  for(let i=-9;i<=9;i++){
    const h=3+random()*11,x=i*2.22,z=-13-random()*6;
    box(scene,night?0x152637:0x543b62,x,h/2-3,z,2,h,3);
    for(let j=0;j<h-3;j+=.8)
      box(scene,random()>.6?warm:night?0x30516c:0x906081,x,j,z+1.52,1.74,.22,.07);
  }
}
export function coupe(parent){
  const root=group(parent),paint=matte(0xa51d22,{roughness:.27,metalness:.27}),tire=0x141521;
  box(root,paint,0,.476,0,1.84,.566,4.12,.16);
  box(root,paint,0,.731,.98,1.75,.202,1.88,.085);
  box(root,matte(0x162439,{roughness:.19}),0,.99,-.21,1.57,.745,2.34,.3);
  box(root,paint,0,1.34,-.24,1.44,.107,1.72,.05);
  box(root,tire,0,.44,2.047,.995,.294,.044,.02);
  for(let i=0;i<4;i++)box(root,0x656877,0,.354+.06*i,2.078,.899,.018,.02);
  const wheels=[];
  for(const s of [-1,1]){
    box(root,paint,s*.874,.952,.495,.21,.128,.31,.06);
    box(root,lit(0xffedc4,6),s*.669,.65,2.032,.41,.13,.06,.03);
    box(root,lit(0xff2317,3),s*.69,.598,-2.04,.38,.16,.062);
    put(root,new T.PointLight(0xffe6c6,5,4),s*.62,.58,2.27);
    for(const k of [-1,1]){
      const axle=group(root,s*.824,.322,k*1.32);
      wheels.push(axle);
      cyl(axle,tire,0,0,0,.323,.24,.323,32).rotation.z=Math.PI/2;
      cyl(axle,0x83929e,s*.124,0,0,.201,.015).rotation.z=Math.PI/2;
      for(let j=0;j<3;j++)box(axle,tire,s*.136,0,0,.022,.356,.049).rotation.x=j*Math.PI/3;
      line(root,paint,[s*.721,.749,k*1.19-.21],[s*.65,1.34,k*.739-.21],.046);
    }
  }
  return {root,tick(t,{z=0}={}){root.position.z=z;for(const wheel of wheels)wheel.rotation.x=z/.322}};
}
export function road(scene,p,direct){
  backdrop(scene,0x456087,.055);
  skyline(scene,true);
  box(scene,matte(0x30374a,{roughness:.39}),0,-.08,0,19,.16,40);
  for(let i=-5;i<=5;i++)box(scene,0xcac5bb,i*.72,.004,0,.39,.008,2.9);
  for(const s of [-1,1]){
    box(scene,0xabbad0,s*2.5,.004,0,.083,.009,36);
    for(let i=0;i<6;i++){
      const z=3-3*i;
      box(scene,0x142738,s*4.8,3,z,3,6,2.95);
      box(scene,i%2?warm:lit(0x63b9ef),s*3.28,2.26,z,.08,.096,2.83);
      box(scene,0x325473,s*3.28,1.21,z,.05,1.7,2.63);
      cyl(scene,0x313947,s*2.93,2,z,.05,4);
      ball(scene,warm,s*2.93,3.87,z,.178);
    }
  }
  const man=actor(scene,{style:'cinema',color:0xce6d26}),car=coupe(scene);
  car.root.position.x=-.707;
  if(direct)return direct(man,car);
  return (t,{keys,ramp,hold})=>{
    const time=Math.min(t,1.95),walk=stride(time,.431,.55,p);
    const jump=phase(t,2.04,3.14),land=ramp(2.69,3.24),recover=ramp(3.47,4.99);
    const x=-1.42+walk.dist+1.24*(jump*(1.38-.38*jump))+.124*land;
    man.root.position.set(x,0,0);
    man.root.rotation.y=1.38-1.38*ramp(1.78,2.25);
    const y=keys([0,.94],[1.64,.94],[2.04,.71],[2.35,.86],[2.72,.693],[3.17,.145],[3.33,.192],[3.54,.154],[5,.309]);
    const roll=keys([1.91,0],[2.22,-.38],[2.79,-.86],[3.21,-1.47],[3.49,-1.31],[5,-.83]);
    const turn=ramp(1.28,1.97);
    const swing=.29*Math.cos(time*Math.PI/.55);
    const targets=[[-.28,.068,.12],[.295,.068,-.12]];
    const feet=walk.feet.map((a,i)=>blend(blend(a,targets[i],turn),i?[-.385,.072,.351]:[-.774,.094,-.012],jump));
    feet[0][1]+=.23*arc(jump);
    feet[1][1]+=.111*arc(jump);
    const hands=[blend([-.28,.94,-swing],[-.49,1.29,.21],turn),blend([.28,.94,swing],[.59,.998,.19],turn)];
    hands[0]=blend(hands[0],[.44,.13+.362*recover,.483],land);
    hands[1]=blend(hands[1],[.881,.09,-.13],ramp(2.24,3.16));
    man.tick(t,{hip:[0,y+walk.bob*(1-turn),0],roll,feet,hands,lean:.19*turn,
      yaw:keys([.86,0],[1.44,1.29],[1.89,1.37],[2.43,.04],[3.33,-.74],[4.99,-1.06]),
      nod:.19-.32*turn,mood:t<1?'neutral':t<3.1?'fear':t<3.84?'pain':'tension',
      amount:ramp(.99,1.34),blink:hold(3,3.14,3.28,3.51)});
    // Time dilation through the dive. Front bumper crosses z=0 at 2.64.
    const d=t-2.64;
    car.tick(t,{z:-2.09+5.1*d+2.7*Math.min(0,d+.67)+3.6*Math.max(0,d-.45)});
  };
}
export function watcher(parent){
  const root=group(parent),black=matte(0x171421,{flatShading:true}),bone=matte(0xe4ccad,{flatShading:true});
  cyl(root,black,0,1.39,0,.183,.98,.354,6);
  ball(root,bone,0,2.044,.101,.193,.294,.172,7).rotation.z=.216;
  for(const s of [-1,1]){
    const elbow=[s*.547,1.24,.055],wrist=[s*.45,.45,.21];
    line(root,black,[s*.25,1.796,0],elbow,.082);
    line(root,black,elbow,wrist,.058);
    for(let i=0;i<3;i++)line(root,bone,[s*(.45+i*.033),.45,.21],[s*(.41+i*.04),.231,.266],.014);
    line(root,black,[s*.12,1,0],[s*.23,.05,.13],.083);
    box(root,black,s*.23,.052,.194,.164,.104,.276);
    line(root,bone,[s*.1,2.13,.061],[s*.31,2.36,0],.035);
    line(root,bone,[s*.31,2.36,0],[s*.29,2.541,-.11],.024);
    ball(root,black,s*.074,2.044+s*.018,.246,.063,.078,.032,6);
    ball(root,lit(0xff5d2e,2),s*.074,2.044,.279,.014);
  }
  ball(root,black,0,1.86,.203,.033,.077,.029,6);
  return {root};
}
function hall(scene,p){
  backdrop(scene,0x0b1621,.082);
  const random=rng(5),wall=matte(0x778686,{flatShading:true});
  const data=new Uint8Array(64*64*4);
  for(let i=0;i<data.length;i+=4){
    data.fill(115+139*random(),i,i+3);
    data[i+3]=255;
  }
  const map=new T.DataTexture(data,64,64);
  map.needsUpdate=true;
  wall.map=map;
  const tiles=matte(0x657277,{roughness:.36,map});
  const lamps=[];
  for(let i=0;i<10;i++){
    const z=2-i*1.73;
    box(scene,tiles,0,-.076,z,3,.15,1.722);
    box(scene,wall,0,3.04,z,3,.12,1.73);
    for(const s of [-1,1]){
      box(scene,wall,s*1.55,1.5,z,.1,3,1.728);
      box(scene,0x285054,s*1.484,.49,z,.046,.98,1.73);
      box(scene,0x853323,s*1.45,1.02,z,.04,.077,1.73);
      box(scene,0x252f35,s*1.391,1.5,z-.82,.213,3,.127);
      cyl(scene,0x854431,s*1.17,2.74,z,.064,1.74,.064,7).rotation.x=1.571;
      if(i%3===1){
        box(scene,0x20232b,s*1.413,1.077,z,.115,2.154,1.07);
        box(scene,0x819295,s*1.349,1.55,z,.018,.37,.45);
      }
    }
    if(i%2===0)lamps.push(box(scene,lit(0xadffff),0,2.953,z,1.04,.063,.16));
  }
  const hiker=actor(scene,{style:'retro',color:0xb87236}),ghost=watcher(scene).root;
  const torch=group(hiker.root);
  cyl(torch,0x263244,0,0,.062,.067,.346,.039,7).rotation.x=1.57;
  ball(torch,lit(0xffe6bc,2),0,0,.24,.062,.062,.016,7);
  const cone=put(torch,new T.SpotLight(0xffe4ad,65,13,.258,.53,1.5),0,0,.257);
  cone.target=group(scene);
  const neon=put(scene,new T.PointLight(0x95edff,0,8),0,2.53,-6.56);
  put(scene,new T.PointLight(0x74abad,2.26,4),-.79,2.26,1.91);
  const red=put(scene,new T.PointLight(0xff3626,2,4),1.2,1.8,-1.69);
  hiker.root.rotation.y=Math.PI;
  return (t,{ramp,hold})=>{
    const walk=stride(Math.min(t,2.2),.302,.55,p),reveal=hold(1.46,1.57,1.62,1.69)+hold(1.78,1.9,2.85,3.02)+ramp(3.77,4.11);
    const off=hold(2.78,3.04,3.68,4.05);
    hiker.root.position.set(-.353,0,1.28-walk.dist);
    torch.position.set(-.474,1.22+.047*Math.sin(5*t),.481);
    hiker.tick(t,{hip:[0,.9+walk.bob,0],hands:[torch.position.toArray(),[.281,.96,.167]],feet:walk.feet,mood:'tension',yaw:-.19});
    cone.target.position.set(.13+1.33*Math.sin(t*3.23)*(1-ramp(.52,1.97)),-.45+1.98*ramp(.68,2.17),t<3.41?-7.63:-3.95);
    cone.intensity=(1-off)*(69-12*reveal);
    for(const lamp of lamps)lamp.material.color.setScalar(.038+2*reveal);
    neon.intensity=13*reveal;
    red.intensity=1.76+.41*Math.sin(5*t);
    ghost.visible=t>=1.46&&off<.997;
    ghost.position.set(.14,0,t<3.4?-8.1:-4.27);
    return {vig:.54,bloom:.39,exposure:1.26};
  };
}
export function roof(scene,p,direct){
  backdrop(scene,0xf39275,.052);
  skyline(scene,false);
  ball(scene,lit(0xffc364,3),.4,4,-10,2.1);
  box(scene,0x393552,0,-.112,0,12,.222,8);
  box(scene,0x392d45,0,.136,-3.9,12,.28,.19);
  for(let i=-6;i<=6;i++){
    box(scene,0x6d5f73,i,.001,0,.012,.003,8);
    box(scene,0xfdc080,i,.003,-1,.64,.005,.071);
    box(scene,0x73627e,0,.002,i,11,.003,.012);
  }
  for(const s of [-1,1]){
    cyl(scene,0x3f3349,3*s,1.7,-3,.037,3.4);
    ball(scene,lit(0xff4232,3),3*s,3.4,-3,.055);
    box(scene,0x493957,s*2.6,.392,-2.62,1.25,.78,.85);
    for(let j=0;j<5;j++)box(scene,0x261e36,2.6*s,.18+j*.096,-2.186,1,.045,.02);
  }
  const a=actor(scene,{style:'stick',color:0xbe203b}),b=actor(scene,{style:'stick',color:0x123859});
  if(direct)return direct(a,b);
  a.root.rotation.y=1.571;b.root.rotation.y=-1.571;
  return (t,{keys,ramp,hold})=>{
    const step=ramp(.23,1.02),strike=hold(.79,1.22,1.35,1.99);
    const duck=hold(.81,1.26,1.85,2.48),counter=hold(2.04,2.54,2.62,3.18);
    const hit=ramp(2.54,2.97),fall=ramp(2.81,4.09),settle=ramp(4.09,4.94);
    const ax=-1.178+.714*step-.324*hit-.681*fall;
    const bx=.747-.312*ramp(1.81,2.54)+.22*ramp(2.89,3.88);
    a.root.position.x=ax;b.root.position.x=bx;
    const guard=[-.15,1.46,.304],back=[.165,1.24,.27];
    const punch=blend(blend(guard,[-.251,.988,.193],hold(1.63,2.19,2.61,2.97)),[-.096,1.669,.973],strike);
    const height=keys([0,.89],[.49,.72],[1.25,.858],[2.49,.856],[2.88,.97],[3.62,.584],[4.09,.189],[4.27,.233],[4.52,.174],[5,.233]);
    const pitch=.384*strike-.434*hit-1.11*fall+.356*settle;
    a.tick(t,{hip:[0,height+.036*Math.sin(t*8)*(1-hit),0],lean:pitch,mood:t<2.54?'anger':'pain',
      feet:[[-.15,.068+.134*arc(step),.296-.264*(1-step)+.448*fall],[.156,.068+.29*arc(fall),-.283+.678*fall-.197*arc(step)]],
      hands:[blend(punch,[-.452,.148,-.613],fall),blend(blend(back,[.391,1.55,.35],hit),[.29,.108,-.343],fall)]});
    const riposte=blend(back,[-.012,1.332,bx-ax-.143],counter);
    b.tick(t,{hip:[0,.878-.396*duck+.022*Math.sin(t*7),0],lean:.476*duck+.355*counter,
      feet:[[-.134,.068,.31],[.128,.068+.108*arc(ramp(1.81,2.54)),-.32]],mood:'tension',
      hands:[blend(guard,[-.246,.84,.377],duck),blend(riposte,[.209,.679,.293],duck)]});
    return {bloom:.28};
  };
}

const tests={
  retro:{genre:'horror',setup:hall,shots:[
    shot(0,[[-.045,1.63,3.71],[-.04,1.67,2.38]],[[0,1.41,-5],[.01,1.4,-6]],53),
    shot(1.74,[[.18,1.58,1.58],[.18,1.53,1.31]],[[.06,1.32,-7],[.13,1.34,-5]],39,[0,3])]},
  stick:{genre:'action',setup:roof,shots:[
    shot(0,[[1.7,1.14,6.42],[.78,1.23,5.48]],[[-.17,.98,0],[0,.94,0]],46),
    shot(.96,[[.38,1.256,3.82],[-.64,1.12,3.68]],[[.086,1.18,0],[.09,1.07,0]],46,[5,-4]),
    shot(2.18,[[-1.42,.934,4.57],[-.56,.63,5.31]],[[.021,1.18,0],[-.431,1.02,0]],48,[-5,6]),
    shot(3.21,[[.21,1.57,7.61],[-1.63,.66,6.92]],[[-.825,.84,0],[-.94,.76,0]],49,[5,0])]},
  cartoon:{genre:'comedy',setup:cafe,shots:[
    shot(0,[[-.55,.29,1.56],[-.38,.26,1.21]],[[-.14,.235,.1]],49),
    shot(.87,[[.41,1.06,4.52],[.52,.98,5.29]],[[.08,1.05,0],[.136,1.27,0]],38,[0,6]),
    shot(1.9,[[.48,1.21,5.95],[.34,1,5.63]],[[.12,1.62,0],[.1,1.47,0]],39,[5,-3]),
    shot(3.2,[[.65,.49,3.94],[.47,.96,4.11]],[[0,.858,.25],[.14,1.08,.22]],40)]},
  cinema:{genre:'thriller',setup:road,shots:[
    shot(0,[[2.6,1.43,4.46],[2.2,1.37,3.8]],[[-1.28,1,0],[-.55,1,0]],38),
    shot(1.17,[[.56,1.67,-1.34],[.51,1.63,-1.47]],[[-.39,1.56,0],[.207,1.54,0]],37),
    shot(1.9,[[1.49,1.06,6.17],[2.92,.59,5.59]],[[.05,.96,0],[1.35,.76,0]],47,[0,-6]),
    shot(3.09,[[2.87,1.67,3.73],[2.62,.853,2.43]],[[1.68,.39,0],[1.995,.63,.1]],41,[-6,0])]}
};
export function trial(style,genre=tests[style].genre){
  const test=tests[style],p=styles[style];
  return {duration:5,shots:test.shots,setup(stage){
    const grade=lighting(stage,p,genre),update=test.setup(stage.scene,p);
    return (t,b)=>({...grade,...update(t,b)});
  }};
}
