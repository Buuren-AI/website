/* Speelstukken op de kaartentafel van de demo: kans, tarief, eisen en keuze. Ze staan naast de route en komen op als het schip langsvaart. */
import * as T from 'three';
import { Kit, PAL } from './build.js';
import { poster } from './poster.js';

const base = k => k.cyl(6.6, 6.6, .9, PAL.ink, 0, -.3, 0, 40).cyl(6.15, 6.15, .25, PAL.cream, 0, .6, 0, 40);
const tube = (k, r0, r1, a, b, color) => { const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), g = new T.CylinderGeometry(r1, r0, d.length(), 20); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize())); A.add(B).multiplyScalar(.5); k.add(g, color, A.x, A.y, A.z); };

const MODELS = [
  /* kans: een verrekijker op statief */
  k => {
    const h = [0, 6, 0]; for (const [x, z] of [[-3, 1.6], [2.6, 2.4], [.4, -3.2]]) k.beam(...h, x, .8, z, .42, '#6d4a38');
    const p = t => [-4.6 + t * 9.2, 5.2 + t * 3.1, .9 - t * 1.8];
    tube(k, .7, .8, p(0), p(.28), PAL.ink); tube(k, .95, 1.05, p(.26), p(.6), PAL.red); tube(k, 1.25, 1.35, p(.58), p(1), PAL.sun); tube(k, 1.5, 1.5, p(.95), p(1.02), PAL.ink); tube(k, 1.2, 1.2, p(1.01), p(1.03), PAL.glass);
    k.cyl(.7, .5, 1, PAL.ink, 0, 5.6, 0);
  },
  /* tarief: een douanepost met slagboom */
  k => {
    k.box(3, 4, 3, PAL.white, -3, .8, -.8).box(3.06, 1.3, 2.2, '#4a627f', -3, 2.7, -.8).box(3.8, .5, 3.8, PAL.red, -3, 4.8, -.8);
    k.box(.8, 3, .8, PAL.ink, -.3, .8, 2.1); const a = .42; for (let i = 0; i < 7; i++) { const x = .2 + i * .92; k.at(-.3, 3.3, 2.1, 0, 1, q => q.add(new T.BoxGeometry(.93, .5, .4), i % 2 ? PAL.white : PAL.red, x * Math.cos(a), x * Math.sin(a), 0, 0, 0, a)); }
    k.box(3.4, 1.5, 1.6, PAL.teal, 2.6, .8, -2.2).box(3.4, 1.5, 1.6, PAL.sun, 2.3, 2.3, -2.2);
  },
  /* eisen: een document met zegel */
  k => {
    k.at(0, .8, 0, .25, 1, q => {
      q.box(6.4, 8.2, .4, PAL.ink, 0, 0, -.1).box(5.8, 7.5, .3, PAL.white, 0, .3, .2); q.box(2.2, .8, .7, PAL.sun, 0, 7.6, .15);
      for (let i = 0; i < 4; i++) q.box(.7, .7, .12, i < 3 ? PAL.teal : '#c9d0d6', -2, 5.9 - i * 1.15, .38).box(2.9 - (i % 2) * .7, .34, .12, '#8b9aa8', .3 - (i % 2) * .35, 6.08 - i * 1.15, .38);
      const s = new T.CylinderGeometry(1.05, 1.05, .3, 18); q.add(s, PAL.red, 1.5, 1.7, .45, Math.PI / 2);
    });
  },
  /* keuze: een wegwijzer op een windroos */
  k => {
    for (let i = 0; i < 8; i++) { const L = i % 2 ? 3 : 5.6, s = new T.Shape([new T.Vector2(0, -.95), new T.Vector2(L, 0), new T.Vector2(0, .95)]), g = new T.ExtrudeGeometry(s, { depth: .18, bevelEnabled: false }); g.rotateX(-Math.PI / 2); g.rotateY(i * Math.PI / 4); k.add(g, i % 2 ? '#a9b4bf' : i ? PAL.teal : PAL.red, 0, .86 + (i % 2 ? 0 : .04), 0); }
    k.cyl(.36, .36, 8.4, PAL.ink, 0, .8, 0).cyl(.6, .1, .8, PAL.sun, 0, 9.1, 0);
    const sign = (y, ry, c) => { const s = new T.Shape([new T.Vector2(-1, -.75), new T.Vector2(3.6, -.75), new T.Vector2(4.6, 0), new T.Vector2(3.6, .75), new T.Vector2(-1, .75)]), g = new T.ExtrudeGeometry(s, { depth: .35, bevelEnabled: false }); g.translate(0, 0, .36); k.add(g, c, 0, y, 0, 0, ry); };
    sign(7.6, .35, PAL.red); sign(5.7, Math.PI + .5, PAL.cream);
  }
];
export function makePieces() {
  const g = new T.Group(), mat = poster({}); g.userData.items = MODELS.map(f => { const k = new Kit(); base(k); f(k); const m = k.mesh(mat); m.scale.setScalar(.001); m.visible = false; m.userData.s = 0; g.add(m); return m; }); return g;
}
