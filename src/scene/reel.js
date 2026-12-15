// One uninterrupted short sequence, driven by the live pedestrian model.
// The offsets control lateral tracking, rise, forward dolly and lens change.
const shots=[
 [3.9,.74,.18,2.34,-1.1],[3.15,-1.41,.15,.66,-.88],[3.28,1.7,.22,2.92,-1.25],
 [3.23,-2.12,.25,.51,-1.52],[2.95,2.11,.48,2.13,-1.52],[3.23,3.4,.42,-1.3,1.52],
 [3.45,-2.6,.21,1.98,-1.27],[3.05,-2.74,.081,1.22,-.81],[3.32,1.1,.34,1.75,-1.34],
 [4.28,-.77,.17,.43,-.89],[3.22,.68,.094,-.63,1.14],[3.86,4.3,.62,3.34,-1.58],
 [3.25,-2.26,.28,1.63,-1.4],[3.84,.58,.1,.61,-.59]
];
let reel=null,idleAlarm=0;
function revealUI(){
 document.body.classList.remove('quiet');
 clearTimeout(idleAlarm);
 idleAlarm=setTimeout(()=>{
  if(!air&&!isModal()&&!dragPos.size&&stickId===-1&&!document.querySelector('button:focus-visible,#track:hover')){
   document.body.classList.add('quiet')
  }
 },reel?1510:3400)
}
function stopReel(reset=false){
 if(!reel)return;
 const r=reel;reel=null;document.body.classList.remove('screening');
 $('veil').style.opacity='0';
 if(r.music&&soundChoice===null)playScore(false);
 if(reset){setPos(stops[current][2]);zoom=0;framing()}
 nameScene();revealUI()
}
function switchReel(){
 if(isModal()||shifting)return;
 if(reel)return stopReel(true);
 go(0,false,true);
 reel={index:0,sec:0,music:soundChoice!==false};
 if(reel.music){score.currentTime=142.9;playScore(true)}
 document.body.classList.add('screening');nameScene();revealUI();
 advanceReel(0)
}
function advanceReel(dt){
 if(!reel)return;
 let r=reel;r.sec+=dt;
 if(r.sec>=shots[r.index][0]){
  r.sec-=shots[r.index][0];
  if(++r.index>=shots.length){stopReel(true);return}
  current=r.index;nameScene()
 }
 const [duration,slide,rise,dolly,lens]=shots[current],f=r.sec/duration;
 const u=(f-.5)+.032*Math.sin(f*TAU);
 let v=stops[current][2],dx=v[3]-v[0],dz=v[5]-v[2],l=Math.hypot(dx,dz);
 const x=v[0]+u*(dolly*dx-slide*dz)/l,z=v[2]+u*(dolly*dz+slide*dx)/l;
 setPos([x,v[1]+u*rise,z,v[3],v[4],v[5],v[6]+u*lens]);
 framing();viewChanged=true;
 $('bar').style.width=(current+f)*100/shots.length+'%';
 const fade=Math.min(r.index?r.sec:1,r.index===shots.length-1?1:duration-r.sec);
 $('veil').style.opacity=String(.49*Math.max(0,1-fade/.19)**2)
}
function reelUI(){
 $('film').innerHTML=reel?'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="1"/></svg>退出放映':'<svg viewBox="0 0 24 24"><rect x="1.6" y="4.3" width="20.8" height="15.4" rx="2"/><path d="M10 8.6l5.2 3.4-5.2 3.4z" fill="currentColor" stroke-width="1"/></svg>十四景短片';
 $('film').setAttribute('aria-label',reel?'退出放映':'播放十四景短片');
 $('film').setAttribute('aria-pressed',String(!!reel));
 const sceneEl=$('scene'),label=air?'air':String(current);
 if(sceneEl.dataset.view!==label){
  sceneEl.dataset.view=label;sceneEl.classList.remove('written');
  void sceneEl.offsetWidth;sceneEl.classList.add('written')
 }
}
function initShow(){
 $('film').onclick=switchReel;
 window.addEventListener('keydown',e=>{
  revealUI();
  if(isModal()||!reel||['KeyC','KeyB','KeyF','KeyH','KeyL'].includes(e.code))return;
  stopReel(true);
  if(e.key==='Escape'||e.code==='Space'){e.preventDefault();e.stopImmediatePropagation()}
 },true);
 window.addEventListener('pointermove',revealUI,{passive:true});
 window.addEventListener('pointerdown',e=>{
  let onStage=e.target===stage;
  const edgeTouch=onStage&&e.pointerType==='touch'&&document.body.classList.contains('quiet')&&(e.clientY>innerHeight*.71||e.clientY<innerHeight*.19);
  revealUI();
  if(edgeTouch){e.preventDefault();e.stopImmediatePropagation();return}
  if(reel&&!e.target.closest('#film,#full,#music,#light,#return'))stopReel(true)
 },true);
 window.addEventListener('wheel',()=>{if(reel)stopReel(true);revealUI()},{passive:true,capture:true});
 document.addEventListener('focusin',revealUI);
 document.addEventListener('pointerup',revealUI);
 window.addEventListener('resize',revealUI);
 document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',revealUI));
 revealUI()
}

