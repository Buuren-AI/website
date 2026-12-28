import * as T from 'three';
import { U, lin } from './look.js';
import { makeSea, makeSky, shipU, oldW } from './water.js';
import { makeShip, makePilot } from './ship.js';
import { makeLands, makeBeacons, makeRoute, makeVeil, GEO } from './pins.js';
import { CH, SHIP, SPOTS, TOPICS } from './story.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const COLS = { top: 'uTop', mid: 'uMid', hor: 'uHor', sun: 'uSun', deep: 'uDeep', tint: 'uTint' }, NUMS = { fog: 'uFog', night: 'uNight', cloud: 'uCloud', glow: 'uGlow', sunR: 'uSunR', amb: 'uAmb', exp: 'uExp', map: 'uMap' };
const loadTex = u => new Promise((ok, no) => new T.TextureLoader().load(u, t => { t.generateMipmaps = false; t.minFilter = T.LinearFilter; ok(t); }, undefined, no));
const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
/* kleuren één keer omrekenen naar lineair licht */
for (const c of CH) { for (const k in COLS) c[k + 'L'] = lin(c[k]); c.keyL = lin(c.key[0]).multiplyScalar(c.key[1]); c.vcL = new T.Color(c.vc); }
const FULL = 3000, HOME = [78, -28], VERA = [-315, 104];

