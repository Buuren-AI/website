/* Land als veld van pinnen. Elk stukje land is een pin; de hoogte volgt het gebergte, de steden en, in Mexico, de gekozen sector.
   De pinnen komen één keer op, als een golf vanaf een beginpunt, en staan daarna stil. */
import * as T from 'three';
import GEO from './geo.json';
import { unpack } from './pack.js';
import { mat, lin, U, GLSL } from './look.js';
import { rng } from './build.js';
import { SECT, ROUTES, SPOTS } from './story.js';

export { GEO };
/* ligt (x, z) op het land? Per strook van één eenheid staan de lijnstukken klaar, want dit wordt duizenden keren gevraagd */
const rows = new WeakMap();
export function inside(polys, x, z) {
  let g = rows.get(polys); if (!g) { rows.set(polys, g = {}); for (const p of polys) for (const r of p) for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[j], b = r[i]; if (a[1] !== b[1]) for (let q = Math.floor(Math.min(a[1], b[1])), m = Math.floor(Math.max(a[1], b[1])); q <= m; q++) (g[q] ||= []).push(a, b); } }
  const l = g[Math.floor(z)]; let c = false; if (l) for (let i = 0; i < l.length; i += 2) { const a = l[i], b = l[i + 1]; if ((b[1] > z) !== (a[1] > z) && x < (a[0] - b[0]) * (z - b[1]) / (a[1] - b[1]) + b[0]) c = !c; } return c;
}
const bounds = polys => { const b = [1e9, 1e9, -1e9, -1e9]; for (const p of polys) for (const [x, z] of p[0]) { b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], z); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], z); } return b; };
/* reliëf langs een bergketen: [x, z, hoogte] per punt */
const ridge = (pts, w) => (x, z) => { let m = 0; for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], t = Math.min(1, Math.max(0, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz))), d = Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); m = Math.max(m, (a[2] + (b[2] - a[2]) * t) * Math.exp(-d * d / (w * w))); } return m; };

/* één pin: een halve huls die naar de kijker draait, met een ronde kop. y: 0 voet, 1 schouder, 2 rand, 3 midden; w = 1 voor wat meedraait */
function pinGeo(n, fine) {
  const pos = [], nor = [], tw = [], ix = [], ring = (k, y, r, ny, turn) => { const b = pos.length / 3; for (let i = 0; i <= k; i++) { const a = turn ? (i / k - .5) * 3.32 : i / k * 6.28318, l = Math.hypot(1, ny), up = ny > 5; pos.push(Math.cos(a) * r, y, Math.sin(a) * r); nor.push(up ? 0 : Math.cos(a) / l, up ? 1 : ny / l, up ? 0 : Math.sin(a) / l); tw.push(turn); } return b; };
  const join = (k, a, b) => { for (let i = 0; i < k; i++) ix.push(a + i, b + i, a + i + 1, a + i + 1, b + i, b + i + 1); }, h = Math.ceil(n / 2);
  join(h, ring(h, 0, 1, 0, 1), ring(h, 1, 1, 0, 1)); if (fine) join(n, ring(n, 1, 1, .5, 0), ring(n, 2, .72, 2.2, 0));
  const c = ring(n, fine ? 2 : 1, fine ? .72 : 1, 9, 0), m = pos.length / 3; pos.push(0, 3, 0); nor.push(0, 1, 0); tw.push(0); for (let i = 0; i < n; i++) ix.push(c + i, m, c + i + 1);
  const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('turn', new T.Float32BufferAttribute(tw, 1)); g.setIndex(ix); return g;
}

