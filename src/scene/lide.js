// Southeast complex. The taller teaching slab runs parallel to Zhongguancun Dajie.
// The west return steps back two bays from the north and joins the residence by a glazed bridge.
const lideBlocks=[[6.5,-3,25,65],[-11.5,2,11,55],[-47,32.5,66,13],[-15,31,12,12]];
function buildLide(k){
 const {box:b,cyl:c}=k,stone='#d5cab6',reveal='#b5a998',frame='#27343c',canopy='#343a3e';
 const step=6.93,glass=['#456071','#506c78','#435865','#526b77','#3c5466','#58727e'];
 function volume(x,z,w,d,h){
  b(x,h/2,z,w,h,d,stone);
  b(x,h+.04,z,w-.58,.1,d-.58,'#918d80');
  for(let s of [-1,1]){
   b(x,h+.2,z+s*(d-.2)/2,w,.43,.2,stone);
   b(x+s*(w-.2)/2,h+.2,z,.2,.43,d-.42,stone);
  }
 }
 function windows(x,z,angle,w,cols,rows,options={}){
  const cx=Math.cos(angle),sz=Math.sin(angle),pitch=(w-.52)/cols;
  const pane=(p,y,t,a,h,d,col)=>b(x+cx*p+sz*t,y,z-sz*p+cx*t,a,h,d,col,angle);
  for(let row=0;row<rows;row++){
   const y=step*(row+.5)+.17,h=step-1.05;
   for(let j=0;j<cols;j++){
    if(options.skip?.(j,row))continue;
    let a=pitch-1.02,p=pitch*(j+.5-cols/2);
    if(options.narrow?.includes(j))a*=.56;
    const col=glass[(row*7+j*3+(j%4))%6];
    pane(p,y,.015,a+.08,h+.08,.095,frame);
    pane(p,y,.066,a-.13,h-.12,.052,col);
    pane(p,y,.101,a,.48,.063,'#293e4e');
    if(!options.rear){
     pane(p,y,.111,.067,h,.067,frame);
     if(row<4)for(let s of [-1,1])pane(p,y+1.44*s,.098,a,.06,.054,frame);
    }
   }
  }
 }
 const ht=9*step+.25,low=6*step+.25;
 volume(6.5,-3,25,65,ht);
 volume(-11.5,2,11,55,low);
 volume(-47,32.5,66,13,low);
 // Recessed penthouses and mechanical grilles.
 for(let [x,z,w,d,y] of [[6,-6,15,40,ht],[-66,32.5,8,12,low],[-24,32.5,13,12,low]]){
  b(x,y+1.4,z,w,2.8,d,stone);
  for(let s of [-1,1])b(x,y+1,z+s*(d/2+.02),w*.6,.9,.08,'#68655e');
 }
 windows(6.5,-35.5,PI,25,5,9);
 windows(19,-3,H,65,12,9,{rear:true});
 windows(-6,-3,-H,65,12,9,{skip:(j,i)=>j>=2&&i<6});
 windows(6.5,29.5,0,25,5,9,{rear:true});
 windows(-17,2,-H,55,10,6,{skip:(j,i)=>i===0||j===9});
 // Stone return above the door with fine panel joints.
 for(let i=1;i<43;i++)b(-11.5,step+i*.82,-25.51,10.99,.023,.033,'#bcaf9f');
 for(let i=1;i<11;i++)b(-17+i,24.45,-25.51,.023,34.8,.033,'#bcaf9f');
 windows(-47,26,PI,66,13,6,{narrow:[0,1,9,10],skip:(j,i)=>i===0&&j>=4&&j<=7});
 windows(-47,39,0,66,13,6,{rear:true});
 windows(-80,32.5,-H,13,3,6,{narrow:[0,1,2],skip:j=>j!==1});
 // Blue corner curtain wall, suspended above the path to the south.
 b(-16.4,20.22,27.35,9.4,32.5,10.2,'#3e5e6d');
 for(let i=0;i<=8;i++){
  b(-21.12,20.22,22.28+i*1.25,.15,32.54,.084,frame);
  b(-21.1+i*1.15,20.22,22.21,.084,32.54,.15,frame);
 }
 for(let i=0;i<=19;i++){
  b(-21.15,4+i*1.71,27.3,.13,.05,10.2,frame);
  b(-16.5,4+i*1.71,22.18,9.3,.05,.14,frame);
 }
 // Recessed storefronts, double doors and wraparound canopy.
 b(-11.3,3.31,-25.58,10.49,6.53,.24,'#294154');
 b(-17.05,3.33,.5,.15,6.38,51.9,'#334659');
 for(let j=0;j<10;j++)b(-17.1,3.35,-25+j*5.436,.94,6.7,1.02,stone);
 for(let j=0;j<22;j++)b(-17.13,3.23,-25+j*2.24,.08,6.44,.07,frame);
 for(let j=0;j<=8;j++)b(-16.48+1.28*j,3.31,-25.78,.085,6.36,.18,frame);
 b(-11.35,3.17,-25.8,10.4,.16,.17,frame);
 for(let j=0;j<4;j++){
  // Bronze cappings give the glass doors a thicker recessed surround.
  b(-15.2+j*2.56,1.73,-25.93,.11,2.98,.13,'#171b1e');
  b(-15.2+j*2.56,2.99,-25.98,1.36,.038,.07,'#bbb59d');
 }
 for(let j=0;j<3;j++){
  const x=-13.92+j*2.56;
  b(x,1.73,-25.83,2.36,2.83,.12,'#314352');
  b(x,1.7,-25.92,.08,2.9,.12,frame);
  for(let s of [-1,1])b(x+s*.14,1.6,-26,.04,.67,.06,'#e7d9b5');
 }
 b(-12.9,3.58,-27.4,13.95,.46,3.83,canopy);
 b(-18.38,3.58,-18.05,3,.46,14.87,canopy);
 b(7,3.57,-36.74,8.8,.42,2.62,canopy);
 b(-44,2.52,25.95,20,5,.37,'#344855');
 b(-44,3.41,24.33,21.78,.33,3.51,canopy);
 for(let j=0;j<12;j++)b(-53.95+j*1.8,2.6,25.71,.14,5.2,.2,frame);
 for(let j=0;j<6;j++){
  c(-18.76+2.25*j,3.34,-28.41,.117,.117,.042,'#fff0cb',10);
  c(-19.01,3.34,-24.14+2.25*j,.117,.117,.042,'#fff0cb',10);
 }
 for(let j=0;j<3;j++)b(-12.64,.105+j*.095,-27.35,15-j*.49,.095,5.9-j*.74,['#beb6a7','#d6caba','#ece3cf'][j]);
 // Northwest vestibule lettering. Paths follow the gold lettering on the lintel
 // in the CCTV News photo of 17 March 2024, correcting the oblique camera view.
 const cv=document.createElement('canvas');cv.width=1024;cv.height=480;
 const ctx=cv.getContext('2d'),gold=ctx.createLinearGradient(0,0,0,450);
 gold.addColorStop(0,'#fff7c5');gold.addColorStop(.34,'#f8ce78');gold.addColorStop(.55,'#ffe7a3');gold.addColorStop(.68,'#daa05a');gold.addColorStop(.97,'#ffdf92');
 ctx.fillStyle=gold;ctx.shadowColor='#251307';ctx.shadowOffsetX=4;ctx.shadowOffsetY=6;ctx.shadowBlur=2;
 const lines=[
  'M92 100Q167 90 152 134L128 148Q107 131 92 100ZM64 161Q115 154 146 140Q189 143 152 168L90 201Q66 207 64 161ZM64 207Q108 188 107 240L88 269Q63 257 64 207ZM119 187Q148 184 168 202Q159 224 117 263L96 263Q132 214 119 187ZM20 288Q78 272 164 256Q210 246 226 279Q221 297 169 286Q89 285 28 315Z',
  'M337 147Q318 119 365 84Q389 90 394 108Q377 124 337 147ZM361 125Q410 135 365 178L358 192Q372 210 367 297Q341 292 345 255L347 202Q327 225 308 233Q309 215 331 187L327 180Q353 162 361 125ZM420 58Q426 24 462 66L460 74Q485 72 492 88L445 110L433 129L483 110Q503 112 508 130L468 182L448 176L470 129L456 135L448 172L436 174L436 142L428 148L421 175L410 177L409 151L398 146L426 116L402 114Q390 100 428 92L429 72Z M387 145L404 147L412 175Q462 159 479 172L467 183L408 198Q390 199 387 145ZM374 214Q419 203 458 186Q486 172 492 192L451 211L463 223Q515 175 535 221Q537 246 490 235L502 214L471 232L458 248Q430 265 430 218L398 230L392 285Q372 290 382 235ZM404 233Q418 229 423 251Q434 272 475 265L467 236Q482 239 513 271Q497 294 446 282Q402 277 404 233Z',
  'M674 44Q718 56 709 79L705 94Q724 90 718 119L701 134Q717 160 692 192Q701 217 677 222Q633 254 644 197Q671 184 679 150Q638 204 613 141L635 145L676 111ZM743 19Q784 11 777 57Q796 46 809 67L781 97L808 103L805 117L764 124L752 143Q801 114 820 141L773 156L806 177Q850 157 862 188L808 192L788 212Q841 221 840 248Q829 269 775 231Q750 261 713 252L750 230L725 232L738 211L697 226L704 276Q672 275 680 210L744 191L754 160L723 191L713 185L737 156L717 152L713 137L744 131L755 94L728 125L716 114Q725 94 751 78L753 53Z M756 213L773 212L781 194L761 196Z M764 182L789 172L776 164L768 165Z'
 ];
 ctx.save();ctx.scale(1.125,1.125);
 for(let i=0;i<3;i++){ctx.save();ctx.translate(0,[-14,0,25][i]);ctx.fill(new Path2D(lines[i]),'evenodd');ctx.restore()}
 ctx.restore();ctx.textAlign='center';ctx.font='bold 136px Georgia,"Times New Roman",serif';ctx.fillText('Lide Building',512,435,986);
 const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 const lettering=new T.Mesh(new T.PlaneGeometry(4.65,2.17),new T.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.04}));
 lettering.name='立德楼 · Lide Building';lettering.rotation.y=PI;lettering.position.set(-11.91,5.45,-26.07);k.root.add(lettering);
 // Forecourt and the lawn west of the lobby. Retain the old random sequence elsewhere.
 const x=k.root.position.x,z=k.root.position.z,oldSeed=seed;
 patch(x-11,z-43,51,18,1,.018);
 path(x-23,z-43,x-23,z-68,6,1,.024);
 patch(x-13,z-34,26,18,1,.022);
 patch(x-48,z+1.8,54,46,7,.016);
 patch(x-47,z+2,42,32,6,.026);
 path(x-27,z-12,x-59,z+18,2.83,1,.035);
 path(x-23,z-25,x-23,z+24,6,1,.034);
 path(x-19,z-28,x-27,z-36,5.8,1,.028);
 for(let j=0;j<16;j++)bush(x-28-j*1.98,z-15.9,1.02,j%2);
 for(let j=0;j<4;j++)tree(x-71,z-13+j*8.9,.97,j%2,1);
 bikes(x-23,z+1,7,H);
 piece(buildStudent,x-23.6,z-29.7,PI+.44,3);
 piece(buildStudent,x-25.1,z-29.4,.72,5);
 seed=oldSeed;
}

