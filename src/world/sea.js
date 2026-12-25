import * as T from 'three';
import { U, GLSL_COMMON } from './poster.js';

export const shipU = { uShip: { value: new T.Vector4(0, 0, -1, 0) }, uWake: { value: 1 } };

export function makeSea(coasts, small) {
  /* poolrooster: fijn dichtbij, grof ver weg */
  const R = small ? 70 : 110, S = small ? 96 : 150, pos = [0, 0, 0], idx = [];
  for (let i = 1; i <= R; i++) { const r = .35 * i + Math.pow(i / R, 4.2) * 1100; for (let j = 0; j < S; j++) { const a = j / S * Math.PI * 2; pos.push(Math.cos(a) * r, 0, Math.sin(a) * r); } }
  for (let j = 0; j < S; j++) idx.push(0, 1 + (j + 1) % S, 1 + j);
  for (let i = 0; i < R - 1; i++) for (let j = 0; j < S; j++) { const a = 1 + i * S + j, b = 1 + i * S + (j + 1) % S; idx.push(a, b, a + S, b, b + S, a + S); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const m = new T.ShaderMaterial({
    uniforms: { ...U, ...shipU, uNA: { value: coasts.na.tex }, uNL: { value: coasts.nl.tex }, uBA: { value: new T.Vector4(...coasts.na.box) }, uBL: { value: new T.Vector4(...coasts.nl.box) } },
    vertexShader: /* glsl */`uniform float uTime;varying vec3 vWorld;varying float vH;
      void main(){vec4 w=modelMatrix*vec4(position,1.);
        float k=exp(-length(position.xz)*.012);
        float h=sin(w.x*.55+uTime*.9+sin(w.z*.21)*1.6)*.13+sin(w.x*.23-w.z*.31+uTime*.6)*.12+sin(w.z*.83+w.x*.4+uTime*1.3)*.05;
        w.y+=h*k-.02;vH=h*k;vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: /* glsl */`varying vec3 vWorld;varying float vH;
      uniform vec3 uDeep,uSea,uCrest,uShal;uniform sampler2D uNA,uNL;uniform vec4 uBA,uBL,uShip;uniform float uWake;
      ${GLSL_COMMON}
      float swell(vec2 p,float s){vec2 q=p/s;q+=vec2(vn(q*.5+uTime*.04),0.)*1.2;vec2 d=vec2(uTime*.10,uTime*.03);return vn(q*vec2(.5,.95)+d)*.6+vn(q*vec2(1.3,2.1)-d.yx*1.6)*.28+vn(q*vec2(3.1,4.3)+d*2.3)*.12;}
      vec2 slope(vec2 p,float s){float e=.12*s,h=swell(p,s);return vec2(swell(p+vec2(e,0.),s)-h,swell(p+vec2(0.,e),s)-h)/.12;}
      float coast(sampler2D t,vec4 b,vec2 p){vec2 u=(p-b.xy)/(b.zw-b.xy);if(u.x<.004||u.y<.004||u.x>.996||u.y>.996)return 1.;return (.5-texture2D(t,vec2(u.x,1.-u.y)).r)*2.;}
      void main(){
        float g=grain();vec2 p=vWorld.xz;vec3 v=vWorld-cameraPosition;float dist=length(v);v/=dist;
        float lv=max(0.,log2(dist/9.));float l0=floor(lv),f=smoothstep(.2,.8,fract(lv));
        float s0=exp2(l0);
        vec2 sl=mix(slope(p,s0*.9),slope(p,s0*1.8),f);
        vec3 n=normalize(vec3(-sl.x*.34,1.,-sl.y*.34));n=normalize(mix(vec3(0.,1.,0.),n,exp(-dist*.004)*.85+.15));
        /* spiegeling van de lucht, met een zachte glans naar de zon toe */
        float fr=.03+.97*pow(1.-max(dot(n,-v),0.),4.);vec3 r0=reflect(v,n);r0.y=abs(r0.y);
        vec3 body=mix(uDeep,uSea,clamp(.35+sl.x*.35+sl.y*.2+vH*.8,0.,1.));
        vec3 col=mix(body,air(r0,0.),clamp(fr*.8,0.,.85));
        float sp=pow(max(dot(r0,normalize(uSunDir+vec3(0.,.06,0.))),0.),90.);col=mix(col,uSun,min(1.,sp*.75)*uGlow);
        /* kust */
        float d=min(coast(uNA,uBA,p)*14.,coast(uNL,uBL,p)*8.5);
        col=mix(col,uShal,smoothstep(6.,0.,d)*.6);
        col=mix(col,uCrest,smoothstep(.5,.2,d+vn(p*1.5+uTime*.3)*.35)*.7);
        /* kielzog */
        vec2 r=(p-uShip.xy);float fx=dot(r,uShip.zw),fz=dot(r,vec2(-uShip.w,uShip.z)),al=abs(fz);
        if(uWake>.01&&al<40.&&fx<12.){
          float back=-fx-9.,n2=fbm(p*vec2(1.3,1.3)+uTime*.12);
          float trail=smoothstep(1.7+back*.045,.4,al)*step(0.,back)*exp(-back*.035);
          float arm=smoothstep(.55+(9.6-fx)*.03,0.,abs(al-(.35+(10.-fx)*.27)))*step(fx,10.1)*exp(-(10.-fx)*.05);
          float side=smoothstep(.65,.0,abs(al-1.75))*step(-9.4,fx)*step(fx,6.5);
          float fo=max(max(trail,arm),side*.8)*uWake;
          col=mix(col,uCrest,smoothstep(0.,.45,fo-n2*.7+.05)*.8*step(.02,fo));
        }
        
        gl_FragColor=vec4(fogged(col,vWorld,0.)+g*.6,1.);}`
  });
  const mesh = new T.Mesh(g, m); mesh.frustumCulled = false; return mesh;
}

export function makeSky() {
  const m = new T.ShaderMaterial({
    uniforms: U, side: T.BackSide, depthWrite: false, depthTest: false,
    vertexShader: `varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`,
    fragmentShader: /* glsl */`varying vec3 vD;${GLSL_COMMON}
      void main(){vec3 d=normalize(vD);float g=grain();vec3 col=air(d,0.);
        /* dunne sluierbewolking */
        float az=atan(d.z,d.x);float cl=fbm(vec2(az*2.2+uTime*.003,d.y*9.));
        col=mix(col,mix(uHor,vec3(1.),.4),smoothstep(.45,.85,cl)*smoothstep(.02,.2,d.y)*smoothstep(.75,.25,d.y)*.35*(1.-uNight));
        /* sterren */
        vec2 st=vec2(az*60.,d.y*70.);float s=h21(floor(st));vec2 sf=fract(st)-.5;
        col+=step(.985,s)*smoothstep(.09,0.,length(sf))*smoothstep(.35,1.,uNight)*smoothstep(.05,.3,d.y)*.55;
        col+=g*.8;
        gl_FragColor=vec4(col,1.);}`
  });
  const s = new T.Mesh(new T.SphereGeometry(1, 48, 32), m); s.frustumCulled = false; s.renderOrder = -10; return s;
}
