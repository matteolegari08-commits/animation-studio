import * as T from 'three';
import {importAsset} from './src/core/assets.js?v=110';
import {createAtmosphere} from './src/core/atmosphere.js?v=110';
import {shots,cameraPose} from './src/core/camera.js?v=110';
import {createArchitecture} from './src/sets/architecture.js?v=102';
import {scatterObjects} from './src/sets/objects.js?v=90';
import {terrains,createTerrain} from './src/sets/terrain.js?v=81';
import {materials,makeMaterial,registerPBR} from './src/core/materials.js?v=102';
import {lightingPresets,applyLighting} from './src/core/lighting.js?v=70';
import {clips,sampleAnimation,dynamicPose,blendPoses} from './src/actors/animations.js?v=61';
import {stickman} from './src/actors/stickman.js?v=50';
const view=document.querySelector('#view');
const renderer=new T.WebGLRenderer({antialias:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,1.5)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=T.PCFSoftShadowMap; renderer.toneMapping=T.ACESFilmicToneMapping; renderer.toneMappingExposure=1; view.append(renderer.domElement);
const scene=new T.Scene(); scene.background=new T.Color('#292d39');
const camera=new T.PerspectiveCamera(38,1,.05,50);
const hemi=new T.HemisphereLight(0xfffbff,0xd193aa,1.19);scene.add(hemi);
function light(c,i,x,y,z){const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);scene.add(l);return l;}
const key=light(0xffefe0,1.92,3.7,3.8,4.3);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.014;const rim=light(0x66deff,2.1,-3,3,-3);
const floor=new T.Mesh(new T.PlaneGeometry(200,200),new T.MeshStandardMaterial({color:0x343947,roughness:1}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
let actor=stickman(scene);actor.pose(0,{mood:'smile'});
let angle=0,elevation=.08,distance=5.8,drag=null;const target=new T.Vector3(0,1.35,0);
function draw(){camera.position.set(target.x+distance*Math.sin(angle)*Math.cos(elevation),target.y+distance*Math.sin(elevation),target.z+distance*Math.cos(angle)*Math.cos(elevation));camera.lookAt(target);renderer.render(scene,camera);}
function resize(){const w=view.clientWidth,h=view.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();draw();}new ResizeObserver(resize).observe(view);
const canvas=renderer.domElement;canvas.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(!drag)return;angle-=(e.clientX-drag[0])*.009;elevation=T.MathUtils.clamp(elevation+(e.clientY-drag[1])*.007,-.15,1.2);drag=[e.clientX,e.clientY];draw()});for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,()=>drag=null);canvas.addEventListener('wheel',e=>{e.preventDefault();distance=T.MathUtils.clamp(distance*Math.exp(e.deltaY*.001),2.5,12);draw()},{passive:false});document.querySelector('#reset').onclick=()=>{angle=0;elevation=.08;distance=5.8;target.set(0,1.35,0);camera.fov=38;camera.updateProjectionMatrix();draw()};resize();window.viewerReady=true;

