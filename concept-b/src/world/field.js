/* Het veld: duizenden pinnen in één tekenopdracht, met een kleine natuurkundige simulatie op de CPU.
   Elke pin heeft een hoogte, een warmte (kans) en een toon (zee of land). set() geeft de pinnen een nieuwe vorm;
   vanaf een beginpunt loopt er dan een golf over het veld. Geen bibliotheek nodig: rauwe WebGL2. */
import { PLATE } from './projection.js';

const VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 p;      // hoek, straal, laag (0 voet, 1 schouder, 2 kop)
layout(location=1) in vec2 cell;
layout(location=2) in vec4 A;      // hoogte, warmte, gloed, schaduwlijn
layout(location=3) in vec4 B;      // toon, vloeibaar, hoogte van de buren, toeval
uniform mat4 VP; uniform vec3 eye; uniform float R, T, still;
out vec3 vP, vN; out vec4 vA; out vec4 vB; out float vK;
void main(){
  float wave = B.y * (1.-still) * (.42*sin(cell.x*.11 + T*.9 + sin(cell.y*.07)*2.) + .34*sin(cell.y*.16 - T*.7 + cell.x*.05));
  float h = max(.05, A.x + wave);
  vec2 to = normalize(eye.xz - cell + vec2(1e-4)); float a0 = atan(to.y, to.x);
  float a = p.z < .5 || p.y > 1.5 ? p.x + a0 : p.x; float r = min(p.y, 1.);
  if (p.y > 1.5) r = 1.;
  vec2 d = vec2(cos(a), sin(a));
  float bev = R * .34;
  float y = p.z < .5 ? min(-.5, h - bev) : p.z < 1.5 ? h - bev : h;
  vP = vec3(cell.x + d.x*r*R, y, cell.y + d.y*r*R);
  vN = p.z < .5 || p.y > 1.5 ? vec3(d.x, 0., d.y) : p.z < 1.5 ? normalize(vec3(d.x, .55, d.y)) : vec3(d.x*.22*step(.1,p.y), 1., d.y*.22*step(.1,p.y));
  vK = p.z < 1.5 ? 1. : p.y; vA = vec4(h, A.yzw); vB = B;
  gl_Position = VP * vec4(vP, 1.);
}`;
const FS = `#version 300 es
precision highp float;
in vec3 vP, vN; in vec4 vA; in vec4 vB; in float vK;
uniform vec3 eye, sun, bg, sea, land, warm, hot; uniform float night, fogA, fogB, R; uniform vec4 lamp;
out vec4 o;
void main(){
  vec3 n = normalize(vN), v = normalize(eye - vP);
  float heat = clamp(vA.y, 0., 1.), up = smoothstep(-1., 1., (vP.y - vA.x + 7.) / 5.);
  float ht = heat * mix(.35, 1., up);
  vec3 base = mix(sea, land, vB.x);
  base *= 1. - .07 * (vB.w - .5) * (1. + vB.x);
  vec3 col = mix(base, warm, smoothstep(.04, .42, ht)); col = mix(col, hot, smoothstep(.34, .8, ht));
  /* licht: zon met echte schaduwlijn, hemel, en verdonkering tussen de pinnen */
  float sh = smoothstep(vA.w - .9, vA.w + .9, vP.y), dl = max(dot(n, sun), 0.) * sh;
  float ao = mix(.34, 1., smoothstep(vB.z - 4.5, vB.z + 3.5, vP.y)); ao *= mix(1., smoothstep(-9., 1., vA.x - vB.z), .65);
  vec3 sky = mix(vec3(.60,.66,.76), vec3(.24,.26,.36), night), sunC = mix(vec3(1.06,.99,.92), vec3(.42,.46,.62), night);
  vec3 c = col * (sky * (.55 + .45 * n.y) * ao + sunC * dl * .82);
  /* glans en rand */
  float sp = pow(max(dot(reflect(-v, n), sun), 0.), 26.) * sh; c += sunC * sp * mix(.16, .3, night) * (1. - heat * .5);
  c += sky * pow(1. - max(dot(n, v), 0.), 4.) * mix(.16, .34, night) * ao;
  c *= 1. - .16 * smoothstep(.7, .8, vK) * (1. - smoothstep(.86, .97, vK)) * step(vK, .995); // gedraaid randje op de kop
  /* warmte straalt zelf, vooral bij nacht */
  c += mix(warm, hot, heat) * ht * mix(.10, .78, night) * mix(.5, 1., n.y * .5 + .5);
  vec3 gl = mix(hot, vec3(1., .82, .62), .45); c += gl * vA.z * mix(.32, 1.1, night) * up;
  /* lamp van de aanwijzer, alleen bij nacht */
  float ld = length(vP.xz - lamp.xy); c += col * vec3(.75,.85,1.2) * lamp.z * night * exp(-ld*ld/420.) * (.3 + .7 * max(n.y, 0.));
  float f = smoothstep(fogA, fogB, length(eye - vP)); vec2 e = smoothstep(vec2(0.), vec2(16., 14.), vec2(${(PLATE.w / 2).toFixed(1)}, ${(PLATE.h / 2).toFixed(1)}) - abs(vP.xz)); f = max(f, 1. - e.x * e.y);
  o = vec4(mix(c, bg, f), 1.);
}`;

const sh = (gl, t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/* de vorm van één pin: een halve huls naar de camera toe, plus een bolle kop */
function pin() {
  const v = [], ix = [], SEG = 6, CAP = 8;
  for (let i = 0; i <= SEG; i++) { const a = (i / SEG - .5) * Math.PI * 1.06; v.push(a, 1, 0, a, 2, 1); }
  for (let i = 0; i < SEG; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
  const b = v.length / 3;
  for (let i = 0; i < CAP; i++) { const a = i / CAP * Math.PI * 2; v.push(a, 1, 1, a, .78, 2); }
  const m = v.length / 3; v.push(0, 0, 2);
  for (let i = 0; i < CAP; i++) { const a = b + i * 2, c = b + (i + 1) % CAP * 2; ix.push(a, a + 1, c, c, a + 1, c + 1, a + 1, m, c + 1); }
  return [new Float32Array(v), new Uint16Array(ix)];
}

export class Field {
  constructor(canvas, spacing) {
    const gl = this.gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
    if (!gl) throw new Error('webgl2');
    this.canvas = canvas; this.T = 0; this.still = false; this.rings = []; this.press = [0, 0, 0]; this.lamp = [0, 0, 0];
    const p = this.prog = gl.createProgram(); gl.attachShader(p, sh(gl, gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl, gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    gl.useProgram(p); this.u = new Proxy({}, { get: (o, k) => k in o ? o[k] : o[k] = gl.getUniformLocation(p, k) });
    gl.enable(gl.DEPTH_TEST); this.build(spacing);
  }
  build(s) {
    const gl = this.gl; if (this.vao) { gl.deleteVertexArray(this.vao); this.bufs.forEach(b => gl.deleteBuffer(b)); }
    const W = this.W = Math.round(PLATE.w / s), H = this.H = Math.round(PLATE.h / (s * .866)), N = this.N = W * H; this.s = s;
    const cell = this.cell = new Float32Array(N * 2);
    for (let j = 0, k = 0; j < H; j++) for (let i = 0; i < W; i++, k++) { cell[k * 2] = (i + .25 + (j & 1) * .5 - W / 2) * s; cell[k * 2 + 1] = (j + .5 - H / 2) * s * .866; }
    const f = () => new Float32Array(N);
    Object.assign(this, { h: f(), v: f(), th: f(), nh: f(), heat: f(), theat: f(), nheat: f(), tone: f(), ttone: f(), ntone: f(), liq: f(), nliq: f(), delay: f(), A: new Float32Array(N * 4), B: new Float32Array(N * 4), waiting: 0, flow: null });
    for (let k = 0; k < N; k++) this.B[k * 4 + 3] = hash(k);
    const [v, ix] = pin(); this.count = ix.length;
    const b = () => gl.createBuffer(), [bv, bi, bc, ba, bb] = this.bufs = [b(), b(), b(), b(), b()];
    gl.bindVertexArray(this.vao = gl.createVertexArray());
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bi); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
    const at = (buf, data, loc, n, use, div) => { gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, use); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, n, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(loc, div); };
    at(bv, v, 0, 3, gl.STATIC_DRAW, 0); at(bc, cell, 1, 2, gl.STATIC_DRAW, 1); at(ba, this.A, 2, 4, gl.DYNAMIC_DRAW, 1); at(bb, this.B, 3, 4, gl.DYNAMIC_DRAW, 1);
    this.dirty = true;
  }
  /* nieuwe vorm. fn(x, z, k, uit) vult uit = [hoogte, warmte, toon, vloeibaar] */
  set(fn, [ox, oz] = [0, 0], speed = 95, now = false) {
    const { N, cell, nh, nheat, ntone, nliq, delay } = this, o = [0, 0, 0, 0];
    this.fn = fn; this.flow = null;
    for (let k = 0; k < N; k++) {
      const x = cell[k * 2], z = cell[k * 2 + 1]; o[0] = o[1] = o[2] = o[3] = 0; fn(x, z, k, o);
      nh[k] = o[0]; nheat[k] = o[1]; ntone[k] = o[2]; nliq[k] = o[3]; delay[k] = Math.hypot(x - ox, z - oz) / speed + this.B[k * 4 + 3] * .22;
    }
    this.since = 0; this.waiting = 1;
    if (now || this.still) { this.th.set(nh); this.h.set(nh); this.v.fill(0); this.theat.set(nheat); this.heat.set(nheat); this.ttone.set(ntone); this.tone.set(ntone); this.liq.set(nliq); this.waiting = 0; }
    this.dirty = true;
  }
  ring(x, z, a = 7, speed = 26, life = 3.4) { if (!this.still) { this.rings.push({ x, z, a, speed, life, t: 0 }); if (this.rings.length > 5) this.rings.shift(); } }
  step(dt) {
    const { N, W, H, h, v, th, nh, heat, theat, nheat, tone, ttone, ntone, liq, nliq, delay, cell, A, B, rings, press, still, s } = this;
    if (!still) this.T += dt;
    if (this.waiting) {
      this.since += dt; const t = this.since; let left = 0;
      for (let k = 0; k < N; k++) if (delay[k] >= 0) { if (t >= delay[k]) { th[k] = nh[k]; theat[k] = nheat[k]; ttone[k] = ntone[k]; delay[k] = -1; } else left = 1; }
      this.waiting = left;
    }
    const K = 46, D = 9.5, e = 1 - Math.exp(-dt * 5), pr = press[2] > .01 && !still, px = press[0], pz = press[1], pa = press[2];
    let move = 0;
    for (let k = 0; k < N; k++) {
      let goal = th[k];
      if (pr) { const dx = cell[k * 2] - px, dz = cell[k * 2 + 1] - pz, q = dx * dx + dz * dz; if (q < 260) goal += pa * 4.2 * Math.exp(-q / 48); }
      const d = goal - h[k]; if (!still) { v[k] += (d * K - v[k] * D) * dt; h[k] += v[k] * dt; } else h[k] = goal;
      if (d > .01 || d < -.01) move++;
      heat[k] += (theat[k] - heat[k]) * e; tone[k] += (ttone[k] - tone[k]) * e; liq[k] += (nliq[k] - liq[k]) * e;
      const a = k * 4; A[a] = h[k]; A[a + 1] = heat[k]; A[a + 2] = 0; B[a] = tone[k]; B[a + 1] = liq[k];
    }
    for (let r = rings.length - 1; r >= 0; r--) {
      const g = rings[r]; g.t += dt; if (g.t > g.life) { rings.splice(r, 1); continue; }
      const rad = g.t * g.speed, f = 1 - g.t / g.life, lo = Math.max(0, rad - 8) ** 2, hi = (rad + 8) ** 2;
      for (let k = 0; k < N; k++) { const dx = cell[k * 2] - g.x, dz = cell[k * 2 + 1] - g.z, q = dx * dx + dz * dz; if (q > lo && q < hi) { const u = (Math.sqrt(q) - rad) / 2.6, w = Math.exp(-u * u) * f; A[k * 4] += g.a * w; A[k * 4 + 2] += w * .9; } }
      move++;
    }
    /* stroom langs een route: lichtpulsen die van begin naar eind lopen */
    if (this.flow && !still) { for (const [k, u, w] of this.flow) { const q = ((u * 3 - this.T * .42) % 1 + 1) % 1, g = Math.exp(-((q - .5) ** 2) / .006) * w; A[k * 4 + 2] += g * 1.1; A[k * 4] += g * 1.2; } move++; }
    /* schaduw: één veeg over het raster in de richting van de zon; daarna de gemiddelde hoogte van de buren */
    const drop = .74 * s;
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const k = j * W + i, a = k * 4, pi = i - (j & 1 ? 0 : 1);
      A[a + 3] = j && pi >= 0 ? Math.max(A[(k - i - W + pi) * 4], A[(k - i - W + pi) * 4 + 3]) - drop : -9;
      B[a + 2] = j && j < H - 1 && i && i < W - 1 ? (A[a - 4] + A[a + 4] + A[a - W * 4] + A[a + W * 4]) * .25 : A[a];
    }
    return move;
  }
  draw(cam, look, size) {
    const { gl, u } = this, [w, h] = size; gl.viewport(0, 0, w, h); gl.clearColor(...look.bg, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bufs[3]); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.A); gl.bindBuffer(gl.ARRAY_BUFFER, this.bufs[4]); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.B);
    gl.uniformMatrix4fv(u.VP, false, cam.vp); gl.uniform3fv(u.eye, cam.eye); gl.uniform1f(u.R, this.s * .47); gl.uniform1f(u.T, this.T); gl.uniform1f(u.still, this.still ? 1 : 0);
    gl.uniform3f(u.sun, -.41, .69, -.6); for (const k of ['bg', 'sea', 'land', 'warm', 'hot']) gl.uniform3fv(u[k], look[k]);
    gl.uniform1f(u.night, look.night); gl.uniform1f(u.fogA, cam.d * look.fog[0]); gl.uniform1f(u.fogB, cam.d * look.fog[1]); gl.uniform4f(u.lamp, this.lamp[0], this.lamp[1], this.lamp[2], 0);
    gl.bindVertexArray(this.vao); gl.drawElementsInstanced(gl.TRIANGLES, this.count, gl.UNSIGNED_SHORT, 0, this.N);
  }
  /* hoogte op een plek, voor de labels */
  at(x, z) { const j = Math.max(0, Math.min(this.H - 1, Math.round(z / (this.s * .866) + this.H / 2 - .5))), i = Math.max(0, Math.min(this.W - 1, Math.round(x / this.s + this.W / 2 - .25 - (j & 1) * .5))); return this.A[(j * this.W + i) * 4]; }
}

/* camera: kijkt naar t vanaf afstand d, draaihoek az en hoogte el (graden). ox/oy schuiven het beeld opzij zodat er ruimte voor tekst is */
export function camera({ t, d, az, el, fov = 30, ox = 0, oy = 0 }, asp) {
  const r = Math.PI / 180, ce = Math.cos(el * r), dir = [Math.sin(az * r) * ce, Math.sin(el * r), Math.cos(az * r) * ce], eye = t.map((v, i) => v + dir[i] * d);
  const z = dir, xl = Math.hypot(z[2], z[0]), x = [z[2] / xl, 0, -z[0] / xl], y = [z[1] * x[2] - 0, z[2] * x[0] - z[0] * x[2], -z[1] * x[0]];
  const f = 1 / Math.tan(fov * r / 2), n = 4, F = 900, a = (F + n) / (n - F), b = 2 * F * n / (n - F), dt = v => -(v[0] * eye[0] + v[1] * eye[1] + v[2] * eye[2]);
  const V = [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, dt(x), dt(y), dt(z), 1];
  const vp = new Float32Array(16), sx = f / asp;
  for (let i = 0; i < 4; i++) { const X = V[i * 4], Y = V[i * 4 + 1], Z = V[i * 4 + 2], W = V[i * 4 + 3]; vp[i * 4] = sx * X - ox * Z; vp[i * 4 + 1] = f * Y - oy * Z; vp[i * 4 + 2] = a * Z + b * W; vp[i * 4 + 3] = -Z; }
  return { vp, eye, d, x, y, z, f, asp, ox, oy };
}
export function screen(c, p, w, h) { const m = c.vp, q = i => m[i] * p[0] + m[i + 4] * p[1] + m[i + 8] * p[2] + m[i + 12], W = q(3); return [(q(0) / W * .5 + .5) * w, (.5 - q(1) / W * .5) * h, W]; }
/* waar raakt de aanwijzer (−1..1) het vlak y = 3 */
export function ground(c, nx, ny) { const a = (nx - c.ox) * c.asp / c.f, b = (ny - c.oy) / c.f, r = [0, 1, 2].map(i => c.x[i] * a + c.y[i] * b - c.z[i]); if (r[1] > -.02) return null; const k = (3 - c.eye[1]) / r[1]; return [c.eye[0] + r[0] * k, c.eye[2] + r[2] * k]; }
