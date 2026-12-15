import {createResource,catalog,preloadResources} from 'cinema/library';
import {beat} from 'cinema/stage';
export function compileEpisode(spec){
 const {duration,assets,shots,dialogue=[]}=spec;
 if(!Number.isFinite(duration)||duration<1||duration>60||Math.abs(duration*30-Math.round(duration*30))>1e-6)throw Error('Duration: 1–60 seconds, multiple of 1/30');
 if(!Array.isArray(assets)||assets.length>30||!Array.isArray(shots)||!shots.length||shots[0].at!==0)throw Error('Invalid assets or shots');
 const ids=new Set();
 for(const a of assets){if(!a.id||ids.has(a.id)||!Object.hasOwn(catalog,a.type))throw Error('Invalid asset '+a.id);ids.add(a.id)}
 for(const d of dialogue){if(!ids.has(d.actor)||!Number.isFinite(d.start)||!Number.isFinite(d.end)||d.start<0||d.end<=d.start||d.end>duration||typeof d.text!=='string')throw Error('Invalid dialogue')}
 return {duration,shots,preload:()=>preloadResources(assets.map(a=>a.type)),cues:dialogue.map(d=>[d.start,d.end,d.text]),setup({scene}){
 const roster=assets.map(a=>[a,createResource(scene,a.type,a)]);
 return t=>{for(const [a,r] of roster){
 const b=beat(t),pos=a.move?.length?b.keys(...a.move):a.position??[0,0,0];r.root.position.set(...pos);
 const line=dialogue.find(d=>d.actor===a.id&&t>=d.start&&t<d.end);
 if(r.act){const clip=a.actions?.findLast(k=>k.at<=t);r.act(t,{mood:clip?.mood??'smile',voice:line?(.35+.35*Math.abs(Math.sin(t*23))):0},clip?.clip??(line?'talk':'idle'))}
 else r.tick?.(t-(a.start??0));
 }return spec.grade??{}};
 }};
}
