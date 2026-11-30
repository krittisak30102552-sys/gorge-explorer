import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js';

const root=document.querySelector('#game');
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x91b5c0);
scene.fog=new THREE.Fog(0x91b5c0,90,360);
const camera=new THREE.PerspectiveCamera(75,innerWidth/innerHeight,.1,1200);
camera.position.set(0,3,18);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
root.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xd8efff,0x344333,2.0));
const sun=new THREE.DirectionalLight(0xffedcf,2.2);sun.position.set(-45,90,35);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);
const world=new THREE.Group();scene.add(world);
const mat=(color,roughness=1)=>new THREE.MeshStandardMaterial({color,roughness});
const groundMat=mat(0x536b4e), rockMat=mat(0x69736c), concrete=mat(0x777e7a), red=mat(0x9b5145), blue=mat(0x496d83), grass=mat(0x647c50);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(700,700),groundMat);floor.rotation.x=-Math.PI/2;floor.position.y=-.2;floor.receiveShadow=true;world.add(floor);
function box(x,y,z,sx,sy,sz,m){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;world.add(o);return o}
function hill(x,z,sx,sy,sz){const o=new THREE.Mesh(new THREE.DodecahedronGeometry(1,1),rockMat);o.position.set(x,sy*.2,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;world.add(o)}
// Temporary environment while the real BSP conversion is prepared.
for(let i=0;i<34;i++){const a=i/34*Math.PI*2;hill(Math.cos(a)*105,Math.sin(a)*105,22+Math.random()*18,12+Math.random()*18,24+Math.random()*18)}
// Gorge-like training yard: intentionally marked as a temporary stand-in, not the original map.
box(0,2,-45,34,5,3,concrete);box(-18,3,-20,3,7,45,rockMat);box(18,3,-20,3,7,45,rockMat);
box(-8,1.5,-8,12,3,12,red);box(9,1.5,-33,12,3,12,blue);
box(0,1,14,16,2,5,concrete);box(-35,2,0,8,4,20,grass);box(35,2,-10,8,4,20,grass);
for(let i=0;i<16;i++){const x=(Math.random()-.5)*120,z=(Math.random()-.5)*110;if(Math.abs(x)<24&&z<10&&z>-48)continue;const h=2+Math.random()*5;box(x,h/2,z,1.4,h,1.4,mat(0x625d4e))}
const grid=new THREE.GridHelper(700,70,0x9ab9a8,0x829a8d);grid.position.y=-.18;grid.material.transparent=true;grid.material.opacity=.12;world.add(grid);

let realMap=false;
new GLTFLoader().load('./assets/gorge-reborn.glb',g=>{world.clear();world.add(g.scene);g.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});realMap=true;document.querySelector('#world-state').textContent='WORLD: GORGE REBORN';document.querySelector('#load-status').textContent='โหลดแผนที่ Gorge Reborn สำเร็จ';},undefined,e=>{console.info('Waiting for converted Gorge Reborn GLB:',e.message);document.querySelector('#load-status').textContent='เปิดโลกสำรวจแล้ว · แผนที่จริงกำลังรอไฟล์ GLB';});
const keys=new Set();let yaw=0,pitch=0,flying=false,locked=false;
let walkSpeed=7,flySpeed=12,sensitivity=1;
const velocity=new THREE.Vector3();
function rotate(dx,dy){yaw-=dx*.002*sensitivity;pitch-=dy*.002*sensitivity;pitch=THREE.MathUtils.clamp(pitch,-Math.PI/2+.03,Math.PI/2-.03)}
renderer.domElement.addEventListener('click',()=>{if(!isMobile())renderer.domElement.requestPointerLock?.()});
document.addEventListener('pointerlockchange',()=>{locked=document.pointerLockElement===renderer.domElement;document.querySelector('#hint').textContent=locked?'กด ESC เพื่อปล่อยเมาส์':'คลิกหน้าจอเพื่อควบคุมเมาส์'});
document.addEventListener('mousemove',e=>{if(locked)rotate(e.movementX,e.movementY)});
document.addEventListener('keydown',e=>{keys.add(e.code);if(e.code==='KeyF'){flying=!flying;updateMode()}});
document.addEventListener('keyup',e=>keys.delete(e.code));
function updateMode(){document.querySelector('#mode-label').textContent=flying?'โหมดบิน':'เดินสำรวจ';document.querySelector('#fly-toggle').textContent=flying?'บิน: เปิด':'บิน';}
function isMobile(){return matchMedia('(pointer:coarse)').matches||innerWidth<700}
let joy={x:0,y:0},touchLook=null;
const zone=document.querySelector('#stick-zone'),knob=document.querySelector('#stick-knob');
function joyMove(e){const r=zone.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const max=48,l=Math.hypot(dx,dy);if(l>max){dx=dx/l*max;dy=dy/l*max}joy.x=dx/max;joy.y=dy/max;knob.style.transform=`translate(${dx}px,${dy}px)`}
zone.addEventListener('pointerdown',e=>{zone.setPointerCapture(e.pointerId);joyMove(e)});zone.addEventListener('pointermove',e=>{if(e.buttons)joyMove(e)});zone.addEventListener('pointerup',()=>{joy={x:0,y:0};knob.style.transform='translate(0,0)'});
const look=document.querySelector('#look-zone');
look.addEventListener('pointerdown',e=>{touchLook={x:e.clientX,y:e.clientY};look.setPointerCapture(e.pointerId)});
look.addEventListener('pointermove',e=>{if(!touchLook)return;rotate(e.clientX-touchLook.x,e.clientY-touchLook.y);touchLook={x:e.clientX,y:e.clientY}});
look.addEventListener('pointerup',()=>touchLook=null);
document.querySelector('#fly-toggle').addEventListener('click',()=>{flying=!flying;updateMode()});
document.querySelector('#fly-up').addEventListener('pointerdown',()=>keys.add('Space'));document.querySelector('#fly-up').addEventListener('pointerup',()=>keys.delete('Space'));
document.querySelector('#fly-down').addEventListener('pointerdown',()=>keys.add('ShiftLeft'));document.querySelector('#fly-down').addEventListener('pointerup',()=>keys.delete('ShiftLeft'));
document.querySelector('#settings-btn').onclick=()=>document.querySelector('#settings').classList.remove('hidden');
document.querySelector('#close-settings').onclick=()=>document.querySelector('#settings').classList.add('hidden');
document.querySelector('#fullscreen-btn').onclick=()=>document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.();
document.querySelector('#sensitivity').oninput=e=>sensitivity=Number(e.target.value);
document.querySelector('#walk-speed').oninput=e=>walkSpeed=Number(e.target.value);
document.querySelector('#fly-speed').oninput=e=>flySpeed=Number(e.target.value);
document.querySelector('#control-mode').onchange=e=>{document.querySelector('#mobile-ui').style.display=e.target.value==='desktop'?'none':e.target.value==='mobile'?'block':''};
const clock=new THREE.Clock();
function frame(){requestAnimationFrame(frame);const dt=Math.min(clock.getDelta(),.04);
 camera.rotation.order='YXZ';camera.rotation.y=yaw;camera.rotation.x=pitch;
 const forward=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));const right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));
 let f=0,s=0,v=0;
 if(keys.has('KeyW'))f++;if(keys.has('KeyS'))f--;if(keys.has('KeyD'))s++;if(keys.has('KeyA'))s--;
 f+=-joy.y;s+=joy.x;
 if(keys.has('Space'))v++;if(keys.has('ShiftLeft')||keys.has('ShiftRight'))v--;
 const speed=flying?flySpeed:walkSpeed;
 velocity.set(0,0,0).addScaledVector(forward,f).addScaledVector(right,s);
 if(velocity.length()>1)velocity.normalize();
 camera.position.addScaledVector(velocity,speed*dt);
 if(flying)camera.position.y+=v*speed*dt;else camera.position.y=3;
 camera.position.y=THREE.MathUtils.clamp(camera.position.y,1.3,180);
 document.querySelector('#coords').textContent=`X ${camera.position.x.toFixed(1)} · Y ${camera.position.y.toFixed(1)} · Z ${camera.position.z.toFixed(1)}`;
 renderer.render(scene,camera);
}
frame();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))});
setTimeout(()=>document.querySelector('#loading').classList.add('done'),1000);
