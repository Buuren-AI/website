import * as T from 'three';
import GEO from './geo.json';
import { unpack } from './pack.js';
import { Kit, PAL, rng } from './build.js';
import { poster, glow, U, GLSL_COMMON } from './poster.js';

export { GEO };
const TOP = 1.1; // hoogte van het landvlak
/* ligt (x, z) op het land? Per strook van één eenheid staan de lijnstukken klaar, want dit wordt duizenden keren gevraagd */
const rows = new WeakMap();
function inside(polys, x, z) {
  let g = rows.get(polys); if (!g) { rows.set(polys, g = {}); for (const p of polys) for (const r of p) for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[j], b = r[i]; if (a[1] !== b[1]) for (let q = Math.floor(Math.min(a[1], b[1])), m = Math.floor(Math.max(a[1], b[1])); q <= m; q++) (g[q] ||= []).push(a, b); } }
  const l = g[Math.floor(z)]; let c = false; if (l) for (let i = 0; i < l.length; i += 2) { const a = l[i], b = l[i + 1]; if ((b[1] > z) !== (a[1] > z) && x < (a[0] - b[0]) * (z - b[1]) / (a[1] - b[1]) + b[0]) c = !c; } return c;
}
/* past er een cirkel met straal r op het land? Zo staat niets over de kustlijn */
const fits = (polys, x, z, r) => { if (!inside(polys, x, z)) return false; for (let i = 0; i < 18; i++) if (!inside(polys, x + Math.cos(i * .349) * r, z + Math.sin(i * .349) * r) || i % 3 === 0 && !inside(polys, x + Math.cos(i * .349) * r * .6, z + Math.sin(i * .349) * r * .6)) return false; return true; };
function slab(polys, h) {
  const shapes = polys.map(p => { const s = new T.Shape(p[0].map(([x, z]) => new T.Vector2(x, -z))); s.holes = p.slice(1).map(r => new T.Path(r.map(([x, z]) => new T.Vector2(x, -z)))); return s; });
  const g = new T.ExtrudeGeometry(shapes, { depth: h + .8, bevelEnabled: true, bevelThickness: .3, bevelSize: .28, bevelOffset: -.28, bevelSegments: 1 });
  g.rotateX(-Math.PI / 2); g.translate(0, -1.1, 0); return g;
}

