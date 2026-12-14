export const clips={idle:{label:'Riposo',duration:3},walk:{label:'Camminata',duration:1.2},run:{label:'Corsa',duration:.72},jump:{label:'Salto',duration:1.15},gesture:{label:'Gesticolazione',duration:3},talk:{label:'Parlato',duration:2.4}};
export function sampleAnimation(name,t,style={}){
 const duration=clips[name]?.duration??3,p=Math.max(0,Math.min(1,t/duration)),a=p*Math.PI*2;
 const w=style.shoulders??1,l=style.armLength??1,hy=1.338-.578*l;
 const hands=[[-.36*w,hy,.09],[.36*w,hy,.09]],feet=[[-.215,.128,0],[.215,.128,0]];
 const s={mood:style.mood??'smile',look:style.look??0,hands,feet,bob:0,sway:0,blink:Math.max(0,1-Math.abs(p-.72)*35)};
 if(name==='idle'){s.bob=.018*Math.sin(a);s.sway=.022*Math.sin(a);s.tilt=.025*Math.sin(a);}
 if(name==='walk'||name==='run'){
 const run=name==='run',stride=run?.43:.27,lift=run?.23:.12;
 s.bob=(run?.075:.025)*(1-Math.cos(2*a));s.pitch=run?.15:.04;s.sway=.025*Math.sin(a);
 for(let i=0;i<2;i++){const q=a+i*Math.PI,sign=i?1:-1;feet[i]=[sign*.16,.128+lift*Math.max(0,Math.cos(q)),stride*Math.sin(q)];hands[i]=[sign*.32*w,hy+s.bob+(run?.16:.045)*Math.abs(Math.sin(q)),.09-stride*Math.sin(q)];}
 }
 if(name==='jump'){const air=Math.max(0,Math.min(1,(p-.18)/.64)),h=Math.sin(Math.PI*air);s.y=.55*h;s.bob=-.12*Math.sin(Math.PI*Math.min(1,p/.18))*(p<.18?1:0)-.12*Math.sin(Math.PI*Math.max(0,(p-.82)/.18))*(p>.82?1:0);for(let i=0;i<2;i++){const sign=i?1:-1;hands[i]=[sign*(.36+.19*h)*w,hy+.65*h,.09];feet[i][1]+=.08*h;}}
 if(name==='gesture'||name==='talk'){s.bob=.015*Math.sin(a*2);s.tilt=.045*Math.sin(a);for(let i=0;i<2;i++){const sign=i?1:-1,q=a+i*1.7;hands[i]=[sign*(.38+.10*Math.sin(q))*w,hy+.22+.17*Math.sin(q),.24+.12*Math.cos(q)];}if(name==='talk')s.voice=.18+.65*Math.abs(Math.sin(a*5)*Math.cos(a*2));}
 return s;
}

 // Public pose API: deterministic, composable and independent of the viewer.
 const mix=(a,b,t)=>a+(b-a)*t;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 export function blendPoses(a,b,weight){
 const w=clamp(weight,0,1),out={...a,...b};
 for(const k of ['x','y','z','bob','sway','yaw','pitch','tilt','wind','look','blink','voice'])out[k]=mix(a[k]??0,b[k]??0,w);
 for(const k of ['hands','feet'])if(a[k]&&b[k])out[k]=a[k].map((p,i)=>p.map((v,j)=>mix(v,b[k][i][j],w)));
 out.mood=w<.5?a.mood:b.mood;return out;
 }
 export function dynamicPose(name,t,style={},options={}){
 const intensity=clamp(options.intensity??1,0,2),amplitude=clamp(options.amplitude??1,0,2),natural=clamp(options.natural??.35,0,1);
 const d=clips[name]?.duration??3,phase=clamp(t,0,d);
 const base=sampleAnimation(name,phase,style),rest=sampleAnimation('idle',0,style);
 const s=blendPoses(rest,base,Math.min(1,intensity));
 for(const k of ['bob','sway','y','pitch','tilt'])s[k]=(s[k]??0)*Math.max(1,intensity)*amplitude;
 for(const k of ['hands','feet'])s[k]=s[k].map((p,i)=>p.map((v,j)=>rest[k][i][j]+(v-rest[k][i][j])*amplitude*Math.max(1,intensity)));
 const seed=options.seed??0,clock=options.clock??t;
 s.tilt+=natural*.035*Math.sin(clock*2.7+seed)+(options.headTilt??0);
 s.yaw=natural*.05*Math.sin(clock*1.9+seed)+(options.headYaw??0);
 s.bob+=natural*.009*Math.sin(clock*4.1+seed);
 if(options.gesture||options.talk){
 const overlay=options.talk?'talk':'gesture',od=clips[overlay].duration;
 const g=sampleAnimation(overlay,((clock%od)+od)%od,style),w=clamp(options.gestureWeight??.65,0,1);
 s.hands=s.hands.map((p,i)=>p.map((v,j)=>mix(v,g.hands[i][j],w)));
 if(options.talk)s.voice=g.voice;
 }
 if(Number.isFinite(options.voice))s.voice=clamp(options.voice,0,1);
 if(options.mood)s.mood=options.mood;
 // Episode-specific overrides can supply exact pose channels or a callback.
 const custom=typeof options.override==='function'?options.override(s,t):options.override;
 return custom?{...s,...custom}:s;
 }
