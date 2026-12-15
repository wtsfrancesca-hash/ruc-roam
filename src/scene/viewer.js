const icons={
 inspect:'<circle cx="10" cy="10" r="6.9"/><path d="M15.3 15.3l6 6M7 10h6M10 7v6"/>',
 back:'<path d="M3 9h11a6 6 0 1 1 0 12h-2M9 3 3 9l6 6"/>',
 top:'<path d="m2 8 10-5 10 5-10 5ZM2 12l10 5 10-5M2 16l10 5 10-5"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
 set:'<path d="M2 18h20M5 21h14M6 15a6 6 0 0 1 12 0M12 2v4m-9 1 3 2m15-2-3 2"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.5 2.6C12 12.4 12 12.6 12 14m0 3h.01"/>',
 full:'<path d="M9 4H4v5m16 0V4h-5M9 20H4v-5m16 0v5h-5"/>',
 expand:'<path d="M9 20H4v-5M20 9V4h-5m5 0-6 6M4 20l6-6"/>',
 play:'<path d="M6 4l13 8-13 8z"/>',pause:'<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>',
 prev:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',
 close:'<path d="M6 6l12 12m0-12L6 18"/>',drag:'<rect x="5.2" y="2" width="13.6" height="20" rx="6.8"/><path d="M12 7v3"/>',
 eye:'<path d="M1.5 12Q12-3 22.5 12 12 27 1.5 12Z"/><circle cx="12" cy="12" r="3.4"/>',
 walk:'<circle cx="14" cy="4" r="1.7"/><path d="M6 13 8 9l5-2 3 4 3 1m-6-4-2 6 4 3 1 5m-5-8-2 5-4 2"/>'
};
function ico(name){return '<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[name]+'</svg>'}
for(let name of ['prev','next','help','full'])$(name).innerHTML=ico(name);
$('return').innerHTML=ico('eye');document.querySelectorAll('.close').forEach(b=>{b.innerHTML=ico('close');b.onclick=()=>b.closest('dialog').close()});
function instructions(){ $('hint').innerHTML=air?'<span>'+ico('drag')+' 拖动旋转</span><span>滚轮缩放</span><span>点选地标前往</span>':closeView?'<span>单击对准 · 拖动环顾</span><span>按 Z 返回全景</span>':'<span class="keys"><strong>↑↓←→</strong> 移动 · 连按快走</span><span>'+ico('drag')+' 单击前往 · 拖动环顾</span>'}
$('landNow').innerHTML=ico('walk')+'回到地面';
const score=$('score');
let soundChoice=null,volumeFade=0,sceneFov=51;
function showAudio(on){
 const b=$('music');b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));
 b.title=(on?'暂停':'播放')+'配乐《明德秋光》 (B)';b.setAttribute('aria-label',b.title)
}
function playScore(on){
 clearInterval(volumeFade);
 if(on){
  if(score.paused)score.volume=.002;
  score.play().catch(()=>showAudio(false))
 }
 const dest=on?.66:0,base=score.volume;
 let n=0;volumeFade=setInterval(()=>{
  score.volume=clamp(lerp(base,dest,++n/16),0,1);
  if(n>=16){clearInterval(volumeFade);if(!on)score.pause()}
 },on?60:24);
 showAudio(on)
}
function switchAudio(){soundChoice=!$('music').classList.contains('on');playScore(soundChoice)}
score.onpause=()=>showAudio(false);score.onplaying=()=>showAudio(true);$('music').onclick=switchAudio;
const angles=v=>[Math.atan2(v[3]-v[0],v[2]-v[5]),Math.atan2(v[4]-v[1],Math.hypot(v[3]-v[0],v[5]-v[2]))];
const delta=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)),fmt=i=>String(i+1).padStart(2,'0');
let closeView=null;
let current=0,air=false,flying=false,playing=false,rest=0,travel=0,speed=1,ended=false,manual=false,yaw=0,pitch=0,zoom=0,nav=0,shifting=false;
let azimuth=.035,inc=.98,radius=928,focus=V(636,0,742),held=new Set(),dragPos=new Map(),stick=[0,0],stickId=-1,viewChanged=true,stay=false;
const landscape=stops.map(a=>a[2]);
let tall=false;
const dwell=[2.9,3.3,4.3,5,4.1,4,4.3,3.6,4.2,5.4,3.6,6.3,5.7,0];
const routes=vias.map((via,i)=>{
 const keys=[stops[i][2],...via,stops[i+1][2]];
 const segs=[];let dur=0;
 for(let j=0;j<keys.length-1;j++){
 const a=keys[j],b=keys[j+1],a0=angles(a),b0=angles(b);
 let dt=Math.max(1.5,Math.hypot(a[0]-b[0],a[2]-b[2])/(i===6?4.25:i===0||i===9||i===11?4.5:i===10&&j<6?4:8.4),Math.abs(delta(a0[0],b0[0]))*1.29);
 segs.push({t:dur,dt,a:a0,b:b0});dur+=dt
 }
 return {keys,segs,dur,curve:new T.CatmullRomCurve3(keys.map(v=>V(...v.slice(0,3))),false,'centripetal')}
});
const durationFactor=(382.6-dwell.reduce((a,b)=>a+b,0))/routes.reduce((n,r)=>n+r.dur,0);
for(const r of routes){
 r.dur*=durationFactor;
 for(const s of r.segs){s.dt*=durationFactor;s.t*=durationFactor}
}
const setPos=v=>{sceneFov=v[6];camera.position.set(...v.slice(0,3));[yaw,pitch]=angles(v)};
function look(){
 if(air){camera.position.copy(focus).add(V(radius*Math.sin(azimuth)*Math.cos(inc),radius*Math.sin(inc),radius*Math.cos(azimuth)*Math.cos(inc)));camera.lookAt(focus)}
 else {camera.rotation.order='YXZ';camera.rotation.set(pitch,-yaw,0,'YXZ')}
 if(!air)shiftLens();
 camera.updateMatrixWorld()
}
function size(){
 // The two cameras share a single drawing buffer. Keep its density independent
 // of the previous view's frame times, including the first frame after landing.
 const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight);
 const basic=typeof lite!=='undefined'&&lite;
 const maxPixels=basic?1920*1080:2560*1440;
 const ratio=Math.min(devicePixelRatio||1,basic?1.75:2,Math.sqrt(maxPixels/(w*h)));
 renderer.setDrawingBufferSize(w,h,ratio);
 camera.aspect=w/h;
 if(tall!==(camera.aspect<=.82)){
  tall=!tall;
  stops.forEach((a,i)=>{a[2]=tall?portraits[i]:landscape[i]});
  // Keep both ends of each walk on the selected viewpoint after rotation.
  routes.forEach((r,i)=>{
   const a=stops[i][2],b=stops[i+1][2];
   r.keys[0]=a;r.keys[r.keys.length-1]=b;
   r.curve.points[0].set(...a.slice(0,3));r.curve.points[r.curve.points.length-1].set(...b.slice(0,3));
   r.segs[0].a=angles(a);r.segs[r.segs.length-1].b=angles(b)
  });
  if(!air&&!closeView&&!manual&&!travel&&!reel)setPos(stops[current][2])
 }
 framing();if($('map').open)paintMap(true);viewChanged=true
}
function framing(){
 let aspect=camera.aspect;
 let detailFov;
 if(closeView){
  let fit=[.55,1.36,1.36,.57,1.09,1.55,1.38,1.32,1.35,.6,1.46,.62,.56,1.41][current];
  const a=Math.max(1,fit/aspect);
  detailFov=clamp(2*Math.atan(Math.tan(sceneFov*PI/360)*a)*180/PI+zoom,14,108)
 }
 camera.fov=closeView?detailFov:air?clamp(49+Math.max(0,1.42-aspect)*44,44,94):clamp(sceneFov+(tall?Math.max(0,.49-aspect)*42:Math.max(0,1.56-aspect)*32)+zoom,27,104);
 camera.near=air?Math.max(1,radius*.026):.19;camera.updateProjectionMatrix()
}
function isModal(){return stopped|| $('map').open||$('instructions').open}
function enRoute(){
 const inTransit=(playing||stay)&&travel>1.7&&routes[current]&&travel<routes[current].dur-1;
 document.body.classList.toggle('passing',!!inTransit);
 if(inTransit){
  const index=current+1,t=travel/routes[current].dur,next=stops[index][0];
  let line='前往'+next;
  if(current===1&&t>.12&&t<.82)line='绕过校训石，沿求是园向西';
  if(current===2&&t>.35)line='沿林荫道北行，望向崇德楼东侧';
  if(current===3&&t>.27&&t<.62)line='经过逸夫会堂前的弧形柱廊';
  if(current===3&&t>=.62)line='沿树荫走向教二草坪';
  if(current===4)line='向北转，望向海棠树间的藏书馆';
  if(current===5&&t>.15&&t<.76)line='沿藏书馆东侧向北';
  if(current===6)line='沿门前步道向左直达国学馆';
  if(current===7&&t>.22&&t<.74)line='沿汇贤路向西';
  if(current===7&&t>=.74&&t<.91)line='转向田径场西侧';
  if(current===10&&t<.27)line='穿过百家廊';
  if(current===10&&t>=.27&&t<.78)line='沿汇贤路向西';
  if(current===12&&t>.8)line='回望明德楼';
  const title=line+'　·　'+fmt(index)+'  '+next;
  if($('transit').dataset.title!==title){
   $('transit').dataset.title=title;$('transit').innerHTML='<span>'+fmt(current)+'　⟶　'+fmt(index)+'</span>'+line
  }
 }
}
function leaveDetail(){
 if(!closeView)return;
 const old=closeView;closeView=null;
 camera.position.copy(old.pos);yaw=old.yaw;pitch=old.pitch;zoom=old.zoom;sceneFov=old.fov;
 manual=old.manual;stay=old.stay;ended=old.ended;travel=old.travel;rest=old.rest;
 framing();nameScene()
}
function inspect(){
 if(air||isModal()||shifting)return;
 if(closeView){transition(leaveDetail);return}
 transition(()=>{
  if(playing&&soundChoice===null)playScore(false);
  closeView={pos:camera.position.clone(),yaw,pitch,zoom,fov:sceneFov,manual,stay:stay||playing,ended,travel,rest};
  travel=rest=0;manual=playing=stay=ended=false;zoom=0;
  setPos(tall&&current===5?[767.92,3.7,864,776.33,5.8,852.2,28]:details[current]);framing();nameScene()
 })
}
function nameScene(){
 document.body.classList.toggle('inspecting',!!closeView);
 const label=closeView?'返回全景':current===4?'草坪全貌':current===5?'海棠与题字':'题字特写';
 $('inspect').innerHTML=ico(closeView?'back':'inspect')+'<span>'+label+'</span>';
 $('inspect').title=label+' (Z)';
 $('inspect').setAttribute('aria-pressed',String(!!closeView));
 $('inspect').setAttribute('aria-label',label);
 enRoute();
 const a=stops[current];$('title').textContent=air?'中关村校区':a[0];$('caption').textContent=air?'拖动旋转校园，点选楼名回到地面。':a[1];
 $('no').textContent=air?'CAMPUS':fmt(current);$('bar').style.width=((current+((playing||stay)&&routes[current]?travel/routes[current].dur:0))/(stops.length-1))*100+'%';
 window.landmarkDrawing($('sceneMark'),air?-1:current);
 $('english').textContent=air?'Zhongguancun Campus':a[4];
 document.querySelectorAll('#track button').forEach((b,i)=>{b.classList.toggle('active',current===i);b.classList.toggle('seen',i<current)});
 $('mode').textContent=air?'校园俯瞰':playing?'自动漫游':ended?'漫游结束':manual?'自由行走':'校园漫步';
 $('play').innerHTML=ico(playing?'pause':'play')+(playing?'暂停漫游':ended||current===stops.length-1?'重新漫游':stay?'继续漫游':'自动漫游');
 $('speed').hidden=!playing&&!stay;
 const preloads=$('track').querySelectorAll('aside img');
 if(preloads.length&&$('track').dataset.sun!==String(period)){
  $('track').dataset.sun=String(period);
  preloads.forEach((img,j)=>{if(period||img.getAttribute('src')!==campusAlbum[j][2])img.src=campusAlbum[j][period?7:2]})
 }
 $('light').innerHTML=ico(period?'set':'sun')+'<span>'+(period?'黄昏':'晴日')+'</span>';
 $('light').title=(period?'切换到晴日':'切换到黄昏')+' (L)';
 $('light').setAttribute('aria-label',$('light').title);
 $('fly').innerHTML=ico(air?'walk':'top')+'<span>'+(air?'步行':'俯瞰')+'</span>';
 document.body.classList.toggle('air',air);
 $('tags').hidden=!air;instructions();reelUI();
 Array.from($('places').children).forEach((b,i)=>b.classList.toggle('active',i===current));
 viewChanged=true
}
function transition(fn){
 if(shifting)return;releaseInputs();shifting=true;$('veil').style.opacity='.84';
 setTimeout(()=>{if(stopped)return;fn();look();pins();draw(performance.now()/1000);viewChanged=false;$('veil').style.opacity='0';shifting=false},158)
}
function go(i,andPlay=false,cut=false){
 if($('map').open)$('map').close();
 const change=()=>{
 releaseInputs();closeView=null;air=false;current=(i+stops.length)%stops.length;setPos(stops[current][2]);zoom=0;framing();
 playing=andPlay;manual=ended=stay=false;travel=0;rest=andPlay?dwell[current]:0;nameScene();viewChanged=true
 };
 if(cut)change();else transition(change)
}
function aerial(){
 if(air)return go(current);
 transition(()=>{closeView=null;air=true;travel=0;playing=manual=stay=ended=false;radius=innerWidth<innerHeight?1400:925;azimuth=.018;inc=1.087;focus.set(640,0,765);framing();nameScene()})
}
function togglePlay(){
 if(air||shifting)return;
 releaseInputs();if(closeView)leaveDetail();
 if(!playing&&soundChoice!==false)playScore(true);
 if(playing&&soundChoice===null)playScore(false);
 if(!playing&&(current===stops.length-1||(!current&&travel===0))&&soundChoice!==false)score.currentTime=0;
 if(current===stops.length-1)return go(0,true);
 if(manual)return go(current,true);
 playing=!playing;stay=!playing;ended=false;if(playing&&travel===0&&rest===0)rest=dwell[current];nameScene()
}
function free(){
 if(air||manual||closeView)return;
 playing=ended=stay=false;manual=true;travel=rest=0;nameScene()
}
function follow(dt){
 if(!playing)return;
 if(rest>0){rest=Math.max(0,rest-dt*speed);return}
 const r=routes[current];if(!r){playing=false;ended=true;nameScene();return}
 travel+=dt*speed;
 if(travel>=r.dur){
 current++;setPos(stops[current][2]);travel=0;rest=dwell[current];framing();
 if(current===stops.length-1){playing=false;ended=true;if(soundChoice===null)playScore(false)}
 nameScene();return
 }
 let j=r.segs.findIndex(s=>travel<s.t+s.dt);const s=r.segs[j];
 let t=clamp((travel-s.t)/s.dt,0,1),v=t;
 if(j===0)v=v*v*(2-v);if(j===r.segs.length-1)v=1-(1-v)*(1-v)*(1+v);
 camera.position.copy(r.curve.getPoint((j+v)/r.segs.length));
 const prog=travel/r.dur;enRoute();
 $('bar').style.width=((current+prog)/(stops.length-1))*100+'%';
 const angle=prog*prog*(3-2*prog);
 sceneFov=lerp(stops[current][2][6],stops[current+1][2][6],angle);
 // Let both entrances share the frame halfway along the straight walk.
 if(current===6)sceneFov+=12*Math.sin(PI*prog)**2;
 framing();
 const smooth=t*t*(3-2*t);yaw=s.a[0]+delta(s.a[0],s.b[0])*smooth;pitch=lerp(s.a[1],s.b[1],smooth);viewChanged=true
}
function pass(x,z){
 if(x<70||x>1226||z<363||z>1110)return false;
 if(((x-433)/15.6)**2+((z-733)/11.1)**2<1)return false;
 for(let [tx,tz] of treeMarks)if((tx-x)**2+(tz-z)**2<.31)return false;
 for(let a of blocks)if(x>a[0]&&x<a[1]&&z>a[2]&&z<a[3])return false;
 return true
}
function move(dt){
 const key=(...codes)=>codes.some(k=>held.has(k))?1:0;
 let f=key('KeyW','ArrowUp')-key('KeyS','ArrowDown')-stick[1],s=key('KeyD','ArrowRight')-key('KeyA','ArrowLeft')+stick[0];
 if(!f&&!s)return;
 if(closeView)leaveDetail();
 const rapid=held.has(fastCode),norm=Math.max(1,Math.hypot(f,s));
 let mul=dt*(rapid?19.2:key('ShiftLeft','ShiftRight')?15.5:5.8)/norm;
 if(air){let step=dt*radius*(rapid?.82:.3)/norm;focus.x=clamp(focus.x+step*(s*Math.cos(azimuth)-f*Math.sin(azimuth)),100,1180);focus.z=clamp(focus.z-step*(f*Math.cos(azimuth)+s*Math.sin(azimuth)),366,1092);viewChanged=true;return}
 free();
 const len=Math.max(1,Math.ceil(mul*norm/.27)),p=camera.position;let dx=(Math.sin(yaw)*f+Math.cos(yaw)*s)*mul/len,dz=(-Math.cos(yaw)*f+Math.sin(yaw)*s)*mul/len;
 for(let j=0;j<len;j++){if(pass(p.x+dx,p.z))p.x+=dx;if(pass(p.x,p.z+dz))p.z+=dz}
 updateWalker(dt)
}
function updateWalker(dt){
 const p=camera.position;
 p.y=lerp(p.y,1.83+(Math.abs(.711*(p.x-464)+.703*(p.z-688))<26.4&&Math.abs(-.703*(p.x-464)+.711*(p.z-688))<2?.285:0),Math.min(1,dt*6));
 const dist=a=>Math.min(Math.hypot(p.x-a[3][0],p.z-a[3][1]),Math.hypot(p.x-a[2][0],p.z-a[2][2]));
 let next=current;for(let i=0;i<stops.length;i++)if(dist(stops[i])+8<dist(stops[next]))next=i;
 if(current!==next){current=next;nameScene()}viewChanged=true
}
