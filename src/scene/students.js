// Portraits, clothing patterns and positions are independent of the landscape seed.
// Each entry describes a campus outfit, in local metres with +Z facing forward.
const campusStyles=[
 // style, sex, hair, stature, outerwear, trousers, bag, trim, layers
 ['varsity',1,0,1.68,'#993341','#64809d','#e0cdb0','#f3e6cf','tote'],
 ['hood',0,1,1.81,'#33425c','#948e83','#2f3736','#d0d5dd','pack'],
 ['trench',1,1,1.71,'#bc9870','#43404a','#5e3927','#fff0d5','folio'],
 ['cardigan',1,2,1.65,'#ecdfc7','#555e6d','#733c30','#7b3338','tote'],
 ['denim',0,0,1.80,'#456585','#414450','#b79669','#f0eadd','pack'],
 ['coach',0,2,1.78,'#394d43','#c5b8a5','#542d29','#e5dfd0','pack'],
 ['knit',1,3,1.67,'#afc4d8','#e5d8c5','#333c52','#fbf7f0','tote'],
 ['varsity',0,3,1.83,'#263752','#567089','#49403a','#e1d1b9','pack'],
 ['hood',1,0,1.69,'#b5b0aa','#384251','#753536','#fff6e9','pack'],
 ['knit',0,1,1.79,'#813442','#3c4759','#25252d','#f2ebdf','folio'],
 ['denim',1,2,1.67,'#5a7e9e','#ded2b8','#753e28','#f2f1e8','tote'],
 ['coach',0,0,1.82,'#423f44','#566274','#958a6d','#e4e5e5','pack'],
 ['trench',1,3,1.70,'#525758','#a39b87','#3e2721','#d6c0a6','tote'],
 ['hood',0,2,1.76,'#bbb7ad','#36485a','#2f4152','#f8f5ee','pack'],
 ['cardigan',1,1,1.69,'#803644','#333442','#c0a47e','#fff3df','folio'],
 ['knit',0,3,1.80,'#ac9477','#374258','#383334','#fff9eb','pack']
];
const crowd=[],portraitPatterns=new Map(),studentRoot=new T.Group();
studentRoot.name='校园人物';world.add(studentRoot);
const clothingMat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
const skinPalette=['#eabb98','#e3ac89','#ecc2a4','#e8ac8d','#e5b69a','#d8a17f','#efbf9d','#e5ae88'];
const hairPalette=['#211b1e','#241e20','#382626','#211e21','#211e22','#272327','#352628','#19171b'];
const mixShade=(hex,f)=>colour(hex).clone().multiplyScalar(f);
function sewStudent(model,pose,low=false){
 const [kind,f,style,height,coat,pants,bag,trim,carry]=campusStyles[model];
 const female=!!f,skin=skinPalette[model%8],hair=hairPalette[model%8];
 const cream='#f3eee3',sole='#e4e1d8',dark='#2b2929',metal='#bc9d72',lining='#d1c0a6';
 const varsity=kind==='varsity',card=kind==='cardigan',coatLong=kind==='trench',sweat=kind==='hood',knit=kind==='knit',denim=kind==='denim',jacket=denim||kind==='coach';
 const size=f?.912:1.016,N=low?9:22;
 const xyz=[],rgb=[],tris=[],joint=[],jointB=[],factor=[];
 let A=0,B=0,weight=0;
 function bone(a,b=a,r=0){A=a;B=b;weight=r}
 function pt(x,y,z,tone,shade=1){
  const c=typeof tone==='string'?colour(tone):tone;
  xyz.push(x,y,z);rgb.push(c.r*shade,c.g*shade,c.b*shade);
  joint.push(A);jointB.push(B);factor.push(weight);
  return joint.length-1
 }
 const pow=(x,p)=>Math.sign(x)*Math.pow(Math.abs(x),p);
 function link(a,b,n,closed=true,flip=false){
  for(let j=0;j<n-(closed?0:1);j++){
   const k=(j+1)%n;
   if(flip)tris.push(a+j,b+j,a+k,a+k,b+j,b+k);
   else tris.push(a+j,a+k,b+j,a+k,b+k,b+j)
  }
 }
 // A horizontal pattern ring. Rows run from the hem towards the collar.
 function drape(rows,col,n=N,ex=.96,mod=null,cap=true){
  let first=joint.length;
  for(let k=0;k<rows.length;k++){
   const [y,x,z,w,d,f=1]=rows[k],start=joint.length;
   for(let j=0;j<n;j++){
    const a=j*TAU/n,u=pow(Math.sin(a),ex),v=pow(Math.cos(a),ex);
    let p=[x+w*u,y,z+d*v,f];
    if(mod)mod(p,u,v,a,k);
    pt(p[0],p[1],p[2],col,p[3])
   }
   if(k)link(start-n,start,n)
  }
  if(cap)for(let j=1,b=joint.length-n;j<n-1;j++)tris.push(first,first+j+1,first+j,b,b+j,b+j+1)
 }
 function tube(coords,r,col,n=low?5:8){
  let last=null;
  for(let j=0;j<coords.length;j++){
   const p=V(...coords[j]),dir=V(...coords[Math.min(j+1,coords.length-1)]).sub(V(...coords[Math.max(0,j-1)])).normalize();
   const side=(last|| (Math.abs(dir.z)<.9?V(0,0,1):V(1,0,0))).clone();
   const a=side.addScaledVector(dir,-side.dot(dir)).normalize(),b=V().crossVectors(dir,a);last=a;
   const start=joint.length,R=Array.isArray(r)?r[j]:r;
   for(let m=0;m<n;m++){
    const q=p.clone().addScaledVector(a,Math.cos(m*TAU/n)*R).addScaledVector(b,Math.sin(m*TAU/n)*R);
    pt(q.x,q.y,q.z,col)
   }
   if(j)link(start-n,start,n)
  }
  for(let j=1,b=joint.length-n,c=joint.length-n*coords.length;j<n-1;j++)tris.push(c,c+j+1,c+j,b,b+j,b+j+1)
 }
 function flat(points,col){
  const a=joint.length;
  for(let i=0;i<points.length;i++){
   const p=points[i];pt(p[0],p[1],p[2],col,p[3]??1);
   if(i>=2)tris.push(a,a+i-1,a+i)
  }
 }
 function bead(x,y,z,w,h,d,c,n=low?5:10){
  const rows=[],M=low?4:7;
  for(let j=0;j<=M;j++){
   const a=(j/M-.5)*PI,r=Math.max(.05,Math.cos(a));
   rows.push([y+h*Math.sin(a),x,z,w*r,d*r])
  }drape(rows,c,n)
 }
 function panel(x,y,z,w,h,d,c,r=.009){
  const a=y-h*.5,b=y+h*.5;
  drape([[a,x,z,w*.49-r*.3,d*.42],[a+r,x,z,w*.5,d*.5],[b-r,x,z,w*.5,d*.5],[b,x,z,w*.49-r*.3,d*.42]],c,low?8:16,.26)
 }
 // Skeleton: pelvis 0, ribs 1, head 2, then thigh, calf, shoe and sleeve per side.
 for(const s of [-1,1]){
  const leg=s===-1?3:6,lx=s*.09,ox=s*.096;
  const wide=f&&!card||model===5||model===11;
  const u=wide?1.018:.96;
  const tone=card?'#3e383a':pants;
  let ankle=card?.048:.077*u;
  bone(leg+1);
  const rows=[[.112,ox,.014,ankle*.96,ankle*.93,.72],[.13,ox,.014,ankle,ankle*.99],[.169,ox,.014,ankle*.98,ankle],[.192,ox,-.001,ankle*.94,ankle*.98,.78],[.213,ox,.004,ankle*.98,ankle*1.06],[.36,s*.097,-.005,card?.058:.077*u,card?.067:.08*u],[.465,s*.093,.007,card?.051:.081*u,card?.062:.083*u,.92],[.49,s*.092,.015,card?.053:.079*u,card?.061:.084*u,.81],[.526,s*.092,.015,card?.055:.083*u,card?.064:.085*u],[.602,s*.093,.011,.086*u,.087*u],[.745,lx,.002,.089,.101],[.818,lx,-.005,.091,.104],[.862,lx,-.005,.086,.103],[.9,lx*.94,0,.075,.091,.84],[.932,lx*.91,0,.072,.083,.82]];
  if(card){rows[0][0]=.06;for(let j=1;j<5;j++)rows[j][3]=rows[j][4]=.041}
  drape(rows,tone,low?8:16,.9,(p,u,v,a,j)=>{
   bone(leg+1,leg,clamp((p[1]-.437)/.126,0,1));
   if(!card){
    if(j>=10){
     // Continue each trouser leg into its half of a shared waistband.
     const turn=Math.atan2(s*Math.sin(a),Math.cos(a)),phi=clamp(((turn< -H-.0001?turn+TAU:turn)+PI*.375)/1.75,0,PI);
     const r=[.035,.55,1,1,1][j-10],w=[.178,.18,.181,.177,.164][j-10];
     const d=[.111,.111,.116,.118,.106][j-10];
     const side=pow(Math.sin(phi),.92),face=pow(Math.cos(phi),.91);
     p[0]=lerp(p[0],s*(w*side-.00015),r);
     p[2]=lerp(p[2],d*face-.003,r);
     if(j===14)p[1]=.997;
     p[3]=.98-.12*(1-side)*r-.12*(j===14?1:0);
     bone(leg,0,r);
     if(j>=12)return
    }
    let t=.0025*Math.sin(a*6+p[1]*4.1+s);
    if(j>1&&j<9)p[1]+=.008*Math.sin(a+j*1.45);
    p[2]+=t*v;p[0]+=t*u;p[3]*=.95+.05*Math.cos(a*7+p[1]*3)
   }
  });
  if(!card&&!low){
   bone(0);
   tube([[s*.115,.955,.094],[s*.141,.923,.077],[s*.165,.892,.055],[s*.178,.877,.022]],.0018,mixShade(pants,.61),5);
   bone(leg+1);tube([[ox+s*ankle,.13,.012],[ox+s*ankle*.968,.18,.005],[ox+s*.076*u,.36,-.004],[ox+s*.078*u,.472,.009]],.0018,mixShade(pants,.62),5)
  }
  bone(leg+2);
  const runner=card?'#4c3230':model%4===0?'#e2decf':cream;
  const rim=card?'#211c1b':sole,accent=card?metal:model%2?'#2d3b4d':'#844035';
  drape([[.004,ox,.051,.052,.136],[.012,ox,.052,.059,.141],[.032,ox,.052,.0595,.142],[.038,ox,.052,.058,.14]],rim,low?9:18,.68,(p,u,v)=>{p[1]+=.014*Math.max(v,0)**6});
  drape([[.037,ox,.052,.058,.139,.84],[.057,ox,.051,.058,.138],[.078,ox,.038,.056,.119],[.116,ox,-.004,.051,.082],[.14,ox,-.016,.05,.065,.77]],runner,low?9:18,.71);
  if(!low){
   for(let h of [-1,1]){
    flat([[ox+h*.056,.052,.077],[ox+h*.056,.068,.044],[ox+h*.051,.104,-.047],[ox+h*.054,.076,-.041]],accent);
    tube([[ox+h*.051,.073,.099],[ox+h*.048,.055,.126],[ox+h*.024,.056,.174],[ox,.056,.186]],.0022,rim,5)
   }
   if(card)tube([[ox-.04,.092,.094],[ox,.102,.098],[ox+.04,.092,.094]],.005,metal);
   else for(let j=0;j<4;j++)tube([[ox-.028,.079+j*.008,.113-j*.012],[ox,.087+j*.008,.12-j*.012],[ox+.028,.079+j*.008,.113-j*.012]],.003,cream,5)
  }
 }
 bone(0);
 if(card)drape([[.821,0,.001,.063,.059,.71],[.846,0,-.002,.129,.083,.88],[.881,0,-.004,.164,.106],[.908,0,0,.175,.116],[.967,0,0,.158,.097],[1.01,0,0,.138,.077]],pants,low?10:20,.83);
 if(card){
  const start=model===3?.502:.621;
  drape([[start,0,0,.265,.19,.9],[start+.018,0,0,.261,.19],[.78,0,0,.214,.141],[.89,0,0,.187,.132],[1.005,0,0,.155,.108]],pants,low?24:72,.92,(p,u,v,a,j)=>{
   const m=Math.cos(a*18),r=.012*m*(1-j/5);
   p[0]+=u*r;p[2]+=v*r;p[3]*=.89+.16*m;p[1]+=.006*Math.sin(4*a)
  })
 }
 bone(1);
 // Fitted waist, curved shoulder and a layered collar rather than a single torso primitive.
 const hem=coatLong?.79:card?.99:varsity?.916:sweat?.898:knit?.927:.919;
 const w=(sweat?.203:coatLong?.205:knit?.181:.191)*size;
 const wb=(sweat?.2:coatLong?.241:card?.166:knit?.194:.204)*size;
 const cz=.01;
 const body=[[hem,0,0,wb*.985,.133,.78],[hem+.014,0,.002,wb,.135],[hem+.052,0,.002,wb,.133],[hem+.067,0,.002,wb*1.017,.14,.94],[hem+.093,0,.003,wb*1.024,.139],[1.128,0,.004,w*.965,.128],[1.234,0,cz,w,.14],[1.31,0,cz,w*1.02,.14],[1.372,0,cz,w*1.045,.117],[1.408,0,.005,w*1.032,.111],[1.437,0,.005,.123,.093],[1.458,0,.004,.079,.074]];
 if(coatLong)for(let i=0;i<5;i++){body[i][4]=.198-i*.007;body[i][2]=.006}
 drape(body,coat,N,.89,(p,u,v,a,j)=>{
  const m=Math.cos(8*a+.9*Math.sin(p[1]*7.3)+model);
  const r=.0037*m*(j<8?1:.24);
  p[0]+=r*u;p[2]+=r*v;p[3]*=.968+.053*m;
  if(j<5)p[1]+=.006*Math.sin(5*a+model)
 });
 if(knit||varsity||sweat||card){
  for(let j=0;j<(varsity?2:1);j++){
   const y=hem+.012+j*.021;
   drape([[y,0,.002,wb+.005,.143],[y+(varsity?.009:.033),0,.002,wb+.005,.143]],varsity?trim:mixShade(coat,.79),N,.9,null,false)
  }
 }
 if(!low&&knit)for(let i=-6;i<=6;i++){
  const x=i*.021;
  tube(body.slice(4,9).map(row=>[x,row[0],row[2]+row[4]*Math.pow(1-Math.pow(Math.abs(x)/row[3],2.247),.445)+.001]),.0021,mixShade(coat,.79),4)
 }
 if(denim||coatLong||card||jacket||varsity){
  const open=denim||coatLong||kind==='coach';
  const placket=body.map(([y,x,z,w,d],i)=>[y,z+d+.008+(open&&i>=10?.013:0)]);
  const width=y=>!open?.008:kind==='coach'?clamp(.009+(y-1.18)*.158,.009,.057):clamp(.025+(y-1.04)*.081,.019,.063);
  for(let j=0;j<placket.length-1;j++){
   const [a,z]=placket[j],[b,v]=placket[j+1];
   const u=width(a),w=width(b);
   flat([[-u,a,z],[u,a,z],[w,b,v],[-w,b,v]],open?cream:mixShade(coat,.82));
  }
  if(!low){
   for(const s of [-1,1]){
    const lc=coatLong?mixShade(coat,.89):mixShade(coat,1.15);
    tube(placket.map(([y,z])=>[s*width(y),y,z+.001]),.0023,lc,5);
    if(coatLong||denim||kind==='coach'){
     flat([[s*.049,1.457,.112],[s*.107,1.448,.084],[s*.151,1.376,.121],[s*.084,1.324,.164]],lc);
     flat([[s*.049,1.457,.112],[s*.084,1.324,.164],[s*.056,1.324,.166]],mixShade(lc,.94));
     if(coatLong)flat([[s*.067,1.362,.159],[s*.146,1.325,.15],[s*.044,1.101,.167]],lc)
    }
    if(denim||jacket){
     flat([[s*.065,1.31,.153],[s*.154,1.30,.108],[s*.151,1.209,.115],[s*.068,1.214,.153]],mixShade(coat,1.07));
     flat([[s*.064,1.31,.158],[s*.157,1.30,.117],[s*.154,1.275,.121],[s*.114,1.259,.147],[s*.065,1.28,.159]],mixShade(coat,.92));
     bead(s*.105,1.277,.154,.005,.005,.003,metal,6);
    }
   }
   for(let j=0;j<(coatLong?6:5);j++){
    const y=hem+.078+j*(coatLong?.097:.081);
    const p=placket.findIndex(([a])=>a>=y);
    const [a,z]=placket[p-1],[b,v]=placket[p];
    bead(open?.069:.002,y,lerp(z,v,(y-a)/(b-a))+(open?-.008:.004),.0067,.0067,.0035,coatLong?'#413b32':varsity?'#dbd3c4':metal,6)
   }
  }
 }
 if(varsity){
  const ed=cream;
  const line=pts=>tube(pts.map(([x,y])=>[x,1.295+y,.154-(x-.064)*.44]),.005,ed,low?4:8);
  line([[.073,-.038],[.073,.039],[.105,.039],[.119,.025],[.118,.009],[.106,.001],[.073,.001]]);
  line([[.095,.001],[.121,-.038]])
 }
 if(knit||card){
  for(let e of [-1,1])flat([[0,1.458,.094],[e*.074,1.449,.095],[e*.046,1.401,.15],[0,1.333,.17],[0,1.411,.145]],cream);
  for(const s of [-1,1]){
   flat([[s*.058,1.475,.061],[s*.094,1.437,.10],[s*.061,1.376,.159],[s*.006,1.428,.139]],'#fffaf0');
   tube([[s*.097,1.437,.096],[s*.065,1.396,.146],[0,1.334,.168]],.009,card?trim:mixShade(coat,.73))
  }
 }
 bone(1);
 drape([[1.398,0,.008,.088,.076,.68],[1.487,0,.015,.048,.051,.75],[1.541,0,.021,.046,.049,.8],[1.613,0,.024,.059,.061,.91]],skin,low?8:14);
 if(sweat){
  drape([[1.272,0,-.114,.118,.064],[1.38,0,-.122,.17,.092],[1.482,0,-.047,.156,.14],[1.504,0,-.041,.129,.12]],mixShade(coat,.87),N);
  for(let s of [-1,1]){
   tube([[s*.105,1.475,-.012],[s*.088,1.452,.095],[0,1.412,.146]],.028,coat);
   tube([[s*.049,1.44,.129],[s*.052,1.384,.153],[s*.045,1.275+s*.019,.166]],.0038,cream,6)
  }
  flat([[-.128,1.008,.125],[-.076,1.142,.137],[.076,1.142,.137],[.128,1.008,.125]],mixShade(coat,.88))
 }else if(!knit&&!card){
  for(let j=0;j<(varsity?3:1);j++)
   drape([[1.436+j*.015,0,.008,.099-j*.009,.097-j*.009],[1.455+j*.015,0,.009,.091-j*.009,.091-j*.009]],j===1?trim:jacket?cream:coat,N)
 }
 if(coatLong){
  drape([[1.405,0,.024,.114,.117],[1.43,0,.015,.134,.129],[1.46,0,.017,.119,.123],[1.472,0,.013,.106,.108]],trim,N);
  for(let s of [-1,1]){
   const h=s>0?1.033:1.159;
   drape([[h,s*.052,.161,.055,.014],[1.228,s*.056,.158,.056,.014],[1.392,s*.048,.163,.056,.017],[1.449,s*.061,.106,.067,.031]],trim,low?7:16,.55);
   if(!low)for(let j=-3;j<=3;j++)tube([[s*.052+j*.013,h,.161],[s*.052+j*.013,h-.047,.166]],.0026,trim,5)
  }
 }
 const read=pose==='read',phone=pose==='phone',cup=pose==='cup',strap=pose==='strap'&&carry==='pack';
 if(carry==='pack'){
  const shell=mixShade(bag,.79);
  drape([[.948,0,-.167,.136,.061,.82],[.966,0,-.184,.157,.089],[1.09,0,-.184,.159,.085],[1.305,0,-.174,.151,.079],[1.351,0,-.17,.133,.073],[1.375,0,-.154,.093,.058]],bag,low?10:20,.54);
  panel(0,1.066,-.277,.253,.151,.068,shell,.021);
  panel(0,1.201,-.263,.059,.036,.012,'#cebc96',.004);
  if(!low){
   tube([[-.118,1.117,-.303],[0,1.117,-.314],[.118,1.117,-.303]],.0037,lining);
   tube([[-.054,1.365,-.166],[-.041,1.402,-.16],[.041,1.402,-.16],[.054,1.365,-.166]],.009,bag)
  }
  for(const s of [-1,1]){
   const strapPts=[[s*.098,1.33,-.17],[s*.124,1.457,-.069],[s*.139,1.459,.056],[s*.149,1.365,.124],[s*.165,1.235,.12],[s*.185,1.137,.069],[s*.187,1.097,-.058],[s*.142,1.055,-.175]];
   tube(strapPts,.021,bag);
   if(!low)tube(strapPts.map(([x,y,z])=>[x+s*.018,y+.002,z+.008]),.0038,shell,5);
   panel(s*.161,1.262,.14,.039,.024,.009,'#2e302e',.003)
  }
 }else if(carry==='tote'){
  const c=bag;
  drape([[.751,.229,-.104,.043,.12,.78],[.765,.229,-.104,.064,.159],[.852,.229,-.104,.065,.17],[1.068,.222,-.091,.053,.163],[1.102,.222,-.091,.048,.156]],c,low?9:18,.57);
  for(const s of [-1,1])tube([[.218+s*.03,1.06,-.234],[.186+s*.015,1.297,-.166],[.157+s*.011,1.437,-.074],[.145+s*.011,1.46,.042],[.151+s*.01,1.392,.12],[.18+s*.02,1.221,.108],[.222+s*.027,1.048,.038]],.0096,c);
  if(!low){
   tube([[.277,.844,-.258],[.29,1.031,-.189],[.27,1.081,.057]],.002,mixShade(c,.65),5);
   panel(.294,.922,-.084,.007,.053,.082,mixShade(c,.69),.002)
  }
 }
 // Sleeves are swept along the arm, including a bent elbow and knitted cuff.
 for(const s of [-1,1]){
  const left=s===1,arm=left?10:9;
  const holding=read||!left&&(cup||phone||strap);
  const out=left&&carry==='tote'?.062:0;
  const sleeve=varsity?trim:coat;
  const shoulder=V(s*(f?.166:.188),1.352,.002);
  const elbow=V(s*(.23+out*.7)*size,1.088,holding?.061:-.013);
  let wrist=V(s*(.224+out)*size,.834,.095);
  if(read)wrist.set(s*.137,1.16,.318);
  if(phone&&!left)wrist.set(-.136,1.205,.298);
  if(cup&&!left)wrist.set(-.183,1.113,.31);
  if(strap&&!left){elbow.set(-.249,1.099,.116);wrist.set(-.169,1.293,.177)}
  const limb=t=>{
   const a=shoulder.clone().lerp(elbow,2*t);
   const b=elbow.clone().lerp(wrist,2*t-1);
   const u=clamp((t-.35)/.3,0,1);
   return a.lerp(b,u*u*(3-2*u))
  };
  const layers=[[-.129,.014],[-.097,.048],[-.042,.068],[.043,.076],[.135,.076],[.295,.066],[.408,.068],[.46,.074],[.485,.067],[.533,.072],[.578,.071],[.68,.066],[.792,.064],[.849,.067],[.884,.061],[.91,.064],[.943,.05],[.995,.046],[1.002,.041]];
  let v0=V(1,0,0),ring=low?7:14,previous=-1;
  for(let j=0;j<layers.length;j++){
   if(low&&[1,4,6,8,10,12,14,16].includes(j))continue;
   const [t,r]=layers[j],p=limb(t),axis=limb(t+.012).sub(limb(t-.012)).normalize();
   v0.addScaledVector(axis,-v0.dot(axis)).normalize();
   const v1=V().crossVectors(axis,v0).normalize(),begin=joint.length;
   bone(1,arm,clamp((t+.045)*5.2,0,1));
   for(let i=0;i<ring;i++){
    const th=TAU*i/ring,fade=1+.033*Math.cos(th*4+t*6)-.025*Math.sin(3*th-t*15);
    let radius=r*fade*(sweat?1.06:card?.862:f?.886:.953);
    const q=p.clone().addScaledVector(v0,radius*Math.cos(th)).addScaledVector(v1,radius*Math.sin(th));
    if(j>5&&j<16)q.addScaledVector(axis,.006*Math.cos(th+j*.67));
    pt(q.x,q.y,q.z,j>15?(varsity?coat:mixShade(coat,.82)):sleeve,fade*([8,14,16].includes(j)?.74:1));
   }
   if(previous>=0)link(previous,begin,ring);
   previous=begin
  }
  bone(arm);
  const start=wrist.toArray();
  let hand=holding?V(s*.136,1.172,.366):V(wrist.x,.779,.104);
  if(cup&&!left)hand.set(-.169,1.135,.366);
  if(phone&&!left)hand.set(-.108,1.234,.331);
  if(strap&&!left)hand.set(-.154,1.321,.146);
  const ht=hand.toArray();
  tube([start,ht],[.029,.031],skin);
  if(holding){
   bead(...ht,.034,.041,.033,skin);
   if(!low){
    for(let j=0;j<4;j++)tube([[hand.x,hand.y-.019+j*.012,hand.z+.014],[hand.x-s*.021,hand.y-.017+j*.012,hand.z+.04],[hand.x-s*.045,hand.y-.016+j*.013,hand.z+.043]],.0072,skin,6);
    tube([[hand.x,hand.y+.012,hand.z],[hand.x-s*.041,hand.y+.021,hand.z-.014]],.012,skin,7)
   }
  }else{
   drape([[.717,hand.x-s*.009,.119,.013,.026],[.757,hand.x,.109,.023,.038],[.79,hand.x,.102,.023,.04],[.818,hand.x,.093,.024,.034],[.85,hand.x,.081,.027,.029]],skin,low?6:10);
   if(!low){
    for(let j=0;j<4;j++){
     const z=.086+j*.019;
     tube([[hand.x,.749,z],[hand.x-s*.006,.72,z+.009],[hand.x-s*(.026-.002*j),.687+Math.abs(j-1.8)*.009,z+.004]],[.011,.009,.007],skin,6)
    }
    tube([[hand.x,.802,.12],[hand.x-s*.011,.774,.148],[hand.x-s*.019,.749,.154]],[.016,.013,.01],skin,7)
   }
  }
  if(!left&&cup){
   drape([[1.066,-.115,.365,.032,.032],[1.189,-.115,.365,.045,.045]],cream,low?9:18);
   drape([[1.087,-.115,.365,.036,.036],[1.151,-.115,.365,.043,.043]],'#ad7851',low?9:18);
   drape([[1.187,-.115,.365,.047,.047],[1.196,-.115,.365,.048,.048],[1.202,-.115,.365,.041,.041]],dark,low?9:18)
  }
  if(!left&&phone){
   drape([[1.182,-.072,.384,.039,.007],[1.195,-.072,.38,.04,.007],[1.326,-.072,.321,.04,.007],[1.332,-.072,.32,.038,.007]],'#283139',low?6:12,.24);
   if(!low)for(let j=0;j<2;j++)bead(-.097,1.314-j*.016,.336+j*.007,.007,.007,.003,'#8b8b8b',6)
  }
 }
 if(read){
  bone(1);
  for(let s of [-1,1]){
   const page=(z,d,c)=>flat([[0,1.139+d,.287+z],[s*.14,1.161+d,.286+z],[s*.14,1.287+d,.453+z],[0,1.267+d,.455+z]],c);
   page(.008,-.011,'#80352e');page(0,0,'#ffedcd');
   tube([[0,1.132,.292],[s*.14,1.153,.292],[s*.14,1.281,.458],[0,1.258,.461]],.006,'#f2e1be');
   if(!low)for(let n=0;n<11;n++){
    let t=n/14+.19;
    tube([[s*.015,1.144+.128*t,.285+.168*t],[s*.114,1.159+.126*t,.285+.168*t]],.00082,'#786555',4)
   }
  }
 }
 bone(2);
 if([11,8,13].includes(model)){
  const plastic=model===11?'#46474d':'#d5d2ca',pad=model===11?'#23232c':'#a09e99';
  const band=[];
  for(let j=0;j<=16;j++){const a=j*PI/16;band.push([.1*Math.cos(a),1.61+.14*Math.sin(a),.023])}
  tube(band,.009,plastic);
  for(let s of [-1,1]){
   bead(s*.091,1.602,.03,.023,.048,.04,pad);
   bead(s*.106,1.602,.03,.018,.044,.036,plastic);
  }
 }
 const head=studentHead({id:model,female,style,skin,hair,glasses:[1,3,9,12].includes(model),low});
 const offset=joint.length,ha=head.attributes;
 for(let i=0;i<ha.position.count;i++){
  xyz.push(ha.position.getX(i),ha.position.getY(i)+1.602,ha.position.getZ(i)+.024);
  rgb.push(ha.color.getX(i),ha.color.getY(i),ha.color.getZ(i));joint.push(2);jointB.push(2);factor.push(0)
 }
 for(let i of head.index.array)tris.push(i+offset);
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setIndex(tris);g.computeVertexNormals();
 const normal=g.attributes.normal.array;normal.set(ha.normal.array,3*offset);
 const pattern={verts:g.attributes.position.array,normal,tris:g.index,colors:new T.Float32BufferAttribute(rgb,3),joint:Uint8Array.from(joint),jointB:Uint8Array.from(jointB),factor:Float32Array.from(factor)};
 g.dispose();head.dispose();
 return pattern
}