export async function createWorld(canvas, { base = '/assets/sea/', logo = '/assets/logo.svg', small = false, reduced = false } = {}) {
  const rd = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  rd.outputColorSpace = T.LinearSRGBColorSpace; rd.shadowMap.enabled = true; rd.shadowMap.type = T.PCFShadowMap; rd.autoClear = false;
  const logoImg = new Image(); logoImg.src = logo;
  const [na, ow, nl] = await Promise.all([loadTex(base + 'coast-na.png'), loadTex(base + 'coast-ow.png'), loadTex(base + 'coast-nl.png'), logoImg.decode().catch(() => { })]);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, .5, 3200), mir = new T.PerspectiveCamera(40, 1, .5, 3200);
  const sun = new T.DirectionalLight('#fff', Math.PI); sun.castShadow = true; sun.shadow.mapSize.setScalar(2048); sun.shadow.bias = -.0005; sun.shadow.normalBias = .03; scene.add(sun, sun.target);
  const pause = () => new Promise(r => setTimeout(r)); // laat de pagina ademen tijdens het bouwen
  const sky = makeSky(), sea = makeSea({ na: { tex: na, box: GEO.boxNA }, ow: { tex: ow, box: GEO.boxOW }, nl: { tex: nl, box: GEO.boxNL } }, small); scene.add(sky, sea); await pause();
  const ship = makeShip(logoImg.width ? logoImg : null), pilot = makePilot(); scene.add(ship, pilot); await pause();
  const lands = makeLands(small); scene.add(lands.group); await pause();
  const beacons = makeBeacons(), route = makeRoute(), veil = makeVeil(), F = lands.f, curve = route.userData.curve; scene.add(beacons, route, veil);
  rd.shadowMap.autoUpdate = false;
  /* spiegelbeeld van schip en kust in het water */
  const RT = new T.WebGLRenderTarget(16, 16, { depthBuffer: true }); shipU.uMir.value = RT.texture; const BIAS = new T.Matrix4();

  let W = 1, H = 1, portrait = false;
  const api = { p: 0, lands, cam, rd, scene, pick: null, dir: 1, mouse: [0, 0], renderer: rd, places: GEO.places, vec: (x, y, z) => new T.Vector3(x, y, z), info: {} };
  api.size = (w, h, ratio) => { W = w; H = h; portrait = w / h < .8; rd.setPixelRatio(ratio); rd.setSize(w, h, false); const k = Math.min(1, 1100 / (Math.max(w, h) * ratio)) * (small ? .7 : .85); RT.setSize(Math.max(8, w * ratio * k | 0), Math.max(8, h * ratio * k | 0)); const u = h * ratio; for (const l of [ship.userData.lamps, pilot.children[2]]) l.userData.uH.value = u; };
  /* plekken voor de labels: onderwerpen in de mist, bakens naast het schip, landen op de kaart */
  const V = l => l.map(q => new T.Vector3(...q)), HINT = [[-201, 0, 12], [-184, 0, 4], [-174, 0, 33]];
  api.topics = V(TOPICS); api.bakens = V(HINT.map(q => [q[0], 6.2, q[2]])); api.punt = { nl: new T.Vector3(78, 6, -28), mex: new T.Vector3(-334, 9, 88), straks: V([[-322, 8, -40], [-326, 8, 26]]) };
  /* plekken in Mexico waar een sector sterk is */
  api.spots = Object.fromEntries(Object.entries(SPOTS).map(([k, l]) => [k, l.map(([p]) => new T.Vector3(p[0], 9.4, p[1]))]));

  const v = new T.Vector3(), w3 = new T.Vector3(), look = new T.Vector3(), pos = new T.Vector3(), foc = new T.Vector3(), m = [0, 0];
  const key = i => { const c = CH[clamp(i, 0, CH.length - 1)]; return portrait && c.m ? (c.M ||= { ...c, ...c.m }) : c; };

  /* ---- demo: dezelfde wereld als kaart. phase: kies | doel | vaar | plan ---- */
  const DM = CH.find(c => c.id === 'jouw-scan'); let dm = 0; const dPos = new T.Vector3(), dLook = new T.Vector3(), dA = new T.Vector3(), dB = new T.Vector3(), dT = new T.Vector3();
  api.demo = { on: false, s: 'agri', dir: 1, phase: 'kies', t: 0, focus: null, denk: false };
  api.STOPS = [.24, .38, .52, .73, 1];
  const nlEnd = new T.Vector3(HOME[0], 3, HOME[1]), mxEnd = new T.Vector3(-333, 4, 90);
  api.stop = (i, out = new T.Vector3()) => { const d = api.demo; if (i === 4) return out.copy(d.dir > 0 ? api.spots[d.s]?.[0] || mxEnd : nlEnd); const u = api.STOPS[i]; return curve.getPointAt(d.dir > 0 ? u : 1 - u, out); };
  /* afstand waarbij 'span' wereldeenheden in het vrije deel van het scherm passen */
  const fit = (span, min) => Math.max(min, span / .62 * H / (W * (1 - 2 * Math.abs(portrait ? 0 : api.demo.shift || 0))));
  const TILT = new T.Vector3(.01, .74, .67).normalize(), SIDE = [-1, 1, -1, 1];
  /* plek van een baken: naast de route, om en om */
  api.piece = (i, out = new T.Vector3()) => { api.stop(i, out); if (i === 4) return out; const d = api.demo, u = api.STOPS[i]; curve.getTangentAt(d.dir > 0 ? u : 1 - u, dT); const s = Math.sign(dT.x) * SIDE[i] * (6 + 7 * (d.ps || 1)); out.x += -dT.z * s; out.z += dT.x * s; return out; };
  const demoCam = (dt, snap) => {
    const d = api.demo;
    if (d.phase === 'vaar') { const u = d.dir > 0 ? d.t : 1 - d.t; curve.getPointAt(clamp(u), dA); curve.getTangentAt(clamp(u), dT).multiplyScalar(d.dir); dLook.copy(dA).addScaledVector(dT, portrait ? 6 : 14); dPos.copy(dA).addScaledVector(dT, portrait ? -80 : -62); dPos.y = portrait ? 92 : 50; dPos.z += 32; }
    else if (d.phase === 'plan' && d.focus != null) { api.piece(d.focus, dLook); if (d.focus < 4) dLook.y = 3; dPos.copy(dLook).add(dA.set(14, 40, 60).multiplyScalar(.95 * (portrait ? 1.25 : 1))); }
    else if (d.phase === 'plan') { curve.getPointAt(0, dA); curve.getPointAt(1, dB); dLook.copy(dA).lerp(dB, .5); dLook.z -= 4; dPos.copy(dLook).addScaledVector(TILT, fit(Math.abs(dA.x - dB.x) + (portrait ? 70 : 130), 400)); }
    else if (d.phase === 'doel') { d.dir > 0 ? dLook.set(-333, 0, 86) : dLook.set(74, 0, -26); dPos.copy(dLook).addScaledVector(TILT, d.dir > 0 ? fit(portrait ? 92 : 120, 150) : fit(70, 120)); }
    else { dLook.set(-150, 0, portrait ? 40 : 48); dPos.copy(dLook).addScaledVector(TILT, fit(portrait ? 540 : 560, 640)); }
    const k = snap ? 1 : 1 - Math.exp(-dt * (d.phase === 'vaar' ? 3.2 : 2.1)); d.pos = (d.pos || dPos.clone()).lerp(dPos, k); d.look = (d.look || dLook.clone()).lerp(dLook, k);
  };

  /* de scan: een lichtring vanaf Nederland over de oceaan. De eerste keer komt Mexico daarmee omhoog, daarna herhaalt de ring rustig */
  const scan = { t: 0, rise: 0 }, CYC = 11, REACH = 480;
  const vrij = []; let shadowKey = '', tickN = 0;
  api.frame = (time, dt) => {
    const snap = reduced || dt > .5; dm = reduced ? +api.demo.on : clamp(dm + (api.demo.on ? dt * 1.1 : -dt * 1.6)); const ds = ss(0, 1, dm), dk = 1 - Math.exp(-dt * 3), D = api.demo; if (D.on || dm) demoCam(dt, reduced || !D.pos); if (!dm && !D.on) D.pos = D.look = null;
    const p = clamp(api.p, 0, CH.length - 1), i = Math.min(Math.floor(p), CH.length - 2), f = p - i, t = ss(0, 1, f), a = key(i), b = key(i + 1), T0 = reduced ? 3 : time;
    U.uTime.value = T0;
    for (const k in COLS) U[COLS[k]].value.copy(a[k + 'L']).lerp(b[k + 'L'], t).lerp(DM[k + 'L'], ds);
    for (const k in NUMS) U[NUMS[k]].value = lerp(k === 'fog' ? Math.exp(lerp(Math.log(a.fog), Math.log(b.fog), t)) : lerp(a[k], b[k], t), k === 'fog' && ds ? DM.fog * Math.min(1, 520 / D.pos.distanceTo(D.look)) : DM[k], ds); // mist naar verhouding, anders trekt het beeld dicht bij grote hoogteverschillen
    /* staand scherm: vrij = waar de tekst begint, per hoofdstuk */
    CH.forEach((c, j) => { const w = portrait && api.boven?.[j] || 0; vrij[j] = snap || !vrij[j] || !w ? w : lerp(vrij[j], w, dk); });
    U.uKey.value.copy(a.keyL).lerp(b.keyL, t).lerp(DM.keyL, ds);
    U.uSunDir.value.set(...a.sunAt).normalize().lerp(v.set(...b.sunAt).normalize(), t); if (U.uSunDir.value.lengthSq() < .05) U.uSunDir.value.y += .4; U.uSunDir.value.normalize();
    { const q = veil.userData, A = a.veil, B = b.veil, z = 1 - ds; q.uV.value.set(lerp(A[0], B[0], t) * z, lerp(A[1], B[1], t) * z, lerp(A[2], B[2], t) * z); const R = (c, j) => vrij[j] ? 1.12 - vrij[j] : W < 600 && portrait ? (c.reach || .66) + Math.max(0, 1.95 - H / W) * (c.soft ? .1 : .4) : Math.min(.66, c.reach || 1), S = (c, j) => vrij[j] ? .17 : c.soft || .3; q.uR.value = lerp(R(a, i), R(b, i + 1), t); q.uF.value = lerp(S(a, i), S(b, i + 1), t); q.uK.value = lerp(a.dusk || 0, b.dusk || 0, t) * z; q.uVC.value.copy(a.vcL).lerp(b.vcL, t).lerp(DM.vcL, ds); q.uVig.value = 1; }

    /* schip. Liggen twee plekken ver uit elkaar, dan verdwijnt het even en duikt het op de volgende plek op */
    const A = SHIP[i], B = SHIP[i + 1], far = Math.hypot(A[0] - B[0], A[1] - B[1]) > 100; let sx, sz, hi, big;
    if (far) { const S = t < .5 ? A : B;[sx, sz] = S; hi = S[2]; big = S[3] * Math.max(.001, ss(0, 1, Math.abs(t - .5) * 2.6 - .3)); } else { const g = j => SHIP[clamp(j, 0, SHIP.length - 1)], near = (q, r) => Math.hypot(q[0] - r[0], q[1] - r[1]) > 100 ? r : q, P0 = near(g(i - 1), A), P3 = near(g(i + 2), B); sx = cr(P0[0], A[0], B[0], P3[0], t); sz = cr(P0[1], A[1], B[1], P3[1], t); hi = lerp(A[2], B[2], t); big = lerp(A[3], B[3], t); }
    hi *= Math.PI;
    if (ds > .3) { const w = /kies|doel/.test(D.phase) ? .13 : D.phase === 'plan' ? .965 : clamp(D.t, .01, .985), u = D.dir > 0 ? w : 1 - w; curve.getPointAt(u, dA); curve.getTangentAt(u, dT).multiplyScalar(D.dir); sx = dA.x; sz = dA.z; hi = Math.atan2(-dT.z, dT.x); const near = .3 + .7 * ss(.02, .26, u), g = D.phase === 'vaar' ? 1.3 * near : D.phase === 'plan' && D.focus != null ? near : /kies|doel/.test(D.phase) ? 2 : 2.6 * near; /* klein in het Kanaal, groot op open zee */ D.big = lerp(D.big || g, g, dk * .8); big = D.big; }
    ship.scale.setScalar(big); shipU.uShipS.value = big; ship.userData.lamps.userData.uS.value = big;
    const roll = portrait ? 1.6 : 1.1;
    ship.position.set(sx, Math.sin(T0 * .7) * .05 * roll, sz); ship.rotation.set(Math.sin(T0 * .46) * .009 * roll, hi, Math.sin(T0 * .6) * .006 * roll, 'YXZ');
    shipU.uShip.value.set(sx, sz, Math.cos(hi), -Math.sin(hi)); shipU.uWake.value = far ? ss(.3, 1, Math.abs(t - .5) * 2) : 1;

    /* camera */
    const at = (k, o) => { const c = key(k), s = SHIP[clamp(k, 0, SHIP.length - 1)], r = c.rel ? 1 : 0; return [c[o][0] + r * s[0], c[o][1], c[o][2] + r * s[1]]; };
    const tt = f < .5 ? 4 * f * f * f : 1 - Math.pow(-2 * f + 2, 3) / 2, te = lerp(f, tt, .75), rx = a.rel && b.rel && !far ? [sx - lerp(A[0], B[0], te), sz - lerp(A[1], B[1], te)] : [0, 0];
    const K = o => { const k0 = at(i - 1, o), k1 = at(i, o), k2 = at(i + 1, o), k3 = at(i + 2, o); return [0, 1, 2].map(q => lerp(k1[q], k2[q], te) * .8 + cr(k0[q], k1[q], k2[q], k3[q], te) * .2); };
    pos.set(...K('pos')); look.set(...K('look')); pos.x += rx[0]; look.x += rx[0]; pos.z += rx[1]; look.z += rx[1]; if (ds) { pos.lerp(D.pos, ds); look.lerp(D.look, ds); } pos.y = Math.max(pos.y, 1);
    const kd = 1 - Math.exp(-dt * 3); m[0] += (api.mouse[0] - m[0]) * kd; m[1] += (api.mouse[1] - m[1]) * kd;
    const dist = pos.distanceTo(look);
    if (!reduced) { v.subVectors(pos, look).applyAxisAngle(T.Object3D.DEFAULT_UP, -m[0] * .055 + Math.sin(time * (portrait ? .24 : .11)) * (portrait ? .03 : .012)); pos.copy(look).add(v); pos.y = Math.max(1, pos.y + (m[1] * .025 + Math.sin(time * .19) * .005) * dist); }
    /* gekozen sector: iets dichterbij */
    const PK = api.pick && api.spots[api.pick]; if (PK?.length) { api.zoom = snap ? 1 : Math.min(1, (api.zoom || 0) + dt * .9); api.zp = PK.reduce((s, q) => s.add(q), new T.Vector3()).divideScalar(PK.length).setY(0); } else api.zoom = Math.max(0, (api.zoom || 0) - dt * 1.2);
    if (api.zoom > 0 && api.zp) { const z = ss(0, 1, api.zoom); foc.subVectors(pos, look).multiplyScalar(portrait ? .80 : .74).add(api.zp); pos.lerp(foc, z); look.lerp(api.zp, z); }
    cam.fov = lerp(lerp(a.fov, b.fov, t), DM.fov, ds) * (portrait ? 1.08 : 1); cam.aspect = W / H; cam.position.copy(pos);
    const o = portrait ? 2 : 0, kop = 56 / H, mid = (c, j) => vrij[j] ? (kop + vrij[j]) / 2 - .5 + (c.op || 0) * (vrij[j] - kop) : c.sh[o + 1], ruim = j => vrij[j] ? clamp((vrij[j] - kop) / .42, .42, 1) : 1; let ox = lerp(a.sh[o], b.sh[o], t), oy = lerp(mid(a, i), mid(b, i + 1), t);
    { const k = lerp(lerp(ruim(i), ruim(i + 1), t), 1, ds); if (k < 1) cam.fov = Math.atan(Math.tan(cam.fov * .00872665) / k ** .8) / .00872665; }
    if (portrait && W < 600 && p < 1) oy += Math.max(0, 1.95 - H / W) * .12 * (1 - t); // korte telefoon: zon en schip onder de kop
    ox = lerp(ox, portrait ? 0 : D.shift || 0, ds); D.oy = lerp(D.oy ?? -.29, portrait ? D.boven ? (kop + D.boven) / 2 - .5 : -.29 : 0, snap ? 1 : dk); oy = lerp(oy, D.oy, ds); cam.setViewOffset(W, H, ox * W, -oy * H, W, H); cam.lookAt(look); cam.updateMatrixWorld();

    /* licht en schaduw */
    const dz = D.phase === 'vaar' || D.phase === 'doel' ? 80 : D.focus != null ? 60 : 460, size = lerp(lerp(lerp(a.size, b.size, t), dz, ds), 50, ss(0, 1, api.zoom || 0) * +(p > 5)), sc = sun.shadow.camera;
    v.set(...a.light).normalize().lerp(w3.set(...b.light).normalize(), t).normalize(); U.uKeyDir.value.copy(v);
    foc.copy(look); if (size < 60) foc.set(sx, 0, sz).lerp(look, .3); foc.y = 0;
    sun.target.position.copy(foc); sun.position.copy(foc).addScaledVector(v, size * 2 + 30); sc.left = sc.bottom = -size; sc.right = sc.top = size; sc.near = 1; sc.far = size * 4 + 80; sc.updateProjectionMatrix();
    sea.position.set(lerp(pos.x, look.x, .25), 0, lerp(pos.z, look.z, .25));

    /* scan en radar */
    const see = Math.max(ss(2.5, 2.85, p) * (1 - ss(3.6, 3.95, p)), 0) * (1 - ds), run = see > .01 || D.denk;
    if (run) scan.t += dt * (scan.rise < REACH ? 1.25 : 1); else if (p < 2.3 && !D.on) scan.t = scan.rise = 0; else scan.t = 0;
    { const c = scan.t % CYC, r = 14 + ss(0, 1, clamp(c / 6.4)) * (REACH + 90), from = D.on && D.dir < 0 ? VERA : HOME, k = (D.denk ? 1 : see) * (1 - ss(5.4, 6.4, c)) * ss(0, .5, c); U.uScan.value.set(from[0], from[1], r, reduced ? 0 : k);
      if (snap || p > 3.95 || D.on || p > 3.4) scan.rise = p < 2.3 && !D.on ? 0 : FULL; else if (see) scan.rise = Math.max(scan.rise, r); }
    const up = F.mex.userData.uRise.value; if (scan.rise >= FULL) { up.z = snap || up.z < 1 ? FULL : up.z >= 260 ? FULL : up.z + dt * 130; if (up.z < FULL && up.x !== VERA[0]) up.set(VERA[0], VERA[1], 0, 30); } else up.set(HOME[0], HOME[1], scan.rise, 34);
    shipU.uRadar.value = ss(4.4, 4.9, p) * (1 - ss(5.1, 5.6, p)) * (1 - ds);

    /* land: wat buiten beeld of achter de mist ligt, tekent niet mee. Grote kaart van Nederland maakt plaats voor de wereldkaart */
    { const w = Math.max(ss(2.2, 2.7, p), ds), kaart = ds > 0 || p > 2.45 && p < 7.75, high = Math.max(ds * (/vaar|doel/.test(D.phase) || D.focus != null ? 0 : 1), ss(6.4, 7, p) * (1 - ss(7, 7.6, p)) * (1 - ds)); oldW.value = w; F.nld.visible = F.nei.visible = w < 1; F.nld.position.y = F.nei.position.y = -9 * w; F.old.visible = F.hol.visible = F.rest.visible = kaart; F.noord.visible = kaart; F.old.position.y = F.hol.position.y = -5 * (1 - w); F.mex.visible = p > 2.45 || ds > 0;
      F.mex.userData.uAmp.value = lerp(p > 7.4 && !ds ? 1.25 : 1, 1.7, high); F.hol.userData.uAmp.value = lerp(1.2, 3.2, high); const thick = size > 40; for (const k in F) F[k].castShadow = thick; F.mex.castShadow = thick || p > 7.5; route.visible = kaart; }
    const S = ds > .5 ? D.phase === 'plan' && D.focus !== 4 ? null : D.s : p > 5.4 && p < 6.6 ? api.pick || api.hot : null, kies8 = /kies|doel/.test(D.phase) && ds > .5; lands.sector(kies8 ? D.s : S, snap ? 1 : 1 - Math.exp(-dt * 2.6)); F.mex.userData.uHi.value = lerp(7, 9, kies8 ? 1 : 0);

    /* route, bakens en loodsboot */
    { const u = route.userData, high = Math.min(1, dist / 520); u.uW.value = lerp(.5, 2.3, high) * (portrait ? 1.35 : 1); u.uFade.value = Math.max(ss(2.7, 3.1, p) * (1 - ss(7.4, 7.7, p)) * (1 - .55 * ss(3.4, 3.9, p) * (1 - ss(6.5, 6.9, p))), ds); u.uFlow.value = ds > .5 ? D.dir : api.dir; }
    { const g = ds > .4 ? D.focus != null || D.phase === 'vaar' ? 1 : portrait ? 3 : 2.3 : 1; D.ps = lerp(D.ps || g, g, snap ? 1 : dk); const hint = !ds && p > 3.45 && p < 4.6; beacons.visible = ds > .4 || hint;
      beacons.userData.items.forEach((q, j) => { const on = hint ? j < 3 : ds > .4 && !D.compare && (D.phase === 'plan' || D.phase === 'vaar' && D.t > api.STOPS[j] - .06); q.userData.s = snap ? +on : lerp(q.userData.s, +on, 1 - Math.exp(-dt * (2.4 - j * .3))); const s = q.userData.s; q.visible = s > .01; if (!q.visible) return; if (hint) q.position.set(...(HINT[j] || HINT[0])); else api.piece(j, q.position); q.position.y = 0; q.scale.setScalar(ds > .4 ? D.ps * 1.15 : .8); q.userData.uRise.value.z = s * 9.4; q.userData.uAmp.value = .25 + s * .75; q.userData.uWa.value.x = ds > .4 && D.focus === j ? 1 : hint ? .8 : .5; }); }
    pilot.visible = p > 7.3 && p < 8.7 && !ds; if (pilot.visible) { const pl = ss(7.3, 8, p); pilot.position.set(sx + 9 - pl * 5.5, .02 + Math.sin(T0 * 1.4) * .04, sz + 12.5 - pl * 5.2); pilot.scale.setScalar(1.25); pilot.rotation.set(Math.sin(T0 * 1.2) * .03, hi - .12 + pl * .04, Math.sin(T0 * 1.7) * .03 + .03, 'YXZ'); }

    /* schaduwen: bij beweging elk beeld, in rust om de paar beelden */
    { const k = [pos.x, pos.y, pos.z, look.x, look.z, size].map(q => q.toFixed(1)).join(), move = k !== shadowKey || api.zoom > 0 && api.zoom < 1; shadowKey = k; rd.shadowMap.needsUpdate = ++tickN % (move ? (small ? 2 : 1) : small ? 6 : 4) === 0 || tickN < 3 || dt > .5; }
    /* spiegelbeeld, alleen laag boven het water */
    const mk = 1 - ss(16, 34, pos.y); shipU.uMirK.value = mk; if (mk > .01) {
      mir.position.set(pos.x, -pos.y, pos.z); mir.up.set(0, 1, 0); mir.lookAt(look.x, -look.y, look.z); mir.projectionMatrix.copy(cam.projectionMatrix); mir.projectionMatrix.elements[9] *= -1; mir.projectionMatrixInverse.copy(mir.projectionMatrix).invert(); mir.updateMatrixWorld();
      shipU.uMirM.value.multiplyMatrices(mir.projectionMatrix, mir.matrixWorldInverse); const hid = [sky, sea, veil, route].filter(q => q.visible); hid.forEach(q => { q.visible = false; }); U.uRaw.value = U.uClip.value = 1; rd.setRenderTarget(RT); rd.setClearColor(0, 0); rd.clear(); rd.render(scene, mir); rd.setRenderTarget(null); U.uRaw.value = U.uClip.value = 0; hid.forEach(q => { q.visible = true; }); rd.shadowMap.needsUpdate = false;
    }
    rd.clear(); rd.render(scene, cam);
  };
  /* wereldpunt naar scherm */
  api.project = (q, out = {}) => { v.copy(q).project(cam); out.x = (v.x * .5 + .5) * W; out.y = (-v.y * .5 + .5) * H; out.on = v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05; return out; };
  return api;
}
