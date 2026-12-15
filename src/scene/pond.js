let surface,reflectTarget,reflectCamera,liquid,waterPlane;
function pool(){
 const k=kit('一勺池'),{ball,cyl:c,beam}=k;
 const X=433,Z=733,rx=15.3,rz=10.7;
 const pt=(a,s=1)=>[X+Math.cos(a)*rx*s,Z+Math.sin(a)*rz*s];
 const water=new T.CircleGeometry(1,88);water.rotateX(-H);water.scale(rx,.4,rz);
 waterPlane=new T.Mesh(water,new T.MeshLambertMaterial({color:'#619c9f'}));waterPlane.position.set(X,.117,Z);waterPlane.name='池水';world.add(waterPlane);
 for(let i=0;i<92;i++){
 let a=TAU*i/92,[x,z]=pt(a,1.025);
 k.box(x,.139,z,1.24,.33,1.02,pick(['#a7a69a','#968e7e','#b2a690','#bcafa0']),Math.atan2(-Math.cos(a)*rz,-Math.sin(a)*rx));
 if(i%3===1)ball(x,.32,z,.91,R(.29,.58),.65,'#817966',0)
 }
 // Water-worn, inscribed stone, rising asymmetrically out of a low bank.
 const rockX=432,rockZ=734;
 function stone(){
 const pts=[],rings=[[0,1.36,.96,0],[.95,.92,.68,-.18],[2.51,1.34,.98,.02],[4.75,1.16,.83,.1],[5.95,.79,.64,.46],[6.84,.35,.28,.88],[7,.15,.21,.88]];
 for(let i=0;i<rings.length;i++){
 let [y,w,d,dx]=rings[i];for(let j=0;j<9;j++){
 let a=TAU*j/9,xx=rockX+Math.cos(a)*w*R(.94,1.07)+dx,zz=rockZ+Math.sin(a)*d;
 pts.push(xx,y+R(-.155,.155),zz);
 }}
 // Interpolate the original silhouette. Keep the forward face clear for the
 // measured cinnabar inscription, with striated granite at the sides.
 for(let i=0;i<18*(rings.length-1);i++)rand();
 const rows=66,cols=63,vertices=[],tints=[],triangles=[];
 const interp=(read,t)=>{
  const i=Math.floor(t),s=t-i,a=read(i-1),b=read(i),c=read(i+1),d=read(i+2);
  return lerp(b,c,s)+.44*s*(1-s)*((2*b-a-c)*(1-s)+(2*c-b-d)*s)
 };
 function sample(t,j,k){
  return interp(v=>interp(u=>pts[3*(clamp(v,0,6)*9+(u+9)%9)+k],j),t)
 }
 const warm=colour('#c3baab'),cool=colour('#999e9c'),moss=colour('#637747');
 for(let i=0;i<=rows;i++)for(let j=0;j<cols;j++){
  const u=9*j/cols,v=6*i/rows;
  const px=sample(v,u,0)-rockX,pz=sample(v,u,2)-rockZ,y=sample(v,u,1);
  const seam=1.43*px+.77*pz-.59*y+.13*Math.sin(5.4*px+2.9*y);
  const fault=Math.cos(6.27*seam+.21*Math.sin(6.8*y+px));
  const ripple=.099*Math.sin(6.2*px+2.75*y)+.049*Math.cos(8.1*pz+2.1*y)+.023*Math.sin(15.5*px+7.4*y);
  const chisel=(.54*px-.84*pz>.54&&y>1.38&&y<4.26)?.23:1;
  const r=(.033*fault+ripple)*chisel;
  const a=TAU*j/cols;
  vertices.push(rockX+px+r*Math.cos(a),y,rockZ+pz+r*Math.sin(a));
  const c=warm.clone().lerp(cool,.48+.4*Math.cos(3.17*px+2.36*pz-.59*y));
  const brightness=.92+.052*fault+.026*Math.sin(36*seam+5.1*y)+.047*Math.sin(13.9*y+12*px);
  const wet=clamp((.71+.17*Math.sin(4.*px+2.*pz)-y)*2.4,0,1);
  c.lerp(moss,.67*wet).multiplyScalar(brightness*(1.-.42*wet));
  tints.push(c.r,c.g,c.b);
  if(i){const m=(i-1)*cols+j,n=(i-1)*cols+(j+1)%cols;triangles.push(m,m+cols,n,n,m+cols,n+cols)}
 }
 const peak=vertices.length/3;vertices.push(rockX+.88,7.13,rockZ);tints.push(warm.r,warm.g,warm.b);
 for(let j=0;j<cols;j++)triangles.push(rows*cols+j,peak,rows*cols+(j+1)%cols);
 const granite=new T.BufferGeometry();
 granite.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 granite.setAttribute('color',new T.Float32BufferAttribute(tints,3));granite.setIndex(triangles);granite.computeVertexNormals();
 const marker=new T.Mesh(granite,twoside);marker.name='一勺池题字石';marker.castShadow=marker.receiveShadow=true;
 k.root.add(marker);
 for(let j=0;j<3;j++)inscribe(k,'一勺池',j,rockX+.712-j*.068,[3.70,2.90,1.94][j],rockZ-1.016,[.615,.265,.644][j],[.14,.63,.63][j],PI*.82,'#ba2c22','#6d201d',.022,0,-.51)
 for(let j=0;j<7;j++)ball(rockX+R(-1.65,1.32),.31,rockZ+R(-.55,.69),R(.41,1.14),R(.27,.62),.83,'#776e61')
 }
 stone();
 function willow(x,z,h) {
 c(x,2.34*h,z,.2*h,.39*h,4.68*h,'#5b4333',9);
 for(let i=0;i<9;i++){
 let a=i*TAU/9,r=R(2.16,3.8)*h,y=R(5.36,7.6)*h,u=x+Math.sin(a)*r,v=z+Math.cos(a)*r;
 beam(x,3*h,z,u,y,v,.14*h,'#5b4835',7);for(let i=0;i<4;i++)spray(u,y,v,6*h,5*h,pick(['#47794b','#659f59','#619b49']),i*.94,R(-.9,.9),R(0,PI));
 for(let j=0;j<11;j++){
 let xx=u+R(-1.35,1.35)*h,zz=v+R(-1.47,1.47)*h,bottom=y-R(2.36,5.18)*h;
 spray(xx,(y+bottom)*.5,zz,.41*h,1.45*(y-bottom),pick(['#4c8f54','#74b865','#9ac456']),N()*PI,.09,.07)
 }}
 }

 willow(421,720,1.13);willow(451,735,.93);willow(415,737,1.11);
 for(let i=0;i<9;i++){
 let x=416+i*8.2;tree(x,703-(i%2)*4,R(1.08,1.35),pick([0,0,2,1,4]),2);bush(x+2,706,1.15)
 }
 for(let i=0;i<8;i++){
 let x=411+i*8.64;tree(x,747+R(-2,1),1.25,pick([0,1,1,2]),2);
 if(i%2===0)bush(x+2,746,1.46,1)
 }
 for(let j=0;j<10;j++){
 let a=PI*.22+j*.189,[x,z]=pt(a,.92);ball(x,.175,z,.74,.33,.52,'#887d72')
 }
 // Preserve the old garden's random stream. The pond plants use their own seed.
 for(let j=0;j<48;j++)rand();
 function wetland(){
  let rng=691;
  const rnd=()=>((rng=Math.imul(1664525,rng)+1013904223|0)>>>0)/4294967296;
  const pickLocal=a=>a[Math.floor(rnd()*a.length)];
  const verts=[],rgb=[],index=[];
  function put(x,y,z,col,f=1){
   const q=colour(col);verts.push(x,y,z);rgb.push(q.r*f,q.g*f,q.b*f);
   return verts.length/3-1
  }
  // Long arching blades at the waterline. Groups are split by open gravel.
  const choices=['#468363','#659450','#519566','#396f59','#84b662','#a8bc69'];
  for(const [start,len,count] of [[.15,.57,28],[1.46,.46,19],[2.16,.4,21],[2.7,.26,15],[3.36,.68,26],[4.49,.13,7],[6.13,.15,11]]){
   for(let j=0;j<count;j++){
    const [x,z]=pt(start+rnd()*len,.94+rnd()*.069),h=.34+rnd()*.45;
    if(j%2===0){
     const [sx,sz]=pt(start+len*j/count,1.057+rnd()*.037);
     for(let r=0;r<4;r++){
      const w=.89+rnd()*1.23;
      spray(sx+rnd()*.8-.4,w*.25,sz+rnd()*.8-.4,w,w*.79,pickLocal(choices),rnd()*PI,rnd()-.5,rnd()*PI)
     }
    }
    for(let i=0;i<9;i++){
     const dir=i*2.4+j,ux=Math.cos(dir),uz=Math.sin(dir);
     const x0=x+ux*.06,z0=z+uz*.06,m=h*(.41+.65*rnd());
     const width=.012+.018*rnd(),span=m*(.19+.8*rnd()),tint=pickLocal(choices);
     const a=put(x0+uz*width,.105,z0-ux*width,tint,.27),d=put(x0-uz*width,.105,z0+ux*width,tint,.4);
     const y=.105+m*.61;
     const b=put(x0+.38*span*ux+uz*width,y,z0+.38*span*uz-ux*width,tint,.91);
     const e=put(x0+.38*span*ux-uz*width,y,z0+.38*span*uz+ux*width,tint,1.06);
     const tip=put(x0+span*ux,.105+m*(1.12-.34*span/m),z0+span*uz,tint,1.45);
     index.push(a,b,d,b,e,d,b,tip,e)
    }
    if(rnd()<.17){
     const y=h+.13,d=.08*rnd()-.04;
     beam(x,.12,z,x+d,y,z,.007,'#729759',4);
     beam(x+d,y,z,x+d*1.2,y+.126,z,.019,'#ac7a46',6)
    }
   }
  }
  function pad(x,z,r){
   const phi=rnd()*TAU,tone=pickLocal(['#54873e','#75a744','#6b9d49','#7ba956','#30705a','#519464']);
   const y=.125+.014*rnd(),hub=put(x,y,z,tone,1.36);
   for(let i=0,last=0;i<=26;i++){
    const a=phi+i*(TAU-.3)/26;
    const rr=r*(1+.054*Math.sin(i*1.55)+.032*rnd());
    const h=y+.024+.018*Math.sin(phi+a*2)+.01*rnd();
    let e=put(x+Math.sin(a)*rr,h,z+Math.cos(a)*rr*.92,tone,i%3===1?1.09:.81);
    if(i)index.push(hub,last,e);
    last=e
   }
  }
  function lily(x,z,r){
   const y=.168;
   for(let layer=0;layer<3;layer++){
    const n=9-layer*2;
    for(let j=0;j<n;j++){
     const a=j*TAU/n+layer*.56,ux=Math.cos(a),uz=Math.sin(a);
     const point=(u,v,h,color)=>put(x+r*(u*ux-v*uz),y+r*h,z+r*(u*uz+v*ux),color);
     const w=1-layer*.235,H=.45+layer*.24+rnd()*.125;
     const base=point(.08,0,0,'#f3ad92'),left=point(w*.57,-w*.231,H*.47,'#fff3e8'),right=point(w*.57,w*.231,H*.47,'#fff0ef');
     const center=point(w*.59,0,H*.26,'#ffddd1'),tip=point(w,0,H,layer===0?'#ff92ae':'#ffb8cb');
     index.push(base,center,left,base,right,center,center,tip,left,center,right,tip)
    }
   }
   c(x,y+.029,z,r*.173,r*.26,.053,'#ffbf54',8);
  }
  for(const [x,z,num,scale] of [[440.56,725.37,9,1.02],[443.42,731.1,6,.89],[426,741.12,7,1.12],[421,731.8,8,.95],[431.5,723.9,7,.93],[438.8,740,4,.85],[446.6,734.2,5,.8]]){
   for(let i=0;i<num;i++){
    const a=i*2.4+z,r=scale*(.24+.35*Math.sqrt(i));
    pad(x+r*Math.cos(a),z+r*Math.sin(a),(.16+.13*rnd())*scale)
   }
   lily(x,z,.155*scale)
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.setIndex(index);geo.computeVertexNormals();
  const edge=new T.Mesh(geo,twoside);edge.name='水岸菖蒲与睡莲';edge.receiveShadow=true;edge.castShadow=true;k.root.add(edge)
 }
 wetland();
 patch(433,733,38,28,3,.032);patch(445,771,66,20,1,.042);
 path(452,733,449,673,3.3,4,.048);path(420,718,470,718,4.1,3,.049);
 path(410,671,448,671,4.3,3,.042);path(458,753,458,706,4,4,.034);
 path(443,667,486,710,5.7,3,.042);
 for(let s of [-1,1]){for(let j=0;j<3;j++){tree(444+s*30,773+j*10,1.18,j%2?1:2,1);if(j%2===0)lamp(444+s*26,773+j*8)}
 bikes(444+s*21,772,6,H)}
 for(let j=0;j<5;j++)person(444+R(-21,21),R(765,779),R(0,6.28));
 for(let j=0;j<6;j++)tree(436+j*9.1,664,R(.96,1.31),j%2?0:1,1);
 person(428,718,-1.4,'read');seat(431,717);seat(456,726,-H);
 k.finish();
 surface=new T.Mesh(water,new T.ShaderMaterial({
 uniforms:{reflection:{value:null},time:{value:0},project:{value:new T.Matrix4()},blend:{value:0},sunDir:{value:sunVector},late:skyU.late},
 vertexShader:'varying vec4 pr; varying vec3 wp; uniform mat4 project; void main(){vec4 world=modelMatrix*vec4(position,1.);wp=world.xyz;pr=project*world;gl_Position=projectionMatrix*viewMatrix*world;}',
 fragmentShader:`varying vec4 pr; varying vec3 wp;
 uniform sampler2D reflection;
 uniform float time,blend,late;
 uniform vec3 sunDir;
 // A falling petal sends a pair of narrowing light rings over the reflection.
 float rings(vec2 d,float t){
   float r=length(d),f=fract(t/6.7),z=(r-2.05*f);
   float k=smoothstep(.0,.055,f)*(1.-smoothstep(.27,1.,f));
   float w=.022+min(.07,fwidth(r)*.43);
   return k*((1.-smoothstep(.0,w,abs(z)))+.46*(1.-smoothstep(.0,w,abs(z+.152))));
 }
 void main(){
   vec2 p=wp.xz-vec2(433.,733.),uv=pr.xy/pr.w*.5+.5;
   vec3 eye=normalize(cameraPosition-wp);
   float shore=smoothstep(.82,1.,length(p/vec2(15.3,10.7)));
   float t=time*.82;
   // Crossed soft gusts, narrow wavelets and irregular gaps of still water.
   float a=sin(dot(p,vec2(2.23,1.69))+1.16*t+sin(.78*p.y));
   float b=sin(dot(p,vec2(-3.17,5.62))-1.82*t+a*.96);
   float c=sin(dot(p,vec2(7.44,12.83))+1.51*t+b*1.83+a);
   float d=sin(dot(p,vec2(-11.7,18.27))-2.65*t+c+b*1.34);
   float gust=.66+.26*sin(1.37*p.x+.57*t+.76*sin(1.57*p.y))+.08*cos(p.y*3.2-t*.9);
   float ring=rings(p-vec2(5.13,-4.94),time+1.5)+rings(p-vec2(2.35,1.48),time+4.47)+rings(p-vec2(-5.11,-1.12),time+.43);
   vec2 slope=vec2(.32*a-.22*b+.31*c+.21*d,.33*a+.41*b+.25*c-.24*d)*gust;
   float depth=smoothstep(.018,.215,eye.y);
   vec2 shift=vec2(.0032,.0064)*(slope+ring*.8)*(.45+.55*depth);
   vec3 mirror=texture2D(reflection,clamp(uv+shift,.001,.999)).rgb;
   float sky=clamp(1.-eye.y,0.,1.);
   float fresnel=clamp(.29+.68*sky*sky,.0,.90);
   float swell=.5+.34*a+.16*b;
   vec3 jade=mix(vec3(.007,.124,.132),vec3(.040,.266,.203),swell);
   vec3 ink=mix(vec3(.009,.034,.095),vec3(.023,.092,.160),swell);
   vec3 lake=mix(jade,ink,late);
   vec3 tint=mirror*mix(vec3(.86,1.,1.012),vec3(.87,.94,1.04),late)
           +mix(vec3(0.,.016,.018),vec3(.002,.009,.028),late);
   vec3 col=mix(lake,tint,fresnel*blend);
   col*=1.-.31*shore;
   // Crests crossing the light axis. Attenuate subpixel wavelets on the far
   // bank so that the inscription and its inverted reflection stay legible.
   vec2 axis=sunDir.xz*inversesqrt(dot(sunDir.xz,sunDir.xz)+.0001);
   float reach=dot(-eye.xz,axis);
   float side=dot(eye.xz,vec2(-axis.y,axis.x))+.061*slope.y;
   float rise=eye.y-sunDir.y+.075*slope.x;
   float streak=dot(p,axis)*24.+2.1*t+1.3*b+.71*c+.6*d;
   float span=fwidth(streak);
   float band=sin(streak);
   float crest=smoothstep(.55,.98,band+.23*c+.17*d)*(1.-smoothstep(1.2,3.7,span));
   float fleck=crest*smoothstep(.02,.84,slope.y+.3*a+.26*d);
   float path=exp2(-144.*side*side-23.*rise*rise)*smoothstep(.69,.97,reach);
   vec3 gleam=vec3(.72,.93,1.)*(.51*fleck*fleck+.026*crest);
   vec3 gold=vec3(1.,.492,.119)*path*(.069+.21*crest+1.51*fleck+.16*smoothstep(.38,.83,slope.y))
            +vec3(1.,.80,.46)*path*fleck*fleck*.93;
   col+=mix(gleam,gold,late)*blend*(1.-.77*shore);
   col+=mix(vec3(.124,.176,.192),vec3(.127,.107,.083),late)*ring;
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
 }`
 }));
 surface.position.copy(waterPlane.position);waterPlane.visible=false;scene.add(surface);
 reflectCamera=camera.clone();reflectTarget=new T.WebGLRenderTarget(lite?512:832,lite?320:512);
 liquid=surface.material.uniforms;liquid.reflection.value=reflectTarget.texture
}
let waterUpdate=-1,waterPose=V(),waterRotation=new T.Quaternion(),waterFov=0,waterAspect=0,waterLight=V();
function reflect(t){
 liquid.time.value=t;
 const distance=Math.hypot(camera.position.x-433,camera.position.z-733);
 if(distance>60||camera.position.y>55){liquid.blend.value=0;waterUpdate=-1;return}
 liquid.blend.value=1-clamp((distance-48)/12,0,1);
 const rot=waterRotation.angleTo(camera.quaternion),moved=waterPose.distanceTo(camera.position);
 if(waterUpdate>=0&&waterFov===camera.fov&&waterAspect===camera.aspect&&waterLight.distanceToSquared(sunVector)<.000001
    &&t>=waterUpdate&&((t-waterUpdate<.28&&moved<.001&&rot<.0005)||(t-waterUpdate<.05&&rot<.028&&moved<.45)))return;
 waterUpdate=t;waterPose.copy(camera.position);waterRotation.copy(camera.quaternion);waterFov=camera.fov;waterAspect=camera.aspect;waterLight.copy(sunVector);
 const rc=reflectCamera;rc.copy(camera);rc.position.y=.234-camera.position.y;
 const dir=camera.getWorldDirection(V());dir.y*=-1;rc.up.copy(V(0,1,0).applyQuaternion(camera.quaternion));rc.up.y*=-1;
 rc.lookAt(rc.position.clone().add(dir));rc.updateMatrixWorld();
 liquid.project.value.multiplyMatrices(rc.projectionMatrix,rc.matrixWorldInverse);
 const clip=new T.Plane(V(0,1,0),-.095).applyMatrix4(rc.matrixWorldInverse);
 const ob=new T.Vector4(...clip.normal.toArray(),clip.constant),e=rc.projectionMatrix.elements;
 const q=new T.Vector4((Math.sign(ob.x)+e[8])/e[0],(Math.sign(ob.y)+e[9])/e[5],-1,(1+e[10])/e[14]);
 ob.multiplyScalar(2/ob.dot(q));e[2]=ob.x;e[6]=ob.y;e[10]=ob.z+1;e[14]=ob.w;
 const target=renderer.getRenderTarget();
 surface.visible=false;
 try{renderer.setRenderTarget(reflectTarget);renderer.render(scene,rc)}
 finally{renderer.setRenderTarget(target);surface.visible=true}
}

