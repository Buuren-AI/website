import * as T from 'three';
import GEO from './geo.json';
import { Kit, PAL, rng } from './build.js';
import { poster, glow, U, GLSL_COMMON } from './poster.js';

export { GEO };
const TOP = 1.1; // hoogte van het landvlak
function slab(polys, h) {
  const shapes = polys.map(p => { const s = new T.Shape(p[0].map(([x, z]) => new T.Vector2(x, -z))); s.holes = p.slice(1).map(r => new T.Path(r.map(([x, z]) => new T.Vector2(x, -z)))); return s; });
  const g = new T.ExtrudeGeometry(shapes, { depth: h + .8, bevelEnabled: true, bevelThickness: .3, bevelSize: .28, bevelOffset: -.28, bevelSegments: 1 });
  g.rotateX(-Math.PI / 2); g.translate(0, -1.1, 0); return g;
}

const spin = []; // rotors: [x,y,z,ry,schaal,snelheid]
const R = rng(5);
function turbine(k, h, r, ry) {
  k.cyl(.13, .07, h, PAL.white, 0, 0, 0, 10).box(.5, .22, .22, PAL.white, 0, h - .08, 0, ry);
  const p = new T.Vector3(Math.cos(ry) * -.32, h + .03, Math.sin(ry) * .32).applyMatrix4(k.m), s = new T.Vector3().setFromMatrixScale(k.m).x;
  spin.push([p.x, p.y, p.z, ry + Math.PI, r * s, 1 + R() * .5]);
}
function crane(k, x, z) {
  for (const a of [-1, 1]) for (const b of [-.6, .6]) k.box(.16, 2.6, .16, PAL.slate, x + a * .8, 0, z + b);
  k.box(1.8, .2, 1.4, PAL.slate, x, 2.5, z).box(5.6, .2, .22, PAL.slate, x - .7, 3.3, z - .25).box(5.6, .2, .22, PAL.slate, x - .7, 3.3, z + .25).box(.14, 1.7, .14, PAL.slate, x + .4, 2.6, z);
  k.beam(x + .4, 4.3, z, x - 3.3, 3.4, z, .06, PAL.ink).beam(x + .4, 4.3, z, x + 2, 3.4, z, .06, PAL.ink).box(.5, .4, .5, PAL.white, x - 1.5, 2.95, z).box(.03, 1.1, .03, PAL.ink, x - 2.4, 2.2, z).box(.42, .3, .9, PAL.red, x - 2.4, 1.9, z);
}
function stack(k, x, z, nx, nz) { const c = [PAL.deep, PAL.slate, PAL.mist, PAL.cream, PAL.white, PAL.red]; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) for (let t = 0; t < 1 + R() * 3; t++) k.box(.95, .36, .4, c[Math.floor(R() * 6)], x + i * 1.02 - 1, t * .37, z + j * .46); }
function skyline(k, n, spread, max, cols, gap = .1) {
  for (let i = 0; i < n; i++) { const a = R() * 7, d = Math.sqrt(R()) * spread, h = max * (.25 + .75 * R()) * (1 - d / spread * .65), w = .5 + R() * .55, x = Math.cos(a) * d, z = Math.sin(a) * d; const c = cols[Math.floor(R() * cols.length)]; k.box(w, h, w * (.8 + R() * .4), c, x, 0, z); if (R() < .4) k.box(w * .6, h * .18, w * .6, c, x, h, z); }
}


