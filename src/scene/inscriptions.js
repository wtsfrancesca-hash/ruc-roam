// Outlines in local coordinates. The inked face, the metal edge and the
// shallow contact shadow share the same measured silhouette.
const typeFace=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true}),badgeMats=new Map();
function decode16(txt){const u=Uint8Array.from(atob(txt),x=>x.charCodeAt(0));return new Uint16Array(u.buffer)}
function inscribe(k,key,i,x,y,z,w,h,angle,fill,side,depth,metal=0,shadow=.5){
 const outline=inscriptionData[key][i],uv=decode16(outline.uv),tri=decode16(outline.tri);
 const g=new T.BufferGeometry(),points=[],rgb=[],faces=[],n=uv.length/2,front=colour(fill),edge=colour(side);
 const add=(a,b,d,c,br)=>{points.push(a,b,d);rgb.push(c.r*br,c.g*br,c.b*br)};
 const gilded=metal===1;
 for(let j=0;j<n;j++){
  let a=uv[2*j]/60000,b=uv[2*j+1]/60000;
  let strength=gilded?.86+.28*(1-b)+.22*Math.exp(-((b-.29+a*.18)**2)/.007)+.34*Math.exp(-((b-.83+a*.23)**2)/.005):.98+.05*(1-b);
  add((a-.5)*w,(.5-b)*h,0,front,strength)
 }
 for(let j=0;j<tri.length;j++)faces.push(tri[j]);
 if(depth>0){
  let start=0;
  for(let end of outline.rings){
   for(let j=start;j<end;j++){
    let v=j===start?end-1:j-1,offset=points.length/3,dx=points[j*3]-points[v*3],dy=points[j*3+1]-points[v*3+1];
    const t=1+.27*(dx+dy)/Math.max(.0001,Math.hypot(dx,dy));
    for(let u of [v,j]){
     add(points[u*3],points[u*3+1],0,edge,t);
     add(points[u*3],points[u*3+1],-depth,edge,t*.74)
    }
    faces.push(offset,offset+1,offset+2,offset+1,offset+3,offset+2)
   }
   start=end
  }
  if(shadow){
   const offset=points.length/3,dist=depth*shadow;
   for(let j=0;j<n;j++)add(points[3*j]+dist*.68,points[3*j+1]-dist,-depth+.0003,edge,.72);
   for(let t of tri)faces.push(offset+t)
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setIndex(faces);
 g.computeVertexNormals();
 const o=new T.Mesh(g,typeFace);o.position.set(x,y,z);o.rotation.y=angle;o.name=key+' · '+(i+1);k.root.add(o);
}
function uniSeal(k,x,y,z,angle,r,tint,relief=0){
 if(!badgeMats.has(tint)){
  const cv=document.createElement('canvas');cv.width=cv.height=1024;
  const ctx=cv.getContext('2d'),g=inscriptionData['校徽'][0];ctx.setTransform(1018/g.w,0,0,1018/g.h,3,3);
  const outline=new Path2D(g.d);
  ctx.fillStyle=tint;ctx.fill(outline,g.rule);
  if(typeof relief==='number'&&relief>0){
   ctx.strokeStyle=tint;ctx.lineWidth=relief*g.w;ctx.lineJoin='round';ctx.stroke(outline);
  }
  const texture=new T.CanvasTexture(cv);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8;
  badgeMats.set(tint,new T.MeshBasicMaterial({map:texture,side:T.DoubleSide,transparent:true,alphaTest:.024,depthWrite:false}));
 }
 const o=new T.Mesh(new T.PlaneGeometry(r*2,r*2),badgeMats.get(tint));
 o.rotation.y=angle;o.position.set(x,y,z);o.name='人大校徽';k.root.add(o)
}
function campusIdentity(){
 const word=$('wordmark'),seal=$('sealmark');if(!word||!seal)return;
 for(const [el,k] of [[word,'中国人民大学'],[seal,'校徽']]){
  const ctx=el.getContext('2d'),set=inscriptionData[k],w=k==='校徽'?set[0].w:592.71,h=k==='校徽'?set[0].h:113.21;
  ctx.fillStyle='#fff9eb';ctx.setTransform((el.width-4)/w,0,0,(el.height-4)/h,2,2);
  for(const g of set){ctx.save();if(k!=='校徽')ctx.translate(g.x,g.y);ctx.fill(new Path2D(g.d),g.rule);ctx.restore()}
 }
}

