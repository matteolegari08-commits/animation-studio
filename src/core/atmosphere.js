import * as T from 'three';
export function createAtmosphere(kind,options={}){
 const count=Math.min(2500,Math.max(1,options.count??600)),size=options.size??20,height=options.height??10,wind=options.wind??0;
 const root=new T.Group(),p=new Float32Array(count*3),v=new Float32Array(count);
 for(let i=0;i<count;i++){p[i*3]=(Math.random()-.5)*size;p[i*3+1]=Math.random()*height;p[i*3+2]=(Math.random()-.5)*size;v[i]=.6+Math.random()*.8}
 const rain=kind==='rain',geo=new T.BufferGeometry(),positions=rain?new Float32Array(count*6):p;
 geo.setAttribute('position',new T.BufferAttribute(positions,3));
 const mat=rain?new T.LineBasicMaterial({color:0xb8d7ef,transparent:true,opacity:.48}):new T.PointsMaterial({color:kind==='dust'?0xeac58b:0xffffff,size:kind==='snow'?.065:.035,transparent:true,opacity:.75,depthWrite:false});
 const mesh=rain?new T.LineSegments(geo,mat):new T.Points(geo,mat);mesh.frustumCulled=false;root.add(mesh);
 function update(dt){for(let i=0;i<count;i++){let j=i*3;p[j]+=wind*dt;p[j+1]-=(rain?9:kind==='snow'?.7:.15)*v[i]*dt;p[j+2]+=Math.sin(i)*dt*.2;if(p[j+1]<0)p[j+1]+=height;if(p[j]>size/2)p[j]-=size;if(p[j]<-size/2)p[j]+=size;if(rain){let k=i*6;positions.set([p[j],p[j+1],p[j+2],p[j]-wind*.035,p[j+1]+.32,p[j+2]],k)}}geo.attributes.position.needsUpdate=true}
 update(0);return {root,update,dispose(){geo.dispose();mat.dispose()}};
}