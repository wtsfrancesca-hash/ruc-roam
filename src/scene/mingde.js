// 明德楼群。局部坐标以《校园平面图》中关村校区 2024.05 的 (200,540) 为 (0,0)，+x 东 +z 南。
// 北侧明德堂与新闻、国际楼。南侧广场西商学东法学，白色校徽与竖题在商学楼的东墙。
const redBlocks=[
 [0,1.9,164,21],[0,1.6,53.5,26.8],
 [-72,-41.3,17,66],[-62.3,-87,28.3,19],[-76,-80.7,9,21.4],
 [66.6,-53.1,17.4,89.4],[62.42,-91.4,25.71,18.17],[13.9,-89.9,80,25.2],[-.5,-68.3,51.2,20.5],
 [-72,46.4,17,68],[66.6,46.5,17.4,68],
 [-60.96,81.6,40,10.2],[-72,92.2,17,19],
 [-57,96,14,10],[-48.2,91,9,8],
 [57.83,93.05,29.3,17.8],[65.8,82.5,16,5.6],[50.8,45.24,14.6,37.2],
 [-55.8,38.45,11.2,14.7],[-55.8,57.55,11.2,14.7]
];
function buildMing(k){
 const {box:B,beam:L,cyl:C,mesh:M,sign:S}=k;
 const pi=Math.PI,hp=pi/2,brick='#983e2a',red='#a2462e',lite='#ac5037',dark='#762f21',deep='#53261d';
 const stone='#d2cec0',stone2='#b7b3ab',cap='#f0ecd9',plinth='#8a8680',rail='#a7a9a4',low='#696968',shade='#292d31',tint='#303e42',metal='#404c4e',white='#fffbeb';
 const levels=[0,4.7,9.45,13.83,18.22,22.53,26.73,30.38,34.03,37.68,41.33,44.98,48.63,52.28,55.93,59.58];
 const Y=i=>(levels[i]+levels[i+1])*.5;
 const colors=['#2b373a','#304449','#374d54','#465b64','#536676','#667d8d','#778c98','#93a9b6'];
 const glass=(j,i=1)=>colors[Math.min(7,Math.max(0,Math.floor(j*.42)+((Math.abs(i*17+j*11+i*j*3+9)%7)<3?0:1)))];
 function face(x,z,r=0){
  const u=Math.cos(r),v=Math.sin(r),pt=(a,b,c)=>[x+u*a+v*c,b,z-v*a+u*c];
  return {pt,r,
   b:(a,b,c,w,h,d,col)=>B(...pt(a,b,c),w,h,d,col,r),
   l:(a,b,c,d,e,f,r,col,n=6)=>L(...pt(a,b,c),...pt(d,e,f),r,col,n),
   txt:(txt,a,b,c,w,h,col,bg=null,font='serif')=>S(txt,...pt(a,b,c),w,h,col,bg,r,font)
  }
 }
 function capRoof(x,z,w,d,h){
  B(x,h+.05,z,w+.09,.14,d+.09,dark);
  B(x,h+.14,z,w-.46,.09,d-.46,'#8e8782');
  for(const s of [-1,1]){
   B(x,h+.32,z+s*(d-.14)/2,w,.62,.27,brick);
   B(x+s*(w-.17)/2,h+.32,z,.27,.62,d,brick);
  }
 }
 function mass(x,z,w,d,h,c=brick){B(x,h/2,z,w,h,d,c);capRoof(x,z,w,d,h)}
 function fan(x,z,h,w,d){
  B(x,h+.82,z,w,1.54,d,'#a6a6a0');B(x,h+1.62,z,w+.34,.19,d+.32,stone2);
  for(let s of [-1,1])C(x+s*w*.23,h+1.76,z,Math.min(w/5,d*.42),Math.min(w/5,d*.42),.21,'#566062',12)
 }
 // Windows sit within deep brick piers. A dark reveal, horizontal transom and opening lights.
 function light(F,x,y,w,h,col,n=2,t=0,style=1){
  const b=F.b;
  b(x,y,t+.06,w,h,.17,shade);
  b(x,y-.022,t+.155,w-.15,h-.17,.077,col);
  if(style){
   b(x,y+h*.26,t+.201,w-.09,.068,.045,metal);
   for(let i=1;i<n;i++)b(x+w*(i/n-.5),y,t+.205,.062,h-.06,.047,metal)
  }
 }
 function ledge(F,x,y,w,t=0,bars=true){
  let b=F.b;
  b(x,y+.03,t+.49,w,.22,1.08,dark);
  b(x,y+.472,t+.969,w-.13,.71,.06,rail);
  b(x,y+.881,t+.966,w,.076,.113,'#dbd8ca');
  if(bars)for(let j of [-1,1])b(x+j*w*.285,y+.5,t+1.039,.065,.85,.063,'#e6e5d9')
 }
 // Three-storey lower podium, with horizontal brise-soleil on the two lower floors.
 function podium(F,width,n){
  const b=F.b,p=width/n;
  b(0,6.9,.27,width,13.8,.6,stone2);b(0,.29,.57,width,.53,.29,plinth);
  for(let j=0;j<3;j++){
   let y=Y(j),h=j===2?2.62:2.83;
   b(0,y,.586,width-.42,h,.13,shade);
   b(0,y,.664,width-.51,h-.144,.08,glass(j));
   for(let i=1;i<n*4;i++)b((i-n*2)*p/4,y,.73,.066,h,.066,metal);
   for(let i=0;i<=(j===2?2:1)*n;i++)b((i*p/(j===2?2:1)-width*.5),y,.68,j===2?.92:1.46,h+.36,.51,stone);
   b(0,y+h*.5+.38,.655,width,.8,.61,stone);
   b(0,y-h*.5-.32,.651,width,.66,.55,stone);
   b(0,y+.57,.74,width-.74,.082,.08,metal);
   if(j!==2)for(let a=-1;a<=1;a++)b(0,y+.75*a,.99,width,.097,.35,'#bfbeb8');
  }
  for(let i=-n;i<=n;i++)b(i*p/2,6.9,.937,.036,13.8,.056,'#a39b8d');
  b(0,13.81,.8,width+.13,.28,.75,cap)
 }
 // Structural frames and bands with horizontal balcony screens.
 function bays(F,width,n,top,opts={}){
  const b=F.b,p=width/n,start=opts.start??3,depth=opts.pier??1.08,part=opts.part??1.04,hi=levels[top],lo=levels[start];
  for(let j=start;j<top;j++){
   const y=Y(j),small=j<6;
   if(small){
    for(let i=0;i<n;i++){
     let x=(i+.5)*p-width/2;
     for(let s of [-1,1])light(F,x+s*.235*p,y,p*.36,2.55,glass(j,i+(s+1)/2),2)
    }
    if(j===4||j===5)b(0,y+.57,.28,width,.36,.47,brick)
   }else{
    b(0,y,.049,width,2.95,.119,shade);
    for(let i=0;i<n;i++)b((i+.5)*p-width/2,y,.148,p-.4,2.76,.079,glass(j,i),0);
    b(0,y+.68,.216,width,.087,.083,metal);
    for(let i=1;i<n*5;i++)if(i%5)b(width*(i/(n*5)-.5),y,.214,.085,2.74,.086,metal);
    ledge(F,0,levels[j]+.19,width,.015,false);
    if(!opts.simple)for(let i=0;i<n;i++)for(let s of [-1,1])b(((i+.5+s*.19)*p-width/2),levels[j]+.625,1.054,.067,.81,.056,stone);
   }
  }
  for(let i=0;i<=n;i++){
   let x=(i-n/2)*p;
   b(x,(lo+hi)*.5,depth*.5,part,hi-lo,depth+.1,brick);
   b(x-part*.49,(lo+hi)*.5,depth+.062,.054,hi-lo,.04,lite)
  }
  b(0,hi-.18,.47,width+.36,.58,1.24,brick)
 }
 // Reference southern plaza. Main hall spans 5 bays with four limestone piers.
 const port=face(0,13);
 const W=35.6,tower=22.39,pitch=7.12;
 B(0,6.92,-2.49,W,13.84,14.34,deep);
 B(0,34.32,1.65,W,41.04,22.7,brick);
 B(0,56.15,1.7,W,2.46,15.45,dark);
 for(const s of [-1,1]){
  const x=s*tower;
  mass(x,1.82,9.15,26.5,62.62,red);
  const F=face(x,15.08),b=F.b;
  // Smooth brick stair tower with a twelve-window slit and double-height entry lights.
  for(let j=3;j<=14;j++){
   let y=Y(j);
   light(F,0,y-.018,4.07,j<=5?2.37:1.82,glass(j,2),3);
   b(0,y+(j<=5?1.16:.91),.214,4.18,.135,.28,deep);
   b(0,y-(j<=5?1.24:.98),.195,4.22,.113,.37,'#99705d')
  }
  for(let m=0;m<2;m++)light(F,0,7.21+3.06*m,4.14,3.16,'#405358',3);
  b(0,2,.115,6.1,4,.3,'#352b29');
  b(0,8.74,.24,4.12,.127,.11,stone2);
  for(let j of [-1,1])b(j*.76,8.74,.231,.09,6.18,.109,rail);
  for(let i=-2;i<=2;i++){b(i*1.03,1.94,.28,.946,3.46,.11,'#38494c');b(i*1.03+.3,1.53,.39,.054,.82,.08,stone)}
  b(0,4.36,1.84,6.57,.65,3.7,stone2);
  b(0,4.76,1.83,6.89,.22,3.83,cap);
  F.txt(s<0?'A1':'A2',2.35,4.44,3.725,.69,.48,'#654239',null,'sans-serif');
  b(s*3.53,2.17,.18,.83,1.74,.24,'#922c27');
  F.txt('A',s*3.53,2.44,.338,.36,.42,white);
  // Slender bright aerials rise through the upper cornice.
  C(s*14.62,62.78,12.39,.116,.175,10.68,cap,8);
  C(s*14.62,68.83,12.39,.046,.097,3.46,cap,8);
  B(s*14.62,54.62,14.86,.24,10.55,.25,stone);
  for(let j=0;j<4;j++)B(s*14.62,60.17+j*.81,12.39,.32,.16,.32,cap);
  // Flanking stair-stepped shoulders.
  const A=face(s*34.34,10.43),D=face(s*52.53,10.43);
  mass(s*34.34,1.13,15.1,18.6,52.7);
  mass(s*52.53,1.13,21.3,18.6,45.45);
  podium(face(s*44,10.52),34.25,4);
  bays(A,15.1,2,13,{pier:1.52});
  bays(D,21.3,3,11,{pier:1.3,part:.84});
  B(s*34.32,53.12,10.5,15.6,1.14,2.01,brick);
  B(s*52.49,45.44,10.55,21.64,1.33,1.37,brick);
  B(s*46.61,49.47,7.41,10.13,1.19,3.88,brick);
  B(s*51.31,47.24,7.41,.86,3.99,3.88,brick);
  B(s*45.07,46.46,-2.95,6,2.1,8.56,dark);
  for(let j=0;j<4;j++)B(s*(42.8+j*1.43),47.02,.44,.24,2.74,3.41,brick);
  fan(s*33.6,1.3,53.41,5.57,4.68);fan(s*55,1.2,46.14,5.31,4.68)
 }
 // A double row of tall square columns, with a shadowed, deep glass foyer.
 const entry=face(0,4.7);
 for(let i=-2;i<=2;i++){
  let x=i*pitch;
  light(entry,x,6.65,pitch-.12,12.32,tint,5);
  for(let j=0;j<4;j++)entry.b(x,2.85+j*2.62,.34,pitch-.23,.093,.19,rail);
  entry.b(x,1.56,.35,4.8,3.12,.33,'#1f3033');
  for(let j=-2;j<=2;j++){
   entry.b(x+j*.91,1.55,.53,.82,2.81,.05,'#3a5257');
   entry.b(x+j*.91+.27,1.65,.605,.047,.9,.07,rail);
   entry.b(x+j*1.36,7.84,.286,.066,8.76,.085,j%2?'#72858a':'#596b70')
  }
 }
 for(let a=0;a<4;a++){
  let x=pitch*(a-1.5);
  for(let z of [7.18,14.7]){
   B(x,6.58,z,1.48,12.85,1.68,stone);B(x,.83,z,1.64,1.29,1.84,plinth);
   B(x,1.55,z,1.81,.17,1.95,cap);
   B(x,12.33,z,1.83,.24,2.08,cap);
   for(let j=0;j<9;j++)B(x,2.54+j*1.11,z,1.485,.047,1.694,'#b3a99a')
  }
  B(x,12.52,10.67,1.51,.72,9.8,stone)
 }
 B(0,13.35,10.26,W+.43,1.48,10.52,stone);
 B(0,13.98,10.25,W+.53,.24,10.73,cap);
 B(0,12.83,10.28,W+.02,.19,10.42,stone2);
 for(let j=0;j<3;j++)B(0,.077+.131*j,11.65-.4*j,W-j*.24,.16,11.83-j*.72,stone2);
 // Window ribbons above A, two glass storeys grouped into a monumental three-bay screen.
 for(let j=3;j<=11;j++){
  let y=Y(j);
  if(j<6){
   for(let i=-2;i<=2;i++)for(let s of [-1,1])light(port,i*pitch+s*1.67,y,2.81,2.77,glass(j,i),2);
   if(j>3)port.b(0,y+.6,.27,W,.26,.41,red)
  }else{
   for(let i=-2;i<=2;i++)light(port,i*pitch,y,pitch-.2,2.86,glass(j,i),5);
   ledge(port,0,levels[j]+.27,W,.06,false);
   for(let i=-2;i<=2;i++)for(let s of [-1,1])port.b(pitch*(i+s*.21),levels[j]+.72,1.1,.064,.86,.066,cap)
  }
 }
 for(let i=-1;i<=1;i++){
  let x=i*pitch;
  light(port,x,49.06,pitch-.12,6.89,glass(13,i),5);
  for(let j=-2;j<=2;j++)port.b(x,49.01+j*1.12,.238,pitch-.1,.093,.147,metal);
 }
 for(let s of [-1,1]){
  for(let j=12;j<=14;j++){
   if(j===14)port.b(s*14.36,57.08,-4.08,7.52,4.74,8.16,brick);
   light(port,14.3*s,Y(j),6.77,2.82,glass(j,1),5);
   ledge(port,14.3*s,levels[j]+.15,6.95)
  }
  for(let u of [3.56,10.68,14.24]){
   const top=u<4?52.42:u<12?59.68:59.36,ww=u<4?1.09:u<12?1.22:.64;
   port.b(s*u,(13.83+top)/2,.73,ww,top-13.83,1.84,red);
   port.b(s*u-s*(ww/2-.067),(14.17+top)/2,1.711,.092,top-14.17,.129,lite)
  }
 }
 // The masonry arch and the eye in the flat metal canopy are actual openings.
 for(let i=0;i<32;i++){
  const a=(i+.5)*pi/32;
  B(3.55*Math.cos(a),52.33+3.55*Math.sin(a),13.79,.373,1.03,1.91,red,0,a+hp)
 }
 B(0,53.33,12.28,20.62,1.64,1.47,red);
 B(0,54.42,13.06,20.62,.71,.29,deep);
 // Back of the round arch is sunk in shadow below the eye.
 for(let i=0;i<20;i++){
  let a=i*pi/20, b=(i+1)*pi/20;
  M([0,52.37,13.27,3.18*Math.cos(a),52.37+3.18*Math.sin(a),13.27,3.18*Math.cos(b),52.37+3.18*Math.sin(b),13.27],[0,1,2],'#42292a')
 }
 const canopyH=59.61, rEye=5.62;
 for(let i=0;i<64;i++){
  const get=(n,t,y)=>{
   const a=n*pi/32,dx=Math.cos(a),dz=Math.sin(a),r=t?Math.min(18.1/Math.max(.0001,Math.abs(dx)),8.7/Math.max(.0001,Math.abs(dz))):rEye;
   return [dx*r,y,6.6+dz*r]
  };
  M([...get(i,1,canopyH),...get(i,0,canopyH),...get(i+1,0,canopyH),...get(i+1,1,canopyH)],[0,1,2,0,2,3],'#8c9390');
  M([...get(i,0,canopyH),...get(i,0,canopyH+.75),...get(i+1,0,canopyH+.75),...get(i+1,0,canopyH)],[0,1,2,0,2,3],rail);
 }
 B(0,canopyH+.35,15.31,36.23,.97,.47,stone);
 B(0,canopyH+.35,-2.17,36.23,.97,.47,rail);
 for(let i=-13;i<=13;i++)B(i*1.3,canopyH+.35,15.57,.032,.83,.085,low);
 // Two wings. An open brick-and-steel pergola runs above the court elevations.
 function frame(F,w,n,pier=1.18){
  let b=F.b,d=w/n,h=levels[10];
  for(let i=0;i<=n;i++){
   let x=(i-n/2)*d;
   b(x,h+1.94,pier*.48,1.14,4.01,pier+.28,red);
   b(x,h+3.45,-2.81,.82,.86,7.95,brick)
  }
  b(0,h+3.62,.49,w+1,.96,pier+.31,brick);
  b(0,h+3.58,-6.11,w+.73,.82,.67,brick);
  for(let j=0;j<n*9;j++)b((j+.5)*d/9-w*.5,h+3.73,-2.89,.13,.144,6.1,metal)
 }
 // Repeated outer faces with dark window transoms and the mechanical screens.
 function service(F,w,n,floors,high=false){
  let b=F.b,fw=w/n;
  b(0,6.88,.02,w,13.76,.24,stone);
  for(let j=0;j<floors;j++){
   let y=Y(j),hh=j<3?2.68:2.3;
   b(0,y,.14,w-.78,hh,.12,metal);
   b(0,y,.216,w-1,hh-.22,.076,glass(j,1));
   b(0,y+.48,.28,w-.88,.092,.09,metal);
   if(high&&j>=4)ledge(F,0,levels[j]+.16,w-.5,.14,false)
  }
  let h=levels[floors];
  for(let i=0;i<=n;i++){
   let x=fw*(i-n*.5);
   b(x,6.9,.312,i%2?.82:1.11,13.8,.46,stone);
   b(x,(13.82+h)/2,.391,i%2?1.18:1.73,h-13.82,.64,brick);
   if(i<n&&high)for(let j=0;j<floors;j++)b(x+fw/2,Y(j),.3,.077,j>=3?2.3:2.68,.07,metal)
  }
 }
 for(let s of [-1,1]){
  const east=s>0,x=east?66.6:-72,dx=east?17.4:17,z=44.3,d=67.6;
  mass(x,z,dx,d,levels[10]+.19,brick);
  const F=face(x-s*dx/2,z,-s*hp);
  bays(F,d-.65,8,10);frame(F,d-.65,8);
  if(!east){
   podium(F,d-.39,8);
   F.b(-5.2,5.27,1.36,26.37,1.27,1.91,stone2);
   F.b(-5.2,5.97,1.38,26.31,.156,2.17,cap);
   F.b(-5.2,2.61,1.02,21.51,4.21,.41,tint);
   for(let i=0;i<15;i++)F.b(-5.2+(i-7)*1.42,2.6,1.31,.103,4.07,.15,rail);
   F.txt('明德商学楼',-5.2,5.34,2.35,5.54,.698,'#584935');
   B(-55.8,.185,48.34,11.89,.32,35.1,stone2);
   // Rectangular light well, two sunken planted courts, connecting bridge.
   for(let t of [-1,1]){
    let zz=48+t*9.55;
    B(-55.8,.35,zz,10.08,.16,13.75,'#48433d');
    B(-55.8,.46,zz,8.48,.19,12.65,'#576044');
    for(let j=0;j<4;j++)B(-55.5,.621,zz-4.9+j*3.2,6.44,.37,2.36,j%2?'#556b42':'#677641');
    for(let q of [-1,1]){
     B(-55.86+q*5.45,.68,zz,.56,.83,14.7,stone);
     B(-55.86,.7,zz+q*7.04,11.2,.82,.62,stone)
    }
   }
  }else{
   // C 楼入口，大台阶、高窗雨篷与两侧白色花台。
   podium(face(57.9,18.83,-hp),16.53,2);
   podium(face(57.9,70.22,-hp),15.18,2);
   const G=face(57.9,45.24,-hp),b=G.b;
   b(0,6.78,.34,37.45,13.56,.73,stone2);
   b(0,8.72,.78,37.24,8.09,.34,tint);
   b(0,9.41,1.11,37.52,.83,.89,stone);
   for(let j=0;j<10;j++){
    let x=(j-4.5)*3.71;
    light(G,x,11.53,3.45,2.8,glass(2,j),2,1);
    light(G,x,6.87,3.51,4.32,glass(1,j),3,1);
    b(x+1.86,9.23,1.49,.74,9.1,1.01,stone)
   }
   b(0,13.46,1.42,37.82,1.84,1.26,stone);
   b(0,14.32,1.54,38.05,.28,1.4,cap);
   G.txt('C',-11.2,13.46,2.092,.91,1.04,'#4f5350',null,'sans-serif');
   G.txt('明德法学楼',14.2,13.85,2.094,5.04,.614,'#595249');
   G.txt('School of Law',14.2,13.17,2.094,4.64,.37,'#595249',null,'sans-serif');
   b(0,9.12,3.49,32.11,.14,4.78,'#81979a');
   b(0,9,5.78,32.46,.32,.31,rail);
   for(let j=-13;j<=13;j++)b(j*1.22,8.92,3.24,.18,.45,5.13,'#777e7e');
   b(0,2.27,3.05,36.9,4.55,6.17,stone2);
   for(let i=0;i<26;i++){
    b(0,.087+i*.175,14.26-.326*i,29.78,.18,.35,i%2?'#aba8a4':'#b1ada6');
    for(let s of [-1,1])b(14.97*s,.24+i*.175,14.26-.326*i,.49,.51,.35,cap)
   }
   for(let t of [-1,1]){
    for(let i=0;i<4;i++){
     b(t*16.82,.54+i*1.08,13.34-i*2.13,3.07,1.08,2.23,stone);
     b(t*16.82,1.32+i*1.08,13.34-i*2.13,2.69,.51,1.87,'#5a6e3c')
    }
    G.l(t*12.62,.96,14.4,t*12.62,5.53,5.94,.064,rail);
    for(let i=0;i<6;i++)G.l(t*12.62,.16+i*.89,14.23-i*1.65,t*12.62,1.02+i*.89,14.23-i*1.65,.055,rail)
   }
  }
  // The longitudinal wings join the transverse main building at both ends.
  mass(x,1.25,dx,18.91,41.52);
  service(face(x+s*dx/2,east?35.1:31.81,s*hp),east?86.25:79.7,east?13:12,10,true);
  for(let j=0;j<3;j++)fan(x,18+j*26,42,6.4,5.37);
 }
 // The east gable projects across the line of the two long wings.
 mass(78.01,1.4,7.55,20.3,45.39);
 service(face(81.79,1.4,hp),20.15,4,11,true);
 for(let s of [-1,1])service(face(78.12,1.4+s*10.16,s>0?0:pi),7.1,2,11);
 // East law-school tip. Narrow continuous curtain lights rise between the piers.
 mass(57.83,93.05,29.3,17.8,34.32);
 mass(65.57,81.07,16.86,8.08,40.57);
 for(const [A,w,n] of [[face(43.18,93.05,-hp),17.63,4],[face(57.83,101.95),29.3,6],[face(72.48,93.05,hp),17.8,4],[face(50.16,84.15,pi),13.94,4]]){
  A.b(0,10.42,.119,w-.78,20.8,.28,'#263b3e');
  for(let j=0;j<n;j++){
   let x=((j+.5)/n-.5)*w;
   A.b(x,10.44,.28,w/n-.77,20.38,.114,glass(3,j));
   A.b(x,10.42,.368,.11,20.28,.138,metal)
  }
  for(let j=1;j<13;j++)A.b(0,1.64*j,.366,w-.7,.133,.086,metal);
  for(let i=0;i<=n;i++)A.b((i/n-.5)*w,10.43,.53,i%2?.73:1.22,20.95,1.07,brick);
  for(let j=0;j<3;j++)for(let i=0;i<n/2;i++){
   let x=((i+.5)*2/n-.5)*w,ww=w*2/n-1.46;
   light(A,x,23.03+j*3.84,ww,2.87,glass(j+5,i),4);
   ledge(A,x,21.84+j*3.84,ww+.33,0,false)
  }
  for(let i=0;i<=n;i+=2)A.b((i/n-.5)*w,27.86,.49,1.27,14.18,1.05,brick);
  A.b(0,34.68,.5,w+1.21,.73,1.23,red)
 }
 for(let j=0;j<10;j++)light(face(57.13,80.81,-hp),0,2.09+j*3.91,3.41,2.56,glass(j),2);
 B(52.29,35.03,92.77,16.91,.21,16.41,plinth);
 B(64.44,38.22,87.61,16.33,7.48,9.32,brick);
 for(let i=0;i<5;i++)light(face(64.44,92.27),i*2.48-4.96,38.14,1.46,5.31,glass(5,i),2);
 // The actual vertical inscription is centred below the roundel.
 function seal(F,y,r,c=white){uniSeal(k,...F.pt(0,y,.214),F.r,r,c,.0055)}
 function lettering(F){
  const layout=[[-.09,34.88,2.395,2.995],[.054,31.05,2.199,3.195],[.003,26.99,2.506,3.342]];
  layout.forEach(([x,y,w,h],j)=>inscribe(k,'明德楼',j,...F.pt(x,y,.232),w,h,F.r,'#fffbee','#73524a',.148,0,.72));
 }
 // Western (business) front. The blank side pier faces into the square.
 mass(-72,89.7,17,24.15,38.36);
 mass(-72,85.34,17,15.56,41.72);
 mass(-54.29,81.81,26,9.43,44.13);
 const mark=face(-41.27,81.81,hp);
 seal(mark,39.21,1.81);lettering(mark);
 for(let j=0;j<8;j++)mark.b(0,j*5.2+.92,.019,9.44,.05,.036,'#8f3a2f');
 const entryB=face(-53.29,77.08,pi);
 for(let j=0;j<11;j++)for(let i=-2;i<=2;i++){
  light(entryB,i*4.27,2.53+j*3.8,2.79,2.38,glass(j,i),2);
  if(j>5)ledge(entryB,i*4.27,.99+j*3.8,4.36,0,false)
 }
 const rearB=face(-53.34,86.55);
 for(let j=0;j<11;j++)light(rearB,0,2.53+j*3.8,21.09,2.43,glass(j),12);
 light(rearB,-2.51,38.46,14.97,5.83,'#7594a2',7,.25);
 rearB.b(-2.51,38.46,.55,14.96,.14,.23,metal);
 // Arc assembled from a succession of window bays on the same circular footprint.
 let cx=-62.68,cz=85.34,rad=15.22,arcN=7;
 for(let i=0;i<arcN;i++){
  let a=(i+.5)*hp/arcN,r=rad*Math.cos(hp/arcN/2),w=2*rad*Math.sin(hp/arcN/2);
  const G=face(cx+r*Math.sin(a),cz+r*Math.cos(a),a);
  G.b(0,16.63,-1.63,w+.07,33.28,3.26,red);
  for(let j=0;j<8;j++){
   let y=j*3.96+2.14;
   light(G,0,y,w-.45,2.52,glass(j+1,i),2);
   G.b(0,y-1.78,.05,w-.49,.57,.15,dark);
   G.b(-w/2+.07,y,.044,.39,3.94,.18,red)
  }
  G.b(0,33.02,.044,w+.03,.84,.23,brick);
  G.b(0,35.38,.18,w+.13,.38,.65,stone2);
  G.b(0,34.05,.179,w+.01,.078,.087,rail);
  G.b(-w*.49,34.21,.07,.185,2.32,.24,rail);
  G.b(0,34.25,-1.34,w,2.35,.27,glass(9,i));
  G.b(-w*.44,34.23,-1.06,.28,2.24,.31,rail);
  for(let [y,delta,tone] of [[35.57,.45,stone2],[33.23,0,brick]]){
   const pt=j=>[cx+(rad+delta)*Math.sin(j*hp/arcN),y,cz+(rad+delta)*Math.cos(j*hp/arcN)];
   M([cx,y,cz,...pt(i),...pt(i+1)],[0,1,2],tone)
  }
 }
 B(-55,16,87,14.42,32,4.84,brick);
 B(-62.02,16,90,4.42,32,16,brick);
 // West gate elevation: freestanding brick crest wall, exposed beams over a silver curtain wall.
 B(-76.89,22.93,101.47,7.69,45.86,1.16,brick);
 B(-76.86,42.02,96.15,7.67,7.58,10.25,brick);
 seal(face(-76.89,102.07),41.45,1.98);
 const westFront=face(-67.96,101.84);
 westFront.b(0,19.22,.21,9.92,38.33,.54,tint);
 for(let j=0;j<9;j++){
  light(westFront,0,2.49+4.08*j,9.67,3.89,glass(j+1),8,.58);
  westFront.b(0,4.44+j*4.08,1.1,10.97,.42,1.31,stone2);
  westFront.b(0,4.58+j*4.08,1.77,11.03,.13,.17,cap)
 }
 for(let i=-4;i<=4;i++)westFront.b(i*1.18,21.28,1.013,.114,32.82,.25,rail);
 westFront.b(0,37.93,1.02,10.15,1,.27,stone2);
 B(-62.26,22.86,100.6,1.47,45.72,2.43,red);
 B(-67.47,45.06,100.94,12.17,1.65,2.03,red);
 for(let i=0;i<6;i++)B(-63.61-1.65*i,44.97,96.4,.39,.69,9.32,dark);
 // Connect the open frame to the glass parapet below.
 B(-66.77,41.85,91.21,12.74,5.22,.92,brick);
 service(face(-80.51,86.47,-hp),30.2,5,10,true);
 // West and east wings continue across the transverse block to the north court.
 for(const s of [-1,1]){
  let east=s>0,x=east?66.6:-72,dx=east?17.4:17,z=east?-43.6:-43.1;
  mass(x,z,dx,71.3,39.25);
  service(face(x+s*dx/2,z,s*hp),71.27,11,9,true);
  service(face(x-s*dx/2,z,-s*hp),71.27,11,9);
  const n=face(x-s*dx/2,z,-s*hp);
  n.b(0,2.03,1.29,15.44,4,2.66,tint);
  n.b(0,4.13,1.65,15.85,.58,3.28,stone);
  n.txt(east?'明德新闻楼':'明德国际楼',0,2.91,2.673,6.06,.71,white,'#773325');
  fan(x,z,40.1,8,5);
  service(face(s*34.34,-8.18,pi),14.49,3,13);
  service(face(s*52.53,-8.18,pi),21.18,4,11);
  service(face(s*tower,-11.48,pi),8.86,2,15);
  const behind=face(s*27.31,.9,s*hp);
  for(let j=0;j<12;j++)light(behind,0,7.42+4.23*j,5.41,2.12,glass(j),3)
 }
 service(face(0,-9.72,pi),35.65,6,14,true);
 const northDoor=face(0,-9.73,pi);
 northDoor.b(0,4.76,1.82,25.43,.58,4.17,stone);
 northDoor.b(0,4.42,1.82,25.51,.13,4.21,metal);
 for(let i=-2;i<=2;i++){
  northDoor.b(i*5.84,2.23,3.35,.65,4.57,.65,stone);
  if(i!==2)light(northDoor,(i+.5)*5.84,2.19,5.21,4.38,'#384c52',5,.26);
 }
 northDoor.txt('明 德 主 楼',0,4.76,3.928,4.1,.51,'#514039');
 B(0,54.67,-6.93,35.6,5.46,5.56,brick);
 mass(-62.3,-87,28.3,19,37.23);
 mass(-76,-80.7,9,21.4,39.19);
 service(face(-62.3,-96.52,pi),28.15,6,9);
 service(face(-48.14,-87,hp),18.86,4,9);
 service(face(-55.81,-77.48),14.36,3,9);
 mass(13.9,-89.9,80,25.2,27.3);
 mass(62.42,-91.4,25.71,18.17,37.69);
 service(face(13.9,-102.52,pi),79.8,15,6);
 service(face(62.42,-100.51,pi),25.71,5,9);
 service(face(75.33,-90.1,hp),22.02,4,9);
 mass(-.5,-68.3,51.2,20.5,25.06);
 service(face(-26.12,-77.24,-hp),38.51,6,5);
 const hall=face(-.5,-58);
 hall.b(0,13.45,.51,42.81,16.32,1.18,'#3b4e54');
 for(let i=0;i<13;i++){
  hall.b((i-6)*3.4,13.78,1.18,.59,15.68,1.14,brick);
  if(i!==12)hall.b((i-5.5)*3.4,13.93,1.21,.084,15.63,.16,metal)
 }
 for(let i=0;i<7;i++)hall.b(0,7.94+i*2.14,1.17,40.54,.085,.132,metal);
 hall.b(0,6.09,1.84,45.82,.62,3.86,stone2);
 hall.b(0,2.84,.29,36.55,5.34,.69,tint);
 for(let i=0;i<9;i++){
  hall.b((i-4)*4.24,2.86,2.64,.65,5.78,.78,stone);
  if(i!==8){
   light(hall,(i-3.5)*4.24,2.05,4.09,3.91,glass(1,i),4,.71);
   for(let q of [-1,1])hall.b((i-3.5)*4.24+q*.18,1.71,1.017,.045,.95,.068,stone2)
  }
 }
 hall.txt('明 德 堂',0,23.18,.14,7.26,1.58,'#e7c27e');
 for(let j=0;j<5;j++)fan(-19+j*15,-91,28.05,6.28,4.18)
}

