/* Het schip: een modern containerschip op ware verhoudingen (ongeveer 340 meter), opgebouwd in code.
   x is vooruit, y omhoog, de waterlijn ligt op y = 0. Ramen, golfplaat en plaatnaden tekent de shader. */
import * as T from 'three';
import { Kit, rng } from './build.js';
import { mat, lamps } from './look.js';

const mix = (a, b, t) => a + (b - a) * t, cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const BIG = { L: 22, B: 3.1, D: .9, deck: 1.6, rake: 1.05, rise: .42 }, SMALL = { L: 2.5, B: .78, D: .2, deck: .3, rake: .26, rise: .16 };

/* romp: t van achtersteven (0) naar boeg (1), v van kiel (0) naar dek (1), s = zijde */
function hull(H, t, v, s, out = new T.Vector3()) {
  const u = cl((t - .60) / .385), ud = cl((t - .72) / .28), a = cl((.13 - t) / .13);
  const wl = 1 - Math.pow(u, 1.75), dk = 1 - Math.pow(ud, 2.7), f = Math.pow(v, 2.1);
  const hw = H.B / 2 * mix(wl, dk, f) * (1 - a * a * (.10 + .62 * (1 - v) * (1 - v))) * mix(.8, 1, cl(v * 3));
  const bow = Math.pow(ud, 1.25);
  return out.set(-H.L / 2 + t * (H.L - H.rake) + bow * H.rake * Math.pow(v, 1.5) - a * a * .25 * v * H.B * .3, -H.D + v * (H.D + H.deck) + Math.pow(ud, 1.5) * H.rise * v, hw * s);
}
function skin(H, v0, v1, nt, nv, t0 = 0, t1 = 1, off = 0, uv = false) {
  const pos = [], idx = [], uvs = [], p = new T.Vector3();
  for (const s of [1, -1]) {
    const b = pos.length / 3;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nt; i++) { hull(H, t0 + (t1 - t0) * i / nt, v0 + (v1 - v0) * j / nv, s, p); pos.push(p.x + off * .4, p.y, p.z + off * s); uvs.push(s > 0 ? i / nt : 1 - i / nt, j / nv); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nt; i++) { const a = b + j * (nt + 1) + i, c = a + nt + 1; s > 0 ? idx.push(a, a + 1, c, a + 1, c + 1, c) : idx.push(a, c, a + 1, a + 1, c, c + 1); }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); if (uv) g.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