const defaults={skin:'#ffefd7',ink:'#161328',cap:'#ff4821',scarf:'#ed3021',accent:'#ffc036',hat:true,showScarf:true,showNeck:false,hair:'none',hairColor:'#493023',eyeColor:'#141022',blush:true,top:'none',bottom:'none',topColor:'#416a9e',bottomColor:'#343b50',customShoes:false,shoeColor:'#ffffff',headShape:'round',eyeSize:1,eyeSpacing:1,browSize:1,browColor:'#141022',beard:'none',mascara:false,lashes:false,lipstick:false,lipColor:'#bd385c',height:1,armLength:1,shoulders:1,glasses:'none',earrings:false,headSize:1,thickness:1,sole:'#ffe6bc',look:0,scale:1,mood:'smile'};
let style={...defaults};
const panel=document.createElement('aside');panel.id='customizer';panel.innerHTML='<h2>Personalizza</h2>';
document.body.append(panel);
const css=document.createElement('style');css.textContent='body{padding-right:290px}#customizer{position:fixed;right:0;top:0;bottom:0;width:250px;padding:20px;background:#20232e;border-left:1px solid #444;overflow:auto}#customizer h2{margin:0 0 20px;font-size:20px}#customizer label{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:16px 0}#customizer input[type=color]{width:48px;height:32px;border:0;background:none;cursor:pointer}#customizer select{max-width:140px;background:#303644;color:white;padding:8px;border-radius:6px}#customizer button{width:100%;margin-top:16px;cursor:pointer}@media(max-width:700px){body{padding-right:0}#customizer{position:static;width:auto;border-left:0}main{height:60vh}}';document.head.append(css);
function rebuild(){const old=actor.root;const next=stickman(scene,style);next.pose(0,{mood:style.mood,look:style.look});scene.remove(old);const geos=new Set(),mats=new Set(),textures=new Set();old.traverse(o=>{if(o.geometry)geos.add(o.geometry);if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material])mats.add(m)});const liveG=new Set(),liveM=new Set(),liveT=new Set();scene.traverse(o=>{if(o.geometry)liveG.add(o.geometry);if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material]){liveM.add(m);for(const v of Object.values(m))if(v?.isTexture)liveT.add(v)}});// Shared geometry cache belongs to kit.js; do not dispose cached geometries.
for(const m of mats)if(!liveM.has(m)){for(const v of Object.values(m))if(v?.isTexture)textures.add(v);m.dispose()}for(const t of textures)if(!liveT.has(t))t.dispose();actor=next;target.y=1.35*style.scale*style.height;draw()}
const controls={};
function field(key,label,type){const row=document.createElement('label');row.textContent=label;const el=document.createElement('input');el.type=type;if(type==='checkbox')el.checked=style[key];else el.value=style[key];row.append(el);panel.append(row);controls[key]=el;return el}
for(const [k,l] of Object.entries({skin:'Testa',ink:'Corpo',cap:'Cappello',scarf:'Sciarpa',accent:'Dettagli',sole:'Suole scarpe',hairColor:'Colore capelli',eyeColor:'Colore occhi',browColor:'Sopracciglia',lipColor:'Colore rossetto'})){const el=field(k,l,'color');el.addEventListener('change',()=>{style[k]=el.value;rebuild()})}
const hat=field('hat','Mostra cappello','checkbox');hat.onchange=()=>{style.hat=hat.checked;rebuild()};
const hairRow=document.createElement('label');hairRow.textContent='Acconciatura';const hairSelect=document.createElement('select');for(const [k,l] of Object.entries({none:'Calvo',fringe:'Frangia',curly:'Riccio',part:'Riga centrale',messy:'Spettinato',slick:'All’indietro',long:'Lunghi lisci',bob:'Caschetto',waves:'Lunghi mossi',ponytail:'Coda',bun:'Chignon'}))hairSelect.add(new Option(l,k));hairRow.append(hairSelect);panel.append(hairRow);controls.hair=hairSelect;hairSelect.onchange=()=>{style.hair=hairSelect.value;if(style.hair!=='none'){style.hat=false;hat.checked=false}rebuild()};
function choice(k,label,options){const row=document.createElement('label');row.textContent=label;const el=document.createElement('select');for(const [v,l] of Object.entries(options))el.add(new Option(l,v));el.value=style[k];row.append(el);panel.append(row);controls[k]=el;el.onchange=()=>{style[k]=el.value;rebuild()}}
choice('headShape','Forma testa',{round:'Rotonda',oval:'Ovale',long:'Allungata',wide:'Larga'});
choice('beard','Barba',{none:'Nessuna',mustache:'Baffi',goatee:'Pizzetto',short:'Corta'});
choice('glasses','Occhiali',{none:'Nessuno',normal:'Da vista',sun:'Da sole'});
for(const [k,l] of Object.entries({mascara:'Mascara',lashes:'Ciglia',lipstick:'Rossetto',earrings:'Orecchini'})){const el=field(k,l,'checkbox');el.onchange=()=>{style[k]=el.checked;rebuild()}}
const blush=field('blush','Mostra guanciotte','checkbox');blush.onchange=()=>{style.blush=blush.checked;rebuild()};
const scarfToggle=field('showScarf','Mostra sciarpa','checkbox');scarfToggle.onchange=()=>{style.showScarf=scarfToggle.checked;rebuild()};
const neckToggle=field('showNeck','Mostra collo','checkbox');neckToggle.onchange=()=>{style.showNeck=neckToggle.checked;rebuild()};
for(const [k,l,min,max,step] of [['headSize','Dimensione testa',.75,1.25,.05],['thickness','Spessore corpo e arti',.65,1.5,.05],['eyeSize','Dimensione occhi',.75,1.2,.05],['eyeSpacing','Distanza occhi',.8,1.2,.05],['browSize','Spessore sopracciglia',.5,1.8,.1],['height','Altezza',.8,1.2,.05],['armLength','Lunghezza braccia',.8,1.2,.05],['shoulders','Larghezza spalle',.7,1.5,.05]]){const el=field(k,l,'range');el.min=min;el.max=max;el.step=step;el.value=style[k];el.onchange=()=>{style[k]=Number(el.value);rebuild()}}
const gaze=field('look','Direzione sguardo','range');gaze.min=-1;gaze.max=1;gaze.step=.1;gaze.value=0;gaze.oninput=()=>{style.look=Number(gaze.value);actor.pose(0,{mood:style.mood,look:style.look});draw()};
const scale=field('scale','Dimensione','range');scale.min=.65;scale.max=1.35;scale.step=.05;scale.value=1;scale.oninput=()=>{style.scale=Number(scale.value);actor.root.scale.set(style.scale,style.scale*style.height,style.scale);target.y=1.35*style.scale*style.height;draw()};
const row=document.createElement('label');row.textContent='Espressione';const select=document.createElement('select');for(const [v,l] of Object.entries({smile:'Felice',angry:'Arrabbiato',shock:'Sorpreso',freeze:'Infreddolito',worry:'Preoccupato',laugh:'Risata',smirk:'Furbo',side:'Sospettoso',idea:'Idea',relief:'Sollievo'})){select.add(new Option(l,v))}row.append(select);panel.append(row);controls.mood=select;select.onchange=()=>{style.mood=select.value;actor.pose(0,{mood:style.mood,look:style.look});draw()};
const outfitTitle=document.createElement('h2');outfitTitle.textContent='Guardaroba';panel.append(outfitTitle);
choice('top','Parte superiore',{none:'Nessuna',shirt:'Maglietta',hoodie:'Felpa',jacket:'Giacca'});
choice('bottom','Parte inferiore',{none:'Nessuna',pants:'Pantaloni',skirt:'Gonna'});
for(const [k,l] of Object.entries({topColor:'Colore parte superiore',bottomColor:'Colore parte inferiore',shoeColor:'Colore scarpe'})){const el=field(k,l,'color');el.onchange=()=>{style[k]=el.value;rebuild()}}
const shoes=field('customShoes','Scarpe personalizzate','checkbox');shoes.onchange=()=>{style.customShoes=shoes.checked;rebuild()};
const resetStyle=document.createElement('button');resetStyle.textContent='Ripristina personaggio';panel.append(resetStyle);resetStyle.onclick=()=>{style={...defaults};angle=0;elevation=.08;distance=5.8;for(const [k,el] of Object.entries(controls)){if(el.type==='checkbox')el.checked=style[k];else el.value=style[k]}rebuild()};
document.querySelector('h1').textContent='Character Studio / Customizer 02.2';resize();

