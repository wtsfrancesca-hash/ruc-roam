// Render the geometry once. The optical pass uses the depth buffer to shade
// contacting surfaces and a small, separate buffer to scatter bright light.
const printFrame=lite?()=>renderer.render(scene,camera):(()=>{
 const gl=renderer.getContext(),floating=!!gl.getExtension('EXT_color_buffer_float');
 const hdr=floating?T.HalfFloatType:T.UnsignedByteType;
 const multisample=gl.getInternalformatParameter(gl.RENDERBUFFER,floating?gl.RGBA16F:gl.RGBA8,gl.SAMPLES);
 const count=Array.from(multisample||[]).find(n=>n<=4)||0;
 const frame=new T.WebGLRenderTarget(4,4,{type:hdr,samples:count,depthTexture:new T.DepthTexture(4,4,T.UnsignedIntType)});
 const lightBox=new T.WebGLRenderTarget(2,2,{type:hdr,depthBuffer:false});
 const ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const imagePlane=new T.PlaneGeometry(2,2);
 const vShader='varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const pass=(uniforms,frag)=>{const s=new T.Scene(),mat=new T.ShaderMaterial({uniforms,vertexShader:vShader,fragmentShader:frag,depthTest:false,depthWrite:false});
 const plane=new T.Mesh(imagePlane,mat);plane.frustumCulled=false;s.add(plane);return s};
 const px=new T.Vector2(),size=new T.Vector2(),clip=new T.Vector2();
 const source=new T.Vector3(),toward=new T.Vector3();
 const uniforms={solar:{value:source},px:{value:px},clip:{value:clip},photo:{value:frame.texture},blur:{value:lightBox.texture},distances:{value:frame.depthTexture},late:skyU.late};
 const gather=pass(uniforms,`
  varying vec2 coord;uniform sampler2D photo,distances;uniform vec2 px;uniform vec3 solar;uniform float late;
  vec3 light(vec2 p){vec3 c=texture2D(photo,p).rgb;float m=dot(c,vec3(.262,.647,.091));return min(vec3(3.15),c)*smoothstep(.24,1.08,m);}
  void main(){vec3 l=light(coord)*2.;
   for(int i=0;i<8;i++){float a=float(i)*.78539816;l+=light(coord+vec2(cos(a),sin(a))*px*2.5);}
   // Sample the visibility of the low sun through real gaps in the tree canopy.
   float fan=0.;
   if(solar.z>0.&&late>.005){
    vec2 ray=solar.xy-coord;
    float d=length(ray*vec2(px.y/px.x,1.));
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    for(int j=0;j<16;j++){
     float u=(float(j)+jitter)*.0625;
     vec2 at=coord+ray*u;
     float z=texture2D(distances,at).x;
     fan+=smoothstep(.99935,.999965,z)*(.34+.66*u);
    }
    fan=clamp(fan*.093*exp(-d*4.4)*solar.z,0.,1.);
   }
   gl_FragColor=vec4(.1*l,fan);
  }`);
 const grade=pass(uniforms,`
  varying vec2 coord; uniform sampler2D photo,blur,distances;uniform vec2 px,clip;uniform float late;
  float depth8(vec2 uv){return clip.x/(1.-texture2D(distances,uv).r*(1.-clip.x/clip.y));}
  float speck(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
  float shade(vec2 o,float z){
    vec2 ds=vec2(depth8(coord+o),depth8(coord-o))/z;
    vec2 near=1.-ds;
    float oc=max(near.x,near.y);
    float corner=clamp((near.x+near.y)*68.-.045,0.,1.);
    return smoothstep(.001,.024,oc)*(1.-smoothstep(.065,.36,oc))*corner;
  }
  void main(){
    vec3 c=texture2D(photo,coord).rgb;
    vec4 lightSum=texture2D(blur,coord)*2.;
    vec2 stepUV=px*clamp(1./(px.y*810.),.75,2.);
    float z=depth8(coord),occ=0.;
    for(int i=0;i<6;i++){
     float a=2.399963*float(i);vec2 unit=vec2(cos(a),sin(a));
     lightSum+=texture2D(blur,coord+unit*stepUV*(5.+float(i)*3.35));
     if(z<173.)occ+=shade(unit*stepUV*(1.25+float(i)*1.45),z);
    }
    vec3 glow=lightSum.rgb*.125;
    c*=1.-mix(.051,.086,late)*occ;
    float l=dot(c,vec3(.222,.707,.071));
    vec3 shadows=mix(vec3(.861,.978,1.128),vec3(.751,.883,1.22),late);
    float shadow=1.-smoothstep(.019,.369,l);
    c=mix(vec3(l),c,mix(1.049,1.063,late));
    c*=mix(vec3(1.019,1.016,1.014),vec3(1.096,1.014,1.),late);
    c=c*mix(vec3(1.),shadows,shadow)+vec3(.0018,.0038,.0062)*shadow;
    c+=glow*mix(.015,.157,late)*mix(vec3(1.,.996,.958),vec3(1.,.799,.554),late);
    float shaft=lightSum.a*.125;
    c+=vec3(1.,.47,.108)*late*shaft*(.17+.29*shadow);
    c=max(vec3(0.),c-.003);
    // Gentle film shoulder. Keep bright gold and blue skies separated.
    vec3 shoulder=max(c-.574,vec3(0.));
    vec3 sunset=min(c,vec3(.574))+.443*(1.-exp(-shoulder*2.22));
    vec3 daylight=min(c,vec3(.683))+.33*(1.-exp(-max(c-.683,vec3(0.))*3.08));
    c=mix(daylight,sunset,late);
    vec2 q=coord*2.-1.;
    c*=1.-mix(.005,.071,late)*dot(q,q);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(speck(gl_FragCoord.xy)-.5)*mix(.0029,.006,late);
  }`);
 return function(){
  camera.updateMatrixWorld();
  const alignment=camera.getWorldDirection(toward).dot(sunVector);
  source.copy(camera.position).addScaledVector(sunVector,1024).project(camera);
  source.set(source.x*.5+.5,source.y*.5+.5,clamp((alignment-.64)*3.2,0,1)*clamp((1.22-Math.max(Math.abs(source.x),Math.abs(source.y)))*4.6,0,1));
  const dest=renderer.getRenderTarget();
  renderer.getDrawingBufferSize(size);
  if(size.x!==frame.width||size.y!==frame.height){
   frame.setSize(size.x,size.y);lightBox.setSize(Math.max(1,Math.ceil(size.x/5)),Math.max(1,Math.ceil(size.y/5)));
   px.set(1/size.x,1/size.y)
  }
  clip.set(camera.near,camera.far);
  renderer.setRenderTarget(frame);renderer.render(scene,camera);
  renderer.setRenderTarget(lightBox);renderer.render(gather,ortho);
  renderer.setRenderTarget(dest);renderer.render(grade,ortho)
 }
})();

