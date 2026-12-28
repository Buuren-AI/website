/* Licht en materiaal. Alles wordt gerekend in lineair licht: zonlicht met schaduw, de lucht die weerspiegelt in lak en glas,
   nevel in de verte en een filmische belichting. Zo oogt het beeld glad en echt in plaats van getekend. */
import * as T from 'three';
T.ColorManagement.enabled = false;

export const lin = h => new T.Color(h).convertSRGBToLinear();
const v3 = () => ({ value: new T.Color() }), n1 = (value = 0) => ({ value });
export const U = {
  uTime: n1(), uExp: n1(1), uRaw: n1(), uClip: n1(),
  uTop: v3(), uMid: v3(), uHor: v3(), uSun: v3(), uSunDir: { value: new T.Vector3(1, .2, 0) }, uSunR: n1(.05), uGlow: n1(1),
  uKey: v3(), uKeyDir: { value: new T.Vector3(0, 1, 0) }, uAmb: n1(1), uFog: n1(.004), uNight: n1(), uCloud: n1(), uMap: n1(),
  uDeep: v3(), uTint: v3(),
  /* de scan van de AI: midden x, z, straal en sterkte */
  uScan: { value: new T.Vector4() }, uScanC: { value: lin('#8fd8ff') }
};

export const GLSL = /* glsl */`
uniform float uTime,uExp,uRaw,uClip,uSunR,uGlow,uAmb,uFog,uNight,uCloud,uMap;
uniform vec3 uTop,uMid,uHor,uSun,uSunDir,uKey,uKeyDir,uDeep,uTint,uScanC;uniform vec4 uScan;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
/* een verloop heeft op een scherm te weinig tinten; een verschuiving van een halve tint voorkomt strepen */
float tint(){return (fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;}
vec4 uit(vec3 c,float a){
  if(uRaw>.5)return vec4(sqrt(clamp(c*.25,0.,1.)),a);
  c*=uExp;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
  return vec4(pow(c,vec3(.4545))+tint(),a);}
vec3 air(vec3 d){
  float e=max(d.y,0.);
  vec3 c=mix(uHor,uMid,1.-exp(-e*6.5));c=mix(c,uTop,smoothstep(.06,.75,e));
  float m=max(dot(d,uSunDir),0.);
  return c+uSun*(pow(m,5.)*.05+pow(m,34.)*.16+pow(m,420.)*.55)*uGlow;}
/* nevel hangt laag: hoog erboven kijk je er doorheen */
vec3 fogged(vec3 c,vec3 wp){
  vec3 v=wp-cameraPosition;float dist=length(v);v/=dist;
  float f=1.-exp(-pow(dist*uFog,1.5));
  return mix(c,air(normalize(vec3(v.x,max(v.y,0.)*.5+.012,v.z))),clamp(f,0.,1.));}
/* lichtring van de scan met een fijn raster erachter */
float scanAt(vec2 p){if(uScan.w<.001)return 0.;
  float q=length(p-uScan.xy),r=uScan.z,w=r*.012+.25,ring=exp(-pow((q-r)/w,2.));
  float trail=smoothstep(r*.45,r,q)*step(q,r);
  return (ring+trail*.10)*uScan.w;}
`;

