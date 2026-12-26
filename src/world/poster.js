/* Het affiche-materiaal: vlakke kleuren, een harde lichtrichting en gladde overgangen, zonder korrel. */
import * as T from 'three';
T.ColorManagement.enabled = false;

const c = h => new T.Color(h);
export const U = {
  uTime: { value: 0 },
  uTop: { value: c('#000') }, uMid: { value: c('#000') }, uHor: { value: c('#000') },
  uSun: { value: c('#fff') }, uSunDir: { value: new T.Vector3(1, .2, 0) }, uSunR: { value: .1 }, uRays: { value: 0 }, uGlow: { value: 1 },
  uLight: { value: c('#fff') }, uShade: { value: c('#888') },
  uFog: { value: .004 }, uNight: { value: 0 }, uCloud: { value: 0 },
  uDeep: { value: c('#000') }, uSea: { value: c('#000') }, uCrest: { value: c('#fff') }, uShal: { value: c('#fff') }
};

export const GLSL_COMMON = /* glsl */`
uniform float uTime,uSunR,uRays,uGlow,uFog,uNight,uCloud;
uniform vec3 uTop,uMid,uHor,uSun,uSunDir,uLight,uShade;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
/* een kleurverloop heeft op een scherm te weinig tinten en wordt dan streperig. Een verschuiving van hooguit een halve tint per beeldpunt voorkomt dat; te zien is die niet */
float tint(){return (fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;}
vec4 uit(vec3 col,float a){return vec4(col+tint(),a);}
/* harde rand van precies een beeldpunt breed, ook ver weg: a en b zijn de grenzen als er ruimte genoeg is */
float rand(float a,float b,float x){float w=min(fwidth(x)*.7,.5);return smoothstep(a-w,b+w,x);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.03+7.1)*.3+vn(p*4.1+3.3)*.15;}
vec3 air(vec3 d){
  float e=max(d.y,0.);
  vec3 col=mix(uHor,uMid,smoothstep(0.,.2,e));
  col=mix(col,uTop,smoothstep(.1,.62,e));
  float a=acos(clamp(dot(d,uSunDir),-1.,1.));
  col=mix(col,uSun,exp(-max(0.,a-.018)*4.2)*.62*uGlow);
  return col;
}
vec3 fogged(vec3 col,vec3 wp){
  vec3 v=wp-cameraPosition; float dist=length(v); v/=dist;
  float f=1.-exp(-pow(dist*uFog,1.6));
  vec3 fd=normalize(vec3(v.x,max(v.y,0.)*.6+.015,v.z));
  return mix(col,air(fd),clamp(f,0.,1.));
}`;

