import * as T from 'three';
export const shots={wide:{distance:9,y:1.4,fov:45},medium:{distance:5.8,y:1.35,fov:38},close:{distance:2.5,y:1.85,fov:30},detail:{distance:1.35,y:1.95,fov:25}};
export function cameraPose(a,b,t){const u=T.MathUtils.smoothstep(T.MathUtils.clamp(t,0,1),0,1);return Object.fromEntries(Object.keys(a).map(k=>[k,T.MathUtils.lerp(a[k],b[k],u)]))}
