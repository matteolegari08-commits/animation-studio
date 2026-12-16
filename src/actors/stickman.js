import * as T from 'three';
import { V, group, link, cyl, ball, matte, torus, box, fabric, batch, mesh, rng } from 'core/kit';
import { face } from './face.js?v=42';

function hat(head, color, trim, rand) {
  const shell = group(head, 0, 0.24, 0),
    knit = fabric(color),
    stripe = fabric(trim);
  shell.rotation.z = -0.09;
  ball(shell, knit, 0, 0.095, 0, 0.494, 0.34, 0.494, 48);
  cyl(shell, knit, 0, 0.039, 0, 0.507, 0.169, 0.489, 64);
  for (let i = 0; i < 84; i++) {
    const a = (i / 84) * Math.PI * 2;
    ball(shell, knit, 0.495 * Math.sin(a), 0.045, 0.495 * Math.cos(a), 0.022, 0.094, 0.022, 10);
  }
  for (let y of [-0.033, 0.125])
    torus(shell, knit, 0, y, 0, y < 0 ? 0.496 : 0.483, 0.026).rotation.x = Math.PI / 2;
  const pom = group(shell, -0.07, 0.51, 0);
  ball(pom, stripe, 0, 0, 0, 0.145);
  for (let i = 0; i < 90; i++) {
    const a = rand() * 6.28,
      z = rand() * 2 - 1,
      r = 0.129 * Math.sqrt(1 - z * z);
    ball(pom, stripe, r * Math.sin(a), z * 0.127, r * Math.cos(a), 0.029, 0.03, 0.029, 8);
  }
  const badge = group(shell, 0, 0.046, 0);
  badge.rotation.y = 0.34;
  box(badge, 0x331937, 0, 0, 0.514, 0.169, 0.154, 0.023, 0.02);
  torus(badge, 0xffcb53, 0, 0, 0.532, 0.031, 0.009);
  for (let i = 0; i < 8; i++) {
    let a = (i * Math.PI) / 4;
    ball(badge, 0xffdb70, 0.054 * Math.cos(a), 0.054 * Math.sin(a), 0.533, 0.006, 0.006, 0.006, 8);
  }
  batch(shell);
  batch(pom);
  return pom;
}
function hairstyle(head,style){
 const kind=style.hair??'none';if(kind==='none')return;
 const g=group(head), color=new T.Color(style.hairColor??'#493023'), m=matte(color,{roughness:.65}), highlight=matte(color.clone().multiplyScalar(1.13),{roughness:.7});
 const long=['long','bob','waves','ponytail','bun'].includes(kind);
 // Continuous scalp with a curved hairline: short above the eyes, longer at sides and back.
 const pos=[],idx=[],N=64,M=24;
 for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,front=Math.max(0,Math.cos(a)),limit=(long?2.15:1.75)-(long?1.12:.72)*Math.pow(front,3),t=.001+(limit-.001)*j/M,r=.487+.008*Math.sin(a*9)*Math.sin(t);pos.push(r*Math.sin(t)*Math.sin(a),r*Math.cos(t),r*Math.sin(t)*Math.cos(a));}
 for(let j=0;j<M;j++)for(let i=0;i<N;i++){const k=j*(N+1)+i;idx.push(k,k+1,k+N+1,k+1,k+N+2,k+N+1)}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();const scalp=mesh(g,geo,m);scalp.material.side=T.DoubleSide;
 if(['fringe','messy','curly','part'].includes(kind))scalp.visible=false;
 function lock(points,width,depth=width*.65,mat=m){
 const curve=new T.CatmullRomCurve3(points.map(p=>V(...p)));const p=[],ix=[],n=24,k=12;
 for(let j=0;j<=n;j++){const t=j/n,c=curve.getPoint(t),d=curve.getTangent(t).normalize(),u=new T.Vector3(0,0,1).cross(d).normalize();if(u.lengthSq()<.01)u.set(1,0,0);const v=d.clone().cross(u).normalize(),w=Math.max(.035,Math.sin(Math.PI*(.12+.88*t))**.55);
 for(let i=0;i<=k;i++){const a=i/k*Math.PI*2,q=c.clone().addScaledVector(u,Math.cos(a)*width*w).addScaledVector(v,Math.sin(a)*depth*w);p.push(q.x,q.y,q.z)}}
 for(let j=0;j<n;j++)for(let i=0;i<k;i++){const a=j*(k+1)+i;ix.push(a,a+1,a+k+1,a+1,a+k+2,a+k+1)}
 const h=new T.BufferGeometry();h.setAttribute('position',new T.Float32BufferAttribute(p,3));h.setIndex(ix);h.computeVertexNormals();mesh(g,h,mat);
 }
 if(kind==='curly'){for(let j=0;j<4;j++){const t=.18+j*.33,n=5+j*4;for(let i=0;i<n;i++){const a=i/n*6.283+j*.4;ball(g,m,.45*Math.sin(t)*Math.sin(a),.45*Math.cos(t),.45*Math.sin(t)*Math.cos(a),.105,.105,.105,18)}}}
 else if(kind==='fringe'||kind==='messy'||kind==='slick'){for(let i=0;i<7;i++){const x=(i-3)*.105,y=.48-.10*Math.abs(i-3)/3;lock([[x,y,-.17],[x+.035,y+.055,.07],[x+.055,y-.03,.29],[x+(kind==='messy'?.13:.07),kind==='slick'?y-.04:.25,.43]],.083,.055,i%3===0?highlight:m)}}
 else {for(const sign of [-1,1]){for(let i=0;i<5;i++){const z=.34-i*.15;const length=kind==='long'||kind==='waves'?.76:kind==='bob'?.38:.13;lock([[sign*.025,.49,z*.6],[sign*.32,.40,z],[sign*.48,.06,z*.8],[sign*(kind==='waves'?.55:.40),-length,z-.08]],.11,.085,i%3===0?highlight:m)}}}
 if(kind==='ponytail')lock([[0,.32,-.43],[0,.25,-.63],[.05,-.10,-.69],[.09,-.68,-.54]],.20,.17);
 if(kind==='bun')ball(g,m,0,.40,-.42,.23,.22,.23,32);
}
export function stickman(parent, style = {}) {
  const {
    skin = '#ffefd7',
    ink = '#161328',
    cap = '#ff4821',
    accent = '#ffc036',
    scarf = '#ed3021',
    scale = 1,
  } = style;
  const root = group(parent);
  root.scale.set(scale,scale*(style.height??1),scale);
  const body = matte(ink, { roughness: 0.48 }),
    knit = fabric(scarf),
    gold = fabric(accent),
    random = rng(43);
  const head = group(root),
    chest = group(root),
    sockets = { head, chest };
  ball(head, matte(skin), 0, 0, 0, 0.47, 0.47, 0.47, 64);
  const draw = face(head, 0.47, style);
  if (style.hat === false) hairstyle(head, style);
  if(style.glasses!=='none'&&style.glasses){
 const gm=matte('#252331');
 const bar=(a,b,r=.015)=>{const o=cyl(head,gm,0,0,0,r,1);link(o,V(...a),V(...b))};
 for(const sign of [-1,1]){
 const ring=torus(head,gm,sign*.19,.015,.455,.132,.018);ring.scale.y=.94;
 if(style.glasses==='sun')ball(head,gm,sign*.19,.015,.455,.128,.12,.026);
 bar([sign*.32,.035,.455],[sign*.46,.035,.30]);
 bar([sign*.46,.035,.30],[sign*.48,.035,-.09]);
 bar([sign*.48,.035,-.09],[sign*.46,-.045,-.20]);
 }
 bar([-.06,.04,.455],[0,.075,.48]);bar([0,.075,.48],[.06,.04,.455]);
 }
  if(style.earrings)for(const sign of [-1,1]){const e=torus(head,0xe8bc56,sign*.46,-.15,0,.065,.012);e.rotation.y=sign*.65}
  const pom = style.hat === false ? null : hat(head, cap, accent, random);
  const thickness = style.thickness ?? 1;
  const headSize = style.headSize ?? 1;
  const shape=style.headShape??'round';
  const shapeY=shape==='oval'?1.12:shape==='long'?1.24:shape==='wide'?.88:1;
  head.scale.set(headSize*(shape==='wide'?1.15:1),headSize*shapeY,headSize);
  const spine = cyl(root, body, 0, 0, 0, 0.085 * thickness, 1, 0.091 * thickness);
  const neck = cyl(root, body, 0, 0, 0, 0.065 * thickness, 1);
  neck.visible = style.showNeck === true;
  const scarfGroup = group(chest);
  scarfGroup.visible = style.showScarf !== false;
  const belt = torus(scarfGroup, knit, 0, 0.08, 0, 0.178, 0.082);
  belt.rotation.x = 1.48;
  torus(scarfGroup, knit, 0, 0.016, 0, 0.172, 0.07).rotation.x = 1.68;
  const tail = group(scarfGroup, -0.148, 0.06, 0.12);
  box(tail, knit, 0, -0.224, 0, 0.145, 0.49, 0.063, 0.029);
  for (let y of [-0.37, -0.414]) box(tail, gold, 0, y, 0, 0.147, 0.023, 0.065, 0.01);
  for (let i = 0; i < 6; i++) cyl(tail, knit, -0.06 + i * 0.024, -0.48, 0, 0.009, 0.074);
  const top=style.top??'none',bottom=style.bottom??'none';
  const topMat=matte(style.topColor??'#416a9e'), bottomMat=matte(style.bottomColor??'#343b50'), shoeMat=style.customShoes?matte(style.shoeColor??'#ffffff'):body;
  if(top!=='none'){
    ball(chest,topMat,0,-.22,0,.22*(style.shoulders??1),.29,.135,32);
    if(top==='hoodie'){torus(chest,topMat,0,.025,-.09,.15,.055).rotation.x=.9;box(chest,topMat,0,-.32,.12,.19,.09,.04,.025)}
    if(top==='jacket'){box(chest,matte('#e7e7e7'),0,-.22,.136,.025,.40,.018,.006)}
  }
  const skirt=bottom==='skirt'?cyl(root,bottomMat,0,0,0,.27,.34,.15,40):null;
  function limb(sign, arm) {
    const r = (arm ? 0.048 : 0.056) * thickness;
    const upper = cyl(root, body, 0, 0, 0, r, 1),
      lower = cyl(root, body, 0, 0, 0, r, 1),
      joint = ball(root, body, 0, 0, 0, r);
    const end = group(root);
    const sleeve=arm&&top!=='none'?cyl(root,topMat,0,0,0,r+.045,1):null;
    const sleeveLower=arm&&['hoodie','jacket'].includes(top)?cyl(root,topMat,0,0,0,r+.032,1):null;
    const trouserUpper=!arm&&bottom==='pants'?cyl(root,bottomMat,0,0,0,r+.045,1):null;
    const trouserLower=!arm&&bottom==='pants'?cyl(root,bottomMat,0,0,0,r+.035,1):null;
    if (arm) {
      sockets[sign > 0 ? 'right' : 'left'] = end;
      ball(end, body, 0, 0, 0, 0.094, 0.104, 0.082);
      ball(end, body, -sign * 0.068, 0.025, 0.023, 0.043, 0.063, 0.044).rotation.z = sign * 0.55;
    } else {
      ball(end, shoeMat, 0, -0.018, 0.046, 0.109, 0.089, 0.176);
      ball(end, style.sole ?? 0xffe6bc, 0, -0.069, 0.046, 0.108, 0.032, 0.17);
      end.rotation.y = sign * 0.21;
    }
    return (a, b, bend, pivot, foot) => {
      const axis = b.clone().sub(a).normalize(),
        pole = V(...bend);
      pole.addScaledVector(axis, -pole.dot(axis)).normalize();
      const half = a.distanceTo(b) * 0.5,
        L = arm ? 0.377*(style.armLength??1) : 0.425;
      joint.position
        .lerpVectors(a, b, 0.5)
        .addScaledVector(pole, Math.sqrt(Math.max(0.0005, L * L - half * half)));
      if (pivot) joint.position.copy(pivot);
      if (!arm) end.rotation.set(foot?.pitch ?? 0, foot?.yaw ?? sign*.21, 0, foot ? 'YXZ' : 'XYZ');
      link(upper, a, joint.position);
      link(lower, joint.position, b);
      if(sleeve)link(sleeve,a,top==='shirt'?a.clone().lerp(joint.position,.58):joint.position);
      if(sleeveLower)link(sleeveLower,joint.position,b.clone().lerp(joint.position,.13));
      if(trouserUpper)link(trouserUpper,a,joint.position);
      if(trouserLower)link(trouserLower,joint.position,b);
      end.position.copy(b);
    };
  }
  const arms = [limb(-1, true), limb(1, true)],
    legs = [limb(-1, false), limb(1, false)];
  function pose(t, state = {}) {
    const {
      x = 0,
      y = 0,
      z = 0,
      sway = 0,
      bob = 0,
      yaw = 0,
      pitch = 0,
      tilt = 0,
      wind = 0,
      mood = 'smile',
      look = 0,
      blink = 0,
      voice = 0,
    } = state;
    root.position.set(x, y, z);
    // Optional rig-local joints. Legacy poses retain the IK path.
    const motion = state.joints;
    const hip = motion?.hip ?? V(sway * 0.28, 0.89 + bob * 0.6, 0),
      shoulder = motion?.chest ?? V(sway, 1.338 + bob, 0);
    link(spine, hip, shoulder);
    if(skirt)skirt.position.copy(hip).add(V(0,-.12,0));
    chest.position.copy(shoulder);
    if (motion) chest.quaternion.copy(motion.body);
    else chest.rotation.set(0,0,-sway);
    head.position.set(sway, 1.925 + bob + (headSize * shapeY - 1) * 0.47, 0.016);
    if (motion) {
      head.position.set(0,.587+(headSize*shapeY-1)*.47,.016)
        .applyQuaternion(motion.body.clone().slerp(motion.head,.65)).add(shoulder);
      head.quaternion.copy(motion.head);
      if (!motion.swimming) {
        // Keep the head above the stage during low poses and rolls.
        const up = V(0,1,0).applyQuaternion(head.quaternion.clone().invert());
        const radius = .47 * up.clone().multiply(head.scale).length();
        const hatClearance = pom ? Math.max(0,-up.y)*.45*headSize : 0;
        root.position.y += Math.max(0,radius+hatClearance-head.position.y);
      }
    }
    link(neck, shoulder.clone().add(V(0,-0.025,0)), head.position.clone().add(V(0,-0.40 * headSize * shapeY,0)));
    if (!motion) head.rotation.set(pitch, yaw, tilt, 'YXZ');
    if (pom) pom.rotation.z = 0.3 * Math.sin(t * 5) + tilt;
    tail.rotation.z = -0.28 - wind * 0.97 + 0.07 * Math.sin(t * 7);
    tail.rotation.x = -0.2;
    [-1, 1].forEach((sign, i) => {
      if (motion) {
        const arm = motion.arms[i], leg = motion.legs[i];
        // Keep the enlarged character head clear of the wrist. The source
        // mannequin has a much smaller head than the studio characters.
        const delta = arm.hand.clone().sub(head.position);
        const limit = headSize * .47 * Math.max(1,shapeY) + .09;
        const palm = delta.length() < limit
          ? delta.setLength(limit).add(head.position) : arm.hand;
        arms[i](arm.start,palm,[sign,-1,0],arm.elbow);
        legs[i](hip,leg.ankle,[0,0,1],leg.knee,leg);
        return;
      }
      const palm = V(...(state.hands?.[i] ?? [sign * 0.36 * (style.shoulders??1), 1.338 - .578*(style.armLength??1) + bob, 0.09]));
      arms[i](shoulder.clone().add(V(sign * 0.06 * (style.shoulders??1), 0, 0)), palm, [sign, -1, -0.28]);
      legs[i](hip, V(...(state.feet?.[i] ?? [sign * 0.215, 0.128, 0])), [sign * 0.4, 0, 1]);
    });
    draw(mood, t, look, blink, voice);
  }
  return { root, head, sockets, pose };
}
