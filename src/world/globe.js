/* De wereldbol: alle landen als dun reliëf op een lichte bol, met de drie routes vanuit Nederland. */
import * as T from 'three';
import ATLAS from './atlas.json';

const R = 100, D = Math.PI / 180;
export const ll = (lon, lat, r = R, out = new T.Vector3()) => out.set(Math.cos(lat * D) * Math.sin(lon * D) * r, Math.sin(lat * D) * r, Math.cos(lat * D) * Math.cos(lon * D) * r);
export const SPOT = { nld: [4.9, 52.2], can: [-79.4, 43.7], usa: [-74, 40.7], mex: [-99.1, 19.4] };
export const LABEL = { nld: [8, 53], can: [-103, 57], usa: [-100, 40], mex: [-103, 24], later: [-59, -12] };

/* veelhoek in lengte/breedte naar driehoeken op de bol; lange randen worden gehalveerd zodat het vlak de bol volgt */
function cap(polys, r, r0) {
  const pos = [], nor = [], v = new T.Vector3(), put = (p, rad, n) => { ll(p[0], p[1], rad, v); pos.push(v.x, v.y, v.z); n ? nor.push(n.x, n.y, n.z) : nor.push(v.x / rad, v.y / rad, v.z / rad); };
  const len = (a, b) => Math.hypot((a[0] - b[0]) * Math.cos((a[1] + b[1]) / 2 * D), a[1] - b[1]), mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const tri = (a, b, c) => { const ab = len(a, b), bc = len(b, c), ca = len(c, a), m = Math.max(ab, bc, ca); if (m > 5) { if (m === ab) { const q = mid(a, b); tri(a, q, c); tri(q, b, c); } else if (m === bc) { const q = mid(b, c); tri(a, b, q); tri(a, q, c); } else { const q = mid(c, a); tri(a, b, q); tri(q, b, c); } } else { put(a, r); put(b, r); put(c, r); } };
  const n = new T.Vector3(), w = new T.Vector3();
  for (const poly of polys) {
    const rings = poly.map(q => q.map(p => new T.Vector2(...p))); if (T.ShapeUtils.isClockWise(rings[0])) rings[0].reverse(); rings.slice(1).forEach(h => T.ShapeUtils.isClockWise(h) || h.reverse());
    const all = rings.flat().map(p => [p.x, p.y]); for (const [a, b, c] of T.ShapeUtils.triangulateShape(rings[0], rings.slice(1))) tri(all[a], all[b], all[c]);
    for (const q of rings) for (let i = 0; i < q.length; i++) { const a = q[i].toArray(), b = q[(i + 1) % q.length].toArray(); ll(...a, 1, v); ll(...b, 1, w); n.subVectors(w, v).cross(v).normalize(); const N = n.clone(); put(a, r0, N); put(b, r0, N); put(b, r, N); put(a, r0, N); put(b, r, N); put(a, r, N); }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); return g;
}
const outline = (polys, r) => { const pos = [], v = new T.Vector3(); for (const poly of polys) for (const q of poly) for (let i = 0; i < q.length; i++) for (const p of [q[i], q[(i + 1) % q.length]]) { ll(p[0], p[1], r, v); pos.push(v.x, v.y, v.z); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); return g; };

