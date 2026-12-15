// A crabapple spray: small loosely overlapping flowers in groups of 3–6,
// closed buds on the tips, young leaves underneath. The same cutout is used
// in the shadow pass. The seed is deliberately independent of the rest of campus.
const malusTips=[];
function malusMaterial(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=640;
 const a=canvas.getContext('2d');let seed=1691;
 const rn=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function ellipse(x,y,r,h,t,c){
  a.beginPath();a.fillStyle=c;a.ellipse(x,y,r,h,t,0,TAU);a.fill()
 }
 function line(x,y,u,v,w,c){
  a.strokeStyle=c;a.lineWidth=w;a.lineCap='round';a.beginPath();a.moveTo(x,y);a.lineTo(u,v);a.stroke()
 }
 function bloom(x,y,s,t){
  const b=rn();
  if(b<.22){
   ellipse(x,y,4.8*s,7*s,t,'#b02c4c');
   ellipse(x-1.5*s,y-s,3.4*s,5*s,t,'#e9718b');return
  }
  const f=b>.68?['#eeb6c4','#ffdfdf','#fff6ea']:b>.40?['#d790a1','#ffced4','#ffebe9']:['#b6657f','#ee9cae','#ffced3'];
  const tilt=.56+.43*rn();
  for(let j=0;j<5;j++){
   const r=t+TAU*j/5,u=x+5.7*s*Math.cos(r),v=y+tilt*5.7*s*Math.sin(r);
   ellipse(u,v,6.9*s,5.6*s*tilt,r,f[0]);
   ellipse(u,v-s*.86,5.9*s,5*s*tilt,r,f[Math.sin(r)<-.12?2:1]);
  }
  ellipse(x,y,2.65*s,2.34*s*tilt,0,'#b64b57');
  for(let j=0;j<4;j++)ellipse(x+Math.sin(j*1.69)*s*2.1,y+Math.cos(j*1.69)*s*1.6,1.1*s,1.1*s,0,'#ffe1a2')
 }
 const clusters=[];
 for(let j=0;j<18;j++){
  const t=j*2.4+.36*rn(),r=(.48+.52*rn())*247,dx=Math.cos(t),dy=Math.sin(t);
  let x=319+dx*r*.09,y=348+dy*r*.09;
  for(let i=1;i<=6;i++){
   const u=320+dx*r*i/6+(rn()-.5)*60,v=334+dy*r*i/6+(rn()-.5)*55-27*i/6;
   line(x,y,u,v,4.5-i*.52,i%2?'#614734':'#573936');
   const D=rn()*TAU;
   for(let n=0;n<6;n++){
    let t=D+n*2.4,co=Math.cos(t),si=Math.sin(t),s=17+11*rn(),m=rn();
    let lx=u+s*co,ly=v+s*si;
    ellipse(lx,ly,s*1.06,s*.39,t,['#43542d','#676b32','#91a04f','#805b38','#798d42'][Math.floor(5*m)]);
    line(u,v,lx+s*co*.95,ly+s*si*.95,1.1,'#9e9d57');
   }
   if(i>=2||rn()>.62)clusters.push([u,v,i]);
   x=u;y=v
  }
 }
 for(const [x,y,i] of clusters){
  for(let j=0;j<5;j++){
   const d=rn()*TAU,r=rn()*33;
   bloom(x+Math.cos(d)*r,y+Math.sin(d)*r,(.58+.62*rn())*(i>3?1.02:.9),d)
  }
 }
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;
 const mat=leafMat.clone();mat.map=tex;mat.alphaTest=.31;
 mat.onBeforeCompile=leafMat.onBeforeCompile;
 return mat
}
function flowerBough(k,x,y,z,tx,ty,tz,r,turn){
 const rad=r*.84;
 for(let i=0;i<6;i++){
  const a=turn+i*2.399,u=.48+i*.091;
  const px=lerp(x,tx,u),py=lerp(y,ty,u),pz=lerp(z,tz,u);
  const dx=px+Math.cos(a)*rad*.29,dy=py+rad*(.07+i*.043),dz=pz+Math.sin(a)*rad*.29;
  k.beam(px,py,pz,dx,dy,dz,.021,'#63433b',5);
  const w=rad*(.66+.19*Math.sin(a*2));
  malusTips.push([dx,dy,dz,w,w*.89,i<2?'#debfc1':i<4?'#f4ddde':'#fffaf4',a,.24*Math.sin(a),.49*Math.sin(turn+i)])
 }
}
function blossoming(x,y,z,w,h,c,a,t,r){
 // A small shadowed leaf core with lighter flower-laden twigs on the outside.
 spray(x,y-.11,z,w*.55,h*.48,'#6c803e',a,t,r);
 malusTips.push([x,y+.14,z,w*.76,h*.65,'#fff5f5',a,t,.48*Math.sin(2*r)])
}

