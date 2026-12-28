/* Zee en lucht. De golven komen uit een golfspectrum dat bij de start één keer wordt uitgerekend; de shader legt drie maten over elkaar. */
import * as T from 'three';
import { U, GLSL } from './look.js';

export const oldW = { value: 0 }; // 0: grote kaart van Nederland, 1: Europa en Afrika op schaal
export const shipU = { uShip: { value: new T.Vector4(0, 0, -1, 0) }, uWake: { value: 1 }, uShipS: { value: 1 }, uMir: { value: null }, uMirM: { value: new T.Matrix4() }, uMirK: { value: 0 }, uRadar: { value: 0 } };

/* golfspectrum -> naadloze tegel met helling (r, g) en hoogte (b) */
function waveTile(N = 256) {
  let seed = 7; const rnd = () => { seed = Math.imul(seed ^ seed >>> 15, 1 | seed) + 0x6D2B79F5 | 0; return ((seed ^ seed >>> 14) >>> 0) / 4294967296; }, gs = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.2832 * rnd());
  const F = [0, 1, 2].map(() => [new Float32Array(N * N), new Float32Array(N * N)]), wx = .86, wz = .51, L = 5.2; // windrichting en golflengte
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const kx = i < N / 2 ? i : i - N, kz = j < N / 2 ? j : j - N, k2 = kx * kx + kz * kz; if (!k2 || k2 > 3600) continue;
    const k = Math.sqrt(k2), c = (kx * wx + kz * wz) / k, P = Math.exp(-L * L * .9 / k2) / Math.pow(k2, 1.72) * (.12 + c * c * .88) * Math.exp(-k2 / 2600), a = Math.sqrt(P), re = gs() * a, im = gs() * a, q = j * N + i;
    F[0][0][q] = -kx * im; F[0][1][q] = kx * re; F[1][0][q] = -kz * im; F[1][1][q] = kz * re; F[2][0][q] = re; F[2][1][q] = im;
  }
  const line = (re, im, o, st) => { // snelle fouriertransformatie van één rij of kolom
    for (let i = 1, j = 0; i < N; i++) { let b = N >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { const a = o + i * st, c = o + j * st;[re[a], re[c]] = [re[c], re[a]];[im[a], im[c]] = [im[c], im[a]]; } }
    for (let l = 2; l <= N; l <<= 1) { const an = 6.283185 / l; for (let i = 0; i < N; i += l) for (let k = 0; k < l / 2; k++) { const w = an * k, cr = Math.cos(w), ci = Math.sin(w), a = o + (i + k) * st, b = a + l / 2 * st, xr = re[b] * cr - im[b] * ci, xi = re[b] * ci + im[b] * cr; re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi; } }
  };
  const out = new Uint8Array(N * N * 4).fill(255);
  F.forEach(([re, im], ch) => { for (let j = 0; j < N; j++) line(re, im, j * N, 1); for (let i = 0; i < N; i++) line(re, im, i, N); let s = 0; for (const x of re) s += x * x; s = Math.sqrt(s / re.length) * 3.2; for (let q = 0; q < re.length; q++) out[q * 4 + ch] = Math.max(0, Math.min(255, (re[q] / s * .5 + .5) * 255)); });
  const t = new T.DataTexture(out, N, N, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}

const SWELL = `float swell(vec2 p){return sin(p.x*.31+uTime*.62)*.10+sin(p.x*.17-p.y*.23+uTime*.44)*.10+sin(p.y*.46+p.x*.2+uTime*.8)*.045;}`;

