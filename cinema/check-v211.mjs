// Run from the repository with Node 24. Uses the Studio import map and local Three.
import fs from 'node:fs';
import {registerHooks} from 'node:module';
import assert from 'node:assert/strict';
const url=new URL('./studio.html',import.meta.url);
const html=fs.readFileSync(url,'utf8');
const map=JSON.parse(html.split('<script type="importmap">')[1].split('</script>')[0]).imports;
registerHooks({resolve(k,c,next){
 if(map[k]||k.startsWith('./episodes/'))return {url:new URL(map[k]||k,url).href,shortCircuit:true};
 return next(k,c)
}});
const {trial}=await import('cinema/trials'),{beat}=await import('cinema/stage'),{styles}=await import('cinema/profiles'),T=await import('three');
const {motionTrial}=await import('cinema/motion211');
function sample(style,modern){
  const scene=new T.Scene(),film=modern?motionTrial(style):trial(style);
  const tick=film.setup({scene,hemi:new T.HemisphereLight(),key:new T.DirectionalLight(),rim:new T.DirectionalLight(),fill:new T.PointLight()});
  const [first,other]=scene.children.filter(n=>n.isGroup);
  return t=>{
    tick(t,beat(t));scene.updateMatrixWorld(true);
    return {first,other};
  };
}
const {rigFor}=await import('cinema/ensemble');
const vec=()=>new T.Vector3(),pos=o=>o.getWorldPosition(vec());
const clamp=x=>Math.max(0,Math.min(1,x));
// Distance between two closed segments, including endpoints and parallel axes.
function gap([a,b,r],[c,d,s]){
  const u=b.clone().sub(a),v=d.clone().sub(c),w=a.clone().sub(c);
  const A=u.dot(u),B=u.dot(v),C=v.dot(v),D=u.dot(w),E=v.dot(w);
  const det=A*C-B*B;
  let m=det>1e-12?clamp((B*E-C*D)/det):0;
  const n=C?clamp((B*m+E)/C):0;
  if(A)m=clamp((B*n-D)/A);
  return w.addScaledVector(u,m).addScaledVector(v,-n).length()-r-s;
}
function geometry(root,style){
  const rig=rigFor(root),head=pos(rig.head),hip=pos(rig.body);
  const radius=styles[style].radius;
  const parts={head:[head,head,radius],body:[hip,rig.body.localToWorld(vec().set(0,.51,0)),.073]};
  const angles=[rig.body,rig.head].map(o=>o.getWorldQuaternion(new T.Quaternion()));
  const lengths=[],points=[head,hip],feet=[];
  for(const [i,l] of rig.limbs.entries()){
    const a=l.upper.localToWorld(vec().set(0,-.5,0)),b=pos(l.joint),c=pos(l.end);
    lengths.push(a.distanceTo(b),b.distanceTo(c));
    points.push(a,b,c);
    parts['upper'+i]=[a,b,.052];parts['lower'+i]=[b,c,.052];
    parts['tip'+i]=[c,c,l.leg?.066:.081];
    if(l.leg)feet.push(c);
    // Axis comparison ignores roll about a rotationally symmetric bone.
    for(const [start,end] of [[a,b],[b,c]])angles.push(end.clone().sub(start).normalize());
  }
  return {parts,angles,lengths,points,feet};
}
function clearance(person,vehicle){
  const boxes=[];
  vehicle.traverse(o=>{if(o.isMesh)boxes.push(new T.Box3().setFromObject(o,true))});
  let min=Infinity;
  person.traverse(o=>{
    if(!o.isMesh)return;
    const a=new T.Box3().setFromObject(o,true);
    for(const b of boxes)min=Math.min(min,Math.hypot(...['x','y','z'].map(k=>
      Math.max(0,b.min[k]-a.max[k],a.min[k]-b.max[k]))));
  });
  return min;
}
function audit(style,modern){
  const sim=sample(style,modern),duel=style==='stick';
  const report={},at={},samples=[],ranges=[],plants=new Map();
  function record(key,value,index,label='',min=false){
    assert(Number.isFinite(value));
    if(report[key]===undefined||(min?value<report[key]:value>report[key])){
      report[key]=value;at[key]=[index,label];
    }
  }
  const low=(k,v,i,l)=>record(k,v,i,l,true);
  function frame(t){
    const {first,other}=sim(t);
    const actors=[geometry(first,style)];
    if(duel)actors.push(geometry(other,style));
    return {actors,first,other};
  }
  for(let i=0;i<150;i++){
    const {actors,first,other}=frame(i/30);
    samples.push(actors);
    for(const [j,g] of actors.entries()){
      const prev=samples[i-1]?.[j];
      const id=k=>j+'/'+k;
      for(const [k,L] of g.lengths.entries()){
        const range=ranges[j*8+k]??=[L,L];
        range[0]=Math.min(range[0],L);range[1]=Math.max(range[1],L);
        record('boneRange',range[1]-range[0],i,id(k));
      }
      if(prev){
        g.points.forEach((v,k)=>record('step',v.distanceTo(prev.points[k]),i,id(k)));
        g.angles.forEach((v,k)=>record('angle',v.angleTo(prev.angles[k]),i,id(k)));
      }
      for(const [k,foot] of g.feet.entries()){
        if(Math.abs(foot.y-.0675)<.001){
          if(!plants.has(id(k)))plants.set(id(k),foot);
          record('drift',foot.distanceTo(plants.get(id(k))),i,id(k));
        }else plants.delete(id(k));
      }
      for(const [name,[a,b,r]] of Object.entries(g.parts))low('floor',Math.min(a.y,b.y)-r,i,id(name));
    }
    if(modern){
      for(const actor of duel?[first,other]:[first]){
        const bounds=new T.Box3().setFromObject(actor,true);
        assert(bounds.min.y>=-.001,'Mesh below ground at '+i);
      }
      for(const {parts} of actors){
        for(const limb of ['tip1','tip3','lower1','lower3'])
          for(const body of ['head','body'])assert(gap(parts[limb],parts[body])>=-.002,'Self collision '+i);
      }
    }
    const a=actors[0].parts;
    if(duel){
      const b=actors[1].parts;
      for(const [k,p] of Object.entries(a))for(const [l,q] of Object.entries(b))
        low('separation',gap(p,q),i,k+'-'+l);
      if(i>=28&&i<=53)low('evade',gap(a.tip1,b.head),i);
      if(i===76){
        record('counter',gap(b.tip3,a.head),i);
        record('torsoGap',gap(b.tip3,a.body),i);
      }
    }else if(i>=60&&i<=105)low('car',clearance(first,other),i);
  }
  for(let i=149;i>=0;i--){
    const {actors}=frame(i/30);
    assert.deepEqual(actors,samples[i],'Seek changed pose at '+i);
  }
  console.log(style,modern?'V21.1':'V21',Object.entries(report).map(([k,v])=>k+'='+v.toFixed(5)+'@'+at[k].join(':')).join(' '));
  return {report,samples};
}
// Named support windows are independent of measured ankle height. A floating
// foot cannot make this check pass by simply leaving the detection band.
function planted(samples,actor,leg,...windows){
  for(const [a,b] of windows){
    const ref=samples[a][actor].feet[leg];
    for(let i=a;i<=b;i++){
      const now=samples[i][actor].feet[leg];
      assert(Math.abs(now.y-.0675)<1e-6&&ref.distanceTo(now)<1e-6,'Lost stance '+i);
    }
  }
}
function verify(style){
  audit(style,false);
  const {report:r,samples:s}=audit(style,true);
  assert(r.boneRange<1e-9);
  assert(r.drift<.0011);
  assert(r.floor>-.001);
  assert(r.step<.2 && r.angle<.45,'Discontinuity between frames');
  if(style==='stick'){
    planted(s,0,0,[0,18],[31,88],[102,114],[138,149]);
    planted(s,0,1,[0,28],[42,79],[89,104],[138,149]);
    planted(s,1,0,[0,48],[62,101],[116,149]);
    planted(s,1,1,[0,149]);
    assert(r.evade>.075&&Math.abs(r.counter)<.002&&r.separation>-.002);
    const head=i=>s[i][0].parts.head[0],hip=i=>s[i][0].points[1];
    assert(gap(s[75][1].parts.tip3,s[75][0].parts.head)>.03);
    assert(head(76).x>=head(75).x && head(79).x<head(76).x-.15);
    assert(hip(76).y>.82 && hip(95).y>.65 && hip(120).y<.24);
    // Sample the space between video frames during both exchanges.
    const sim=sample(style,true);
    for(let i=100;i<=344;i++){
      const {first,other}=sim(i/120);
      const a=geometry(first,style).parts,b=geometry(other,style).parts;
      for(const k of Object.keys(a))for(const l of Object.keys(b))
        assert(gap(a[k],b[l])>-.009,'Contact penetration '+i+' '+k+' '+l);
    }
  }else{
    planted(s,0,0,[0,16],[33,58]);
    planted(s,0,1,[17,32],[49,65]);
    assert(r.car>0 && r.car<.1);
    assert(s[74][0].feet.every(v=>v.y>.18));
    assert(s[93][0].parts.tip1[0].y<.096);
    assert(s[102][0].points[1].y<.2);
  }
}
verify('stick');
verify('cinema');
