// All dimensions are authored in mm from the ear canal. The head pivots as
// one smooth indexed mesh, including the eyes, lips and layered hair.
function studentHead({id=0,female=false,style=0,skin='#e8ba9e',hair='#261f21',glasses=false,low=false}={}){
 const xyz=[],rgb=[],idx=[],V3=(...v)=>new T.Vector3(...v);
 const {sin,cos,sqrt,PI,abs,exp,pow,max,min}=Math,TAU=2*PI;
 const sat=a=>max(0,min(1,a)),mix=(a,b,t)=>a+(b-a)*t,bell=x=>exp(-x*x),noise=k=>sin(5.311*id+7.231*k);
 const C=c=>new T.Color(c),shade=(c,k)=>c.clone().multiplyScalar(k),blend=(a,b,t)=>a.clone().lerp(b,t);
 const base=C(skin),ink=C(hair),brow=blend(ink,base,.073),warm=blend(base,C('#d97869'),.38),mouth=blend(base,C(female?'#ab4650':'#9b4950'),female?.78:.52);
 const sclera=blend(C('#f2eeea'),base,.11),lash=blend(C('#20191c'),ink,.4),crease=blend(base,C('#8e4942'),.49);
 const fw=(female?.959:1.004)*(1+.028*noise(8)),fh=(female?.99:1)*(1+.02*noise(3)),faceDepth=1+.022*noise(2);
 const S=style%4,swing=id%3===1?-1:1;
 const smile=.9+.55*noise(13),lids=.99+.09*noise(4)-.05*(smile-.7);
 const jaw=.038*noise(11),nose=1+.085*noise(9);
 function add(p,c){
  xyz.push(p[0]*fw*.001,p[1]*fh*.001,p[2]*faceDepth*.001);
  rgb.push(c.r,c.g,c.b)
 }
 function grid(nx,ny,loop,fn,reverse=false){
  const a0=xyz.length/3,w=loop?nx:nx+1;
  for(let j=0;j<=ny;j++)for(let i=0;i<w;i++){
   fn(i/nx,j/ny,i,j);
   if(j<ny&&i<nx){
    const a=a0+j*w+i,b=a0+j*w+(i+1)%w;
    if(reverse)idx.push(a,a+w,b,b,a+w,b+w);else idx.push(a,b,a+w,b,b+w,a+w)
   }
  }
 }
 function oval(x,y,z,rx,ry,rz,c,n=9,m=6,slant=0){
  grid(n,m,true,(u,v)=>{
   const t=u*TAU,a=(v-.5)*3.128;
   add([x+rx*sin(t)*cos(a)+slant*sin(a),y+ry*sin(a),z+rz*cos(t)*cos(a)],c)
  })
 }
 // Sweep elliptical sections along a curved centre line. Broad sections
 // produce hair ribbons. Round ones are used for spectacle frames.
 function sweep(points,width,depth,c,ref=[1,0,0],N=9,M=6,mod=null){
  const path=new T.CatmullRomCurve3(points.map(p=>V3(...p))),r=V3(...ref);
  let p,n,b,w,d;
  grid(M,N,true,(u,v,i)=>{
   if(i===0){
    const t=path.getTangent(v);p=path.getPoint(v);
    n=r.clone().addScaledVector(t,-r.dot(t)).normalize();b=t.clone().cross(n);
    const q=mod?mod(v):1;w=width*q;d=depth*q
   }
   const co=cos(TAU*u),si=sin(TAU*u);
   const f=p.clone().addScaledVector(n,w*co).addScaledVector(b,d*si);
   add([f.x,f.y,f.z],mod?shade(c,.87+.28*si*si+.12*sin(v*PI)):c)
  })
 }
 // Vertical skull profiles. Front and back depths are independent to give
 // a tapered chin, curved jaw, round occiput and gently sloping forehead.
 const profile=[
  [-96,2,68,62],[-94,14,78,50],[-90,23,83,35],[-84,32,84,23],
  [-77,41,82,9],[-69,49,82,-6],[-61,54,83,-18],[-54,58,84,-34],
  [-46,61,84,-51],[-39,64,84,-63],[-35,66,84,-70],[-32,67,84,-74],
  [-29,68,84,-78],[-26,69,84,-82],[-22,70,84,-85],[-16,71,84,-89],
  [-10,72,84,-91],[-4,72,84,-93],[2,72,84,-95],[7,72,84,-96],
  [12,72,85,-97],[17,72,86,-97],[22,72,87,-97],[28,72,87,-97],
  [36,72,86,-96],[48,72,84,-93],[59,71,80,-89],[72,67,74,-82],
  [84,60,65,-73],[95,51,53,-61],[104,40,42,-48],[112,27,28,-34],[117,12,12,-15],[118,1,1,-2]
 ];
 const pp=profile.map(([y,w,f,b])=>[y,w*(1+(female?-.045+jaw:.015+jaw)*sat((-y-21)/45)),f,b]);
 function dims(y){
  let i=1;while(i<pp.length-1&&pp[i][0]<y)i++;
  const a=pp[i-1],b=pp[i],t=sat((y-a[0])/(b[0]-a[0]));
  return [mix(a[1],b[1],t),mix(a[2],b[2],t),mix(a[3],b[3],t)]
 }
 function sculpt(x,y){
  const ax=abs(x),orb=bell((ax-31)/18),ridge=bell((ax-30)/22);
  return -5*orb*bell((y-7)/11)+3.2*ridge*bell((y-22)/10)
   +(3.7+.84*smile)*bell((ax-40)/21)*bell((y+11)/17)-1.8*bell((ax-51)/17)*bell((y+46)/17)
   +nose*(female?.89:.96)*(8*bell(x/9.5)*bell((y+7)/25)+14.8*bell(x/9.9)*bell((y+26)/10)+6.6*bell((ax-10)/6)*bell((y+31)/5.1)+2.5*bell(x/4.2)*bell((y+35)/5.3))
   +3.6*bell(x/19)*bell((y+57)/11)+2.5*bell(x/15)*bell((y+81)/8)
 }
 function front(x,y){
  const [w,f,b]=dims(y),k=max(.0001,1-(x/w)**2);
  return (f+b)/2+(f-b)/2*pow(k,.365)+sculpt(x,y)
 }
 const rows=low?[0,3,5,8,11,14,16,20,22,25,27,29,31,33]:pp.map((_,i)=>i);
 const nf=low?16:60;
 grid(nf,rows.length-1,true,(u,v,i,j)=>{
  const [y,w,f,b]=pp[rows[j]],a=TAU*u;
  // More horizontal samples across the nose and eyes.
  const t=a-.41*sin(a),co=cos(t),x=w*sin(t);
  let z=(b+f)/2+(f-b)/2*co,skinTone=base;
  if(co>0){
   z=front(x,y);
   const ax=abs(x);
   skinTone=blend(base,warm,.69*bell((ax-41)/18)*bell((y+17)/16)+.32*bell(x/13)*bell((y+28)/8));
   const ao=.17*bell((ax-31)/21)*bell((y-8)/10)+.16*bell(x/14)*bell((y+35)/4)+.06*bell(x/19)*bell((y+67)/6);
   skinTone=shade(skinTone,1-ao)
  }
  add([x,y,z],shade(skinTone,.99-.085*sat((-y-49)/40)-.085*bell((y-61)/13)*sat(co*1.4)))
 });
 for(const s of [-1,1]){
  oval(s*71,-4,0,10,26,14,warm,low?5:10,low?3:7,s*3.2);
  if(!low){
   oval(s*78,-4,2,4.1,17,9,blend(warm,crease,.72),8,5,s*2.2);
   oval(s*75,-21,5,5.2,8,6,warm,8,5);
   if(female&&(id%4!==2))oval(s*77,-24,11,2.9,3.4,2.9,C(id%2?'#f6e6ca':'#dca968'),8,5);
  }
  const nx=8.2,ny=-33;
  oval(s*nx,ny,front(nx,ny)+.32,3.15,1.25,1.5,blend(base,C('#673631'),.84),low?5:8,low?3:5);
 }
 const eyeX=31+1.6*noise(6),eyeY=5.1+noise(5)*1.3,eyeR=(female?14.7:14.2)+.56*noise(2);
 const gaze=noise(16)*1.35;
 for(const s of [-1,1]){
  const upper=t=>eyeY+(2.15+noise(9)*1.71)*(t-.5)+lids*(female?5.9:5.1)*pow(max(0,sin(t*PI)),.82);
  const lower=t=>eyeY+(2.15+noise(9)*1.71)*(t-.5)-lids*(female?3.95:3.4)*pow(max(0,sin(t*PI)),.83);
  const eyeZ=(t,y)=>front(eyeX+eyeR*(2*t-1),y)+1.38+2.8*max(0,sin(t*PI))*max(.1,1-((y-eyeY)/7.8)**2);
  const xn=t=>s*(eyeX+eyeR*(2*t-1));
  function stroke(n,fy,fz,c,offset=.2){
   grid(n,1,false,(t,v)=>{
    const x=xn(t),y=fy(t)+fz(t)*(v-.5);
    add([x,y,eyeZ(t,y)+offset],c)
   },s<0)
  }
  if(!low){
   grid(18,6,false,(t,v)=>{
    t=.001+.998*t;
    const y=mix(lower(t),upper(t),v);
    add([xn(t),y,eyeZ(t,y)],shade(sclera,.945-.38*pow(v,4)-.31*abs(t-.5)))
   },s<0);
   const iris=5.56,cc=.5+gaze*s/(eyeR*2);
   grid(18,6,false,(t,v)=>{
    t=.001+.998*t;
    const q=t*2-1,r=iris*sqrt(max(0,1-q*q)),u=cc+iris*q/(eyeR*2);
    const y=mix(max(lower(u),eyeY+.4-r),min(upper(u),eyeY+.4+r),v);
    const col=shade(C('#4c342c'),.47+.89*(1-v));
    add([xn(u),y,eyeZ(u,y)+.47],blend(col,C('#1e181c'),sat((q*q+((y-eyeY-.4)/iris)**2-.61)*3.8)))
   },s<0);
   const ex=xn(cc),z=eyeZ(cc,eyeY);
   oval(ex,eyeY+.2,z+.37,3.18,3.16,1.72,C('#201b1c'),10,6);
   oval(ex+1.49,eyeY+1.74,z+1.98,1.03,.96,.75,C('#fbebd4'),7,4);
   stroke(15,t=>lower(t)-.34,t=>.62*sin(PI*t)+.26,blend(crease,brow,.35),.65);
   stroke(18,t=>upper(t)+(female?3.32:2.62),t=>.94*sin(PI*t)+.06,crease,-.28);
  }else{
   const ex=s*eyeX+gaze;
   oval(ex,eyeY+1,front(ex,eyeY)+2.9,9,4.1,3.7,lash,6,3)
  }
  stroke(low?6:20,t=>upper(t)+.33,t=>.42+(female?2.08:1.78)*sin(PI*pow(t,1.36)),lash,.96);
  // Eyebrows taper to the outside; a slight asymmetry softens the expression.
  grid(low?5:16,1,false,(t,v)=>{
   const x=s*(11+41*t),y=eyeY+(female?16:14.8)+sin(t*PI*(.89+.08*noise(1)))*(4.35+1.48*noise(6))-(2.8+1.43*noise(5))*t+s*1.11*noise(8);
   const yy=y+(v-.5)*(female?4.7:6.3)*(.07+.93*pow(max(.01,sin(PI*(.105+.895*t))),.64));
   add([x,yy,front(x,yy)+1.26],shade(brow,.86+.26*v+.24*t))
  },s<0)
 }
 const lipW=21.9+1.78*noise(5)+1.63*smile,lipY=-55.5+2.36*noise(7);
 for(const s of [-1,1]){
  grid(low?8:24,low?1:4,false,(t,v)=>{
   t=.001+.998*t;
   const q=t*2-1,x=q*lipW,b=pow(max(0,1-q*q),.83);
   const y0=lipY+4.21*smile*q*q+.56*cos(2*q*PI)*b+noise(18)*.79*q;
   const y=y0+(female?1:.84)*s*b*(s>0?4.43+1.62*bell((abs(q)-.28)/.24)-1.2*bell(q/.19):5.1)*v;
   add([x,y,front(x,y)+.88+b*(1.2+1.5*sin(PI*v))],shade(mouth,s>0?.79+.15*v:1.05+.24*sin(v*PI)))
  },s<0);
 }
 grid(low?8:23,1,false,(t,v)=>{
  const q=t*2-1,x=q*lipW,y=lipY+4.21*smile*q*q+.56*cos(2*q*PI)*(1-q*q)+noise(18)*.79*q+(v-.5)*1.25;
  add([x,y,front(x,y)+1.12+1.8*(1-q*q)],C('#823f41'))
 });
 // Hair follows the scalp from a small off-centre crown. The lower edge
 // curls back towards the skin at the forehead, temples and nape.
 const parted=female||S!==2,part=(S===1?0:S===0?23:-25)*swing;
 const long=female&&(S===0||S===2),volume=female?1:1.01;
 function scalp(t,f){
  const h=cos(t),a=abs(sin(t));
  const endY=h>0?10+56*pow(h,.8)-6*bell((sin(t)*74-part)/18):10+62*h;
  const angle=mix(.006,Math.acos(endY/128),f);
  const roll=1-(low?.02:.064)*sat((f-.9)/.1)**2;
  const temple=(low?.95:.72)*bell((h-.5)/.38)*sat(f*1.6);
  const puff=1+.015*cos(t*13+f*2)+.009*sin(t*22-f*4);
  return [sin(t)*(83+temple*6)*volume*sin(angle)*roll*puff,128*cos(angle),-7+(109+temple*11)*pow(sin(angle),.92)*cos(t)*roll*puff]
 }
 grid(low?16:42,low?5:14,true,(u,v)=>{
  const t=u*TAU,p=scalp(t,1-v);
  add(p,shade(ink,.96+.16*sin(t*19+v*3)+.07*cos(t*31)+.24*v))
 });
 const taper=t=>.035+.965*pow(max(0,sin(PI*pow(t,.76))),.65);
 function lock(points,w,d,k=1,ref=[1,0,0],fn=taper){
  sweep(points,w,d,shade(ink,k),ref,low?4:10,low?4:7,fn)
 }
 // Temple locks frame the ear. Their tips are finer than the hairline.
 for(let s of [-1,1]){
  lock([[s*39,98,46],[s*66,65,32],[s*73,33,23],[s*73,11,17],[s*71,-9,21]],16,7,.98,[0,0,1]);
  if(!low){
   lock([[s*46,81,-37],[s*74,38,-32],[s*71,6,-27],[s*67,-26,-36]],18,8,1.07,[0,0,1]);
   for(let j=0;j<4;j++){
    const a=s*(1.25+j*.46),path=[];
    for(let i=0;i<7;i++){
     const t=i/6,q=scalp(a+s*.16*cos(t*PI),.15+.83*t);
     path.push([q[0]*1.014,q[1]+1.7,q[2]*1.022])
    }
    lock(path,8.8,3.7,1.2+.35*noise(j),[cos(a),0,-sin(a)])
   }
  }
 }
 if(parted){
  for(const s of [-1,1]){
   const a=part*s>0?.9:1,fringe=female?(S===0?-16:S===2?21:13):(S===0?(s*swing>0?31:19):S===1?19:23);
   for(let j=0;j<(low?1:3);j++){
    const h=j*5,k=j*4;
    const xx=part+s*(3+j*7);
    const line=[
     [xx*.64,110+h*.48,-27],[xx*.85,124-k*.42,14],
     [xx,101+h*.38,61-k*.34],
     [mix(part,58*s,.46)+s*h,80+h*.32,82-k],
     [(female?59:49)*s+s*h*.8,54+h,(female?66:74)-k*1.8],
     [(female?69:52)*s+s*h*.75,fringe+21+h, female?43-k*2:74-k*2.5],
     [(female?67:(S===0&&s*swing<0?29:S===3?47:39))*s+s*h,fringe+h, female?35-k*1.55:(S===0&&s*swing<0?89:83)-k*1.86]
    ];
    lock(line,(j===0?17:13)*a,j===0?10.4:9.8,[1.09,1.38,1.02][j],[1,.05,-.17*s]);
    if(!low){
     let fine=line.slice(1).map(([x,y,z],i)=>[x-2*s,y+4*(1-i/5),z+7.5]);
     fine[fine.length-1][1]-=5;
     lock(fine,2.9,2.1,1.65,[1,0,-.3*s]);
    }
   }
   if(!low&&female){
    const curl=s*(S===1||S===3?1:-1);
    const wisps=[[part,91,69],[(part+s*55)*.5,72,84],[s*53,54,70],[s*64,28,51],[s*66,4,44],[s*66+4*curl,-12+12*noise(11),42]];
    lock(wisps,1.83,1.57,1.57)
   }
   if(female&&(S===1||S===3)&&!low)lock([[s*61,62,52],[s*68,31,38],[s*66,6,46],[s*65,-16,51],[s*68,-45,43]],3.1,2.7,1.28);
  }
 }else{
  for(let i=-3;i<=3;i++){
   const x=i*17.4,k=sin(i*4.19+1.4*id);
   lock([[x*.78,105,-23],[x*.87,117-2*abs(i),37],[x,90,70-abs(i)*3],[x+4+k*5,64,86-abs(i)*4],[x+14+k*9,30+9*k+abs(i)*2,91-abs(i)*4.8]],
    18,12,1.21+.26*noise(i),[1,0,-i*.11])
  }
 }
 if(long){
  const lob=S===2;
  const ends=lob?-136:-243;
  // Curved back curtain with varying lengths at the ends.
  const ns=low?12:30,ny=low?4:11;
  function drape(u,v){
   const t=mix(1.17,TAU-1.17,u),length=ends+11*sin(8*t)+8*cos(t*11);
   const y=mix(70,length,v);
   const curve=1-.2*(1-sat(v*4))+.08*sin(PI*v)+.036*cos(t*15+v*2);
   return [84*sin(t)*curve+4*sin(6*v),y,-8+103*cos(t)*curve-46*sat((v-.47)*1.96)**2+6*sin(4*v)]
  }
  grid(ns,ny,false,(u,v)=>add(drape(u,1-v),shade(ink,.92+.26*noise(u*20)+.22*v)));
  for(const s of [-1,1]){
   const endX=lob?75:87;
   const hairline=[[s*44,94,37],[s*70,54,34],[s*79,2,22],[s*82,-54,15],[s*endX,ends*.75,8],[s*(endX-8),ends,-15]];
   lock(hairline,28,12,1.1,[0,0,1],t=>.17+.86*sin(PI*pow(t,.78))**.53);
   if(!low){
    for(let j=0;j<4;j++){
     const pts=[];
     for(let i=0;i<=7;i++){
      const v=i/7,u=.03+j*.061+.01*sin(v*5+j);
      const p=drape(s===1?u:1-u,v);
      pts.push([p[0]*1.018,p[1],p[2]*1.028])
     }
     lock(pts,10,5,1.05+.41*noise(j),[s*.4,0,1]);
    }
   }
  }
 }else if(female){
  if(S===1){
   oval(0,52,-99,27,23,21,C('#53362e'),low?6:12,low?4:7);
   lock([[0,34,-91],[-3,56,-117],[-6,38,-140],[-5,-20,-150],[4,-83,-150],[7,-151,-163],[16,-207,-192]],34,27,1.08,[1,0,0],t=>.13+.94*pow(sin(PI*pow(t,.52)),.6));
   if(!low)for(let s of [-1,1]){
    lock([[0,53,-103],[s*18,56,-129],[s*26,17,-144],[s*21,-48,-147],[s*27,-136,-167],[16,-192,-183]],13,12,1.41)
   }
  }else{
   oval(-4,70,-91,44,39,42,ink,low?8:18,low?4:10);
   if(!low)for(let j=0;j<3;j++)lock([[-31,54+j*8,-87],[-42,73+j*6,-103],[-14,89+j*8,-118],[21,83+j*8,-121],[36,58+j*8,-94]],8,8,1.11+.19*j,[0,1,0])
  }
 }
 if(glasses){
  const wire=C(female?'#6d4e39':S%2?'#282328':'#4a3930'),bent=low?1.65:1.17;
  for(let s of [-1,1]){
   const pts=[],N=low?10:24;
   for(let j=0;j<=N;j++){
    const t=j*TAU/N,curve=t=>Math.sign(t)*pow(abs(t),female?.89:.74);
    const x=31+24*curve(cos(t)),y=5.3+19*curve(sin(t));
    pts.push([s*x,y,102-10*(x/56)**2])
   }
   sweep(pts,bent,bent,wire,[0,0,1],N,low?3:6);
   sweep([[s*55,12,92],[s*68,13,81],[s*75,15,39],[s*76,19,4],[s*75,12,-14]],bent*1.12,bent*1.1,wire,[0,1,0],low?4:10,low?3:6)
  }
  sweep([[-8,10,102],[0,13,103],[8,10,102]],bent,bent,wire,[0,0,1],low?2:5,low?3:6)
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 g.setIndex(idx);g.computeVertexNormals();return g
}

