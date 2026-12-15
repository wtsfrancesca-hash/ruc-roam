function buildWalk(k) {
  const {box:B,cyl:C,beam:L,mesh:M,sign:S,ball:A}=k;
  const stone='#c9c5b9', cap='#e7ddc9', base='#a8a69d', edge='#928f82';
  const blue='#24476c', cyan='#367889', jade='#397d65', green='#2f735a', pine='#174c43';
  const coral='#aa4131', ochre='#ce873e', gold='#f5cd72', dark='#52342d', deep='#552c24', ivory='#ffedc0';
  const sides=[-1,1], xs=[-28.4,-24.6,-20.8,-17,-13.2,-9.4,-5.6,-2.0,2.0,5.6,9.4,13.2,17,20.8,24.6,28.4];
  // Low continuous stone plinth with paving seams and openings in the benches.
  B(0,.095,0,59.2,.19,4.06,edge);
  B(0,.19,0,58.75,.12,3.96,stone);
  for(let i=-24;i<=24;i++) B(i*1.19,.26,0,1.176,.05,3.59,['#c6bfb0','#d1c9bb','#c9c3b7'][(i+24)%3]);
  for(const s of sides){
    B(29.86*s,.057,0,.63,.114,4.02,stone);
    B(29.53*s,.1,0,.41,.2,4.02,cap);
    B(0,.09,2.21*s,5.85,.18,.54,stone);
    B(0,.055,2.62*s,6.48,.11,.41,base);
    B(0,.29,1.87*s,58.8,.09,.17,cap);
  }
  // A small set of painted diamonds, vines, and timber fascia strips.
  function medallion(x,y,z,s,w,h,c){
    M([x-w,y,z,x,y-h,z,x+w,y,z,x,y+h,z],s===1?[0,1,2,2,3,0]:[0,3,2,2,1,0],c);
  }
  for(const x of xs){
    const centre=Math.abs(x)===2,h=centre?3.71:3.01;
    for(const s of sides){
      const z=s*1.65;
      B(x,.366,z,.48,.17,.48,edge);
      C(x,.52,z,.194,.236,.19,cap,8,Math.PI/8);
      C(x,(h+.59)/2,z,.138,.17,h-.59,stone,12);
      C(x,.677,z,.176,.184,.11,base,12);
      C(x,h-.28,z,.172,.173,.1,blue,12);
      C(x,h-.19,z,.207,.173,.15,jade,12);
      B(x,h-.11,z,.47,.13,.46,coral);
      B(x,h-.02,z,.65,.1,.54,gold);
      B(x,h+.064,z,.87,.11,.65,jade);
      B(x,h+.16,z,.63,.108,1.09,blue);
      B(x,h+.22,z,.79,.085,.77,ochre);
      B(x,h-.21,1.864*s,.268,.265,.055,cyan,0,Math.PI/4);
      B(x,h-.21,1.902*s,.145,.145,.048,gold,0,Math.PI/4);
      for(const a of sides){
        L(x+a*.14,h-.48,z,x+a*.61,h-.035,z,.082,green,6);
        L(x+a*.19,h-.36,z,x+a*.49,h-.048,z,.045,ochre,6);
      }
    }
    B(x,h-.074,0,.19,.26,3.6,coral);
    B(x,h-.177,0,.24,.085,3.68,blue);
    B(x,h-.246,0,.17,.053,3.45,gold);
    B(x,h+.065,0,.23,.12,4.59,pine);
    for(const s of sides){
      B(x+.115*s,h-.065,0,.09,.15,2.2,jade);
      B(x+.159*s,h-.065,0,.028,.067,1.81,gold);
    }
  }
  for(let i=0;i<xs.length-1;i++){
    const x=(xs[i]+xs[i+1])*.5,w=xs[i+1]-xs[i],main=i===7,h=main?3.56:2.89;
    for(const s of sides){
      const z=1.65*s;
      if(![2,6,7,8,12].includes(i)){
        B(x,.66,z,w-.31,.145,.48,stone);
        B(x,.735,z,w-.32,.043,.51,cap);
        B(x,.564,z,w-.4,.084,.3,edge);
        for(const a of sides) B(x+a*w*.263,.43,z,.27,.31,.38,base);
      }
      B(x,h,z,w+.024,.33,.32,blue);
      B(x,h-.184,z,w,.054,.387,coral);
      B(x,h-.128,z,w,.038,.365,gold);
      B(x,h+.179,z,w,.08,.406,pine);
      B(x,h+.25,z,w,.067,.43,ochre);
      B(x,h+.34,z,w,.122,.51,jade);
      for(const a of sides){
        const f=z+a*.175;
        medallion(x,h,f,a,w*.385,.118,cyan);
        medallion(x,h,f+a*.016,a,w*.26,.087,gold);
        medallion(x,h,f+a*.024,a,w*.217,.074,pine);
        medallion(x,h,f+a*.032,a,.093,.07,ivory);
        for(const d of sides){
          medallion(x+d*1.22,h,f+a*.03,a,.14,.101,ochre);
          medallion(x+d*1.22,h,f+a*.042,a,.064,.06,gold);
        }
      }
    }
    if(!main){
      B(x,3.23,0,w,.102,3.62,deep);
      for(let t=1;t<=9;t++) B(xs[i]+t*w/10,3.166,0,.083,.076,4.38,t%2?coral:ochre);
    }
  }
  for(const d of sides) {
    B(d*2,3.55,0,.32,.38,4.19,blue);
    B(d*2,3.31,0,.37,.099,4.22,ochre);
    B(d*2,3.81,0,.45,.149,4.37,jade);
    B(d*2.19,3.554,0,.06,.147,2.75,cyan);
    B(d*2.23,3.555,0,.043,.048,2.23,gold);
    B(0,3.54,d*1.946,2.19,.769,.134,'#491e24');
    B(0,3.54,d*2.014,2.085,.677,.06,'#58252a');
    for(let j=0;j<3;j++)inscribe(k,'百家廊',j,d*.56*(j-1),3.53,d*2.059,[.25,.265,.275][j],[.405,.443,.455][j],d===1?0:Math.PI,'#f5e5c2','#784734',.013,0,.5);
  }
  // Hip roofs with raised corners. Each cover tile has its own raised crown,
  // dark recessed valley, a curved section and a corresponding timber soffit.
  function roof(cx,a,b,y,rise,flare){
    const batches=new Map();
    function quad(c,A1,A2,A3,A4){
      if(!batches.has(c)) batches.set(c,{v:[],i:[]});
      const {v,i}=batches.get(c),n=v.length/3;
      v.push(...A1,...A2,...A3,...A4);
      i.push(n,n+1,n+2,n,n+2,n+3);
    }
    const hip=a-b,levels=[0,.17,.37,.58,.79,1];
    for(let f=0;f<4;f++){
      const side=f%2===1,sgn=f<2?1:-1,l=side?b:a,n=Math.ceil(2*l/.198);
      function point(t,r,add=0){
        const tx=(side?sgn*(a-b*r):sgn*t*(a-b*r));
        const tz=side?-sgn*b*t*(1-r):sgn*b*(1-r);
        const up=flare*Math.pow(Math.max(0,1-l*(1-Math.abs(t))/2.35),2)*(1-r)**1.74;
        return [cx+tx,y+rise*(.17*r+.83*r*r)+up+add,tz];
      }
      for(let j=0;j<n;j++){
        const t0=2*j/n-1,tm=t0+1/n,t1=t0+2/n;
        const top=j%4===1?'#428960':'#377c55';
        for(let i=0;i<levels.length-1;i++){
          const q=levels[i],r=levels[i+1],lift=q=>side?.059*(1-q):.059;
          const v0=point(t0,q),v1=point(tm,q,lift(q)),v2=point(t1,q),v3=point(t1,r),v4=point(tm,r,lift(r)),v5=point(t0,r);
          quad(top,v0,v1,v4,v5);
          quad('#286849',v1,v2,v3,v4);
        }
        for(const [h,d,c] of [[.045,-.056,green],[-.055,-.119,'#c0a754'],[-.12,-.208,coral],[-.208,-.31,blue]])
          quad(c,point(t0,0,d),point(t1,0,d),point(t1,0,h),point(t0,0,h));
        // Short eave tiles and timber rafter tips.
        if(j%2===0) {
          const [tx,ty,tz]=point(tm,0,-.027);
          A(tx,ty,tz,.072,.068,.072,'#599461',0);
        }
      }
      for(let t=-1;t<.999;t+=.125){
        for(let i=0;i<levels.length-1;i++){
          const q=levels[i],r=levels[i+1];
          quad(deep,point(t,q,-.25),point(t,r,-.25),point(t+.125,r,-.25),point(t+.125,q,-.25));
        }
      }
      for(let i=0;i<levels.length-1;i++){
        const v0=point(-1,levels[i],.102), v1=point(-1,levels[i+1],.102);
        L(...v0,...v1,.101,'#337350',9);
      }
      const [tx,ty,tz]=point(-1,0,.095);
      A(tx,ty+.071,tz,.108,.15,.108,jade,0);
    }
    for(const [c,attrs] of batches) M(attrs.v,attrs.i,c);
    B(cx,y+rise+.073,0,2*hip+.16,.203,.24,pine);
    L(cx-hip-.072,y+rise+.188,0,cx+hip+.072,y+rise+.188,0,.109,'#478662',10);
    for(const d of sides){
      const x=cx+d*hip;
      L(x,y+rise+.15,0,x+d*.243,y+rise+.334,0,.097,green,8);
      C(x+d*.214,y+rise+.35,0,.063,.126,.118,jade,8);
    }
  }
  for(const s of sides) roof(16.38*s,14.19,2.36,3.4,1.09,.38);
  roof(0,4.06,3.27,4.18,1.795,.61);
}