/* ---------- bouwstenen per sector ---------- */
const spin = []; // rotors: [x,y,z,ry,schaal,snelheid]
const R = rng(5);
export const kits = {
  agri(k, lights) { // kas
    for (let i = 0; i < 4; i++) { const z = (i - 1.5) * 1.15; k.box(4.6, .9, 1.1, '#8fcfc6', 0, 0, z).gable(4.6, .55, 1.12, '#b5e0d6', 0, .9, z); for (let j = 0; j < 6; j++) k.box(.05, .95, 1.16, PAL.white, -2.3 + j * .92, 0, z); lights.box(4.3, .1, .8, '#fff', 0, .93, z); }
    for (let i = 0; i < 5; i++) k.box(4.8, .14, .5, i % 2 ? '#3f8f5b' : '#8cc06a', 0, 0, 3.2 + i * .62);
  },
  energy(k, lights, o) {
    for (const [x, z, s] of [[-1.6, -1, 1], [.8, .6, 1.2], [2.6, -1.8, .9]]) k.at(x, 0, z, 0, s, () => turbine(k, 5.2, 2.3, -.6));
    for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) k.at(-2.6 + j * 1.2, .35, 2.4 + i * .95, 0, 1, () => k.add(new T.BoxGeometry(1.05, .06, .7), '#1f4e79', 0, 0, 0, .5).box(.06, .4, .06, PAL.steel, 0, -.35, 0));
  },
  industry(k, lights) {
    for (let i = 0; i < 4; i++) { const x = (i - 1.5) * 1.2; k.box(1.18, 1.5, 3, PAL.cream, x, 0, 0); const s = new T.Shape([[-.59, 0], [.59, 0], [-.59, .85]].map(p => new T.Vector2(...p))); const g = new T.ExtrudeGeometry(s, { depth: 3, bevelEnabled: false }); g.translate(0, 0, -1.5); k.add(g, PAL.red, x, 1.5, 0); lights.box(.8, .3, .04, '#fff', x, .8, 1.51); }
    for (const z of [-.8, .3]) k.cyl(.3, .22, 4.2, PAL.brick, 3.1, 0, z).cyl(.235, .23, .4, PAL.white, 3.1, 3.4, z);
    k.box(1.6, .9, 1.4, PAL.steel, 3, 0, 1.6);
  },
  trade(k, lights, c) { crane(k, 0, -1.3); crane(k, 0, 1.3); stack(k, 2.5, -1.1, c === 'can' ? 2 : 3, 6); for (const z of [-1.3, 1.3]) lights.box(.2, .2, .2, '#fff', .4, 4.2, z); },
  water(k, lights) {
    for (const [x, z, r] of [[-1.7, -.6, 1.25], [1.1, -1, 1.25], [-.4, 1.7, 1.05]]) k.cyl(r, r, .6, PAL.white, x, 0, z, 22).cyl(r * .86, r * .86, .06, '#2aa7b8', x, .58, z, 22).box(r * 1.8, .1, .12, PAL.ink, x, .66, z, .6).cyl(.12, .12, .3, PAL.red, x, .6, z, 8);
    k.cyl(.16, .16, 2.8, PAL.white, 2.7, 0, 1.2, 10).cyl(.35, 1.05, .9, '#3aa0c0', 2.7, 2.6, 1.2).cyl(1.05, 1.05, .5, PAL.white, 2.7, 3.5, 1.2).cone(1.1, .5, PAL.red, 2.7, 4, 1.2, 14);
  },
  health(k, lights) {
    k.box(3.4, 2.4, 1.6, PAL.white, 0, 0, -.6).box(1.5, 3.4, 1.5, PAL.white, -1.4, 0, 1).box(1.52, .5, 1.52, PAL.teal, -1.4, 3, 1).box(3, 1, 1.7, PAL.glass, .9, 0, 1);
    for (let i = 0; i < 3; i++) { k.box(3.44, .28, 1.64, '#5fb3b3', 0, .45 + i * .7, -.6); lights.box(3.1, .16, .03, '#fff', 0, .5 + i * .7, .23); }
    k.box(.9, .3, .06, PAL.teal, -1.4, 2.1, 1.77).box(.3, .9, .06, PAL.teal, -1.4, 1.8, 1.77);
  },
  tech(k, lights) { // chip met zendmast
    k.box(3.8, .45, 3.8, PAL.ink, 0, 0, 0).box(2.5, .3, 2.5, PAL.teal, 0, .45, 0).box(1.3, .35, 1.3, PAL.sun, 0, .75, 0);
    for (let i = 0; i < 7; i++) { const o = (i - 3) * .52; for (const s of [1, -1]) k.box(.8, .12, .2, PAL.sun, s * 2.2, .1, o).box(.2, .12, .8, PAL.sun, o, .1, s * 2.2); }
    lights.box(1, .05, 1, '#fff', 0, 1.1, 0);
    k.cyl(.1, .04, 4, PAL.white, 2.9, 0, -2.6, 8).box(.7, .08, .7, PAL.red, 2.9, 2.6, -2.6).cyl(.1, .5, .3, PAL.cream, 2.9, 3, -2.6);
    lights.box(.16, .16, .16, '#fff', 2.9, 4, -2.6);
  },
  other(k, lights) { // kompas: elke andere sector
    const m = k.m.clone(), arrow = (c, a) => { const g = new T.ExtrudeGeometry(new T.Shape([[-.5, 0], [.5, 0], [0, 2.15]].map(p => new T.Vector2(...p))), { depth: .16, bevelEnabled: false }); g.rotateX(-Math.PI / 2); k.add(g, c, 0, 1.02, 0, 0, a); };
    k.cyl(2, 1.5, .5, PAL.steel, 0, 0, 0, 20); k.m.multiply(new T.Matrix4().makeRotationX(.42).setPosition(0, .55, 0));
    k.cyl(2.9, 2.9, .75, PAL.ink, 0, 0, 0, 36).cyl(2.55, 2.55, .22, PAL.cream, 0, .7, 0, 36); for (let i = 0; i < 8; i++) k.at(0, .9, 0, i * Math.PI / 4, 1, () => k.box(.16, .08, i % 2 ? .32 : .6, i % 2 ? PAL.steel : PAL.ink, 0, 0, i % 2 ? 2.2 : 2.06));
    arrow(PAL.red, -.6); arrow(PAL.teal, Math.PI - .6); k.cyl(.3, .24, .34, PAL.sun, 0, 1, 0, 14); lights.box(.2, .06, .2, '#fff', 0, 1.34, 0); k.m = m;
  }
};
function turbine(k, h, r, ry) {
  k.cyl(.13, .07, h, PAL.white, 0, 0, 0, 10).box(.5, .22, .22, PAL.white, 0, h - .08, 0, ry);
  const p = new T.Vector3(Math.cos(ry) * -.32, h + .03, Math.sin(ry) * .32).applyMatrix4(k.m), s = new T.Vector3().setFromMatrixScale(k.m).x;
  spin.push([p.x, p.y, p.z, ry + Math.PI, r * s, 1 + R() * .5, 0]);
}
function mill(k, body = PAL.brick) {
  k.facet(new T.CylinderGeometry(.42, .75, 2, 8), body, 0, 1, 0).cyl(1, 1, .1, PAL.cream, 0, .75, 0, 16).facet(new T.SphereGeometry(.47, 8, 4, 0, 7, 0, 1.6), PAL.ink, 0, 2, 0).box(.3, .5, .05, PAL.white, 0, .1, .7);
  const p = new T.Vector3(-.55, 2.12, 0).applyMatrix4(k.m), s = new T.Vector3().setFromMatrixScale(k.m).x;
  spin.push([p.x, p.y, p.z, Math.PI, 1.65 * s, .55, 1]);
}
function crane(k, x, z) {
  for (const a of [-1, 1]) for (const b of [-.6, .6]) k.box(.16, 2.6, .16, PAL.red, x + a * .8, 0, z + b);
  k.box(1.8, .2, 1.4, PAL.red, x, 2.5, z).box(5.6, .2, .22, PAL.red, x - .7, 3.3, z - .25).box(5.6, .2, .22, PAL.red, x - .7, 3.3, z + .25).box(.14, 1.7, .14, PAL.red, x + .4, 2.6, z);
  k.beam(x + .4, 4.3, z, x - 3.3, 3.4, z, .06, PAL.ink).beam(x + .4, 4.3, z, x + 2, 3.4, z, .06, PAL.ink).box(.5, .4, .5, PAL.white, x - 1.5, 2.95, z).box(.03, 1.1, .03, PAL.ink, x - 2.4, 2.2, z).box(.42, .3, .9, PAL.sun, x - 2.4, 1.9, z);
}
function stack(k, x, z, nx, nz) { const c = [PAL.red, PAL.sun, PAL.teal, PAL.cream, PAL.deep, PAL.pink]; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) for (let t = 0; t < 1 + R() * 3; t++) k.box(.95, .36, .4, c[Math.floor(R() * 6)], x + i * 1.02 - 1, t * .37, z + j * .46); }
function skyline(k, n, spread, max, cols, gap = .1) {
  for (let i = 0; i < n; i++) { const a = R() * 7, d = Math.sqrt(R()) * spread, h = max * (.25 + .75 * R()) * (1 - d / spread * .65), w = .5 + R() * .55, x = Math.cos(a) * d, z = Math.sin(a) * d; const c = cols[Math.floor(R() * cols.length)]; k.box(w, h, w * (.8 + R() * .4), c, x, 0, z); if (R() < .4) k.box(w * .6, h * .18, w * .6, c, x, h, z); }
}

