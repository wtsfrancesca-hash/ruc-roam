// 人文楼 — the long western arm and two splayed wings share an east-facing core.
function buildRenwenCampus(){
 const k=kit('人文楼'),{box:b,mesh,sign}=k;
 const X=675,Z=925.5,angle=19*PI/180,S=Math.sin(angle),C=Math.cos(angle);
 const wall='#cbc4b4',trim='#e2dccd',stone='#b6afa2',dark='#384950',blue='#67919b',steel='#596468';
 const panes=['#3e5965','#4b6872','#455f6a','#3d5864','#526d76'];
 const floor=5.35,pitch=3.35,roof=33.7;
 // u runs along the facade, v outwards. Mirror the two wings in the lawn axis.
 function frontage(side){
  const sn=side?S:0,cs=side?C:1,dir=side||1;
  function P(u,y,v){return [X+u*sn+v*cs,y,Z+dir*(cs*u-sn*v)]}
  function B(u,y,v,w,h,d,col){b(...P(u,y,v),w,h,d,col,H+side*angle)}
  function arcade(start,end,n,v,entry){
   const step=(end-start)/n,r=step*.344,spring=3.02,back=v-(entry?2.91:1.19);
   B((start+end)/2,2.7,back,end-start,5.4,.2,dark);
   for(let i=0;i<=n;i++){
    const u=start+step*i;
    B(u,2.59,v-.28,step-2*r,5.18,.78,wall);
    B(u,.36,v-.29,step-2*r+.22,.72,.95,stone);
    B(u,2.94,v-.29,step-2*r+.19,.23,.98,trim);
    if(i===n)break;
    const mid=u+step/2;
    B(mid,2.46,back+.12,2*r+.08,4.48,.15,panes[i%5]);
    B(mid,2,back+.23,.092,3.54,.1,steel);
    // Bring the outer glazing up to the jamb, ahead of the structural core.
    const face=v-.5;
    B(mid,1.63,face,r*1.91,2.87,.11,panes[(i+2)%5]);
    B(mid,1.64,face+.084,.073,2.88,.1,'#859295');
    B(mid,2.76,face+.084,r*1.94,.095,.1,'#859295');
    if(!entry)B(mid,.43,face+.09,r*1.99,.68,.26,stone);
    B(mid,2.92,back+.23,2*r,.12,.1,steel);
    if(!entry)B(mid,.47,back+.21,2*r,.94,.17,stone);
    // A solid head, recessed soffit and pale archivolt around each opening.
    const pt=(j,radius,d)=>P(mid-radius*Math.cos(PI*j/14),spring+radius*Math.sin(PI*j/14),d);
    const quad=(a,b,c,d,col)=>mesh([...a,...b,...c,...d],[0,1,2,0,2,3],col);
    for(let j=0;j<14;j++){
     const a=pt(j,r,v+.11),t=pt(j+1,r,v+.11);
     quad(a,t,[t[0],5.22,t[2]],[a[0],5.22,a[2]],wall);
     quad(a,t,pt(j+1,r,back+.24),pt(j,r,back+.24),stone);
     quad(pt(j,r,v+.14),pt(j+1,r,v+.14),pt(j+1,r+.17,v+.14),pt(j,r+.17,v+.14),trim);
    }
    for(const edge of [-1,1])B(mid+edge*(r+.02),spring/2,(back+v)/2,.12,spring,v-back-.07,stone)
   }
   B((start+end)/2,5.23,v-.13,end-start+.92,.34,1.05,trim)
  }
  return {P,B,arcade}
 }
 // Western teaching wing. The stepped parapet stays below the roof lantern.
 b(650,16.55,Z,50,33.1,16.9,wall);
 b(650,.55,Z,50.35,1.1,17.35,stone);
 b(650,33.24,Z,50.42,.34,17.42,trim);
 b(650,33.46,Z,49.46,.16,16.29,'#98968f');
 block(650,Z,50.4,17.4,2);
 for(const side of [-1,1]){
  for(let j=0;j<9;j++){
   const y=2.88+j*3.54;
   b(647.2,y,Z+8.46*side,40.7,2.13,.18,panes[j%5]);
   b(647.2,y-1.15,Z+8.54*side,40.96,.19,.57,trim)
  }
  for(let i=0;i<=11;i++)b(626.85+i*3.7,16.8,Z+8.48*side,.69,31.4,.35,wall);
  b(624.97,16.99,Z+side*3.76,.21,28.7,1.51,panes[1]);
  for(let j=0;j<8;j++)b(624.86,5.5+j*3.5,Z+side*3.76,.2,.54,1.77,stone)
 }
 b(649,34.85,Z,10,2.67,5.5,wall);b(649,36.19,Z,10.4,.15,5.84,steel);
 patch(693,Z,19.7,70,1,.029);
 for(let side of [-1,1]){
  const {P,B,arcade}=frontage(side);
  // Follow the diagonal envelope in short strips, keeping the rear courtyards clear.
  for(let i=0;i<12;i++){
   const [x,,z]=P(6.25+i*2.5,0,0);
   block(x,z,14.2*C+2.5*S,14.2*S+2.5*C,2)
  }
  B(20,roof/2-.23,0,30,roof-.46,14.2,wall);
  B(20,roof-.31,0,30.49,.56,14.75,trim);
  B(20,roof-.01,0,29.71,.12,13.93,'#959591');
  B(20,roof+.14,6.87,30.4,.58,.43,trim);
  B(20,roof+.14,-6.87,30.4,.58,.43,trim);
  B(35,roof+.13,0,.42,.55,14,trim);
  const start=11.59,end=34.45,span=end-start,mid=(start+end)/2;
  arcade(start,end,6,8.22,false);
  B(mid,19.52,7.16,span,28,.25,'#a9a598');
  for(let j=0;j<8;j++){
   const y=floor+pitch*j;
   B(mid,y+1.27,7.31,span,2.22,.18,panes[(j+2)%5]);
   B(mid,y+1.88,-7.11,span,2.03,.17,panes[(j+3)%5]);
   B(mid,y+.71,-7.19,span,.21,.48,trim);
   B(35.02,y+1.66,1,.16,1.88,8.1,panes[j%5]);
   B(35.15,y+.6,1,.34,.23,8.35,trim);
   for(let i=0;i<6;i++){
    const u=start+span*(i+.5)/6;
    B(u+.43,y+1.31,7.48,.066,2.03,.12,'#839292');
    B(u,y+1.97,7.49,3.43,.057,.11,'#94a3a2');
    B(u-.89,y+1.26,7.42,1.29,1.99,.052,panes[(2*i+j+(side>0?2:0))%5]);
    if((i*2+j*3+side)%4===0)B(u+.82,y+1.67,7.43,1.2,.56,.072,'#a3aeaa')
   }
   if(j===7)continue;
   B(mid,y+2.38,7.95,span,.18,1.6,trim);
   B(mid,y+3.6,8.44,span,.14,.4,trim);
   B(mid,y+3.01,8.12,span,1.07,.12,'#80989a');
   for(let i=0;i<6;i++){
    const u=start+span*(i+.5)/6;
    B(u,y+3,8.29,1.73,1.07,.21,(i+j)%4?blue:'#709aa3');
    B(u-.29,y+3,8.45,.75,.85,.11,'#5b8490');
    B(u+.56,y+2.9,8.45,.34,.67,.13,'#9eb3b2');
    B(u+1.13,y+3.01,8.19,.36,1.1,.41,stone);
    B(u-.43,y+1.33,7.45,.087,1.98,.1,'#879193')
   }
  }
  for(let i=0;i<=6;i++){
   const u=start+span*i/6;
   B(u,18.9,7.51,.49,27.16,.66,wall);
   B(u,18.9,-7.2,.73,27.32,.41,wall)
  }
  for(let v of [-3.1,-.45,2.2,5])B(35.12,18.82,v,.26,27.3,.75,wall);
  for(let u of [start-.2,end+.12]){
   B(u,19.02,8.13,.61,28.98,1.44,trim);
   B(u,19.02,8.9,.11,28.98,.13,stone)
  }
  B(mid,33.21,8.04,span+.99,.51,1.88,trim);
  B(mid,32.31,7.78,span,.89,.7,wall);
  B(mid,7.65,8.09,span,.44,1.69,trim)
 }
 // Projecting three-arch portico, recessed stair lights and open rooftop frame.
 const {B,arcade}=frontage(0);
 B(0,16.87,2.18,17.44,33.74,17.86,wall);
 block(X+2.18,Z,17.86,17.44,2);
 B(0,19.22,11.27,16.98,27.73,.49,dark);
 for(let j=0;j<8;j++){
  const y=floor+pitch*j;
  B(0,y+1.55,11.59,16.77,2.25,.16,panes[j%5]);
  B(0,y+2.8,11.89,16.94,.83,.76,stone);
  B(0,y+3.44,12.07,17.17,.16,1.25,trim);
  for(let m=-2;m<=2;m++)B(m*2.52,y+2.86,12.38,1.89,1.14,.26,blue)
 }
 for(let m=-2;m<=2;m++)B(m*2.52,16.62,12.54,.35,22.53,1.64,steel);
 B(0,30.79,12.38,9.64,5.77,1.71,trim);
 for(let i=-3;i<=3;i++)B(i*1.22,30.83,13.28,.59,1.94,.17,'#30444e');
 for(let s of [-1,1]){
  B(s*8.16,19.9,12.84,.48,39.8,.81,steel);
  B(s*8.16,19.9,13.24,.22,39.8,.11,stone);
  B(s*5.08,19.85,12.8,.33,28,1.24,steel)
 }
 B(0,33.84,2.4,17.28,.27,17.68,'#959591');
 for(let i=-3;i<=3;i++){
  const u=i*2.63;
  for(let v of [1.55,10.46])B(u,36.7,v,.32,5.8,.46,steel);
  B(u,39.57,6.82,.34,.32,12.1,steel)
 }
 for(let v of [1.36,10.46,13])B(0,39.65,v,16.88,.33,.42,steel);
 B(0,35.58,1.66,8.74,3.45,5.25,wall);
 B(0,2.56,12.12,12.07,5.1,2.02,dark);
 B(0,5.24,14.91,12.52,.4,5.81,trim);
 arcade(-5.47,5.47,3,17.41,true);
 block(690.42,Z,4.87,12,2);
 for(let i=0;i<3;i++)B(0,.07+i*.12,18.48-.38*i,13.5-i*.46,.14+i*.24,.85,stone);
 B(-6.23,2.57,16.89,.78,4.94,1.22,trim);
 sign('人文楼',692.56,2.51,Z-6.23,.71,.26,'#433d35',null,H);
 return k.finish()
}

