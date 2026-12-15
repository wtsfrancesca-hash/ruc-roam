daylight(bridge.hour());
await bridge.stageNote(24,'正在搭建校舍');campus();
await bridge.stageNote(43,'正在布置庭园');eastGarden();campusGround();
await bridge.stageNote(57,'正在布置庭园');field();mingGarden();pool();finishTerrain();
await bridge.stageNote(68,'正在安排人物');optimize();campusLife();
await bridge.stageNote(80,'正在准备光影');
const skyOk=await Promise.race([cloudReady,new Promise(r=>setTimeout(()=>r(false),6000))]);
if(!skyOk){
 const blank=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1);
 blank.needsUpdate=true;skyU.bank.value=blank
}
await bridge.stageNote(90,'正在绘制首景');