export function makeGlobe() {
  const group = new T.Group(), eye = { value: new T.Vector3() }, light = { value: new T.Vector3() };
  const vs = 'varying vec3 vP,vN;void main(){vP=position;vN=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
  const mat = (color, body, extra = {}) => new T.ShaderMaterial({ uniforms: { uC: { value: new T.Color(color) }, uEye: eye, uL: light, ...extra }, vertexShader: vs, fragmentShader: `varying vec3 vP,vN;uniform vec3 uC,uEye,uL;${body}` });
  /* zee met een fijn gradennet en een zachte rand */
  group.add(new T.Mesh(new T.SphereGeometry(R, 128, 96), mat('#c6d2df', `uniform vec3 uRim;
    float line(float d,float w){float f=fwidth(d);return 1.-smoothstep(w*f,(w+1.)*f,abs(fract(d-.5)-.5));}
    void main(){vec3 n=normalize(vP),v=normalize(uEye-vP);float l=dot(n,uL)*.5+.5;vec3 c=uC*mix(.80,1.06,smoothstep(.15,1.,l));
      float lat=asin(clamp(n.y,-1.,1.))/${(15 * D).toFixed(6)},lon=atan(n.x,n.z)/${(15 * D).toFixed(6)};
      c=mix(c,uRim,max(line(lat,.1),line(lon,.1)*step(abs(lat),5.))*.38);
      c=mix(c,uRim,pow(1.-max(dot(n,v),0.),3.)*.85);gl_FragColor=vec4(c,1.);}`, { uRim: { value: new T.Color('#f6f8fa') } })));
  const land = 'void main(){vec3 n=normalize(vP),N=normalize(vN),v=normalize(uEye-vP);float top=step(.9,dot(n,N)),l=dot(n,uL)*.5+.5;vec3 c=uC*mix(.86,1.05,smoothstep(.2,1.,l))*mix(.74,1.,top);c=mix(c,vec3(.965,.973,.98),pow(1.-max(dot(n,v),0.),3.5)*.7);gl_FragColor=vec4(c,1.);}';
  const mats = {}, base = { rest: '#f7f7f5', later: '#eceef0', can: '#a9bacf', usa: '#a9bacf', mex: '#a9bacf', nld: '#1b2a49' };
  for (const k in base) {
    const m = mats[k] = mat(base[k], land); m.side = T.DoubleSide; m.userData.to = new T.Color(base[k]);
    group.add(new T.Mesh(cap(ATLAS[k], R + .9, R - .2), m));
    if (k !== 'nld') group.add(new T.LineSegments(outline(ATLAS[k], R + .93), new T.LineBasicMaterial({ color: k === 'rest' || k === 'later' ? '#c3ccd6' : '#f7f8fa' })));
  }
  /* routes: bogen vanuit Nederland, dikte in schermpunten */
  const res = { value: new T.Vector2(1, 1) }, time = { value: 0 }, arcs = {}, A = new T.Vector3(), B = new T.Vector3();
  for (const c of ['can', 'usa', 'mex']) {
    ll(...SPOT.nld, 1, A); ll(...SPOT[c], 1, B); const w = A.angleTo(B), n = 96, P = [];
    for (let i = 0; i <= n; i++) { const t = i / n, q = A.clone().multiplyScalar(Math.sin((1 - t) * w) / Math.sin(w)).addScaledVector(B, Math.sin(t * w) / Math.sin(w)); P.push(q.multiplyScalar(R + 1.4 + Math.sin(t * Math.PI) * w * 11)); }
    const pos = [], next = [], uv = [], id = []; P.forEach((q, i) => { const e = P[Math.min(n, i + 1)], b = P[Math.max(0, i - 1)], d = e.clone().sub(b); for (const s of [-1, 1]) { pos.push(q.x, q.y, q.z); next.push(d.x, d.y, d.z); uv.push(i / n, s); } if (i < n) id.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('dir', new T.Float32BufferAttribute(next, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(id);
    const u = { uOn: { value: 0 }, uDraw: { value: 1 }, uDir: { value: 1 } };
    const m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: { ...u, uRes: res, uT: time }, transparent: true, side: T.DoubleSide, depthWrite: false,
      vertexShader: 'attribute vec3 dir;uniform vec2 uRes;uniform float uOn;varying vec2 vU;void main(){vU=uv;vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+dir*.2,1.);vec2 d=normalize((b.xy/b.w-a.xy/a.w)*uRes+1e-6);a.xy+=vec2(-d.y,d.x)*uv.y*mix(1.6,3.4,uOn)/uRes*a.w;gl_Position=a;}',
      fragmentShader: 'varying vec2 vU;uniform float uOn,uDraw,uDir,uT;void main(){float x=uDir>0.?vU.x:1.-vU.x;if(x>uDraw)discard;float e=smoothstep(1.,.55,abs(vU.y));float h=smoothstep(.10,0.,abs(fract(uT*.16)*1.3-.15-x));vec3 c=mix(vec3(.39,.44,.54),vec3(.70,.30,.21),uOn);c=mix(c,vec3(.93,.62,.50),h*uOn);gl_FragColor=vec4(c,e*mix(.55,1.,uOn));}' }));
    m.renderOrder = 3; m.frustumCulled = false; group.add(m); arcs[c] = u;
  }
  /* eindpunten */
  const dots = {}; for (const c in SPOT) { const m = new T.Mesh(new T.CircleGeometry(1.5, 32), new T.MeshBasicMaterial({ color: '#b4553f' })); ll(...SPOT[c], R + 1.15, m.position); m.lookAt(m.position.clone().multiplyScalar(2)); group.add(m); dots[c] = m; }

  const tone = { sel: new T.Color('#2c3f61'), can: new T.Color(base.can), hov: new T.Color('#7d93b1') };
  return {
    group, res,
    /* sel: gekozen land of null (alle drie), hover, dir, t: hoe ver de route getekend is */
    tick(cam, dt, { sel, hover, dir, t, time: now }) {
      eye.value.copy(cam.position); light.value.copy(cam.position).normalize().add(new T.Vector3(-.35, .55, 0)).normalize(); time.value = now; const k = 1 - Math.exp(-dt * 7);
      for (const c of ['can', 'usa', 'mex']) { mats[c].uniforms.uC.value.lerp(sel === c ? tone.sel : hover === c ? tone.hov : tone.can, k); const u = arcs[c]; u.uOn.value += (+(!sel || sel === c) - u.uOn.value) * k; u.uDraw.value = !sel ? t : sel === c ? t : 1; u.uDir.value = dir; const s = !sel || sel === c ? 1 : .55; dots[c].scale.setScalar(dots[c].scale.x + (s - dots[c].scale.x) * k); }
    }
  };
}