function peak(k, x, z, h, r, rock, snowC, y = TOP) {
  const n = 7, pos = [], ring = (rad, hh, j) => Array.from({ length: n }, (_, i) => { const a = (i + R() * .5) / n * 6.283; const q = rad * (1 - j + R() * 2 * j); return [Math.cos(a) * q, hh * (1 - j * .4 + R() * j * .8), Math.sin(a) * q]; });
  const a = ring(r, 0, .12), b = ring(r * .42, h * .58, .16), top = [r * (R() - .5) * .15, h, r * (R() - .5) * .15];
  const rocks = [], snow = [];
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; rocks.push(...a[i], ...b[i], ...a[j], ...a[j], ...b[i], ...b[j]); (snowC ? snow : rocks).push(...b[i], ...top, ...b[j]); }
  for (const [p, c] of [[rocks, rock], [snow, snowC]]) if (p.length) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); k.add(g, c, x, y, z); }
}
export function makeLands(coasts, small) {
  const group = new T.Group(), L = GEO.land, P = GEO.places;
  const mk = (polys, h, base, vary, coast) => group.add(new Kit().add(slab(polys, h), base).mesh(poster({ land: { tex: coast.tex, box: coast.box, sand: '#dcd9d1', vary, snow: 0 } })));
  mk(L.nld, TOP, '#b9c0b8', '#c9cdc4', coasts.nl); mk(L.nei, .7, '#c3c8c2', '#ced1ca', coasts.nl);
  mk(L.can, TOP, '#b9c0c0', '#c8cccb', coasts.na); mk(L.usa, TOP, '#c0c3bd', '#cccdc6', coasts.na);
  const k = new Kit(), city = new Kit(), tones = [PAL.white, PAL.cream, PAL.glass, PAL.steel, PAL.mist];

  /* Rotterdam: haven, torens en windpark */
  k.at(P.nld.maasvlakte[0] + 2, TOP, P.nld.maasvlakte[1] + 1, 0, .8, () => { crane(k, 0, 0); crane(k, 0, 2.4); crane(k, 0, -2.4); stack(k, 3, -2, 5, 9); });
  const [rx, rz] = P.nld.rotterdam;
  k.at(rx + 1.2, TOP, rz + 1.6, -.25, 1.15, () => { k.box(8, .18, .7, PAL.white, 0, .7, 0).beam(-1.3, 0, 0, -.6, 3, 0, .34, PAL.white).beam(-.6, 3, 0, -1.5, 5.2, 0, .3, PAL.white); for (let i = 0; i < 7; i++) k.beam(-1.45, 5 - i * .13, 0, .6 + i * .52, .8, 0, .035, PAL.white); k.beam(-1.5, 5.1, 0, -3.6, .8, 0, .06, PAL.white); });
  city.at(rx + 2.4, TOP, rz - 2.4, 0, 1, () => skyline(city, 15, 2.6, 4.6, tones)); city.at(rx + 6.5, TOP, rz + .6, 0, 1, () => skyline(city, 9, 1.8, 3.6, tones)); city.at(P.nld.denhaag[0] + 2, TOP, P.nld.denhaag[1] - 2, 0, 1, () => skyline(city, 10, 1.8, 3.4, tones));
  for (let i = 0; i < 9; i++) { const x = -11 + (i % 3) * 5.4 + Math.floor(i / 3) * 1.6, z = -17 - Math.floor(i / 3) * 7; k.at(x, .1, z, 0, 1.25, () => { k.cyl(.3, .3, .9, PAL.steel, 0, -.5, 0, 10); turbine(k, 5.4, 2.5, -.35); }); }

  /* New York: skyline en haven */
  city.at(-252.6, TOP, 12.4, 0, 1, () => { skyline(city, small ? 40 : 64, 4.2, 9, tones); city.box(1.1, 8, 1.1, PAL.cream, .4, 0, .6).box(.75, 1.6, .75, PAL.cream, .4, 8, .6).box(.14, 1.8, .14, PAL.steel, .4, 9.6, .6); });
  k.at(-226.6, TOP, -9.8, Math.PI, 1.05, () => { crane(k, 0, 0); crane(k, 0, 2.6); stack(k, 2.6, -.6, 4, 5); });
  group.add(k.mesh(poster()), city.mesh(poster({ city: true })));

  /* rotors van de windmolens */
  const kk = new Kit(); for (let i = 0; i < 3; i++) { const s = new T.Shape([[-.03, 0], [.05, 0], [.075, .2], [.015, 1], [-.015, 1]].map(p => new T.Vector2(...p))), g = new T.ExtrudeGeometry(s, { depth: .03, bevelEnabled: false }); g.rotateY(Math.PI / 2); kk.add(g, PAL.white, 0, 0, 0, i * 2.0944); } kk.add(new T.SphereGeometry(.075, 10, 8), PAL.steel);
  const rotor = new T.InstancedMesh(kk.geo(), poster({ side: T.DoubleSide }), spin.length); rotor.castShadow = true; rotor.frustumCulled = false; group.add(rotor);
  const Q = new T.Quaternion(), Q2 = new T.Quaternion(), X = new T.Vector3(1, 0, 0), Y = new T.Vector3(0, 1, 0), V = new T.Vector3(), S = new T.Vector3(), M = new T.Matrix4();
  return { group, tick(t) { spin.forEach((s, i) => rotor.setMatrixAt(i, M.compose(V.set(s[0], s[1], s[2]), Q.setFromAxisAngle(Y, s[3]).multiply(Q2.setFromAxisAngle(X, t * s[5] + i * 1.7)), S.setScalar(s[4])))); rotor.instanceMatrix.needsUpdate = true; } };
}

/* plekken in de mist waar de losse onderwerpen zweven */
export const TOPICS = [[-128, 9, 8], [-136, 15, 2], [-126, 11.5, -13], [-125, 2.5, 11], [-150, 21, -16]].map(q => new T.Vector3(...q));

export function makeLighthouse() {
  const g = new T.Group(), k = new Kit();
  for (const [x, z, h, r] of [[0, 0, 2.6, 4.4], [3, 1.4, 1.5, 2.6], [-3, .8, 1.8, 2.8], [.8, 3, 1.1, 2.4]]) peak(k, x, z, h, r, '#4a5668', null, -.4);
  k.cyl(1.05, .85, 2, PAL.white, 0, 1.4, 0, 18).cyl(.86, .76, 1.7, PAL.ink, 0, 3.4, 0, 18).cyl(.77, .67, 1.7, PAL.white, 0, 5.1, 0, 18).cyl(.67, .58, 1.6, PAL.ink, 0, 6.8, 0, 18).cyl(.95, .95, .14, PAL.ink, 0, 8.4, 0, 18).cyl(.9, .9, .06, PAL.ink, 0, 8.9, 0, 18).cyl(.36, .36, .95, '#ffe9a8', 0, 8.5, 0, 12).cone(.75, .75, PAL.ink, 0, 9.4, 0, 14).box(1.6, 1.1, 1.3, PAL.white, 1.8, 1.4, .6).box(1.7, .12, 1.4, PAL.ink, 1.8, 2.5, .6);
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
