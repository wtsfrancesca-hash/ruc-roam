let last=0,painted=0,lastMap=0,lastNavigation=0;
function tick(ms){
 if(stopped)return;requestAnimationFrame(tick);
 const dt=last?Math.min(reel?.25:.11,(ms-last)/1000):.016;last=ms;if(isModal()||document.hidden||shifting)return;
 moveSun(ms);
 const active=!!reel||playing||!!walking||!!aiming||motionTime!==null||stickId!==-1;
 if(active){
  if(reel)advanceReel(dt);else follow(dt);const now=performance.now();steer(now);advanceWalk(now);
  if(motionTime!==null)integrateKeys();else if(stickId!==-1)move(dt);
  lastNavigation=ms
 }
 // Pointer and wheel changes set viewChanged directly. A held, still pointer
 // and a paused aerial view need no extra frames.
 if(!viewChanged&&(air||(!active&&(ms-painted<65||(ms-lastNavigation>9000&&!liveStudents)))))return;
 if(viewChanged){look();pins();if(ms-lastMap>60||!active){paintMap(false);lastMap=ms}}
 draw(ms*.001);viewChanged=false;painted=ms
}

daylight(bridge.hour());campusIdentity();size();go(bridge.index(),false,true);look();paintMap(false);
soundChoice=bridge.sound();showAudio(!score.paused);
draw(0);
if(bridge.gl.isContextLost()||brokenShader||bridge.gl.getError()!==bridge.gl.NO_ERROR)throw Error('WebGL initialization');
return ()=>{revealUI();requestAnimationFrame(tick)}
};
