import * as T from 'three'
import {group,ball,matte} from 'core/kit'
export function matchBall(parent,{radius=.16}={}){
 const root=group(parent),black=matte(0x102032)
 ball(root,matte(0xfff7dc),0,0,0,radius,radius,radius,40)
 const ico=new T.IcosahedronGeometry(1,0).attributes.position,seen=new Set()
 for(let i=0;i<ico.count;i++){
  const v=new T.Vector3().fromBufferAttribute(ico,i),id=v.toArray().join()
  if(seen.has(id))continue
  seen.add(id)
  const geo=new T.CircleGeometry(radius*.32,5,Math.PI/2);geo.attributes.position.setZ(0,radius*.035);const patch=new T.Mesh(geo,black)
  patch.position.copy(v).multiplyScalar(radius*.963)
  patch.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),v)
  root.add(patch)
 }
 return {root}
}
