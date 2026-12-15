'use strict';
const T=THREE, PI=Math.PI, H=PI/2, TAU=PI*2, $=id=>document.getElementById(id), V=(...p)=>new T.Vector3(...p);
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), lerp=(a,b,t)=>a+(b-a)*t;
let seed=193710;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const pick=a=>a[Math.floor(rand()*a.length)], R=(a,b)=>lerp(a,b,rand());
const scene=new T.Scene(), world=new T.Group(), camera=new T.PerspectiveCamera(58,1,.14,2650);
scene.add(world);
const stage=$('stage'),renderer=new T.WebGLRenderer({canvas:stage,context:bridge.gl,antialias:bridge.gl.getContextAttributes().antialias,alpha:false,preserveDrawingBuffer:false,powerPreference:'high-performance'});
renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.outputColorSpace=T.SRGBColorSpace;
let stopped=false,brokenShader=false;
renderer.debug.onShaderError=()=>{brokenShader=true};
window.shutdownCampus=()=>{stopped=true;renderer.dispose()};
const sun=new T.DirectionalLight(0xffe4bd,2.18), hemi=new T.HemisphereLight(0xfffcf4,0xd9c6b2,1.78);
sun.castShadow=true;sun.shadow.mapSize.setScalar(lite?1024:2048);Object.assign(sun.shadow.camera,{near:4,far:600});sun.shadow.normalBias=.027;sun.shadow.bias=-.000112;
scene.add(sun,sun.target,hemi);scene.fog=new T.FogExp2('#d1e1e4',.0045);
const sunVector=V(.68,.94,.48).normalize(),shadowCenter=V(0,-90,0);
let prevSpan=0;
function shadows(span=100){
 const center=camera.position.clone().addScaledVector(camera.getWorldDirection(V()),span*.41);center.y=8;
 if(shadowCenter.distanceTo(center)<span*.29&&prevSpan===span)return;
 prevSpan=span;shadowCenter.copy(center);sun.target.position.copy(center);sun.position.copy(center).addScaledVector(sunVector,span+175);
 const sc=sun.shadow.camera;Object.assign(sc,{left:-span,right:span,top:span,bottom:-span,far:span*2+440});sc.updateProjectionMatrix();renderer.shadowMap.needsUpdate=true
}
// Shift the lens toward the roof instead of tipping the whole camera back.
// The optical centre stays on the chosen subject, including for ray picking.
function shiftLens(){
 const elevation=Math.asin(clamp(camera.getWorldDirection(V()).y,-1,1));
 const t=clamp((Math.abs(elevation)-.32)/.83,0,1);
 const lift=elevation*.59*(1.-t*t*(3.-2.*t));
 camera.rotateX(-lift);
 const p=camera.projectionMatrix;
 p.elements[9]=Math.tan(lift)*p.elements[5];
 camera.projectionMatrixInverse.copy(p).invert()
}
const polys=new Map(),colours=new Map(),blocks=[],plan=[],roads=[];
function colour(c){if(!colours.has(c))colours.set(c,new T.Color(c));return colours.get(c)}
function geometry(key,generate){if(!polys.has(key))polys.set(key,generate());return polys.get(key)}
const cube=new T.BoxGeometry(1,1,1),up=V(0,1,0);
const solid=new T.MeshLambertMaterial(),twoside=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
const labeltex=new Map();
function textMap(t,w,h,fg,bg,font){
 const id=[t,Math.round(w/h*100),fg,bg,font].join('~');if(labeltex.has(id))return labeltex.get(id);
 let cv=document.createElement('canvas');cv.width=Math.min(2048,Math.max(128,Math.round(w/h*192)));cv.height=Math.min(2048,Math.round(cv.width*h/w));
 let ctx=cv.getContext('2d');if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,cv.width,cv.height)}
 const f=font==='serif'?'"Songti SC",STSong,"Noto Serif CJK SC",serif':font;
 ctx.fillStyle=fg;ctx.font='bold 145px '+f;ctx.textBaseline='alphabetic';
 let m=ctx.measureText(t), hh=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent||145;
 ctx.translate(cv.width/2,cv.height/2);ctx.scale(cv.width*.96/(m.width||145),cv.height*.91/hh);ctx.fillText(t,-m.width/2,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);
 const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 const mat=new T.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.16,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});labeltex.set(id,mat);return mat
}
function kit(name,x=0,z=0,angle=0,cast=true,parent=world){
 const root=new T.Group();root.name=name;root.position.set(x,0,z);root.rotation.y=angle;parent.add(root);
 const batches=new Map(),pp=[],cc=[],ii=[],m=new T.Matrix4(),p=V(),s=V(),quat=new T.Quaternion(),rot=new T.Euler();
 function add(g,x,y,z,w,h,d,c,ry,rz,rx,q){
  if(!batches.has(g))batches.set(g,[]);
  m.compose(p.set(x,y,z),q||quat.setFromEuler(rot.set(rx||0,ry||0,rz||0,'YXZ')),s.set(w,h,d));
  batches.get(g).push([m.clone(),colour(c)])
 }
 function box(x,y,z,w,h,d,c,ry=0,rz=0,rx=0){add(cube,x,y,z,w,h,d,c,ry,rz,rx)}
 function cyl(x,y,z,t,b,h,c,n=16,ry=0,rz=0,rx=0){const a=Math.max(t,b)||1,u=+(t/a).toFixed(3),v=+(b/a).toFixed(3);add(geometry('c'+[u,v,n],()=>new T.CylinderGeometry(u,v,1,n)),x,y,z,a,h,a,c,ry,rz,rx)}
 function ball(x,y,z,w,h,d,c,n=0){add(geometry('b'+n,()=>new T.IcosahedronGeometry(1,n)),x,y,z,w,h,d,c,rand()*6.28)}
 function beam(a,b,c,d,e,f,r,col,n=8){const v=V(d-a,e-b,f-c),h=v.length();if(h<.0001)return;add(geometry('c'+[1,1,n],()=>new T.CylinderGeometry(1,1,1,n)),(a+d)/2,(b+e)/2,(c+f)/2,r,h,r,col,0,0,0,quat.setFromUnitVectors(up,v.normalize()))}
 function mesh(v,ind,col){const first=pp.length/3,co=colour(col);for(let j=0;j<v.length;j+=3){pp.push(v[j],v[j+1],v[j+2]);cc.push(co.r,co.g,co.b)}for(let j of ind)ii.push(first+j)}
 function sign(t,x,y,z,w,h,fg,bg=null,ry=0,font='serif'){const obj=new T.Mesh(new T.PlaneGeometry(w,h),textMap(t,w,h,fg,bg,font));obj.position.set(x,y,z);obj.rotation.y=ry;obj.name=t;root.add(obj)}
 function finish(){
  for(const [g,arr] of batches){const obj=new T.InstancedMesh(g,solid,arr.length);arr.forEach(([m,c],j)=>{obj.setMatrixAt(j,m);obj.setColorAt(j,c)});obj.castShadow=cast;obj.receiveShadow=true;root.add(obj)}
  if(ii.length){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pp,3));g.setAttribute('color',new T.Float32BufferAttribute(cc,3));g.setIndex(ii);g.computeVertexNormals();
   const obj=new T.Mesh(g,twoside);obj.castShadow=cast;obj.receiveShadow=true;root.add(obj)}
  batches.clear();return root
 }
 return {box,cyl,ball,beam,mesh,sign,finish,root}
}
function put(name,fn,x,z,angle=0,...args){const k=kit(name,x,z,angle);fn(k,...args);return k.finish()}
function block(x,z,w,d,style=1){blocks.push([x-w/2-.5,x+w/2+.5,z-d/2-.5,z+d/2+.5]);if(style)plan.push([x,z,w,d,style])}
function slab(k,x,z,w,d,h=.08,c='#dfcfb6',top=0){k.box(x,top-h/2,z,w,h,d,c)}
function ramparts(k,x,z,w,d,color='#ab9d88'){slab(k,x,z,w+.6,d+.6,.22,color,.17)}
function group(x,y,z){const g=new T.Group();g.position.set(x,y,z);world.add(g);return g}
function cluster(name,groups){
 const merges=new Map(),a=new T.Matrix4(),c=new T.Color();
 let batch=kit(name);for(let obj of groups){obj.updateMatrixWorld(true);
 obj.traverse(o=>{if(!o.isInstancedMesh)return;
 const geo=o.geometry;if(!merges.has(geo))merges.set(geo,[]);const pack=merges.get(geo);
 for(let i=0;i<o.count;i++){o.getMatrixAt(i,a);o.getColorAt(i,c);pack.push([a.clone().premultiply(o.matrixWorld),c.clone()])}
 o.dispose()});
 for(let o of [...obj.children])if(!o.isInstancedMesh)batch.root.attach(o);
 obj.removeFromParent()}
 for(const [g,arr] of merges){const obj=new T.InstancedMesh(g,solid,arr.length);arr.forEach(([m,c],j)=>{obj.setMatrixAt(j,m);obj.setColorAt(j,c)});obj.castShadow=true;obj.receiveShadow=true;batch.root.add(obj)}
 return batch.finish()
}
// Divide repeated geometry into city blocks so streets behind the viewer aren't drawn.
function optimize(){
 for(const root of world.children.slice()){

  if(!['校园生活','教学区与生活区','园路与花坛'].includes(root.name))continue;
  const A=new T.Matrix4(),c=new T.Color();
  for(const o of root.children.slice())if(o.isInstancedMesh&&o.count>55){
   let buckets=new Map(),size=root.name==='校园生活'?135:190;
   for(let i=0;i<o.count;i++){
    o.getMatrixAt(i,A);o.getColorAt(i,c);
    const key=Math.floor(A.elements[12]/size)+','+Math.floor(A.elements[14]/size);
    if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push([A.clone(),c.clone()])
   }
   for(let arr of buckets.values()){
    const objs=new T.InstancedMesh(o.geometry,o.material,arr.length);
    arr.forEach(([m,c],j)=>{objs.setMatrixAt(j,m);objs.setColorAt(j,c)});
    objs.receiveShadow=true;objs.castShadow=o.castShadow;root.add(objs)
   }
   o.dispose();o.removeFromParent()
  }
 }
 world.updateMatrixWorld(true);world.traverse(o=>{
  if(o.isInstancedMesh){o.computeBoundingSphere();o.userData.center=o.boundingSphere.center.clone().applyMatrix4(o.matrixWorld);o.userData.radius=o.boundingSphere.radius}
 })
}
function cull(){
 const {x,y,z}=camera.position,air=y>65;
 for(const root of world.children){
  if(root.isInstancedMesh){const u=root.userData;root.visible=air||Math.hypot(x-u.center.x,z-u.center.z)<300+u.radius;continue}
  const radius=root.name==='校园生活'?130:root.name.startsWith('林荫')?342:435;
  for(let o of root.children){
   const u=o.userData;if(!u.center)continue;
   o.visible=air||Math.abs(x-u.center.x)<radius+u.radius&&Math.abs(z-u.center.z)<radius+u.radius&&Math.hypot(x-u.center.x,z-u.center.z)<radius+u.radius
  }
 }
}

