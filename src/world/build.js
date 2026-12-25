/* Klein bouwsetje: losse vormen met een kleur, samengevoegd tot één mesh. */
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

export class Kit {
  constructor() { this.parts = []; this.m = new T.Matrix4(); this.stack = []; }
  at(x, y, z, ry = 0, s = 1, fn) {
    this.stack.push(this.m.clone());
    this.m.multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), ry), new T.Vector3(s, s, s)));
    fn(this); this.m = this.stack.pop(); return this;
  }
  add(geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    g.applyMatrix4(this.m.clone().multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(1, 1, 1))));
    const c = new T.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
    g.setAttribute('color', new T.BufferAttribute(a, 3)); this.parts.push(g); return this;
  }
  /* y is de onderkant */
  box(w, h, d, color, x = 0, y = 0, z = 0, ry = 0) { return this.add(new T.BoxGeometry(w, h, d), color, x, y + h / 2, z, 0, ry); }
  cyl(r0, r1, h, color, x = 0, y = 0, z = 0, n = 14) { return this.add(new T.CylinderGeometry(r1, r0, h, n), color, x, y + h / 2, z); }
  facet(geo, color, ...p) { const g = geo.index ? geo.toNonIndexed() : geo.clone(); g.computeVertexNormals(); return this.add(g, color, ...p); }
  cone(r, h, color, x = 0, y = 0, z = 0, n = 6, ry = 0) { return this.facet(new T.ConeGeometry(r, h, n), color, x, y + h / 2, z, 0, ry); }
  beam(ax, ay, az, bx, by, bz, t, color) {
    const a = new T.Vector3(ax, ay, az), b = new T.Vector3(bx, by, bz), d = b.clone().sub(a), g = new T.BoxGeometry(t, d.length(), t);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()));
    a.add(b).multiplyScalar(.5); return this.add(g, color, a.x, a.y, a.z);
  }
  /* zadeldak: nok langs x */
  gable(w, h, d, color, x = 0, y = 0, z = 0, ry = 0) {
    const s = new T.Shape([new T.Vector2(-d / 2, 0), new T.Vector2(d / 2, 0), new T.Vector2(0, h)]);
    const g = new T.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }); g.translate(0, 0, -w / 2); g.rotateY(Math.PI / 2);
    return this.add(g, color, x, y, z, 0, ry);
  }
  geo() { const g = mergeGeometries(this.parts); this.parts.forEach(p => p.dispose()); this.parts = []; return g; }
  mesh(mat, cast = true) { const m = new T.Mesh(this.geo(), mat); m.castShadow = cast; m.receiveShadow = true; return m; }
}

export const PAL = { ink: '#1b2a49', red: '#bf4a33', sun: '#dcab5b', cream: '#f3e8d6', white: '#f7f6f2', teal: '#2f6d78', deep: '#274566', pink: '#c98b74', grass: '#7f9f72', pine: '#2a5550', brick: '#96482f', steel: '#8b9aa8', glass: '#bcd6d6' };