/* opts: land (kustkaart + spuitvlek), city (ramen die 's nachts branden) */
export function poster(opts = {}) {
  const { land, city, own = {}, ...rest } = opts;
  const m = new T.MeshLambertMaterial({ vertexColors: true, ...rest });
  const uni = { uDim: { value: 0 }, uPop: { value: 0 }, ...own };
  if (land) Object.assign(uni, { uCoast: { value: land.tex }, uBox: { value: new T.Vector4(...land.box) }, uSand: { value: c(land.sand) }, uSnow: { value: land.snow ?? 0 }, uBio: { value: land.bio ?? 0 }, uVar: { value: c(land.vary) } });
  m.userData.u = uni;
  m.defines = { ...(land && { LANDY: 1 }), ...(city && { CITYL: 1 }) };
  m.customProgramCacheKey = () => (land ? 'l' : '') + (city ? 'c' : '') + 'p';
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, uni);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWorld;varying vec3 vWN;')
      .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>
        vec4 wP=vec4(transformed,1.);vec3 wN=objectNormal;
        #ifdef USE_INSTANCING
        wP=instanceMatrix*wP;wN=mat3(instanceMatrix)*wN;
        #endif
        vWorld=(modelMatrix*wP).xyz;vWN=mat3(modelMatrix)*wN;`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vWorld;varying vec3 vWN;uniform float uDim,uPop;
        #ifdef LANDY
        uniform sampler2D uCoast;uniform vec4 uBox;uniform vec3 uSand,uVar;uniform float uSnow,uBio;
        #endif
        ${GLSL_COMMON}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 albedo=diffuseColor.rgb;diffuseColor.rgb=vec3(1.);`)
      .replace('#include <opaque_fragment>', `
        vec3 N=normalize(vWN);
        #ifdef LANDY
        if(N.y>.5){
          float n=fbm(vWorld.xz*.045);
          albedo=mix(albedo,uVar,smoothstep(.38,.7,n)*.85);
          if(uBio>.5){ /* klimaatgordels van Europa en Afrika, op breedtegraad */
            float la=52.-(vWorld.z+28.)/4.04+(n-.5)*9.;
            albedo=mix(albedo,vec3(.86,.78,.6),smoothstep(12.,17.,la)*smoothstep(35.,30.,la));
            albedo=mix(albedo,vec3(.53,.63,.5),smoothstep(-13.,-7.,la)*smoothstep(11.,6.,la)*.85);
            albedo=mix(albedo,vec3(.62,.69,.55),smoothstep(38.,45.,la)*.75);
            albedo=mix(albedo,vec3(.93,.94,.92),smoothstep(66.,73.,la)*.8);}
          vec2 cu=(vWorld.xz-uBox.xy)/(uBox.zw-uBox.xy);
          float cd=texture2D(uCoast,vec2(cu.x,1.-cu.y)).r-.5;
          float zand=uSnow<0.?.022:.031;albedo=mix(uSand,albedo,rand(zand,zand+.002,cd));
          albedo=mix(albedo,vec3(.95,.97,.96),smoothstep(-56.,-104.,vWorld.z+n*26.-13.)*max(uSnow,0.));
        }
        #endif
        float lit=smoothstep(-.02,.78,reflectedLight.directDiffuse.r);
        vec3 sh=uShade*(.86+.3*(N.y*.5+.5));
        vec3 outgoing=albedo*mix(sh,uLight,lit);
        #ifdef CITYL
        if(abs(N.y)<.5){vec2 w=vec2(abs(N.x)>.5?vWorld.z:vWorld.x,vWorld.y)*vec2(3.4,3.);
          vec2 f=fract(w);float on=step(.55,h21(floor(w)+3.));float pane=step(.22,f.x)*step(f.x,.78)*step(.25,f.y)*step(f.y,.75);
          float far=smoothstep(130.,50.,length(vWorld-cameraPosition));
          outgoing=mix(outgoing,outgoing*.72,pane*far*(1.-uNight));
          outgoing=mix(outgoing,vec3(1.,.78,.4),pane*on*uNight*far);}
        #endif
        outgoing=mix(outgoing,mix(vec3(dot(outgoing,vec3(.3,.6,.1))),uSkyDim(),.55),uDim);
        outgoing+=uPop*.12;
        gl_FragColor=uit(fogged(outgoing,vWorld),diffuseColor.a);`)
      .replace('#include <tonemapping_fragment>', '').replace('#include <colorspace_fragment>', '').replace('#include <fog_fragment>', '')
      .replace('void main() {', 'vec3 uSkyDim(){return uHor*.55+uShade*.3;}\nvoid main() {');
  };
  return m;
}

/* Lichtjes: gloeien alleen als het donker is */
export function glow(color, day = .35) {
  return new T.ShaderMaterial({
    uniforms: { ...U, uC: { value: c(color) }, uDay: { value: day } },
    vertexShader: `varying vec3 vWorld;void main(){vec4 p=vec4(position,1.);
      #ifdef USE_INSTANCING
      p=instanceMatrix*p;
      #endif
      p=modelMatrix*p;vWorld=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader: `varying vec3 vWorld;uniform vec3 uC;uniform float uDay;${GLSL_COMMON}
      void main(){vec3 col=mix(uC*uDay,uC,uNight);gl_FragColor=uit(mix(fogged(col,vWorld),col,uNight*.75),1.);}`
  });
}
