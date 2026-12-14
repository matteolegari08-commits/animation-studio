import * as T from 'three';
import { V, group, link, cyl, ball, matte, torus, box, fabric, batch, mesh, rng } from 'core/kit';
import { face } from './face.js?v=40';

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
function hairstyle(head, style) {
  const kind=style.hair ?? 'none';
  if(kind==='none')return;
  const g=group(head), m=matte(style.hairColor ?? '#493023',{roughness:.8});
  const tuft=(x,y,z,a,b,c,tilt=0)=>{const o=ball(g,m,x,y,z,a,b,c,24);o.rotation.z=tilt;return o};
  // A spherical scalp cap, with a higher hairline at the front.
  const capGeo=new T.SphereGeometry(.482,40,20,0,Math.PI*2,0,1.12);
  mesh(g,capGeo,m);
  tuft(0,.15,-.20,.43,.33,.29);
  if(kind==='fringe'){for(let i=0;i<5;i++)tuft((i-2)*.14,.32-.025*Math.abs(i-2),.32,.12,.19,.15,-.25);}
  if(kind==='curly'){for(let j=0;j<3;j++){const theta=.28+j*.39;const n= j===0?5:10;for(let i=0;i<n;i++){const a=i*2*Math.PI/n+j*.4;tuft(.43*Math.sin(theta)*Math.sin(a),.43*Math.cos(theta),.43*Math.sin(theta)*Math.cos(a),.145,.145,.145)}}}
  if(kind==='part'){for(const sign of [-1,1]){tuft(sign*.20,.40,.12,.23,.15,.34,sign*.35);tuft(sign*.25,.27,.32,.15,.23,.15,sign*.55)}}
  if(kind==='messy'){for(let i=0;i<7;i++){const a=i*2*Math.PI/7;tuft(.26*Math.sin(a),.43+.05*Math.sin(i*3),.26*Math.cos(a),.105,.22,.11,.45*Math.sin(a))}tuft(0,.51,0,.12,.22,.12,-.25)}
  if(kind==='slick'){for(let i=0;i<5;i++){const o=tuft((i-2)*.15,.42,.02,.105,.13,.40);o.rotation.x=-.24}}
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
  root.scale.setScalar(scale);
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
  const pom = style.hat === false ? null : hat(head, cap, accent, random);
  const thickness = style.thickness ?? 1;
  const headSize = style.headSize ?? 1;
  head.scale.setScalar(headSize);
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
  function limb(sign, arm) {
    const r = (arm ? 0.048 : 0.056) * thickness;
    const upper = cyl(root, body, 0, 0, 0, r, 1),
      lower = cyl(root, body, 0, 0, 0, r, 1),
      joint = ball(root, body, 0, 0, 0, r);
    const end = group(root);
    if (arm) {
      sockets[sign > 0 ? 'right' : 'left'] = end;
      ball(end, body, 0, 0, 0, 0.094, 0.104, 0.082);
      ball(end, body, -sign * 0.068, 0.025, 0.023, 0.043, 0.063, 0.044).rotation.z = sign * 0.55;
    } else {
      ball(end, body, 0, -0.018, 0.046, 0.109, 0.089, 0.176);
      ball(end, style.sole ?? 0xffe6bc, 0, -0.069, 0.046, 0.108, 0.032, 0.17);
      end.rotation.y = sign * 0.21;
    }
    return (a, b, bend) => {
      const axis = b.clone().sub(a).normalize(),
        pole = V(...bend);
      pole.addScaledVector(axis, -pole.dot(axis)).normalize();
      const half = a.distanceTo(b) * 0.5,
        L = arm ? 0.377 : 0.425;
      joint.position
        .lerpVectors(a, b, 0.5)
        .addScaledVector(pole, Math.sqrt(Math.max(0.0005, L * L - half * half)));
      link(upper, a, joint.position);
      link(lower, joint.position, b);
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
    const hip = V(sway * 0.28, 0.89 + bob * 0.6, 0),
      shoulder = V(sway, 1.338 + bob, 0);
    link(spine, hip, shoulder);
    chest.position.copy(shoulder);
    chest.rotation.z = -sway;
    head.position.set(sway, 1.925 + bob + (headSize - 1) * 0.47, 0.016);
    link(neck, shoulder.clone().add(V(0,-0.025,0)), head.position.clone().add(V(0,-0.40 * headSize,0)));
    head.rotation.set(pitch, yaw, tilt, 'YXZ');
    if (pom) pom.rotation.z = 0.3 * Math.sin(t * 5) + tilt;
    tail.rotation.z = -0.28 - wind * 0.97 + 0.07 * Math.sin(t * 7);
    tail.rotation.x = -0.2;
    [-1, 1].forEach((sign, i) => {
      const palm = V(...(state.hands?.[i] ?? [sign * 0.36, 0.76 + bob, 0.09]));
      arms[i](shoulder.clone().add(V(sign * 0.06, 0, 0)), palm, [sign, -1, -0.28]);
      legs[i](hip, V(...(state.feet?.[i] ?? [sign * 0.215, 0.128, 0])), [sign * 0.4, 0, 1]);
    });
    draw(mood, t, look, blink, voice);
  }
  return { root, head, sockets, pose };
}
