// 世纪馆 · 北入口在本地 +Z。面向北入口时，左手为田径场。
// 门厅、两个边跨、下沉层、挑檐与楼梯按北门正照和学校航拍建模。
const gymBlocks=[
 [0,0,47.4,136],
 [-16.6,70.1,13.6,4.2],[16.6,70.1,13.6,4.2],
 [0,81.4,33.22,17.2],
 [0,-70,45.6,4.0],[0,-80,32.4,16.6]
];
function buildGym(k){
 const {box:B,mesh:M,beam:L,cyl:C,ball:A}=k;
 const sides=[-1,1],stone='#c8c6bc',cement='#bab8b0',light='#d7d3c7',shadow='#8b8984',metal='#929da2',ice='#b9c4c7',chalk='#e8e2d4',dark='#414144';
 const red='#733a40',brown='#552c31',white='#e4e5da',brushed='#c3c7c7',rail='#797775',blue='#294452';
 const tints=['#25666f','#348189','#236877','#29828d','#30798a','#2f737c','#2a7482'];
 function quad(c,a,b,d,e){M([...a,...b,...d,...e],[0,1,2,0,2,3],c)}
 // Exterior envelope and long arena facades. Pairs of slit windows on each bay, a
 // recessed glazed lighting strip below a shallow roof and a tall ground arcade.
 B(0,8.16,0,45.9,16.32,132,stone);
 B(0,17.83,0,42.6,4.08,132,'#3f4b53');
 B(0,18.6,0,44.38,2.71,120,'#455864');
 B(0,2.03,0,47,4.06,134.6,'#99978e');
 for(const s of sides){
  const b=(dx,y,z,w,h,d,c)=>B(s*dx,y,z,w,h,d,c);
  b(23.19,9.64,0,.61,9.65,134.6,stone);
  b(23.56,14.43,0,.26,.37,134.4,light);
  b(22.32,16.71,0,.36,4.35,127,'#293d4b');
  for(let j=0;j<22;j++){
   const z=-63+j*6;
   b(23.53,2.18,z,.25,3.68,5.96,blue);
   b(23.71,2.09,z,.19,3.3,5.52,tints[j%7]);
   b(23.92,2.23,z-2.99,.85,4.46,.52,cement);
   for(let i=-1;i<=1;i++)b(23.84,2.07,z+1.39*i,.094,3.27,.073,ice);
   b(23.84,3.09,z,.097,.076,5.53,ice);
   b(22.48,16.65,z,.14,3.65,5.93,'#334d5a');
   b(22.59,16.54,z,.17,3.69,.095,'#6f7b7d');
   b(23.52,9.73,z+2.91,.035,8.86,.05,'#aba9a3');
   for(let q of [-1,1]){
    b(23.547,11.71,z+q*1.49,.113,1.18,1.03,shadow);
    b(23.624,11.75,z+q*1.49,.065,1.02,.88,'#344e5c');
    b(23.73,11.16,z+q*1.49,.32,.063,1.11,light)
   }
  }
  for(let j=0;j<9;j++)b(23.517,5.21+j*1.07,0,.05,.032,133.89,'#aea99f');
  for(const y of [4.22,4.69])b(23.7,y,0,1.42,.44,134.8,light);
  b(23.27,4.35,0,.82,1.08,134.3,cement);
  // The ends of the arena read as white inclined masses from the sports field.
  for(let q of sides){
   b(23.01,7.55,q*64.88,1.18,14.26,5.99,light);
   b(22.78,16.86,q*64.58,1.09,6.11,6.31,light);
   b(22.72,15.13,q*60.12,1.28,5.51,3.18,cement)
  }
  b(24.29,4.21,0,2.86,.37,15.11,light);
  b(24.85,4.51,0,1.68,.26,14.82,cement);
  for(const q of sides) {
   for(let j=0;j<21;j++){
    let h=(j+1)*.194;
    b(24.79,h*.5,q*(15.85-j*.4),2.37,h,.414,cement)
   }
   L(s*25.9,1.03,q*16.11,s*25.9,5.03,q*7.51,.054,rail,8);
   for(let i=0;i<6;i++)C(s*25.9,.51+i*.8,q*(16.11-i*1.72),.039,.039,1.03,rail,8)
  }
 }
 // The crown is wider than both monumental walls. The dark roof light wells,
 // skylights and soffit seams are modelled and remain legible from the air.
 B(0,20.91,0,46.94,1.66,132.3,brushed);
 B(0,21.82,0,46.22,.32,131.9,'#ccc9c0');
 for(let j=-15;j<=15;j++)B(j*1.45,22.03,0,.072,.097,131.42,ice);
 for(let s of sides){
  B(0,22.31,s*32,24.7,.8,5.6,shadow);
  B(0,22.76,s*32,24.84,.15,5.7,brushed);
  B(0,22.87,s*32,21,.126,4.83,'#76919b');
  for(let j=-6;j<=6;j++)B(j*1.7,22.99,s*32,.12,.23,4.91,brushed);
  B(s*17,22.06,0,.34,.4,131.81,'#a9aaa8')
 }
 B(0,23.16,0,15.44,2.72,42.14,'#cbcac4');
 B(0,24.58,0,15.84,.22,42.51,ice);
 for(let j=-6;j<=6;j++)B(j*1.19,24.74,0,.049,.19,41.82,light);
 // Lateral eaves. The underside rises toward the drip edge.
 const edge=(d)=>18.36+2.24*d+.94*d*d;
 for(const s of sides){
  for(let i=0;i<6;i++){
   const a=i/6,f=(i+1)/6,t=22.08+7.49*a,u=22.08+7.49*f;
   quad(i%2?'#bcbfbe':'#c4c6c4',[s*t,edge(a),-66.1],[s*u,edge(f),-66.1],[s*u,edge(f),66.1],[s*t,edge(a),66.1]);
   L(s*t,edge(a)-.004,-66.13,s*t,edge(a)-.004,66.13,.023,'#929994',5);
   for(let j=-21;j<=21;j++)L(s*t,edge(a)-.014,j*3.08,s*u,edge(f)-.014,j*3.08,.018,'#858c8a',4)
  }
  B(25.96*s,21.83,0,7.31,.5,132.29,'#b7bcbf');
  B(s*29.58,21.91,0,.18,.58,132.5,light);
 }
 // The five openings are actual voids in the northern overhang.
 const eaveY=z=>19.92+.031*(z-66)+.0046*(z-66)**2;
 for(const s of sides){
  function plate(x1,x2,z1,z2){
   const t=eaveY(z1),u=eaveY(z2),dy=u-t;
   B((x2+x1)/2,(t+u)/2+.205,s*(z1+z2)/2,x2-x1+.007,.41,Math.hypot(z1-z2,dy)+.027,'#c4c7c6',0,0,-s*Math.atan2(dy,z2-z1));
   L(x1,t-.013,s*z1,x1,u-.013,s*z2,.016,'#989897',5);
   L(x1,u-.016,s*z2,x2,u-.016,s*z2,.024,'#9b9c99',5);
  }
  for(let i=-25;i<25;i++){
   const x=i*1.183;
   for(let [z1,z2] of [[66.02,68.46],[68.46,71],[71,73.54],[73.54,76.08],[76.08,78.62],[78.62,81.16],[81.16,83.7]]){
    if(s>0&&z1>=68.46&&z1<76.08&&Math.abs((i+.5)-Math.round((i+.5)/8)*8)<2&&Math.abs(i+.5)<19)continue;
    plate(x,x+1.183,z1,z2);
   }
  }
  B(0,eaveY(83.7)+.21,s*83.71,59.21,.49,.21,'#c9cdcb');
  for(const d of sides){
   for(let i=0;i<5;i++){
    const z1=66.1+i*3.52,z2=z1+3.52;
    quad('#b3b6b4',[d*29.57,21.94,s*z1],[d*29.57,21.94,s*z2],[d*22.11,eaveY(z2),s*z2],[d*22.11,eaveY(z1),s*z1])
   }
  }
 }
 for(let q=-2;q<=2;q++){
  const x=q*9.464;
  for(let i=0;i<8;i++){
   let z=68.92+.95*i;
   B(x,eaveY(z)+.09,z,4.775,.4,.18,'#677373',0,0,.19);
   B(x,eaveY(z)+.287,z+.02,4.781,.065,.31,'#d1d6cf')
  }
  for(const a of sides)B(x+2.337*a,eaveY(72.27)+.19,72.27,.094,.44,7.67,metal,0,0,-.09)
 }
 // North facade. The maroon granite is divided into square panels below
 // the canopy, above the door and in the returned wall above each staircase.
 B(0,11.89,66.97,39.1,15.91,1.98,brown);
 const face=68.051;
 for(let j=0;j<20;j++)for(let i=-19;i<=19;i++){
  const y=4.67+j*.776,x=i*1.007;
  B(x,y,68.0,.998,.765,.103,['#763b41','#72393f','#773b40','#753a40'][(Math.abs(i)*13+j+Math.abs(i+j)*2)%4])
 }
 for(const s of sides){
  // Tall white outer pilasters, flanked by a reveal of green-blue glazing.
  B(s*21.71,14.67,67.01,3.28,10.6,2.71,light);
  for(let j=0;j<7;j++)B(s*21.71,15+j*.7,68.38,3.28,.022,.043,'#aaa9a4');
  B(s*19.34,17.72,68.1,1.6,3.35,.22,'#1c4149');
  for(let n=0;n<3;n++)B(s*19.41,16.78+.93*n,68.24,1.22,.87,.16,tints[n%2]);
  // Two stone cheeks step down toward the glass doors.
  const wing=(a,b,y,z,d)=>{
   const x=s*(a+b)*.5,w=b-a;
   B(x,(4.35+y)/2,z-d*.5,w,y-4.35,d,stone);
   const count=Math.round(w/1.33);
   for(let j=1;j<count;j++)B(s*(a+w*j/count),.5*(y+4.35),z+.006,.023,y-4.35,.02,'#a9aba3');
   for(let j=0;j<15;j++){
    const yy=4.625+j*.822;if(yy>y)break;
    B(x,yy,z+.013,w,.023,.017,'#a7a8a3');
    B(s*b,yy,z-d/2,.029,.027,d,'#adada6');
   }
   for(let yy of [9.91,11.26])B(x,yy,z+.034,w,.3,.055,'#b0b2ae');
   B(x,y+.057,z-d*.5,w+.05,.114,d+.07,'#c4c4be')
  };
  wing(10.01,23.58,14.3,72.04,4.2);wing(11.46,23.58,15.91,70.88,3.02);
  // The larger upper volume sits behind the front face. Keep its banding hidden.
  B(s*15.17,9.43,72.116,1.55,8.6,.125,'#36464d');
  for(let v=0;v<9;v++){
   B(s*15.17,5.73+v*.913,72.197,1.28,.88,.078,tints[(v+3)%7]);
   B(s*15.17,5.73+v*.913,72.249,.038,.91,.05,blue)
  }
  B(s*18.94,13.14,72.135,1.07,.95,.17,'#646255'); B(s*18.94,13.14,72.242,.8,.66,.121,'#374440');
  B(s*19.54,13.12,72.32,.21,1.3,.66,'#d7d5c7')
 }
 function glass(x,y,w,h,nx,ny){
  B(x,y,face+.061,w+.24,h+.21,.15,'#38292b');
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)B(x+w*((i+.5)/nx-.5),y+h*((j+.5)/ny-.5),face+.171,
   w/nx-.039,h/ny-.046,.112,tints[Math.abs(i+j+Math.floor(x))%7])
 }
 glass(0,13,8.38,2.59,10,4);
 for(let s of sides)glass(7.13*s,13,3.16,2.59,4,4);
 glass(0,6.74,7.44,5.08,8,7);
 for(let i=-3;i<=3;i++)B(i*1.22,6.79,68.325,.088,5.34,.12,brushed);
 for(let y of [4.42,6.03,7.38,7.74,8.12,9.23])B(0,y,68.32,7.47,.084,.11,white);
 for(let i=-3;i<=2;i++){
  let x=(i+.5)*1.221;
  B(x,5.22,68.338,1.16,1.51,.082,'#1d333a');
  B(x+(i%2===0?.42:-.42),5.27,68.417,.032,.58,.061,chalk)
 }
 for(let s of sides){B(4.78*s,5.42,68.133,.67,.83,.13,'#a02d31');B(4.78*s,5.45,68.22,.4,.27,.064,'#ddd2ba')}
 // Silver canopy with eight exposed roof bays and deep end caps.
 B(0,11.145,70.64,17.88,.96,5.17,'#acb8c1');
 B(0,10.63,70.75,17.74,.13,4.9,'#555e62');
 B(0,11.7,70.64,17.9,.15,5.24,'#c4c8ce');
 for(let s of sides)B(s*8.095,10.04,70.75,1.69,1.29,5,ice);
 for(let j=-3;j<=3;j++)B(j*2.017,9.94,70.78,.55,1.32,4.92,'#c0c6c6');
 for(let j=-5;j<=5;j++)B(1.564*j,11.11,73.249,.038,.96,.046,'#8b999f');
 for(let j=0;j<3;j++)B(0,9.66+j*.34,73.09,15.82,.052,.097,brushed);
 for(let j=0;j<3;j++)inscribe(k,'世纪馆',j,(j-1)*3.94,[15.96,15.93,15.93][j],68.288,[1.84,1.89,1.72][j],[1.36,1.69,1.80][j],0,'#ffd37a','#552d28',.126,1,.89);
 // North stair. The outer flights each break at a landing, and the broad
 // middle flight runs straight through. Rail caps follow the edges in 3D.
 function stair(s){
  const top=4.32;
  B(0,top/2,s*70.71,31.96,top,5.42,'#aca99f');
  B(0,top+.026,s*70.71,32.08,.08,5.43,cement);
  for(let d of sides){
   const x=20.95*d;
   B(x,3.89,70.3*s,10.54,.76,7.49,cement);
   B(x,4.83,73.92*s,10.71,1.15,.48,stone);
   B(x,5.44,73.92*s,10.81,.11,.61,light);
   B(x,4.17,73.85*s,10.75,.14,.34,shadow);
   B(26*d,4.81,70.47*s,.44,1.18,7.3,stone);
   for(let rx of [16.46,24.76])B(rx*d,1.82,72.96*s,.78,3.64,.75,cement);
   B(20.96*d,1.72,s*67.95,5.21,3.33,.11,'#314345');
   for(let n=0;n<14;n++)B((18.55+.37*n)*d,1.62,68.07*s,.048,3.19,.14,metal);
   for(let n=0;n<3;n++){
    const u=(17.82+n*3.14)*d;
    C(u,5.68,73.92*s,.05,.068,.42,rail,8);A(u,5.99,73.92*s,.189,.195,.189,'#fbebbc',1)
   }
  }
  for(let i=0;i<27;i++){
   let y=.16*(i+1);
   for(let a=-1;a<=1;a++){
    const dep=a!==0?.452:.53,w=a===0?16.8:5.01;
    let z=87.73-i*dep-(a!==0&&i>=14?2.105:0);
    B(a*12.12,y*.5,z*s,w,y,dep+.014,i%3?'#a9a599':'#b2ae9f');
    B(a*12.12,y-.027,s*(z+dep*.5),w,.048,.049,'#d2cfc4')
   }
  }
  for(let d of sides){
   B(d*12.12,1.115,80.556*s,5.22,2.23,2.18,'#b1aa9e');
   function parapet(x,w,run){
    for(let j=0;j<run.length-1;j++){
     const [z,a]=run[j],[z2,b]=run[j+1],len=Math.hypot(z2-z,b-a);
     for(let r of sides)quad('#c7c1b4',[d*x+r*w/2,0,s*z],[d*x+r*w/2,a,s*z],[d*x+r*w/2,b,s*z2],[d*x+r*w/2,0,s*z2]);
     B(d*x,(a+b)*.5,s*(z+z2)/2,w+.07,.12,len+.039,'#d9d4c6',0,0,-s*Math.atan((b-a)/(z2-z)));
     B(d*x,(a+b)*.5-.16,s*(z+z2)/2,w+.043,.15,len+.064,'#a8a298',0,0,-s*Math.atan((b-a)/(z2-z)));
     L(d*(x-w*.5-.093),a-.23,s*z,d*(x-w*.5-.093),b-.23,s*z2,.047,rail,8);
     if(j===0)B(d*x,a*.5,z*s,w,a,.08,cement)
    }
   }
   parapet(8.76,.84,[[88.19,1.14],[73.41,5.42],[72.16,5.42]]);
   parapet(9.61,.59,[[88.19,1.16],[81.68,3.23],[79.52,3.23],[73.4,5.42],[72.16,5.42]]);
   parapet(15.31,1.41,[[88.18,1.14],[81.68,3.23],[79.52,3.23],[73.4,5.42],[72.16,5.42]]);
   B(d*9.095,.224,88.18*s,1.63,.44,.36,shadow);
   B(d*15.42,.766,88.24*s,.71,.37,.077,'#655e51')
  }
 }
 stair(1);stair(-1);
 // Southern entrance.
 B(0,11.86,-66.96,45.6,15.21,2.21,stone);
 B(0,11.9,-68.17,19.1,15.09,.34,red);
 for(let i=-6;i<=6;i++){
  B(i*1.21,6.45,-68.47,1.17,4.12,.3,tints[(i+9)%7]);B(i*1.21,6.54,-68.67,.04,4.31,.061,ice);
  B(i*1.21,12.39,-68.47,1.15,3.11,.22,tints[(i+7)%7])
 }
 B(0,9.42,-70.21,17.18,.85,4.24,brushed);
 for(let s of sides)for(let i=0;i<4;i++){
  B(s*15.52,6.75+i*3.32,-68.19,10.21,1.47,.24,'#566f72');
  for(let j=0;j<4;j++)B(s*(11.87+j*2.36),6.75+i*3.32,-68.39,.128,1.49,.19,light)
 }
}

