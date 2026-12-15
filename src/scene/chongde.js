// Survey reference: RUC Zhongguancun plan (2024), official views zgc-img7/10/11 and the Yifu entrance.
// X increases to the right of the building, the ceremonial entrance faces local +Z.
const chongBlocks=[[0,-14.9,124,18.8],[0,-3.1,56,16.2],[0,-25,27.5,9.8],[0,8,52,13],[0,15.3,45,10],[0,21,37,7],[0,25.2,26,4.8],[0,28,15,3]];
const westBlocks=[[-15.7,0,12.2,1.35],[15.7,.84,12.2,3.3],[-6.8,0,1.45,1.45],[6.8,0,1.45,1.45]];
function buildChong(k){
 const {box:b,cyl:c,beam:line,mesh,sign}=k,pi=Math.PI,cos=Math.cos,sin=Math.sin;
 const ivory='#e4dfcf',cream='#d6cebb',warm='#c9c2b1',silver='#bbb7ac',gray='#878582',roof='#838883',seam='#b4ad9c',shadow='#363e45',steel='#46535a',stone='#b3ac9e',base='#97958b',ink='#514536';
 const glass=['#385363','#4e6570','#57727f','#405561','#364851','#516a79','#6a7b7e'];
 const sides=[-1,1],font='STKaiti,KaiTi,"Noto Serif CJK SC",serif';
 function arc(x,y,z,rad,a,d,n,width,material,ns=7){
   for(let i=0;i<n;i++){let theta=a+(d-a)*i/n,phi=a+(d-a)*(i+1)/n;
    line(x+rad*cos(theta),y+rad*sin(theta),z,x+rad*cos(phi),y+rad*sin(phi),z,width,material,ns)}
 }
 // Each office slab has a chamfered end, ten recessed bays and a taller stair core.
 for(const s of sides){
   let xx=s*39.85;
   b(xx,19.22,-14.9,38.1,38.44,17.9,cream);
   b(s*59.24,19.22,-14.9,2.92,38.44,14.5,cream);
   for(let h of sides)b(s*58.88,19.22,-14.9+h*7.09,3.54,38.44,3.54,cream,pi/4);
   b(s*42.2,19.22,-14.9,36.84,38.44,12.4,cream);
   b(xx,.67,-14.9,38.56,1.34,18.28,base);
   b(xx,38.48,-14.9,38.9,.31,18.23,ivory);b(xx,38.78,-14.9,38.2,.3,17.61,roof);
   for(const face of [-1,1]){
    let fz=-14.9+face*8.95;
    const p=(x,y,z,w,h,d,col)=>b(x*s,y,fz+face*z,w,h,d,col);
    p(42.9,36.24,.17,32.2,.39,.64,ivory);p(42.9,1.4,.18,32.2,.27,.72,ivory);
    for(let i=0;i<=9;i++){
     const X=27.4+i*3.456;
     p(X,20,.49,.53,38.65,1.03,ivory);p(X,39.13,.48,.76,.49,1.22,cream);
     if(i===9)continue;
     const x=X+1.728;
     for(let row=0;row<10;row++){
       const Y=2.68+row*3.51;
       p(x,Y,.075,2.38,2.11,.22,steel);p(x,Y-.044,.19,2.14,1.84,.058,glass[(i*7+row*5+i)%7]);
       p(x,Y+.6,.24,2.12,.086,.095,'#9ea8a6');p(x,Y-1.09,.17,2.42,.142,.58,ivory);
       if(face>0)p(x-.49,Y-.1,.236,.066,1.64,.069,'#9ba39d')
     }
    }
    for(let j=0;j<10;j++)p(42.95,4.03+3.5*j,.03,31.25,.038,.062,seam)
   }
   // Exposed east and west gables with the vertical Chongde inscription.
   b(60.817*s,19.51,-14.9,.35,38.3,10.54,cream);
   for(let z of [-19.07,-10.73])b(60.97*s,19.1,z,.4,38.2,.16,ivory);
   for(let y=1;y<38;y+=.82)b(60.998*s,y,-14.9,.036,.018,10.2,'#c2b9a7');
   for(let z=-18.77;z<-10.8;z+=1.65)b(60.998*s,19.51,z,.036,37.5,.018,'#c2b9a7');
   b(61.02*s,36.12,-14.9,.28,.37,10.4,ivory);
   // East elevation in RUC's zgc-img7. The lettering sits just south of centre.
   const titleZ=-14.6;
   // Glazed arched stair bay on the south chamfer.
   const u=Math.SQRT1_2,aa=pi/4*s;
   function bay(a,y,d,w,h,t,col){b(s*(60.16+u*(d+a)),y,-6.56+u*(d-a),w,h,t,col,aa)}
   bay(0,20.94,0,2.58,29.72,.17,warm);
   for(let j=0;j<8;j++){
     const y=8.82+3.53*j;
     bay(0,y,.12,1.88,2.21,.11,shadow);bay(0,y,.17,1.71,2.03,.071,glass[j%5]);
     bay(0,y,.22,.07,2.11,.066,steel);bay(0,y-1.1,.245,2.1,.135,.32,ivory);
   }
   for(let j=0;j<18;j++){
    const t=j*pi/18,phi=(j+1)*pi/18;
    const pt=a=>[s*(60.16+u*(.24+1.02*cos(a))),34.57+1.09*sin(a),-6.56+u*(.24-1.02*cos(a))];
    line(...pt(t),...pt(phi),.094,ivory,6);
    bay(.9*cos(t),34.45+.52*sin(t),.125,.2,1.04*sin(t)+.14,.128,glass[2])
   }
   for(let i=0;i<3;i++)inscribe(k,'崇德楼',i,61.108*s,27.82-i*2.68,titleZ,[1.70,2.00,2.26][i],[2.15,1.88,1.92][i],s*pi/2,'#765024','#3c2816',.092,1,.64);
   uniSeal(k,61.064*s,30.86,titleZ,s*pi/2,1.25,'#613b1c',.0045);
   b(60.98*s,3.73,-10.1,2.12,7.46,5.39,ivory);b(62.08*s,2.4,-10.1,.15,4.77,3.21,steel);
   for(let i=0;i<18;i++){const a=i*pi/18;b(s*62.09,4.75+.765*sin(a),-10.1+1.46*cos(a),.14,1.57*sin(a)+.043,.33,steel)}
   b(s*62.19,2.13,-10.1,.13,4.26,.14,cream);
   for(let j=0;j<4;j++)b(s*(62.1+.28*j),.27-.075*j,-10.1,.68,.56-.15*j,4.8,stone);
   // Towers bookend the central drum. Recessed arched windows follow the inner edge.
   const tx=s*23;
   b(tx,21.36,-12.8,12.66,42.72,21.12,ivory);
   b(tx,39.32,-12.8,13.29,.49,21.8,cream);
   b(tx,42.71,-12.8,13.08,.46,21.6,cream);
   b(tx,43,-12.8,12.62,.18,20.92,roof);
   b(tx+s*3.69,19.48,-2.25,.29,38.96,.59,warm);
   b(tx,22,-23.47,.37,41,.21,seam);
   for(let f=0;f<10;f++){
    let y=3.09+f*3.57;
    for(let dx of [-1.4,1.4]){
     b(tx+dx,y,-23.4,1.24,1.65,.19,steel);b(s*16.61,y,-13.2+dx,.23,1.71,1.2,steel);
    }
    for(let dx of [-4.38,4.38]){
     b(tx+dx,y,-2.16,1.53,1.79,.23,shadow);
     b(tx+dx,y,-2.01,1.37,1.6,.1,glass[(f+3)%7]);
     b(tx+dx,y+.48,-1.91,1.43,.07,.08,silver)
    }
    b(tx,y+1.43,-2.203,12.51,.046,.091,warm);
    b(tx,y,-2.08,4.12,2.79,.36,glass[(f+2)%6]);b(tx,y,-1.81,.15,2.75,.16,cream)
   }
   for(const h of sides){
    b(tx+h*2.59,19.61,-1.75,1.04,39.16,.99,ivory);
    b(tx+h*2.32,17.73,-1.04,.15,35.44,.42,cream);
    b(tx+h*2.054,17.73,-1.02,.13,35.5,.29,ivory)
   }
   for(let j=0;j<19;j++){let a=j*pi/18;b(tx+1.975*cos(a),35.47+.982*sin(a),-1.82,.36,1.96*sin(a)+.025,.18,glass[3])}
   arc(tx,35.44,-.97,2.09,0,pi,20,.113,ivory);arc(tx,35.44,-1.03,2.38,0,pi,20,.13,cream);
   for(let i=-1;i<=1;i++)b(tx+2.61*i,40.87,-2.15,1.28,1.83,.22,steel)
 }
 // Auditorium and rear faceted skylight.
 c(0,6.1,-13.47,16.42,16.42,12.2,cream,32);c(0,12.46,-13.47,16.5,16.5,.62,ivory,32);
 c(0,13.11,-13.47,7.63,15.98,1.1,'#85969c',32);
 for(let j=0;j<32;j++){let a=j*pi/16;line(15.87*sin(a),12.64,-13.47+15.87*cos(a),7.73*sin(a),13.76,-13.47+7.73*cos(a),.1,silver,6)}
 b(0,6.54,-3.33,44,13.08,17,cream);b(0,13.18,-3.33,44.41,.44,17.55,ivory);
 for(let s of sides){
   b(s*15.88,7.21,6,13.94,14.42,11.73,cream,s*.68);
   b(s*15.88,14.66,6,14.3,.5,12.17,ivory,s*.68);
   for(let j=-2;j<=2;j++){
    const a=s*.68,x=s*(15.88+3.98+j*1.88*cos(.68)),z=6+4.65-j*1.88*sin(.68);
    b(x,7.55,z,1.83,8.5,.21,glass[(j+4)%6],a);
    for(let m=0;m<3;m++)b(x+s*.08,5.08+m*2.51,z+.084,1.88,.1,.19,steel,a)
   }
 }
 // Outer stair arc. Twelve fluted capitals surround an open glazed loggia.
 const Z=1.28;
 for(let j=0;j<11;j++)c(0,.082+j*.163,Z,28.35-j*.432,28.35-j*.432,.17,j%2===0?'#aaa497':'#b3aea1',96);
 for(let i=0;i<4;i++)b(0,1.81+i*.139,18.42-i*.205,13.23-i*.15,.204,2.68-i*.38,ivory);
 c(0,8.47,Z,15.32,15.32,14.72,cream,64);
 c(0,13.74,Z,15.99,15.99,2.66,cream,64);
 c(0,15.24,Z,16.38,16.38,.42,ivory,64);
 c(0,15.52,Z,15.83,15.83,.19,roof,64);
 function ringPanel(a,rad,y,w,h,d,col){b(rad*sin(a),y,Z+rad*cos(a),w,h,d,col,a)}
 for(let j=-13;j<=13;j++){
  let a=j*.092;
  ringPanel(a,15.332,8.64,1.41,13.18,.13,cream);
  for(let n=0;n<8;n++)ringPanel(a,15.399,2.68+n*1.49,1.38,.027,.046,seam)
 }
 for(let j=-7;j<=7;j++){
   let a=j*.063;
   ringPanel(a,16.23,9.71,1.03,7.23,.95,glass[(j+7)%6]);
   if(j%3!==0)ringPanel(a,16.72,9.94,.79,5.72,.024,['#617c89','#526d7a','#465d69'][(j+7)%3]);
  ringPanel(a,16.21,6.24,1.04,1.44,.987,warm);
   ringPanel(a,16.64,6.97,1.034,.138,.185,ivory);
   ringPanel(a,16.648,13.34,1.054,.31,.178,steel);
   for(let h of [8.96,11.26,12.75])ringPanel(a,16.757,h,1.06,.081,.102,steel);
   ringPanel(a+.0315,16.761,10.13,.069,6.26,.11,shadow);
 }
 b(0,3.94,16.34,12.61,3.77,2.29,cream);b(0,3.86,17.54,6.38,3.25,.25,'#373c3b');
 for(let s of sides)b(s*3.8,3.85,17.59,.91,3.2,.32,glass[0]);
 for(let j=-2;j<=2;j++){
   b(1.17*j,3.84,17.71,1.06,3.02,.14,'#2c3b40');
   b(1.17*j+.42,3.79,17.85,.059,.82,.079,'#dcc599')
 }
 b(5.55,4.06,17.613,1.26,1.24,.135,ink);b(5.55,4.06,17.691,1.16,1.14,.036,'#e7ddc5');
 for(let i=0;i<2;i++)sign(i?'会堂':'逸夫',5.55,4.32-i*.517,17.733,1.06,.42,'#2c3031',null,0,font);
 // Open annular canopy with radial ribs and skylights.
 let slices=56,spread=1.198;
 for(let j=0;j<slices;j++){
   let a=-spread+(j+.5)*2*spread/slices;
   const w=2*23.36*Math.tan(spread/slices);
   ringPanel(a,22.74,14.93,w,1.93,.9,j%4===1?'#e1d9c7':'#ddd6c3');
   for(let [y,r,h,d,col] of [[13.94,22.68,.18,1.23,warm],[15.9,22.73,.15,1.23,ivory],[16.07,22.74,.16,1.35,cream],[16.25,22.72,.18,1.52,ivory]])ringPanel(a,r,y,w+.014,h,d,col);
   ringPanel(a,19.05,14.08,w*.864,.123,6.78,'#93a3a7');
   ringPanel(a-spread/slices,19.08,14.06,.117,.45,6.66,ivory)
 }
 for(let i=-6;i<=6;i++){
   const a=i*.188,x=22.22*sin(a),z=Z+22.22*cos(a);
   c(x,7.87,z,.456,.526,11.55,ivory,18);
   for(let [y,r,h,col] of [[1.87,.827,.17,silver],[2.06,.733,.205,cream],[2.22,.58,.144,ivory],[13.31,.535,.12,cream],[13.49,.645,.17,ivory],[13.68,.697,.203,warm]])c(x,y,z,r,r,h,col,18);
   b(x,13.904,z,1.65,.285,1.45,ivory,a);
   for(let s of sides){
    const xx=x+s*.556*cos(a)+.539*sin(a),zz=z-s*.556*sin(a)+.539*cos(a);
    c(xx,13.563,zz,.242,.242,.32,ivory,13,a,0,pi/2);
    c(xx+.165*sin(a),13.563,zz+.165*cos(a),.135,.135,.046,warm,12,a,0,pi/2);
    c(xx+.19*sin(a),13.563,zz+.19*cos(a),.08,.08,.06,ivory,9,a,0,pi/2)
   }
 }
}
function buildWest(k){
 const {box:b,cyl:c,mesh,sign}=k,pi=Math.PI,white='#f1efe8',ivory='#e5e4de',face='#e4e3df',base='#c6c6be',shade='#aeaca5',ruby=gateInk,red='#882c34';
 const ash=['#dad9d2','#e3e1d8','#e9e7dd','#dedbd1','#e6e3de'];
 // Cloud-carved finials are cylinders above square granite plinths and a narrow red fillet.
 function post(x,h,w){
  const cap=h*.263,y=h-cap;
  b(x,.152,0,w*1.53,.305,w*1.42,base);
  b(x,.875,0,w*1.39,1.2,w*1.35,ash[1]);
  b(x,1.48,0,w*1.49,.139,w*1.47,ivory);
  b(x,1.619,0,w*1.36,.141,w*1.28,base);
  b(x,1.756,0,w*1.19,.139,w*1.17,white);
  for(let j=0;j<4;j++){
   let dy=(y-1.82)/4;
   b(x,1.82+(j+.5)*dy,0,w,dy-.01,w,ash[(j+3)%5]);
  }
  b(x,y,0,w+.018,.098,w+.018,ruby);c(x,y+cap/2,0,w*.5,w*.5,cap-.071,ivory,18);
  c(x,h-.034,0,w*.484,w*.51,.069,white,18);
  let p=[],indices=[];
  for(let m=0;m<9;m++)for(let j=0;j<8;j++){
   let theta=(j+m*.5)*pi/4,u=y+.16+m*(cap-.3)/8;
   for(let a=0;a<9;a++){
    let ang=theta+a*.076;
    p.push(x+w*.502*Math.sin(ang),u-w*.085*Math.sin(a*pi/8),w*.502*Math.cos(ang),
           x+w*.521*Math.sin(ang),u+w*.048-w*.085*Math.sin(a*pi/8),w*.521*Math.cos(ang));
    if(a>0){let i=p.length/3-4;indices.push(i,i+1,i+3,i,i+3,i+2)}
   }
  }
  mesh(p,indices,'#c5c4bf')
 }
 for(let s of [-1,1]){post(6.8*s,9.28,1.01);post(10.53*s,7.49,.87);post(21.38*s,7.49,.87)}
 // Marble inscription screen south of the vehicular passage.
 const cx=15.955;
 b(cx,.253,0,11.31,.482,1.13,base);
 b(cx,.524,0,11.11,.146,1.015,ivory);
 b(cx,3.087,0,10.96,5.122,.71,face);
 for(const s of [-1,1]){
  for(let j=0;j<3;j++){
   const w=10.065-.176*j,h=4.435-.184*j,z=.389+.024*j;
   for(let d of [-1,1]){
    b(cx,3.02+h*d*.5,s*z,w+.065,.063,.078,j%2===1?base:white);
    b(cx+w*d*.5,3.02,s*z,.065,h+.046,.078,j%2===1?base:white)
   }
  }
  b(cx,5.39,s*.365,10.65,.084,.23,white);
  b(cx,5.527,s*.407,10.83,.11,.285,base);
  b(cx,5.652,s*.429,10.89,.151,.318,ivory);
  c(cx,5.643,s*.513,.087,.087,10.92,white,9,0,pi/2);
  for(let i=0;i<54;i++){
   let x=cx-5.313+i*.2;
   b(x,5.818,s*.467,.122,.139,.251,white);
   b(x+.063,5.951,s*.501,.133,.128,.281,ivory)
  }
 }
 b(cx,5.972,0,10.92,.185,1.03,shade);b(cx,6.073,0,11.035,.102,1.21,white);
 for(let j=0;j<61;j++)c(cx-5.34+.178*j,6.126,0,.091,.091,1.28,ash[j%5],8,0,0,pi*.5);
 uniSeal(k,cx-3.714,3.01,.465,0,.831,ruby,.005);
 for(let [j,g] of inscriptionData['中国人民大学'].entries()){
  inscribe(k,'中国人民大学',j,cx+.68+(g.x+g.w/2-296.355)*.01155,3.39-(g.y+g.h/2-56.605)*.01155,.486,g.w*.01155,g.h*.01155,0,gateInk,gateEdge,.118,0,.26);
 }
 inscribe(k,'校名英文',0,cx+.68,2.36,.449,6.85,.307,0,gateInk,gateEdge,.062,0,.31);
 // Low clipped hedges on the street side of the screen.
 b(cx,.093,1.718,11.77,.187,2.415,'#aca598');
 for(let j=0;j<3;j++){
   const palette=[['#667b43','#536834','#738944'],['#884232','#8f5334','#82382c'],['#a7ac45','#909744','#a5a939']][j];
   for(let i=0;i<39;i++){
    const h=.485-j*.053+.038*Math.sin(j*6+i*3.44);
    b(cx-5.64+i*.297,.181+h*.5,1.053+j*.696,.319,h,.707,palette[(i*17+j)%3]);
    b(cx-5.64+i*.297,.187+h,1.053+j*.696,.31,.12,.69,palette[(i+j)%3],Math.sin(i*3.6)*.37,Math.cos(i*2.8+j)*.29,Math.sin(i*2+j)*.25)
   }
 }
 b(-cx,.278,0,10.83,.54,1.12,ash[4]);
 b(-cx,1.718,0,10.75,2.32,.69,'#58754b');b(-cx,2.857,0,10.74,.22,.89,'#7e9252');
 for(let j=0;j<64;j++){
  b(-cx-5.2+j*.167,1.351,.406,.048,1.736,.058,'#434e47')
 }
 b(-cx,2.012,.44,10.71,.061,.074,'#37473c');
}

