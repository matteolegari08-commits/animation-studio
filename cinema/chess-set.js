import * as T from 'three';
import {group,mesh,matte,box,cyl,ball,torus,batch} from 'core/kit';
const files='abcdefgh',back='rnbqkbnr',pitch=.137
export function square(id){return [(files.indexOf(id[0])-3.5)*pitch,(4.5-Number(id[1]))*pitch]}
export function chessSet(parent,options={}){
 const root=group(parent),board=group(root),figures=[],pieces=[]
 const ebony=matte(0x354251,{roughness:.38}),ivory=matte(0xffe6bc,{roughness:.42}),trim=matte(0xc89351),light=matte(0xdac6a0),dark=matte(0x45736b)
 box(board,0x542f20,0,-.041,0,1.173,.073,1.173,.016)
 box(board,trim,0,-.011,0,1.116,.01,1.116)
 for(let row=0;row<8;row++)for(let f=0;f<8;f++)box(board,(row+f)%2?light:dark,(f-3.5)*pitch,-.005,(3.5-row)*pitch,pitch,.01,pitch)
 batch(board)
 const heights={p:.146,r:.177,n:.192,b:.204,q:.228,k:.252}
 for(let color of [0,1])for(let kind of 'prnbqk'){
  const g=group(root),m=color?ebony:ivory,h=heights[kind],s=kind==='p'?.84:1
  const y=kind==='n'?.072:h-.065
  const profile=[[0,0],[.049,0],[.052,.008],[.05,.019],[.043,.022],[.044,.03],[.033,.035],[.023,y*.65],[.018,y-.012],[.035,y-.004],[.035,y],[0,y]]
  mesh(g,new T.LatheGeometry(profile.map(([r,a])=>new T.Vector2(r*s,a)),24),m)
  if(kind==='p')ball(g,m,0,h-.033,0,.033)
  if(kind==='r'){
   cyl(g,m,0,y+.021,0,.038,.045,.043)
   for(let j=0;j<6;j++)box(g,m,.033*Math.cos(j*1.047),h-.011,.033*Math.sin(j*1.047),.021,.024,.021).rotation.y=-j*1.047
  }
  if(kind==='n'){
   ball(g,m,0,.108,-.011,.032,.066,.038).rotation.x=.23
   ball(g,m,0,.148,.014,.028,.027,.053).rotation.x=.42
   for(let d of [-1,1])cyl(g,m,d*.013,.175,-.012,.011,.036,.001)
   g.rotation.y=color?Math.PI:0
  }
  if(kind==='b'){ball(g,m,0,y+.026,0,.03,.045,.03);ball(g,trim,0,h+.009,0,.01)}
  if(kind==='q'){cyl(g,m,0,y+.021,0,.027,.044,.045);ball(g,m,0,h-.022,0,.026);ball(g,trim,0,h,0,.011)}
  if(kind==='k'){ball(g,m,0,y+.009,0,.033,.024,.033);box(g,trim,0,h-.011,0,.015,.056,.014);box(g,trim,0,h-.006,0,.043,.013,.014)}
  figures.push({g,color,kind})
 }
 for(let color of [0,1])for(let row of [0,1])for(let f=0;f<8;f++){
  const kind=row?'p':back[f],id=files[f]+(color?8-row:1+row)
  const g=figures.find(x=>x.kind===kind&&x.color===color).g.clone()
  root.add(g);let [x,z]=square(id);g.position.set(x,0,z);pieces.push({id,g,kind,color,height:heights[kind]})
 }
 for(let o of figures)root.remove(o.g)
 function position(moves=[]){
  let map=Object.fromEntries(pieces.map(p=>[p.id,p]))
  for(let move of moves){let from=move.slice(0,2),to=move.slice(2)
   if(!map[from]||map[to])throw Error('Expected non-capture '+move)
   map[to]=map[from];delete map[from]
  }
  for(let [sq,p] of Object.entries(map)){let [x,z]=square(sq);p.g.position.set(x,0,z)}
  return map
 }
 if(options.size)root.scale.setScalar(options.size/1.173)
 return {root,pieces,position}
}