/* ---------- gebergte ---------- */
function peak(k, x, z, h, r, rock, snowC, y = TOP) {
  const n = 7, pos = [], ring = (rad, hh, j) => Array.from({ length: n }, (_, i) => { const a = (i + R() * .5) / n * 6.283; const q = rad * (1 - j + R() * 2 * j); return [Math.cos(a) * q, hh * (1 - j * .4 + R() * j * .8), Math.sin(a) * q]; });
  const a = ring(r, 0, .12), b = ring(r * .42, h * .58, .16), top = [r * (R() - .5) * .15, h, r * (R() - .5) * .15];
  const rocks = [], snow = [];
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; rocks.push(...a[i], ...b[i], ...a[j], ...a[j], ...b[i], ...b[j]); (snowC ? snow : rocks).push(...b[i], ...top, ...b[j]); }
  for (const [p, c] of [[rocks, rock], [snow, snowC]]) if (p.length) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); k.add(g, c, x, y, z); }
}
function range(k, pts, step, polys, rock, snow, ok = () => true) {
  for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / step)); for (let j = 0; j < n; j++) for (let q = 0; q < 2; q++) { const t = (j + R() * .8) / n, h = (a[2] + (b[2] - a[2]) * t) * (q ? .45 + R() * .3 : .7 + R() * .4), o = q ? (R() < .5 ? -1 : 1) * (2.5 + R() * 2.5) : (R() - .5) * 2; const x = a[0] + (b[0] - a[0]) * t + o, z = a[1] + (b[1] - a[1]) * t + (R() - .5) * 2; let f = 1; while (f > .4 && !fits(polys, x, z, (h * .72 + .8) * f * 1.1 + .35)) f *= .8; if (f > .4 && ok(x, z)) peak(k, x, z, h * f, (h * .72 + .8) * f, rock, h * f > 4.2 ? snow : null); } }
}

