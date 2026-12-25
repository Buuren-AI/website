import * as T from 'three';
import { Kit, PAL, rng } from './build.js';
import { poster, glow } from './poster.js';

export const L = 19, BEAM = 3;
const mix = (a, b, t) => a + (b - a) * t;

/* romp: t van achtersteven (0) naar boeg (1), v van kiel (0) naar dek (1), s = zijde */
function hull(t, v, s, out = new T.Vector3()) {
  const u = Math.max(0, (t - .68) / .32), a = Math.max(0, (.14 - t) / .14);
  const deck = 1 - Math.pow(u, 3.2), wl = 1 - Math.pow(u, 1.55);
  let hw = BEAM / 2 * mix(wl, deck, Math.pow(v, 1.7)) * (1 - a * a * (.18 + .5 * (1 - v)));
  hw *= mix(.72, 1, Math.min(1, v * 3.2));
  const x = -L / 2 + t * L + Math.pow(u, 1.5) * 1.5 * Math.pow(v, 1.3) - a * .2 * v;
  const y = -.9 + v * 3.05 + Math.pow(u, 2.2) * .55 * v + a * .15 * v;
  return out.set(x, y, hw * s);
}
function strip(v0, v1, nt = 56, nv = 6, t0 = 0, t1 = 1, off = 0, uv = false) {
  const pos = [], idx = [], uvs = [];
  const p = new T.Vector3();
  for (const s of [1, -1]) {
    const b = pos.length / 3;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nt; i++) {
      const t = t0 + (t1 - t0) * i / nt; hull(t, v0 + (v1 - v0) * j / nv, s, p);
      pos.push(p.x + off * .5, p.y, p.z + off * s); uvs.push(s > 0 ? i / nt : 1 - i / nt, j / nv);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nt; i++) {
      const a = b + j * (nt + 1) + i, c = a + nt + 1;
      s > 0 ? idx.push(a, a + 1, c, a + 1, c + 1, c) : idx.push(a, c, a + 1, a + 1, c, c + 1);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); if (uv) g.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx); g.computeVertexNormals(); return g;
}
function cap(t, color, k, v0 = 0, v1 = 1) { // spiegel
  const pos = [], a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), d = new T.Vector3(), n = 8;
  for (let i = 0; i < n; i++) { const p = v0 + (v1 - v0) * i / n, q = v0 + (v1 - v0) * (i + 1) / n; hull(t, p, -1, a); hull(t, p, 1, b); hull(t, q, -1, c); hull(t, q, 1, d); for (const w of [a, b, d, a, d, c]) pos.push(w.x, w.y, w.z); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); k.add(g, color);
}
function deck(k, color, drop = .16) {
  const pos = [], a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), d = new T.Vector3(), n = 40;
  for (let i = 0; i < n; i++) { hull(i / n, 1, -1, a); hull(i / n, 1, 1, b); hull((i + 1) / n, 1, -1, c); hull((i + 1) / n, 1, 1, d); for (const w of [a, b, d, a, d, c]) pos.push(w.x, w.y - drop, w.z * .97); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); k.add(g, color);
}
/* het echte logo op de boeg, iets aangezet zodat het op afstand leesbaar blijft */
function nameTexture(img) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 200; const x = c.getContext('2d');
  if (img) { const w = 900, h = w * img.height / img.width, y = (200 - h) / 2; for (let i = 0; i < 16; i++) x.drawImage(img, 62 + Math.cos(i / 16 * 6.283) * 3.2, y + Math.sin(i / 16 * 6.283) * 3.2, w, h); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#f3e8d6'; x.fillRect(0, 0, 1024, 200); }
  const t = new T.CanvasTexture(c); t.anisotropy = 8; return t;
}

