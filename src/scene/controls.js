let solarMove=null;
function light(){
 const end=1-period;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||air){
  solarMove=null;daylight(end)
 }else{
  solarMove={start:performance.now(),from:skyU.late.value,end};
  period=end
 }
 viewChanged=true;nameScene();revealUI()
}
function moveSun(ms){
 const m=solarMove;
 if(!m)return;
 const u=clamp((ms-m.start)/Math.max(610,2350*Math.abs(m.end-m.from)),0,1);
 daylight(lerp(m.from,m.end,u*u*(3-2*u)));period=m.end;
 if(u>=1)solarMove=null;
 viewChanged=true
}
function clean(){document.body.classList.toggle('clean')}
function full(){if(document.fullscreenElement)document.exitFullscreen();else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(clean);else clean()}
$('play').onclick=togglePlay;$('prev').onclick=()=>go(current-1);$('next').onclick=()=>go(current+1);
$('light').onclick=light;$('fly').onclick=$('landNow').onclick=aerial;$('help').onclick=()=>modal('instructions');
$('mini').onclick=()=>modal('map');$('full').onclick=full;$('return').onclick=clean;
$('speed').onclick=()=>{speed=speed===1?1.5:speed===1.5?2:1;$('speed').textContent=speed+'×'};
$('land').onclick=e=>{
 const b=$('land').getBoundingClientRect();let d=1e6,index=0;
 mapCoords.forEach((m,i)=>{let [u,v]=mapPoint(...m);let dd=Math.hypot(e.clientX-b.x-u*b.width,e.clientY-b.y-v*b.height-shiftDot(i,b.width));if(dd<d){d=dd;index=i}});
 if(d<Math.max(19,b.width*.05))go(index)
};
for(let d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{if(e.target===d){let b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}});
$('inspect').onclick=inspect;
const commands={KeyC:switchReel,KeyZ:inspect,KeyB:switchAudio,KeyQ:()=>go(current-1),KeyE:()=>go(current+1),KeyM:()=>modal('map'),KeyV:aerial,KeyL:light,KeyH:clean,KeyF:full,Space:togglePlay,Digit0:()=>go(current),Slash:()=>modal('instructions')};
// Capture a physical movement key even when a toolbar button has focus.
// Account for a tap immediately, then integrate only the remaining held time.
const walks=new Set(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD']);
let motionTime=null,fastCode=null,previousTap=null;
const tapInterval=330;
let aiming=null,tapPoint=null;
function aimAt(clientX,clientY,lookOnly=false){
 // Project through the current frame, including the user's zoom and pitch.
 const box=stage.getBoundingClientRect();
 look();
 const dir=V(2*(clientX-box.left)/box.width-1,1-2*(clientY-box.top)/box.height,.5)
  .unproject(camera).sub(camera.position).normalize();
 const start=performance.now();
 if(!air&&!closeView&&!lookOnly){
  if(motionTime!==null||stickId!==-1)return;
  if(startWalk(dir)){lastNavigation=start;return}
 }
 if(air){
  if(dir.y>=-.01)return;
  const p=camera.position.clone().addScaledVector(dir,-camera.position.y/dir.y);
  aiming={start,ms:380,from:focus.clone(),to:V(clamp(p.x,100,1180),0,clamp(p.z,366,1092))};
 }else{
  free();
  const turn=delta(yaw,Math.atan2(dir.x,-dir.z)),lift=Math.asin(clamp(dir.y,-1,1))-pitch;
  aiming={start,ms:clamp(175+Math.hypot(turn,lift)*190,190,460),yaw,pitch,turn,lift};
 }
 lastNavigation=start;
}
function steer(now){
 if(!aiming)return;
 const a=aiming,u=clamp((now-a.start)/a.ms,0,1),v=u*u*(3-2*u);
 if(a.from)focus.lerpVectors(a.from,a.to,v);
 else {yaw=a.yaw+a.turn*v;pitch=a.pitch+a.lift*v}
 viewChanged=true;if(u===1)aiming=null;
}
function integrateKeys(){
 if(motionTime===null||shifting||isModal()||document.hidden)return;
 const now=performance.now(),dt=(now-motionTime)*.001;
 if(dt>0){move(Math.min(dt,.85));motionTime=now;lastNavigation=now}
}
function whichKey(e){
 if(e.key?.startsWith('Arrow'))return e.key;
 if(e.code&&e.code!=='Unidentified')return e.code;
 if(e.key==='Shift')return 'ShiftLeft';
 if(e.key===' ')return 'Space';
 return /^[a-z]$/i.test(e.key)?'Key'+e.key.toUpperCase():e.key
}
initShow();
window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 const code=whichKey(e);
 if(isModal()){if(code==='KeyM')modal('map');return}
 if(code==='Escape'&&walking){e.preventDefault();halt();return}
 if(code==='Escape'&&document.body.classList.contains('clean')){clean();return}
 if(code==='Escape'&&closeView){inspect();return}
 if(commands[code]){e.preventDefault();if(!e.repeat)commands[code]();return}
 if(code==='ShiftLeft'||code==='ShiftRight'){held.add(code);return}
 if(!walks.has(code))return;
 e.preventDefault();
 integrateKeys();
 if(shifting||e.repeat||held.has(code))return;
 halt();if(aiming)steer(Infinity);
 const first=![...held].some(k=>walks.has(k));
 const quick=previousTap?.code===code&&e.timeStamp-previousTap.time<=tapInterval;
 previousTap={code,time:e.timeStamp};
 if(quick)fastCode=code;
 held.add(code);
 if(first||quick){
  // A light double tap covers a few steps. Holding the second press continues at speed.
  const jump=air?(quick?.068:.026):(quick?.165:.088);
  move(jump);
  lastNavigation=performance.now();motionTime=lastNavigation+1000*jump
 }
},true);
window.addEventListener('keyup',e=>{
 const code=whichKey(e);if(held.has(code))integrateKeys();held.delete(code);if(code===fastCode)fastCode=null;
 if(![...held].some(k=>walks.has(k)))motionTime=null;
 if(walks.has(code)&&!isModal())e.preventDefault()
},true);
function releaseInputs(){
 halt();held.clear();dragPos.clear();motionTime=fastCode=previousTap=aiming=tapPoint=null;resetPad()
}
window.addEventListener('blur',releaseInputs);
document.addEventListener('visibilitychange',()=>{if(document.hidden)releaseInputs()});
function dolly(n){if(air)radius=clamp(radius*Math.exp(n*.0012),155,1790);else zoom=clamp(zoom+n*.03,-25,19);framing();viewChanged=true}
stage.addEventListener('wheel',e=>{e.preventDefault();dolly(e.deltaY)},{passive:false});
$('halt').onclick=halt;
stage.addEventListener('contextmenu',e=>e.preventDefault());
stage.addEventListener('pointerdown',e=>{
 if(shifting||isModal())return;
 stage.focus({preventScroll:true});stage.setPointerCapture(e.pointerId);
 halt();aiming=null;
 tapPoint=!dragPos.size&&(e.button===0||e.button===2)?{id:e.pointerId,lookOnly:e.button===2,x:e.clientX,y:e.clientY,px:e.pointerType==='touch'?8:4}:null;
 dragPos.set(e.pointerId,[e.clientX,e.clientY])
});
stage.addEventListener('pointermove',e=>{
 if(!dragPos.has(e.pointerId))return;
 if(tapPoint){
  if(Math.hypot(e.clientX-tapPoint.x,e.clientY-tapPoint.y)<tapPoint.px)return;
  tapPoint=null
 }
 integrateKeys();
 const [x,y]=dragPos.get(e.pointerId),dx=e.clientX-x,dy=e.clientY-y;
 if(dragPos.size===2){
 const id=Array.from(dragPos.keys()).find(i=>i!==e.pointerId),[a,b]=dragPos.get(id);
 dolly((Math.hypot(x-a,y-b)-Math.hypot(e.clientX-a,e.clientY-b))*3.5)
 }else if(air){azimuth-=dx*.006;inc=clamp(inc+dy*.005,.35,1.55)}
 else if(dx||dy){free();yaw-=dx*.0048;pitch=clamp(pitch+dy*.0048,-1.568,1.568)}
 dragPos.set(e.pointerId,[e.clientX,e.clientY]);viewChanged=true
});
for(const t of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(t,e=>{
 if(!dragPos.delete(e.pointerId))return;
 const p=tapPoint;tapPoint=null;
 if(t==='pointerup'&&p?.id===e.pointerId&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<p.px&&!isModal()&&!shifting)aimAt(e.clientX,e.clientY,p.lookOnly)
});
const pad=$('move');
function resetPad(){stick=[0,0];stickId=-1;$('nub').style.transform='none'}
function padMove(e){if(e.pointerId!==stickId)return;const b=pad.getBoundingClientRect();let x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2;
 const len=Math.max(31,Math.hypot(x,y));stick=[x/len,y/len];$('nub').style.transform='translate('+stick[0]*26+'px,'+stick[1]*26+'px)'}
pad.onpointerdown=e=>{halt();aiming=null;pad.setPointerCapture(e.pointerId);stickId=e.pointerId;padMove(e)};pad.onpointermove=padMove;
pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=resetPad;
window.addEventListener('resize',size);
