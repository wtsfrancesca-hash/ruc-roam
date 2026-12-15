const campusBlocks=kit('教学区与生活区');
function hall(x,z,w,d,f=5,col='#b87c63',style=0,label=''){
 const {box:b,sign}=campusBlocks,h=f*3.41+.66;
 block(x,z,w,d,2);b(x,h/2,z,w,h,d,col);b(x,.64,z,w+.54,1.28,d+.54,'#82796c');b(x,h,z,w+.72,.49,d+.82,'#d5cdbc');b(x,h+.28,z,w-.82,.22,d-.82,'#958f80');b(x-w*.24,h+1.25,z,9,2.24,d*.55,col);
 let n=Math.floor(w/3.94);
 for(let side of [-1,1]){
 for(let j=0;j<f;j++){
 const y=2.58+j*3.37;
 b(x,y,z+side*d*.5,w-3,1.94,.13,pick(['#50717a','#435761','#6a7d7d','#445b68']));
 b(x+w*.5*side,y,z,.15,1.84,d-3,'#51676c');
 if(style===1)b(x,y-1.18,z+side*d*.5,w-.2,.24,.64,'#e6d6ba')
 }
 for(let j=0;j<=n;j++)b(x+w*(j/n-.5)*.951,h*.5,z+d*.5*side,style===1?.67:1.27,h-.8,.32,style===1?'#e5d8c2':col);
 for(let j=0;j<=4;j++)b(x+w*.5*side,h*.5,z+d*(j/4-.5)*.95,.34,h-.81,1.51,col)
 }
 b(x,2.18,z+d*.5,8.76,4.38,1,'#d0c6b2');b(x,1.8,z+d*.5+.55,6.5,3.6,.23,'#354752');b(x,4.48,z+d*.5+.82,9.3,.34,2.71,'#ddd4c2');
 if(label){b(x,5.81,z+d*.5,12,2,.55,col);sign(label,x,5.84,z+d*.5+.33,8.61,1.17,'#fff4de')}
}
function campus(){
 const local=(name,f,x,z,a,bounds)=>{
  let co=Math.cos(a),si=Math.sin(a);
  const root=put(name,f,x,z,a);for(let [u,v,w,d] of bounds)block(x+u*co+v*si,z+v*co-u*si,Math.abs(w*co)+Math.abs(d*si),Math.abs(d*co)+Math.abs(w*si));return root
 };
 local('东门',buildGate,1177,922,H,[-1,1].flatMap(s=>[[s*11.5,0,4.2,5.8],[s*4.8,0,.68,5.6],[s*18.5,-1.5,9.6,7.2]]));
 local('实事求是校训石',buildStone,1140,922,H,[[0,0,13.89,7]]);
 local('求是楼',buildQiu,926,922,H,qiuBlocks);
 local('崇德楼群',buildChong,910,804,0,chongBlocks);
 const stacks=put('藏书馆',buildOld,778,834.6);stacks.scale.set(1.5,1.09,1.36);block(778,842.3,89.5,15.3);block(778,815,46,39);block(778,851,25,9);
 academy();
 local('博物馆',buildMuseum,639,807,-H,[[0,-6,60,22],[0,11,24,12.2]]);
 local('世纪馆',buildGym,444,871,PI,gymBlocks);
 const walk=local('百家廊',buildWalk,464,688,-.78,[]);walk.scale.set(.895,1,1);
 for(let side of [-1,1])for(let j of [-28.4,-24.6,-20.8,-17,-13.2,-9.4,-5.6,-2,2,5.6,9.4,13.2,17,20.8,24.6,28.4]){
  const u=j*.895,v=1.65*side;
  block(464+.711*u-.703*v,688+.703*u+.711*v,.42,.42,0)
 }
 local('明德楼群',buildMing,200,540,0,redBlocks);
 local('西门',buildWest,111,676,-H,westBlocks);
 // Residential blocks, dining, teaching and sports facilities follow the street grid.
 let light='#c8bdac',red='#ad6a50',tan='#b69e81';
 for(let x of [454,507])for(let j=0;j<5;j++){
  if(x===454)continue
 }
 for(let z of [714,728])hall(516,z,42,12,3,tan);
 hall(514,688,40,18,3,'#c08f68');hall(565,685,45,18,3,'#bd9674');hall(566,729,39,31,3,light);
 hall(647,712,84,21,3,red,1,'学生活动中心');hall(644,673,77,18,3,light);
 hall(762,730,91,22,4,'#b1987f');hall(740,685,77,19,5,light,1);
 hall(827,689,42,39,3,tan,1,'中区食堂');hall(916,694,46,37,3,tan);hall(918,736,74,20,4,red);
 hall(669,794,75,22,5,'#a59b90',1);hall(680,820,31,19,4,tan);
 buildRenwenCampus();
 // Keep the windows of the adjacent teaching blocks unchanged.
 for(let i=0;i<36;i++)rand();
 hall(780,1002,128,29,4,'#c3bda8',1,'公共教学二楼');hall(900,1006,81,29,5,'#ac7863',1,'公共教学一楼');hall(653,1014,83,32,5,light,1,'公共教学三楼');
 hall(991,1008,55,51,4,tan,1,'东区食堂');hall(1068,1010,42,38,4,light);
 local('立德楼',buildLide,1171,1013,0,lideBlocks);
 // Preserve the random sequence of the 16 old window bands elsewhere.
 for(let i=0;i<16;i++)rand();
 for(let i=0;i<3;i++)hall(1055,821-55*i,85,20,5,'#a7604b',0,'红'+['一','二','三'][i]+'楼');
 hall(1137,719,49,58,5,light);hall(1135,791,44,24,5,red);hall(1138,836,47,31,5,red);
 for(let j=0;j<4;j++)hall(1036,636-j*40,72,17,5,'#b17557');
 hall(1032,429,68,43,4,'#bb9271');hall(914,399,158,20,5,tan);
 for(let j=0;j<6;j++)hall(690,632-j*41.6,63,17,5,pick([red,tan,'#c9ac92']));
 hall(640,390,112,16,5,tan);hall(744,391,84,16,5,red);
 for(let j=0;j<3;j++)hall(605,633-j*42,71,17,5,pick([tan,light,red]));
 hall(608,435,67,19,5,tan);hall(608,474,67,18,5,red);
 for(let j=0;j<6;j++)hall(527,632-j*40.6,52,16,5,'#bb896d');
 hall(441,525,77,19,5,'#c2906a');hall(440,479,76,37,8,light);hall(414,431,76,20,7,tan);
 hall(338,443,54,26,8,'#ac7b5c');hall(345,496,70,37,4,tan);
 hall(327,579,22,39,9,light,1);hall(367,579,22,39,9,light,1);hall(347,624,68,16,5,tan,1);
 hall(333,704,48,35,4,tan);hall(278,809,35,115,8,light);
 hall(147,745,66,89,7,light);hall(146,878,56,87,3,red);
 for(let x of [154,257])hall(x,946,72,24,6,tan);
 hall(227,841,19,154,6,red);hall(521,1037,35,61,3,light);
 for(let j=0;j<6;j++)hall(642+j*84,1078,65,24,5,tan);
 campusBlocks.finish()
}

