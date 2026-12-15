import * as T from 'three';
export const lightingPresets={
 studio:{sky:'#292d39',ambient:'#fffbff',ground:'#d193aa',key:'#ffefe0',rim:'#66deff',power:1.92,fill:1.19,rimPower:2.1,position:[3.7,3.8,4.3]},
 day:{sky:'#a9cce9',ambient:'#d9efff',ground:'#b4a58c',key:'#fff2cf',rim:'#c4e5ff',power:3,fill:1.4,rimPower:.7,position:[-4,7,3]},
 sunset:{sky:'#d68b75',ambient:'#ffd0ad',ground:'#6b526d',key:'#ffad58',rim:'#ad9cff',power:3,fill:.8,rimPower:1.2,position:[-5,2,2]},
 night:{sky:'#10182c',ambient:'#7899cf',ground:'#303047',key:'#a5c8ff',rim:'#607fff',power:1.1,fill:.35,rimPower:1.3,position:[-3,5,-2]},
 cinema:{sky:'#25202b',ambient:'#b7a5bc',ground:'#3c3042',key:'#ffbc83',rim:'#62c8ff',power:3.2,fill:.55,rimPower:2.5,position:[-3,4,4]}
};
export function applyLighting(scene,rig,name,options={}){
 const p={...(lightingPresets[name]??lightingPresets.studio),...options};
 scene.background=new T.Color(p.sky);
 rig.key.shadow.camera.left=-12;rig.key.shadow.camera.right=12;rig.key.shadow.camera.top=12;rig.key.shadow.camera.bottom=-12;rig.key.shadow.camera.far=45;rig.key.shadow.camera.updateProjectionMatrix();rig.key.shadow.radius=3;rig.key.shadow.normalBias=.025;rig.key.shadow.bias=-.00015;rig.hemi.color.set(p.ambient);rig.hemi.groundColor.set(p.ground);rig.hemi.intensity=p.fill;
 rig.key.color.set(p.key);rig.key.intensity=p.power;rig.key.position.set(...p.position);
 rig.rim.color.set(p.rim);rig.rim.intensity=p.rimPower;
 scene.fog=p.fog>0?new T.FogExp2(p.fogColor??p.sky,p.fog):null;
}