/* opts: gloss (hoe sterk de lucht weerspiegelt), rough, dent (lichte welving van scheepsplaten), extra glsl via hooks */
export function mat(opts = {}) {
  const { gloss = .5, rough = .45, dent = 0, own = {}, defs = {}, key = '', vert = '', norm = '', head = '', vhead = '', albedo = '', glow = '', ...rest } = opts;
  const m = new T.MeshLambertMaterial({ vertexColors: true, ...rest });
  const uni = { uGloss: n1(gloss), uRough: n1(rough), uDent: n1(dent), ...own }; m.userData.u = uni; m.defines = { ...defs };
  m.customProgramCacheKey = () => 'mat' + key;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, uni);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWorld,vWN,vLoc;${vhead}`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n${norm}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${vert}`)
      .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>
        vec4 wP=vec4(transformed,1.);vec3 wN=objectNormal;vLoc=position;
        #ifdef USE_INSTANCING
        wP=instanceMatrix*wP;wN=mat3(instanceMatrix)*wN;
        #endif
        vWorld=(modelMatrix*wP).xyz;vWN=mat3(modelMatrix)*wN;`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWorld,vWN,vLoc;uniform float uGloss,uRough,uDent;${GLSL}${head}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        if(uClip>.5&&vWorld.y<-.02)discard;
        vec3 alb=pow(diffuseColor.rgb,vec3(2.2));vec3 emi=vec3(0.);float occ=1.,gl=uGloss,ro=uRough;vec3 N=normalize(vWN);
        ${albedo}
        diffuseColor.rgb=vec3(1.);`)
      .replace('#include <opaque_fragment>', `
        vec3 V=normalize(cameraPosition-vWorld);if(dot(N,V)<0.&&!gl_FrontFacing)N=-N;
        if(uDent>0.){vec2 q=vec2(vLoc.x*.9,vLoc.y*1.6);N=normalize(N+uDent*vec3(vn(q)-.5,vn(q+9.)-.5,0.));}
        float lit=reflectedLight.directDiffuse.r,nl=max(dot(N,uKeyDir),0.),sh=clamp(lit/max(nl,.05),0.,1.);
        vec3 sky=mix(uHor,uMid,.55)*1.05,grd=uDeep*.7+uHor*.16,amb=mix(grd,mix(sky,uTop,max(N.y,0.)*.5),N.y*.5+.5)*uAmb*occ;
        vec3 outc=alb*(amb+uKey*lit);
        vec3 R=reflect(-V,N);float nv=clamp(dot(N,V),0.,1.),fr=.045+.955*pow(1.-nv,5.);
        vec3 env=R.y>0.?air(normalize(R+vec3(0.,.04,0.))):mix(uHor*.5,uDeep,clamp(-R.y*3.,0.,1.));env=mix(env,amb,ro*.7);
        outc=mix(outc,env*occ,clamp(fr*gl*1.6,0.,1.));
        vec3 Hh=normalize(V+uKeyDir);float nh=max(dot(N,Hh),0.),a2=pow(max(ro,.12),4.),dd=nh*nh*(a2-1.)+1.;
        outc+=uKey*min(a2/(12.57*dd*dd),6.)*nl*sh*gl*.16;
        ${glow}
        outc+=emi;
        gl_FragColor=uit(fogged(outc,vWorld),diffuseColor.a);`)
      .replace('#include <tonemapping_fragment>', '').replace('#include <colorspace_fragment>', '').replace('#include <fog_fragment>', '');
  };
  return m;
}

/* Lampen: een heldere kern met een zachte gloed. list: [x, y, z, kleur, grootte, knippert] */
export function lamps(list, day = .25) {
  const g = new T.BufferGeometry(), f = i => new T.Float32BufferAttribute(list.flatMap(i), 1);
  g.setAttribute('position', new T.Float32BufferAttribute(list.flatMap(l => l.slice(0, 3)), 3));
  g.setAttribute('color', new T.Float32BufferAttribute(list.flatMap(l => lin(l[3]).toArray()), 3));
  g.setAttribute('size', f(l => [l[4] || 1])); g.setAttribute('blink', f(l => [l[5] || 0]));
  const uH = n1(800), uS = n1(1), m = new T.Points(g, new T.ShaderMaterial({
    uniforms: { ...U, uH, uS, uDay: n1(day) }, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: `attribute vec3 color;attribute float size,blink;varying vec3 vC;varying float vF;uniform float uH,uS,uTime,uNight,uDay,uFog;
      void main(){vec4 w=modelMatrix*vec4(position,1.),p=viewMatrix*w;gl_Position=projectionMatrix*p;float d=length(p.xyz);
      gl_PointSize=clamp(size*uS*uH/d,2.,uH*.16);float b=blink>0.?pow(max(0.,sin(uTime*1.6+blink*2.)),8.):1.;vC=color*mix(uDay,1.,uNight)*b;vF=exp(-pow(d*uFog*.8,1.5));}`,
    fragmentShader: `varying vec3 vC;varying float vF;uniform float uRaw;void main(){float r=length(gl_PointCoord-.5)*2.;float a=exp(-r*r*26.)*1.4+exp(-r*4.2)*.38*smoothstep(1.,.5,r);vec3 c=vC*a*vF;gl_FragColor=vec4(uRaw>.5?c*.4:c,0.);}`
  })); m.frustumCulled = false; m.userData = { uH, uS }; return m;
}