const ATT = `attribute vec2 cell;attribute float turn;attribute vec4 aH;attribute vec4 aS,aT;uniform float uR,uAmp,uHi;uniform vec4 uRise,uWa,uWb,uScan;varying vec4 vP;varying float vNb;`;
/* aH: hoogte, stad, gemiddelde van de buren, toeval; aS en aT: gewicht per sector */
const GROW = `float sec=dot(aS,uWa)+dot(aT,uWb),q=length(cell-uRise.xy),up=smoothstep(0.,1.,(uRise.z-q)/uRise.w);
  float sq=(length(cell-uScan.xy)-uScan.z)/(uScan.z*.012+1.2),pu=exp(-sq*sq)*uScan.w;
  float h=((aH.x+sec*uHi)*uAmp)*up+pu*.9*uAmp-(1.-up)*1.6,bv=uR*.34,y=position.y<.5?-1.5:position.y<1.5?h-bv:position.y<2.5?h-bv*.12:h;
  vec2 to=normalize((inverse(modelMatrix)*vec4(cameraPosition,1.)).xz-cell+1e-4);mat2 rt=turn>.5?mat2(to.x,to.y,-to.y,to.x):mat2(1.);vec2 xz=rt*position.xz;
  transformed=vec3(cell.x+xz.x*uR,y,cell.y+xz.y*uR);`;

export function field({ pts, r, n = 7, fine = true, base, tip, hot, city = '#ffc27a' }) {
  const g = pinGeo(n, fine), N = pts.length, cell = new Float32Array(N * 2), aH = new Float32Array(N * 4), aS = new Float32Array(N * 4), aT = new Float32Array(N * 4), R = rng(9);
  pts.forEach((p, i) => { cell[i * 2] = p.x; cell[i * 2 + 1] = p.z; aH.set([p.h, p.city || 0, p.nb ?? p.h, R()], i * 4); if (p.s) { aS.set(p.s.slice(0, 4), i * 4); aT.set(p.s.slice(4, 8), i * 4); } });
  for (const [k, a, s] of [['cell', cell, 2], ['aH', aH, 4], ['aS', aS, 4], ['aT', aT, 4]]) g.setAttribute(k, new T.InstancedBufferAttribute(a, s)); g.instanceCount = N;
  const v = x => ({ value: x }), own = { uR: v(r), uAmp: v(1), uHi: v(7), uRise: v(new T.Vector4(0, 0, 1e4, 16)), uWa: v(new T.Vector4()), uWb: v(new T.Vector4()), uBase: v(lin(base)), uTip: v(lin(tip)), uHot: v(lin(hot)), uCity: v(lin(city)), uDim: v(0), uOwn: v(0) };
  const m = new T.Mesh(g, mat({ gloss: .5, rough: .38, own, key: 'pin', vertexColors: false, vhead: ATT, norm: 'vec2 tn=normalize((inverse(modelMatrix)*vec4(cameraPosition,1.)).xz-cell+1e-4);if(turn>.5)objectNormal.xz=mat2(tn.x,tn.y,-tn.y,tn.x)*objectNormal.xz;', vert: GROW + 'vP=vec4(h,sec,aH.y,aH.w);vNb=(aH.z+sec*uHi*.92)*uAmp;',
    head: 'varying vec4 vP;varying float vNb;uniform vec3 uBase,uTip,uHot,uCity;uniform float uDim,uHi,uOwn;',
    albedo: `float top=smoothstep(vP.x-2.4,vP.x,vWorld.y),he=clamp(vP.y,0.,1.),rel=clamp(vNb*.16,0.,1.);
      alb=mix(uBase,uTip,clamp(rel*.75+he,0.,1.)*top)*(.9+.2*vP.w);alb=mix(alb,uHot,he*he*top*.75);alb=mix(alb,uBase*.6,uDim);
      occ=mix(.16,1.,smoothstep(vNb-2.2,vNb+.5,vWorld.y));
      float lampje=step(.74,vP.w)*vP.z*smoothstep(vP.x-.5,vP.x-.1,vWorld.y);
      emi+=(uHot*he*top*(.10+.55*uNight)+uCity*lampje*(.06+.95*uNight)+uTip*uOwn*top*.35)*(1.-uDim);emi+=uScanC*scanAt(vWorld.xz)*.55*top;` }));
  const d = new T.MeshDepthMaterial(); d.onBeforeCompile = s => { Object.assign(s.uniforms, own, { uScan: U.uScan }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + ATT.replace('varying vec4 vP;varying float vNb;', '')).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + GROW); }; d.customProgramCacheKey = () => 'pind';
  m.customDepthMaterial = d; m.material.shadowSide = T.DoubleSide; m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.userData = { ...own, n: N }; return m;
}

