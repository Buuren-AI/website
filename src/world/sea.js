import * as T from 'three';
import { U, GLSL_COMMON } from './poster.js';

export const oldW = { value: 0 }; // 0: grote kaart van Nederland, 1: Europa en Afrika op schaal
export const shipU = { uShip: { value: new T.Vector4(0, 0, -1, 0) }, uWake: { value: 1 }, uShipS: { value: 1 } };

export function makeSea(coasts, small) {
  /* poolrooster: fijn dichtbij, grof ver weg */
  const R = small ? 70 : 110, S = small ? 96 : 150, pos = [0, 0, 0], idx = [];
  for (let i = 1; i <= R; i++) { const r = .35 * i + Math.pow(i / R, 4.2) * 1900; for (let j = 0; j < S; j++) { const a = j / S * Math.PI * 2; pos.push(Math.cos(a) * r, 0, Math.sin(a) * r); } }
  for (let j = 0; j < S; j++) idx.push(0, 1 + (j + 1) % S, 1 + j);
  for (let i = 0; i < R - 1; i++) for (let j = 0; j < S; j++) { const a = 1 + i * S + j, b = 1 + i * S + (j + 1) % S; idx.push(a, b, a + S, b, b + S, a + S); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const m = new T.ShaderMaterial({
    uniforms: { ...U, ...shipU, uNA: { value: coasts.na.tex }, uSA: { value: coasts.sa.tex }, uOW: { value: coasts.ow.tex }, uBO: { value: new T.Vector4(...coasts.ow.box) }, uOld: oldW, uNL: { value: coasts.nl.tex }, uBA: { value: new T.Vector4(...coasts.na.box) }, uBS: { value: new T.Vector4(...coasts.sa.box) }, uBL: { value: new T.Vector4(...coasts.nl.box) } },
    vertexShader: /* glsl */`uniform float uTime;varying vec3 vWorld;varying float vH;
      void main(){vec4 w=modelMatrix*vec4(position,1.);
        float k=exp(-length(position.xz)*.012);
        float h=sin(w.x*.55+uTime*.9+sin(w.z*.21)*1.6)*.13+sin(w.x*.23-w.z*.31+uTime*.6)*.12+sin(w.z*.83+w.x*.4+uTime*1.3)*.05;
        w.y+=h*k-.02;vH=h*k;vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: /* glsl */`varying vec3 vWorld;varying float vH;
      uniform vec3 uDeep,uSea,uCrest,uShal;uniform sampler2D uNA,uSA,uOW,uNL;uniform float uOld;uniform vec4 uBA,uBS,uBO,uBL,uShip;uniform float uWake,uShipS;
      ${GLSL_COMMON}
      float waves(vec2 p,float s){vec2 q=p/s;q+=vec2(vn(q*.6+uTime*.05),0.)*1.4;return fbm(q*vec2(.62,.2)+vec2(uTime*.09,uTime*.02));}
      float coast(sampler2D t,vec4 b,vec2 p){vec2 u=(p-b.xy)/(b.zw-b.xy);if(u.x<.004||u.y<.004||u.x>.996||u.y>.996)return 1.;return (.5-texture2D(t,vec2(u.x,1.-u.y)).r)*2.;}
      void main(){
        vec2 p=vWorld.xz;vec3 v=vWorld-cameraPosition;float dist=length(v);v/=dist;
        float lv=max(0.,log2(dist/9.));float l0=floor(lv),f=smoothstep(.2,.8,fract(lv));
        float s0=exp2(l0);
        float h=mix(waves(p,s0),waves(p,s0*2.),f)+vH*.35;
        vec3 col=mix(uDeep,uSea,smoothstep(.36,.62,h)*.6+rand(.45,.453,h)*.2+rand(.54,.543,h)*.2);
        float line=mix(waves(p*1.7+31.,s0),waves(p*1.7+31.,s0*2.),f)+vH*.3;
        col=mix(col,uCrest,rand(.685,.69,line)*.5*smoothstep(900.,60.,dist));
        /* lucht in het water */
        float fr=pow(1.-clamp(-v.y,0.,1.),5.);
        col=mix(col,mix(uHor,uMid,.35),fr*.42);
        /* zonnebaan */
        vec2 sd=normalize(uSunDir.xz);float az=dot(normalize(v.xz),sd);
        float path=smoothstep(.9,1.,az)*smoothstep(-.02,.12,uSunDir.y)*uGlow*smoothstep(-.7,-.02,v.y);
        col=mix(col,uSun,rand(.02,.03,line-(.72-path*.3))*path);
        /* kust */
        float d=min(min(coast(uNA,uBA,p),coast(uSA,uBS,p))*14.,min(coast(uNL,uBL,p)*8.5+uOld*30.,coast(uOW,uBO,p)*14.+(1.-uOld)*30.));
        float sh=smoothstep(7.,0.,d);
        col=mix(col,uShal,sh*.75);
        float wob=vn(p*.35)*1.8;float ring=fract(d*.42+uTime*.07+wob*.35);
        col=mix(col,uCrest,(1.-rand(.05,.07,abs(ring-.5)-.02+d*.018))*smoothstep(5.8,5.2,d)*.75);
        col=mix(col,uCrest,1.-rand(.44,.46,d+vn(p*1.5+uTime*.3)*.35));
        /* kielzog */
        vec2 r=(p-uShip.xy)/uShipS;float fx=dot(r,uShip.zw),fz=dot(r,vec2(-uShip.w,uShip.z)),al=abs(fz);
        if(uWake>.01){
          float back=-fx-9.,n2=fbm(p*vec2(1.3,1.3)+uTime*.12);
          float trail=smoothstep(1.7+back*.045,.4,al)*smoothstep(0.,.3,back)*exp(-max(back,0.)*.035);
          float arm=smoothstep(.55+(9.6-fx)*.03,0.,abs(al-(.35+(10.-fx)*.27)))*smoothstep(10.4,9.8,fx)*exp(-max(10.-fx,0.)*.05);
          float side=smoothstep(.65,.0,abs(al-1.75))*smoothstep(-9.6,-9.2,fx)*smoothstep(6.8,6.2,fx);
          float fo=max(max(trail,arm),side*.8)*uWake;
          col=mix(col,uCrest,rand(.03,.05,fo-n2*.85+.05)*.92*smoothstep(.01,.05,fo));
        }
        col=mix(col,col*vec3(.55,.62,.8),uNight*.35);
        gl_FragColor=uit(fogged(col,vWorld),1.);}`
  });
  const mesh = new T.Mesh(g, m); mesh.frustumCulled = false; return mesh;
}

export function makeSky() {
  const m = new T.ShaderMaterial({
    uniforms: U, side: T.BackSide, depthWrite: false, depthTest: false,
    vertexShader: `varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`,
    fragmentShader: /* glsl */`varying vec3 vD;${GLSL_COMMON}
      void main(){vec3 d=normalize(vD);vec3 col=air(d);
        float a=acos(clamp(dot(d,uSunDir),-1.,1.));
        /* stralen */
        vec3 rx=normalize(cross(vec3(0,1,0),uSunDir)),ry=cross(uSunDir,rx);
        float an=atan(dot(d,ry),dot(d,rx));
        float ray=smoothstep(-.12,.12,sin(an*11.+uTime*.02));
        col=mix(col,mix(uSun,uHor,.3),ray*uRays*smoothstep(1.35,.12,a)*.5);
        /* wolkenbanken */
        float az=atan(d.z,d.x);
        float cl=fbm(vec2(az*5.+uTime*.006,d.y*34.));float band=smoothstep(.0,.05,d.y)*smoothstep(.34,.12,d.y);
        float cm=rand(.56,.575,cl+band*.08)*band*uCloud;
        float cs=smoothstep(.56,.72,cl);
        col=mix(col,mix(mix(uHor,vec3(1.),.55),mix(uMid,uHor,.4),cs),cm*.9);
        /* sterren */
        vec2 st=vec2(az*60.,d.y*70.);float s=h21(floor(st));vec2 sf=fract(st)-.5;
        col+=step(.975,s)*smoothstep(.16*fract(s*91.),0.,length(sf))*smoothstep(.35,1.,uNight)*smoothstep(.05,.3,d.y)*(.6+.4*sin(uTime*1.5+s*400.));
        /* zon */
        col=mix(col,uSun,1.-rand(uSunR,uSunR+.0004,a));
        gl_FragColor=uit(col,1.);}`
  });
  const s = new T.Mesh(new T.SphereGeometry(1, 48, 32), m); s.frustumCulled = false; s.renderOrder = -10; return s;
}
