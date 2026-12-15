// Zhongguancun east entrance. Coordinates are local to the front of each landmark.
const gateInk='#762127',gateEdge='#421719';
function gateName(k){
 const glyphs=inscriptionData['中国人民大学'];
 for(let [j,g] of glyphs.entries()){
  inscribe(k,'中国人民大学',j,-11.5,[5.67,5.012,4.32,3.68,3.02,2.35][j],2.933,g.w*.00546,g.h*.00546,0,gateInk,gateEdge,.031,0,.36)
 }
}
function mottoStone(k){
 const set=inscriptionData['实事求是'];
 for(let [i,g] of set.entries())inscribe(k,'实事求是',i,[-.67,.10,.98,1.86][i],[1.29,1.30,1.32,1.30][i],1.037,g.w*.00232,g.h*.00232,0,'#123b3c','#161f1c',.014,0,-.65)
}

function buildGate(k) {
  const {box,cyl,ball,beam,mesh,sign}=k;
  const stone=['#d2c7b8','#d5cbbb','#d6cebf','#d0c6b6','#d9cfc0'];
  const joint='#978e83', dark='#454342', silver='#b4b7b3';
  // Blocks of warm grey granite, with restrained recessed joints.
  function clad(x,y,z,w,h,d,nx,ny,nz) {
    box(x,y,z,w-.036,h-.028,d-.036,joint);
    const sw=w/nx, sh=h/ny, sd=d/nz;
    for(let r=0;r<ny;++r) {
      const yy=y-h/2+(r+.5)*sh;
      for (const side of [-1,1]) {
        for (let i=0;i<nx;++i) {
          const c=stone[(i*7+r*3+r*r+i*r+10)%5];
          box(x-w/2+(i+.5)*sw,yy,z+side*(d*.5-.018),sw-.011,sh-.012,.036,c);
        }
        for (let i=0;i<nz;++i)
          box(x+side*(w*.5-.018),yy,z-d/2+(i+.5)*sd,.036,sh-.012,sd-.014,stone[(i+r*3+1)%5]);
      }
    }
  }
  // The lintel cantilevers over the freestanding south name wall.
  clad(.8,9.04,0,28.8,2.18,5.8,18,2,4);
  box(.8,10.16,0,28.81,.07,5.82,'#e4dacb');
  box(.8,10.207,0,28.58,.039,5.53,'#9b9990');
  box(0,7.943,0,27.18,.052,5.73,'#b3aa9d');
  for(const z of [-1.64,1.64]) for(let i=-3;i<=3;i++) {
    cyl(i*2.49,7.894,z,.173,.158,.045,dark,12);
    cyl(i*2.49,7.861,z,.135,.135,.027,'#fff5ce',12);
  }
  clad(-11.5,3.75,0,4.20,7.04,5.8,5,10,5);
  box(-11.5,.14,0,4.26,.28,5.87,'#a29988');
  box(-11.5,7.29,0,4.205,.06,5.805,'#cbc0b1');
  // Inset window on the side of the south pier.
  box(-9.37,4.95,1,.065,1.04,1.1,'#726858');
  box(-9.32,4.95,1,.04,.89,.97,'#425a60');
  box(-9.31,4.39,1,.23,.09,1.36,'#ddd0bc');
  box(-9.29,4.95,1,.03,.89,.035,'#b9ab96');
  // The opposite pier has an abstract, carved relief. Build its recessed shapes directly.
  clad(14.40,3.965,0,1.6,7.93,5.8,1,6,4);
  box(11.5,3.92,-.72,4.2,7.84,4.34,'#b3a793');
  const cutouts=[[.43,6.26,.71,.99],[2.26,5.92,.62,.68],[2.26,5.57,1.52,.21],[1.1,4.43,.74,.74],[.39,3.14,.32,1.09],[.42,2.38,1.45,.45],[.48,1.6,.49,.5],[1.56,.64,.4,1.49],[2.69,.64,.81,.77],[.49,.65,.76,.34]];
  const ys=[0,7.8,...cutouts.flatMap(([x,y,w,h])=>[y,y+h])].sort((a,b)=>a-b);
  for(let i=0;i<ys.length-1;i++){
    const y=(ys[i]+ys[i+1])/2,h=ys[i+1]-ys[i];
    if(h<1e-5)continue;
    const intervals=cutouts.filter(c=>c[1]<y&&c[1]+c[3]>y).sort((a,b)=>a[0]-b[0]);
    let left=0;
    for(const [x,_,w] of [...intervals,[4.2,0,0]]){
      if(x>left)box(9.4+(left+x)*.5,y,1.558,x-left,h,.24,'#e0d6bf');
      left=x+w;
    }
  }
  box(11.5,.14,-.66,4.21,.28,4.76,'#978b78');
  box(11.5,7.855,-.66,4.21,.11,4.79,'#b8ac9b');
  // Enamel street-address plate.
  box(12.44,3.68,1.706,.96,.63,.055,'#927342');
  box(12.44,3.68,1.74,.891,.56,.024,'#e3b960');
  sign('中关村大街',12.44,3.845,1.76,.67,.12,'#553914',null,0,'sans-serif');
  sign('59',12.44,3.606,1.76,.42,.31,'#553914',null,0,'sans-serif');
  for(const side of [-1,1]){
    const x=side*4.8;
    clad(x,4.19,-.30,.65,7.43,4.78,1,6,3);
    box(x,7.875,-.30,.68,.10,4.84,'#897f70');
    box(x,.27,-.30,.69,.54,4.84,'#a8a091');
    // Thin green metal leaves fold parallel to the piers, preserving open passages.
    for(let t of [-1,1]) {
      const xx=x+t*.39;
      for(let j=0;j<=14;j++)box(xx,1.32,-2.54+j*.25,.046,2.31,.041,'#45615a');
      for(let yy of [.17,1.91,2.46])box(xx,yy,-.79,.059,.053,3.57,'#36574d');
      box(xx,1.32,.96,.078,2.43,.085,'#33534a');
      box(xx,1.27,.969,.04,.24,.093,silver);
    }
    // Low granite lodges and bronze mullioned windows on either side.
    const wx=18.53*side,h=side===1?5.51:4.79;
    clad(wx,h*.5,-1.6,9.55,h,7.13,8,5,5);
    box(wx,h+.016,-1.6,9.65,.09,7.23,'#e3d9c9');
    box(wx,h+.07,-1.6,9.31,.044,6.91,'#9b9487');
    const px=side*19.12;
    box(px,2.29,1.996,6.12,1.64,.126,'#413a33');
    box(px,1.443,2.017,6.34,.085,.245,'#d5c8b4');
    for(let j=0;j<6;j++){
      const xx=px+(j-2.5)*1.0;
      box(xx,2.15,2.073,.927,1.19,.038,['#506b70','#596e70','#54686c'][j%3]);
      box(xx,2.92,2.073,.927,.237,.038,'#354e55');
    }
    box(px,3.146,2.027,6.35,.12,.44,'#c1b09a');
    box(px+side*.053,.205,2.527,6.25,.41,.81,'#928271');
    box(px+side*.053,.416,2.527,6.32,.055,.91,'#cec1ac');
    box(px+side*.053,.56,2.527,6.18,.28,.78,'#415028');
    for(let i=0;i<14;i++){
      const xx=px+(i-6.5)*.442;
      ball(xx,.685,2.55,.36,.235+.035*Math.cos(i),.41,['#718740','#647d3c','#7c8847'][i%3],0);
      for(let j=-1;j<=1;j++)ball(xx+j*.12,.89+.05*Math.sin(i*41+j),2.69+.12*Math.cos(j*15+i),.116,.103,.103,['#be382e','#df6442','#edb850'][(i*2+j+1)%3],0);
    }
  }
  // Creeper hangs from the edge of the south lodge.
  for(let i=0;i<22;i++){
    const x=-23.09+i*.426;
    const extent=1.1+1.82*(.5+.5*Math.sin(i*.7+1))*(.75+.25*Math.cos(i*17));
    for(let j=0;j<5;j++){
      ball(x+.043*Math.cos(i+j),4.78-extent*j*.237,2.092,.406-.033*j,.46,.24,['#617939','#526b37','#829248','#819041'][(i*i+i+j)%4],0);
    }
  }
  // Thin layers of Virginia creeper broken up along the edge of the lodge.
  for(let i=0;i<37;i++)for(let j=0;j<4;j++){
   let v=-22.82+i*.239,u=4.9-(.106+.33*(.5+.5*Math.sin(i*.39)))*j;
   spray(1179.31+.076*Math.sin(i+j),u,922-v,.785,.73,['#53804d','#2c6745','#649747','#77a359'][(i+7*j)%4],i*1.116,.12,i+j)
  }
  gateName(k);
}