/* vlakken dwars op het schip: spiegel (achterkant) en dek */
function plate(H, pts) { const pos = [], [a, b, c, d] = [0, 1, 2, 3].map(() => new T.Vector3()); for (let i = 0; i + 1 < pts.length; i++) { const [t0, v0, y0] = pts[i], [t1, v1, y1] = pts[i + 1]; hull(H, t0, v0, -1, a); hull(H, t0, v0, 1, b); hull(H, t1, v1, -1, c); hull(H, t1, v1, 1, d); a.y += y0; b.y += y0; c.y += y1; d.y += y1; for (const w of [a, b, d, a, d, c]) pos.push(w.x, w.y, w.z); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g; }

/* het echte logo op de romp, iets aangezet zodat het op afstand leesbaar blijft */
function nameTexture(img) {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 400; const x = c.getContext('2d');
  if (img) { const w = 1880, h = w * img.height / img.width, y = (400 - h) / 2; for (let i = 0; i < 16; i++) x.drawImage(img, 84 + Math.cos(i / 16 * 6.283) * 4.5, y + Math.sin(i / 16 * 6.283) * 4.5, w, h); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#eef2f5'; x.fillRect(0, 0, 2048, 400); }
  const t = new T.CanvasTexture(c); t.anisotropy = 8; return t;
}

const HULL = `{float y=vLoc.y,w=fwidth(y)*.7+.002;vec3 navy=alb;
  alb=mix(vec3(.22,.045,.032),navy,smoothstep(.17-w,.17+w,y));alb=mix(alb,vec3(.72,.75,.78),smoothstep(.17-w,.17+w,y)*smoothstep(.205+w,.205-w,y));
  float f=smoothstep(.05,.012,fwidth(vLoc.x)),sx=abs(fract(vLoc.x*.62)-.5),sy=abs(fract(y*2.1)-.5);alb*=1.-f*.10*max(smoothstep(.492,.499,sx),smoothstep(.485,.497,sy));gl*=mix(.35,1.,smoothstep(.1,.24,y));}`;
/* ramen in rijen: aan de voor- en achterkant van de opbouw, 's nachts brandt een deel */
const HOUSE = `{vec2 q=vec2(vLoc.z,vLoc.y)*vec2(6.2,4.35);if(abs(N.x)<.6)q=vec2(vLoc.x*5.2,q.y);
  if(vLoc.y>1.95&&vLoc.y<BRUG&&abs(N.y)<.4){vec2 f=fract(q),fw=fwidth(q);float pn=smoothstep(.24-fw.x,.24+fw.x,f.x)*smoothstep(.76+fw.x,.76-fw.x,f.x)*smoothstep(.34-fw.y,.34+fw.y,f.y)*smoothstep(.72+fw.y,.72-fw.y,f.y);
    float on=step(.42,h21(floor(q)+7.));alb=mix(alb,vec3(.02,.03,.045),pn);gl=mix(gl,1.4,pn);ro=mix(ro,.1,pn);emi+=vec3(1.,.72,.40)*pn*on*(.05+uNight*1.5);
    alb*=1.-.22*smoothstep(.93,.985,f.y);}}`;
/* golfplaat, randen en deuren van een container */
const BOX = `{vec3 h=vec3(.395,.0835,.0815);vec3 q=vLoc/h;float px=fwidth(vLoc.x)+fwidth(vLoc.y)+fwidth(vLoc.z),nb=smoothstep(.022,.006,px);
  float ex=smoothstep(.985,.955,abs(q.x)),ey=smoothstep(.97,.86,abs(q.y)),ez=smoothstep(.97,.86,abs(q.z));vec3 A=abs(vLN);
  float in1=A.z>.5?ex*ey:A.x>.5?ey*ez:ex*ez;alb*=mix(.58,1.,mix(.86,in1,smoothstep(.05,.012,px)));
  if(nb>.01&&A.x<.5){float c=cos(vLoc.x*132.);N=normalize(N+vWX*c*.42*nb*in1);alb*=1.-.16*nb*in1*(c*.5+.5);}
  if(A.x>.5){float b=smoothstep(.03,.0,abs(abs(q.z)-.45)-.03)+smoothstep(.04,.0,abs(q.z));alb*=1.-.30*b*nb*ey;}
  alb*=.92+.16*h21(vec2(vCol.x*9.+vCol.y,vCol.z*5.));}`;

export function makeShip(logo) {
  const ship = new T.Group(), H = BIG, dk = H.deck, shadow = m => { m.castShadow = m.receiveShadow = true; ship.add(m); return m; };
  /* romp */
  const h = new Kit(); h.add(skin(H, 0, 1, 130, 16), '#16264a').add(plate(H, Array.from({ length: 9 }, (_, i) => [0, i / 8, 0])), '#16264a');
  shadow(h.mesh(mat({ side: T.DoubleSide, gloss: 1, rough: .22, dent: .05, albedo: HULL, key: 'romp' })));
  shadow(new T.Mesh(skin(H, .53, .895, 40, 6, .60, .815, .014, true), mat({ vertexColors: false, map: nameTexture(logo), transparent: true, polygonOffset: true, polygonOffsetFactor: -2, gloss: .6, rough: .35, key: 'naam' }))).castShadow = false;

  /* dek, reling, voorschip */
  const k = new Kit(), rail = '#cfd6db', p = new T.Vector3(), q = new T.Vector3();
  k.add(plate(H, Array.from({ length: 61 }, (_, i) => [i / 60, 1, -.05])), '#39434f');
  for (const s of [1, -1]) for (let i = 0; i < 96; i++) { hull(H, i / 96, 1, s, p); hull(H, (i + 1) / 96, 1, s, q); const z = s * .03, b = i > 80 ? .20 : .13; k.beam(p.x, p.y + .005, p.z - z, q.x, q.y + .005, q.z - z, .035, '#dfe4e8'); if (i > 80) { k.beam(p.x, p.y + .09, p.z - z, q.x, q.y + .09, q.z - z, .02, '#1c2c50'); k.beam(p.x, p.y + b, p.z - z, q.x, q.y + b, q.z - z, .016, rail); } else { k.beam(p.x, p.y + b, p.z - z, q.x, q.y + b, q.z - z, .012, rail); if (i % 2) k.box(.012, b, .012, rail, p.x, p.y, p.z - z); } }
  const fy = dk + .30; // bak
  k.box(.05, .42, 2.35, '#c3ccd4', 8.65, dk + .1, 0).cyl(.045, .022, 1.75, '#e6eaed', 9.75, fy, 0, 10).box(.025, .025, .5, '#e6eaed', 9.75, fy + 1.2, 0).box(.12, .05, .16, '#e6eaed', 9.75, fy + 1.05, 0);
  for (const s of [1, -1]) k.cyl(.075, .075, .34, '#2b3645', 9.35, fy - .02, s * .28, 12).box(.24, .12, .2, '#6b7785', 9.12, fy - .06, s * .30).cyl(.03, .03, .13, '#2b3645', 8.9, dk + .06, s * .72, 8).cyl(.03, .03, .13, '#2b3645', -10.6, dk - .02, s * 1.1, 8);

  /* containervakken: [x, aantal lagen]. Tussen de vakken staan sjorbruggen */
  const BR = 3.55, FU = -6.15, bays = []; for (let x = -10.25; x < 8.3; x += .865) if (Math.abs(x - BR) > .72 && Math.abs(x - FU) > .80) bays.push(x);
  const w = .163, hh = .167, y0 = dk + .15, r = rng(23), list = [], halfAt = x => { let t = cl((x + H.L / 2) / (H.L - H.rake)); hull(H, t, 1, 1, p); return p.z; };
  bays.forEach((x, b) => {
    const n = Math.min(18, Math.floor((Math.min(halfAt(x + .42), halfAt(x - .42)) - .06) * 2 / w)), fwd = x > BR, top = fwd ? Math.round(mix(7.4, 4.4, (x - BR) / 5)) : x < FU ? 7 : 8 - (Math.abs(b - 9) > 4 ? 1 : 0);
    const cols = Array.from({ length: n }, (_, i) => top - (Math.floor(rng(b * 7 + (i / 4 | 0))() * 2.3) === 2 ? 1 : 0) - (r() < .05 ? 1 : 0)), prev = bays[b - 1] === undefined || x - bays[b - 1] > 1, next = bays[b + 1] === undefined || bays[b + 1] - x > 1;
    for (let i = 0; i < n; i++) for (let t = 0; t < cols[i]; t++) if (prev || next || t > cols[i] - 3 || i < 2 || i > n - 3 || t >= Math.min(cols[i - 1] ?? 0, cols[i + 1] ?? 0) - 1) list.push([x, y0 + (t + .5) * hh, (i - (n - 1) / 2) * w, b, i, t]);
    k.box(.8, .1, n * w, '#2b3440', x, dk - .03, 0); if (!next) { const g = x + .4325; for (const y of [.52, 1.02]) k.box(.022, .022, n * w, '#8e9aa6', g, dk + y, 0); for (let i = 0; i <= 6; i++) k.box(.018, 1.04, .018, '#8e9aa6', g, dk, (i / 6 - .5) * n * w); }
  });
  /* rustig kleurenpalet: blauw, grijs en wit, met af en toe rood. Reders laden in blokken, dus dezelfde kleur staat vaak bij elkaar */
  const C = ['#1b3358', '#1b3358', '#1b3358', '#284f7c', '#284f7c', '#284f7c', '#3d6c97', '#cfd6db', '#cfd6db', '#e6eaec', '#8492a0', '#5a6673', '#242e3b', '#242e3b', '#242e3b', '#8f3226', '#8f3226', '#b98d4e'];
  const im = new T.InstancedMesh(new Kit().box(.79, .167, .163, '#fff', 0, -.0835, 0).geo(), mat({ gloss: .45, rough: .42, albedo: BOX, key: 'kist', vhead: 'varying vec3 vLN,vWX,vCol;', norm: 'vLN=normal;vWX=mat3(modelMatrix)*vec3(1.,0.,0.);', vert: '\n#ifdef USE_INSTANCING_COLOR\nvCol=instanceColor;\n#else\nvCol=vec3(1.);\n#endif\n', head: 'varying vec3 vLN,vWX,vCol;' }), list.length), M = new T.Matrix4();
  list.forEach(([x, y, z, b, i, t], j) => { im.setMatrixAt(j, M.makeTranslation(x, y, z)); const s = r() < .62 ? rng(b * 131 + (i / 5 | 0) * 17 + (t / 3 | 0) * 5)() : r(); im.setColorAt(j, new T.Color(C[Math.floor(s * C.length)])); }); shadow(im); im.frustumCulled = false;

  /* brug */
  const o = new Kit(), W = '#e8ecee', top = 4.35;
  o.box(.60, top - dk, 2.86, W, BR, dk, 0).box(.74, .035, 3.0, '#d5dbdf', BR, dk + .95, 0).box(.36, .9, 2.5, W, BR - .42, dk, 0);
  for (let y = dk + 1.4; y < top - .1; y += .46) o.box(.66, .022, 2.92, '#cfd6da', BR, y, 0);
  shadow(o.mesh(mat({ gloss: .5, rough: .4, albedo: HOUSE.replace('BRUG', (top - .12).toFixed(2)), key: 'huis' })));
  k.box(.70, .05, 3.5, W, BR + .03, top, 0).box(.86, .06, 3.62, W, BR + .05, top + .37, 0).box(.5, .10, 1.1, W, BR - .08, top + .43, 0); // brugdek met vleugels en dak
  for (const s of [1, -1]) k.box(.5, .035, .3, W, BR - .05, top - .28, s * 1.55).beam(BR, top - .6, s * 1.42, BR, top, s * 1.72, .04, W);
  k.cyl(.035, .02, 1.0, W, BR - .1, top + .5, 0, 8).box(.05, .04, .62, W, BR - .1, top + .98, 0).box(.05, .03, .36, W, BR - .1, top + 1.24, 0).box(.05, .05, .5, '#27313d', BR + .1, top + .64, 0).cyl(.008, .008, .7, W, BR - .25, top + .5, .9, 5).cyl(.008, .008, .55, W, BR - .25, top + .5, -.9, 5);
  for (const [z, d] of [[.62, .13], [-.62, .13], [1.15, .085]]) k.add(new T.SphereGeometry(d, 16, 12), '#f2f4f5', BR - .05, top + .43 + d, z);
  /* machinekamer en schoorsteen */
  k.box(.86, 2.15, 1.7, W, FU, dk, 0).box(.92, .03, 1.78, '#cfd6da', FU, dk + 2.15, 0).box(.62, .85, 1.0, '#16264a', FU - .02, dk + 2.18, 0).box(.63, .16, 1.01, '#a63c28', FU - .02, dk + 2.62, 0).box(.86, 1.4, 2.7, W, FU, dk, 0);
  for (let i = 0; i < 4; i++) k.cyl(.05, .05, .2, '#11161d', FU - .18 + (i % 2) * .3, dk + 3.02, (i < 2 ? .2 : -.2), 10);
  /* reddingsboten */
  for (const s of [1, -1]) k.add(new T.CapsuleGeometry(.10, .34, 6, 12).rotateZ(Math.PI / 2), '#d2572c', FU - .02, dk + 1.0, s * 1.5);
  k.box(.6, .02, .5, '#8e9aa6', FU, dk + .84, 1.5).box(.6, .02, .5, '#8e9aa6', FU, dk + .84, -1.5);
  shadow(k.mesh(mat({ gloss: .45, rough: .42, key: 'los' })));
  /* glas van de brug, rondom */
  const gk = new Kit(); gk.box(.72, .32, 3.4, '#0b1420', BR + .04, top + .05, 0); const gm = mat({ gloss: 2.2, rough: .08, own: { uLit: { value: 1 } }, head: 'uniform float uLit;', albedo: '{float s=abs(N.x)>.5?vLoc.z:vLoc.x;float f=abs(fract(s*5.)-.5);alb=mix(alb,vec3(.55),smoothstep(.455,.475,f));emi+=vec3(1.,.70,.38)*uNight*.55*smoothstep(.45,.40,f)*(.4+.6*vn(vec2(s*2.,3.)));}', key: 'glas' }); shadow(gk.mesh(gm));

  /* lichten: toplichten, dekverlichting, rood en groen boordlicht */
  const l = [[9.75, fy + 1.8, 0, '#fff4dc', 1.5], [BR - .1, top + 1.52, 0, '#fff4dc', 1.7], [BR - .1, top + 1.26, .18, '#ff5a3c', .7, 1], [BR, top + .2, 1.78, '#38e08a', .8], [BR, top + .2, -1.78, '#ff4b38', .8], [-11, dk + .25, 0, '#fff4dc', .9]];
  for (const x of [BR + .4, FU + .5, FU - .5]) for (const z of [-1.1, 0, 1.1]) l.push([x, x > 0 ? top - .1 : dk + 2.0, z, '#ffd9a0', .8]);
  for (let i = 0; i < 9; i++) for (const s of [1, -1]) { hull(H, .06 + i * .098, 1, s, p); l.push([p.x, p.y + .10, p.z * .985, '#ffc98a', .42]); }
  const lp = lamps(l, .12); ship.add(lp); ship.userData.lamps = lp; return ship;
}

/* loodsboot: slank en snel, zelfde romplijn in het klein */
export function makePilot() {
  const g = new T.Group(), H = SMALL, h = new Kit(); h.add(skin(H, 0, 1, 40, 8), '#c4472e').add(plate(H, [[0, 0, 0], [0, .5, 0], [0, 1, 0]]), '#c4472e');
  const a = h.mesh(mat({ side: T.DoubleSide, gloss: 1, rough: .2, key: 'romp2', albedo: 'alb=mix(vec3(.012,.02,.05),alb,smoothstep(.055,.07,vLoc.y));' }));
  const k = new Kit(); k.add(plate(H, Array.from({ length: 13 }, (_, i) => [i / 12, 1, -.02])), '#3a4552').box(1.0, .16, .56, '#eef1f3', -.1, .3, 0).box(.62, .2, .5, '#0d1622', .0, .46, 0).box(.70, .03, .56, '#eef1f3', -.02, .66, 0).cyl(.012, .008, .5, '#eef1f3', -.2, .69, 0, 6).box(.02, .015, .22, '#eef1f3', -.2, .98, 0);
  for (const s of [1, -1]) k.beam(-1.1, .46, s * .33, .9, .52, s * .20, .012, '#dfe4e8');
  g.add(a, k.mesh(mat({ gloss: .9, rough: .25, key: 'los' })), lamps([[-.2, 1.2, 0, '#fff4dc', .7], [.35, .55, 0, '#ffd9a0', .5], [-.2, 1.05, .1, '#ff5a3c', .4, 1]], .3)); a.castShadow = true; return g;
}
