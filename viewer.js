import * as T from 'three';
import {stickman} from './src/actors/stickman.js';
const view=document.querySelector('#view');
const renderer=new T.WebGLRenderer({antialias:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,1.5)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=T.PCFSoftShadowMap; renderer.toneMapping=T.ACESFilmicToneMapping; renderer.toneMappingExposure=1; view.append(renderer.domElement);
const scene=new T.Scene(); scene.background=new T.Color('#292d39');
const camera=new T.PerspectiveCamera(38,1,.05,50);
scene.add(new T.HemisphereLight(0xfffbff,0xd193aa,1.19));
function light(c,i,x,y,z){const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);scene.add(l);return l;}
const key=light(0xffefe0,1.92,3.7,3.8,4.3);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.014;light(0x66deff,2.1,-3,3,-3);
const floor=new T.Mesh(new T.PlaneGeometry(200,200),new T.MeshStandardMaterial({color:0x343947,roughness:1}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
const actor=stickman(scene);actor.pose(0,{mood:'smile'});
let angle=0,elevation=.08,distance=5.8,drag=null;const target=new T.Vector3(0,1.35,0);
function draw(){camera.position.set(distance*Math.sin(angle)*Math.cos(elevation),target.y+distance*Math.sin(elevation),distance*Math.cos(angle)*Math.cos(elevation));camera.lookAt(target);renderer.render(scene,camera);}
function resize(){const w=view.clientWidth,h=view.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();draw();}new ResizeObserver(resize).observe(view);
const canvas=renderer.domElement;canvas.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(!drag)return;angle-=(e.clientX-drag[0])*.009;elevation=T.MathUtils.clamp(elevation+(e.clientY-drag[1])*.007,-.15,1.2);drag=[e.clientX,e.clientY];draw()});for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,()=>drag=null);canvas.addEventListener('wheel',e=>{e.preventDefault();distance=T.MathUtils.clamp(distance*Math.exp(e.deltaY*.001),2.5,12);draw()},{passive:false});document.querySelector('#reset').onclick=()=>{angle=0;elevation=.08;distance=5.8;draw()};resize();window.viewerReady=true;
