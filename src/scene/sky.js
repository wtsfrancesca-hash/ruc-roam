// In plan view, isolate the campus on a fine cartographic grid.
const atlasPlate=(()=>{
 const c=document.createElement('canvas');c.width=c.height=512;
 const g=c.getContext('2d');
 g.fillStyle='#ded9c8';g.fillRect(0,0,512,512);
 for(let i=0;i<512;i+=64){g.fillStyle=i===0?'#b7ac9650':'#b7ac9630';g.fillRect(i,0,1,512);g.fillRect(0,i,512,1)}
 g.fillStyle='#b0a58f';g.fillRect(249,255,15,2);g.fillRect(255,249,2,15);
 const tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(48,48);tex.colorSpace=T.SRGBColorSpace;
 const plane=new T.Mesh(new T.PlaneGeometry(9600,9600),new T.MeshBasicMaterial({map:tex,fog:false}));
 plane.position.set(640,-.079,740);plane.rotation.x=-Math.PI/2;scene.add(plane);plane.visible=false;return plane
})();

// The sky uses one periodic, hemispherical map of cloud density and scattered light.
// It is relit for both times of day and shared by the lake and architectural glazing.
const cloudFilm=new Image();
const cloudMap=new T.Texture(cloudFilm);
cloudMap.wrapS=T.RepeatWrapping;cloudMap.anisotropy=4;
cloudFilm.onload=()=>{cloudMap.needsUpdate=true};
cloudFilm.src='sky.webp';
const cloudReady=cloudFilm.decode().then(()=>{cloudMap.needsUpdate=true;return true}).catch(()=>false);
const skyU={top:{value:new T.Color()},edge:{value:new T.Color()},dir:{value:sunVector},late:{value:0},bank:{value:cloudMap},skyT:{value:0}};
const skyCoordinates=`
vec3 cloudAt(vec3 d, float time){
 float az=atan(-d.z,-d.x)*.159154943+.5;
 float alt=asin(clamp(d.y,0.,1.))*.63661977;
 vec2 coordC=vec2(az+time+.062+.042*min(0.,d.z),min(alt*1.24*mix(1.55,1.,late),.997));
 vec2 dx=dFdx(coordC),dy=dFdy(coordC);
 dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);
 vec3 bankLight=textureGrad(bank,coordC,dx,dy).rgb*(1.-smoothstep(.78,.999,alt));
 // Trim only the diffuse edges on the clear day; leave a bank of cumuli low on the horizon.
 float clearCover=smoothstep(.182,.865,bankLight.r)*(1.-smoothstep(.454,.53,alt));
 bankLight.r=mix(clearCover,bankLight.r,late);
 return bankLight;
}
`;
const sky=new T.Mesh(new T.SphereGeometry(1550,36,24),new T.ShaderMaterial({
 side:T.BackSide,uniforms:skyU,depthWrite:false,
 vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 v; uniform vec3 top,edge,dir;uniform float late,skyT; uniform sampler2D bank;
 ${skyCoordinates}
 float h8(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float n8(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h8(i),h8(i+vec2(1,0)),f.x),mix(h8(i+vec2(0,1)),h8(i+vec2(1)),f.x),f.y);}
 float lace(vec2 p){
  mat2 m=mat2(1.72,1.18,-1.18,1.72);float f=0.,a=.53;
  for(int j=0;j<5;j++){f+=a*n8(p);p=m*p+vec2(3.1,2.17);a*=.50;}
  return f;
 }
 void main(){
  vec3 d=normalize(v);
  float y=max(d.y,0.),s=max(dot(normalize(dir),d),0.);
  float nearSun=pow(s,5.),west=max(0.,dot(normalize(d.xz+.00001),normalize(dir.xz)));
  float azimuth=pow(west,3.2);
  // Clear spring air: a cyan horizon, then a denser blue overhead.
  vec3 morning=mix(edge,vec3(.071,.522,1.116),smoothstep(-.1,.353,y));
  morning=mix(morning,top,1.-exp(-3.06*max(y-.239,0.)));
  morning+=vec3(.086,.092,.070)*pow(s,13.);
  // Sunset has a warm horizon all the way around the campus, with the
  // brighter amber part in the west and a blue shadow opposite the sun.
  vec3 twilight=mix(vec3(1.,.449,.178),vec3(1.9,.811,.162),azimuth);
  twilight=mix(twilight,mix(vec3(.77,.348,.177),vec3(1.45,.545,.103),azimuth),smoothstep(0.,.18,y));
  twilight=mix(twilight,vec3(.096,.211,.366),smoothstep(.106,.46+.18*azimuth,y));
  twilight=mix(twilight,vec3(.012,.056,.177),smoothstep(.296,.677+.16*azimuth,y));
  twilight=mix(twilight,vec3(.005,.013,.063),smoothstep(.635,.996,y));
  twilight+=vec3(.92,.362,.062)*pow(s,13.);
  vec3 c=mix(morning,twilight,late);
  // Wisps of high wind visible between the sunlit cumulus towers.
  vec2 p=d.xz/(.14+y)*vec2(1.48,3.44)+vec2(skyT*12.,1.8);
  p.y+=.65*sin(.89*p.x)+.3*n8(p*.83);
  float f=lace(p);
  float veil=smoothstep(.505,.80,f)*smoothstep(.04,.24,y)*(1.-smoothstep(.64,1.,y));
  c=mix(c,mix(vec3(1.,1.06,1.131),mix(vec3(1.32,.515,.159),vec3(.325,.361,.544),smoothstep(.35,.81,y)),late),veil*.48*late);
  vec3 b=cloudAt(d,skyT);
  float l=clamp(.97*b.g+.09*b.b,0.,1.);
  vec3 ice=mix(vec3(.324,.549,.809),vec3(.821,.926,1.126),smoothstep(.06,.72,l));
  ice=mix(ice,vec3(1.35,1.34,1.30),smoothstep(.47,.98,l));
  float high=smoothstep(.115,.63,y);
  vec3 smoke=mix(vec3(.238,.153,.123),vec3(.031,.079,.198),high);
  vec3 copper=mix(vec3(1.37,.416,.061),vec3(.996,.264,.068),high);
  vec3 fire=mix(smoke,copper,smoothstep(.12,.81,l+.05*west-.12*high));
  fire+=vec3(1.52,.79,.183)*pow(l,3.)*(.54+nearSun*.74);
  fire+=vec3(.524,.214,.033)*nearSun*(1.-b.r*.6);
  vec3 rim=mix(vec3(.519,.538,.546),vec3(2.1,1.07,.328),late)*b.b;
  float amount=smoothstep(.016,.126,y)*clamp(b.r,0.,1.);
  c=mix(c,mix(ice,fire,late)+rim,amount*(.97-.33*late*pow(s,20.)));
  // A second, broken layer catches the last sunlight above the large clouds.
  float tail=lace(p*vec2(1.47,3.65)+vec2(f*2.04,.84));
  float layer=smoothstep(.55,.793,tail+.13*(f-.4))*late*smoothstep(.038,.24,y)*(1.-smoothstep(.49,.81,y))*(1.-.69*amount);
  vec3 ribbon=mix(vec3(2.,.956,.29),vec3(.46,.21,.125),smoothstep(.47,.757,tail));
  c=mix(c,ribbon,layer*.68);
  float disc=smoothstep(.99956,.99974,s);
  c+=mix(vec3(1.,.952,.76),vec3(1.,.673,.23),late)*
    (mix(.03,.255,late)*pow(s,9.)+pow(s,131.)*.74+pow(s,1002.)*1.68+disc*6.1)*(1.-amount*.55);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }
`
}));sky.renderOrder=-50;scene.add(sky);
// Silhouettes sit in world space and bank around the tall rooflines.
const swifts=(()=>{
 const g=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(3*3*8*6),3);
 g.setAttribute('position',pos);const m=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide,color:0x2d4158,fog:false}));
 m.frustumCulled=false;scene.add(m);
 return t=>{
  m.visible=camera.position.y<43;
  if(!m.visible)return;
  let j=0;
  for(let i=0;i<6;i++){
   let a=-.59+t*.038+i*.048+Math.sin(i*2.2)*.042;
   let x=camera.position.x-78*Math.cos(a),y=camera.position.y+28.8+i*.42+Math.sin(t*.45+i*3.66)*2.3,z=camera.position.z+78*Math.sin(a);
   const slope=Math.sin(t*12+i*1.57)*(.21+.78*Math.max(0,Math.cos(t*1.46+i*.98)))+.16;
   const p=(r,h,u)=>pos.setXYZ(j++,x+r*Math.cos(a)+Math.sin(a)*u,y+h,z-r*Math.sin(a)+Math.cos(a)*u);
   for(let s of [-1,1]){
    const h=slope*.37+s*.079;
    p(0,0,-.085);p(.39*s,h,.024);p(0,0,.194);
    p(.39*s,h,.024);p(0,0,.194);p(.439*s,h+.015,.167);
    p(.39*s,h,.024);p(.439*s,h+.015,.167);p(.94*s,h*2.1-.12,-.236);
    p(.036*s,.0,-.312);p(-.073*s,.009,.107);p(.071*s,.009,.105)
   }
  }
  pos.needsUpdate=true
 }
})();
let period=0;
function daylight(n){
 period=+(n>.5);
 sun.shadow.normalBias=lerp(lite?.107:.058,.027,n);
 sun.shadow.bias=lerp(lite?-.000225:-.000149,-.000112,n);
 const controls=$('ui');
 if(controls)controls.style.setProperty('--dusk',String(n));
 const tint=(out,a,b)=>out.set(a).lerp(colour(b),n);
 // Keep the sun on one trajectory irrespective of the current landmark.
 const az=lerp(.729,2.937,n),alt=lerp(.823,.325,n);
 sunVector.set(Math.cos(az)*Math.cos(alt),Math.sin(alt),Math.sin(az)*Math.cos(alt));
 tint(sun.color,'#fffaf0','#ffac56');sun.intensity=lerp(4.69,3.66,n);
 tint(hemi.color,'#b3dcff','#92bafb');tint(hemi.groundColor,'#e7efff','#c4885c');hemi.intensity=lerp(1.335,.87,n);
 skyU.top.value.set('#064fbf');skyU.edge.value.set('#ace4ff');skyU.late.value=n;
 tint(scene.fog.color,'#a5ddff','#e1975a');prevSpan=-1
}
const leaves=new T.InstancedMesh(new T.OctahedronGeometry(.016),new T.MeshBasicMaterial({side:T.DoubleSide}),64);
const leafPositions=Array.from({length:64},(_,i)=>{leaves.setColorAt(i,colour(pick(['#c8eb75','#ffffdc','#fcf2c2','#dcf7ab'])));return [R(-15,15),R(0,14),R(-15,15),R(.3,1)]});
leaves.frustumCulled=false;scene.add(leaves);
const lm=new T.Object3D();
function fall(t){
 leaves.visible=camera.position.y<9&&camera.position.x>275;
 if(!leaves.visible)return;
 leaves.position.set(Math.round(camera.position.x/7)*7,0,Math.round(camera.position.z/7)*7);
 leafPositions.forEach(([x,y,z,r],i)=>{lm.position.set(x+1.7*Math.sin(t*r*.6+y),14-((y+t*r*.39)%14),z+.85*Math.sin(t*r+x));lm.rotation.set(t*r,x,t*r*2.4);lm.scale.set(r*1.4,.11,r*.62);lm.updateMatrix();leaves.setMatrixAt(i,lm.matrix)});
 leaves.instanceMatrix.needsUpdate=true
}
function build(){
 daylight(0);campus();eastGarden();campusGround();field();mingGarden();pool();finishTerrain();optimize();campusLife()
}
function draw(t){
 const airHeight=camera.position.y>65;
 atlasPlate.visible=airHeight;cityBlocks.root.visible=!airHeight;
 scene.fog.density=airHeight?.00019:lerp(.00108,.00241,skyU.late.value);
 skyU.skyT.value=.032*Math.sin(t*.0076);
 studentTime(t);swifts(t);cull();sky.position.copy(camera.position);shadows(airHeight?515:camera.position.x<265?124:78);fall(t);blossomBreeze(t);lampLight();reflect(t);printFrame()
}

