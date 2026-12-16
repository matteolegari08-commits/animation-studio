import {createResource,catalog,preloadResources} from 'cinema/library';
import {beat} from 'cinema/stage';
export function compileEpisode(spec){
 const {duration,assets,shots,dialogue=[]}=spec;
 if(!Number.isFinite(duration)||duration<1||duration>60||Math.abs(duration*30-Math.round(duration*30))>1e-6)throw Error('Duration: 1–60 seconds, multiple of 1/30');
 if(!Array.isArray(assets)||assets.length>30||!Array.isArray(shots)||!shots.length||shots[0].at!==0)throw Error('Invalid assets or shots');
 const ids=new Set();
 for(const a of assets){if(!a.id||ids.has(a.id)||!Object.hasOwn(catalog,a.type))throw Error('Invalid asset '+a.id);ids.add(a.id)}
 for(const d of dialogue){if(!ids.has(d.actor)||!Number.isFinite(d.start)||!Number.isFinite(d.end)||d.start<0||d.end<=d.start||d.end>duration||typeof d.text!=='string')throw Error('Invalid dialogue')}
 const motionActions = assets.flatMap(a => (a.actions ?? [])
   .filter(action => action.clip?.startsWith('ual-'))
   .map(action => ({asset:a, action})));
 let sample,group;
 async function preload(){
   if(motionActions.length){
     const ual = await import('cinema/ual');
     for(const {asset, action} of motionActions){
       if(asset.type!=='stickman' || !ual.motions.some(m=>m.id===action.clip))
         throw Error('Azione UAL incompatibile: '+asset.id+' / '+action.clip);
     }
     sample = ual.motionPose;
   }
   if(spec.motion||spec.contacts?.length||assets.some(a=>a.motion)){
     const {ensemble}=await import('cinema/ensemble');
     group=ensemble(spec);
   }
   await preloadResources(assets.map(a=>a.type));
 }
 return {duration,shots,preload,cues:dialogue.map(d=>[d.start,d.end,d.text]),setup({scene}){
 const roster=assets.map(a=>[a,createResource(scene,a.type,a)]);
 return t=>{const states=group?.at(t);for(const [a,r] of roster){
 const b=beat(t),pos=a.move?.length?b.keys(...a.move):a.position??[0,0,0];r.root.position.set(...pos);
 const line=dialogue.find(d=>d.actor===a.id&&t>=d.start&&t<d.end);
 if(r.act){
   const action=a.actions?.findLast(k=>k.at<=t);
   const face={mood:action?.mood??'smile',voice:line?(.35+.35*Math.abs(Math.sin(t*23))):0};
   if(states?.has(a.id)){
     const state=states.get(a.id);
     r.root.rotation.y=group.turn(a,t);
     r.pose(t,{...state,mood:face.mood,voice:line?face.voice:state.voice});
   }else if(action?.clip?.startsWith('ual-')){
     if(!sample) throw Error('Chiamare film.preload() prima delle clip UAL');
     const time=t-action.at;
     const state=sample(action.clip,time,a.style,action.loop);
     r.pose(time,{...state,mood:face.mood,voice:line?face.voice:state.voice});
   }else r.act(t,face,action?.clip??(line?'talk':'idle'));
 }
 else r.tick?.(t-(a.start??0));
 }return spec.grade??{}};
 }};
}
