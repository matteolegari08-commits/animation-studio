// SOS abissale • 30 fps. All transforms are functions of absolute time.
import * as T from 'three';
import {V,put,ball,mesh,matte,rng,lit} from 'core/kit';
import {compileEpisode} from 'cinema/episode-api';
import {createResource} from 'cinema/library';
import {halo} from 'cinema/abyss';
const {sin,cos,PI}=Math;
const duration=25;
const shot=(at,eye,aim,fov,roll=0,blur=6)=>({at,eye,aim,fov,roll,blur});
const shots=[
  shot(0,[[-1.59,.78,4.08],[-1.2,.43,4.24],[-.32,.19,4.95]],[[-.91,.54,1.9],[-.78,.14,1.81]],[51,46],[9,-4]),
  shot(1.86,[[-.1,.37,5.8],[.9,.97,5.2]],[[-.3,-.17,1],[-.21,-.24,.82]],50,[-3,5]),
  shot(2.8,[[-.12,.14,3.59],[.19,.25,3.46]],[[-.72,.05,1.95],[-.6,.01,1.78]],51,[4,-5],8),
  shot(4.23,[[.19,.22,1.99],[.94,.39,1.9]],[[.72,-.09,0],[.73,-.12,0]],[37,32],[-8,2],11),
  shot(5.57,[[-.27,1.56,4.7],[-.35,1.05,4.61]],[[-.08,-.32,.88],[-.09,-.34,.84]],54,[6,-5]),
  shot(7.23,[[1.25,-.32,1.78],[.22,.11,1.37]],[[.72,-.08,0],[.66,-.13,0]],[39,34],[2,9],10),
  shot(8.57,[[.5,.04,3.31],[1.68,.27,2.52]],[[-.77,-.15,1.56],[-.73,-.15,1.45]],48,[-6,3]),
  shot(10.27,[[-2.8,.49,2.78],[-2.02,.16,2.79]],[[-.89,-.14,1.42],[-.98,-.19,1.4]],43,[7,-3]),
  shot(11.87,[[.03,.96,4.5],[.09,.29,3.86]],[[-.06,-.29,.57],[.11,-.28,.45]],[57,54],[2,-4]),
  shot(14.2,[[.41,-.49,3.35],[.25,.04,3.5]],[[.13,-.1,.41],[.09,.3,.44]],[50,54],[-5,6]),
  shot(15.79,[[1.79,1.3,1.65],[1.73,1.4,1.48]],[[-.26,.08,.56],[-.22,.1,.47]],44,[-5,0],9),
  shot(17.5,[[0,.96,4.12],[0,.54,6.21]],[ [0,.5,-1.34],[0,.03,-1.03]],[46,49],[0,2],2),
  shot(18.87,[[-.34,.05,2.56],[.05,.08,2.89]],[[-.3,-.057,.47],[-.26,-.1,.72]],50,[-6,5],9),
  shot(19.6,[[.22,.24,7.23],[-.23,.29,6.98]],[ [0,-.08,.32],[.04,-.04,.02]],51,[-4,3],3),
  shot(21.3,[[.13,.37,5.5],[.43,.05,4.83]],[ [0,-.04,-1.59],[.12,.05,-1.6]],[52,50],[3,-2],3),
  shot(23.05,[[-.24,.31,5.82],[0,.45,6.44]],[ [0,.48,-1.2],[0,.45,-1.24]],[52,49],[-3,0],3)
];
const cues=[
  [.11,.96,'A tremila metri',1],[.96,1.87,'di profondità,',1],[1.87,2.76,'Pip captò',0],[2.76,4.12,'un S.O.S.',1],
  [4.33,5.49,'Tre lampi corti.',2],[5.65,7.03,'Tre lunghi.',1],[7.18,8.48,'E altri tre corti.',3],
  [8.64,9.42,'C’era qualcuno',1],[9.42,10.06,'laggiù!',0],[10.29,11.02,'Pip spense',1],[11.02,11.85,'i motori…',1],
  [11.92,12.95,'e si lasciò scivolare',3],[12.95,14,'verso la luce.',2],
  [14.27,14.81,'Ma la luce',2],[14.81,15.64,'si spostò.',1],[15.81,17.33,'E il fondale…',2],[17.52,18.64,'aprì gli occhi.',2],
  [20.68,21.46,'È così che Pip',3],[21.46,22.03,'scoprì che',0],[22.03,23.24,'anche i pesci abissali',3],
  [23.24,23.91,'conoscono il',0],[23.91,24.88,'codice Morse.',1]
].map(([a,b,c,d])=>[a,b,c,d,.718,a>15.7?'#ffc654':'#61f9e3']);
const landscape=compileEpisode({duration,shots,assets:[
  {id:'sand',type:'terrain-hills',position:[0,-3.04,-2],size:23,resolution:160,height:.13,material:'stone',color:'#143359'},
  ...[[-2.95,-2.14,1.3,1.16],[2.91,-2.08,.84,1.2],[-2,-2.34,-3,1.44],[2.23,-2.56,-3.77,1.42],[-1.3,-2.64,-.2,.72],[1.31,-2.62,-.3,.57]].map(([x,y,z,scale],i)=>({id:'c'+i,type:'reef-v1',position:[x,y,z],seed:15+i,color:i%3===0?0xfa476a:0xbf37ae,scale}))
]});
function water(scene){
  const r=rng(387);
  const sky=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{clock:{value:0}},
    vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 v; uniform float clock;
    void main(){
      vec3 d=normalize(v);
      float u=d.x*7.+d.y*2.7;
      float c=.5+.5*sin(u+sin(u*2.7+clock*.45)+clock*.22);
      float rays=c*c*(.6+.4*sin(11.*u+.6*clock));
      float brightness=pow(clamp(.42+d.y*.66,0.,1.),2.);
      gl_FragColor=vec4(vec3(.002,.009,.034)+brightness*vec3(.001,.26,.38)*(.48+rays*.85),1.);
    }`});
  const dome=mesh(scene,new T.SphereGeometry(39,32,20),sky);dome.castShadow=false;dome.renderOrder=-5;
  for(let i=0;i<36;i++){
    const s=i%2?1:-1,z=-4-r()*13;
    const a=mesh(scene,new T.DodecahedronGeometry(1,0),matte(0x102343),s*(3.3+r()*8),-3.54,z);
    a.scale.set(.6+r()*1.7,1+r()*7,.78+r());a.rotation.z=s*(-.1+r()*.4);
  }
  const geo=new T.BufferGeometry(),dots=[];
  for(let i=0;i<2300;i++)dots.push(r()*16-8,r()*14-7,r()*15-10);
  geo.setAttribute('position',new T.Float32BufferAttribute(dots,3));
  const dust=put(scene,new T.Points(geo,new T.PointsMaterial({color:0x75eeff,transparent:true,opacity:.48,size:.014,depthWrite:false,blending:T.AdditiveBlending})));
  const drops=[];
  const bubble=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:'varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 n;void main(){vec3 v=normalize(n);float b=pow(1.-abs(v.z),2.)+.82*pow(max(0.,dot(v,vec3(-.44,.65,.62))),50.);
      gl_FragColor=vec4(.42,.88,1.,b);}`});
  for(let i=0;i<100;i++){
    const wake=i>61;
    drops.push([ball(scene,bubble,0,0,0,.014+.051*r(),undefined,undefined,12),r(),r(),r(),wake]);
  }
  return (t,b)=>{
    sky.uniforms.clock.value=t;dust.position.set(.23*sin(t*.71),t*.09,0);
    for(const [a,q,u,v,wake] of drops){
      const f=(t*(.09+.13*v)+q)%1;
      if(wake){
        const d=(t-19.64-q*.92);
        a.visible=d>0&&d<1.46;
        a.position.set((u-.5)*(1.2+d)+.19*sin(t*9+v*5),d*(.8+v)-.5,.7+q*4+d);
      }else a.position.set((u-.5)*8+.13*sin(f*12+v*5),f*9-4.5,v*6-3.5);
    }
  };
}
function setup(stage){
  const {scene,key,fill,hemi,rim}=stage;
  scene.fog=new T.FogExp2(0x06324b,.065);
  key.castShadow=false;key.color.set(0xffe6ce);key.intensity=2.2;
  rim.color.set(0x39daff);rim.intensity=3.35;rim.position.set(1,4,-3);
  hemi.color.set(0x9eefff);hemi.groundColor.set(0x9a5dc2);hemi.intensity=1.09;
  fill.color.set(0x29ffe4);fill.distance=4.8;
  put(scene,new T.PointLight(0xff358a,5,6),-2,-1.7,1);
  put(scene,new T.PointLight(0x37d4ff,6,6),2.6,-1.64,.8);
  const seabed=landscape.setup(stage),current=water(scene);
  // Override the grassy vertex palette of the AI Production hill mesh.
  scene.traverse(m=>{
    if(!m.material?.vertexColors || !m.geometry.attributes.color)return;
    const pos=m.geometry.attributes.position,colors=m.geometry.attributes.color;
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i),z=pos.getZ(i);
      const wave=sin(x*4.3+z*1.6+cos(z*2))+cos(4*z+sin(x*2.7));
      const occlusion=1-.78*Math.exp(-((Math.abs(x)-1.4)**2+(z+.2)**2)/.58);
      const k=occlusion*(.32+.17*sin(3*x+z+sin(x+z*2))+.1*cos(2*z-3*x)+.09*sin(14*x+z*3)+.29*Math.exp(-12*wave*wave));
      colors.setXYZ(i,.009+k*.036,.018+k*.11,.056+k*.19);
    }
    colors.needsUpdate=true;
  });
  const rand=rng(754),pebble=matte(0x244565,{roughness:.72});
  const gravel=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),pebble,390);
  const dummy=new T.Object3D();
  for(let i=0;i<390;i++){
    const s=.025+rand()**3*.17;
    dummy.position.set(rand()*11-5.5,-3.04,rand()*8-5.5);
    dummy.rotation.set(0,rand()*6,rand()*.45);dummy.scale.set(s*1.35,s*.65,s);
    dummy.updateMatrix();gravel.setMatrixAt(i,dummy.matrix);
  }
  scene.add(gravel);
  const pip=createResource(scene,'probe-pip-v1'),fish=createResource(scene,'angler-v1'),orb=createResource(scene,'lure-v1');
  const cord=Array.from({length:34},()=>ball(scene,matte(0x216884),0,0,0,.033,.1,.033,10));
  const fogLight=halo(scene,0x0ccbe6,4,0,.5,-5);
  const flash=halo(scene,0x1afedb,2.4);
  return (t,b)=>{
    const {keys,ramp,pulse,hold}=b;
    seabed(t);current(t,b);
    const reveal=ramp(15.85,17.58),shock=ramp(17.58,17.86),snap=pulse(20.87,.49);
    const pos=keys([0,[-.93,.56,1.96]],[1.84,[-.79,.16,1.78]],[3.46,[-.74,.07,1.65]],
      [8.52,[-.79,.05,1.54]],[9.6,[-.78,.13,1.54]],[10.78,[-.8,-.01,1.38]],
      [14.13,[-.32,-.16,.5]],[15.77,[-.26,.084,.5]],[17.78,[-.24,.07,.45]],
      [18.38,[-.26,-.33,1.02]],[18.91,[-.27,-.036,.49]],[19.63,[-.16,-.05,.82]]);
    const escape=Math.max(0,t-19.53);
    pip.root.visible=t<20.74;
    pip.root.position.set(pos[0]+.04*sin(3*t)+.16*escape+1.23*ramp(20.13,20.66),pos[1]+.051*sin(3.83*t)+.77*escape*escape,pos[2]+5.6*escape*escape);
    pip.root.rotation.order='YXZ';
    pip.root.rotation.set(.072*sin(t*3)+.19*hold(9.86,10.48,11.3,12.77)-.72*hold(14.55,15.55,16.9,17.63)-.15*ramp(19.55,20.18),
      keys([0,-.27],[1.67,.22],[1.86,.19],[2.43,.59],[3.67,.37],[5.3,1.13],[7.34,1.63],[8.92,.8],[9.91,1.19],[10.34,2.3],[11.79,2.22],[13.88,1.96],[15.57,1.19],[17.47,1.16],[17.96,2.8],[18.84,.13],[19.49,-.13],[19.92,.03]),
      .09*sin(t*3.1)+.26*pulse(2.19,.67)-.34*pulse(14.42,.84)+.51*pulse(18.14,.72)+.37*sin(11*t)*ramp(19.53,20.12));
    pip.tick(t,{look:keys([0,-.46],[.92,-.31],[1.08,.46],[2.2,.51],[2.36,.98],[3.4,.43],[8.52,.68],[9.6,.15],[16,.75],[18.89,0]),
      blink:Math.max(...[.84,2.27,3.8,8.96,9.82,13.69,16.38,19.37].map(a=>pulse(a,.19))),
      up:.75*hold(14.47,15,17.4,18.33)-.28*sin(t*3),
      alarm:.64*hold(2.25,2.46,3.84,4.36)+.81*hold(14.66,15.1,17.48,17.7)+shock,
      spin:Math.min(t,10.51)*25+25*(.29-.29*(1-ramp(10.49,11.12))**2)+escape*31,bank:sin(4*t)*.26+.94*shock});
    const power=.04+.96*Math.max(...[.24,.52,.8,4.41,4.68,4.95,7.37,7.64,7.91,23.98,24.25,24.52].map(a=>hold(a,a+.044,a+.124,a+.18)),
      ...[5.62,6.12,6.62].map(a=>hold(a,a+.04,a+.351,a+.42)),.68*hold(1.42,1.82,3.72,4.16),(.67+.19*sin(t*4))*hold(8.27,8.63,23.45,23.86));
    const bulb=keys([0,[.72,-.06,0]],[11.92,[.72,-.06,0]],[14.68,[.62,-.09,.07]],[15.48,[.27,1.08,0]],[17.54,[.07,1.78,-.75]],[19.6,[0,1.97,-.85]],[21,[.36,1.85,-.17]],[23.69,[.18,1.47,-.37]],[25,[.02,1.33,-.19]]);
    orb.root.position.set(bulb[0]+.047*sin(t*4),bulb[1]+.052*sin(t*3),bulb[2]);orb.tick(t,power);
    fill.position.copy(orb.root.position);fill.intensity=.24+2.25*power;
    fogLight.material.opacity=.29*(1-reveal);
    flash.position.copy(fill.position);flash.position.z+=.24;flash.material.opacity=power*.12;
    fish.root.visible=t>15.68;
    fish.root.position.set(.085*sin(t*3),.08*sin(4*t)-.19*snap,-17+14.28*reveal+1.39*ramp(19.67,21.03)-.66*ramp(21.3,22.94));
    fish.root.rotation.z=.046*sin(t*2.7)-.119*hold(22,22.97,24.4,25);
    fish.tick(t,{open:ramp(17.52,17.82),look:keys([0,-.34],[20.33,.23],[21.5,.9],[21.96,-.95],[22.56,0]),wink:hold(23.56,23.73,23.98,24.21),
      bite:keys([0,.06],[17.94,.08],[18.73,.79],[19.59,.66],[20.78,1],[21,.01],[21.21,.24],[21.64,.04],[23.07,.2],[24.02,.08]),blink:pulse(21,.29)});
    const end=fill.position.clone();end.y+=.14;
    const start=fish.root.position.clone().add(V(0,1.64,-1.13));
    const stem=new T.CubicBezierCurve3(start,start.clone().add(V(2.28,1.65,.42)),end.clone().add(V(.35,1.39,-.42)),end);
    cord.forEach((m,i)=>{
      m.visible=t>=17.46;
      if(!m.visible)return;
      const a=stem.getPoint(i/34),c=stem.getPoint((i+1)/34);
      m.position.lerpVectors(a,c,.5);m.quaternion.setFromUnitVectors(V(0,1,0),c.clone().sub(a).normalize());
      m.scale.y=a.distanceTo(c)*.95;
    });
    scene.fog.density=.064+.11*hold(15.47,16.33,17.43,18.16)-.035*ramp(17.59,18.77);
    return {heat:.29,bloom:.31,exposure:.86-.26*hold(15.36,16.28,17.48,17.77)+.28*pulse(17.58,.44),sat:1.075,vig:.53};
  };
}
export default {duration,shots,cues,setup};
