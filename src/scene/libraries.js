function buildOld(k) {
  const {box:b,sign,beam}=k;
  const wall='#d8d5ca', cream='#ebe2d0', cut='#b4aa98', shade='#988f83', sash='#315b5b', gold='#e2c58a', trim='#a5a893';
  const glass=['#465e5c','#506764','#678288','#465f65','#385059','#60787c','#749092'];
  const both=[-1,1];
  function body(x,z,w,d,h){
    b(x,h/2,z,w,h,d,wall);
    b(x,.48,z,w+.12,.96,d+.12,shade);
    b(x,1.04,z,w+.27,.15,d+.27,cream);
    b(x,h-.43,z,w+.12,.21,d+.12,cut);
    b(x,h-.16,z,w+.27,.28,d+.27,cream);
    b(x,h+.05,z,w+.8,.17,d+.8,'#968e83');
    b(x,h+.24,z,w+.64,.22,d+.64,cream);
    b(x,h+.34,z,w-.49,.06,d-.49,'#86877e');
    for(const s of both){
      b(x,h+.53,z+s*(d/2-.13),w,.46,.27,wall);
      b(x+s*(w/2-.13),h+.53,z,.27,.46,d,wall);
    }
  }
  body(0,5.35,59.2,10.7,16.4);
  body(0,5.97,15.58,11.66,17.5);
  body(0,-14.32,30.94,28.64,19.49);
  for(const s of both) body(s*18,-5.25,5,10.8,16.16);
  function facade(x,z,dx,dz,n,pitch,rows,startY,dy) {
    // dx,dz form the horizontal basis, with outward normal (-dz,dx).
    function slab(u,y,v,w,h,d,color) {
      b(x+dx*u-dz*v,y,z+dz*u+dx*v,dx?w:d,h,dx?d:w,color);
    }
    for(let i=0;i<n;i++){
      let u=(i-(n-1)*.5)*pitch,W=pitch*.72,H=dy*.68;
      for(let j=0;j<rows;j++){
        const y=startY+j*dy;
        slab(u,y,.06,W+.25,H+.19,.15,cut);
        slab(u,y,.16,W,H,.11,sash);
        slab(u,y,.23,W-.2,H-.18,.055,glass[(i*5+2*j)%7]);
        for(const s of both)slab(u+s*W*.18,y,.27,.063,H,.08,trim);
        slab(u,y+.26*H,.27,W,.087,.08,trim);
        slab(u,y-.51*H,.21,W+.4,.12,.38,cream);
        slab(u,y+.54*H,.13,W+.32,.11,.29,cream);
      }
    }
  }
  for(const s of both){
    facade(s*18.69,10.7,1,0,6,3.39,4,2.68,3.77);
    facade(s*29.6,5.35,0,-s,3,3.11,4,2.68,3.77);
    facade(s*25.1,0,-1,0,2,3.38,4,2.68,3.77);
    facade(s*20.5,-5.9,0,-s,3,2.8,4,2.68,3.77);
    for(let i=0;i<7;i++) {
      let x=s*(8.52+i*3.39);
      b(x,8.31,10.8,.42,14.66,.27,'#e4dac6');
      b(x,8.31,10.97,.27,14.7,.09,cream);
    }
    for(let i=0;i<4;i++) b(s*18.69,1.21+3.77*i,10.87,21.57,.12,.41,cream);
    b(s*15.47,9.73,-12.65,.12,19.32,3.58,cut);
    for(let j=0;j<5;j++) {
      b(s*15.58,2.39+j*3.69,-12.65,.16,2.55,2.86,glass[j]);
      b(s*15.71,2.39+j*3.69,-12.65,.14,2.55,.12,trim);
    }
  }
  facade(0,-28.64,-1,0,9,3.2,5,2.45,3.67);
  for(let i=-4;i<=4;i++) {
    b(i*3.2,19.92,-7.1,.12,.11,12.8,'#a6aaa2');
  }
  // Slightly lowered projecting porch and the upper, three-bay window wall.
  b(0,8.71,11.93,14.44,16.85,.43,'#c7bdac');
  for(let i=1;i<=15;i++) b(0,i*1.08,12.162,14.35,.029,.05,'#aba395');
  for(let i=-3;i<=3;i++) b(i*2.02,8.7,12.16,.029,16.61,.046,'#aca594');
  for(let i=-1;i<=1;i++){
    let x=i*4.21;
    for(let j=0;j<2;j++){
      let y=9.05+4.43*j;
      b(x,y,12.21,3.93,3.83,.29,'#8f897b');
      b(x,y,12.33,3.64,3.59,.2,sash);
      b(x,y,12.466,3.37,3.3,.088,glass[(i+2)*2-j]);
      for(let a=-1;a<=1;a++)b(x+a*.86,y,12.544,.084,3.38,.102,'#718475');
      for(let a=0;a<2;a++) b(x,y+.82-a*1.64,12.544,3.38,.08,.1,'#788979');
      b(x,y-1.92,12.44,4.01,.21,.54,cream);
      b(x,y+1.9,12.3,4,.11,.37,cream);
    }
  }
  for(let i=-1.5;i<=1.5;i++) b(i*4.21,11.78,12.37,.41,9.83,.59,cream);
  for(const s of both){
    b(s*7.24,8.89,12.18,.91,16.93,.96,wall);
    b(s*7.24,8.89,12.68,.58,16.95,.12,cream);
  }
  b(0,17.45,12.32,15.72,.35,1.31,cream);
  b(0,17.76,12.37,16.19,.26,1.71,'#969589');
  b(0,17.99,12.31,15.99,.2,1.52,cream);
  b(0,6.77,12.86,15.43,.16,2.35,'#706f63');
  b(0,6.53,12.92,15.28,.32,2.08,cream);
  b(0,5.48,12.55,12.2,1.79,.64,'#d3c8b5');
  b(0,4.51,12.75,12.81,.17,.92,cream);
  for(let j=0;j<3;j++)inscribe(k,'藏书馆',j,[-1.72,0,1.78][j],5.48,12.957,[1.18,1.23,1.52][j],[1.32,1.30,1.31][j],0,'#c88158','#7b4131',.076,1,.64);
  // Strong green lintel and period steel doors, separated by narrow gold rails.
  b(0,2.46,12.39,11.52,3.99,.37,'#3c594f');
  for(let i=-2;i<=2;i++){
    const x=i*2.21;
    b(x,3.84,12.61,2.03,.81,.12,'#3d5550');
    b(x,3.84,12.71,.07,.8,.13,trim);
    for(const s of both){
      b(x+s*.535,2.01,12.66,1.01,2.69,.16,'#536e5a');
      b(x+s*.535,2.19,12.78,.84,2.13,.12,'#2c4444');
      b(x+s*.535,2.72,12.87,.87,.072,.08,'#7d8c73');
      b(x+s*.122,1.96,12.94,.045,.63,.12,gold);
    }
    b(x,3.36,12.83,2.2,.09,.12,'#9da994');
  }
  for(const s of both){
    b(6.31*s,2.48,12.69,1.07,4.03,1.16,wall);
    b(6.31*s,.81,12.73,1.16,.6,1.27,shade);
    b(6.31*s,4.24,12.74,1.17,.3,1.3,cream);
    b(6.31*s,2.14,13.32,.51,1.29,.11,'#786849');
    b(6.31*s,2.14,13.39,.44,1.21,.06,'#c5b188');
  }
  b(0,.26,12.34,16.08,.52,3.32,'#aeaa9f');
  for(let i=0;i<4;i++) {
    const h=.134*(4-i);
    b(0,h/2,13.97+i*.365,16.3,h,.38,'#bfb7a6');
    b(0,h,14.12+i*.365,16.35,.037,.078,cream);
  }
  for(const s of both) {
    b(s*8.02,.46,13.19,.35,.91,4.51,'#b8b09f');
    b(s*8.02,.95,13.19,.47,.14,4.59,cream);
    for(let i=0;i<4;i++) beam(3.5*s,.51,13.95+i*.39,3.5*s,1.49-i*.13,13.95+i*.39,.043,'#807b72',6);
    beam(3.5*s,1.51,13.89,3.5*s,1.06,15.27,.061,'#8d887e',8);
  }
}

