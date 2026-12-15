// A few hanging branches break the tree-line at the East Gate. Each leaf
// has two curved faces, a ridge and a brighter, translucent outer edge.
function springBranches(){
 const k=kit('东门 · 树梢'),{beam}=k;
 let n=47162;const q=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
 const xyz=[],tint=[],ids=[],flex=[];
 function leaf(p,side,s){
  const u=V((q()-.5)*1.25,-.12-q(),(.25+q())*side).normalize();
  const v=V(q()-.26,.7-q(),q()-.4).cross(u).normalize();
  const w=u.clone().cross(v),shade=.37+.61*q();
  const c=colour(['#59843c','#9abc3d','#b4cb54','#8aae38','#6b9a32','#b7ca45'][Math.floor(q()*6)]).clone().multiplyScalar(shade);
  const len=s*(.21+q()*.12);
  for(let j=0;j<5;j++){
   const t=j*.25,f=Math.sin(PI*t),id=xyz.length/3;
   for(let i=-1;i<=1;i++){
    const pt=p.clone().addScaledVector(u,t*len).addScaledVector(v,len*i*(f*.207+.01)).addScaledVector(w,f*len*(i===0?.088:.01));
    pt.y-=t*t*len*.33;
    xyz.push(...pt.toArray());flex.push(t*s);
    let light=(.73+.42*t)*(i===-1?.64:i>0?1.12:1.);
    tint.push(c.r*light,c.g*light,c.b*light);
   }
   if(j)for(let a=id;a<id+2;a++)ids.push(a-3,a,a-2,a,a+1,a-2)
  }
 }
 for(const side of [-1,1]){
  const root=V(1192,6.94,922+side*18.63);
  const m=V(1191,9.15,922+side*13.34),end=V(1193,9.38,922+side*(side<0?2.65:6.03));
  const trunk=new T.QuadraticBezierCurve3(root,m,end);
  let start=root;
  for(let i=1;i<=13;i++){
   const p=trunk.getPoint(i/13);
   p.y+=.103*Math.sin(i*1.62)+.27*Math.sin(i*.657);
   p.x+=.17*Math.cos(i*1.15);
   beam(...start.toArray(),...p.toArray(),.123-.0083*i,'#554238',6);start=p;
   if(i<5)continue;
   for(const half of [-1,1]){
    const tip=p.clone().add(V(half*(.8+q()*1.7),-(.2+q()*1.24),-side*(.34+q()*1.55)));
    const joint=p.clone().lerp(tip,.55);joint.y+=.094+.109*Math.sin(i*2.38+half);
    beam(...p.toArray(),...joint.toArray(),.023,'#5b4b30',5);
    beam(...joint.toArray(),...tip.toArray(),.013,'#5e522f',5);
    for(let a=0;a<6;a++){
     const base=joint.clone().lerp(tip,a*.19);
     const s=a%2?-1:1;
     const to=base.clone().add(V(s*(.15+.26*q()),-.11-q()*.55,s*.46));
     beam(...base.toArray(),...to.toArray(),.007,'#62532f',4);
     for(let j=0;j<6;j++)leaf(base.clone().lerp(to,.2+j*.16),j%2?1:-1,.72+.5*q());
    }
   }
  }
 }
 k.finish();
 const g=new T.BufferGeometry();
 for(const [id,arr,size] of [['position',xyz,3],['color',tint,3],['bend',flex,1]])g.setAttribute(id,new T.Float32BufferAttribute(arr,size));
 g.setIndex(ids);g.computeBoundingSphere();
 const mat=new T.ShaderMaterial({side:T.DoubleSide,vertexColors:true,uniforms:{late:skyU.late,clock:windClock,axis:skyU.dir},
 vertexShader:`
  varying vec3 col,point;uniform float clock;attribute float bend;
  void main(){
   point=position;col=color;
   point.x+=bend*.067*sin(2.02*clock+position.z*2.3);
   point.y+=bend*.048*cos(2.6*clock+position.x*1.8+position.z);
   gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`,
 fragmentShader:`
  varying vec3 col,point;uniform float late;uniform vec3 axis;
  void main(){
   float scatter=pow(max(dot(axis,normalize(point-cameraPosition)),0.),10.);
   vec3 c=col*mix(vec3(1.17,1.11,1.04),vec3(.29,.243,.34)+scatter*vec3(1.86,.468,.06),late);
   c+=mix(vec3(.002,.012,.005),vec3(.031,.019,.014),late);
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`});
 const bough=new T.Mesh(g,mat);bough.name='东门 · 槐叶';bough.castShadow=true;scene.add(bough)
}
const windClock={value:0};
// Petals are confined to the stand of crabapples beside the Old Library.
function springAir(){
 const N=362,g=new T.SphereGeometry(1,6,4),m=new T.InstancedMesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}),N);
 let n=21843;const q=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
 const points=[];
 for(let i=0;i<N;i++){
  const s=i%2?1:-1,u=5+q()*29;
  points.push([778+s*u,856+q()*13,q()*7,.27+.43*q(),.019+.048*q()]);
  m.setColorAt(i,colour(['#ffced2','#fff8ef','#ffc1aa','#ffe6df'][i%4]))
 }
 const dummy=new T.Object3D();m.frustumCulled=false;m.name='藏书馆 · 风里的海棠';scene.add(m);
 return t=>{
  windClock.value=t;
  m.visible=Math.hypot(camera.position.x-778,camera.position.z-859)<94&&camera.position.y<22;
  if(!m.visible)return;
  points.forEach(([x,z,offset,rate,w],i)=>{
   const age=(t*rate+offset)%7;
   const a=i*.27+t*rate*2.2;
   dummy.position.set(x+age*.36+.79*Math.sin(a),7.08-age+.044*Math.cos(2*a),z+1.2*Math.cos(a*.58));
   dummy.rotation.set(a,i+age,Math.sin(a)*2);dummy.scale.set(w,.145*w,.7*w);
   dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)
  });
  m.instanceMatrix.needsUpdate=true
 }
}
springBranches();const blossomBreeze=springAir();