/* zeshoekig raster van punten op het land, met hoogte per punt */
function grid(polys, s, fn, keep = () => true) {
  const [x0, z0, x1, z1] = bounds(polys), out = [], ix = new Map(), dz = s * .866; let j = 0;
  for (let z = Math.floor(z0 / dz) * dz; z <= z1; z += dz, j++) { let i = 0; for (let x = Math.floor(x0 / s) * s + (j & 1) * s / 2; x <= x1; x += s, i++) if (inside(polys, x, z) && keep(x, z)) { const p = { x, z, ...fn(x, z) }; ix.set(i + ',' + j, p); p.i = i; p.j = j; out.push(p); } }
  for (const p of out) { const o = p.j & 1; let a = 0, n = 0; for (const [i, k] of [[-1, 0], [1, 0], [o ? 0 : -1, -1], [o ? 1 : 0, -1], [o ? 0 : -1, 1], [o ? 1 : 0, 1]]) { a += ix.get(p.i + i + ',' + (p.j + k))?.h ?? .2; n++; } p.nb = a / n; } return out;
}

export function makeLands(small) {
  const L = Object.fromEntries(Object.entries(GEO.land).map(([k, v]) => [k, unpack(v)])), P = GEO.places, K = GEO.ranges, R = rng(4), group = new T.Group(), f = {};
  const add = (k, o) => { f[k] = field(o); f[k].userData.key = k; group.add(f[k]); return f[k]; };
  const bump = (x, z, [cx, cz], w) => Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / (w * w));

  /* Nederland, grote kaart voor de eerste scènes: steden steken erboven uit */
  const T0 = P.nld, towns = [[T0.rotterdam, 5.2, 3.4], [T0.maasvlakte, 3.4, 2.6], [T0.amsterdam, 5, 4], [T0.denhaag, 2.6, 2.6], [T0.utrecht, 3.4, 3], [T0.eindhoven, 3.6, 3.4], [T0.groningen, 2.2, 2.4], [T0.twente, 2, 2.6]], sN = small ? 1.3 : .94;
  add('nld', { r: sN * .455, n: small ? 6 : 8, base: '#33507a', tip: '#8fb2d9', hot: '#ffb45e', pts: grid(L.nld, sN, (x, z) => { let c = 0, h = .75 + Math.max(0, bump(x, z, T0.veluwe, 14) * 1.1); for (const [p, a, w] of towns) { const b = bump(x, z, p, w * 1.35); c = Math.max(c, b); h += a * b * (.35 + R() * .85); } return { h, city: c > .12 ? Math.min(1, c * 1.6) : 0 }; }) });
  add('nei', { r: sN * .455 * 1.8, n: 6, fine: false, base: '#1b2b45', tip: '#2b4164', hot: '#fff', pts: grid(L.nei, sN * 1.8, () => ({ h: .35 + R() * .1 }), (x, z) => x < 112 && z > -80 && z < 72) });

  /* wereldkaart: alles rustig, alleen Nederland en Mexico hebben kleur */
  const sB = small ? 3.1 : 2.15, rel = (list, w, k) => { const l = list.map(n => ridge(K[n], w)); return (x, z) => .7 + l.reduce((a, q) => Math.max(a, q(x, z)), 0) * k; };
  const nb = rel(['rockies', 'coast', 'appal'], 9, .42); add('noord', { r: sB * .455, n: 6, fine: !small, base: '#2f4768', tip: '#6f8fb5', hot: '#fff', pts: ['usa', 'can'].flatMap(c => grid(L[c], sB, (x, z) => ({ h: nb(x, z) }))) });
  const an = rel(['andes'], 9, .42), ou = rel(['alps', 'scand', 'atlas', 'ethio', 'drak', 'cauc'].filter(k => K[k]), 9, .45);
  add('rest', { r: sB * 1.12 * .455, n: 5, fine: false, base: '#26395a', tip: '#587499', hot: '#fff', pts: [...grid(L.cam, sB * .8, () => ({ h: .6 })), ...grid(L.sam, sB * 1.12, (x, z) => ({ h: an(x, z) })), ...grid(L.grl, sB * 1.12, () => ({ h: .8 }))] });
  add('old', { r: sB * 1.12 * .455, n: 5, fine: false, base: '#26395a', tip: '#587499', hot: '#fff', pts: grid(L.old, sB * 1.12, (x, z) => ({ h: ou(x, z) }), (x, z) => x < 225 && z < 300) });
  add('hol', { r: .40, n: 6, base: '#c9742a', tip: '#ffb868', hot: '#ffd9a6', pts: grid(L.hol, .88, () => ({ h: 1.6 + R() * .5 })) }).userData.uOwn.value = 1;

  /* Mexico: fijn raster. Per sector lichten de streken op waar die sector sterk is (SPOTS in story.js) */
  const sM = small ? 1.05 : .74, si = ridge(K.smocc, 6.5), so = ridge(K.smori, 5), city = ['cdmx', 'monterrey', 'guadalajara', 'queretaro', 'puebla', 'tijuana', 'veracruz'].map(k => P.mex[k]);
  add('mex', { r: sM * .455, n: small ? 6 : 8, base: '#0d3b3c', tip: '#2fa37f', hot: '#a8ffd8', pts: grid(L.mex, sM, (x, z) => { const c = Math.max(...city.map((p, i) => bump(x, z, p, i ? 2 : 3))); return { h: .8 + si(x, z) * .38 + so(x, z) * .40 + c * (.5 + R() * 1.1), city: c > .2 ? c : 0, s: SECT.map(s => s === 'other' ? .30 : Math.min(1, SPOTS[s].reduce((a, [p, w, k = 1]) => Math.max(a, k * bump(x, z, p, w)), 0))) }; }) });

  /* hoogte van een plek in Mexico bij een gekozen sector, voor de labels */
  const W = SECT.map(() => 0);
  return {
    f, group, W, polys: L,
    /* w: gewenste sterkte per sector; k: hoe snel */
    sector(s, k, a = 1) { SECT.forEach((q, i) => { W[i] += ((q === s ? a : 0) - W[i]) * k; }); f.mex.userData.uWa.value.fromArray(W, 0); f.mex.userData.uWb.value.fromArray(W, 4); }
  };
}

