// Weathering, brick bonds and cool glazing. World-space sampling keeps details
// consistent when the same stone is laid on walls of different sizes.
function architecturalFinish(mat,ground=false){
 mat.customProgramCacheKey=()=>ground?'paving-v2':'wall-v2';
 mat.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 sitePos,paneCentre; varying vec2 panel;\n'+s.vertexShader;
 s.vertexShader=s.vertexShader.replace('#include <project_vertex>',`
  vec4 wp=vec4(transformed,1.);
  paneCentre=vec3(0.);panel=vec2(0.);
  #ifdef USE_INSTANCING
   paneCentre=(modelMatrix*instanceMatrix[3]).xyz;
   panel=vec2(max(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz)),length(instanceMatrix[1].xyz));
  #endif
  #ifdef USE_INSTANCING
   wp=instanceMatrix*wp;
  #endif
  sitePos=(modelMatrix*wp).xyz;
  #include <project_vertex>
 `);
 s.fragmentShader='varying vec3 sitePos,paneCentre; varying vec2 panel;\nfloat dust(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);} float vein(vec2 p){vec2 b=floor(p);vec2 r=fract(p);r=r*r*(3.-2.*r);return mix(mix(dust(b),dust(b+vec2(1.,0.)),r.x),mix(dust(b+vec2(0.,1.)),dust(b+vec2(1.,1.)),r.x),r.y);}\n'+s.fragmentShader;
 s.uniforms.lightAxis={value:sunVector};
 s.uniforms.eveningAmount=skyU.late;
 s.fragmentShader='uniform vec3 lightAxis;uniform float eveningAmount;\n'+s.fragmentShader;
 if(!ground){
   s.uniforms.bank=skyU.bank;s.uniforms.late=skyU.late;s.uniforms.skyT=skyU.skyT;
   s.fragmentShader='uniform sampler2D bank;uniform float late,skyT;\n'+skyCoordinates+s.fragmentShader;
 }
 const shading=ground?`
  float mottle = .975+.057*sin(sitePos.x*.31+sin(sitePos.z*.37))*sin(sitePos.z*.18);
  vec2 groundSite=sitePos.xz;
  float stony=vein(groundSite*vec2(4.2,2.6))*.64+vein(groundSite*15.1)*.36;
  float pool=vein(groundSite*.174+3.*stony*.039);
  float grad=1.-smoothstep(7.,49.,length(cameraPosition-sitePos));
  float weather=mottle*(.935+pool*.118+grad*.119*(stony-.5));
  diffuseColor.rgb*=mix(1.,weather,mix(.26,1.,eveningAmount));
  if(diffuseColor.g>diffuseColor.r*1.16)diffuseColor.rgb*=.93+.14*vein(groundSite*2.4);
  else{
   diffuseColor.rgb*=mix(vec3(.961,.965,1.004),vec3(1.),eveningAmount);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.77,.85,.89),mix(.12,.72,eveningAmount)*smoothstep(.52,1.,pool));
  }
  // Mown grass picks up softer light at the edges below the avenue.
  vec2 field=abs(groundSite-vec2(778.,926.));
  if(field.x<68.&&field.y<41.5&&diffuseColor.g>diffuseColor.r*1.16){
   float edge=smoothstep(28.,42.,field.y)+smoothstep(55.,69.,field.x);
   float bent=sin(sitePos.z*.6+.11*pool);
   diffuseColor.rgb*=vec3(.90,1.065,.96)*(1.02-.096*edge+.036*bent+.115*(vein(groundSite*.06)-.5));
  }

 `:`
  vec3 al=diffuseColor.rgb;
  vec3 wn=normalize(cross(dFdx(sitePos),dFdy(sitePos)));
  float y=sitePos.y;
  vec2 uvw=vec2(abs(wn.x)>.66?sitePos.z:sitePos.x,y);
  if(abs(wn.y)>.68)uvw=sitePos.xz;
  float d=length(sitePos-cameraPosition);
  float patina=1.-smoothstep(40.,144.,d);
  float st=dust(floor(uvw*65.))-.5;
  float broad=dust(floor(uvw*13.))-.5;
  if(abs(sitePos.x-1141.02)<.018 && abs(sitePos.z-922.)<4.4 && al.r>.24 && y<4.4){
   vec2 q=vec2(922.-sitePos.z,y);
   float m=vein(q*3.1)*.52+vein(q*11.)*.25+vein(q*23.)*.16+vein(q*65.)*.07;
   float saw=m*.36+vein(q*88.)*.021;
   float r=abs(sin(q.x*1.23+q.y*1.34+saw*3.8));
   float lip=abs(q.y-1.74-q.x*.24-saw);
   float shelf=abs(q.x+q.y*.55+.91-saw*.91);
   float crack=min(lip,shelf);
   float a=clamp((q.y-1.77)*1.28+max(0.,abs(q.x-.58)-1.46),0.,1.);
   float streak=(1.-smoothstep(.009,.075,r))*.09;
   float broken=1.-smoothstep(.007,.049,crack);
   diffuseColor.rgb=mix(vec3(.316,.281,.243),vec3(.576,.524,.421),m);
   diffuseColor.rgb*=.77+.43*m+.39*st+.24*broad+streak-.61*broken*(.31+.69*a)+.08*sin(18.*crack)*a;
  }else if(al.r>al.g*2.2 && al.g>al.b*.98 && al.b>.008 && al.r>.09){
   vec2 bond=uvw*vec2(3.88,12.56);
   vec2 footprint=fwidth(bond);
   bond.x+=.5*mod(floor(bond.y),2.);
   float wave=dust(floor(bond));
   vec2 dist=abs(fract(bond)-.5);
   float strength=1.-smoothstep(.19,1.05,footprint.y);
   float seam=max(smoothstep(.456,.5,dist.x),smoothstep(.406,.5,dist.y));
   float mineral=vein(uvw*vec2(.31,.19))-.5;
   float face=vein(uvw*vec2(1.53,1.23))-.5;
   diffuseColor.rgb*=.997+.115*mineral+.049*face+patina*(wave-.5)*.139+strength*st*.09;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.215,.162),.45*strength*seam);
  }else if(al.b>al.r*1.24 && al.g>=al.r && al.b<.8 && abs(wn.y)<.34){
   float refl=.48+.48*smoothstep(.5,28.,y);
   diffuseColor.rgb=al*refl+vec3(.012,.021,.027)*sin(uvw.x*.32+y*.13);
   diffuseColor.rgb+=vec3(.016,.028,.039)*smoothstep(.45,.95,sin(uvw.x*.18+y*.29+sin(y)));
  }else if(al.r>.175&&max(max(al.r,al.b),al.g)-min(min(al.r,al.b),al.g)<.34){
   diffuseColor.rgb*=1.+patina*(.115*st+.05*broad)*mix(.28,1.,late);
   // On light masonry keep a little limestone warmth, without a yellow cast.
   float lime=smoothstep(.20,.51,al.r)*smoothstep(.0,.075,al.r-al.b)*(1.-late);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rrr*vec3(1.,.979,.94),lime*.60);
  }
  diffuseColor.rgb*=.83+.17*smoothstep(.05,1.9,y);
 `;
 s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+shading);
 s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
  ${ground?` 
  // A low sun skims across the texture of the granite, broken up by seams.
  if(diffuseColor.r*1.08>diffuseColor.g){
   vec3 reflected=normalize(reflect(sitePos-cameraPosition,vec3(0.,1.,0.)));
   float sheen=clamp(dot(lightAxis,reflected),0.,1.);
   float warmth=smoothstep(.03,.43,outgoingLight.g+.41*outgoingLight.r);
   float shard=.25+.51*stony+.24*pool;
   outgoingLight+=mix(vec3(1.,.935,.719),vec3(1.,.48,.115),eveningAmount)*
    (pow(sheen,7.)*.169+pow(sheen,24.)*.58)*shard*(.137+.89*warmth);
  }
  `:`
  // Skylight reflected onto the cool stone front of the west gate.
  if(abs(sitePos.x-111.)<1.6&&abs(sitePos.z-676.)<22.2&&al.r>.37&&al.b>.29){
   outgoingLight+=diffuseColor.rgb*vec3(.242,.222,.194)*smoothstep(0.,2.3,y)*(1.-.63*late);
  }
  if(late>.001){
   // Recessed lights wash the calligraphy and the limestone entrance.
   float east=1.-smoothstep(2.65,4.8,abs(sitePos.x-1177.));
   float southPier=abs(sitePos.z-933.5),northPier=abs(sitePos.z-910.5);
   float piers=exp2(-.21*pow(min(southPier,northPier),2.));
   float lane=.26+.74*pow(.5+.5*cos((sitePos.z-922.)*2.524),3.);
   float under=exp2(-abs(y-7.85)*7.)*(1.-smoothstep(8.8,12.75,abs(sitePos.z-922.)));
   float key=east*(piers*(.36+.84*exp2(-abs(y-4.87)*.89))+.55*under*lane);
   float chong=exp2(-.043*abs(sitePos.z-789.)*abs(sitePos.z-789.))*(1.-smoothstep(.01,3.,abs(sitePos.x-971.)));
   key+=chong*(.40+.35*smoothstep(13.,30.,y));
   float monument=1.-smoothstep(1.,4.1,length(sitePos.xz-vec2(433.,733.)));
   float motto=1.-smoothstep(1.33,2.,abs(sitePos.x-1140.));
   key+=.62*motto*(1.-smoothstep(3.2,5.15,abs(sitePos.z-922.)))*(1.-smoothstep(2.5,4.,y));
   if(abs(sitePos.x-1138.86)<1.1&&abs(y-5.13)<.64&&abs(abs(sitePos.z-922.)-5.36)<.98&&al.r>.96&&al.g>.83&&al.b>.59)outgoingLight+=vec3(2.92,1.51,.444)*late;
   key+=monument*(.69-.4*smoothstep(1.,5.,y));
   if(sitePos.x<286.&&sitePos.z<655.&&al.r>al.g*1.86)outgoingLight+=diffuseColor.rgb*vec3(.106,.084,.061)*late;
   outgoingLight+=diffuseColor.rgb*vec3(.77,.439,.174)*key*late;
  }
  if(abs(y-4.22)<.24&&al.r>.96&&al.g>.83&&al.b<.68&&al.b>.51)outgoingLight+=vec3(2.95,1.49,.36)*late;
  if(al.b>al.r*1.23 && al.g>=al.r*1.18 && al.b<.74 && abs(wn.y)<.34 && y>.87){
   vec3 rd=reflect(normalize(sitePos-cameraPosition),wn);
   float facing=1.-clamp(dot(wn,rd),0.,1.);
   vec3 b=cloudAt(rd,skyT);
   vec3 glass=mix(vec3(.106,.287,.494),vec3(.019,.133,.321),smoothstep(.01,.7,rd.y));
   glass=mix(glass,mix(vec3(.484,.254,.107),vec3(.04,.111,.246),smoothstep(.015,.56,rd.y)),late);
   glass=mix(glass,mix(vec3(.83,.97,1.),vec3(1.,.698,.353),late)*(.4+.54*b.g),b.r);
   float trees=vein(rd.xz*14.+.047*sitePos.xz)*.166+vein(rd.xz*44.)*.092;
   glass=mix(mix(vec3(.014,.027,.039),vec3(.047,.098,.109),trees*4.),glass,smoothstep(trees-.14,trees+.025,rd.y));
   float gleam=pow(clamp(dot(rd,lightAxis),.0,1.),18.);
   glass+=vec3(1.,.608,.217)*gleam*(.26+.9*late);
   bool brickZone=sitePos.x<295.&&sitePos.z<650.;
   vec2 windowGrid=uvw*(brickZone?vec2(.361,.274):vec2(.322,.245));
   // Shade one room per inset pane; continuous glazing uses a regular bay pitch.
   vec2 address=vec2(dot(paneCentre.xz,vec2(.71,.92)),paneCentre.y);
   if(panel.x>7.)address.x=floor(windowGrid.x);
   if(panel.y>6.)address.y=floor(windowGrid.y);
   float room=dust(floor(address*1.06)+vec2(11.,3.));
   float blindLight=1.-smoothstep(.042,.086,abs(fract(windowGrid.y)-.78));
   vec3 lit=mix(vec3(1.,.35,.069),vec3(1.,.722,.30),room*room)*(.224+.573*room*room+.152*blindLight);
   float indoor=smoothstep(.4,.99,late)*smoothstep(.606,.78,room)*smoothstep(.35,.88,min(panel.x,panel.y))*(1.-smoothstep(.33,.57,al.b));
   outgoingLight=mix(outgoingLight*.78,glass,.26+.39*facing);
   float windowSize=smoothstep(2.,4.,panel.y);
   outgoingLight+=lit*indoor*(1.-.31*windowSize);
   if(abs(sitePos.x-778.)<12.&&abs(sitePos.z-851.)<5.){
    outgoingLight+=vec3(.246,.129,.044)*late*(y<5.?1.:.69);
   }
   if(brickZone)outgoingLight+=vec3(.149,.053,.003)*late*exp2(-abs(sitePos.y-4.)*.6);
   // A shallow reveal and alternating venetian blinds behind the glass.
   if((sitePos.x<295. && sitePos.z<650.)||(sitePos.x>624. && sitePos.x<696. && abs(sitePos.z-925.5)<37.)){
    float pane=dust(floor(uvw*vec2(.775,.242)));
    float blind=smoothstep(.68,.74,pane)*(1.-smoothstep(.32,.35,fract(y*.244-1.31)));
    outgoingLight*=.835+.26*pane;
    outgoingLight+=vec3(.085,.079,.065)*blind;
   }
  }
  `}
  outgoingLight.rgb=outgoingLight.rgb*vec3(1.002,1.,1.005)+vec3(.001,.0015,.002);
  #include <opaque_fragment>
 `)
 }
}
architecturalFinish(solid);architecturalFinish(twoside);pav.forEach(m=>architecturalFinish(m,true));