function buildStone(k) {
  const {box,cyl,ball,beam,mesh}=k;
  const pi=Math.PI;
  let seed=1937;
  const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  // Oval garden, with a low rim, a belt of flowers and clipped shrubs.
  function oval(rx,rz,y,h,color) {
    const verts=[0,y,0],tris=[];
    const n=64;
    for(let i=0;i<n;i++) {
      const a=-2*pi*i/n, x=rx*Math.cos(a),z=rz*Math.sin(a);
      verts.push(x,y,z,x,y-h,z);
      const p=1+2*i,q=1+2*((i+1)%n);
      tris.push(0,p,q,p,p+1,q,q,p+1,q+1);
    }
    mesh(verts,tris,color);
  }
  oval(7,3.6,.178,.21,'#a69b8a');
  oval(6.99,3.59,.213,.052,'#e6dcc1');
  oval(6.83,3.42,.245,.05,'#778341');
  // The four large characters sit on the broad face of the pale, asymmetrical marble.
  const outline=[
    [-4.12,.28],[-1.85,.26],[-.5,.23],[1.28,.26],[3.94,.3],[3.68,.68],
    [3.12,1.08],[3.26,1.43],[3.13,1.95],[2.99,2.06],[2.68,2.48],[2.54,2.89],[2.21,3.13],
    [2.18,3.94],[2.04,4.23],[1.51,4.15],[1.17,3.68],[.91,3.4],[.65,3.13],[.02,3.04],[-.49,2.78],
    [-1.31,2.48],[-1.82,2.03],[-2.41,1.82],[-3.28,1.1],[-3.91,.6]
  ];
  const n=outline.length;
  const front=outline.map(([x,y])=>[x,y,1.02]);
  const rim=outline.map(([x,y],i)=>[x*(1.047+.046*rnd()),Math.max(.17,y*(1.02+.066*rnd())),.54+.34*rnd()]);
  const sides=outline.map(([x,y],i)=>[x*(1.04+.10*rnd()),Math.max(.17,y*(1+.094*rnd())),-.33-.54*rnd()]);
  const back=outline.map(([x,y],i)=>[x*(.86+.14*rnd()),Math.max(.17,y*(.81+.095*rnd())),-.88-.3*rnd()]);
  function fan(pts,peak,col,reverse=false) {
    const tris=[];
    for(let i=0;i<n;i++) tris.push(...(reverse?[n,(i+1)%n,i]:[n,i,(i+1)%n]));
    mesh([...pts,peak].flat(),tris,col);
  }
  fan(front,[0,1.55,1.02],'#bbab91');
  fan(back,[.17,1.35,-1.47],'#c7bca9',true);
  const chips=['#cbc2af','#ddd5c5','#ebe3d3','#cec7b9','#bcb4a3','#d4cabb'];
  for(const [a,b] of [[front,rim],[rim,sides],[sides,back]]) {
    const faces=chips.map(()=>[]);
    const points=[...a,...b].flat();
    for(let i=0;i<n;i++) {
      const j=(i+1)%n;
      faces[Math.floor(rnd()*6)].push(i,i+n,j);
      faces[Math.floor(rnd()*6)].push(j,i+n,j+n);
    }
    faces.forEach((f,i)=>{if(f.length)mesh(points,f,chips[i]);});
  }
  // Small flakes along the cut edges. Middle left undisturbed for the inscription.
  const blemishes=[];
  for(let i=0;i<n;i++){
    const [x,y]=outline[i], [xx,yy]=outline[(i+1)%n];
    const scale=.04+.045*rnd();
    blemishes.push(x,y,1.025,xx,yy,1.025,(x+xx)*(.5-scale*.47),(y+yy)*.5+(1.72-y)*scale,1.025);
  }
  mesh(blemishes,Array.from({length:n*3},(_,i)=>i),'#d1c8b8');
  mottoStone(k);
  for(let i=0;i<56;i++) {
    const a=i*pi/28, x=5.71*Math.cos(a), z=2.32*Math.sin(a);
    const h=.325+.092*rnd();
    ball(x,.42,z,.64,h,.48,['#657b33','#516c35','#7b9344','#8b9145'][i%4],0);
    if(i%2===0)ball(x*.954,.53,z*.954,.46,.28,.38,'#80923c',0);
  }
  for(let i=0;i<168;i++){
   const a=i*pi/84;
   spray(1140+2.45*Math.sin(a),.532+.102*Math.sin(7.9*i),922-5.74*Math.cos(a),.966,.704,['#78a355','#52904e','#365f44','#5d9447'][(7*i)%4],i*1.282,.14,i*.387)
  }
  // Sparse clusters at the garden edge leave the four characters unobstructed.
  const flowers=['#f1a266','#dc6f51','#db5140','#e08e8d','#ffe8b2'];
  for(let i=0;i<105;i++) {
    const a=i*2*pi/105+.009*rnd(),x=6.27*Math.cos(a),z=2.94*Math.sin(a),h=.46+rnd()*.13;
    ball(x,.362,z,.31,.205,.26,i%2?'#657836':'#818d41',0);
    const color=flowers[(i%5+Math.floor(i/8))%5];
    spray(1140+z,.434,922-x,.707,.405,'#4a8143',i*2.251,.4,i);
    spray(1140+z,h+.061,922-x,.333,.247,color,i*.271,.06,i);
    for(let j=0;j<3;j++){
      const r=.055+.064*rnd();
      ball(x+.36*(rnd()-.5),h+rnd()*.08,z+.28*(rnd()-.5),r*.55,r*.46,r*.55,color,1);
    }
  }
  // Historic-style clusters of opal globes.
  for (const side of [-1,1]) {
    const x=side*5.36,z=-1.14, paint='#45463c', ring='#977d48';
    cyl(x,.41,z,.32,.37,.38,paint,10);
    cyl(x,.87,z,.16,.255,.67,paint,12);
    cyl(x,2.93,z,.069,.122,3.63,paint,12);
    for(const yy of [1.16,1.24,4.02,4.12,4.65]) cyl(x,yy,z,.13,.13,.052,ring,12);
    cyl(x,4.92,z,.085,.085,.51,paint,10);
    for(let i=0;i<5;i++){
      const dx=i===4?0:.62*Math.cos(i*pi/2+.58),dz=i===4?0:.62*Math.sin(i*pi/2+.58),yy=i===4?5.15:4.75;
      if(i!==4){
        beam(x,4.1,z,x+dx,4.51,z+dz,.039,paint);
        beam(x,4.49,z,x+dx,4.51,z+dz,.035,paint);
        cyl(x+dx,4.6,z+dz,.048,.048,.29,paint,8);
      }
      cyl(x+dx,yy,z+dz,.114,.072,.132,ring,10);
      ball(x+dx,yy+.219,z+dz,.186,.21,.186,'#fff5d9',1);
    }
  }
  // Pole and cloth. The stars use the 30 x 20 construction grid.
  const fz=-2.8;
  cyl(-.4,.56,fz,.37,.52,.6,'#b0a791',16);
  cyl(-.4,1.01,fz,.153,.25,.45,'#898d88',16);
  cyl(-.4,7.71,fz,.043,.093,13.11,'#c5c6c0',12);
  ball(-.4,14.31,fz,.096,.096,.096,'#d2ad62',1);
  function flagPoint(u,v,offset=0) {
    const t=u/30;
    return [-.345+u*.108,14.16-v*.108-t*.21+.06*t*Math.sin(t*7+v*.06),fz+.145*Math.sin(t*9.6+v*.033)*(.4+t)+offset];
  }
  const cloth=[],faces=[];
  for(let i=0;i<=30;i++){
    for(let j=0;j<=5;j++){
      cloth.push(...flagPoint(i,j*4));
      const q=i*6+j;
      if(i<30&&j<5)faces.push(q,q+1,q+6,q+6,q+1,q+7);
    }
  }
  mesh(cloth,faces,'#d41e27');
  for(const [u,v,r] of [[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]]) {
    for (const s of [-1,1]) {
      const offset=.009*s, star=flagPoint(u,v,offset), idx=[];
      const angle=r===3?-pi*.5:Math.atan2(5-v,5-u);
      for(let i=0;i<10;i++){
        const t=angle+i*pi/5, rr=i%2?r*.382:r;
        star.push(...flagPoint(u+rr*Math.cos(t),v+rr*Math.sin(t),offset));
      }
      for(let i=0;i<10;i++)idx.push(0,1+(i+1)%10,1+i);
      mesh(star,idx,'#ffe06b');
    }
  }
}

