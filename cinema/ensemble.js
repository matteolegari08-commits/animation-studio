import * as T from 'three';
import {V,put,ball,box,cyl,group,link,matte,lit,torus,mix} from 'core/kit';
import {styles} from 'cinema/profiles';

// Eye aperture, brow rotation, mouth opening, head pitch and shoulder lift.
export const acting={
  neutral:[1,0,.045,0,0], fear:[1.38,.35,.32,-.12,.065],
  surprise:[1.52,.1,.51,-.19,.04], pain:[.14,-.38,.19,.3,.03],
  anger:[.69,-.45,.09,.14,.02], joy:[.78,.09,.25,-.06,0],
  tension:[.86,-.2,.06,.08,.04]
};
export function actor(parent,{style='cinema',color=0x345570,skin=0xc37d5a}={}){
  const p=styles[style], stick=style==='stick', toon=style==='cartoon', retro=style==='retro';
  const root=group(parent), body=group(root), head=group(body);
  const surface=c=>matte(c,{roughness:p.rough,flatShading:retro});
  const coat=surface(color), dark=surface(0x191927), hair=surface(0x261a21);
  const flesh=surface(skin), white=surface(0xfffaf0), pants=stick?coat:dark;
  const {width:w,chest:h,radius:r,limb:l,sides:n}=p;
  const oval=(a,m,x,y,z,b,c=b,d=b)=>ball(a,m,x,y,z,b,c,d,n);
  const trunk=cyl(body,coat,0,h*.5,0,stick?.061:w*.79,h,stick?.064:w*1.1,n);
  trunk.scale.z=stick?1:.66;
  oval(body,pants,0,0,0,stick?.09:w*.84,.107,stick?.08:.123);
  oval(body,coat,0,h-.039,0,stick?.16:w*1.18,.102,stick?.065:.148);
  cyl(body,stick?coat:flesh,0,h+.067,0,.07,.2);
  head.position.y=h+r*1.12+(toon?.023:.089);
  head.scale.setScalar(r);
  oval(head,stick?coat:flesh,0,0,0,1,stick||toon?1:1.21,.96);
  const eyes=[];
  if(!stick){
    oval(head,hair,0,.53,-.19,1.052,toon?.66:.83,.98);
    for(let i=-3;i<=3;i++)
      oval(head,hair,i*.239,.78-.33*Math.abs(i/3)+.07*Math.sin(i*4),.48-.035*i*i,.31,.33,.31);
    oval(head,flesh,0,-.106,.94,.13,.15,.17);
    if(!toon){
      oval(head,hair,0,-.71,.19,.78,.56,.63);
      oval(head,flesh,0,-.54,.48,.68,.54,.42);
      cyl(body,coat,0,h+.017,0,.145,.12,.17,n);
      box(body,dark,0,h*.48,.139,.016,h,.016);
    }else{
      box(body,white,0,.267,.138,.17,.41,.044,.02);
      box(body,white,0,.007,.16,.32,.29,.035,.01);
      for(const s of [-1,1]) oval(body,0xb92b44,s*.066,h-.049,.177,.081,.055,.036);
      for(let i=0;i<3;i++)oval(body,dark,0,.21+i*.075,.168,.014);
    }
  }else torus(body,lit(0xfff0cc),0,h+.052,0,.093,.018).rotation.x=Math.PI/2;
  for(const s of [-1,1]){
    if(!stick)oval(head,flesh,s*.97,-.07,0,.16,.235,.135);
    const socket=group(head,s*.392,.075,.876);
    socket.rotation.y=s*.38;
    const eye=group(socket);
    if(stick)oval(eye,lit(0xfff8e0),0,0,.044,.094,.24,.046);
    else{
      oval(eye,white,0,0,0,toon?.298:.238,toon?.36:.119,.095);
      oval(eye,dark,0,0,.085,toon?.142:.087,toon?.21:.105,.047);
      oval(eye,lit(0xffffff),-.025,.042,.131,.026);
    }
    const brow=box(socket,hair,0,.32,.05,.51,.084,.093,.035);
    brow.visible=!stick;
    eyes.push({eye,brow,s});
  }
  const mouth=oval(head,0x431929,0,-.442,.884,.23,.09,.064);
  mouth.visible=!stick;
  const limbs=[];
  for(const s of [-1,1])for(const leg of [true,false]){
    const radius=l*(leg&&!stick?1.26:1), fabric=leg?pants:coat;
    const bone=(a,b)=>cyl(root,fabric,0,0,0,a*radius,1,b*radius,n);
    const end=group(root);
    if(leg)box(end,stick?coat:dark,0,0,.052,radius*1.96,.135,.29,.06);
    else oval(end,stick?coat:toon?white:flesh,0,0,0,.081,.09,.082);
    limbs.push({s,leg,end,upper:bone(1,stick?1:1.16),lower:bone(stick?1:.74,1),joint:oval(root,fabric,0,0,0,radius*1.05)});
  }
  // Targets are actor-local. Solve each two-link chain from the transformed torso.
  function tick(t,{hip=[0,p.hip,0],roll=0,lean=0,yaw=0,nod=0,mood='neutral',amount=1,feet,hands,blink=0}={}){
    const [open,tilt,gap,pitch,lift]=acting[mood].map((x,i)=>mix(acting.neutral[i],x,amount));
    body.position.set(...hip);
    body.rotation.set(lean,0,roll);
    body.updateMatrix();
    head.rotation.set(pitch+nod,yaw,-roll*.32);
    for(const {eye,brow,s} of eyes){
      eye.scale.y=Math.max(.035,open*(1-blink));
      brow.position.y=(toon?.46:.27)+.24*(open-1);
      brow.rotation.z=-s*tilt;
    }
    mouth.scale.y=gap*(toon?.76:.59);
    mouth.scale.x=mood==="joy"?.34:.2;
    for(const {s,leg,end,upper,lower,joint} of limbs){
      const a=V(s*w*(leg?.51:1),leg?0:h+lift,0).applyMatrix4(body.matrix);
      const b=end.position.fromArray((leg?feet:hands)?.[s<0?0:1]??(leg?[s*.155,.068,0]:[s*(w+.07),p.hip-.019,.11]));
      const dir=b.clone().sub(a),len=dir.length();
      dir.normalize();
      const pole=leg?V(s*.24,0,1):V(s*.54,-.74,-.69);
      pole.addScaledVector(dir,-pole.dot(dir)).normalize();
      const reach=leg?p.hip-.055:toon?.55:.61;
      const mid=joint.position.lerpVectors(a,b,.5).addScaledVector(pole,.5*Math.sqrt(Math.max(0,reach**2-len**2)));
      link(upper,a,mid);
      link(lower,mid,b);
    }
  }
  tick(0);
  return {root,head,tick,limbs};
}