export function makeShip(logo) {
  const ship = new T.Group(), k = new Kit();
  k.add(strip(0, .33), PAL.brick).add(strip(.33, .345, 56, 1), PAL.cream).add(strip(.345, .93), PAL.ink).add(strip(.93, 1, 56, 1), PAL.cream);
  cap(0, PAL.brick, k, 0, .33); cap(0, PAL.ink, k, .33, .93); cap(0, PAL.cream, k, .93, 1); deck(k, '#7d4a3c');
  /* brug en schoorsteen */
  const bx = -L / 2 + 2.5, dy = 2;
  k.box(1.3, 4.3, 2.4, PAL.white, bx, dy, 0);
  for (let i = 0; i < 4; i++) k.box(1.34, .14, 2.2, '#3a4f6b', bx, dy + .65 + i * .72, 0);
  k.box(1, .62, 3.2, PAL.white, bx + .22, dy + 4.3, 0).box(1.04, .26, 3.04, PAL.ink, bx + .24, dy + 4.46, 0).box(1.16, .06, 3.3, PAL.steel, bx + .2, dy + 4.92, 0);
  for (const s of [1, -1]) { for (let i = 0; i < 26; i++) k.box(.025, .26, .025, PAL.cream, -L / 2 + .4 + i * .52, 2.14, s * BEAM * .475); k.box(13.1, .025, .025, PAL.cream, -L / 2 + 6.9, 2.4, s * BEAM * .475); k.box(1.1, .3, .34, PAL.red, bx - .1, dy + 1.5, s * 1.38).box(.9, .1, .3, PAL.white, bx - .1, dy + 1.8, s * 1.38); }
  k.box(.08, 1.1, .08, PAL.ink, bx, dy + 5.1, 0).box(.1, .1, 1, PAL.cream, bx, dy + 5.75, 0).cyl(.22, .22, .3, PAL.white, bx - .3, dy + 5.1, .8);
  k.box(.8, 3.1, 1.1, PAL.ink, bx - 1.25, dy, 0).box(.84, .34, 1.14, PAL.cream, bx - 1.25, dy + 2.3, 0).box(.5, .4, .3, PAL.steel, bx - 1.25, dy + 3.1, .2).box(.5, .4, .3, PAL.steel, bx - 1.25, dy + 3.1, -.25);
  /* voorschip */
  const f = L / 2 - .9;
  k.cyl(.09, .05, 2.6, PAL.cream, f, 2.4, 0, 8).box(.06, .06, .9, PAL.cream, f, 4.2, 0).box(.4, .2, .24, PAL.steel, f - .5, 2.3, .4).box(.4, .2, .24, PAL.steel, f - .5, 2.3, -.4);
  k.box(.12, .95, 2.75, PAL.cream, f - 1.35, 2.15, 0);
  for (const s of [1, -1]) { k.box(.08, .26, .07, PAL.steel, f + .55, 1.5, s * .74, s * .7); }
  const mat = poster({ side: T.DoubleSide }); ship.add(k.mesh(mat));

  const name = new T.Mesh(strip(.62, .84, 30, 3, .735, .925, .02, true), poster({ vertexColors: false, map: nameTexture(logo), transparent: true, polygonOffset: true, polygonOffsetFactor: -2 }));
  ship.add(name);

  /* containers */
  const cw = .465, ch = .44, cl = 1.08, q = new Kit();
  q.box(cl, ch * .96, cw * .95, '#fff');
  for (const s of [1, -1]) {
    q.box(.03, ch * .8, .03, '#ddd', s * cl / 2, .05, .09).box(.03, ch * .8, .03, '#ddd', s * cl / 2, .05, -.09).box(.02, ch * .96, .015, '#ccc', s * cl / 2, 0, 0);
    for (let i = 0; i < 8; i++) q.box(.05, ch * .78, .03, '#eee', -cl / 2 + .14 + i * .12, .06, s * cw * .475);
  }
  const cols = [PAL.red, PAL.red, PAL.brick, PAL.sun, PAL.teal, PAL.deep, PAL.deep, PAL.cream, '#637089', '#637089', '#3f6f93'];
  const r = rng(11), list = [], tiers = [5, 6, 7, 7, 6, 7, 7, 6, 6, 5, 4];
  for (let b = 0; b < 11; b++) for (let i = 0; i < 6; i++) {
    const max = tiers[b] - (r() < .3 ? 1 : 0) - (b == 10 && (i == 0 || i == 5) ? 9 : 0) - (b == 9 && (i == 0 || i == 5) ? 1 : 0);
    for (let t = 0; t < max; t++) list.push([bx + 1.5 + b * 1.14, 1.98 + t * ch, (i - 2.5) * cw]);
  }
  const im = new T.InstancedMesh(q.geo(), poster(), list.length), M = new T.Matrix4();
  list.forEach((p, i) => { im.setMatrixAt(i, M.makeTranslation(...p)); im.setColorAt(i, new T.Color(cols[Math.floor(r() * cols.length)])); });
  im.castShadow = im.receiveShadow = true; ship.add(im);

  /* lichten */
  const l = new Kit();
  for (let i = 0; i < 4; i++) for (let j = -4; j <= 4; j++) if (r() < .8) l.box(.03, .13, .15, '#fff', bx + .67, dy + .68 + i * .72, j * .25);
  for (let j = -6; j <= 6; j++) l.box(.03, .2, .16, '#fff', bx + .77, dy + 4.49, j * .24);
  l.box(.12, .12, .12, '#fff', f, 5, 0).box(.12, .12, .12, '#fff', bx, dy + 6.2, 0);
  ship.add(new T.Mesh(l.geo(), glow('#ffd27a', .55)));

  /* boeggolf */
  const wv = [], id = [], n = 26;
  for (const s of [1, -1]) {
    const b = wv.length / 3; const p = new T.Vector3();
    for (let i = 0; i <= n; i++) {
      const e = i / n; hull(1 - e * .42, .3, s, p);
      const h = (Math.sin(Math.min(1, e * 5) * Math.PI * .5)) * .62 * Math.exp(-e * 3.2), o = .08 + e * 1.5;
      wv.push(p.x + .12, -.1, p.z, p.x, h, p.z + s * o * .55, p.x - .15, -.12, p.z + s * (o + .35));
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const a = b + i * 3 + j; id.push(a, a + 3, a + 1, a + 1, a + 3, a + 4); }
  }
  const bg = new T.BufferGeometry(); bg.setAttribute('position', new T.Float32BufferAttribute(wv, 3)); bg.setIndex(id); bg.computeVertexNormals();
  const bow = new T.Mesh(new Kit().add(bg, '#f3fbf6').geo(), poster({ side: T.DoubleSide })); bow.receiveShadow = true; ship.add(bow); ship.userData.bow = bow;
  return ship;
}

export function makePilot() {
  const k = new Kit(), s = new T.Shape([[-1.1, -.42], [.55, -.42], [1.35, 0], [.55, .42], [-1.1, .42]].map(p => new T.Vector2(...p)));
  const h = new T.ExtrudeGeometry(s, { depth: .5, bevelEnabled: true, bevelSize: .08, bevelThickness: .08, bevelSegments: 1 }); h.rotateX(-Math.PI / 2);
  k.add(h, PAL.sun, 0, 0, 0).box(2.1, .08, .9, PAL.ink, -.1, .02, 0).box(1, .5, .66, PAL.white, -.1, .55, 0).box(.7, .34, .6, PAL.white, 0, 1.05, 0).box(.74, .18, .62, PAL.ink, 0, 1.13, 0).box(.85, .07, .72, PAL.red, 0, 1.39, 0).cyl(.03, .02, .8, PAL.ink, -.25, 1.4, 0, 6).box(.02, .26, .42, PAL.red, -.25, 1.9, .22);
  const g = new T.Group(); g.add(k.mesh(poster()));
  g.add(new T.Mesh(new Kit().box(.1, .1, .1, '#fff', -.25, 2.2, 0).geo(), glow('#fff3c4', .9))); return g;
}
