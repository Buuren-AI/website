import * as T from 'three';
import { U } from './poster.js';
import { makeSea, makeSky, shipU } from './sea.js';
import { makeShip, makePilot } from './ship.js';
import { makeLands, makeLighthouse, TOPICS, GEO } from './land.js';
import { makeGlobe, ll, LABEL } from './globe.js';
import { CH, SAIL, HEAD } from './story.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const COLS = { top: 'uTop', mid: 'uMid', hor: 'uHor', sun: 'uSun', lt: 'uLight', sd: 'uShade', deep: 'uDeep', sea: 'uSea', crest: 'uCrest', shal: 'uShal' };
const NUMS = { fog: 'uFog', night: 'uNight', cloud: 'uCloud', glow: 'uGlow' };
const loadTex = u => new Promise((ok, no) => new T.TextureLoader().load(u, t => { t.generateMipmaps = false; t.minFilter = T.LinearFilter; ok(t); }, undefined, no));
const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
export const PAPER = '#eef1f4';

export async function createWorld(canvas, { base = '/assets/sea/', logo = '/assets/logo.svg', small = false, reduced = false } = {}) {
  const rd = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  rd.outputColorSpace = T.LinearSRGBColorSpace; rd.shadowMap.enabled = true; rd.shadowMap.type = T.PCFShadowMap; rd.setClearColor(PAPER); rd.autoClear = false;
  const logoImg = new Image(); logoImg.src = logo;
  const [na, nl] = await Promise.all([loadTex(base + 'coast-na.png'), loadTex(base + 'coast-nl.png'), logoImg.decode().catch(() => { })]);
  const coasts = { na: { tex: na, box: GEO.boxNA }, nl: { tex: nl, box: GEO.boxNL } };
  const pause = () => new Promise(r => setTimeout(r)); // laat de pagina ademen tijdens het bouwen

  /* de zeebeelden */
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, .3, 1600);
  const sun = new T.DirectionalLight('#fff', Math.PI); sun.castShadow = true; sun.shadow.mapSize.setScalar(small ? 1024 : 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .04; sun.shadow.radius = 3; scene.add(sun, sun.target);
  scene.add(makeSky()); const sea = makeSea(coasts, small); scene.add(sea); await pause();
  const ship = makeShip(logoImg.width ? logoImg : null); scene.add(ship); await pause();
  const lands = makeLands(coasts, small), house = makeLighthouse(), pilot = makePilot(); house.position.set(-143, 0, -12); scene.add(lands.group, house, pilot); await pause();

  /* de wereldbol, met een sluier voor de overgang */
  const gs = new T.Scene(), gcam = new T.PerspectiveCamera(26, 1, 10, 900), globe = makeGlobe(); gs.add(globe.group);
  const veil = new T.Scene(), vm = new T.ShaderMaterial({ uniforms: { uC: { value: new T.Color(PAPER) }, uA: { value: 0 } }, transparent: true, depthTest: false, depthWrite: false, vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform vec3 uC;uniform float uA;void main(){gl_FragColor=vec4(uC,uA);}' }), vq = new T.Mesh(new T.PlaneGeometry(2, 2), vm); vq.frustumCulled = false; veil.add(vq);

  let W = 1, H = 1, portrait = false, dm = 0;
  const api = { p: 0, hover: null, mouse: [0, 0], topics: TOPICS, drag: [0, 0], demo: { on: false, c: 'mex', dir: 1, t: 1, x: .5, y: .5, r: .4 } };
  api.globe = false; // of de bol nu in beeld is
  api.size = (w, h, ratio) => { W = w; H = h; portrait = w / h < .8; rd.setPixelRatio(ratio); rd.setSize(w, h, false); globe.res.value.set(w, h); U.uPx.value = 1; };
  const tmpA = new T.Color(), tmpB = new T.Color(), v = new T.Vector3(), look = new T.Vector3(), pos = new T.Vector3(), foc = new T.Vector3(), m = [0, 0], LAST = CH.length - 1;
  const key = i => { const c = CH[clamp(i, 0, LAST)]; return portrait && c.m ? { ...c, ...c.m } : c; };
  const sail = p => { const i = clamp(Math.floor(p), 0, SAIL.length - 2), t = clamp(p - i), g = j => SAIL[clamp(j, 0, SAIL.length - 1)]; return [0, 1].map(a => cr(g(i - 1)[a], g(i)[a], g(i + 1)[a], g(i + 2)[a], t)); };

  function drawSea(p, time, dt, T0) {
    const i = Math.min(Math.floor(p), LAST - 1), f = p - i, t = ss(0, 1, f), a = key(i), b = key(i + 1);
    U.uTime.value = T0; U.uSeed.value = 0;
    for (const k in COLS) U[COLS[k]].value.copy(tmpA.set(a[k])).lerp(tmpB.set(b[k]), t);
    for (const k in NUMS) U[NUMS[k]].value = lerp(a[k], b[k], t);
    U.uSunDir.value.set(...a.sunAt).normalize().lerp(v.set(...b.sunAt).normalize(), t); if (U.uSunDir.value.lengthSq() < .05) U.uSunDir.value.y += .4; U.uSunDir.value.normalize();
    /* schip */
    const [sx, sz] = sail(p), hi = lerp(HEAD[i], HEAD[i + 1], t);
    ship.position.set(sx, Math.sin(T0 * .8) * .05, sz); ship.rotation.set(Math.sin(T0 * .55) * .008, hi, Math.sin(T0 * .7) * .006, 'YXZ');
    shipU.uShip.value.set(sx, sz, Math.cos(hi), -Math.sin(hi)); shipU.uWake.value = 1 - ss(2.6, 3, p) * .55; ship.userData.bow.visible = p < 2.8;
    /* camera */
    const at = (k, o) => { const c = key(k), r = c.rel ? 1 : 0; return [c[o][0] + r * sx, c[o][1], c[o][2] + r * sz]; };
    const tt = f < .5 ? 4 * f * f * f : 1 - Math.pow(-2 * f + 2, 3) / 2, te = lerp(f, tt, .75);
    const K = o => { const k0 = at(i - 1, o), k1 = at(i, o), k2 = at(i + 1, o), k3 = at(i + 2, o); return [0, 1, 2].map(q => lerp(lerp(k1[q], k2[q], te), cr(k0[q], k1[q], k2[q], k3[q], te), .3)); };
    pos.set(...K('pos')); look.set(...K('look')); const dist = pos.distanceTo(look);
    if (!reduced) { v.subVectors(pos, look).applyAxisAngle(T.Object3D.DEFAULT_UP, -m[0] * .035); pos.copy(look).add(v); pos.y += m[1] * .015 * dist; } pos.y = Math.max(1.1, pos.y);
    cam.fov = lerp(a.fov, b.fov, t) * (portrait ? 1.08 : 1); cam.aspect = W / H; cam.position.copy(pos);
    const o = portrait ? 2 : 0; cam.setViewOffset(W, H, lerp(a.sh[o], b.sh[o], t) * W, -lerp(a.sh[o + 1], b.sh[o + 1], t) * H, W, H); cam.lookAt(look); cam.updateMatrixWorld();
    /* licht en schaduw */
    const size = lerp(a.size, b.size, t), sc = sun.shadow.camera; v.set(...a.light).normalize().lerp(foc.set(...b.light).normalize(), t).normalize(); foc.copy(look).lerp(pos, .15); foc.y = 0;
    sun.target.position.copy(foc); sun.position.copy(foc).addScaledVector(v, size * 2 + 30); sc.left = sc.bottom = -size; sc.right = sc.top = size; sc.near = 1; sc.far = size * 4 + 80; sc.updateProjectionMatrix();
    sea.position.set(lerp(pos.x, look.x, .25), 0, lerp(pos.z, look.z, .25)); lands.tick(T0);
    const beam = ss(1.3, 1.8, p) * (1 - ss(2.3, 2.7, p)) * .42; house.userData.uB.value = beam; house.userData.beams.visible = beam > .01; house.userData.beams.rotation.y = .66 + Math.sin(T0 * .25) * .3;
    const pl = ss(2.4, 3, p); pilot.visible = p > 2.2; pilot.position.set(sx - 9 + pl * 9.6, .12 + Math.sin(T0 * 1.4) * .06, sz + 14 - pl * 7); pilot.rotation.set(Math.sin(T0 * 1.2) * .03, Math.PI + .7 - pl * .3, 0, 'YXZ');
    rd.render(scene, cam);
  }

  /* de bol: midden boven de Atlantische Oceaan, vrij te draaien. x, y, r: middelpunt en straal op het scherm, als deel van breedte, hoogte en kleinste zijde */
  const g = { lon: -52, lat: 28, x: .7, y: .5, r: .4, on: 0 }, MID = { can: [-50, 34], usa: [-52, 29], mex: [-56, 24] };
  function drawGlobe(p, dt, T0, grow) {
    const d = api.demo, base = portrait ? { x: .5, y: lerp(.3, .215, ss(4.2, 4.8, p)), r: lerp(.44, .3, ss(4.2, 4.8, p)) * W } : { x: .73, y: .53, r: Math.min(.41 * H, .25 * W) }, k = reduced || !g.on ? 1 : 1 - Math.exp(-dt * 3.4), to = d.on ? { x: d.x, y: d.y, r: d.r } : base, mid = d.on ? MID[d.c] : p > 4.5 ? [-55, 20] : [-50, 30];
    if (!api.dragging) { api.drag[0] *= 1 - Math.min(1, dt * 1.2) * (d.on ? .25 : 1); api.drag[1] *= 1 - Math.min(1, dt * 1.2) * (d.on ? .25 : 1); }
    for (const q of ['x', 'y', 'r']) g[q] += (to[q] - g[q]) * k; g.lon += (mid[0] - g.lon) * k; g.lat += (mid[1] - g.lat) * k; g.on = 1;
    const lon = g.lon - api.drag[0] + (reduced ? 0 : m[0] * 1.6), lat = clamp(g.lat + api.drag[1] + (reduced ? 0 : m[1] * 1.2), -60, 75);
    const rpx = g.r * grow, dist = 101 / Math.sin(Math.atan(rpx / (H / 2) * Math.tan(13 * Math.PI / 180)));
    ll(lon, lat, dist, gcam.position); gcam.fov = 26; gcam.aspect = W / H; gcam.near = Math.max(1, dist - 130); gcam.far = dist + 20; gcam.setViewOffset(W, H, -(g.x - .5) * W, -(g.y - .5) * H, W, H); gcam.lookAt(0, 0, 0); gcam.updateMatrixWorld();
    globe.tick(gcam, dt, { sel: d.on ? d.c : null, hover: api.hover, dir: d.on ? d.dir : 1, t: d.on ? d.t : ss(3.55, 4, p), time: T0 });
    rd.clearDepth(); rd.render(gs, gcam);
  }

  api.frame = (time, dt) => {
    dm = reduced ? +api.demo.on : clamp(dm + (api.demo.on ? dt * 3 : -dt * 3)); const p = Math.max(0, api.p), T0 = reduced ? 0 : time, kd = 1 - Math.exp(-dt * 3); m[0] += (api.mouse[0] - m[0]) * kd; m[1] += (api.mouse[1] - m[1]) * kd;
    const x = Math.max(ss(3.25, 3.6, p), ss(0, .5, dm)), show = Math.max(ss(3.5, 3.95, p), ss(.4, 1, dm));
    rd.clear(); if (x < 1) drawSea(Math.min(p, LAST), time, dt, T0);
    if (x > 0) { vm.uniforms.uA.value = x; rd.clearDepth(); rd.render(veil, cam); }
    api.globe = show > 0; if (show > 0) { drawGlobe(p, dt, T0, .92 + .08 * show); if (show < 1) { vm.uniforms.uA.value = 1 - show; rd.clearDepth(); rd.render(veil, cam); } } else g.on = 0;
  };
  /* wereldpunt naar scherm */
  api.project = (q, out = {}) => { v.copy(q).project(cam); out.x = (v.x * .5 + .5) * W; out.y = (-v.y * .5 + .5) * H; out.on = v.z < 1; return out; };
  api.label = (c, out = {}) => { const [a, b] = LABEL[c]; ll(a, b, 101, v); foc.copy(gcam.position).sub(v); out.on = foc.normalize().dot(look.copy(v).normalize()) > .28; v.project(gcam); out.x = (v.x * .5 + .5) * W; out.y = (-v.y * .5 + .5) * H; return out; };
  return api;
}
