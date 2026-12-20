import * as T from 'three'
import {group,box,ball,line,torus,cyl,matte,lit,plane,tex,halo,batch,ease,mix,rng} from 'core/kit'
import {chessSet,square} from 'cinema/chess-set'
const rand=rng(411),wood=matte(0x633f31),brass=matte(0xb78a52,{metalness:.4}),ink=matte(0x18202d),jade=matte(0x244743),glow=lit(0xffdc9e,1.55)
const top=1.038
const shot=(at,eye,end,aim,to=aim,blur=1.4)=>({at,eye:[eye,end],aim:[aim,to],blur,ease:.25})
const shots=[
 shot(0,[7.94,2.64,1.52],[7.38,2.17,.79],[0,1.32,0],[0,1.34,0]),
 shot(1.33,[1.92,1.71,.41],[.84,1.38,.29],[0,1.11,0],[.057,1.14,-.11],2.7),
 shot(2.68,[1.12,1.85,-1.92],[.56,1.64,-1.46],[0,1.62,1],[0,1.6,1],2.1),
 shot(4.21,[-1.46,2.52,.62],[-1.27,1.82,.35],[0,1.2,-.12],[.08,1.14,-.05]),
 shot(5.78,[0,4.59,.001],[0,4.76,.001],[0,1,0],[0,1,0],.25),
 shot(8.17,[-1.49,2.57,-2.36],[-1.06,2.27,-1.99],[0,1.37,.68],[0,1.36,.71]),
 shot(10.02,[-1.63,2.26,.24],[-1.23,1.77,.04],[0,1.15,.17],[0,1.17,.1]),
 shot(11.76,[-2.25,1.62,.45],[-2.05,1.52,.18],[-.54,1.14,0],[-.55,1.073,0],1.7),
 shot(13.23,[.65,2.55,-.33],[.77,2.2,-.03],[.16,1.11,.16],[.13,1.1,.12]),
 shot(15.72,[7.64,2.45,-1.04],[6.28,1.95,-.35],[0,1.36,0]),
 shot(18.57,[-1.36,1.63,-1.83],[-.74,1.88,-1.97],[0,1.6,1],[0,1.69,1]),
 shot(19.37,[.85,1.93,-2.04],[.61,1.82,-1.93],[0,1.54,1],[0,1.68,1]),
 shot(20.64,[2.45,1.58,-2.14],[2,1.91,-2.43],[0,1.54,1],[0,1.75,1.32]),
 shot(22.69,[.3,1.99,6.85],[0,2.47,8.36],[0,2.26,-1],[0,2.36,-1],.46)]
