// Campus accessories. Human figures and bench face +Z, bicycles face +X.
function buildBike(k,i=0){
  const {beam,box,ball,mesh}=k;
  const paint=['#247680','#b44735','#d2a141','#597a98','#658468','#3f474e'][Math.abs(i)%6],
        steel='#9ca7a0', iron='#303b3c', rubber='#272d30';
  const pipe=(a,b,r,c=paint)=>beam(...a,...b,r,c,7);
  const ring=(x,y,z,r,t,c,n=24,m=5)=>{
    const v=[],f=[];
    for(let a=0;a<n;a++) for(let b=0;b<m;b++){
      const p=a*2*Math.PI/n,q=b*2*Math.PI/m,d=r+t*Math.cos(q),j=a*m+b,u=((a+1)%n)*m+b,
       w=a*m+(b+1)%m,h=((a+1)%n)*m+(b+1)%m;
      v.push(x+d*Math.cos(p),y+d*Math.sin(p),z+t*Math.sin(q));
      f.push(j,u,w,w,u,h);
    }
    mesh(v,f,c);
  };
  const axle=[-.538,.343,0],hub=[.538,.343,0],bb=[-.079,.295,0],post=[-.205,.808,0],stem=[.407,.821,0],fork=[.442,.692,0];
  for(const [x,y] of [axle,hub]){
    ring(x,y,0,.322,.021,rubber);
    ring(x,y,0,.296,.011,steel,24,4);
    for(let j=0;j<8;j++){
      const a=j*Math.PI/8,dx=.3*Math.cos(a),dy=.3*Math.sin(a);
      pipe([x-dx,y-dy,0],[x+dx,y+dy,0],.0031,steel);
    }
    pipe([x,y,-.06],[x,y,.06],.032,iron);
  }
  for(const s of [-1,1]){
    pipe([axle[0],axle[1],s*.04],bb,.013);
    pipe([axle[0],axle[1],s*.04],post,.012);
    pipe([hub[0],hub[1],s*.038],fork,.016);
    pipe([.38,1.01,0],[.347,1.041,s*.221],.013,steel);
    pipe([.347,1.041,s*.221],[.252,1.046,s*.258],.02,rubber);
    pipe([bb[0],bb[1],s*.069],[bb[0]+s*.11,bb[1]+s*.076,s*.069],.009,steel);
    box(bb[0]+s*.11,bb[1]+s*.076,s*.102,.068,.024,.084,iron);
  }
  pipe(post,bb,.02);
  pipe(bb,fork,.024);
  pipe([-.155,.601,0],stem,.015);
  pipe(fork,stem,.023);
  pipe(stem,[.38,1.01,0],.014,steel);
  pipe(post,[-.23,.921,0],.015,steel);
  ball(-.217,.927,0,.119,.033,.082,rubber,1);
  ring(bb[0],bb[1],.054,.079,.01,iron,16,4);
  pipe([bb[0],bb[1]-.076,.054],[-.54,.321,.054],.006,iron);
  pipe([bb[0],bb[1]+.076,.054],[-.54,.364,.054],.006,iron);
  pipe([-.109,.303,-.025],[-.264,.009,-.165],.01,iron);
  box(-.551,.721,0,.348,.024,.124,iron);
  pipe([-.653,.717,0],axle,.009,iron);
  box(-.728,.711,0,.016,.039,.074,'#b03826');
  box(.576,.749,0,.221,.019,.257,iron);
  pipe([.52,.742,0],fork,.011,iron);
  for(const s of [-1,1]){
    pipe([.445,.955,.151*s],[.705,.955,.151*s],.009,iron);
    pipe([.575+.13*s,.955,-.151],[.575+.13*s,.955,.151],.009,iron);
    for(let j=-2;j<=2;j++){
      pipe([.575+.054*j,.749,.127*s],[.575+.065*j,.955,.151*s],.006,iron);
      if(Math.abs(j)<2)pipe([.575+.109*s,.749,.061*j],[.575+.13*s,.955,.075*j],.006,iron);
    }
  }
  box(.715,.884,0,.017,.046,.08,'#f4e6bc');
}
function buildSeat(k){
  const {box,beam}=k;
  const leg='#384441',wood=['#975c39','#b37445','#a66940','#ad714c','#b97a49'];
  for(let j=0;j<5;j++)box(0,.469,.219-j*.106,2.3,.052,.093,wood[j]);
  for(let j=0;j<4;j++)box(0,.575+j*.112,-.23-j*.018,2.3,.098,.047,wood[(j+2)%5],0,0,-.159);
  for(const s of [-1,1]){
    const x=s*.879;
    for(const a of [-1,1]){
      box(x,.224,.195*a,.071,.432,.066,leg);
      box(x,.027,.195*a,.146,.05,.139,leg);
    }
    box(x,.409,0,.077,.06,.534,leg);
    beam(x,.389,-.244,x,.959,-.332,.033,leg,8);
    box(x,.528,.171,.04,.25,.045,leg);
    box(x,.657,-.038,.077,.045,.496,leg);
    box(x,.685,-.04,.087,.019,.513,wood[0]);
  }
  box(0,.3,-.194,1.77,.047,.045,leg);
}
function buildLamp(k){
  const {cyl,beam,ball}=k;
  const metal='#293f3c',rim='#4a5a50',gilt='#bc9764',light='#fff1cb';
  cyl(0,.069,0,.219,.237,.138,metal,8);
  cyl(0,.383,0,.119,.161,.521,metal,12);
  cyl(0,.647,0,.129,.146,.07,rim,12);
  cyl(0,.704,0,.081,.129,.067,metal,12);
  cyl(0,2.282,0,.057,.081,3.133,metal,12);
  cyl(0,3.817,0,.088,.079,.057,gilt,12);
  cyl(0,3.907,0,.218,.078,.129,metal,8);
  cyl(0,3.984,0,.234,.223,.057,rim,8);
  cyl(0,4.227,0,.242,.194,.435,light,8);
  for(let j=0;j<4;j++){
    const a=j*Math.PI/2,x=Math.cos(a),z=Math.sin(a);
    beam(.195*x,3.997,.195*z,.246*x,4.456,.246*z,.014,metal,6);
  }
  cyl(0,4.46,0,.321,.273,.054,metal,8);
  cyl(0,4.551,0,.083,.344,.134,rim,8);
  cyl(0,4.652,0,.051,.09,.082,metal,8);
  ball(0,4.74,0,.055,.061,.055,gilt,1);
}