export function makeLands(coasts, small) {
  const out = { group: new T.Group(), countries: {}, pins: [], spin };
  const L = Object.fromEntries(Object.entries(GEO.land).map(([k, v]) => [k, unpack(v)])), P = GEO.places;
  const mk = (key, polys, h, base, vary, sand, snow, coast, bio) => {
    const g = new T.Group(), mats = [];
    const lm = poster({ land: { tex: coast.tex, box: coast.box, sand, vary, snow, bio } }); mats.push(lm);
    const m = new Kit().add(slab(polys, h), base).mesh(lm); g.add(m); out.group.add(g);
    const obj = { g, mats, add(k, opts) { const mt = poster(opts); mats.push(mt); const me = k.mesh(mt); g.add(me); return me; }, light(k) { g.add(new T.Mesh(k.geo(), glow('#ffcf78', .8))); } };
    out.countries[key] = obj; return obj;
  };

  /* ---- Nederland ---- */
  const nl = mk('nld', L.nld, TOP, '#86a884', '#a5b98a', '#ead9b4', -1, coasts.nl);
  mk('nei', L.nei, .7, '#a3b3a0', '#b0bca8', '#ddd2b4', -1, coasts.nl);
  let k = new Kit(), li = new Kit(), ct = new Kit();
  const tul = [PAL.red, PAL.sun, PAL.pink, '#efe6d3', '#a65368', '#c9794e'];
  /* bollenvelden: de Bollenstreek langs de duinen, de Kop van Noord-Holland, de Noordoostpolder en Flevoland. [x, z, draaiing, rijen, breedte, diepte] */
  for (const [x, z, ry, n, w, d] of [[21, -14.2, -.535, 7, 1.15, 8.6], [27.6, -43.6, .12, 6, 1.1, 7], [58.6, -40, .3, 8, 1.25, 7.6], [51, -25.6, .5, 6, 1.25, 6]]) k.at(x, TOP, z, ry, 1, () => { for (let i = 0; i < n; i++) k.box(w * .82, .22, d, tul[i % 6], (i - (n - 1) / 2) * w, 0, 0); });
  /* Maasvlakte: kranen op de kade, met een schip ervoor */
  { const [x, z, ry] = [.75, 5.5, -.41]; k.at(x, TOP, z, ry, .8, () => { for (const c of [-2.5, 0, 2.5]) crane(k, 0, c); k.box(2.1, .06, 8.2, '#a9aea6', .15, 0, 0); stack(k, 3, -2.1, 4, 9); });
    const b = new Kit(); b.at(x, .1, z, ry, .8, () => { const s = new T.Shape([[-3.6, -.7], [2.9, -.7], [4, 0], [2.9, .7], [-3.6, .7]].map(p => new T.Vector2(...p))), h = new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }); h.rotateX(-Math.PI / 2); h.rotateY(Math.PI / 2); b.add(h, PAL.ink, -3.1, -.2, 0); for (let i = 0; i < 5; i++) for (const o of [-.33, .33]) b.box(.6, .4 + (i * 7 % 3) * .34, .95, [PAL.red, PAL.sun, PAL.cream, PAL.teal, PAL.pink][(i + (o > 0 ? 2 : 0)) % 5], -3.1 + o, .8, 1.9 - i); b.box(1.2, 1.7, .7, PAL.white, -3.1, .8, 3); }); nl.add(b).userData.sea = true; }
  /* Nieuwe Waterweg, Maas en Waal: een lint van water tot aan de Duitse grens */
  const rhine = new T.CatmullRomCurve3(P.rhine.map(([x, z]) => new T.Vector3(x, 0, z))).getSpacedPoints(90);
  { const l = [], r = []; rhine.forEach((p, i) => { if (!fits(L.nld, p.x, p.z, .5)) return; const a = rhine[Math.max(0, i - 1)], b = rhine[Math.min(90, i + 1)], h = Math.hypot(b.x - a.x, b.z - a.z), w = 1.1 - i / 90 * .5; l.push([p.x - (b.z - a.z) / h * w, p.z + (b.x - a.x) / h * w]); r.unshift([p.x + (b.z - a.z) / h * w, p.z - (b.x - a.x) / h * w]); });
    const g = new T.ShapeGeometry(new T.Shape([...l, ...r].map(([x, z]) => new T.Vector2(x, -z)))); g.rotateX(-Math.PI / 2); k.add(g, '#3b8296', 0, TOP + .04, 0); }
  const river = (x, z, d) => rhine.some(p => Math.hypot(p.x - x, p.z - z) < d);
  /* Westland: kassen; Kinderdijk, Noord-Holland en Friesland: molens */
  for (const o of [0, 2.7]) { const at = [9 + o * .88, TOP, -2.9 + o * .47, -.49, .5]; k.at(...at, () => li.at(...at, () => kits.agri(k, li))); }
  for (const [x, z, s, c] of [[21.3, 9.4, .85, '#5b7f4e'], [23.9, 11.1, .8, '#5b7f4e'], [22.6, -26.4, .9, '#e9dfca'], [51, -54.6, 1.4, PAL.brick]]) k.at(x, TOP, z, 0, s, () => mill(k, c));
  /* windpark op zee */
  for (let i = 0; i < 9; i++) { const x = -11 + (i % 3) * 5.4 + Math.floor(i / 3) * 1.6, z = -17 - Math.floor(i / 3) * 7; k.at(x, .1, z, 0, 1.25, () => { k.cyl(.3, .3, .9, PAL.sun, 0, -.5, 0, 10); turbine(k, 5.4, 2.5, -.35); }); }
  /* Rotterdam: brug en torens */
  k.at(13.4, TOP, 4, Math.PI / 2 - .1, .8, () => { k.box(8, .18, .7, PAL.white, 0, .7, 0).beam(-1.3, 0, 0, -.6, 3, 0, .34, PAL.white).beam(-.6, 3, 0, -1.5, 5.2, 0, .3, PAL.white); for (let i = 0; i < 7; i++) k.beam(-1.45, 5 - i * .13, 0, .6 + i * .52, .8, 0, .035, PAL.white); k.beam(-1.5, 5.1, 0, -3.6, .8, 0, .06, PAL.white); });
  ct.at(17.4, TOP, -.4, 0, 1, () => skyline(ct, 15, 2.4, 4.6, [PAL.white, PAL.steel, PAL.cream, '#c9d8d6'])); ct.at(16.6, TOP, 7.4, 0, 1, () => skyline(ct, 9, 1.6, 3.6, [PAL.white, PAL.steel, PAL.red]));
  /* Amsterdam: grachtenhuizen */
  const hc = [PAL.brick, '#7d3b2c', PAL.ink, '#c98a4b', PAL.cream, '#46614f'];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const h = 1.1 + R() * .8, c = hc[Math.floor(R() * 6)], x = P.nld.amsterdam[0] - 1.8 + i * .62, z = P.nld.amsterdam[1] - 2 + r * 1.9; ct.box(.6, h, 1, c, x, TOP, z); k.gable(1, .55, .6, '#8b3a2a', x, TOP + h, z, Math.PI / 2).box(.44, .5, .05, PAL.white, x, TOP + h - .35, z + .5); }
  for (let i = 0; i < 2; i++) k.box(6.6, .06, .6, '#2a8aa0', P.nld.amsterdam[0] + .7, TOP, P.nld.amsterdam[1] - 1.05 + i * 1.9);
  ct.at(P.nld.utrecht[0], TOP, P.nld.utrecht[1], 0, 1, () => skyline(ct, 12, 2.4, 2.4, hc)); ct.at(P.nld.eindhoven[0], TOP, P.nld.eindhoven[1], 0, 1, () => skyline(ct, 14, 2.8, 3, [PAL.white, PAL.steel, PAL.teal])); ct.at(12.1, TOP, -7.2, 0, 1, () => skyline(ct, 10, 1.5, 3.4, [PAL.white, PAL.brick, PAL.steel]));
  nl.add(k); nl.add(ct, { city: true }); 
  const trees = [];
  const scatter = (polys, n, box, s, test, y = TOP) => { let c = 0, t = 0; while (c < n && t++ < n * 12) { const x = box[0] + R() * (box[2] - box[0]), z = box[1] + R() * (box[3] - box[1]); if (inside(polys, x, z) && (!test || test(x, z)) && fits(polys, x, z, .85 * s)) { trees.push([x, y, z, s * (.42 + R() * .4), polys === L.can ? 1 : polys === L.usa ? 2 : polys === L.sam ? 3 : 0]); c++; } } };
  const [vx, vz] = P.nld.veluwe; scatter(L.nld, small ? 160 : 380, [vx - 12, vz - 10, vx + 12, vz + 11], .8, (x, z) => ((x - vx) / 12) ** 2 + ((z - vz) / 10.5) ** 2 < .55 + R() * .5 && !river(x, z, 1.8)); scatter(L.nld, small ? 90 : 260, [28, 3, 84, 50], .7, (x, z) => !river(x, z, 1.8) && Math.hypot(x - P.nld.eindhoven[0], z - P.nld.eindhoven[1]) > 3.6);
  nl.light(li); for (const s of spin) s.parent = nl.g;

  /* ---- Noord-Amerika ---- */
  const ca = mk('can', L.can, TOP, '#b23f38', '#c65b4b', '#efd9c4', 1, coasts.na);
  const us = mk('usa', L.usa, TOP, '#4166ab', '#5b80bf', '#e6e2d2', .8, coasts.na);
  const mx = mk('mex', L.mex, TOP, '#2f7f55', '#53986a', '#ece0b4', 0, coasts.na);
  mk('cam', L.cam, .6, '#aab3a6', '#b9bfae', '#ded6bd', 0, coasts.na);

  /* Groenland en de Oude Wereld: rustig van kleur, Nederland springt eruit in oranje */
  mk('grl', L.grl, .7, '#cfd6d3', '#e3e7e4', '#eceee8', 1, coasts.na);
  const oud = mk('old', L.old, .8, '#b3b195', '#c6bd9b', '#e2d9bd', 0, coasts.ow, 1);
  const ho = mk('hol', L.hol, 1.15, '#e07b2c', '#ea9145', '#f6dcb0', 0, coasts.ow);
  { const n = spin.length, h = P.home, q = new Kit(); q.at(h.mill[0], .95, h.mill[1], 0, 1.1, () => mill(q)); q.at(h.rotterdam[0], .95, h.rotterdam[1], 0, .42, () => { crane(q, 0, 0); stack(q, 2.4, -.6, 3, 3); }); ho.add(q); for (let i = n; i < spin.length; i++) spin[i].parent = ho.g; }

  /* Midden- en Zuid-Amerika: volgt later, dus rustig van kleur, wel met Andes en regenwoud */
  const sa = mk('sam', L.sam, .8, '#9db096', '#b7bd9f', '#e2d9bd', 0, coasts.sa);

  /* waar elke sector staat: [x, z, draaiing]. De kranen van een haven wijzen naar zee */
  const spots = {
    can: { agri: [-334.6, -32.4], energy: [-250, -29.5], industry: [-279, -17], trade: [-224.5, -12.4, 2.36], water: [-311, -24], health: [-256, -8.5], tech: [-352, -37], other: [-296, -33] },
    usa: { agri: [-309, 10], energy: [-333, 49], industry: [-286, 20], trade: [-315, 66.7, 1.93], water: [-294, 57], health: [-249, 5], tech: [-383, 23], other: [-271, 41] },
    mex: { agri: [-341.5, 86.5], energy: [-364, 58], industry: [-332.5, 95], trade: [-321.2, 105, -2.52], water: [-292, 104], health: [-346, 65], tech: [-343, 97.5], other: [-339, 72] }
  };
  const scale = { can: 1.05, usa: 1.05, mex: .86 }, port = { can: .58, usa: .9, mex: .86 }; // havens liggen aan de rand, en Nova Scotia is smal
  const busy = [[-254.4, 12, 3.6], [-291, 13.4, 2.8], [-380, 36, 3], [-264.6, 73, 2.4], [-306, 58, 2.6], [-268, .6, 3.2], [-375, -32.6, 2.6], [-327.6, 103.6, 3], [-333, 79, 2.4]]; // steden
  for (const c of ['can', 'usa', 'mex']) {
    const o = out.countries[c]; o.marks = {};
    for (const s in spots[c]) {
      const [x, z, ry = .3] = spots[c][s], sc = (s === 'trade' ? port : scale)[c] * (s === 'other' ? .86 : 1), g = new T.Group(); busy.push([x, z, 4.6]);
      const kk = new Kit(), ll = new Kit(), before = spin.length; kits[s](kk, ll, c);
      g.position.set(x, TOP, z); g.scale.setScalar(sc); g.rotation.y = ry;
      const mt = poster(); o.mats.push(mt); const me = kk.mesh(mt); g.add(me); if (ll.parts.length) g.add(new T.Mesh(ll.geo(), glow('#ffcf78', .8)));
      o.g.add(g); o.marks[s] = { g, mt, base: sc, pop: 0, spin: [before, spin.length] };
      for (let i = before; i < spin.length; i++) spin[i].parent = g;
      out.pins.push({ c, s, pos: new T.Vector3(x, TOP + 5.2 * sc, z) });
    }
  }
  /* meren: [x, z, halve lengte, halve breedte, draaiing] */
  const lake = [[-287, -4.5, 7, 2, .12], [-283.6, 9.5, 1.7, 5.6, -.05], [-275, 2.2, 2.8, 3.8, .5], [-268.6, 10.6, 4.4, 1.2, -.42], [-262, 4.6, 3.4, 1.1, -.12], [-314, -31, 1.7, 5, .25], [-343, -73, 5, 1.7, -.4], [-352, -88, 3.6, 2.6, .2]];
  const wet = (x, z, m) => lake.some(([a, b, l, w, r]) => { const c = Math.cos(r), s = Math.sin(r), u = (x - a) * c - (z - b) * s, v = (x - a) * s + (z - b) * c; return (u / (l * 1.15 + m)) ** 2 + (v / (w * 1.15 + m)) ** 2 < 1; });
  const free = (x, z, m = 1) => !busy.some(b => Math.hypot(b[0] - x, b[1] - z) < b[2]) && !wet(x, z, m);

  /* bergen */
  const rk = GEO.ranges, east = [...L.old, ...L.hol];
  k = new Kit(); range(k, rk.rockies, 3.6, L.can, '#7c4b4d', '#f8faf9', free); range(k, rk.coast, 3.4, L.can, '#6d4347', '#f8faf9', free); ca.add(k);
  k = new Kit(); range(k, rk.rockies, 3.6, L.usa, '#51688f', '#f8f6f0', free); range(k, rk.coast, 3.4, L.usa, '#495f86', '#f8f6f0', free); range(k, rk.appal, 2.6, L.usa, '#5f7fae', null, free); us.add(k);
  k = new Kit(); range(k, rk.smocc, 4.2, L.mex, '#2c5f48', null, free); range(k, rk.smori, 4, L.mex, '#336b50', null, free);
  peak(k, -328, 111, 5, 3, '#3d5a4d', '#f5eee2'); peak(k, -331.4, 109.6, 4, 2.6, '#46655a', '#f5eee2');

  { const q = new Kit(); range(q, rk.andes, 4.4, [...L.sam, ...L.cam], '#8b9088', '#f1efe6'); sa.add(q); }
  { const q = new Kit(); for (const [n, c] of [['alps', '#8d9189'], ['scand', '#8a938f'], ['atlas', '#a8946f'], ['ethio', '#a08e6c'], ['drak', '#97906f'], ['cauc', '#929182']]) range(q, rk[n], 4.2, east, c, '#f1efe6'); oud.add(q); }

  /* Mexico: agave, stad */
  for (let i = 0; i < 80; i++) { const x = -342.6 + (i % 10) * .85, z = 102.6 + Math.floor(i / 10) * .8; if (fits(L.mex, x, z, .8) && free(x, z)) k.facet(new T.ConeGeometry(.3, .7, 5), '#2f9d94', x, TOP + .3, z).facet(new T.ConeGeometry(.38, .4, 5), '#1f8a8c', x, TOP + .16, z, 0, .6); }
  mx.add(k);
  k = new Kit(); k.at(-327.6, TOP, 103.6, 0, .8, () => skyline(k, 26, 3, 5, [PAL.cream, PAL.pink, PAL.white, '#f3b562', PAL.teal])); k.at(-333, TOP, 79, 0, .8, () => skyline(k, 14, 2.2, 4, [PAL.cream, PAL.white, PAL.sun])); mx.add(k, { city: true });

  /* VS: akkercirkels, steden */
  k = new Kit(); const gr = ['#7f9fd0', '#35568f', '#a9bfe0', '#e3d3a0', '#5c80b8'];
  for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) { const x = -337 + i * 3.1, z = 20 + j * 3.1; if (R() < .82 && free(x, z, 1.6)) k.cyl(1.36, 1.36, .12, gr[Math.floor(R() * 5)], x, TOP - .02, z, 24); }
  for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { const x = -318 + i * 3.2, z = 3 + j * 2.9 - 6; if (free(x, z, 2.2) && fits(L.usa, x, z, 2.3)) k.box(2.9, .1, 2.6, gr[Math.floor(R() * 5)], x, TOP, z); }
  us.add(k);
  k = new Kit();
  k.at(-254.4, TOP, 12, 0, 1, () => { skyline(k, 40, 3, 9, [PAL.ink, PAL.steel, PAL.cream, PAL.white, '#3b5f78', PAL.brick]); k.box(1.1, 8, 1.1, PAL.cream, .4, 0, .6).box(.75, 1.6, .75, PAL.cream, .4, 8, .6).box(.14, 1.8, .14, PAL.steel, .4, 9.6, .6); });
  k.at(-291, TOP, 13.4, 0, 1, () => skyline(k, 14, 2, 6, [PAL.ink, PAL.steel, PAL.white])); k.at(-380, TOP, 36, 0, 1, () => skyline(k, 16, 2.6, 4, [PAL.white, PAL.cream, PAL.pink])); k.at(-264.6, TOP, 73, 0, 1, () => skyline(k, 9, 1.5, 3.4, [PAL.white, PAL.pink, PAL.glass])); k.at(-306, TOP, 58, 0, 1, () => skyline(k, 12, 2, 4.6, [PAL.steel, PAL.white, PAL.ink]));
  us.add(k, { city: true });

  /* Canada: Toronto, Vancouver, meren */
  k = new Kit(); k.at(-268, TOP, .6, 0, 1, () => { skyline(k, 20, 2.3, 4.6, [PAL.white, PAL.steel, PAL.glass, PAL.ink]); k.cyl(.26, .1, 7, PAL.white, .3, 0, 1.4, 10).cyl(.3, .6, .4, PAL.red, .3, 5, 1.4).cyl(.6, .3, .35, PAL.white, .3, 5.4, 1.4); }); k.at(-375, TOP, -32.6, 0, 1, () => skyline(k, 12, 1.6, 4, [PAL.glass, PAL.white, PAL.steel])); ca.add(k, { city: true });
  k = new Kit(); for (const [x, z, a, b, r] of lake) { const s = new T.Shape(), n = 26; for (let i = 0; i < n; i++) { const t = i / n * 6.283, w = 1 + Math.sin(t * 3 + x) * .12 + Math.sin(t * 5 + z) * .07; const px = Math.cos(t) * a * w, pz = Math.sin(t) * b * w; i ? s.lineTo(px, pz) : s.moveTo(px, pz); } const g = new T.ShapeGeometry(s); g.rotateX(-Math.PI / 2); k.add(g, '#3b7a96', x, TOP + .05, z, 0, r); }
  { const m = k.mesh(poster({ polygonOffset: true, polygonOffsetFactor: -1 }), false); out.group.add(m); }

  const near = (l, x, z, d) => l.some(p => Math.hypot(p[0] - x, p[1] - z) < d);
  const mtn = [...rk.rockies, ...rk.coast];
  scatter(L.can, small ? 1100 : 2600, [-400, -62, -205, 4], 1, (x, z) => free(x, z) && !near(mtn, x, z, 5));
  scatter(L.usa, small ? 120 : 300, [-396, -14, -372, 18], 1, (x, z) => free(x, z) && !near(rk.coast, x, z, 3));
  scatter(L.usa, small ? 150 : 380, [-288, 10, -240, 52], .8, (x, z) => free(x, z) && Math.hypot(x + 252, z - 12) > 5);
  { const [x, z] = P.later.label; scatter(L.sam, small ? 420 : 1000, [x - 50, z - 46, x + 42, z + 24], 1.15, (a, b) => !near(rk.andes, a, b, 9) && ((a - x + 4) / 44) ** 2 + ((b - z + 12) / 30) ** 2 < .7 + R() * .5, .8); }
  const tg = new Kit().cone(.62, 1.5, '#fff', 0, .25, 0, 6).cone(.46, 1.1, '#fff', 0, 1, 0, 6, .5).box(.14, .3, .14, '#7a5a3c').geo();
  const M = new T.Matrix4(), tcs = [['#2a5550', '#36655a', '#244a4a', '#4a7567'], ['#7c2a2c', '#92352f', '#64262b', '#a8503f'], ['#28456f', '#35588a', '#223b60', '#456a9a']]; // Canada: esdoorns
  for (const w of [0, 1, 2, 3]) { const own = trees.filter(t => t[4] === w), tm = poster(), ti = new T.InstancedMesh(tg, tm, own.length); if (w % 3) [ca, us][w - 1].mats.push(tm);
  own.forEach(([x, y, z, s], i) => { ti.setMatrixAt(i, M.makeScale(s, s * (1 + R() * .4), s).setPosition(x, y, z)); ti.setColorAt(i, new T.Color(tcs[w % 3][i % 4])); }); ti.castShadow = true; ti.receiveShadow = true; ti.frustumCulled = false; [nl, ca, us, sa][w].g.add(ti); }

  /* rotors */
  const mkRotor = (type) => { const kk = new Kit(); if (type) for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .4; kk.add(new T.BoxGeometry(.03, 1, .05).translate(0, .5, 0), PAL.ink, 0, 0, 0, a).add(new T.BoxGeometry(.03, .74, .22).translate(.02, .6, .1), PAL.cream, 0, 0, 0, a); } else { for (let i = 0; i < 3; i++) { const s = new T.Shape([[-.03, 0], [.05, 0], [.075, .2], [.015, 1], [-.015, 1]].map(p => new T.Vector2(...p))); const g = new T.ExtrudeGeometry(s, { depth: .03, bevelEnabled: false }); g.rotateY(Math.PI / 2); kk.add(g, PAL.white, 0, 0, 0, i * 2.0944); } kk.add(new T.SphereGeometry(.075, 10, 8), PAL.red); } return kk.geo(); };
  const rm = poster({ side: T.DoubleSide });
  out.rotors = [0, 1].map(t => { const l = spin.filter(s => s[6] === t), m = new T.InstancedMesh(mkRotor(t), rm, l.length); m.castShadow = true; m.frustumCulled = false; m.userData.l = l; out.group.add(m); return m; });
  const Q = new T.Quaternion(), Q2 = new T.Quaternion(), X = new T.Vector3(1, 0, 0), Y = new T.Vector3(0, 1, 0), V = new T.Vector3(), S = new T.Vector3();
  out.tick = t => { for (const m of out.rotors) { m.userData.l.forEach((s, i) => { Q.setFromAxisAngle(Y, -s[3] * 0 + s[3]).multiply(Q2.setFromAxisAngle(X, t * s[5] + i * 1.7)); M.compose(V.set(s[0], s[1], s[2]), Q, S.setScalar(s[4])); if (s.parent) { s.parent.updateMatrixWorld(); M.premultiply(s.parent.matrixWorld); } m.setMatrixAt(i, M); }); m.instanceMatrix.needsUpdate = true; } };
  return out;
}