/* Bakens: ronde groepen pinnen die naast de route uit het water komen, één per vraag */
export function makeBeacons(n = 4) {
  const g = new T.Group(); g.userData.items = [];
  for (let b = 0; b < n; b++) {
    /* een gladde heuvel van fijne pinnen, in dezelfde vorm als het reliëf in Mexico */
    const pts = [], q = .58, hoog = d => 5.6 * Math.exp(-d * d / 6.2); for (let j = -11; j <= 11; j++) for (let i = -10; i <= 10; i++) { const x = (i + (j & 1) * .5) * q, z = j * q * .866, d = Math.hypot(x, z); if (d < 5.2) pts.push({ x, z, h: .45 + hoog(d), nb: .45 + hoog(d + .4), s: [Math.exp(-d * d / 7), 0, 0, 0, 0, 0, 0, 0] }); }
    const m = field({ pts, r: q * .455, n: 8, base: '#14305a', tip: '#3f86c9', hot: '#bfe8ff' }); m.userData.uHi.value = 0; m.userData.s = 0; m.userData.uRise.value.set(0, 0, 0, 4); m.visible = false; g.add(m); g.userData.items.push(m);
  } return g;
}

/* De route: een fijne lichtlijn op het water met pulsen in de gekozen richting */
export function makeRoute() {
  const cv = new T.CatmullRomCurve3([...ROUTES.nl, ...ROUTES.mex.slice(1)].map(p => new T.Vector3(p[0], 0, p[1]))), n = 260, pos = [], uv = [], side = [], id = [], len = cv.getLength();
  for (let i = 0; i <= n; i++) { const p = cv.getPointAt(i / n), t = cv.getTangentAt(i / n); pos.push(p.x, .5, p.z, p.x, .5, p.z); side.push(-t.z, t.x, t.z, -t.x); uv.push(i / n, 0, i / n, 1); if (i < n) id.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
  const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); b.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); b.setAttribute('side', new T.Float32BufferAttribute(side, 2)); b.setIndex(id);
  const u = { uTime: U.uTime, uW: { value: 1 }, uDraw: { value: 1 }, uFade: { value: 0 }, uFlow: { value: 1 }, uC: { value: new T.Color('#ffd9a4') } };
  const m = new T.Mesh(b, new T.ShaderMaterial({ uniforms: u, transparent: true, premultipliedAlpha: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending,
    vertexShader: 'attribute vec2 side;varying vec2 vU;uniform float uW;void main(){vU=uv;vec3 p=position;p.xz+=side*uW*3.;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
    fragmentShader: `varying vec2 vU;uniform float uTime,uDraw,uFade,uFlow;uniform vec3 uC;void main(){float c=abs(vU.y-.5)*2.,w=fwidth(c),core=smoothstep(.065+w,.065-w*.3,c),halo=exp(-c*c*11.)*.16;
      float x=vU.x*3.-uTime*.16*sign(uFlow+.001),q=fract(uFlow>=0.?x:-x),pu=pow(q,9.);float e=step(vU.x,uDraw)*smoothstep(0.,.02,vU.x)*smoothstep(1.,.985,vU.x);
      gl_FragColor=vec4(uC*((core*.26+halo*.45)+(core*1.1+halo*3.2)*pu)*e*uFade,0.);}` }));
  m.frustumCulled = false; m.renderOrder = 3; m.userData = { ...u, curve: cv, len }; return m;
}

