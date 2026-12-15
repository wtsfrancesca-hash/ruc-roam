function mapPoint(x,z){return [(x-70)/1160,(z-340)/780]}
const mapCoords=stops.map(s=>s[3].slice(0,2));
function shiftDot(i,width){return i===0?10:i===1?-10:i===9&&width<500?7:i===10&&width<500?-7:0}
function paintMap(big=false){
 if(!big||!$('map').open)return;
 const can=$('land'),bounds=can.getBoundingClientRect(),pix=Math.min(devicePixelRatio+1,3);
 let w=bounds.width,h=bounds.height;if(!w||!h)return;
 can.width=Math.round(w*pix);can.height=Math.round(h*pix);
 const ctx=can.getContext('2d');ctx.setTransform(pix,0,0,pix,0,0);const scale=w/1160;
 const xy=(x,z)=>{let [u,v]=mapPoint(x,z);return [w*u,h*v]};
 const rect=(x,z,b,d,c)=>{ctx.fillStyle=c;ctx.fillRect(...xy(x-b/2,z-d/2),w*b/1160,h*d/780)};
 const oval=(x,z,b,d,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(...xy(x,z),b*scale,d*h/780,0,0,TAU);ctx.fill()};
 function dot2(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()}
 ctx.fillStyle='#e0e2ce';ctx.fillRect(0,0,w,h);
 for(let [x,z,b,d] of roads)rect(x,z,b+3,d+3,'#fffef7');
 for(let [x,z] of treeMarks)oval(x,z,4,4,'#b5c39f');
 for(let [x,z,b,d,kind] of plan){rect(x+2,z+4,b,d,'#b8b39e');rect(x,z,b,d,kind===2?'#cfbfa8':x<290&&z<=636?'#ad6550':'#bd8b6b')}
 for(let [r,c] of [[47,'#bc7859'],[37,'#95ad7b']]){rect(524,870,r*2,80,c);for(let a of [-1,1])oval(524,870+a*40,r,r,c)}
 rect(778,926,120,81,'#9ab07f');oval(433,733,19,14,'#69a5a6');
 ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();
 for(let r of routes)for(let p of r.curve.getPoints(120))ctx.lineTo(...xy(p.x,p.z));
 ctx.strokeStyle='#fff7e9';ctx.lineWidth=4;ctx.stroke();ctx.strokeStyle='#a34632';ctx.lineWidth=1.8;ctx.stroke();
 mapCoords.forEach(([x,z],i)=>{
 let [a,b]=xy(x,z),r=clamp(w*.017,7.6,13);
 b+=shiftDot(i,w);
 dot2(a,b,r+1.5,'#fcf6dc');dot2(a,b,r,i===current?'#40211b':'#9f3b2e');
 ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold '+(r+1)+'px sans-serif';ctx.fillText(i+1,a,b+.4)
 });
 if(!air){
 let [x,y]=xy(camera.position.x,camera.position.z);
 ctx.save();ctx.translate(x,y);ctx.rotate(yaw);const r=w<450?6:9;
 ctx.beginPath();ctx.moveTo(0,-1.35*r);ctx.lineTo(r*.81,.98*r);ctx.lineTo(0,.61*r);ctx.lineTo(-.81*r,.98*r);ctx.closePath();
 ctx.strokeStyle='#fffcf0';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#16476d';ctx.fill();ctx.restore()
 }
 ctx.fillStyle='#4e5944';ctx.font='bold 13px Georgia';ctx.textAlign='center';ctx.fillText('N',w-17,16);ctx.beginPath();ctx.moveTo(w-17,23);ctx.lineTo(w-21,35);ctx.lineTo(w-17,32);ctx.lineTo(w-13,35);ctx.fill()
}
for(let i=0;i<stops.length;i++){
 const a=stops[i],b=document.createElement('button'),c=document.createElement('button');
 b.innerHTML='<small>'+fmt(i)+'</small>'+a[0];b.onclick=()=>go(i);$('places').appendChild(b);
 const thumb=document.createElement('button');thumb.style.left=i/(stops.length-1)*100+'%';thumb.setAttribute('aria-label',a[0]);
 thumb.innerHTML='<aside><img alt="" src="'+campusAlbum[i][period?7:2]+'"><em>'+fmt(i)+'</em>'+a[0]+'</aside>';
 thumb.onclick=()=>go(i);$('track').appendChild(thumb);
 c.textContent=a[0];c.onclick=()=>go(i);$('tags').appendChild(c)
}
function pins(){
 if(!air)return;
 const occupied=[],phone=innerWidth<730,step=phone?33:39;
 for(let i of [0,11,2,3,4,5,6,7,8,9,12,13,10,1]){
  const el=$('tags').children[i];let [x,z,y]=stops[i][3];let p=V(x,y,z).project(camera),u=(p.x+1)*innerWidth/2,v=(1-p.y)*innerHeight/2;
  const w=phone?17+stops[i][0].length*13:24+stops[i][0].length*15.3;
  if(p.z>1||v<68||u<24||u>innerWidth-24||v>innerHeight-50){el.hidden=true;continue}
  let cx=clamp(u,w*.5+4,innerWidth-w*.5-4);
  let dv=[0,step,step*2,step*3].find(d=>v-d>(phone?98:120)&&v-d<innerHeight-(phone?100:90)&&!occupied.some(([a,b,c])=>Math.abs(a-cx)<(w+c)*.5+5&&Math.abs(b-v+d)<step-3));
  if(dv===undefined){el.hidden=true;continue}
  el.hidden=false;el.style.left=cx+'px';el.style.top=(v-dv)+'px';el.style.setProperty('--stem',(13+dv)+'px');occupied.push([cx,v-dv,w])
 }
}
function modal(id){releaseInputs();if($(id).open){$(id).close();return}
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());$(id).showModal();if(id==='map')paintMap(true)}
