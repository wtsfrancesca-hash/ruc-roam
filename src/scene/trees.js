// Foliage is layered like a painted landscape. Each bough has a cool interior,
// curved washes of leaf clusters, then small broken flecks along the sunlit edge.
const canopyTiles=new Map(), trunks=[], treeMarks=[], bushMarks=[];
// Preserve the established branch layout independently of the brushwork.
let botan=2031831787,brushSeed=80331;
function N(){botan=(Math.imul(1664525,botan)+1013904223)>>>0;return botan/4294967296}
function brushRand(){brushSeed=(Math.imul(1664525,brushSeed)+1013904223)>>>0;return brushSeed/4294967296}
function foliageInk(){
 const cv=document.createElement('canvas'),n=640;cv.width=cv.height=n;
 const a=cv.getContext('2d'),rnd=brushRand;
 function tint(h,v=0){
  const r=Math.min(255,Math.floor(63+196*h+v)),g=Math.min(255,Math.floor(75+177*h+v*.61)),b=Math.min(255,Math.floor(110+120*h-v*.32));
  return 'rgb('+r+','+g+','+b+')'
 }
 function dab(x,y,rx,ry,angle,c){
  a.fillStyle=c;a.beginPath();a.ellipse(x,y,rx,ry,angle,0,TAU);a.fill()
 }
 // Stagger the silhouette and keep pockets of open sky between lobes.
 const fans=[];
 for(let i=0;i<98;i++){
  const u=i*2.399+.35*rnd(),d=Math.sqrt(i/98)*(.8+rnd()*.16);
  const x=318+Math.cos(u)*d*218,y=316+Math.sin(u)*d*206;
  const r=52+rnd()*43-d*15,lit=.86-y*.00117+.18*rnd()-.055*d;
  fans.push([x,y,r,lit,d+rnd()*.42])
 }
 fans.sort((a,b)=>b[4]-a[4]);
 for(const [x,y,r,lit] of fans){
  const theta=rnd()*.56-.28;
  const grad=a.createLinearGradient(x,y-r,x,y+r);
  grad.addColorStop(0,tint(lit+.16));grad.addColorStop(.45,tint(lit-.05));grad.addColorStop(1,tint(lit-.31));
  dab(x,y,.84*r,.8*r,theta,grad);
  for(let i=0;i<48;i++){
   const u=i*2.398+rnd()*.61,dist=r*(.91-.63*i/48)*(.78+.29*rnd());
   const x0=x+Math.cos(u)*dist,y0=y+Math.sin(u)*dist;
   const m=.61+rnd()*.63,light=lit-.075+.255*(y-y0)/r+.24*(rnd()-.5);
   for(let j=0;j<7;j++){
    const dx=(rnd()-.5)*34*m,dy=(rnd()-.5)*32*m,angle=u+(rnd()-.5)*2.8;
    const b=light+(rnd()-.5)*.24-.0048*dy;
    const len=m*(3.1+6.3*rnd());
    dab(x0+dx,y0+dy,len,len*(.32+.33*rnd()),angle,tint(b,24*rnd()-10))
   }
  }
 }
 const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=2;
 const mat=new T.MeshLambertMaterial({map:tex,alphaTest:.42,side:T.DoubleSide,alphaToCoverage:true});
 mat.shadowSide=T.DoubleSide;
 mat.onBeforeCompile=shader=>{
  shader.uniforms.leafLate=skyU.late;
  shader.uniforms.leafSun=skyU.dir;
  shader.vertexShader='varying float alongSun; uniform vec3 leafSun;\n'+shader.vertexShader;
  shader.fragmentShader='varying float alongSun; uniform float leafLate;\n'+shader.fragmentShader;
  shader.vertexShader=shader.vertexShader.replace('#include <defaultnormal_vertex>','#include <defaultnormal_vertex>\ntransformedNormal=mat3(viewMatrix)*normalize(vec3(.12,1.,.09)+.18*mat3(instanceMatrix)*objectNormal);');
  // The painted clumps lean towards the observer to keep their fullness at
  // grazing angles. Keep branch positions, random tilts and cast shadows fixed.
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`
   vec3 vx=instanceMatrix[0].xyz,vy=instanceMatrix[1].xyz,vz=instanceMatrix[2].xyz;
   float w=length(vx),h=length(vy);
   vx/=w;vy/=h;
   vec3 view=normalize(cameraPosition-instanceMatrix[3].xyz);
   alongSun=clamp(dot(-view,leafSun),.0,1.);
   vec3 axis=normalize(view+.185*vz);
   vec3 across=normalize(cross(vec3(.001,1.,.0001),axis));
   vec3 vertical=cross(axis,across);
   vec2 off=vec2(position.x*w,position.y*h);
   float roll=clamp(vx.y,-.5,.5),cs=sqrt(1.-roll*roll);
   off=mat2(cs,roll,-roll,cs)*off;
   float r=mix(.82,.97,smoothstep(0.,2.,3.-w));
   vec3 pan=(across*off.x+vertical*off.y)*r+view*min(w,h)*.057;
   vec3 transformed=vec3(dot(pan,vx)/w,dot(pan,vy)/h,dot(pan,vz));
  `);
  shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n normal *= faceDirection;')
   .replace('#include <opaque_fragment>',`
    // Transmitted skylight stops the shaded leaves becoming black.
    float greenery=smoothstep(.0,.032,diffuseColor.g-diffuseColor.r);
    vec2 leafUV=vMapUv-.5;
    float edge=smoothstep(.215,.50,length(leafUV));
    float fiber=clamp((diffuseColor.g-.045)*3.,0.,1.);
    float shine=(.057+edge*edge*.94)*pow(alongSun,3.)*fiber;
    outgoingLight*=mix(vec3(.926,1.026,1.02),vec3(.902,.762,.69),leafLate);
    outgoingLight+=greenery*(diffuseColor.rgb*mix(vec3(.175,.158,.191),vec3(.072,.092,.119),leafLate)+vec3(.001,.004,.004));
    outgoingLight+=mix(vec3(.48,.69,.134),vec3(1.,.538,.061),leafLate)*shine*(.61+.78*leafLate);
    // Pale blossoms stay ivory even in the long shadow of the library.
    outgoingLight+=max(0.,diffuseColor.r-diffuseColor.g)*diffuseColor.rgb*vec3(1.1,.852,.625)*(.35+1.72*leafLate);
    
    #include <opaque_fragment>`);
 };
 return mat
}
const leafMat=foliageInk(),sprayPlane=new T.PlaneGeometry(1,1);
const treeColors=[
 ['#506f4d','#638055','#789254','#85a657','#a3bb61','#bdd479'],
 ['#44674c','#527953','#618859','#729853','#89af59','#a9c569'],
 ['#375b4a','#42684e','#497b50','#568954','#6a994e','#8eb85d'],
 ['#707f46','#788d4c','#87984c','#90ac54','#a9be57','#c7d970'],
 ['#475f48','#54724e','#668857','#7d985b','#8eaa60','#a9c87a'],
 ['#577159','#67815c','#8e905d','#9e9f60','#bdac68','#d3bf7a'],
 ['#537c5d','#7da65a','#8bb069','#b2c77b','#ddda9f','#fbecce']
];
const willowWash={'#738446':'#659852','#869849':'#82b75f','#839036':'#8dbd65','#75863c':'#699d57','#93a750':'#9dc965','#afab46':'#b7d873'};
function spray(x,y,z,w,h,c,az,tilt,roll){
 const id=Math.floor(x/97)+'·'+Math.floor(z/97);
 if(!canopyTiles.has(id))canopyTiles.set(id,[]);
 const reed=h>4*w,leaf=w>1,angle=reed?roll:leaf?Math.sin(roll*2)*.43:roll;
 if(reed){
  for(let j=0;j<3;j++){
   const d=w*(brushRand()-.5);
   canopyTiles.get(id).push([x+d,y+h*(.05+.08*brushRand()),z-d,w*(.19+.29*brushRand()),h*(.62+.33*brushRand()),willowWash[c]||c,az+j*.96,tilt,.018*(j-1)])
  }
 }else canopyTiles.get(id).push([x,y,z,w,h,willowWash[c]||c,az,tilt,angle])
}
function plantCrowns(){
 if(malusTips.length)canopyTiles.set('海棠',malusTips);
 for(let [id,arr] of canopyTiles){
  const flowers=id==='海棠', ink=flowers?malusMaterial():leafMat;
  let o=new T.InstancedMesh(sprayPlane,ink,arr.length),dummy=new T.Object3D();
  for(let i=0;i<arr.length;i++){
   let [x,y,z,w,h,c,az,tilt,roll]=arr[i];dummy.position.set(x,y,z);dummy.scale.set(w,h,1);dummy.rotation.set(tilt,az,roll,'YXZ');dummy.updateMatrix();
   o.setMatrixAt(i,dummy.matrix);o.setColorAt(i,colour(c))
  }
  o.name='枝叶 · '+id;o.customDepthMaterial=flowers?new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:ink.map,alphaTest:.31,side:T.DoubleSide}):summerShadow;o.castShadow=true;o.receiveShadow=true;o.computeBoundingSphere();world.add(o)
 }
}
function tree(x,z,s=1,type=1,level=1,tall=false,flowering=false){
 const crown=flowering?blossoming:spray;
 const k=tk(x,z),p=treeColors[type],tr=pick(['#674f43','#695342','#57453e','#63493d','#59463e']);
 if(treeMarks.some(([a,b])=>Math.abs(a-x)<2.28&&Math.abs(b-z)<2.28))return;
 treeMarks.push([x,z]);s*=R(.91,1.17);treeI++;
 const h=R(6.35,7.1)*s*(flowering?.83:1),rad=R(3.4,4.36)*s*(flowering?1.13:1)*(tall?.52:type===0?.84:1);
 const drift=R(-.56,.56)*s;
 k.cyl(x+drift*.4,h*.425,z,.069*s,.265*s,h*.85,tr,8,0,-drift/h);
 if(level){k.cyl(x+drift*.082,.58*s,z,.234*s,.271*s,1.16*s,'#d6d3c6',8,0,-drift/h);dot(x,z,s*1.81)}
 else dot(x,z,s*1.32);
 let arms=level===2?10:level?7:5;
 for(let i=0;i<arms;i++){
  const a=i*2.399+treeI,v=i/arms,bh=(1.95+v*2.77+R(-.41,.41))*s,r=rad*(.67+N()*.38)*(1-.36*v);
  let startX=x+drift*bh/h,ex=x+Math.cos(a)*r+drift*.5,ez=z+Math.sin(a)*r,ey=h+(-1.6+v*4.45+R(-.55,.66))*s*(tall?1.55:1);
  let xm=lerp(startX,ex,.48),ym=lerp(bh,ey,.53)-.36*s,zm=lerp(z,ez,.48);
  if(level){
   k.beam(startX,bh,z,xm,ym,zm,.108*s*(1-v*.4),tr,6);k.beam(xm,ym,zm,ex,ey,ez,.061*s,tr,5);
   if(level>1)for(let n of [-1,1])k.beam(xm,ym,zm,ex+.64*n*Math.sin(a),ey+.25*s,ez-.64*n*Math.cos(a),.031*s,tr,5)
  }else k.beam(startX,bh,z,ex,ey,ez,.074*s,tr,5);
  if(flowering)flowerBough(k,xm,ym,zm,ex,ey,ez,rad,a);
  const w=rad*R(1.18,1.61),h1=w*(tall?1.9:1);
  let nn=level===2?4:level?3:2;
  for(let j=0;j<nn;j++){
   let top=clamp(Math.floor(v*3+N()*2.2+.7),0,5);
   const px=ex+R(-.46,.46),pz=ez+R(-.46,.46),tilt=R(-.66,.7),roll=N()*PI;
   if(j<3)crown(px,ey+j*.17*s,pz,w*1.07,h1*1.03,p[top],a+j*1.14,tilt,roll);
   else crown(px+.39*s*Math.cos(a),ey+.11*s,pz+.39*s*Math.sin(a),w*.61,h1*.54,p[Math.min(top+1,5)],a+H,tilt,roll)
  }
 }
 for(let i=0;i<(level?6:3);i++)crown(x+drift,h+rad*.34+i*.18,z,rad*1.82,rad*1.98,p[i%3+3],i*1.86,R(-1.18,1.12),i);
 if(level>1)for(let i=0;i<39;i++){let rr=R(.4,rad*1.65),a=rand()*TAU;let px=x+rr*Math.cos(a),pz=z+rr*Math.sin(a);k.box(px,.094+rand()*.006,pz,R(.055,.123),.008,R(.056,.127),pick([p[2],p[4],'#7d9b53','#cedf85']),rand()*6)}
 if(level){
  // Small, uneven drift of evergreen shrubs behind the street trees.
  const b=brushRand(), hedge=level>1||b<.28;
  if(hedge){
   const a=brushRand()*TAU, cnt=level>1?4:2;
   for(let j=0;j<cnt;j++){
    const theta=a+TAU*j/cnt,dist=.65+brushRand()*.73;
    const bx=x+Math.sin(theta)*dist,bz=z+Math.cos(theta)*dist,r=.61+brushRand()*.46;
    for(let i=0;i<3;i++){
     const col=treeColors[(j+treeI)%3][Math.floor(brushRand()*3)+2];
     spray(bx+brushRand()*.33-.16,r*(.4+.12*brushRand()),bz+brushRand()*.33-.16,r*2.2,r*1.47,col,theta+i*1.1,brushRand()*.8-.4,brushRand()*PI)
    }
    dot(bx,bz,r*1.2)
   }
  }
 }
 if(level)blocks.push([x-.48,x+.48,z-.48,z+.48])
}
function bush(x,z,size=1,t=2){
 let p=treeColors[t],r=size*1.08;
 for(let j=0;j<9;j++)spray(x+R(-.52,.52)*r,r*R(.43,.68),z+R(-.5,.5)*r,r*1.98,r*1.54,p[j%4+2],j*1.53,R(-.9,.86),R(0,PI));
 dot(x,z,r*1.5);bushMarks.push([x,z,r])
}
function flowerbed(x,z,w,d,color=0){
 const k=tk(x,z);slab(k,x,z,w+.21,d+.21,.25,'#a89983',.225);slab(k,x,z,w,d,.15,'#3c4c2a',.317);
 for(let i=0;i<w*d*1.65;i++){
  let px=x+R(-.46,.46)*w,pz=z+R(-.46,.46)*d,y=R(.37,.6);
  spray(px,y,pz,1.12,1.03,pick(['#467447','#89a945','#629745']),rand()*PI,R(-1,1),R(0,TAU));
  spray(px,y+.18,pz,.63,.44,pick([['#ad3452','#c13846','#d9444a','#f27667'],['#c47732','#ead187','#da9f32'],['#ce9583','#ecc9ad','#ebdac4']][color]),rand()*PI,R(-.8,.8),R(0,PI));
 }
}
// A common light-space cutout lets dappled sunlight travel through overlapping
// leaf sprays. It stays anchored to the canopy when the shadow camera moves.
const summerShadow=(()=>{
 const paper=document.createElement('canvas');paper.width=paper.height=512;
 const g=paper.getContext('2d');g.fillStyle='#111';g.fillRect(0,0,512,512);
 let n=963491;const rn=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
 g.fillStyle='#fff';
 for(let k=0;k<164;k++){
  let x=rn()*512,y=rn()*512,t=rn()*TAU,ct=Math.cos(t),st=Math.sin(t);
  for(let i=0;i<14;i++){
   let d=rn()*29,w=(rn()-.5)*31,a=x+d*ct+w*st,b=y+d*st-w*ct;
   let r=(.29+rn())*5.15;
   g.beginPath();g.ellipse((a+512)%512,(b+512)%512,1.56*r,.76*r,t+rn()*1.71,0,TAU);g.fill()
  }
 }
 const m=new T.CanvasTexture(paper);m.wrapS=m.wrapT=T.RepeatWrapping;
 const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:leafMat.map,alphaTest:.43,side:T.DoubleSide});
 depth.onBeforeCompile=s=>{
  s.uniforms.shafts={value:m};s.uniforms.solar={value:sunVector};
  s.vertexShader='varying vec2 sh8;uniform vec3 solar;\n'+s.vertexShader.replace('#include <project_vertex>',`
    vec3 loc8=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
    vec3 axis8=normalize(cross(vec3(0.,1.,0.),solar));
    sh8=vec2(dot(axis8,loc8),dot(cross(axis8,solar),loc8))*.125;
    #include <project_vertex>`);
  s.fragmentShader='varying vec2 sh8;uniform sampler2D shafts;\n'+s.fragmentShader.replace('#include <alphatest_fragment>',`
    #include <alphatest_fragment>
    if(texture2D(shafts,sh8).r>.486)discard;`)
 };
 return depth
})();

