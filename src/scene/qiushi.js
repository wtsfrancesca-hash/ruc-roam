// Qiu Shi Lou. +z faces the gardens. Local origin at map (926,922).
// The middle tongue on the west is the 800-seat lecture theatre, not a yard.
const qiuBlocks=[
 [0,40.6,66,8.8],[-28.7,-.9,8.6,74.2],[29.2,-.9,9.6,74.2],
 [0,-42,66,8],[0,-22.5,25.1,52],[0,32.1,22.3,8.2],
 [0,46.8,11.7,3.6]
];
function buildQiu(k){
 const {box:b,mesh,beam,cyl,sign}=k;
 let seed=47293;
 const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const choose=a=>a[Math.floor(r()*a.length)];
 const body='#9c9990',granite='#70695e',cap='#beb6a6',rim='#736c62',pale='#dad4c5',glass=['#495f69','#4f6776','#364f60','#3c5361','#667b81','#6e8184'];
 function wing(x,z,w,d,h=16.4){
  b(x,h*.5,z,w,h,d,body);
  b(x,.54,z,w+.15,1.08,d+.15,granite);
  b(x,1.09,z,w+.2,.12,d+.2,cap);
  b(x,h-.37,z,w+.19,.17,d+.19,rim);
  b(x,h-.14,z,w+.47,.24,d+.47,cap);
  b(x,h+.045,z,w+.64,.106,d+.64,'#807971');
  b(x,h+.182,z,w+.14,.2,d+.14,'#c4beb2');
  b(x,h+.26,z,w-.7,.12,d-.7,'#989387');
 }
 for(let i=0;i<6;i++)wing(...qiuBlocks[i],i===4?11.2:16.4);
 wing(0,-45.43,25,4.35,11.25);
 b(0,15.4,30.15,8.72,5.56,5.25,'#aaa596');
 b(0,18.22,30.15,9.43,.35,6,'#c2bbae');
 for(let i=-4;i<=4;i++)b(i*1.27,11.68,-18.1,1.22,.45,28,'#868e8d');
 for(let j=0;j<4;j++)for(let s of [-1,1]){
  b(12.55*s,5.65,-7-j*9,.18,5.91,4.42,'#506069');
  b(12.68*s,5.65,-7-j*9,.24,6.2,.13,'#b9b3a4');
 }
 const bay=3.06, ht=3.778, ybase=2.93;
 function east(x,y,z,wy,s,quality){
  const depth=(zz,dx=0)=>z+s*zz;
  b(x,y,z+s*.057,1.97,2.765,.099,'#655f55');
  b(x,y,depth(.13),1.77,2.57,.07,'#c9c3b7');
  b(x,y,depth(.187),1.56,2.36,.07,choose(glass));
  b(x,y-1.36,depth(.13),2.12,.123,.56,cap);
  b(x,y+.7,depth(.231),1.61,.077,.071,pale);
  b(x,y,depth(.24),.07,2.4,.081,pale);
  if(quality){
   b(x,y-1.447,depth(.046),2.01,.055,.22,rim);
   b(x,y+1.406,depth(.057),2.21,.117,.14,'#999489');
   b(x,y-1.26,depth(.236),1.808,.082,.067,pale);
   b(x,y+1.12,depth(.233),1.585,.102,.044,'#50585a');
   if(r()<.23)b(x,y+.34,depth(.227),1.55,.586,.008,choose(['#8d9189','#929a94','#9ca9a3']));
   if(wy>0&&r()<.186){
    const ax=x+.57, ay=y-1.76;
    b(ax,ay,z+.46,.92,.58,.44,'#d8d2c1');
    cyl(ax-.13,ay,z+.693,.219,.22,.036,'#928e80',12,0,0,Math.PI/2);
    for(let g=-3;g<=3;g++)b(ax-.13,ay+g*.052,z+.721,.42,.025,.024,'#d3cfc1');
    b(ax+.13,ay,z+.687,.025,.58,.019,'#ababa4')
   }
  }
 }
 for(let j=0;j<4;j++){
  const y=ybase+ht*j;
  for(let i=-10;i<=10;i++){
   let x=bay*i;
   if(j||Math.abs(i)>1)east(x,y,45,j,1,true);
   if(Math.abs(i)>4)east(x,y,-46,j,-1,false);
   if(Math.abs(i)>4&&Math.abs(i)<8){
    b(x,y,36.1,1.65,2.31,.27,choose(glass));b(x,y,-38,1.6,2.31,.28,choose(glass))
   }
  }
  for(let s of [-1,1])for(let i=-13;i<=13;i++){
   let z=i*3.28;
   if(j||i!==0){
    b(s*(s===1?34.03:33.04),y,z,.13,2.58,1.72,pale);
    b(s*(s===1?34.12:33.13),y,z,.1,2.4,1.56,choose(glass));
    b(s*(s===1?34.19:33.2),y,z,.066,2.4,.06,'#cac6b7');
    b(s*(s===1?34.18:33.19),y+.65,z,.068,.076,1.56,'#cac6b7');
    b(s*(s===1?34.1:33.12),y-1.34,z,.5,.112,1.97,cap);
   }else{
    b(s*(s===1?34.1:33.1),2,z,.3,4,3.84,'#443629');
    b(s*(s===1?34.53:33.53),4.29,z,2,.42,5.32,'#73503e')
   }
   if(Math.abs(i)<11)b(s*24.38,y,z,.14,2.32,1.69,choose(glass));
  }
 }
 for(let s of [-1,1])for(let x of [6.1,18.22,30.22])cyl(s*(x+1.47),7.97,45.216,.075,.075,15.943,'#625b52',7);
 for(let n=0;n<5;n++)b(0,.074+n*.155,47.648-n*.258,12.4-.16*n,.17,4.642-.431*n,choose(['#aaa293','#bbb19e']));
 b(0,2.82,45.29,10.66,4.44,.643,'#614338');
 b(0,2.66,45.668,7.04,3.98,.19,'#34291f');
 for(let j=-3;j<=3;j++){
  b(j*.925,2.64,45.794,.886,3.57,.16,'#76472e');
  b(j*.925,2.88,45.89,.749,2.63,.083,'#34494c');
  b(j*.925,3.632,45.95,.796,.1,.09,'#704632');
  if(j!==0)b(j*.925+Math.sign(j)*.314,2.37,45.985,.035,.646,.064,'#b49965')
 }
 for(let s of [-1,1]){
  b(5*s,2.818,46.771,.718,4.12,.651,'#614438');
  b(5*s,.927,46.771,.74,.45,.686,'#85705a');
  for(let j=0;j<3;j++)b(s*(4.15+.3*j),2.78,45.65,.05,3.32,.08,'#8f6753')
 }
 b(0,4.94,46.84,12.92,.628,4.018,'#715344');
 b(0,5.287,46.84,13.045,.074,4.12,'#ae9580');
 b(0,4.628,46.84,12.87,.074,3.896,'#c0baa9');
 for(let j=-2;j<=2;j++){
  b(2.3*j,4.577,47.12,.73,.039,.72,'#686354');b(2.3*j,4.55,47.12,.61,.038,.6,'#ede5cc');
 }
 for(let j=-1;j<=1;j++){
  const i=j+1,x=[-1.80,0,1.68][i];
  b(x,5.47,48.58,.094,.386,.094,'#674d33');
  inscribe(k,'求是楼',i,x,[6.03,6.09,6.20][i],48.724,[.86,1.12,1.30][i],[1.02,1.01,1.07][i],0,'#f2c769','#674525',.112,1,.56)
 }
 b(0,2,-47.63,8,4,.31,'#3f3631');b(0,4.49,-48.2,10.3,.61,2.5,'#78584b');
 sign('八百人大教室',0,4.48,-49.48,3.75,.4,'#ddc18e',null,Math.PI);
 // The surface texture consists solely of procedural masonry and branching five-leaf vines.
 const leafy=['#154036','#255645','#376d4b','#388557','#589948','#689b46','#45925b','#88b956','#b5c962'];
 function screen(side){
  const cv=document.createElement('canvas');cv.width=1792;cv.height=864;
  const p=cv.getContext('2d');p.scale(cv.width/33,-cv.height/15.948);p.translate(side<0?33:0,-16.025);
  const low=side<0?-33:0;
  p.fillStyle='#89887f';p.fillRect(low,0,33,16.1);
  for(let j=0;j<120;j++)for(let ii=0;ii<108;ii++){
   const tone=151+Math.round(r()*16);
   p.fillStyle='rgb('+tone+','+(tone-1)+','+(tone-8)+')';
   p.fillRect(low+(ii-j%2*.5)*.319,j*.139,.309,.127)
  }
  function occupied(x,y){
   return y<5.2&&Math.abs(x)<5.34||
    Math.abs(x-bay*Math.round(x/bay))<.87&&Math.abs(y-(Math.round((y-ybase)/ht)*ht+ybase))<1.19
  }
  const sprigs=[],stems=[];
  function grow(x,y,ang,len,d,pig,spread){
   let spacing=.148,ox=x,oy=y;
   const rec=[x,y];
   for(let j=0;j<len/spacing;j++){
    ang+=.45*(r()-.5);
    ang+=d>1?-(ang-.07*side)*.14:0;
    const nx=x+Math.sin(ang)*spacing,ny=y+Math.cos(ang)*spacing;
    if(Math.abs(nx)>32.92||ny>15.99||ny<.06)break;
    x=nx;y=ny;rec.push(x,y);
    if(d>0&&j>3&&r()<(d===2?.167:.105))grow(x,y,ang+(r()>.5?1:-1)*(.67+r()*.92),Math.min(d===2?4.5:1.6,len)*(.48+r()*.49),d-1,pig+r()*.66-.21,spread*.76);
    if(y<.18)continue;
    const width=spread*Math.min(1,(len/spacing-j)*.07)+.06;
    for(let n=0;n<(d===2?5:2);n++){
     const fx=x+(r()-.5)*width,fy=y+(r()-.5)*width*.8;
     if(occupied(fx,fy))continue;
     const grade=Math.min(8,Math.max(0,Math.floor(pig+r()*2.83+Math.sin(x*.88+y*.75)+Math.sin(y*.31+side*.52)+.54*(y-7)/6)));
     sprigs.push([fx,fy,.112+.171*r(),r()*4.4-2.2,grade])
    }
   }
   if(rec.length>2)stems.push([rec,d])
  }
  const starts=side===1?[[7.54,14,0],[10.85,9,2],[13.73,15.47,3.2],[16.83,13.46,5.35],[20.48,16,2],[26.13,11.64,2],[29.23,13.4,.77],[31.84,16.2,1]]:[[6.85,8.68,1.7],[10.17,14.34,.52],[12.94,11.01,3.27],[16.78,14.91,5],[19.8,10.76,2.7],[23.78,13.31,2.35],[26.64,16.49,.85],[32.11,12.71,2.52]];
  for(let [x,len,pig] of starts)for(let j=0;j<2;j++)grow((x+r()-.5)*side,.18,r()-.5,len+r(),2,pig,1.5+r()*.68);
  for(let j=0;j<4;j++)grow(side*(6.5+r()*7),5.46+j*2.83,-side*1.16,6+r()*6,1,.87+r()*2,1.58);
  p.lineCap='round';
  for(let [pts,t] of stems){p.strokeStyle=t===2?'#58412c':'#655937';p.lineWidth=[.018,.033,.061][t];p.beginPath();p.moveTo(...pts.slice(0,2));for(let m=2;m<pts.length;m+=2)p.lineTo(pts[m],pts[m+1]);p.stroke()}
  const shape=new Path2D('M0 0 L-.48 -.12 L-.42 -.25 L-.71 -.48 L-.3 -.49 L-.39 -.92 L-.14 -.71 L0 -1.15 L.19 -.67 L.43 -.95 L.36 -.5 L.72 -.38 L.37 -.27 L.43 -.13 Z');
  p.fillStyle='rgba(31,37,18,.38)';
  for(let [x,y,sz] of sprigs){p.fillRect(x-.4*sz,y-sz,.92*sz,.88*sz)}
  for(let [x,y,sz,a,id] of sprigs){
   p.save();p.translate(x,y);p.scale(sz,sz);p.rotate(a);p.fillStyle=leafy[id];p.fill(shape);p.restore()
  }
  const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;
  const car=new THREE.Mesh(new THREE.PlaneGeometry(33,15.948),new THREE.MeshLambertMaterial({map:tex}));
  car.position.set(16.5*side,8.051,45.018);car.receiveShadow=true;car.name='灰砖与爬山虎';k.root.add(car);
  for(let j=0;j<sprigs.length;j+=7){
   const [x,y,w,a,id]=sprigs[j],u=.4*w*Math.cos(a),v=.4*w*Math.sin(a),z=45.059+.065*r();
   mesh([x-u,y-v,z,x+.9*v,y-.94*u,z+.057,x+u,y+v,z,x+2.64*v,y-2.64*u,z+.041],[0,1,2,0,3,1,1,3,2],leafy[id])
  }
 }
 screen(-1);screen(1);
 function cedar(x,z,h,w){
  cyl(x,1.59,z,.12,.18,3.18,'#5f4c35',8);
  for(let i=0;i<21;i++){
   let q=i/21,y=.82+(h-1)*q,radius=w*(1-.8*q)*(.82+.23*r());
   for(let j=0;j<9;j++){
    const a=(j+.8*r())*.6981,dx=Math.cos(a)*radius,dz=Math.sin(a)*radius;
    let col=choose(['#1c3a2a','#2b4931','#2a4932','#365436','#415a38']);
    mesh([x+dx*.15,y+1.33,z+dz*.15,x+dx+.37*dz,y,z+dz-.37*dx,x+dx,y+.28,z+dz,x+dx-.37*dz,y-.16,z+dz+.37*dx,x,y+.04,z],[0,2,1,0,3,2,1,4,0,0,4,3],col)
   }
  }
 }
 for(let s of [-1,1]){
  cedar(s*8.26,47.26,s>0?11.7:13.9,1.8);
  cedar(s*11.67,46.93,s>0?14.9:10.21,1.56);
  for(let j=0;j<11;j++){
   const x=s*(7.36+2.32*j);b(x,.37,48.74,2.25,.61,.78,choose(['#455b37','#51663c','#465c34','#465934']))
  }
 }
}