function room(scene){
 const shell=group(scene),shelves=group(scene),club=group(scene),event=group(scene),gate=group(scene)
 box(shell,ink,0,-.08,0,18,.16,18)
 for(let k=0;k<4;k++){
  const w=group(shell);w.rotation.y=k*1.571
  box(w,0x243b42,0,2.8,-7,14,6,.12)
  for(let j=-7;j<=7;j++){
   box(w,wood,j,1.15,-6.84,.045,2.3,.07)
   box(w,brass,j,2.31,-6.84,.999,.046,.09)
   if(j%3===0){box(w,glow,j,2.85,-6.75,.12,.65,.16);halo(w,0xffb560,j,2.86,-6.6,1.83,.42)}
  }
  batch(w);w.scale.z=1.6
 }
 const spines=[0x496163,0xa3794d,0x783c36,0x314962,0x927c65].map(c=>matte(c))
 for(let i of [-1,1])for(let j=0;j<7;j++){
  box(shelves,wood,0,.4+j*.48,i*4.15,6,.055,.49)
  for(let n=0;n<45;n++){let h=.25+rand()*.16;box(shelves,spines[rand()*5|0],(n-22)*.13,.43+j*.48+h/2,i*4.15,.117,h,.31)}
 }
 batch(shelves)
 for(let x of [-3.6,0,3.6])for(let z of [-3.64,0,3.64]){
  if(!x&&!z)continue
  box(club,wood,x,.94,z,1.91,.132,1.16);cyl(club,ink,x,.44,z,.108,.9)
  for(let d of [-1,1]){
   box(club,jade,x,.55,z+d,.66,.15,.61);box(club,jade,x,.83,z+1.23*d,.66,.76,.14)
   for(let a of [-1,1])box(club,ink,x+a*.22,.25,z+d,.06,.5,.5)
  }
  box(event,glow,x,3.73,z,1.72,.054,.35)
 }
 for(let i=-5;i<=5;i++){
  box(event,i%2?jade:ink,i,2.36,-5,.96,4.68,.17)
  box(event,brass,i+.48,2.36,-4.88,.028,4.68,.043)
  box(event,glow,i+.48,2.37,4.72,.022,4.7,.04)
 }
 for(let s of [-1,1]){
  box(gate,brass,s*1.94,2,-3.22,.13,4.45,.14)
  box(gate,glow,s*1.83,2,-3.17,.028,4.32,.06)
 }
 const title=tex(1536,344,(c,W,H)=>{c.fillStyle='#112024';c.fillRect(0,0,W,H);c.font='900 222px "Liberation Sans",Arial';c.fillStyle='#ffda91';c.textAlign='center';c.textBaseline='middle';c.fillText('GM NORMS',W/2,H/2,1420)})
 plane(gate,new T.MeshBasicMaterial({map:title}),0,3.47,-3.15,3.41,.78)
 batch(club);batch(event)
 return t=>{shelves.visible=t<10.02;club.visible=t>=10.02&&t<22.69;event.visible=t>=15.72&&t<22.69;gate.visible=t>=22.69;gate.position.y=.53*(1-ease(22.69,23.61,t))}
}
function props(scene){
 cyl(scene,wood,0,.457,0,.139,.914)
 box(scene,wood,0,.908,0,1.96,.104,1.39,.026)
 box(scene,brass,0,.887,0,1.969,.014,1.397,.006)
 const seats=[-1,1].map(s=>{
  const seat=group(scene,0,0,s*1.03)
  box(seat,jade,0,.523,0,.79,.142,.65,.052)
  box(seat,jade,0,.886,s*.315,.79,.84,.114,.064)
  for(const x of [-.29,.29])box(seat,wood,x,.227,0,.046,.454,.54)
  return seat
 })
 const clock=group(scene,-.78,.961,0)
 box(clock,ink,0,.113,0,.235,.226,.572,.043)
 const buttons=[]
 for(let d of [-1,1]){
  buttons.push(cyl(clock,brass,0,.245,d*.125,.079,.049))
  cyl(clock,0xf3dfbd,-.118,.113,d*.132,.099,.009,.099,48).rotation.z=1.571
  for(let j=0;j<12;j++)ball(clock,ink,-.124,.113+.083*Math.cos(j*.524),d*.132+.083*Math.sin(j*.524),.005)
  line(clock,ink,[-.127,.113,d*.132],[-.127,.149,d*.132+.044],.006)
  const hand=group(clock,-.129,.113,d*.132)
  box(hand,0xa72922,0,.036,0,.004,.081,.006);buttons.at(-1).userData.hand=hand
 }
 const study=group(scene,0,.972,.27)
 for(let i=0;i<3;i++){
  const book=group(study,.61,.038+i*.086,-.14);book.rotation.y=i*.21
  box(book,i===1?jade:wood,0,0,0,.43,.084,.54,.009)
  box(book,0xf2dfa8,0,0,.014,.417,.057,.52)
 }
 for(let d of [-1,1]){
  let page=group(study,d*.22,.043,0);page.rotation.z=d*.122
  box(page,wood,0,-.013,0,.44,.049,.65)
  box(page,0xf9edd2,0,.021,0,.43,.057,.627)
  if(d===1){
   for(let j=0;j<8;j++)for(let f=0;f<8;f++){
    let x=(f-3.5)*.045,z=(j-3.5)*.045
    box(page,(j+f)%2?jade:0xe9d2a1,x,.052,z,.045,.002,.045)
    if((j<2||j>=6)&&!(j===1&&f===3)||j===3&&f===3)cyl(page,j>=6?ink:0xffffff,x,.055,z,.014,.003)
   }
  }else for(let j=0;j<10;j++)box(page,ink,0,.051,-.229+j*.045,.32-.064*(j%3),.002,.007)
 }
 return {study,seats,clock,buttons}
}
const games=[
 [0,'f2f3',[[5.26,'e7e5']]],
 [5.78,'f2f3 e7e5 g2g4',[[6.42,'d8h4']]],
 [6.82,'f2f4 e7e6 g2g4 d8h4',[]],
 [7.46,'g2g4 e7e5 f2f3 d8h4',[]],
 [8.17,'',[]],
 [10.02,'',[[10.95,'e2e4'],[12.57,'e7e5'],[14.96,'g1f3'],[16.81,'b8c6'],[18.56,'f1b5'],[19.99,'a7a6']]]]
