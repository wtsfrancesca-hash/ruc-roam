// Project the actual click onto the same meshes that define the view. The
// sky, the reflection camera, drifting leaves and labels are not destinations.
const picker=new T.Raycaster();
function pickCampus(dir){
 cull();
 picker.set(camera.position,dir);picker.near=camera.near;picker.far=camera.far;
 const candidates=[];
 for(const group of world.children){
  if(group===cityBlocks.root||group.name.startsWith('枝叶'))continue;
  if(group.isMesh){if(group.visible||group===waterPlane)candidates.push(group);continue}
  if(!group.visible)continue;
  for(const mesh of group.children){
   if(!mesh.visible||!mesh.isMesh)continue;
   const b=mesh.userData;
   if(b.center&&picker.ray.distanceSqToPoint(b.center)>b.radius*b.radius)continue;
   candidates.push(mesh)
  }
 }
 const hit=picker.intersectObjects(candidates,false)[0];
 // Looking through the east gate can miss all geometry, or pick a rooftop
 // across the whole garden. Make the open doorway itself a walkable target.
 const pos=camera.position;
 if(pos.x>1180&&dir.x<-.5){
  const d=(1177-pos.x)/dir.x,y=pos.y+dir.y*d;
  if(y>.12&&y<7.9&&Math.abs(pos.z+dir.z*d-922)<3.95&&(!hit||hit.distance>d+52)){
   return {point:V(1168,.05,pos.z+(1168-pos.x)*dir.z/dir.x),ground:true}
  }
 }
 if(!hit){
  if(dir.y>.32)return null;
  const d=10/Math.max(.001,Math.hypot(dir.x,dir.z));
  return {point:V(pos.x+d*dir.x,.06,pos.z+d*dir.z),ground:true}
 }
 const point=hit.point,ground=pav.includes(hit.object.material)||point.y<.18&&hit.object!==waterPlane;
 return {point,ground,water:hit.object===waterPlane};
}
// Short, unobstructed trips use the exact picked coordinates. Construct a
// one-metre search grid only when a straight walk would cross an obstacle.
const campusWalk=(()=>{
 const left=70,top=363,right=1226,bottom=1110,W=right-left+1,H=bottom-top+1;
 const point=i=>({x:left+i%W,z:top+Math.floor(i/W)});
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 let walls=null,grid=null;
 function obstacles(){
  if(walls)return;
  walls=blocks.filter(a=>a[1]-a[0]>1||a[3]-a[2]>1);
  for(const [x,z] of treeMarks)walls.push([x-.56,x+.56,z-.56,z+.56]);
  // Conservative strips follow the pond's elliptical edge.
  for(let i=-32;i<32;i++){
   const r=11.1*Math.sqrt(Math.max(0,1-(Math.max(0,Math.abs(i+.5)-.5)/32)**2));
   walls.push([433+i*.4875,433+(i+1)*.4875,733-r,733+r])
  }
 }
 function clear(a,b,pad=.16){
  const dx=b.x-a.x,dz=b.z-a.z,xmin=Math.min(a.x,b.x)-pad,xmax=Math.max(a.x,b.x)+pad;
  const zmin=Math.min(a.z,b.z)-pad,zmax=Math.max(a.z,b.z)+pad;
  for(const box of walls){
   if(xmax<=box[0]||xmin>=box[1]||zmax<=box[2]||zmin>=box[3])continue;
   if(!dx||!dz)return false;
   const x0=(box[0]-pad-a.x)/dx,x1=(box[1]+pad-a.x)/dx;
   const z0=(box[2]-pad-a.z)/dz,z1=(box[3]+pad-a.z)/dz;
   if(Math.max(0,Math.min(x0,x1),Math.min(z0,z1))<=Math.min(1,Math.max(x0,x1),Math.max(z0,z1)))return false
  }
  return true
 }
 function buildGrid(){
  grid=new Uint8Array(W*H);
  for(const b of walls){
   const x0=Math.max(0,Math.ceil(b[0]-left-.32)),x1=Math.min(W-1,Math.floor(b[1]-left+.32));
   const z0=Math.max(0,Math.ceil(b[2]-top-.32)),z1=Math.min(H-1,Math.floor(b[3]-top+.32));
   if(x0<=x1)for(let z=z0;z<=z1;z++)grid.fill(1,z*W+x0,z*W+x1+1)
  }
 }
 function anchor(p){
  const x=Math.round(p.x-left),z=Math.round(p.z-top);
  let best=-1,min=Infinity;
  for(let r=0;r<=4;r++){
   for(let j=Math.max(z-r,0);j<=Math.min(z+r,H-1);j++)for(let i=Math.max(x-r,0);i<=Math.min(x+r,W-1);i++){
    const k=j*W+i;
    if(grid[k])continue;
    const q=point(k),d=dist(p,q);
    if(d<min&&clear(p,q,0)){best=k;min=d}
   }
   if(best!==-1)return best
  }
  return -1
 }
 function around(start,end){
  if(!grid)buildGrid();
  const src=anchor(start),dst=anchor(end);
  if(src<0||dst<0)return null;
  const heap=[],seen=new Map(),goal=point(dst);
  function add(id,g,parent){
   const x=Math.abs(id%W+left-goal.x),z=Math.abs(Math.floor(id/W)+top-goal.z);
   const node={id,g,parent,f:g+Math.max(x,z)+.41421356*Math.min(x,z)};
   seen.set(id,node);
   let i=heap.length;
   while(i>0){const j=(i-1)>>1;if(heap[j].f<=node.f)break;heap[i]=heap[j];i=j}
   heap[i]=node
  }
  function pop(){
   const first=heap[0],last=heap.pop();
   if(heap.length){
    let i=0;
    while(2*i+1<heap.length){
     let j=2*i+1;
     if(j+1<heap.length&&heap[j+1].f<heap[j].f)j++;
     if(heap[j].f>=last.f)break;heap[i]=heap[j];i=j
    }
    heap[i]=last
   }
   return first
  }
  add(src,0,null);
  while(heap.length&&seen.size<55000){
   const n=pop(),k=n.id;
   if(seen.get(k)!==n)continue;
   if(k===dst){
    const nodes=[end];for(let m=n;m;m=m.parent)nodes.push(point(m.id));
    nodes.push(start);nodes.reverse();
    // String-pull over the search result; every returned leg has line of sight.
    const path=[start];
    for(let i=0;i<nodes.length-1;){
     let j=nodes.length-1;
     while(j>i+1&&!clear(nodes[i],nodes[j]))j--;
     if(j===i+1&&!clear(nodes[i],nodes[j],0))return null;
     if(dist(path[path.length-1],nodes[j])>.001)path.push(nodes[j]);
     i=j
    }
    return path
   }
   const x=k%W;
   for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){
    if(!dz&&!dx||x+dx<0||x+dx>=W)continue;
    const id=k+dx+dz*W;
    if(id<0||id>=grid.length||grid[id])continue;
    if(dx&&dz&&(grid[k+dx]||grid[k+dz*W]))continue;
    const g=n.g+(dx&&dz?Math.SQRT2:1);
    if(g+1e-6<(seen.get(id)?.g??Infinity))add(id,g,n)
   }
  }
  return null
 }
 function plan(origin,hit){
  obstacles();
  const start={x:origin.x,z:origin.z},p=hit.point,range=dist(start,p);
  if(range<.12)return null;
  const ux=(p.x-start.x)/range,uz=(p.z-start.z)/range;
  const along=d=>({x:start.x+ux*d,z:start.z+uz*d});
  let len=range;
  if(ux)len=Math.min(len,((ux>0?right:left)-start.x)/ux);
  if(uz)len=Math.min(len,((uz>0?bottom:top)-start.z)/uz);
  if(!hit.ground&&!hit.water)len-=Math.min(len*.45,clamp(1.45+p.y*.72,1.6,9));
  let end=along(len);
  while(len>.1&&!clear(end,end,.18)){len-=.22;end=along(len)}
  if(len<.1)return null;
  if(clear(start,end))return [start,end];
  const path=around(start,end);
  if(path&&path.length>1)return path;
  // If the hit lies in a sealed courtyard, approach only as far as the near wall.
  let lo=0,hi=len;
  for(let j=0;j<17;j++){const mid=(lo+hi)/2;if(clear(start,along(mid),0))lo=mid;else hi=mid}
  return lo>.4?[start,along(lo-.22)]:null
 }
 return {plan}
})();

