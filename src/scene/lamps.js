// The lamp housings already have emissive glass. Share one soft pool map
// across the campus paving so that the paving's texture shows through.
const lampSpots=[];
let lampMist;
function lampLight(){
 if(!lampSpots.length)return;
 if(!lampMist){
  const W=1800,H=1152,grid=new Uint8Array(W*H);
  const centers=new Float32Array(lampSpots.length*3);
  lampSpots.forEach(([x,z],i)=>{
   centers.set([x,4.227,z],i*3);
   const a=(x-64)*1.5-.5,b=(z-320)*1.5-.5;
   for(let v=Math.max(0,Math.ceil(b-14));v<=Math.min(H-1,b+14);v++)
   for(let u=Math.max(0,Math.ceil(a-14));u<=Math.min(W-1,a+14);u++){
    const d2=((u-a)**2+(v-b)**2)/2.25;
    const light=Math.max(0,1-d2/81)**2/Math.pow(1+d2/15.5,1.5);
    const j=v*W+u;
    grid[j]=Math.min(255,grid[j]+Math.round(light*255));
   }
  });
  const pools=new T.DataTexture(grid,W,H,T.RedFormat);
  pools.magFilter=T.LinearFilter;pools.minFilter=T.LinearMipmapLinearFilter;
  pools.generateMipmaps=true;pools.needsUpdate=true;
  for(const mat of pav){
   const finish=mat.onBeforeCompile,program=mat.customProgramCacheKey();
   mat.customProgramCacheKey=()=>program+'-lamps';
   mat.onBeforeCompile=(s,r)=>{
    finish.call(mat,s,r);
    s.uniforms.lampPools={value:pools};s.uniforms.lampDusk=skyU.late;
    s.fragmentShader='uniform sampler2D lampPools;uniform float lampDusk;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      if(lampDusk>.01){
       vec2 lampUV=(sitePos.xz-vec2(64.,320.))/vec2(1200.,768.);
       float flux=texture2D(lampPools,lampUV).r*smoothstep(.18,.91,lampDusk);
       outgoingLight+=diffuseColor.rgb*vec3(.335,.147,.039)*flux;
      }
      #include <opaque_fragment>
    `);
   };
   mat.needsUpdate=true;
  }
  // One billboard batch at the lamps' true positions, also seen in the
  // pond's reflection camera. Depth testing hides it behind walls and trees.
  const geo=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(2,2));
  geo.instanceCount=lampSpots.length;
  geo.setAttribute('lanternCenter',new T.InstancedBufferAttribute(centers,3));
  const mat=new T.ShaderMaterial({
   uniforms:{dusk:skyU.late},transparent:true,depthWrite:false,depthTest:true,
   blending:T.AdditiveBlending,
   vertexShader:`
    attribute vec3 lanternCenter;
    varying vec2 radial;varying float falloff;
    void main(){
     vec4 p=viewMatrix*vec4(lanternCenter,1.);
     float d=length(p.xyz);
     falloff=smoothstep(.7,3.,d)*(1.-smoothstep(76.,182.,d));
     float extent=1.69+min(.98,d*.008);
     radial=position.xy;
     p.xy+=radial*extent;
     gl_Position=projectionMatrix*p;
    }
   `,
   fragmentShader:`
    varying vec2 radial;varying float falloff;
    uniform float dusk;
    void main(){
     float rr=dot(radial,radial);
     float haze=.45*exp(-rr*38.)+.111*exp(-rr*5.4);
     float alpha=haze*falloff*smoothstep(.16,.88,dusk);
     gl_FragColor=vec4(vec3(1.,.452,.122),alpha);
     #include <colorspace_fragment>
    }
   `
  });
  lampMist=new T.Mesh(geo,mat);
  lampMist.name='路灯 · 暮色';lampMist.frustumCulled=false;lampMist.renderOrder=2;
  scene.add(lampMist);
 }
 lampMist.visible=skyU.late.value>.16&&camera.position.y<65;
}

