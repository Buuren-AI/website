import * as T from 'three';
import { U } from './poster.js';
import { makeSea, makeSky, shipU, oldW } from './sea.js';
import { makeShip, makePilot } from './ship.js';
import { makeLands, makeBergs, makeLighthouse, makeRoutes, makeClouds, GEO } from './land.js';
import { makePieces } from './pieces.js';
import { CH, SAIL, HEAD, ROUTES } from './story.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const COLS = { top: 'uTop', mid: 'uMid', hor: 'uHor', sun: 'uSun', lt: 'uLight', sd: 'uShade', deep: 'uDeep', sea: 'uSea', crest: 'uCrest', shal: 'uShal' };
const NUMS = { fog: 'uFog', night: 'uNight', cloud: 'uCloud', rays: 'uRays', glow: 'uGlow', sunR: 'uSunR' };
const loadTex = u => new Promise((ok, no) => new T.TextureLoader().load(u, t => { t.generateMipmaps = false; t.minFilter = T.LinearFilter; ok(t); }, undefined, no));
const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);

export async function createWorld(canvas, { base = '/assets/sea/', logo = '/assets/logo.svg', small = false, reduced = false } = {}) {
  const rd = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  rd.outputColorSpace = T.LinearSRGBColorSpace; rd.shadowMap.enabled = true; rd.shadowMap.type = T.PCFShadowMap;
  const logoImg = new Image(); logoImg.src = logo;
  const [na, sa, ow, nl] = await Promise.all([loadTex(base + 'coast-na.png'), loadTex(base + 'coast-sa.png'), loadTex(base + 'coast-ow.png'), loadTex(base + 'coast-nl.png'), logoImg.decode().catch(() => { })]);
  const coasts = { na: { tex: na, box: GEO.boxNA }, sa: { tex: sa, box: GEO.boxSA }, ow: { tex: ow, box: GEO.boxOW }, nl: { tex: nl, box: GEO.boxNL } };
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, .3, 2600);
  const sun = new T.DirectionalLight('#fff', Math.PI); sun.castShadow = true; sun.shadow.mapSize.setScalar(small ? 1024 : 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .04; scene.add(sun, sun.target);
  const pause = () => new Promise(r => setTimeout(r)); // laat de pagina ademen tijdens het bouwen
  scene.add(makeSky()); const sea = makeSea(coasts, small); scene.add(sea); await pause();
  const ship = makeShip(logoImg.width ? logoImg : null); scene.add(ship); await pause();
  const lands = makeLands(coasts, small); scene.add(lands.group); await pause();
  const bergs = makeBergs(), house = makeLighthouse(), pilot = makePilot(), clouds = makeClouds();
  house.position.set(-143, 0, -12); scene.add(bergs.mesh, house, pilot, clouds);
  const routes = makeRoutes([{ pts: ROUTES.nl, main: true }, { pts: ROUTES.can }, { pts: ROUTES.usa }, { pts: ROUTES.mex }]); scene.add(routes);
  const pieces = makePieces(); scene.add(pieces);

  let W = 1, H = 1, portrait = false, dpr = 1;
  const api = { p: 0, lands, bergs, cam, rd, scene, pick: null, dir: 1, mouse: [0, 0], renderer: rd };
  const m = [0, 0]; // muis, gedempt
  api.places = GEO.places; api.vec = (x, y, z) => new T.Vector3(x, y, z);
  api.size = (w, h, ratio) => { W = w; H = h; dpr = ratio; portrait = w / h < .8; rd.setPixelRatio(ratio); rd.setSize(w, h, false); U.uPx.value = Math.max(1, Math.round(ratio * .9)); };

  const tmpA = new T.Color(), tmpB = new T.Color(), v = new T.Vector3(), look = new T.Vector3(), pos = new T.Vector3(), foc = new T.Vector3();
  const key = i => { const c = CH[clamp(i, 0, CH.length - 1)]; return portrait && c.m ? { ...c, ...c.m } : c; };
  const sail = p => { const i = clamp(Math.floor(p), 0, SAIL.length - 2), t = clamp(p - i), g = j => SAIL[clamp(j, 0, SAIL.length - 1)]; return [0, 1].map(a => cr(g(i - 1)[a], g(i)[a], g(i + 1)[a], g(i + 2)[a], t)); };

  /* ---- demo: dezelfde wereld als kaartentafel. phase: kies | vaar | plan ---- */
  const DM = CH.find(c => c.id === 'demo'); let dm = 0; const dPos = new T.Vector3(), dLook = new T.Vector3(), dA = new T.Vector3(), dB = new T.Vector3(), dT = new T.Vector3();
  api.demo = { on: false, c: 'mex', s: 'agri', dir: 1, phase: 'kies', t: 0, focus: null };
  api.STOPS = [.24, .38, .52, .73, 1];
  const nlEnd = new T.Vector3(GEO.places.home.label[0], 2, GEO.places.home.label[1]);
  api.stop = (i, out = new T.Vector3()) => { const d = api.demo, c = routes.userData.full[d.c]; if (i === 4) return d.dir > 0 ? out.copy(lands.countries[d.c].marks[d.s].g.position).setY(4) : out.copy(nlEnd); const u = api.STOPS[i]; return c.getPointAt(d.dir > 0 ? u : 1 - u, out); };
  /* afstand waarbij 'span' wereldeenheden in het vrije deel van het scherm passen */
  const fit = (span, min) => Math.max(min, span / .65 * H / (W * (1 - 2 * Math.abs(portrait ? 0 : api.demo.shift || 0))));
  const TILT = new T.Vector3(.01, .84, .545).normalize(), SIDE = [-1, 1, -1, 1];
  /* plek van een speelstuk: naast de route, om en om */
  api.piece = (i, out = new T.Vector3()) => { api.stop(i, out); if (i === 4) return out; const d = api.demo, u = api.STOPS[i]; routes.userData.full[d.c].getTangentAt(d.dir > 0 ? u : 1 - u, dT); const s = Math.sign(dT.x) * SIDE[i] * (6 + 7 * (d.ps || 1)); out.x += -dT.z * s; out.z += dT.x * s; return out; };
  const demoCam = (dt, snap) => {
    const d = api.demo, C = routes.userData.full[d.c]; const base = portrait ? { ...DM, ...DM.m } : DM;
    if (d.phase === 'vaar') { const u = d.dir > 0 ? d.t : 1 - d.t; C.getPointAt(clamp(u), dA); C.getTangentAt(clamp(u), dT).multiplyScalar(d.dir); dLook.copy(dA).addScaledVector(dT, portrait ? 6 : 14); dPos.copy(dA).addScaledVector(dT, portrait ? -78 : -58); dPos.y = portrait ? 104 : 62; dPos.z += 30; }
    else if (d.phase === 'plan' && d.focus != null) { api.piece(d.focus, dLook); if (d.focus < 4) dLook.y = 5; const far = d.focus === 4 ? .8 : .82; dPos.copy(dLook).add(dA.set(14, 52, 56).multiplyScalar(far * (portrait ? 1.2 : 1))); }
    else if (d.phase === 'plan') { C.getPointAt(0, dA); C.getPointAt(1, dB); dLook.copy(dA).lerp(dB, .5); dLook.z += d.c === 'mex' ? -8 : 4; dPos.copy(dLook).addScaledVector(TILT, fit(Math.abs(dA.x - dB.x) + (portrait ? 56 : 96), 380)); }
    else { dLook.set(portrait ? -140 : -118, 0, portrait ? 92 : 112); dPos.copy(dLook).addScaledVector(TILT, fit(portrait ? 640 : 655, 900)); }
    const k = snap ? 1 : 1 - Math.exp(-dt * (d.phase === 'vaar' ? 3.2 : 2.1)); d.pos = (d.pos || dPos.clone()).lerp(dPos, k); d.look = (d.look || dLook.clone()).lerp(dLook, k);
  };

  api.frame = (time, dt) => {
    dm = reduced ? +api.demo.on : clamp(dm + (api.demo.on ? dt * 1.1 : -dt * 1.6)); const ds = ss(0, 1, dm), dk = 1 - Math.exp(-dt * 3); if (api.demo.on || dm) demoCam(dt, reduced || !api.demo.pos); if (!dm && !api.demo.on) api.demo.pos = api.demo.look = null;
    const p = clamp(api.p, 0, CH.length - 1), i = Math.min(Math.floor(p), CH.length - 2), f = p - i, t = ss(0, 1, f);
    const a = key(i), b = key(i + 1), T0 = reduced ? 0 : time;
    U.uTime.value = T0; U.uSeed.value = reduced ? 0 : Math.floor(time * 8) % 7 * 1.37;
    for (const k in COLS) U[COLS[k]].value.copy(tmpA.set(a[k])).lerp(tmpB.set(b[k]), t);
    for (const k in NUMS) U[NUMS[k]].value = lerp(a[k], b[k], t);
    U.uSunDir.value.set(...a.sunAt).normalize().lerp(v.set(...b.sunAt).normalize(), t); if (U.uSunDir.value.lengthSq() < .05) U.uSunDir.value.y += .4; U.uSunDir.value.normalize();

    if (ds) { for (const k in COLS) U[COLS[k]].value.lerp(tmpA.set(DM[k]), ds); for (const k in NUMS) U[NUMS[k]].value = lerp(U[NUMS[k]].value, k === 'fog' ? DM.fog * Math.min(1, 480 / api.demo.pos.distanceTo(api.demo.look)) : DM[k], ds); }

    /* schip */
    let [sx, sz] = sail(p), hi = lerp(HEAD[i], HEAD[i + 1], t); const bob = T0; let big = p > 9.3 && p < 10.6 ? 1 + 3 * ss(9.4, 9.9, p) * (1 - ss(10.1, 10.5, p)) : 1;
    if (ds > .3) { const d = api.demo, C = routes.userData.full[d.c], w = d.phase === 'kies' ? .13 : d.phase === 'plan' ? .97 : clamp(d.t, .01, .985), u = d.dir > 0 ? w : 1 - w; C.getPointAt(u, dA); C.getTangentAt(u, dT).multiplyScalar(d.dir); sx = dA.x; sz = dA.z; hi = Math.atan2(-dT.z, dT.x); const near = .3 + .7 * ss(.02, .26, u), g = d.phase === 'vaar' ? 1.5 * near : d.phase === 'plan' && d.focus != null ? 1.1 * near : d.phase === 'kies' ? 2.4 : 3.4 * near; /* klein in het Kanaal, groot op open zee */ d.big = lerp(d.big || g, g, dk * .8); big = d.big; }
    ship.scale.setScalar(big); shipU.uShipS.value = big;
    ship.position.set(sx, Math.sin(bob * .8) * .07, sz); ship.rotation.set(Math.sin(bob * .55) * .012, hi, Math.sin(bob * .7) * .009, 'YXZ');
    shipU.uShip.value.set(sx, sz, Math.cos(hi), -Math.sin(hi));
    shipU.uWake.value = 1 - ss(5.3, 6, p) * (1 - ss(7.4, 7.9, p)); ship.userData.bow.visible = shipU.uWake.value > .2;

    /* camera */
    const at = (k, o) => { const c = key(k), r = c.rel ? 1 : 0; return [c[o][0] + r * sx, c[o][1], c[o][2] + r * sz]; };
    const tt = f < .5 ? 4 * f * f * f : 1 - Math.pow(-2 * f + 2, 3) / 2, te = lerp(f, tt, .75);
    const K = o => { const k0 = at(i - 1, o), k1 = at(i, o), k2 = at(i + 1, o), k3 = at(i + 2, o); return [0, 1, 2].map(q => lerp(lerp(k1[q], k2[q], te), cr(k0[q], k1[q], k2[q], k3[q], te), .3)); };
    pos.set(...K('pos')); look.set(...K('look')); if (ds) { pos.lerp(api.demo.pos, ds); look.lerp(api.demo.look, ds); } pos.y = Math.max(pos.y, 1.1);
    const kd = 1 - Math.exp(-dt * 3); m[0] += (api.mouse[0] - m[0]) * kd; m[1] += (api.mouse[1] - m[1]) * kd;
    const D = pos.distanceTo(look);
    if (!reduced) { v.subVectors(pos, look).applyAxisAngle(T.Object3D.DEFAULT_UP, -m[0] * .07 + Math.sin(time * .13) * .012); pos.copy(look).add(v); pos.y = Math.max(1, pos.y + (m[1] * .03 + Math.sin(time * .21) * .006) * D); }
    /* gekozen sector: iets dichterbij */
    if (api.pick) { const g = lands.countries[api.pick.c].marks[api.pick.s].g; api.zoom = Math.min(1, (api.zoom || 0) + dt * 1.1); api.zp = g.position; } else api.zoom = Math.max(0, (api.zoom || 0) - dt * 1.4);
    if (api.zoom > 0 && api.zp) { const z = ss(0, 1, api.zoom); v.copy(api.zp); foc.subVectors(pos, look).multiplyScalar(portrait ? .5 : .42).add(v); pos.lerp(foc, z); look.lerp(v, z); }
    cam.fov = lerp(lerp(a.fov, b.fov, t), DM.fov, ds); if (portrait) cam.fov *= 1.08; cam.aspect = W / H; cam.position.copy(pos);
    const s0 = a.sh, s1 = b.sh, o = portrait ? 2 : 0; let ox = lerp(s0[o], s1[o], t), oy = lerp(s0[o + 1], s1[o + 1], t); if (api.zoom && portrait) oy = lerp(oy, -.2, ss(0, 1, api.zoom));
    ox = lerp(ox, portrait ? 0 : api.demo.shift || 0, ds); oy = lerp(oy, portrait ? -.25 : 0, ds); cam.setViewOffset(W, H, ox * W, -oy * H, W, H); cam.lookAt(look); cam.updateMatrixWorld();

    /* licht en schaduw */
    const dz = api.demo.phase === 'vaar' ? 90 : api.demo.focus != null ? 70 : 330, size = lerp(lerp(lerp(a.size, b.size, t), dz, ds), 34, ss(0, 1, api.zoom || 0) * (a.size > 40 ? 1 : 0)), sc = sun.shadow.camera;
    v.set(...a.light).normalize().lerp(foc.set(...b.light).normalize(), t).normalize();
    foc.copy(look); if (size < 60) foc.lerp(pos, .15); foc.y = 0;
    sun.target.position.copy(foc); sun.position.copy(foc).addScaledVector(v, size * 2 + 30); sc.left = sc.bottom = -size; sc.right = sc.top = size; sc.near = 1; sc.far = size * 4 + 80; sc.updateProjectionMatrix();

    sea.position.set(lerp(pos.x, look.x, .25), 0, lerp(pos.z, look.z, .25));
    lands.tick(T0);

    /* vuurtoren, loods, routes */
    house.userData.uB.value = ss(1.9, 2.6, p) * (1 - ss(3.45, 3.9, p)) * .5; house.userData.beams.visible = house.userData.uB.value > .01; house.userData.beams.rotation.y = .66 + Math.sin(T0 * .35) * .4;
    const pl = ss(4.3, 5, p); pilot.visible = p > 4.1 && p < 6.4 && !ds;
    pilot.position.set(sx - 9 + pl * 9.6, .12 + Math.sin(bob * 1.4) * .08, sz + 14 - pl * 7); pilot.rotation.set(Math.sin(bob * 1.2) * .04, Math.PI + .7 - pl * .3, Math.sin(bob * 1.7) * .05, 'YXZ');
    house.visible = !ds && p < 6; const on = p > 5.4 ? ({ 7: 1, 8: 2, 9: 3 })[Math.round(p)] : 0;
    { const d = api.demo, g = d.focus != null || d.phase === 'vaar' ? 1 : portrait ? 3.4 : 2.7; d.ps = lerp(d.ps || g, g, dk);
      const hint = !ds && Math.abs(p - 10) < .42; pieces.visible = ds > .4 || hint; pieces.userData.items.forEach((m, i) => { const on = hint || ds > .4 && !d.compare && (d.phase === 'plan' || d.phase === 'vaar' && d.t > api.STOPS[i] - .06); m.userData.s = reduced ? +on : lerp(m.userData.s, +on, 1 - Math.exp(-dt * 5)); const s = m.userData.s; m.visible = s > .01; if (!m.visible) return; api.piece(i, m.position); m.position.y = Math.sin(T0 * 1.3 + i * 2) * .18 - (1 - s) * 6; m.scale.setScalar(Math.max(.01, d.ps * s)); m.rotation.y = .1 + Math.sin(T0 * .5 + i) * .07; }); }
    routes.visible = (p > 3.3 && p < 10.6) || ds > 0; routes.userData.r.forEach((r, q) => { r.uDraw.value = q ? ss(3.3 + q * .08, 3.75 + q * .08, p) : p > 5.5 ? 1 : 0; r.uW.value = lerp(p > 9.4 ? lerp(.85, 2.3, ss(9.4, 9.9, p)) : .85, api.demo.phase === 'vaar' || api.demo.focus != null ? 1 : 2.1, ds); r.uFade.value = p > 9.5 ? 1 - ss(10.2, 10.6, p) : p < 4.7 ? 1 - ss(4.25, 4.6, p) : ss(5.4, 5.9, p); if (ds) { const d = api.demo, mine = q === 0 || ['', 'can', 'usa', 'mex'][q] === d.c; r.uDraw.value = 1; r.uFade.value = lerp(r.uFade.value, 1, ds); d['f' + q] = lerp(d['f' + q] ?? 1, mine ? 1 : d.phase === 'kies' || d.compare ? .55 : 0, kd); r.uFade.value *= lerp(1, d['f' + q], ds); r.uOn.value += (+mine - r.uOn.value) * kd; r.uFlow.value += (d.dir - r.uFlow.value) * kd; return; }
      r.uFlow.value += (api.dir - r.uFlow.value) * kd; r.uOn.value += (((!on && q !== 0) || on === q ? 1 : .0) - r.uOn.value) * kd; });
    clouds.children.forEach((c, q) => { c.position.x = c.userData.x + Math.sin(T0 * .02 + q) * 6; }); clouds.visible = (p > .4 && p < 1.7) || (p > 3.55 && p < 4.5) || (p > 5.4 && p < 9.5); if (ds) clouds.visible = false;
    bergs.mesh.visible = p > 1 && p < 3.94 && !ds; bergs.mesh.position.y = -9 * ss(3.4, 3.95, p);

    { const w = Math.max(ss(2.3, 2.9, p), ds); oldW.value = w; for (const c of ['nld', 'nei']) { const g = lands.countries[c].g; g.visible = w < 1; g.position.y = -30 * w; } for (const c of ['old', 'hol']) { const g = lands.countries[c].g; g.visible = w > 0; g.position.y = -6 * (1 - w); } }

    /* landen lichten op */
    const cur = ds > .5 ? (api.demo.phase === 'kies' || api.demo.compare ? null : api.demo.c) : p > 6.45 && p < 9.5 ? ['can', 'usa', 'mex'][Math.round(p) - 7] : null;
    for (const c of ['can', 'usa', 'mex']) {
      const L = lands.countries[c], on = !cur || cur === c || api.hover === c, d = on ? 0 : .8;
      L.dim = lerp(L.dim ?? 0, d, kd); L.mats.forEach(q => { q.userData.u.uDim.value = L.dim; });
      const up = api.hover === c || cur === c ? ds > .5 ? 2.2 : .9 : ds > .5 && api.demo.c === c ? 2.2 : 0; L.up = lerp(L.up ?? 0, up, kd); L.g.position.y = L.up;
      for (const s in L.marks) { const k = L.marks[s], w = ds > .5 ? (api.demo.c === c && api.demo.s === s ? (api.demo.phase === 'plan' && api.demo.focus === 4 ? 1.2 : 4) : 0) : api.pick && api.pick.c === c && api.pick.s === s ? 1 : api.hot === c + s ? .5 : 0; k.pop = lerp(k.pop, w, kd * 1.3); k.g.scale.setScalar(k.base * (1 + k.pop * .38)); k.mt.userData.u.uPop.value = k.pop; }
    }
    rd.render(scene, cam);
  };
  /* wereldpunt naar scherm */
  api.project = (q, out = {}) => { v.copy(q).project(cam); out.x = (v.x * .5 + .5) * W; out.y = (-v.y * .5 + .5) * H; out.on = v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05; return out; };
  return api;
}
