function eastGarden(){
 const k=kit('求是园与喷水池'),{box:b,cyl:c,beam,ball}=k;
 // Footpaths around Qiushi Garden to the Lide forecourt and the east end of Chongde.
 path(1132,933,1126,959,6.1,1,.052);path(1126,956,1112,955,5.25,1,.056);path(1113,955,1106,946,5,1,.058);
 path(1124,956.5,1144,977,6.8,1,.045);
 path(1159,943,1159,986,5.4,1,.043);
 path(1143,977,1159,978,7,1,.047);
 path(987,845,1009,810,5,1,.035);path(987,826,1010,812,5,1,.038);
 path(978,795,986,795,4.8,1,.05);
 patch(1182,922,53,68,7,.05);patch(1221,922,25.04,68,7,.047);patch(1144,922,45,51,1,.043);
 patch(1062,922,157,10,1,.04);patch(1042,922,24,22,1,.05);patch(987,922,29,54,1,.054);
 for(let s of [-1,1]){
  for(let j=0;j<3;j++)tree(1182+j*10,922+s*(17+j*1.63),1.44,[2,0,0][j],2);
  for(let j=0;j<6;j++){
   let z=922+s*(25+j*10.7);
   if(s===1&&j>=3){tree(1137-(j-3)*10.7,991,1.1,pick([2,1,1,3]),1);continue}
   tree(1170,z,1.38,pick([2,1,1,3]),1);
   b(1176,1.05,z+4*s,.38,2.12,10.8,'#746350');b(1176,1.73,z+4*s,1.02,1.31,10.83,'#4e5b28');b(1176,1.2,z,.76,2.47,.76,'#b7ad9b')
  }
  for(let j=0;j<7;j++){
   // Open a path from inside the gate towards the doors and their gold sign.
   const z=922+s*(13+rand()*3);
   if(s===1&&j===1){tree(1171,974,1.04,1,2);bush(1173,948,1.27,2);continue}
   tree(1169-j*8.59,z,s===1&&j<3?1.11:1.32,[2,1,2,0,0,3,1][j],2);
   bush(1166-j*7,922+s*11,1.27,2)
  }
  for(let j=0;j<10;j++){
   let x=1117-j*12;tree(x,922+s*(14+rand()),1.19,j%5===0?1:0,2);
   if(j%3===1){lamp(x,922+s*6.2);seat(x+1,922+s*9,s===1?PI:0)}
  }
  for(let j=0;j<13;j++)tree(1123-j*10,922+s*29.4,R(.92,1.38),pick([2,1,1,0,0,1]),1);
  flowerbed(1185,922+12*s,10,1.76);flowerbed(1163,922+s*9,8,1.7,1);
  flowerbed(1090,922+s*6.8,54,1.42,1);flowerbed(1014,922+s*7.16,22,1.6);
  path(1125,922+s*22,993,922+s*22,4.22);path(1057,922,1033,922+s*22,3.1,4,.033);
  path(1118,922,1108,922+s*23,3.2,4,.032);
  lamp(1180.8,922+s*14.54);lamp(1150,922+s*9.3);
  for(let j=0;j<3;j++)tree(982+j*5,922+s*(17+j*5),1.04,j===2?0:2,2)
 }
 for(let j=0;j<3;j++)c(1042,.18+.19*j,922,6.3-.35*j,6.3-.35*j,.23,'#d2c7ae',52);
 c(1042,.675,922,5.34,5.34,.072,'#689fa6',52);c(1042,1.17,922,.25,.78,1.07,'#a6a594',14);block(1042,922,12.4,12.4,0);
 for(let j=0;j<16;j++){let a=j*PI/8;for(let m=0;m<9;m++){
 let t=m/9,u=t+1/9,point=v=>[1042+4.3*v*Math.sin(a),1.6+v*(4.2-5.08*v),922+4.3*v*Math.cos(a)];beam(...point(t),...point(u),.037,'#b2d9e0',5)
 }}
 k.finish();
 bikes(1184,946,7,H);bikes(1188,902,6,-H);person(1174,928,H+.3);person(1173.6,929,H+.14);person(1184,914,-H);person(1161,919,-H);person(1161,918,-H);person(1148,928.6,2,'read');person(1115,919,-H);person(1060,925,1.76);person(1029,919,1.66);person(1007,919,1.5);person(980,919,H);
}
const cityBlocks=kit("远景街区",0,0,0,false);
function campusGround(){
 patch(640,740,3100,2800,6,-.127);patch(642,742,1125,771,0,-.053);
 for(let [a,z,u,v,w] of [[104,676,298,676,13],[298,654,1080,654,11],[298,760,986,760,9],[546,876,1140,876,10],[110,976,1137,976,10],[160,1052,1109,1052,8],[285,373,1080,373,11],[294,403,294,969,10],[403,455,403,1077,10],[489,387,489,649,9],[561,380,561,653,9],[745,487,745,655,9],[986,380,986,973,11],[864,650,864,973,8],[710,880,710,1051,9],[595,761,595,1066,8],[836,763,836,874,6],[775,606,981,606,6],[877,591,877,653,6],[536,762,536,768,4],[1199,797,1199,1034,13],[89,427,89,980,13]])road(a,z,u,v,w,w>=11);
 patch(909,852,78,36,1,.044);patch(778,859,93,25,1,.051);patch(778,926,136,83,6,.016);
 patch(880,613,37,49,1,.054);patch(824,615.5,24,44,1,.054);
 // Leave a clear level walk across both south fronts. No detour round the west facade.
 patch(850,635,103,8.6,1,.061);patch(852.5,599.43,113,6.78,1,.051);
 for(let side of [-1,1])fore.box(850,.066,635+side*3.86,103,.022,.16,'#af9a7e');
 path(804,635,773,654,6.2,1,.056);
 path(824,600,881,600,4.9,1,.053);
 roads.push([850,635,103,8.6],[824,616,6,36]);
 patch(609,807,35,58,1,.032);patch(540,657,280,11,3,.025);
 path(489,656,488,761,5,3,.04);path(744,606,778,606,6,3,.04);
 path(910,870,875,828,4,3,.056);path(910,870,948,828,4,3,.057);
 path(778,866,778,885,9,1,.062);
 path(853,888,853,964,5,3,.03);path(708,888,708,964,5,3,.03);
 // Uninterrupted grass between the two tree-lined paths.
 for(let s of [-1,1]){
  for(let j=0;j<4;j++)tree(910+s*(24+j*9.8),842+j*5,1.29,j%2?1:2,2);
  for(let j=0;j<4;j++)tree(778+s*([12.8,20.7,29.4,39.5][j]),858+R(-1.3,1.3),[.82,.95,.87,1.1][j],[6,1,0,2][j],2,false,j<3);
  flowerbed(778+s*13,859,2.56,10,2);lamp(778+s*11,867);
  flowerbed(910+s*16,858,7,4,1);
  for(let j=0;j<7;j++){
   const side=s<0&&j>=2&&j<=4;
   tree(side?620+j*10:778+s*62,side?905:891+j*11.6,1.5,pick([2,1,2,0,1]),1)
  }
  for(let j=0;j<3;j++){tree((s>0?881:824)+s*(19+9*j),615+j*6.04,1.25,pick([0,1,2]),2);bush(881+s*(15+4*j),611,1.37)}
  for(let j=0;j<3;j++){tree(s>0?897:809,609+j*7.4,1.25,j%2?0:2,2);bush(824+s*(12+2.48*j),611,1.18)}
  for(let j=0;j<5;j++)bush(824+s*13.9,613.7+j*2.7,s>0?.77:1.16);
  lamp(881+s*13,621);bikes(878+s*17,600,7);person(881+s*6,607,2.42);person(881+s*9,591,1,'read');
  for(let j=0;j<4;j++)tree(609,808+s*(17+8*j),1.11,j%2?0:1,1)
 }
 const previousSeed=seed;
 // Leave the field clear. The groups of students stay on the arcade apron.
 piece(buildStudent,701,937.1,-.27,4);piece(buildStudent,700.6,936.2,2.7,6);
 piece(buildStudent,704,915,.26,2);piece(buildStudent,703.1,914.6,.23,7);
 // Keep the rest of the campus unchanged.
 seed=previousSeed;
 for(let s of [-1,1]){
   lamp(824+s*11,621);seat(850+s*5.4,609.4,PI);
   flowerbed(850+s*4.8,611.8,8.2,1.17,s>0?1:0);
 }
 piece(buildStudent,849,605,H+.04,3);piece(buildStudent,850.4,605.6,H-.12,5);
 seed=previousSeed;
 for(let i=-7;i<=7;i++){let x=881+i*1.8;if(Math.abs(i)<2)continue;fore.cyl(x,.44,604,.085,.1,.87,'#414342',8);fore.cyl(x,.59,604,.092,.092,.11,'#d2a14c',8)}
 bikes(833,600,6,0);bikes(877,847,8,H);bikes(749,866,8);bikes(803,864,10);
 person(899,844,.7,'read');person(902,845,-1);person(920,855,1);person(818,604,1.57);person(829,613,-1.5);
 person(783,861,1.7);person(782,861,1.3);person(789,874,-H);person(719,895,1.6);
 const strips=[[118,265,695],[304,731,654],[393,967,760],[609,1111,876],[334,1133,976],[313,1068,371],[229,1077,1053],[663,990,465]];
 for(let [a,b,z] of strips)for(let x=a;x<b;x+=11){
  if([294,403,489,595,710,745,836,864,986].some(i=>Math.abs(x-i)<10))continue;
  if(z===654&&x>387&&x<507||z===760&&x>410&&x<479||z===876&&x>=739&&x<=939||z===760&&x>839&&x<884)continue;
  for(let s of [-1,1]){
   if(rand()<.89)tree(x,z+s*9.2,R(.98,1.43),pick([0,0,1,1,2,2,3]),1);
   if(Math.floor(x)%4===0)lamp(x,z+s*6.54)
  }
  if(rand()<.31)person(x,z+6.68,rand()>.5?-H:H)
 }
 for(let [x,start,end] of [[293,410,940],[403,408,966],[595,788,1007],[745,490,639],[986,402,850],[864,664,955],[1148,489,816],[561,390,644]]){
  for(let z=start;z<end;z+=11){
   if([654,760,876,976,562].some(a=>Math.abs(z-a)<14))continue;
   for(let s of [-1,1]){if(rand()<.86){
     const size=R(.86,1.29),kind=pick([1,0,0,2,1]);
     if(x===986&&s>0&&z>=787&&z<=831){
      // Keep the sign visible between the two rows of trees.
      const [X,Z]=({787:[1000,779],798:[1003,788],809:[1006,796],820:[1007,830],831:[1004,839]})[z];
      tree(X,Z,size*.91,kind,1)
     }else tree(x+s*8.89,z,size,kind,1)
    }if(s>0&&rand()<.24)lamp(x+6.59,z)}
  }
 }
 for(let i=0;i<340;i++){
  const x=R(86,1165),z=R(350,1107);
  if(z<390||z>1079||x>1092&&z<645||x<118&&z>723)tree(x,z,R(1.1,1.52),pick([1,2,1,4]),0)
 }
 for(let i=0;i<182;i++){
  let x=R(-280,1610),z=R(50,1460);if(x>44&&x<1260&&z>297&&z<1155)continue;
  let h=R(26,86);cityBlocks.box(x,h/2,z,R(31,55),h,R(22,54),pick(['#b1b3af','#baafa0','#bcb7ac','#c1bcb1']))
 }
 cityBlocks.finish();cityBlocks.root.userData.noExport=true
}
function mingGarden(){
 patch(201,611,123,117,1,.054);patch(150,675,144,34,5,.05);
 for(let j=0;j<12;j++)fore.box(193.5,.069,562+j*9.25,122,.014,.32,'#a99b87');
 for(let j=0;j<10;j++)fore.box(143+j*12.56,.068,615,.28,.017,110,'#9c968e');
 for(let s of [-1,1]){
  for(let j=0;j<6;j++){lamp(200+s*49,565+j*8);bikes(202+s*49,588+j*4,2,H)}
  for(let j=0;j<10;j++)person(200+s*R(6,38),R(563,633),R(-PI,PI));
  for(let j=0;j<4;j++)tree(202+s*(49+j*10),653+R(-3,2),1.27,j%2?2:1,2)
 }
 flowerbed(166,643,18,3.68);flowerbed(133,653,25,3.7,1);
 for(let j=0;j<7;j++)bush(156+j*2.34,639,1.12,j%2?2:5);
 for(let i=0;i<11;i++){tree(175+i*10,695,1.11,i%2?0:1,1)}
 flowerbed(106,692,3.7,20);bush(104,698,1.57);bikes(126,666,7);person(115,678,1.4);person(120,673,-1.5);
 // Shade along the western walk. Keep the sightline through the gate and
 // both edges of the central square open.
 const save=[seed,botan,brushSeed];
 for(const [x,z,r,t] of [[118,650,1.47,2],[108,647,1.37,1],[116,660,1.11,0],[130,658,1.26,1],[138,656,1.25,2],[143,651,1.19,1],[111,626,1.36,0],[105,636,1.3,3],[223.4,669.25,1.21,2],[1179,980,1.24,1],[1193,982,1.39,2],[1186,979,1.14,0]]){
  tree(x,z,r,t,2)
 }
 for(let i=0;i<13;i++)bush(112+2.07*i,651.5+Math.sin(i*.84),.83+i%3*.185,2);
 [seed,botan,brushSeed]=save
}
function field(){
 const k=kit('田径场与球场',0,0,0,false),{cyl:c,box:b,beam}=k;
 const x=524,z=870;
 function track(r,y,col){
  for(let s of [-1,1])c(x,y-.025,z+40*s,r,r,.05,col,64);
  b(x,y-.027,z,r*2,.05,80,col)
 }
 track(47,.083,'#a64e3e');track(37.5,.137,'#5f9355');
 for(let i=0;i<8;i++){
 let r=38.7+1.21*i;
 for(let s of [-1,1]){
 b(x+s*r,.106,z,.087,.018,80,'#f4d6ac');
 for(let j=0;j<34;j++){let a=j/34*PI,u=(j+1)/34*PI;beam(x+r*Math.cos(a),.094,z+s*(40+r*Math.sin(a)),x+r*Math.cos(u),.094,z+s*(40+r*Math.sin(u)),.049,'#efd9ba',4)}
 }}
 for(let i=0;i<11;i++)b(x,.154,z+(i-5)*9,63,.026,8.99,i%2?'#649651':'#71a35e');
 for(let s of [-1,1]){b(x+s*31,.176,z,.17,.03,99,'#fff1da');b(x,.176,z+s*49.5,62,.034,.17,'#fff1da');b(x,.176,z+s*33.5,37,.034,.17,'#fff1da');
 for(let d of [-1,1]){b(x+d*18.5,.176,z+s*41.5,.17,.034,16,'#fff1da');b(x+d*3.66,1.27,z+s*49.5,.16,2.46,.16,'#f6efde')}
 b(x,2.51,z+s*49.5,7.4,.16,.16,'#fff6dc')}
 b(x,.183,z,62,.033,.17,'#f5efd6');for(let j=0;j<32;j++){let a=j*PI/16,u=a+PI/16;beam(x+9*Math.cos(a),.188,z+9*Math.sin(a),x+9*Math.cos(u),.188,z+9*Math.sin(u),.085,'#fbf2d8',4)}
 for(let j=0;j<6;j++)b(578+j*.78,.37+j*.4,z,1,.72+j*.8,104,j%2?'#bfa587':'#c0c4bc');
 for(let i=0;i<2;i++){let x=363-i*33;b(x,.04,870,29,.07,65,'#588f81');b(x,.091,870,28,.022,.22,'#eae7cb');for(let s of [-1,1]){b(x+s*12,.092,870,.14,.02,60,'#eae7cb');b(x,.092,870+s*30,24,.02,.14,'#eae7cb')}}
 k.finish()
}

