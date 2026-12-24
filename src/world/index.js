import * as T from 'three';
import { U } from './poster.js';
import { makeSea, makeSky, shipU } from './sea.js';
import { makeShip, makePilot } from './ship.js';
import { makeLands, makeBergs, makeLighthouse, makeRoutes, makeClouds, GEO } from './land.js';
import { CH, SAIL, HEAD, ROUTES } from './story.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const COLS = { top: 'uTop', mid: 'uMid', hor: 'uHor', sun: 'uSun', lt: 'uLight', sd: 'uShade', deep: 'uDeep', sea: 'uSea', crest: 'uCrest', shal: 'uShal' };
const NUMS = { fog: 'uFog', night: 'uNight', cloud: 'uCloud', rays: 'uRays', glow: 'uGlow', sunR: 'uSunR' };
const loadTex = u => new Promise((ok, no) => new T.TextureLoader().load(u, t => { t.generateMipmaps = false; t.minFilter = T.LinearFilter; ok(t); }, undefined, no));
const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);

export async function createWorld(canvas, { base = '/assets/sea/', small = false, reduced = false } = {}) {
  const rd = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  rd.outputColorSpace = T.LinearSRGBColorSpace; rd.shadowMap.enabled = true; rd.shadowMap.type = T.PCFShadowMap;
  const [na, nl] = await Promise.all([loadTex(base + 'coast-na.png'), loadTex(base + 'coast-nl.png')]);
  const coasts = { na: { tex: na, box: GEO.boxNA }, nl: { tex: nl, box: GEO.boxNL } };
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, .3, 1600);
  const sun = new T.DirectionalLight('#fff', Math.PI); sun.castShadow = true; sun.shadow.mapSize.setScalar(small ? 1024 : 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .04; scene.add(sun, sun.target);
  const pause = () => new Promise(r => setTimeout(r)); // laat de pagina ademen tijdens het bouwen
  scene.add(makeSky()); const sea = makeSea(coasts, small); scene.add(sea); await pause();
  const ship = makeShip(); scene.add(ship); await pause();
  const lands = makeLands(coasts, small); scene.add(lands.group); await pause();
  const bergs = makeBergs(), house = makeLighthouse(), pilot = makePilot(), clouds = makeClouds();
  house.position.set(-143, 0, -12); scene.add(bergs.mesh, house, pilot, clouds);
  const routes = makeRoutes([{ pts: ROUTES.nl, main: true }, { pts: ROUTES.can }, { pts: ROUTES.usa }, { pts: ROUTES.mex }]); scene.add(routes);

  let W = 1, H = 1, portrait = false, dpr = 1;
  const api = { p: 0, lands, bergs, cam, rd, scene, pick: null, dir: 1, mouse: [0, 0], renderer: rd };
  const m = [0, 0]; // muis, gedempt
  api.size = (w, h, ratio) => { W = w; H = h; dpr = ratio; portrait = w / h < .8; rd.setPixelRatio(ratio); rd.setSize(w, h, false); U.uPx.value = Math.max(1, Math.round(ratio * .9)); };

  const tmpA = new T.Color(), tmpB = new T.Color(), v = new T.Vector3(), look = new T.Vector3(), pos = new T.Vector3(), foc = new T.Vector3();
  const key = i => { const c = CH[clamp(i, 0, CH.length - 1)]; return portrait && c.m ? { ...c, ...c.m } : c; };
  const sail = p => { const i = clamp(Math.floor(p), 0, SAIL.length - 2), t = clamp(p - i), g = j => SAIL[clamp(j, 0, SAIL.length - 1)]; return [0, 1].map(a => cr(g(i - 1)[a], g(i)[a], g(i + 1)[a], g(i + 2)[a], t)); };

  api.frame = (time, dt) => {
    const p = clamp(api.p, 0, CH.length - 1), i = Math.min(Math.floor(p), CH.length - 2), f = p - i, t = ss(0, 1, f);
    const a = key(i), b = key(i + 1), T0 = reduced ? 0 : time;
    U.uTime.value = T0; U.uSeed.value = reduced ? 0 : Math.floor(time * 8) % 7 * 1.37;
    for (const k in COLS) U[COLS[k]].value.copy(tmpA.set(a[k])).lerp(tmpB.set(b[k]), t);
    for (const k in NUMS) U[NUMS[k]].value = lerp(a[k], b[k], t);
    U.uSunDir.value.set(...a.sunAt).normalize().lerp(v.set(...b.sunAt).normalize(), t); if (U.uSunDir.value.lengthSq() < .05) U.uSunDir.value.y += .4; U.uSunDir.value.normalize();

    /* schip */
    const [sx, sz] = sail(p), hi = lerp(HEAD[i], HEAD[i + 1], t), bob = T0;
    ship.position.set(sx, Math.sin(bob * .8) * .07, sz); ship.rotation.set(Math.sin(bob * .55) * .012, hi, Math.sin(bob * .7) * .009, 'YXZ');
    shipU.uShip.value.set(sx, sz, Math.cos(hi), -Math.sin(hi));
    shipU.uWake.value = 1 - ss(5.3, 6, p) * (1 - ss(7.4, 7.9, p)); ship.userData.bow.visible = shipU.uWake.value > .2;

    /* camera */
    const at = (k, o) => { const c = key(k), r = c.rel ? 1 : 0; return [c[o][0] + r * sx, c[o][1], c[o][2] + r * sz]; };
    const tt = f < .5 ? 4 * f * f * f : 1 - Math.pow(-2 * f + 2, 3) / 2, te = lerp(f, tt, .75);
    const K = o => { const k0 = at(i - 1, o), k1 = at(i, o), k2 = at(i + 1, o), k3 = at(i + 2, o); return [0, 1, 2].map(q => lerp(lerp(k1[q], k2[q], te), cr(k0[q], k1[q], k2[q], k3[q], te), .3)); };
    pos.set(...K('pos')); look.set(...K('look')); pos.y = Math.max(pos.y, 1.1);
    const kd = 1 - Math.exp(-dt * 3); m[0] += (api.mouse[0] - m[0]) * kd; m[1] += (api.mouse[1] - m[1]) * kd;
    const D = pos.distanceTo(look);
    if (!reduced) { v.subVectors(pos, look).applyAxisAngle(T.Object3D.DEFAULT_UP, -m[0] * .07 + Math.sin(time * .13) * .012); pos.copy(look).add(v); pos.y = Math.max(1, pos.y + (m[1] * .03 + Math.sin(time * .21) * .006) * D); }
    /* gekozen sector: iets dichterbij */
    if (api.pick) { const g = lands.countries[api.pick.c].marks[api.pick.s].g; api.zoom = Math.min(1, (api.zoom || 0) + dt * 1.1); api.zp = g.position; } else api.zoom = Math.max(0, (api.zoom || 0) - dt * 1.4);
    if (api.zoom > 0 && api.zp) { const z = ss(0, 1, api.zoom); v.copy(api.zp); foc.subVectors(pos, look).multiplyScalar(portrait ? .5 : .42).add(v); pos.lerp(foc, z); look.lerp(v, z); }
    cam.fov = lerp(a.fov, b.fov, t); if (portrait) cam.fov *= 1.08; cam.aspect = W / H; cam.position.copy(pos);
    const s0 = a.sh, s1 = b.sh, o = portrait ? 2 : 0; let ox = lerp(s0[o], s1[o], t), oy = lerp(s0[o + 1], s1[o + 1], t); if (api.zoom && portrait) oy = lerp(oy, -.2, ss(0, 1, api.zoom));
    cam.setViewOffset(W, H, ox * W, -oy * H, W, H); cam.lookAt(look); cam.updateMatrixWorld();

    /* licht en schaduw */
    const size = lerp(lerp(a.size, b.size, t), 34, ss(0, 1, api.zoom || 0) * (a.size > 40 ? 1 : 0)), sc = sun.shadow.camera;
    v.set(...a.light).normalize().lerp(foc.set(...b.light).normalize(), t).normalize();
    foc.copy(look); if (size < 60) foc.lerp(pos, .15); foc.y = 0;
    sun.target.position.copy(foc); sun.position.copy(foc).addScaledVector(v, size * 2 + 30); sc.left = sc.bottom = -size; sc.right = sc.top = size; sc.near = 1; sc.far = size * 4 + 80; sc.updateProjectionMatrix();

    sea.position.set(lerp(pos.x, look.x, .25), 0, lerp(pos.z, look.z, .25));
    lands.tick(T0);

    /* vuurtoren, loods, routes */
    house.userData.uB.value = ss(1.9, 2.6, p) * (1 - ss(3.45, 3.9, p)) * .5; house.userData.beams.visible = house.userData.uB.value > .01; house.userData.beams.rotation.y = .66 + Math.sin(T0 * .35) * .4;
    const pl = ss(4.3, 5, p); pilot.visible = p > 4.1 && p < 6.4;
    pilot.position.set(sx - 9 + pl * 9.6, .12 + Math.sin(bob * 1.4) * .08, sz + 14 - pl * 7); pilot.rotation.set(Math.sin(bob * 1.2) * .04, Math.PI + .7 - pl * .3, Math.sin(bob * 1.7) * .05, 'YXZ');
    const on = p > 5.4 ? ({ 7: 1, 8: 2, 9: 3 })[Math.round(p)] : 0;
    routes.visible = p > 3.3 && p < 9.6; routes.userData.r.forEach((r, q) => { r.uDraw.value = q ? ss(3.3 + q * .08, 3.75 + q * .08, p) : p > 5.5 ? 1 : 0; r.uFade.value = p < 4.7 ? 1 - ss(4.25, 4.6, p) : ss(5.4, 5.9, p); r.uFlow.value += (api.dir - r.uFlow.value) * kd; r.uOn.value += (((!on && q !== 0) || on === q ? 1 : .0) - r.uOn.value) * kd; });
    clouds.children.forEach((c, q) => { c.position.x = c.userData.x + Math.sin(T0 * .02 + q) * 6; }); clouds.visible = (p > .4 && p < 1.7) || (p > 3.55 && p < 4.5) || (p > 5.4 && p < 9.5);
    bergs.mesh.visible = p > 1 && p < 3.94; bergs.mesh.position.y = -9 * ss(3.4, 3.95, p);

    /* landen lichten op */
    const cur = p > 6.45 && p < 9.5 ? ['can', 'usa', 'mex'][Math.round(p) - 7] : null;
    for (const c of ['can', 'usa', 'mex']) {
      const L = lands.countries[c], on = !cur || cur === c || api.hover === c, d = on ? 0 : .8;
      L.dim = lerp(L.dim ?? 0, d, kd); L.mats.forEach(q => { q.userData.u.uDim.value = L.dim; });
      const up = api.hover === c || (cur === c) ? .9 : 0; L.up = lerp(L.up ?? 0, up, kd); L.g.position.y = L.up;
      for (const s in L.marks) { const k = L.marks[s], w = api.pick && api.pick.c === c && api.pick.s === s ? 1 : api.hot === c + s ? .5 : 0; k.pop = lerp(k.pop, w, kd * 1.3); k.g.scale.setScalar(k.base * (1 + k.pop * .38)); k.mt.userData.u.uPop.value = k.pop; }
    }
    rd.render(scene, cam);
  };
  /* wereldpunt naar scherm */
  api.project = (q, out = {}) => { v.copy(q).project(cam); out.x = (v.x * .5 + .5) * W; out.y = (-v.y * .5 + .5) * H; out.on = v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05; return out; };
  return api;
}