// A small marker lives in the 3D scene, so it follows the ground as the
// viewer moves and disappears behind walls.
const footmark=(()=>{
 const group=new T.Group();
 for(const [inner,outer,color,opacity] of [[.62,1.06,0x624323,.52],[.72,.96,0xfff2cc,.98],[0,.26,0xffe2a1,.96]]){
  const disc=new T.Mesh(new T.RingGeometry(inner,outer,48),new T.MeshBasicMaterial({color,opacity,depthWrite:false,transparent:true,side:T.DoubleSide}));
  disc.rotation.x=-H;disc.renderOrder=5+group.children.length;group.add(disc)
 }
 group.visible=false;scene.add(group);return group
})();
let walking=null;
function halt(){
 if(!walking)return;
 walking=null;footmark.visible=false;viewChanged=true;
 document.body.classList.remove('onFoot');
}
function startWalk(dir){
 const hit=pickCampus(dir);
 if(!hit)return false;
 const path=campusWalk.plan(camera.position,hit);
 if(!path)return false;
 const lengths=[0];
 for(let i=1;i<path.length;i++)lengths.push(lengths[i-1]+Math.hypot(path[i].x-path[i-1].x,path[i].z-path[i-1].z));
 const total=lengths[lengths.length-1],dest=path[path.length-1],p=camera.position;
 const target=hit.point,height=target.y-1.83;
 const movingYaw=Math.atan2(dest.x-p.x,p.z-dest.z);
 const movingPitch=hit.ground||hit.water?clamp(pitch*.35,-.17,.07):clamp(Math.atan2(height,Math.max(1,total)), -.18,.91);
 const endPitch=hit.ground||hit.water?movingPitch:clamp(Math.atan2(height,Math.hypot(target.x-dest.x,target.z-dest.z)), -.28,1.19);
 free();
 const duration=Math.max(.38,total/clamp(5.45+total*.12,5.6,18.2)+.25);
 walking={path,lengths,total,duration,elapsed:0,last:performance.now(),at:1,yaw,pitch,turn:delta(yaw,movingYaw),movingPitch,endPitch};
 const heightAt=hit.ground&&Math.abs(target.y)<.6?target.y:.1;
 footmark.position.set(dest.x,Math.max(.103,heightAt+.035),dest.z);
 footmark.visible=true;footmark.scale.setScalar(clamp(total*.036,.32,2.4));
 document.body.classList.add('onFoot');viewChanged=true;return true
}
function advanceWalk(now){
 const w=walking;if(!w)return;
 const dt=clamp((now-w.last)*.001,0,.25);w.last=now;
 w.elapsed=Math.min(w.duration,w.elapsed+dt);
 const u=w.elapsed/w.duration,ramp=Math.min(.24,.32/w.duration);
 const ease=t=>t*t*(3-2*t);
 // Integrate a short acceleration and braking phase with constant speed between.
 const rampArea=t=>t*t/(2*ramp*(1-ramp));
 const s=w.total*(u<ramp?rampArea(u):u>1-ramp?1-rampArea(1-u):(u-ramp/2)/(1-ramp));
 while(w.at<w.path.length-1&&s>w.lengths[w.at])w.at++;
 const i=w.at,t=clamp((s-w.lengths[i-1])/(w.lengths[i]-w.lengths[i-1]),0,1);
 const a=w.path[i-1],b=w.path[i],p=camera.position;
 const x=lerp(a.x,b.x,t),z=lerp(a.z,b.z,t);
 if(!pass(x,z)){halt();return}
 p.x=x;p.z=z;
 const turn=ease(Math.min(1,w.elapsed/Math.min(.38,w.duration*.8)));
 const dest=w.path[w.path.length-1];
 const correction=delta(w.yaw+w.turn,Math.atan2(dest.x-x,z-dest.z));
 const blend=ease(clamp((w.total-s)/4,0,1));
 yaw=w.yaw+(w.turn+clamp(correction,-.75,.75)*blend)*turn;
 pitch=lerp(lerp(w.pitch,w.movingPitch,turn),w.endPitch,ease(clamp((u-.35)/.65,0,1)));
 updateWalker(dt);
 const remaining=w.total-s;
 footmark.scale.setScalar(clamp(remaining*.036,.32,2.4)*(1+.07*Math.sin(w.elapsed*6)));
 footmark.visible=remaining>1.05;
 if(u>=1)halt()
}