// Alternating stance and swing. Each foot stays planted during its stance.
export function stride(seconds,step,period,p){
  const phase=seconds/period,dist=step*phase;
  return {dist,bob:.026*p.bounce*Math.sin(Math.PI*phase)**2,feet:[0,1].map(i=>{
    const a=phase+i,u=a%2;
    const swing=Math.max(0,u-1);
    return [(i?1:-1)*.142,.068+.12*Math.sin(Math.PI*swing),step*(.5-u+2*swing*swing*(3-2*swing))];
  })};
}

// Integrate a trapezoidal speed curve, including short triangular sprints.
export function run(t,p,{duration=2,speed=3,accel=.4,brake=.55}={}){
  if(Math.min(duration,speed,accel,brake)<=0)throw RangeError('Positive motion parameters required');
  const scale=Math.min(1,duration/(accel+brake));
  const a=accel*scale,b=brake*scale,u=T.MathUtils.clamp(t,0,duration);
  const v=speed*scale,slow=Math.max(0,u-duration+b);
  const dist=v*(u<a?u*u/(2*a):u-a/2-slow*slow/(2*b));
  const weight=Math.min(1,u/a,(duration-u)/b);
  const gait=stride(dist/v,.67,.67/v,p);
  return {dist,lean:.29*weight-.14*slow/b*weight,
    hip:[0,p.hip+gait.bob*weight*2,0],
    feet:gait.feet.map(([x,y,z])=>[x,.068+(y-.068)*weight*1.6,z*weight]),
    hands:[-1,1].map(s=>[s*(p.width+.047),p.hip+.16,.17+s*.37*weight*Math.cos(dist*Math.PI/.67)])};
}