const libraryKey='character-studio-library-v1';
let library=[];
try{library=JSON.parse(localStorage.getItem(libraryKey)||'[]');if(!Array.isArray(library))library=[]}catch{}
const lib=document.createElement('section');lib.style.cssText='border-top:1px solid #555;margin-top:24px;padding-top:16px';panel.append(lib);
lib.innerHTML='<h2>Libreria personaggi</h2><input id="charName" placeholder="Nome personaggio" maxlength="80" style="box-sizing:border-box;width:100%;padding:8px"><button id="saveChar">Salva nuovo personaggio</button><select id="charList" size="5" style="width:100%;max-width:none;margin-top:12px"></select><button id="loadChar">Carica</button><button id="updateChar">Aggiorna selezionato</button><button id="duplicateChar">Duplica</button><button id="renameChar">Rinomina</button><button id="deleteChar">Elimina</button><button id="exportChars">Esporta libreria JSON</button><button id="importChars">Importa libreria JSON</button><input id="charFile" type="file" accept=".json,application/json" hidden><p id="libStatus" role="status" style="font-size:13px;color:#b9bfce"></p>';
const $=id=>lib.querySelector('#'+id), list=$('charList'), nameInput=$('charName');
function notice(msg){$('libStatus').textContent=msg}
function normalize(raw){const result={...defaults};for(const [k,v] of Object.entries(defaults)){const x=raw?.[k];if(typeof v==='boolean'&&typeof x==='boolean')result[k]=x;else if(typeof v==='number'&&Number.isFinite(x)){const el=controls[k];result[k]=Math.max(Number(el.min),Math.min(Number(el.max),x))}else if(typeof v==='string'&&typeof x==='string'&&((controls[k]?.tagName==='SELECT')?Array.from(controls[k].options).some(o=>o.value===x):/^#[0-9a-f]{6}$/i.test(x)))result[k]=x}return result}
function refresh(id){list.replaceChildren();for(const c of library)list.add(new Option(c.name,c.id));if(id)list.value=id}
function persist(next,id,msg){try{localStorage.setItem(libraryKey,JSON.stringify(next));library=next;refresh(id);notice(msg)}catch(e){notice('Salvataggio non riuscito: '+e.message)}}
function selected(){const c=library.find(c=>c.id===list.value);if(!c)notice('Seleziona un personaggio.');return c}
function newId(){return crypto.randomUUID()}
$('saveChar').onclick=()=>{const name=nameInput.value.trim();if(!name)return notice('Inserisci un nome.');const c={id:newId(),name,style:normalize(style)};persist([...library,c],c.id,'Personaggio salvato.')};
$('loadChar').onclick=()=>{const c=selected();if(!c)return;style=normalize(c.style);for(const [k,el] of Object.entries(controls)){if(el.type==='checkbox')el.checked=style[k];else el.value=style[k]}nameInput.value=c.name;rebuild();notice('Personaggio caricato.')};
$('updateChar').onclick=()=>{const c=selected();if(c&&confirm('Aggiornare '+c.name+' con il personaggio corrente?'))persist(library.map(x=>x.id===c.id?{...x,style:normalize(style)}:x),c.id,'Personaggio aggiornato.')};
$('duplicateChar').onclick=()=>{const c=selected();if(!c)return;const d={id:newId(),name:c.name+' (copia)',style:normalize(c.style)};persist([...library,d],d.id,'Copia creata.')};
$('renameChar').onclick=()=>{const c=selected();if(!c)return;const name=prompt('Nuovo nome',c.name)?.trim().slice(0,80);if(name)persist(library.map(x=>x.id===c.id?{...x,name}:x),c.id,'Nome aggiornato.')};
$('deleteChar').onclick=()=>{const c=selected();if(c&&confirm('Eliminare '+c.name+'?'))persist(library.filter(x=>x.id!==c.id),null,'Personaggio eliminato.')};
$('exportChars').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify({version:1,characters:library},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='character-library.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);notice('Backup esportato.')};
$('importChars').onclick=()=>$('charFile').click();
$('charFile').onchange=async()=>{const f=$('charFile').files[0];if(!f)return;try{const data=JSON.parse(await f.text());if(data.version!==1||!Array.isArray(data.characters)||!data.characters.every(c=>c&&typeof c.name==='string'&&c.name.trim()&&c.style&&typeof c.style==='object'))throw Error('Formato non valido');const imported=data.characters.map(c=>({id:newId(),name:c.name.trim().slice(0,80),style:normalize(c.style)}));persist([...library,...imported],imported[0]?.id,'Importati '+imported.length+' personaggi.')}catch(e){notice('Importazione fallita: '+e.message)}finally{$('charFile').value=''}};
list.onchange=()=>$('loadChar').click();
refresh();document.querySelector('h1').textContent='Character Studio / Outfit 05';

const anim=document.createElement('section');anim.style.cssText='border-top:1px solid #555;margin-top:24px;padding-top:16px';panel.insertBefore(anim,lib);
anim.innerHTML='<h2>Animation Studio</h2><label>Animazione <select id="clip"></select></label><button id="playAnim">Riproduci</button><button id="stopAnim">Stop / posa originale</button><label>Velocità <input id="animSpeed" type="range" min=".25" max="2" step=".25" value="1"></label><label>Ripeti <input id="animLoop" type="checkbox" checked></label><label>Timeline <input id="animTime" type="range" min="0" max="3" step=".01" value="0"></label><label>Intensità <input id="intensity" type="range" min="0" max="1.5" step=".05" value="1"></label><label>Ampiezza <input id="amplitude" type="range" min="0" max="1.5" step=".05" value="1"></label><label>Variazione naturale <input id="natural" type="range" min="0" max="1" step=".05" value=".35"></label><label>Inclinazione testa <input id="headTilt" type="range" min="-.35" max=".35" step=".025" value="0"></label><label>Gesti sovrapposti <input id="gesture" type="checkbox"></label><label>Parlato sovrapposto <input id="talk" type="checkbox"></label><label>Peso gesti <input id="gestureWeight" type="range" min="0" max="1" step=".05" value=".65"></label><label>Transizione (s) <input id="transition" type="range" min="0" max="1" step=".05" value=".3"></label><p id="animStatus" role="status"></p>';
const ac=id=>anim.querySelector('#'+id),clip=ac('clip'),seek=ac('animTime'),play=ac('playAnim');
for(const [k,c] of Object.entries(clips))clip.add(new Option(c.label,k));
let playing=false,elapsed=0,last=0,raf=0;
let currentPose=null,fromPose=null,transitionStart=0,clock=0;
function preview(){const opts={clock};for(const k of ['intensity','amplitude','natural','headTilt','gestureWeight'])opts[k]=Number(ac(k).value);for(const k of ['gesture','talk'])opts[k]=ac(k).checked;
 let pose=dynamicPose(clip.value,elapsed,style,opts);
 if(fromPose){const duration=Number(ac('transition').value),w=duration?Math.min(1,(clock-transitionStart)/duration):1;pose=blendPoses(fromPose,pose,w*w*(3-2*w));if(w>=1)fromPose=null}
 currentPose=pose;actor.pose(clock,pose);seek.value=elapsed;ac('animStatus').textContent=elapsed.toFixed(2)+' / '+clips[clip.value].duration.toFixed(2)+' s';draw()}
function pause(){playing=false;cancelAnimationFrame(raf);play.textContent='Riproduci'}
function tick(now){if(!playing)return;const dt=Math.min(.05,(now-last)/1000)*Number(ac('animSpeed').value);elapsed+=dt;clock+=dt;last=now;const d=clips[clip.value].duration;if(elapsed>=d){if(ac('animLoop').checked)elapsed%=d;else{elapsed=d;pause()}}preview();if(playing)raf=requestAnimationFrame(tick)}
play.onclick=()=>{if(playing){pause();return}if(elapsed>=clips[clip.value].duration)elapsed=0;playing=true;last=performance.now();play.textContent='Pausa';raf=requestAnimationFrame(tick)};
ac('stopAnim').onclick=()=>{pause();elapsed=0;clock=0;fromPose=null;currentPose=null;seek.value=0;actor.pose(0,{mood:style.mood,look:style.look});ac('animStatus').textContent='Posa originale';draw()};
clip.onchange=()=>{fromPose=playing?currentPose:null;transitionStart=clock;elapsed=0;seek.max=clips[clip.value].duration;preview()};
seek.oninput=()=>{pause();fromPose=null;elapsed=Number(seek.value);clock=elapsed;preview()};
for(const k of ['intensity','amplitude','natural','headTilt','gestureWeight','gesture','talk'])ac(k).oninput=()=>preview();
document.querySelector('h1').textContent='Character Studio / Dynamic Animation 06.1';

const env=document.createElement('section');env.style.cssText='border-top:1px solid #555;margin-top:24px;padding-top:16px';panel.insertBefore(env,lib);
env.innerHTML='<h2>Material & Lighting</h2><label>Campioni materiali <input id="samples" type="checkbox"></label><label>Materiale <select id="material"></select></label><label>Illuminazione <select id="lighting"></select></label><label>Potenza luce <input id="power" type="range" min="0" max="2" step=".05" value="1"></label><label>Nebbia <input id="fog" type="range" min="0" max=".15" step=".005" value="0"></label><label>Esposizione <input id="exposure" type="range" min=".4" max="2" step=".05" value="1"></label>';
const ec=id=>env.querySelector('#'+id);
for(const [k,l] of Object.entries({wood:'Legno',stone:'Pietra',sand:'Sabbia',snow:'Neve',concrete:'Cemento',metal:'Metallo',glass:'Vetro',fabric:'Tessuto',grass:'Erba',brick:'Mattoni',plaster:'Intonaco',asphalt:'Asfalto'}))ec('material').add(new Option(l,k));
for(const [k,l] of Object.entries({studio:'Studio originale',day:'Giorno',sunset:'Tramonto',night:'Notte',cinema:'Cinema'}))ec('lighting').add(new Option(l,k));
const samples=new T.Group();scene.add(samples);samples.visible=false;
for(const [geo,x,y] of [[new T.SphereGeometry(.38,32,24),-1.05,.42],[new T.BoxGeometry(.65,.65,.65),1.05,.34]]){const o=new T.Mesh(geo,makeMaterial('wood'));o.position.set(x,y,.1);o.castShadow=true;o.receiveShadow=true;samples.add(o)}
ec('samples').onchange=()=>{samples.visible=ec('samples').checked;draw()};
ec('material').onchange=()=>{samples.visible=true;ec('samples').checked=true;for(const o of samples.children){const old=o.material;old.map?.dispose();old.dispose();o.material=makeMaterial(ec('material').value,{onLoad:draw})}draw()};
function updateLighting(){const name=ec('lighting').value,p=lightingPresets[name];applyLighting(scene,{hemi,key,rim},name,{power:p.power*Number(ec('power').value),fog:Number(ec('fog').value)});renderer.toneMappingExposure=Number(ec('exposure').value);draw()}
for(const k of ['lighting','power','fog','exposure'])ec(k).oninput=updateLighting;
document.querySelector('h1').textContent='Character Studio / Material & Lighting 07';

const terrainPanel=document.createElement('section');terrainPanel.style.cssText='border-top:1px solid #555;margin-top:24px;padding-top:16px';panel.insertBefore(terrainPanel,lib);
terrainPanel.innerHTML='<h2>Terrain Engine</h2><label>Mostra terreno <input id="terrainOn" type="checkbox"></label><label>Tipo <select id="terrainType"></select></label><label>Rilievo <input id="terrainHeight" type="range" min="0" max="2" step=".1" value="1"></label><label>Dimensione <input id="terrainSize" type="range" min="16" max="64" step="4" value="32"></label><label>Acqua <input id="terrainWater" type="checkbox"></label><label>Seed <input id="terrainSeed" type="number" value="1" style="width:65px"></label><button id="terrainRandom">Nuova variante</button>';
const tc=id=>terrainPanel.querySelector('#'+id);
for(const [k,l] of Object.entries({plain:'Pianura',hills:'Colline',dunes:'Dune',mountains:'Montagne',snow:'Neve',island:'Isola'}))tc('terrainType').add(new Option(l,k));
let terrain=null;
function refreshTerrain(){if(terrain){scene.remove(terrain.root);terrain.dispose();terrain=null}const on=tc('terrainOn').checked;floor.visible=!on;if(on){const name=tc('terrainType').value;terrain=createTerrain(name,{height:terrains[name].height*Number(tc('terrainHeight').value),size:Number(tc('terrainSize').value),seed:Number(tc('terrainSeed').value)||1,water:tc('terrainWater').checked});scene.add(terrain.root)}refreshObjects();draw()}
for(const k of ['terrainOn','terrainType','terrainHeight','terrainSize','terrainWater','terrainSeed'])tc(k).onchange=()=>{if(k==='terrainType')tc('terrainWater').checked=!!terrains[tc(k).value].water;if(k!=='terrainOn')tc('terrainOn').checked=true;refreshTerrain()};
tc('terrainRandom').onclick=()=>{tc('terrainSeed').value=Math.floor(Math.random()*10000);tc('terrainOn').checked=true;refreshTerrain()};
document.querySelector('h1').textContent='Character Studio / Terrain 08.1';

const objPanel=document.createElement('section');objPanel.style.cssText='border-top:1px solid #555;margin-top:24px;padding-top:16px';panel.insertBefore(objPanel,lib);
objPanel.innerHTML='<h2>Object Engine</h2><label>Oggetti <select id="objectType"></select></label><label>Quantità <input id="objectCount" type="range" min="1" max="100" value="25"></label><label>Dimensione <input id="objectScale" type="range" min=".25" max="2" step=".05" value="1"></label><button id="objectAdd">Aggiungi gruppo</button><button id="objectClear">Rimuovi tutti</button><p id="objectStatus"></p>';
const oc=id=>objPanel.querySelector('#'+id);
for(const [k,l] of Object.entries({tree:'Alberi',pine:'Conifere',palm:'Palme',cactus:'Cactus',rock:'Rocce',bush:'Cespugli',grass:'Erba'}))oc('objectType').add(new Option(l,k));
let objectLayers=[],objectGroups=[];
function refreshObjects(){for(const g of objectGroups){scene.remove(g.root);g.dispose()}objectGroups=[];let total=0;for(const layer of objectLayers){const g=scatterObjects(layer.type,{...layer,size:terrain?Number(tc('terrainSize').value)*.85:18,heightAt:terrain?.heightAt??(()=>0),minHeight:terrain&&tc('terrainWater').checked?-.16:-Infinity});objectGroups.push(g);scene.add(g.root);total+=g.count}oc('objectStatus').textContent=objectLayers.length+' gruppi · '+total+' oggetti';draw()}
oc('objectAdd').onclick=()=>{if(objectLayers.length>=12){oc('objectStatus').textContent='Limite anteprima: 12 gruppi';return}objectLayers.push({type:oc('objectType').value,count:Number(oc('objectCount').value),scale:Number(oc('objectScale').value),seed:Math.floor(Math.random()*1e6)});refreshObjects()};
oc('objectClear').onclick=()=>{objectLayers=[];refreshObjects()};
document.querySelector('h1').textContent='Character Studio / Objects 09';

const arch=document.createElement('section');arch.style.cssText='border-top:1px solid #555;margin-top:24px;padding-top:16px';panel.insertBefore(arch,lib);
arch.innerHTML='<h2>Architecture Engine</h2><label>Struttura <select id="archType"></select></label><label>Larghezza <input id="archW" type="range" min="2" max="10" step=".5" value="4"></label><label>Profondità <input id="archD" type="range" min="2" max="16" step=".5" value="4"></label><label>Altezza piano <input id="archH" type="range" min="2.4" max="5" step=".2" value="2.8"></label><label>Piani edificio <input id="archFloors" type="range" min="1" max="5" value="3"></label><label>Materiale pareti <select id="archMat"><option value="plaster">Intonaco</option><option value="brick">Mattoni</option><option value="concrete">Cemento</option><option value="stone">Pietra</option><option value="wood">Legno</option></select></label><label>Colore pareti <input id="archColor" type="color" value="#e2d4bd"></label><label>Colore tetto <input id="archRoof" type="color" value="#985044"></label><label>Posizione X <input id="archX" type="number" value="0" step=".5"></label><label>Posizione Z <input id="archZ" type="number" value="-4" step=".5"></label><label>Rotazione (gradi) <input id="archRot" type="number" value="0" step="15"></label><button id="archAdd">Aggiungi struttura</button><button id="archClear">Rimuovi strutture</button><p id="archStatus"></p>';
const arc=id=>arch.querySelector('#'+id);
for(const [k,l] of Object.entries({house:'Casa',room:'Stanza aperta',building:'Edificio',wall:'Muro con apertura',floor:'Pavimento',road:'Strada'}))arc('archType').add(new Option(l,k));
let structures=[];
arc('archAdd').onclick=()=>{if(structures.length>=20)return;const x=Number(arc('archX').value)||0,z=Number(arc('archZ').value)||0;const a=createArchitecture(arc('archType').value,{width:Number(arc('archW').value),depth:Number(arc('archD').value),height:Number(arc('archH').value),floors:Number(arc('archFloors').value),wallMaterial:arc('archMat').value,onLoad:draw,wallColor:arc('archColor').value,roofColor:arc('archRoof').value,position:[x,terrain?.heightAt(x,z)??0,z],rotation:Number(arc('archRot').value)*Math.PI/180});structures.push(a);scene.add(a.root);arc('archStatus').textContent=structures.length+' strutture';draw()};
arc('archClear').onclick=()=>{for(const a of structures){scene.remove(a.root);a.dispose()}structures=[];arc('archStatus').textContent='0 strutture';draw()};
document.querySelector('h1').textContent='Character Studio / Architecture 10';

const pbr=document.createElement('section');pbr.style.cssText='border-top:1px solid #555;margin-top:24px;padding-top:16px';panel.insertBefore(pbr,lib);
pbr.innerHTML='<h2>PBR Materials</h2><p>Importa mappe immagine per il materiale selezionato in Material & Lighting.</p><label>Colore <input id="pbrColor" type="file" accept="image/*"></label><label>Normali <input id="pbrNormal" type="file" accept="image/*"></label><label>Rugosità <input id="pbrRough" type="file" accept="image/*"></label><button id="pbrApply">Applica materiale PBR</button><p id="pbrStatus"></p>';
const pc=id=>pbr.querySelector('#'+id),pbrUrls=[];
pc('pbrApply').onclick=()=>{const maps={};for(const [k,id] of [['color','pbrColor'],['normal','pbrNormal'],['roughness','pbrRough']]){const f=pc(id).files[0];if(f){maps[k]=URL.createObjectURL(f);pbrUrls.push(maps[k])}}if(!Object.keys(maps).length){pc('pbrStatus').textContent='Seleziona almeno una mappa';return}const kind=ec('material').value;registerPBR(kind,maps);samples.visible=true;ec('samples').checked=true;for(const o of samples.children){o.material.dispose();o.material=makeMaterial(kind,{onLoad:draw,onError:()=>{pc('pbrStatus').textContent='Errore caricamento mappa'}})}pc('pbrStatus').textContent='Mappe registrate per '+kind+' (sessione corrente)';draw()};
window.addEventListener('pagehide',()=>pbrUrls.forEach(u=>URL.revokeObjectURL(u)));
document.querySelector('h1').textContent='Character Studio / PBR Library 10.2';

function extraSection(title,html){const e=document.createElement('section');e.style.cssText='border-top:1px solid #555;margin-top:24px;padding-top:16px';e.innerHTML='<h2>'+title+'</h2>'+html;panel.insertBefore(e,lib);return id=>e.querySelector('#'+id)}
const ai=extraSection('Asset Import','<label>Modello GLB <input id="assetFile" type="file" accept=".glb,.gltf"></label><label>Scala <input id="assetScale" type="number" min=".01" max="20" step=".1" value="1"></label><label>X <input id="assetX" type="number" value="2"></label><label>Z <input id="assetZ" type="number" value="0"></label><button id="assetAdd">Importa modello</button><button id="assetClear">Rimuovi modelli</button><p id="assetStatus"></p>');
let imported=[];
ai('assetAdd').onclick=async()=>{const f=ai('assetFile').files[0];if(!f)return;if(f.size>50*1024*1024||imported.length>=10){ai('assetStatus').textContent='Limite anteprima: 50 MB per file, 10 modelli';return}ai('assetAdd').disabled=true;try{const x=Number(ai('assetX').value)||0,z=Number(ai('assetZ').value)||0;const a=await importAsset(f,{scale:T.MathUtils.clamp(Number(ai('assetScale').value)||1,.01,20),position:[x,terrain?.heightAt(x,z)??0,z]});imported.push(a);scene.add(a.root);ai('assetStatus').textContent=imported.length+' modelli';draw()}catch(e){ai('assetStatus').textContent='Importazione fallita: '+e.message}finally{ai('assetAdd').disabled=false}};
ai('assetClear').onclick=()=>{for(const a of imported){scene.remove(a.root);a.dispose()}imported=[];ai('assetStatus').textContent='0 modelli';draw()};
const at=extraSection('Atmosphere','<label>Effetto <select id="weather"><option value="none">Nessuno</option><option value="rain">Pioggia</option><option value="snow">Neve</option><option value="dust">Polvere</option></select></label><label>Intensità <input id="weatherCount" type="range" min="100" max="1800" value="600"></label><label>Vento <input id="weatherWind" type="range" min="-4" max="4" step=".2" value="0"></label>');
let weather=null,weatherFrame=0,weatherLast=0;
function weatherTick(now){if(!weather)return;weather.update(Math.min(.05,(now-weatherLast)/1000));weatherLast=now;draw();weatherFrame=requestAnimationFrame(weatherTick)}
function changeWeather(){cancelAnimationFrame(weatherFrame);if(weather){scene.remove(weather.root);weather.dispose();weather=null}if(at('weather').value!=='none'){weather=createAtmosphere(at('weather').value,{count:Number(at('weatherCount').value),wind:Number(at('weatherWind').value)});scene.add(weather.root);weatherLast=performance.now();weatherFrame=requestAnimationFrame(weatherTick)}draw()}
for(const id of ['weather','weatherCount','weatherWind'])at(id).onchange=changeWeather;
const ca=extraSection('Camera Engine','<label>Inquadratura <select id="shot"><option value="wide">Campo largo</option><option value="medium" selected>Campo medio</option><option value="close">Primo piano</option><option value="detail">Dettaglio</option></select></label><label>Verticale 9:16 <input id="vertical" type="checkbox"></label><label>Focale (FOV) <input id="fov" type="range" min="20" max="75" value="38"></label><button id="camA">Salva punto A</button><button id="camB">Salva punto B</button><label>Durata (s) <input id="camDuration" type="number" min=".5" max="20" value="3"></label><button id="camPlay">Riproduci movimento</button><button id="camStop">Ferma movimento</button><p id="camStatus"></p>');
let camA=null,camB=null,camFrame=0;
const captureCam=()=>({angle,elevation,distance,x:target.x,y:target.y,z:target.z,fov:camera.fov});
function applyCam(p){angle=p.angle;elevation=p.elevation;distance=p.distance;target.set(p.x,p.y,p.z);camera.fov=p.fov;ca('fov').value=p.fov;camera.updateProjectionMatrix();draw()}
ca('shot').onchange=()=>{const p=shots[ca('shot').value];applyCam({...captureCam(),distance:p.distance,y:p.y,fov:p.fov})};
ca('fov').oninput=()=>applyCam({...captureCam(),fov:Number(ca('fov').value)});
ca('vertical').onchange=()=>{view.style.width=ca('vertical').checked?'min(100%, calc((100dvh - 130px) * 0.5625))':'';view.style.margin=ca('vertical').checked?'0 auto':'';resize()};
ca('camA').onclick=()=>{camA=captureCam();ca('camStatus').textContent='Punto A salvato'};
ca('camB').onclick=()=>{camB=captureCam();ca('camStatus').textContent='Punto B salvato'};
ca('camStop').onclick=()=>cancelAnimationFrame(camFrame);
ca('camPlay').onclick=()=>{if(!camA||!camB){ca('camStatus').textContent='Salva prima A e B';return}cancelAnimationFrame(camFrame);const start=performance.now(),duration=T.MathUtils.clamp(Number(ca('camDuration').value)||3,.5,20)*1000;function frame(now){const t=Math.min(1,(now-start)/duration);applyCam(cameraPose(camA,camB,t));if(t<1)camFrame=requestAnimationFrame(frame)}camFrame=requestAnimationFrame(frame)};
document.querySelector('h1').textContent='Animation Studio / Production 11';