/* ---------- op zee ---------- */
export function makeBergs() {
  const k = new Kit(), r = rng(77);
  const spots = [[-122, -13, 7], [-158, 22, 6], [-164, -14, 8.5], [-172, 34, 7], [-178, -30, 9], [-106, -28, 5], [-136, 44, 6]];
  for (const [x, z, h] of spots) {
    const g = new T.IcosahedronGeometry(1, 1), p = g.attributes.position, seen = {};
    for (let i = 0; i < p.count; i++) { const key = [0, 1, 2].map(a => p.array[i * 3 + a].toFixed(2)).join(); const q = seen[key] ??= .72 + r() * .55; let y = p.getY(i) * q; p.setXYZ(i, p.getX(i) * q * h * .75, (y > 0 ? Math.pow(y, .8) : y * .4) * h, p.getZ(i) * q * h * .6); }
    g.computeVertexNormals(); k.add(g, '#e9f5f3', x, -.4, z, 0, r() * 6);
    k.facet(new T.IcosahedronGeometry(h * .16, 0), '#d6ecec', x + h * .9, .1, z + h * .4);
  }
  const m = k.mesh(poster()); return { mesh: m, tops: [[-128, 9, 8], [-136, 15, 2], [-126, 11.5, -13], null, [-125, 2.5, 11], [-150, 21, -16]].map(q => q && new T.Vector3(...q)) };
}