// Local joint skinning lets the tour and the exported mesh share the same poses.
function stitch(person,low){
 const {model,pose,mesh}=person,key=model+'-'+pose+'-'+low;
 if(!portraitPatterns.has(key))portraitPatterns.set(key,sewStudent(model,pose,low));
 const p=portraitPatterns.get(key);
 if(person.pattern===p)return;
 person.pattern=p;person.low=low;
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(p.verts.length),3).setUsage(T.DynamicDrawUsage));
 g.setAttribute('normal',new T.BufferAttribute(new Float32Array(p.verts.length),3).setUsage(T.DynamicDrawUsage));
 g.setAttribute('color',p.colors);g.setIndex(p.tris);
 g.boundingSphere=new T.Sphere(V(0,.88,0),1.12);
 mesh.geometry.dispose();mesh.geometry=g
}
const rig=Array.from({length:11},()=>new T.Matrix4()),turnPart=new T.Matrix4(),pivotPart=new T.Matrix4();
function jointTransform(b,parent,x,y,z,pitch,yaw=0,roll=0){
 turnPart.makeRotationFromEuler(new T.Euler(pitch,yaw,roll,'YXZ'));
 turnPart.setPosition(x,y,z).multiply(pivotPart.makeTranslation(-x,-y,-z));
 rig[b].multiplyMatrices(rig[parent],turnPart)
}
function poseStudent(person,sec,phase=0,strength=0){
 const {mesh,pose,model,id,glance}=person;
 const p=person.pattern,a=mesh.geometry.attributes,position=a.position.array,norm=a.normal.array;
 const read=pose==='read'||pose==='phone',idle=sec*1.19+id*1.45;
 const drop=lerp(-.0036,-.028-.015*Math.cos(2*TAU*phase),strength);
 const gait=Math.cos(TAU*phase)*strength;
 const hip=.039*Math.sin(id*2.7)*(1-strength)+.019*Math.sin(TAU*phase)*strength;
 rig[0].makeTranslation(0,drop,0);
 jointTransform(1,0,0,1.015,0,(read?.065:.012)+.018*strength+.005*Math.sin(idle),.101*gait+.031*Math.sin(idle*.79),hip);
 const pitch=(read?.482:pose==='cup'?-.017:campusStyles[model][1]?-.022:.091)+.029*Math.sin(idle*1.41)+.012*Math.cos(phase*2*TAU)*strength;
 jointTransform(2,1,0,1.584,.023,pitch,glance+.078*Math.sin(idle*.6)-.07*gait,.034*Math.sin(idle*.55));
 for(const s of [-1,1]){
  const q=(phase+(s>0?.5:0))%1,leg=s<0?3:6;
  const u=(q-.5)*2,bend=q>.5?Math.sin(u*PI):0;
  // Each planted foot moves backwards in local space at precisely the walking speed.
  const dz=lerp(.066*s*(model%2?-1:1),q<=.5?.259-1.036*q:-.259+.518*u-.161*Math.sin(TAU*u),strength);
  const dy=.838+drop-bend*(.118+.027*Math.cos(u*PI))*strength;
  const angle=Math.acos(clamp(Math.hypot(dy,dz)/.838,0,1)),upper=-Math.atan2(dz,dy)-angle;
  jointTransform(leg,0,.09*s,.929,0,upper,0,s*(.022+.045*Math.sin(id*2.9+s*.55))*(1-strength));
  jointTransform(leg+1,leg,.092*s,.510,0,angle*2);
  jointTransform(leg+2,leg+1,.098*s,.091,0,-upper-2*angle+strength*bend*.34,s*(.066+.093*(1-strength)),-s*(.022+.045*Math.sin(id*2.9+s*.55))*(1-strength));
  const locked=pose==='read'||s<0&&(pose==='cup'||pose==='phone'||pose==='strap');
  jointTransform(s<0?9:10,1,s*.177,1.38,0,locked?0:-s*gait*.292+.055*Math.sin(idle+s*2+model),0,locked?0:s*(.017+.025*Math.sin(idle*.6+s)))
 }
 person.foot=[V(-.096,.008,.05).applyMatrix4(rig[5]),V(.096,.008,.05).applyMatrix4(rig[8])];
 const matrices=rig.map(m=>m.elements);
 for(let j=0,i=0;j<p.joint.length;j++,i+=3){
  const m=matrices[p.joint[j]],b=matrices[p.jointB[j]],r=p.factor[j];
  const x=p.verts[i],y=p.verts[i+1],z=p.verts[i+2],nx=p.normal[i],ny=p.normal[i+1],nz=p.normal[i+2];
  for(let k=0;k<3;k++){
   const ax=m[k]+(b[k]-m[k])*r,ay=m[k+4]+(b[k+4]-m[k+4])*r,az=m[k+8]+(b[k+8]-m[k+8])*r;
   position[i+k]=x*ax+y*ay+z*az+m[k+12]+(b[k+12]-m[k+12])*r;
   norm[i+k]=nx*ax+ny*ay+nz*az
  }
 }
 a.position.needsUpdate=a.normal.needsUpdate=true;
}
function registerStudent(x,z,yaw,model,pose,glance=0,lane=null,key=crowd.length){
 const mesh=new T.Mesh(new T.BufferGeometry(),clothingMat);
 mesh.name='学生 '+(crowd.length+1);mesh.position.set(x,.044,z);mesh.rotation.y=yaw;
 const sc=campusStyles[model][3]/1.736;
 mesh.scale.setScalar(sc);
 mesh.receiveShadow=true;mesh.castShadow=!lane;
 studentRoot.add(mesh);
 const person={id:key,model,pose,mesh,glance,lane,x,z,yaw,sc,last:-1e4};
 crowd.push(person);return person
}
function buildStudent(x,z,yaw,i,original){
 // Keep the established scene's tree and prop sampling unchanged.
 const extra=[2,0,1,2,1][i%5]+(i%3===2?0:1);
 for(let j=0;j<10+extra;j++)rand();
 let id=(i*7+11)%16,pose=original==='read'?'read':['stand','strap','cup','phone','stand','strap'][i%6],g=.19*Math.sin(3.7*i),lane=null;
 // Pairs look towards each other, away from the centre of the footpath.
 if(x===1174){id=4;pose='strap';g=-.45;yaw=1.31}
 if(x===1173.6){id=6;pose='cup';g=.46;yaw=1.91}
 if(x===1184){id=9;pose='phone';yaw=-1.4}
 if(x===1161){
  const first=z===919;id=first?3:1;pose=first?'cup':'strap';
  yaw=first?-H-.21:-H+.21;g=first?-.44:.4
 }
 if(x===1148&&z>900){id=2;pose='read';yaw=2}
 if(x===1115||x===1060||x===1029||x===1007){
  id=x===1115?5:x===1060?10:x===1029?7:12;pose=id===7?'strap':'walk';lane=[x===1060?9:7,x===1060?.99:1.11]
 }
 if(x===849||x===850.4){id=x===849?6:4;pose=x===849?'cup':'strap';lane=[14,1.08];g=x===849?-.21:.24;x=849;z=pose==='cup'?605.85:604.75}
 if(x===875&&z===607){id=7;pose='stand';g=.18;lane=[6.5,1.04]}
 if(x===887&&z===607){id=14;pose='read';yaw=2.4}
 if(x===818&&z===604){id=11;pose='strap';lane=[5,1.17]}
 if(x===829&&z===613){id=3;pose='phone'}
 if(x===428&&z===718){id=8;pose='read';yaw=.77}
 if(x>1142&&x<1150&&z>976){const a=i===3;id=a?10:13;pose=a?'cup':'strap';yaw=a?-2.07:.94}
 if(x===783&&z===861){id=8;pose='cup';yaw=-1.58}
 if(x===782&&z===861){id=5;pose='stand';yaw=1.21}
 if(z>554&&z<635&&x>159&&x<243&&i%3===0){pose='walk';lane=[5.5,1+i%5*.054];yaw=i%2?0:PI}
 if(z%1>.66&&z%1<.7&&i%3===2&&x>300&&x<1010){pose='walk';lane=[4.1,1.05]}
 registerStudent(x,z,yaw,id,pose,g,lane)
}
const footShadows=(()=>{
 const cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d');
 const a=g.createRadialGradient(32,32,0,32,32,32);
 a.addColorStop(0,'rgba(43,31,24,.70)');a.addColorStop(.49,'rgba(36,23,13,.34)');a.addColorStop(1,'rgba(22,18,10,0)');
 g.fillStyle=a;g.fillRect(0,0,64,64);
 const m=new T.InstancedMesh(new T.PlaneGeometry(2,2).rotateX(-H),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}),300);
 m.frustumCulled=false;m.renderOrder=1;scene.add(m);return m
})();
function campusLife(){
 // Study companions just inside the gate and in the library forecourt.
 registerStudent(1194,918.47,1.92,0,'cup',.55);
 registerStudent(1193.75,917.48,.91,5,'strap',-.47);
 registerStudent(1190,928.76,-1.99,8,'phone',-.1);
 registerStudent(1132.5,943.32,-1.05,9,'stand',-.14);
 registerStudent(1131.41,943.53,1.94,14,'cup',-.15);
 registerStudent(875.14,615.12,.69,2,'cup',.29);
 registerStudent(876.06,614.77,-.82,11,'strap',-.28);
 registerStudent(830,624.56,-1.13,6,'read',.04);
 registerStudent(436.6,718.33,.52,3,'phone',-.11);
 registerStudent(917,843,1.4,12,'walk',-.1,[5,.98]);
 registerStudent(202,661,.25,7,'strap',-.48);
 registerStudent(201.01,661.31,.94,10,'cup',.44);
 registerStudent(991,918,1.45,6,'cup',.21,[5.3,1.1]);
 // Find the top paving surface under each pair of shoes.
 const pavements=world.children.filter(o=>pav.includes(o.material));
 const ray=new T.Raycaster(V(0,3,0),V(0,-1,0),.1,4);
 for(let c of crowd){
  ray.ray.origin.set(c.x,2,c.z);
  const y=ray.intersectObjects(pavements,false)[0]?.point.y??0;
  c.mesh.position.y=y+.002;
  c.y=y+.002;
 }
}
let liveStudents=false;
function studentTime(sec,all=false){
 liveStudents=false;let shades=0;const m=new T.Matrix4();
 for(const c of crowd){
  const {mesh,lane,x,z,sc,yaw,id}=c;
  const distance=Math.hypot(camera.position.x-x,camera.position.z-z);
  if(!all&&(camera.position.y>65||distance>105)){mesh.visible=false;continue}
  mesh.visible=true;
  const near=distance<21+(lane?lane[0]:0);
  if(near)liveStudents=true;
  if(distance<52){
   for(let s of [-1,1]){
    const off=c.foot?.[s===-1?0:1]||V(.094*s,.02,0);
    const wx=mesh.position.x+sc*(off.x*Math.cos(mesh.rotation.y)+off.z*Math.sin(mesh.rotation.y)),wz=mesh.position.z+sc*(-off.x*Math.sin(mesh.rotation.y)+off.z*Math.cos(mesh.rotation.y));
    m.makeRotationY(mesh.rotation.y).scale(V(.14,.001,.248)).setPosition(wx,c.y+.012,wz);
    footShadows.setMatrixAt(shades++,m)
   }
   if(lane){
    m.makeRotationY(Math.atan2(sunVector.x,sunVector.z)).scale(V(.29,.001,.92)).setPosition(mesh.position.x-.52*sunVector.x,c.y+.009,mesh.position.z-.52*sunVector.z);
    footShadows.setMatrixAt(shades++,m)
   }
  }
  if(!all&&c.pattern&&c.low===!near&&Math.abs(sec-c.last)<(near?1/48:distance<46?1/14:lane?.175:1.8))continue;
  c.last=sec;stitch(c,!all&&!near);
  let phase=0,weight=0;
  if(lane){
   const [range,speed]=lane,duration=range*2/speed,pause=1.43,half=duration+pause;
   const t=((sec+range/speed)%(half*2)),reverse=t>half,local=t%half;
   const offset=(Math.min(local,duration)*speed-range)*(reverse?-1:1);
   const h=clamp((local-duration)/pause,0,1);
   mesh.position.x=x+offset*Math.sin(yaw);mesh.position.z=z+offset*Math.cos(yaw);
   mesh.rotation.y=yaw+PI*((reverse?1:0)+h*h*(3-2*h));
   phase=((Math.min(local,duration)*speed/(1.036*sc)+id*.137)%1+1)%1;
   weight=clamp(Math.min(local,duration-local)*4.2,0,1)
  }
  poseStudent(c,sec,phase,weight);
 }
 footShadows.count=shades;footShadows.instanceMatrix.needsUpdate=true
}