function setup({scene,key,rim,hemi,fill,player}){
 const setRoom=room(scene),{study,seats,clock,buttons}=props(scene),board=chessSet(scene)
 board.root.position.y=top
 const check=group(scene)
 for(let sq of ['h4','g3','f2','e1']){
  let [x,z]=square(sq);box(check,lit(0xff9827,1.42),x,top+.001,z,.133,.001,.133)
 }
 const actors=[0,1].map(i=>player(scene,{hat:false,skin:i?'#d7c3a9':'#f6e5ce',top:i?'jacket':'hoodie',topColor:i?'#4c646b':'#b56b38',bottom:'pants',bottomColor:'#222a37',sole:'#463e38',ink:'#15202b',eyeSize:i?.79:.88,headSize:.94,showScarf:false,showNeck:true,armLength:1.28}))
 for(let d of [-1,1]){
  torus(actors[1].head,ink,d*.156,.014,.444,.133,.012).rotation.y=d*.32
  line(actors[1].head,ink,[d*.28,.016,.39],[d*.465,.04,0],.011)
 }
 line(actors[1].head,ink,[-.035,.015,.481],[.035,.015,.481],.011)
 key.position.set(-2.15,4.52,1.16);key.intensity=2.58;rim.intensity=2.44;fill.intensity=1.21;hemi.intensity=1.46
 return (t,{ramp,pulse})=>{
  const k=shots.findLastIndex(s=>s.at<=t),studyTime=k===5,stand=ramp(20.64,21.69),late=ramp(15.65,16.56)
  setRoom(t);check.visible=t>=6.415&&t<8.17;clock.visible=board.root.visible=!studyTime;study.visible=studyTime
  seats[1].position.z=1.03+.74*ramp(20.64,21.39)
  seats[0].visible=k!==13&&k!==5
  hemi.color.set(t<11.76?0xffe6ce:0xc2daed);rim.color.set(t<15.72?0xffbc87:0x8ac7ff)
  buttons.forEach((v,i)=>{v.userData.hand.rotation.x=Math.floor(t*2+i*.45)*.10472;v.position.y=.24-.021*pulse([12.91,15.39][i],.23)})
  const [,opening,moves]=games.findLast(a=>a[0]<=t)
  const map=board.position(opening?opening.split(' '):[])
  let target=null
  for(let [end,move] of moves){
   const from=move.slice(0,2),to=move.slice(2),p=map[from]
   if(!p||map[to])throw Error(move)
   let [x,z]=square(from),[X,Z]=square(to),q=t-end
   let f=ease(-.47,-.104,q),h=.251*ease(-.59,-.46,q)*(1-ease(-.114,0,q))
   p.g.position.set(mix(x,X,f),h,mix(z,Z,f))
   if(q>=-.91&&q<.36)target={i:p.color,side:x>0?1:0,x:p.g.position.x,z:p.g.position.z,y:top+h+p.height+.093+.25*(1-ease(-.84,-.59,q)+ease(.01,.32,q)),u:ease(-.9,-.645,q)*(1-ease(.08,.35,q))}
   if(q>=0){map[to]=p;delete map[from]}
  }
  actors.forEach((m,i)=>{
   let s=i?-1:1,up=i?0:stand,w=target?.i===i?target.u:0
   m.root.visible=i?![2,5,10,11,12,13].includes(k):true
   m.root.rotation.y=i?0:Math.PI
   let z=s*(1.025+.16*up-.13*w),Y=-.212+.212*up
   let hands=[[-.336,1.293,.341],[.358,1.294,.346]]
   if(studyTime)hands=[[-.32,1.332,.399],[.329,1.351,.426]]
   if(!i&&k===2)hands[0]=[-.324,1.534,.418]
   if(w){
    let idx=(target.side===1)===!!i?1:0
    const a=hands[idx],b=[-s*target.x,target.y-Y,s*(z-target.z)]
    hands[idx]=a.map((v,j)=>mix(v,b[j],w));hands[idx][1]+=.14*Math.sin(Math.PI*w)
   }
   if(up)hands=hands.map(([x,y,z])=>[x,y-.45*up,z-.24*up])
   let look=i?.27:studyTime?.42:k===2?.18:k===10?.05:.32
   let mood=i?'smirk':k===2||k===4?'worry':k<2?'smile':k>=11&&k<13?'smile':k===13?'shock':'angry'
   m.pose(t,{y:Y,z,hands,mood,feet:[[-.213,.338-.21*up,.43-.42*up],[.213,.338-.21*up,.43-.42*up]],yaw:.12*Math.sin(2*t+i)+.09*(i?1:-1),pitch:mix(look,-.24,up)+.064*Math.sin(4*t+i),tilt:.045*Math.sin(3*t+i),blink:Math.max(...[1,3.8,7.2,9,13,18.3,21.4,23.12].map(v=>pulse(v+.27*i,.136)))})
  })
  if(k===4){
   let round=t<6.82?0:t<7.46?1:2
   board.root.rotation.y=[0,.12,-.115][round]
   check.rotation.y=board.root.rotation.y
  }else board.root.rotation.y=check.rotation.y=0
  let flash=[6.82,7.46].reduce((v,a)=>v+.32*pulse(a,.14),0)
  return {heat:.46-.19*late,sat:.79,exposure:.96+flash,vig:.39,bloom:.17}
 }
}
const cues=[[0,'How hard is it'],[.75,'to become a'],[1.26,'chess grandmaster?'],[2.68,'At a thousand Elo,'],[3.91,'your expected score'],[4.8,'against a grandmaster'],[5.72,'is just'],[6.22,'zero point zero two'],[7.43,'percent.'],[8.17,'At fifteen hundred,'],[9.29,'it’s still only'],[10.23,'zero point three percent.'],[11.76,'Even at two thousand,'],[13.13,'your expected score'],[14,'is only five percent.'],[15.72,'At twenty-four hundred,'],[17.11,'that rises to'],[17.97,'thirty-six percent.'],[19.37,'And reaching'],[20.19,'twenty-five hundred'],[21.25,'isn’t enough.'],[22.48,'You still need'],[23.53,'grandmaster norms.']]
const levels=[[2.68,1000,'0.02%'],[8.17,1500,'0.3%'],[11.76,2000,'5.3%'],[15.72,2400,'36%'],[19.37,2500,'50%']]
const score=r=>100/(1+10**((2500-r)/400))
function overlay(c,t){
 c.save();c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
 const white='#fff',gold='#ffd58d'
 function txt(s,y,n,col=white,w=880){c.font='900 '+n+'px "Liberation Sans",Arial';c.lineWidth=.126*n;c.strokeStyle='#09131f';c.strokeText(s,523,y,w);c.fillStyle=col;c.fillText(s,523,y,w)}
 if(t<22.69){
  const g=c.createLinearGradient(0,0,0,580);g.addColorStop(0,'#071522dc');g.addColorStop(1,'#0a1c2a00');c.fillStyle=g;c.fillRect(0,0,1080,580)
  if(t<2.68){txt('GRANDMASTER',217,93,gold);txt('OPPONENT  •  2500 ELO',335,53)}
  else{
   let i=levels.findLastIndex(a=>a[0]<=t),[at,r,p]=levels[i]
   let f=mix(i?score(levels[i-1][1]):0,score(r),ease(at,at+.39,t))
   txt(r+' ELO',161,64);txt(p,312,166,gold)
   c.fillStyle='#192330';c.fillRect(115,426,816,31);c.fillStyle='#84949f';c.fillRect(123,433,800,17)
   c.fillStyle=gold;c.fillRect(123,433,8*f,17)
   txt('EXPECTED SCORE',510,42)
  }
 }
 txt(cues.findLast(a=>a[0]<=t)[1],1508,75)
 c.restore()
}
export default {duration:25,setup,shots,overlay}