export function makeLighthouse() {
  const g = new T.Group(), k = new Kit();
  for (const [x, z, h, r] of [[0, 0, 2.6, 4.4], [3, 1.4, 1.5, 2.6], [-3, .8, 1.8, 2.8], [.8, 3, 1.1, 2.4]]) peak(k, x, z, h, r, '#47616b', null, -.4);
  k.cyl(1.05, .85, 2, PAL.white, 0, 1.4, 0, 18).cyl(.86, .76, 1.7, PAL.red, 0, 3.4, 0, 18).cyl(.77, .67, 1.7, PAL.white, 0, 5.1, 0, 18).cyl(.67, .58, 1.6, PAL.red, 0, 6.8, 0, 18).cyl(.95, .95, .14, PAL.ink, 0, 8.4, 0, 18).cyl(.9, .9, .06, PAL.ink, 0, 8.9, 0, 18).cyl(.36, .36, .95, '#ffe9a8', 0, 8.5, 0, 12).cone(.75, .75, PAL.red, 0, 9.4, 0, 14).box(1.6, 1.1, 1.3, PAL.white, 1.8, 1.4, .6).gable(1.7, .6, 1.5, PAL.red, 1.8, 2.5, .6);
  g.add(k.mesh(poster()));
  g.add(new T.Mesh(new Kit().cyl(.4, .4, .8, '#fff', 0, 8.55, 0).geo(), glow('#ffe9a0', 1)));
  const uB = { value: 0 }, cone = new T.ConeGeometry(9, 90, 40, 1, true); cone.translate(0, -45, 0); cone.rotateZ(Math.PI / 2); // punt in de lamp, langs +x
  const bm = new T.ShaderMaterial({
    uniforms: { ...U, uB }, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide,
    vertexShader: `varying float vL;varying vec3 vN,vV;void main(){vL=abs(position.x)/90.;vec4 w=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;vV=w.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `varying float vL;varying vec3 vN,vV;uniform float uB;${GLSL_COMMON}void main(){float g=grain();float a=pow(abs(dot(normalize(vN),normalize(vV))),1.4);float b=pow(1.-vL,1.6)*a*uB;gl_FragColor=vec4(vec3(1.,.8,.42)*max(0.,b*(1.+g*.6)),1.);}`
  });
  const beams = new T.Group(); for (const r of [Math.PI]) { const m = new T.Mesh(cone, bm); m.rotation.y = r; beams.add(m); } beams.position.y = 8.95; beams.rotation.z = -.05; g.add(beams);
  g.userData = { beams, uB }; return g;
}

export function makeRoutes(paths) {
  const g = new T.Group(); g.userData.r = [];
  for (const { pts, main } of paths) {
    const cv = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], .55, p[1]))), n = 160, len = cv.getLength(), pos = [], uv = [], id = [], side = [];
    for (let i = 0; i <= n; i++) { const p = cv.getPointAt(i / n), t = cv.getTangentAt(i / n); pos.push(p.x, p.y, p.z, p.x, p.y, p.z); side.push(-t.z, t.x, t.z, -t.x); uv.push(i / n * len, 0, i / n * len, 1); if (i < n) id.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
    const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); b.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); b.setAttribute('side', new T.Float32BufferAttribute(side, 2)); b.setIndex(id);
    const u = { uW: { value: .85 }, uDraw: { value: 0 }, uOn: { value: 1 }, uFlow: { value: 1 }, uFade: { value: 1 } };
    const m = new T.Mesh(b, new T.ShaderMaterial({ uniforms: { ...U, ...u, uLen: { value: len } }, transparent: true, side: T.DoubleSide, depthWrite: false,
      vertexShader: `varying vec2 vU;attribute vec2 side;uniform float uW;void main(){vU=uv;vec3 p=position;p.xz+=side*uW;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
      fragmentShader: `varying vec2 vU;uniform float uFade,uTime,uDraw,uOn,uW,uFlow,uLen;void main(){float d=fract((vU.x-uTime*3.*uFlow)/(4.*max(1.,uW/1.1)));float a=smoothstep(.0,.04,d)*smoothstep(.62,.58,d);float e=smoothstep(.0,.12,vU.y)*smoothstep(1.,.88,vU.y);a*=step(vU.x,uDraw*uLen)*e;vec3 c=mix(vec3(.96,.93,.87),vec3(.88,.38,.24),uOn);gl_FragColor=vec4(c,a*mix(.75,1.,uOn)*uFade);}` }));
    m.renderOrder = 3; m.frustumCulled = false; g.add(m); g.userData.r.push({ ...u, main, curve: cv, end: pts[pts.length - 1] });
  }
  const nl = paths[0].pts, full = {}; ['can', 'usa', 'mex'].forEach((c, i) => { full[c] = new T.CatmullRomCurve3([...nl, ...paths[i + 1].pts.slice(1)].map(p => new T.Vector3(p[0], 0, p[1]))); }); g.userData.full = full;
  return g;
}

export function makeClouds() {
  const g = new T.Group(), r = rng(21), mat = poster();
  for (const [x, y, z, s] of [[-246, 22, 66, 5], [-392, 24, 74, 7], [-408, 22, 4, 6], [-286, 26, -112, 8], [-352, 22, 134, 6], [-276, 22, 128, 6], [-22, 17, -52, 5], [30, 22, 40, 5], [66, 24, -40, 6]]) {
    const k = new Kit(); for (let i = 0; i < 6; i++) { const q = s * (.45 + r() * .4) * (1 - Math.abs(i - 2.5) * .14); k.add(new T.SphereGeometry(q, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(1.15, .62, .9), '#fffaf0', (i - 2.5) * s * .52, 0, (r() - .5) * s * .5); }
    k.add(new T.CylinderGeometry(s * .2, s * .2, .01, 8), '#fffaf0'); const m = k.mesh(mat, false); m.receiveShadow = false; m.position.set(x, y, z); m.userData.x = x; g.add(m);
  }
  return g;
}
