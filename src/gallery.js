(()=>{
 const by=id=>document.getElementById(id),shell=by('boot'),photo=by('still'),button=by('launch'),setting=by('planB');
 const audio=by('score'),status=by('portalStatus'),strip=by('ribbon');
 const scenes=window.tourPhotos,extra=by('extra9');let focused=false;
 const under=document.createElement('img');
 under.id='priorFrame';under.alt='';photo.before(under);
 let swap=0,readySrc=photo.getAttribute('src');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const evening=by('evening'),division=by('division'),selector=by('timePick');
 const params=new URLSearchParams(location.search),hours=['day','both','dusk'];
 let hour=hours.includes(params.get('time'))?params.get('time'):'day',divide=50;
 let lastSingle=hour==='dusk'?1:0;
 function placeLine(v){
  divide=Math.max(3,Math.min(97,v));shell.style.setProperty('--split',divide+'%');
  division.setAttribute('aria-valuenow',String(Math.round(divide)));
  division.setAttribute('aria-valuetext','晴日 '+Math.round(divide)+'%，黄昏 '+(100-Math.round(divide))+'%')
 }
 function timeMode(mode){
  hour=mode;
  if(hour!=='both')lastSingle=+(hour==='dusk');
  selector.style.setProperty('--pos',String(hours.indexOf(hour)));
  Array.from(selector.children).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.hour===hour)));
  const visible=!!evening.getAttribute('src');
  shell.dataset.hour=visible?hour:'day';
  division.hidden=hour!=='both'||!visible;
  if(hour!=='both')shell.classList.remove('dragLight')
 }
 function selectHour(mode){
  timeMode(mode);
  if(!evening.getAttribute('src'))display(current,focused)
 }
 for(const b of selector.children)b.onclick=()=>selectHour(b.dataset.hour);
 const setByPointer=e=>placeLine(100*e.clientX/innerWidth);
 division.onpointerdown=e=>{
  if(e.button!==0)return;
  pause();division.setPointerCapture(e.pointerId);shell.classList.add('dragLight');setByPointer(e)
 };
 division.onpointermove=e=>{if(division.hasPointerCapture(e.pointerId))setByPointer(e)};
 division.onlostpointercapture=()=>shell.classList.remove('dragLight');
 function showFrame(src,dark,title){
  const id=++swap,first=!evening.getAttribute('src');
  const load=uri=>{const img=new Image();img.src=uri;return img.decode()};
  const reveal=()=>{
   if(swap!==id)return;
   const changed=photo.getAttribute('src')!==src;
   if(changed){
    under.src=hour==='dusk'&&evening.getAttribute('src')?evening.src:readySrc;
    photo.src=src;photo.alt=title;readySrc=src;
   }
   evening.src=dark;
   timeMode(hour);
   if(changed&&!reduced.matches&&photo.animate){
    const anim={duration:first?260:480,easing:'ease-out'};
    if(hour!=='dusk')photo.animate([{opacity:.07},{opacity:1}],anim);
    if(hour==='dusk')evening.animate([{opacity:0},{opacity:1}],anim);
    by('portalTitle').animate([{opacity:.18,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:385,easing:'ease-out'})
   }
  };
  Promise.all([load(src),load(dark)]).then(reveal).catch(()=>{
   if(id!==swap)return;
   evening.removeAttribute('src');timeMode('day');
   photo.src=src;photo.alt=title;readySrc=src;
   status.textContent='光影对照未能加载，请切换景点重试。'
  })
 }
 let current=0,slide=0,mode='cover',basic=true,waiting=0,loadVersion=0,selected=false;
 const portraitMode=matchMedia('(max-aspect-ratio:41/50)');
 portraitMode.addEventListener('change',()=>{if(mode!=='ready')display(current,focused)});
 function display(i,detail=false){
  current=(i+scenes.length)%scenes.length;
  const [title,,src,en]=scenes[current];
  const frame=scenes[current],label=current===4?'俯瞰草坪':'海棠特写';
  focused=!!(detail&&frame[5]);
  extra.hidden=!frame[5];extra.setAttribute('aria-pressed',String(focused));
  extra.querySelector('span').textContent=focused?'返回全景':label;
  extra.querySelector('path').setAttribute('d','M15.5 15.5l6 6M7 10h6'+(focused?'':'M10 7v6'));
  const small=portraitMode.matches;
  const dusk=focused?frame[small?10:9]:frame[small?8:7];
  showFrame(focused?frame[small?6:5]:small?frame[4]:src,dusk,focused?title+' · '+label:title);
  window.landmarkDrawing(by('portalMark'),current);
  strip.style.setProperty('--path',100*current/(scenes.length-1)+'%');
  by('spotIndex').textContent=String(current+1).padStart(2,'0');
  by('spotCN').textContent=title;by('spotEN').textContent=en;
  Array.from(strip.children).forEach((b,j)=>b.setAttribute('aria-current',String(j===current)))
 }
 scenes.forEach((s,i)=>{
  const tab=document.createElement('button');tab.setAttribute('aria-label',s[0]);tab.dataset.label=s[0];
  tab.onclick=()=>{pause();display(i)};strip.appendChild(tab)
 });
 function pause(){
  clearInterval(slide);slide=0;
  by('slidePlay').querySelector('span').textContent='自动赏景';
  by('slidePlay').querySelector('path').setAttribute('d','M5 4l14 8-14 8Z')
 }
 extra.onclick=()=>{pause();display(current,!focused)};
 function turn(d){pause();display(current+d)}
 by('prior9').onclick=()=>turn(-1);by('next9').onclick=()=>turn(1);
 by('slidePlay').onclick=()=>{
  if(slide)return pause();
  by('slidePlay').querySelector('span').textContent='暂停赏景';
  by('slidePlay').querySelector('path').setAttribute('d','M7 4v16M17 4v16');
  display(current+1);slide=setInterval(()=>display(current+1),4050);
 };
 by('portalSound').onclick=()=>{
  selected=true;
  if(audio.paused){audio.volume=.64;audio.play().catch(()=>{status.textContent='配乐未能播放，仍可继续游览。'})}else audio.pause()
 };
 for(const k of ['pause','playing'])audio.addEventListener(k,()=>{
  by('portalSound').setAttribute('aria-pressed',String(!audio.paused));
  by('portalSound').setAttribute('aria-label',audio.paused?'播放配乐':'暂停配乐');
  by('portalSound').querySelector('span').textContent=audio.paused?'配乐':'暂停配乐'
 });
 const option=()=>{
  setting.querySelector('span').textContent=basic?'轻量模式':'高清模式';
  setting.title=basic?'切换为高清光影':'切换为轻量渲染';
 };
 setting.onclick=()=>{basic=!basic;option()};option();
 placeLine(50);timeMode(hour);
 const requested=Number(new URLSearchParams(location.search).get('spot'));
 display(Number.isInteger(requested)&&requested>=1&&requested<=scenes.length?requested-1:0,new URLSearchParams(location.search).get('detail')==='1');
 let startX=null;
 shell.addEventListener('touchstart',e=>{startX=e.target===photo?e.touches[0].clientX:null},{passive:true});
 shell.addEventListener('touchend',e=>{if(startX!==null){let dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>38)turn(dx>0?-1:1);startX=null}},{passive:true});
 window.addEventListener('keydown',e=>{
  if(mode==='ready')return;
  e.stopImmediatePropagation();
  if(e.code==='KeyL'){
   e.preventDefault();if(!e.repeat)selectHour(hour==='day'?'dusk':'day');return
  }
  if(!division.hidden&&e.target===division){
   if(['ArrowLeft','ArrowDown','ArrowRight','ArrowUp','Home','End'].includes(e.code)){
    e.preventDefault();pause();
    placeLine(e.code==='Home'?3:e.code==='End'?97:divide+(['ArrowRight','ArrowUp'].includes(e.code)?3:-3));return
   }
  }
  if(['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','KeyQ','KeyE'].includes(e.code)){
   e.preventDefault();turn(['ArrowLeft','ArrowUp','KeyQ'].includes(e.code)?-1:1)
  }else if(e.code==='Enter'&&e.target.tagName!=='BUTTON')button.click()
  else if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();by('slidePlay').click()}
  else if(e.code==='Escape'&&mode==='loading')cancel();
 },true);
 function cancel(){
  if(mode!=='loading')return;
  mode='cover';loadVersion++;clearTimeout(waiting);
  if(window.shutdownCampus){window.shutdownCampus();window.shutdownCampus=null}
  resetButton();status.textContent='已返回图集，可继续翻看十四景。'
 }
 function resetButton(){
  button.disabled=false;button.querySelector('span').textContent='进入 3D 漫游';setting.disabled=false
 }
 function fail(reason,hard=false){
  const wasIn=mode==='ready';mode='gallery';loadVersion++;clearTimeout(waiting);basic=true;option();resetButton();
  shell.classList.remove('away');shell.hidden=false;document.body.classList.remove('quiet','clean');
  by('tour9').inert=true;
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  if(window.shutdownCampus){window.shutdownCampus();window.shutdownCampus=null}
  status.textContent=reason;
  if(hard||wasIn){
   button.querySelector('span').textContent='重新打开';
   button.onclick=()=>location.reload()
  }
 }
 const stage=by('stage');
 stage.addEventListener('webglcontextlost',()=>fail('3D 已暂停。当前可直接浏览十四景，也可以重新打开。',true));
 async function stageNote(n,label){
  if(mode!=='loading')throw new Error('stopped');
  button.querySelector('span').textContent=label;
  await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,12)));
  if(mode!=='loading')throw new Error('stopped')
 }
 async function enter(){
  if(mode==='loading'||mode==='ready')return;
  pause();status.textContent='';mode='loading';button.disabled=true;setting.disabled=true;
  const rev=++loadVersion;
  waiting=setTimeout(()=>{if(rev===loadVersion&&mode==='loading')status.textContent='正在准备 3D 场景，仍可翻看各景。按 Esc 可取消。'},6500);
  let started=false;
  try{
   await stageNote(0,'正在准备');
   // Desktop direct rendering benefits from MSAA on narrow mullions.
   // The high-quality pipeline uses its own multisampled framebuffer.
   const msaa=basic&&Math.min(innerWidth,innerHeight)>500;
   const context=aa=>stage.getContext('webgl2',{alpha:false,antialias:aa,powerPreference:'high-performance',preserveDrawingBuffer:false});
   const gl=context(msaa)||(msaa&&context(false));
   if(!gl){fail('当前浏览器未开启 WebGL 2，可先浏览十四景。请在支持硬件加速的浏览器中打开 3D 漫游。');return}
/* @load-scene */
   if(rev!==loadVersion)return;
   if(!window.startCampus)throw new Error('No scene');
   started=true;
   const control=await window.startCampus({gl,basic,stageNote,scenes,index:()=>current,hour:()=>hour==='both'?(divide===50?lastSingle:+(divide<50)):lastSingle,sound:()=>selected?!audio.paused:null,fail});
   if(rev!==loadVersion)return;
   pause();mode='ready';clearTimeout(waiting);status.textContent='';by('tour9').inert=false;button.blur();
   shell.classList.add('away');setTimeout(()=>{if(mode==='ready')shell.hidden=true},450);
   control();
  }catch(e){
   if(rev!==loadVersion)return;
   console.error(e);
   fail(started?'浏览器未能完成 3D 渲染，可重新打开或继续赏景。':'未能读取 3D 文件，请重试或打开离线完整版。',started)
  }
 }
 button.onclick=enter
})();