// Museum (former West Library). Curving limestone ribbons, a half-round frieze
// and the long processional stair distinguish the plaza-facing elevation.
function buildMuseum(k) {
  const {box:b,cyl:c,beam,mesh,sign}=k;
  const pale='#e5ddcd', edge='#f1ebdc', trim='#b6ad9f', frame='#456372', blue='#3c5c69', both=[-1,1];
  const windows=['#627f88','#446877','#58808d','#527989','#688e99','#537381'];
  const half=Math.PI/2, W=29.64, r=3.82;
  // Compound rectangles with round corners. Stack stone and curtain-wall strips.
  function ribbon(x0,x1,z0,z1,y,h,rad,col) {
    let w=x1-x0,d=z1-z0,x=(x0+x1)*.5,z=(z0+z1)*.5;
    b(x,y,z,w-2*rad,h,d,col);
    b(x,y,z,w,h-.002,d-2*rad,col);
    for(const sx of both) for(const sz of both)c(x+sx*(w/2-rad),y,z+sz*(d/2-rad),rad,rad,h-.004,col,40);
  }
  function layer(y,h,delta,col){
    for(const s of both) {
      const x1=s>0?9.02:-W,x2=s>0?W:-9.02;
      ribbon(x1-delta,x2+delta,-16.44-delta,3.69+delta,y,h,r+delta,col);
    }
  }
  b(0,9.36,-10.23,27.63,18.72,12.43,pale);
  b(0,18.9,-10.23,27.88,.28,12.52,edge);
  b(0,19.25,-10.41,15.6,1.07,7.54,'#bcb4a7');
  b(0,19.88,-10.4,15.93,.22,7.81,pale);
  for(let i=-3;i<=3;i++) b(i*1.89,19.39,-6.6,1.55,.51,.16,frame);
  layer(1.735,3.47,0,'#c7bcac');
  layer(.49,.98,.09,'#928d83');
  for(let j=0;j<3;j++) {
    let y=5.47+j*5;
    layer(y,4.04,-.24,blue);
    layer(y+2.57,1.2,.02,pale);
    layer(y-1.68,.48,.03,pale);
    layer(y-1.36,.14,.08,edge);
    layer(y+1.83,.43,.05,edge);
    layer(y+1.05,.11,-.12,frame);
    for(const s of both) {
      const cx=19.33*s;
      for(const sz of both){
        const z=sz>0?3.54:-16.29;
        for(let i=-4;i<=4;i++){
          const x=cx+1.46*i;
          b(x,y+.09,z,1.373,2.76,.12,windows[(i+6+j*2)%6]);
          b(x+.712,y+.11,z+.07*sz,.072,2.93,.1,frame);
          b(x,y+.89,z+.1*sz,1.42,.084,.08,'#7d9397');
        }
      }
      for(let i=-4;i<=4;i++) {
        const z=-6.38+1.39*i;
        b(s*29.52,y+.08,z,.12,2.8,1.31,windows[(i+j+5)%6]);
        b(s*29.6,y+.9,z,.09,.08,1.36,'#7d9397');
      }
      for(const sz of both) for(const sx of both) {
        let xc=cx+sx*6.49,zc=-6.375+sz*6.245;
        for(let i=0;i<6;i++){
          let a=(i+.5)*Math.PI/12,xx=sx*Math.sin(a),zz=sz*Math.cos(a);
          b(xc+xx*3.62,y+.12,zc+zz*3.62,.89,2.77,.12,windows[(i+j)%6],Math.atan2(xx,zz));
        }
      }
    }
  }
  layer(19,.34,.09,edge);
  layer(19.28,.25,.16,trim);
  layer(19.53,.27,.04,edge);
  for(const s of both){
    ribbon(s*19.33-9.2,s*19.33+9.2,-15.3,2.7,19.66,.08,2.7,'#aaa99f');
    b(s*19.33,19.98,-6.82,8,1.06,5.12,'#b5b1a4');
    b(s*19.33,20.61,-6.82,8.52,.25,5.39,pale);
    for(let a=0;a<8;a++){
      b(s*19.33-3.31+a*.94,20.06,-4.22,.78,.6,.12,'#67797a');
    }
    for(let i=-1;i<=1;i++) {
      b(19.34*s+i*3.94,2.07,3.75,3.22,2.06,.18,'#596865');
      b(19.34*s+i*3.94,2.07,3.88,.11,2.06,.12,'#979d92');
    }
    b(s*19.34,3.27,3.89,13.47,.34,.77,pale);
    b(s*19.34,1.04,3.97,13.47,.23,.73,'#b2a895');
  }
  // Rotunda, with a curved band of relief below the name.
  const zc=-5.17;
  c(0,6.23,zc,9.23,9.23,12.46,'#304756',72);
  for(let j=0;j<3;j++) {
    let y=4.88+j*3.01;
    for(let i=-10;i<=10;i++){
      let a=i*.132;
      b(9.3*Math.sin(a),y,zc+9.3*Math.cos(a),1.16,2.91,.17,windows[(i+11+j*3)%6],a);
      if(j===1) b(9.49*Math.sin(a),8.3,zc+9.49*Math.cos(a),.098,8.85,.16,'#9caca7',a);
    }
    c(0,y+1.51,zc,9.56,9.56,.22,'#788889',72);
  }
  b(0,5.49,4.31,10.05,4.2,2.44,'#32454b');
  b(0,7.79,4.63,11.72,.34,3.85,pale);
  b(0,7.61,5.06,11.67,.16,3.19,trim);
  for(let i=-2;i<=2;i++){
    const x=1.91*i;
    b(x,5.72,5.58,1.84,3.72,.21,'#938980');
    for(const s of both) {
      b(x+s*.443,5.34,5.75,.771,2.77,.17,'#2e4248');
      b(x+s*.085,5.31,5.91,.052,.77,.1,'#b0a692');
    }
    b(x,7.12,5.77,1.67,.64,.17,'#425f65');
  }
  for(const s of both) {
    for(const x of [6.45,9.63]){
      const z=x>8?1.75:4.34;
      c(s*x,8.07,z,.56,.56,9.14,'#ddd5c6',20);
      c(s*x,4.02,z,.65,.65,.79,'#93887b',20);
    }
  }
  c(0,12.27,zc,12.91,12.91,.45,'#a69c8e',96);
  c(0,12.55,zc,12.96,12.96,.2,edge,96);
  c(0,15.86,zc,12.86,12.86,6.52,pale,96);
  c(0,19.12,zc,12.92,12.92,.16,edge,96);
  c(0,19.32,zc,13.04,13.04,.22,trim,96);
  c(0,19.53,zc,12.97,12.97,.19,edge,96);
  c(0,19.65,zc,12.41,12.41,.1,'#a5a396',96);
  for(let i=-10;i<=10;i++){
    let a=i*.151;
    b(12.873*Math.sin(a),16.02,zc+12.873*Math.cos(a),.022,6.33,.033,'#c8bfb0',a);
  }
  for(let i=0;i<4;i++)c(0,13.84+i*1.389,zc,12.88,12.88,.028,'#c2b6a6',96);
  for(let i=-1;i<=1;i++){
    const a=i*.218;
    sign('博物馆'[i+1],13.035*Math.sin(a),16.52,zc+13.035*Math.cos(a),2.06,2.16,'#5c3921',null,a,'STKaiti, KaiTi, serif');
  }
  // Shallow bas relief, abstracted layered hill profiles around the curve.
  for(let j=0;j<3;j++){
    const verts=[],idx=[];
    for(let i=0;i<=256;i++){
      let a=(i/128-1)*1.26, t=a*12.93, rr=12.91+j*.052;
      let hill=.46+.28*Math.sin(t*.93+j*2)+.14*Math.cos(t*2.24-j*3)+.09*Math.sin(t*4.7+j)+.085*Math.sin(t*7);
      const h=12.79+(.94-.38*j)+hill*.81;
      verts.push(rr*Math.sin(a),12.69,zc+rr*Math.cos(a),rr*Math.sin(a),h,zc+rr*Math.cos(a));
      const v=i*2;
      if(i>0)idx.push(v-2,v,v-1,v-1,v,v+1);
    }
    mesh(verts,idx,['#b8ad9d','#cac0ae','#aa9f8e'][j]);
  }
  b(0,1.805,3.86,23.9,3.61,10.45,'#c3baae');
  b(0,3.64,3.86,24.17,.12,10.62,edge);
  // Broad stair with stone cheeks and a three-part rail.
  const total=22;
  for(let i=0;i<total;i++){
    const h=3.704*(1-i/total),z=9.28+i*.348;
    b(0,h/2,z,21.59,h,.36,'#b9b0a4');
    b(0,h,z+.131,21.62,.043,.12,'#ded8c9');
  }
  for(const s of both){
    b(s*11.45,2.21,8.46,1.25,4.42,1.48,'#c7bdaa');
    b(s*11.45,4.52,8.46,1.34,.21,1.55,pale);
    b(s*11.45,.46,16.51,1.25,.92,1.12,'#baaf9f');
    b(s*11.45,1,16.51,1.32,.17,1.18,pale);
    b(s*11.45,2.63,12.73,1.16,1.2,8.49,'#b2a793',0,0,.45);
    b(s*11.45,3.19,12.94,1.28,.19,8.45,pale,0,0,.45);
    for(let i=0;i<22;i++) {
      const h=(1-i/total)*3.704+.31;
      b(s*11.45,h/2,9.27+i*.348,1.14,h,.36,'#ada393');
    }
  }
  for(const x of [-6.78,0,6.78]){
    for(let i=0;i<=7;i++) beam(x,3.6-i*.505,9.31+i*1.046,x,4.65-i*.505,9.31+i*1.046,.045,'#787c79',8);
    beam(x,4.69,9.23,x,1.045,16.79,.065,'#969990',8);
  }
}