/* Waas: een glad verloop achter de tekst.
   uV = sterkte links, rechts, onder; uR = tot welke hoogte het onderste verloop reikt, uF = hoe lang het verloop is, uK = donkerder lucht achter de kop op een telefoon */
export function makeVeil() {
  const u = { uV: { value: new T.Vector3() }, uR: { value: .66 }, uF: { value: .3 }, uK: { value: 0 }, uVC: { value: new T.Color() }, uVig: { value: 1 } };
  const m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: { ...U, ...u }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vQ;void main(){vQ=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `varying vec2 vQ;uniform vec3 uV,uVC;uniform float uR,uF,uK,uVig;${GLSL}
      void main(){float l=uV.x*smoothstep(.70,.05,vQ.x),r=uV.y*smoothstep(.32,.90,vQ.x),b=uV.z*smoothstep(uR,uR-uF,vQ.y);
        float a=max(max(l,r),b),k=uK*smoothstep(.58,.80,vQ.y)*(1.-a);vec2 c=vQ-.5;float vg=smoothstep(.35,.95,length(c*vec2(1.,.9)))*.34*uVig*(1.-a);float s=max(a+k+vg,.0001);
        gl_FragColor=vec4((uVC*a+vec3(.03,.07,.16)*k+vec3(.01,.02,.05)*vg)/s,min(1.,a+k+vg)+tint()*2.*step(.002,s));}` }));
  m.frustumCulled = false; m.renderOrder = 90; m.userData = u; return m;
}
