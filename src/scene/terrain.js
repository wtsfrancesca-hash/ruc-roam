// A terrain with procedural stone, asphalt and lawns.
function tile(kind){
 const can=document.createElement('canvas');can.width=can.height=512;
 const b=can.getContext('2d');b.fillStyle=['#768b51','#c6c2b9','#767e84','#b5b4ac','#b49f89','#a7a59e','#687d4e','#cbc7be'][kind];b.fillRect(0,0,512,512);
 if(kind===0||kind===6){
  for(let i=0;i<26000;i++){b.fillStyle=pick(['#98d47440','#2a713938','#22563f30','#d8ee8133']);b.fillRect(rand()*512,rand()*512,rand()*3,rand()*6)}
 }else if(kind===2){
  for(let i=0;i<20000;i++){b.fillStyle=pick(['#363f4b23','#fff6da54']);b.fillRect(rand()*512,rand()*512,1,2)}
 }else{
 const step=kind===7?128:64;
 for(let i=0;i<512;i+=step)for(let j=0;j<512;j+=step){
  b.fillStyle=pick(['#ffffff0a','#5c50300b','#ffffff16','#2215000c','#b69f921a']);b.fillRect(i,j,step,step);
  b.strokeStyle='#665e5452';b.lineWidth=1.15;b.strokeRect(i+.5,j+.5,step-1,step-1);
  b.fillStyle='#ffffff4f';b.fillRect(i+1,j+1,step-2,1);
 }
 if(kind===7){b.fillStyle='#a79f90';b.fillRect(0,0,512,6);b.fillRect(0,0,6,512)}
 }
 const v=b.getImageData(0,0,512,512);for(let i=0;i<v.data.length;i+=4){let a=(rand()-.5)*(kind===0?26:12);for(let j=0;j<3;j++)v.data[i+j]+=a}b.putImageData(v,0,0);
 const tex=new T.CanvasTexture(can);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=8;
 return new T.MeshLambertMaterial({map:tex})
}
const pav=[];
for(let i=0;i<8;i++){
 if(i%3===0)await bridge.stageNote(10+i,'正在铺设园路');
 pav.push(tile(i))
}
const planePacks={};
function patch(x,z,w,d,n=1,y=.024,ang=0){
 const amount=[9,8,6,6,5,10,8,5.6][n];
 let p=planePacks[n]||=( {pos:[],uv:[],idx:[]});let j=p.pos.length/3;
 for(let [u,v] of [[0,0],[0,1],[1,1],[1,0]]){
 let a=(u-.5)*w,b=(v-.5)*d;p.pos.push(x+a*Math.cos(ang)+b*Math.sin(ang),y,z-a*Math.sin(ang)+b*Math.cos(ang));p.uv.push(u*w/amount,(1-v)*d/amount)}
 p.idx.push(j,j+1,j+2,j,j+2,j+3)
}
function addGround(){for(let [n,p] of Object.entries(planePacks)){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p.pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(p.uv,2));g.setIndex(p.idx);g.computeVertexNormals();
 const obj=new T.Mesh(g,pav[n]);obj.receiveShadow=true;obj.name=['草地','广场','车道','步行道','步道','铺地','草坪','东门广场'][n];world.add(obj)
}}
const fore=kit('园路与花坛',0,0,0,false), props=[],treeTiles=new Map(), foliage=[],floorDots=[];
let treeI=0;
function piece(fn,x,z,ang,...args){if(fn===buildStudent)return buildStudent(x,z,ang,...args);props.push(put('小品',fn,x,z,ang,...args))}
function lamp(x,z,ang=0){lampSpots.push([x,z]);piece(buildLamp,x,z,ang)}
function seat(x,z,ang=0){piece(buildSeat,x,z,ang)}
function bikes(x,z,n,ang=0){for(let i=0;i<n;i++)piece(buildBike,x+Math.cos(ang)*i*.94,z-Math.sin(ang)*i*.94,ang+1.3+R(-.12,.12),i)}
let humanN=0;
function person(x,z,ang=0,pose='walk'){piece(buildStudent,x,z,ang,humanN++,pose)}
function dot(x,z,r,d=r){floorDots.push([x,z,r,d])}
const palettes=[['#d59229','#efab26','#ffc23b','#f4b323','#ffda56'],['#738540','#809e49','#9cb057','#a8c165','#bacc70'],['#375b45','#407356','#508154','#65935d','#799c59'],['#be5623','#d86c27','#e68532','#f29937','#ffb342'],['#8d9231','#abb23b','#c4c639','#dfd750','#e9df65'],['#883b29','#a74926','#be582e','#db6540','#e87839'],['#d38375','#edaa94','#fec6b3','#fbd4b9','#fad0b4']];
function tk(x,z){let id=Math.floor(x/120)+'.'+Math.floor(z/120);if(!treeTiles.has(id))treeTiles.set(id,kit('林荫 · '+id));return treeTiles.get(id)}
function path(x1,z1,x2,z2,w=4,n=3,h=.015){const l=Math.hypot(x1-x2,z1-z2);patch((x1+x2)/2,(z1+z2)/2,l,w,n,h,-Math.atan2(z2-z1,x2-x1))}
function road(x1,z1,x2,z2,w=11,lane=false){
 let x=(x1+x2)/2,z=(z1+z2)/2,d=Math.abs(z2-z1),b=Math.abs(x2-x1),v=d>b;
 roads.push([x,z,v?w:b,v?d:w]);
 patch(x,z,v?w+6:b,v?d:w+6,3,-.002);
 patch(x,z,v?w:b,v?d:w,2,.009);
 for(let s of [-1,1]){fore.box(x+(v?s*w/2:0),.045,z+(v?0:s*w/2),v?.22:b,.11,v?d:.22,'#d8d1c2')}
 if(lane)for(let i=5;i<(d+b)-5;i+=9){fore.box(v?x:Math.min(x1,x2)+i,.018,v?Math.min(z1,z2)+i:z,v?.11:3,.008,v?3:.11,'#d9cdae')}
}
function finishTerrain(){
 for(const [,k] of treeTiles)k.finish();plantCrowns();fore.finish();cluster('校园生活',props);addGround();
 const cv=document.createElement('canvas');cv.width=cv.height=64;const pen=cv.getContext('2d');let grad=pen.createRadialGradient(32,32,0,32,32,32);
 grad.addColorStop(0,'rgba(29,20,12,.6)');grad.addColorStop(.42,'rgba(33,24,12,.22)');grad.addColorStop(1,'rgba(40,30,22,0)');pen.fillStyle=grad;pen.fillRect(0,0,64,64);
 const dots=new T.InstancedMesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:new T.CanvasTexture(cv)}),floorDots.length);
 floorDots.forEach(([x,z,r,d],i)=>dots.setMatrixAt(i,new T.Matrix4().makeRotationX(-H).scale(V(r,d,1)).setPosition(x,.081,z)));scene.add(dots)
}