export function makeSea(coasts, small) {
  /* poolrooster: fijn dichtbij, grof ver weg */
  const R = small ? 60 : 90, S = small ? 80 : 120, pos = [0, 0, 0], idx = [];
  for (let i = 1; i <= R; i++) { const r = .45 * i + Math.pow(i / R, 4.2) * 2300; for (let j = 0; j < S; j++) { const a = j / S * Math.PI * 2; pos.push(Math.cos(a) * r, 0, Math.sin(a) * r); } }
  for (let j = 0; j < S; j++) idx.push(0, 1 + (j + 1) % S, 1 + j);
  for (let i = 0; i < R - 1; i++) for (let j = 0; j < S; j++) { const a = 1 + i * S + j, b = 1 + i * S + (j + 1) % S; idx.push(a, b, a + S, b, b + S, a + S); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const box = b => ({ value: new T.Vector4(...b) });
  const m = new T.ShaderMaterial({
    uniforms: { ...U, ...shipU, uW: { value: waveTile() }, uNA: { value: coasts.na.tex }, uOW: { value: coasts.ow.tex }, uNL: { value: coasts.nl.tex }, uOld: oldW, uBA: box(coasts.na.box), uBO: box(coasts.ow.box), uBL: box(coasts.nl.box) },
    vertexShader: `uniform float uTime;varying vec3 vWorld;${SWELL}
      void main(){vec4 w=modelMatrix*vec4(position,1.);float k=exp(-length(position.xz)*.011);w.y+=swell(w.xz)*k-.03;vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: /* glsl */`varying vec3 vWorld;uniform sampler2D uW,uNA,uOW,uNL,uMir;uniform mat4 uMirM;uniform float uOld,uMirK,uWake,uShipS,uRadar;uniform vec4 uBA,uBO,uBL,uShip;
      ${GLSL}
      vec3 wv(vec2 p,float s,vec2 d){return texture2D(uW,p/s+uTime*d).xyz*2.-1.;}
      float coast(sampler2D t,vec4 b,vec2 p){vec2 u=(p-b.xy)/(b.zw-b.xy);if(u.x<.004||u.y<.004||u.x>.996||u.y>.996)return 1.;return (.5-texture2D(t,vec2(u.x,1.-u.y)).r)*2.;}
      float streep(float x,float w){float f=fwidth(x);return smoothstep(w+f,w,abs(fract(x-.5)-.5));}
      void main(){
        vec2 p=vWorld.xz;vec3 V=cameraPosition-vWorld;float dist=length(V);V/=dist;
        /* helling: lange deining, golven en rimpels. Van ver zijn vooral de lange te zien */
        float up=smoothstep(120.,700.,dist);
        vec3 a=wv(p,71.,vec2(.0052,.0021)),b=wv(p.yx,19.,vec2(-.011,.013)),c=wv(p,5.3,vec2(.031,-.017)),e=wv(p.yx+3.,1.7,vec2(.06,.045));
        vec3 big=wv(p,390.,vec2(.0009,.0004));
        float calm=mix(1.,.55,uMap);
        vec2 sl=(a.xy*.075+b.yx*.085+c.xy*.075+e.yx*.055*smoothstep(90.,10.,dist))*calm+big.xy*.05*up;
        /* kielzog */
        vec2 r=(p-uShip.xy)/uShipS;float fx=dot(r,uShip.zw),fz=dot(r,vec2(-uShip.w,uShip.z)),al=abs(fz),fo=0.;
        if(uWake>.01&&dist<900.){
          float n2=c.z*.5+.5,n1=b.z*.5+.5,back=-fx-10.6,grain=n2*.55+n1*.45;
          float trail=smoothstep(1.25+back*.026,.1,al)*smoothstep(-.2,1.2,back)*exp(-max(back,0.)*.045);
          float edge=11.2-fx,arm=exp(-pow((al-(.12+edge*.105))/(.10+max(edge,0.)*.022),2.))*smoothstep(-.1,.5,edge)*exp(-max(edge,0.)*.085);
          float side=exp(-pow((al-1.6)/.16,2.))*smoothstep(-10.8,-9.,fx)*smoothstep(9.2,6.,fx)*.55;
          fo=max(max(trail*.95,arm),side)*uWake;fo=smoothstep(.30,.95,fo+grain*.62-.12)*smoothstep(.02,.2,fo);
          float k=exp(-max(edge,0.)*.03)*smoothstep(-1.,1.,edge)*uWake;sl+=vec2(uShip.w,-uShip.z)*sign(fz)*cos((al-edge*.18)*5.)*.10*k*smoothstep(2.6,.4,abs(al-(.4+edge*.16)));
          sl*=1.-.55*trail*uWake;}
        vec3 N=normalize(vec3(-sl.x,1.,-sl.y));
        float nv=max(dot(N,V),.0),s2=.0016+.012*smoothstep(8.,260.,dist)+.03*uMap*up;
        float F=(.02+.98*pow(1.-nv,5.))/(1.+9.*sqrt(s2));
        vec3 Rr=reflect(-V,N);Rr.y=abs(Rr.y)+.015;Rr=normalize(Rr);vec3 sky=air(Rr);
        /* spiegelbeeld van schip en kust */
        if(uMirK>.01){vec4 q=uMirM*vec4(p.x,0.,p.y,1.);vec2 ms=a.xy*.075+b.yx*.085+c.xy*.05+e.yx*.012,uv=q.xy/q.w*.5+.5+ms*vec2(.09,.24)*clamp(14./dist,.12,1.);
          /* meerdere monsters onder elkaar: het spiegelbeeld loopt zacht uit, zoals op rimpelend water */
          float st=.0065*clamp(26./dist,.2,1.4),j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));vec4 t=vec4(0.);
          for(int i=0;i<6;i++){vec4 m=texture2D(uMir,clamp(uv+vec2((fract(float(i)*.618+j)-.5)*st*.35,(float(i)+j-3.)*st),.002,.998));t+=vec4(m.rgb*m.rgb*4.,m.a);}t/=6.;sky=sky*(1.-t.a*uMirK)+t.rgb*uMirK;}
        float hgt=a.z*.5+b.z*.35+c.z*.15;
        vec3 body=uDeep*(.75+.35*hgt)+uTint*(.10+.22*max(hgt,0.))*(uHor*.5+uKey*.25);
        vec3 col=mix(body,sky,clamp(F,0.,1.));
        /* zon op het water */
        vec3 H=normalize(uSunDir+V);float hy=max(dot(H,N),.02),t2=(1.-hy*hy)/(hy*hy),rs=s2*1.4+.0012;
        col+=uSun*min(exp(-t2/rs)/(rs*hy*hy*hy*hy*60.),3.2)*uGlow*smoothstep(-.02,.06,uSunDir.y)*(.25+.75*F);
        /* kust: ondiep water, en op de kaart fijne dieptelijnen */
        float d=min(coast(uNA,uBA,p)*14.,min(coast(uNL,uBL,p)*8.5+uOld*30.,coast(uOW,uBO,p)*14.+(1.-uOld)*30.));
        float shal=smoothstep(9.,0.,d);col+=uTint*shal*shal*(.10+.16*uMap)*(uHor+uKey*.3);
        if(uMap>.01){float ln=streep(d*.42,.012)*smoothstep(9.,1.,d)*.55+max(streep(p.x/40.,.0016),streep(p.y/40.,.0016))*.22;col+=uScanC*ln*.13*uMap;}
        /* schuim in het licht */
        col=mix(col,(uHor*.55+uMid*.3)*uAmb+uKey*.55,fo*.82);
        /* scan en radar */
        float sc=scanAt(p);if(sc>.001){float gs=max(1.,uScan.z*.02),gr=max(streep(p.x/gs,.02),streep(p.y/gs,.02))*smoothstep(uScan.z*.4,uScan.z,length(p-uScan.xy))*step(length(p-uScan.xy),uScan.z);col+=uScanC*(sc*.85+gr*.10*uScan.w);}
        if(uRadar>.001){float q=length(p-uShip.xy),an=atan(p.y-uShip.y,p.x-uShip.x),sw=fract(an/6.28318+uTime*.055);
          float rg=streep(q/11.,.003+.012/(1.+dist*.2))*step(8.,q);col+=uScanC*uRadar*smoothstep(78.,50.,q)*smoothstep(4.,12.,q)*(rg*.30+(pow(sw,9.)*.09*smoothstep(1.,.985,sw)+smoothstep(.990,.9975,sw)*smoothstep(1.,.9985,sw)*.22)*smoothstep(56.,26.,q));}
        gl_FragColor=uit(fogged(col,vWorld),1.);}`
  });
  const mesh = new T.Mesh(g, m); mesh.frustumCulled = false; return mesh;
}

export function makeSky() {
  const m = new T.ShaderMaterial({
    uniforms: U, side: T.BackSide, depthWrite: false, depthTest: false,
    vertexShader: `varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`,
    fragmentShader: /* glsl */`varying vec3 vD;${GLSL}
      void main(){vec3 d=normalize(vD);vec3 col=air(normalize(vec3(d.x,max(d.y,0.)+.012,d.z)));float a=acos(clamp(dot(d,uSunDir),-1.,1.)),e=max(d.y,0.);
        /* sterren */
        if(uNight>.2){vec2 st=vec2(atan(d.z,d.x)*70.,d.y*85.);float s=h21(floor(st));vec2 sf=fract(st)-.5;col+=step(.982,s)*exp(-dot(sf,sf)*(60.+900.*fract(s*91.)))*smoothstep(.35,1.,uNight)*smoothstep(.06,.4,d.y)*.8;}
        /* zon: een heldere kern die in de lucht overloopt, zonder harde rand */
        float disc=smoothstep(uSunR*1.05,uSunR*.86,a),low=smoothstep(-.9,.9,(d.y-uSunDir.y)/uSunR);
        col+=uSun*(exp(-max(a-uSunR,0.)/uSunR*1.5)*.42*uGlow+exp(-max(a-uSunR,0.)/uSunR*7.)*.5*uGlow);
        col=mix(col,mix(uSun,vec3(1.),.35)*mix(vec3(1.7,1.35,1.05),vec3(3.4,3.2,3.),low),disc);
        /* ijle bewolking die het licht vangt */
        if(uCloud>.01&&d.y>.0){vec2 q=d.xz/(e+.09)*.55+uTime*.0016;float w=fbm(q*vec2(.8,1.7)+4.),cl=fbm(q*vec2(.7,2.6)+w*1.4);
          float cm=smoothstep(.50,.86,cl)*smoothstep(.015,.10,e)*smoothstep(.75,.2,e)*uCloud;float near=pow(max(dot(d,uSunDir),0.),6.);
          col=mix(col,mix(uHor,uMid,.35)*1.12+uSun*near*.34,cm*.62);}
        gl_FragColor=uit(col,1.);}`
  });
  const s = new T.Mesh(new T.SphereGeometry(1, 48, 32), m); s.frustumCulled = false; s.renderOrder = -10; return s;
}
