import * as T from 'three';
import data from 'cinema/ual-data';

export const motions = Object.freeze(Object.entries(data).map(([id, {name, frames, loop}]) =>
  Object.freeze({id, name, frames, duration:(frames-1)/30, loop})));
const cache = new Map();
const stride = 17 * 3;
function decode(id) {
  if (!Object.hasOwn(data,id)) throw Error('Clip UAL sconosciuta: ' + id);
  if (!cache.has(id)) {
    const bytes = Uint8Array.from(atob(data[id].samples), c=>c.charCodeAt(0));
    if (bytes.length !== data[id].frames*stride*2) throw Error('Dati UAL incompleti');
    const view = new DataView(bytes.buffer);
    cache.set(id, Float32Array.from({length:bytes.length/2}, (_,i)=>view.getInt16(i*2,true)/10000));
  }
  return cache.get(id);
}
export function sampleMotion(id, seconds, style={}, loop=data[id]?.loop) {
  if (!Number.isFinite(seconds)) throw Error('Tempo UAL non valido');
  const raw = decode(id), last = data[id].frames-1;
  const t = Math.max(0, seconds)*30;
  const f = loop ? t%last : Math.min(t,last);
  const a = Math.floor(f);
  // Close the sub-centimetre seam found in four source locomotion loops.
  const b = data[id].loop && loop && a+1===last ? 0 : Math.min(a+1,last);
  function point(index) {
    const i = index*3;
    return new T.Vector3().fromArray(raw,a*stride+i)
      .lerp(new T.Vector3().fromArray(raw,b*stride+i),f-a);
  }
  function rotation(i) {
    const x = point(i).normalize(), z = x.clone().cross(point(i+1)).normalize();
    return new T.Quaternion().setFromRotationMatrix(
      new T.Matrix4().makeBasis(x,z.clone().cross(x),z));
  }
  const swimming = id.startsWith('ual-swim-');
  const hip = point(0);
  const shoulder = point(1).add(point(4)).multiplyScalar(.5);
  const chest = shoulder.clone().sub(hip).setLength(.448).add(hip);
  const body = rotation(15), head = rotation(13);
  const arms=[], legs=[];
  for (const sign of [-1,1]) {
    const i = sign<0 ? 1 : 4, k = sign<0 ? 7 : 10;
    const start = new T.Vector3(sign*.105*(style.shoulders??1),0,0).applyQuaternion(body).add(chest);
    const length = .365*(style.armLength??1);
    const elbow = point(i+1).sub(point(i)).setLength(length).add(start);
    const hand = point(i+2).sub(point(i+1)).setLength(length).add(elbow);
    arms.push({start,elbow,hand});
    const knee = point(k), ankle = point(k+1), toe = point(k+2).sub(ankle);
    const yaw = Math.atan2(toe.x,toe.z);
    const pitch = T.MathUtils.clamp(Math.asin(T.MathUtils.clamp(-toe.normalize().y,-1,1))-.48,-.65,1.15);
    if (!swimming) ankle.y = Math.max(ankle.y,.107+.15*Math.max(0,Math.sin(pitch)));
    legs.push({knee,ankle,yaw,pitch});
  }
  return {hip,chest,body,head,arms,legs,swimming};
}

export function motionPose(id, seconds, style, loop) {
  const phase = seconds % 3.2;
  const blink = Math.max(0,1-Math.abs(phase-1.82)/.085);
  const voice = id.includes('-talking-') ? .38+.24*Math.sin(19*seconds)+.1*Math.sin(31*seconds) : 0;
  return {joints:sampleMotion(id,seconds,style,loop),blink,voice};
}
