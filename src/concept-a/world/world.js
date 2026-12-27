/* Tekent het huis van concept A in WebGL. Eén kaart met vooraf berekend hemellicht, echte zonneschaduw en spiegeling in vloer en water.
   Er wordt alleen getekend als er iets beweegt. */
import * as T from 'three';
import { BOXES, ZONES, C, charts, ATLAS, DOORS, DOOR_W, DOOR_H, OPEN, MONO, MONO_Z, PLATES, PLATE, WINDOW, FRAME } from './scene.mjs';
import { STATIONS } from './stations.mjs';

const VERT = `
in vec3 col; in vec2 luv; in float gloss;
uniform mat4 uVP, uSM; uniform vec4 uTint;
out vec3 vP, vN, vC; out vec2 vL, vU; out float vG; out vec4 vS;
void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vC = mix(col, uTint.rgb, uTint.a); vL = luv; vU = uv; vG = gloss; vS = uSM * w; gl_Position = uVP * w; }`;

const COMMON = `
precision highp float; precision highp sampler2DShadow;
uniform vec3 uSun, uSunCol, uTop, uHor, uCam, uBall; uniform float uBallR, uTime; uniform vec2 uRes;
vec3 tone(vec3 c){ c *= .92; c = c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14); return pow(clamp(c, 0., 1.), vec3(1. / 2.2)); }
vec3 sky(vec3 d){ float h = clamp(d.y, 0., 1.), k = pow(1. - h, 3.); vec3 c = mix(uTop, uHor, k); float s = max(dot(d, uSun), 0.);
  return c + uSunCol * (.05 * pow(s, 6.) + .10 * pow(s, 60.) + 1.6 * smoothstep(.9994, .9997, s)); }
float h21(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }`;

const SHADOW = `
uniform sampler2DShadow uSh; uniform sampler2D uShB; uniform float uSoft, uTexel, uPen; in vec4 vS;
const int TAPS = QT;
float shade(vec3 n){
  vec3 s = vS.xyz * .5 + .5; if (s.x < .01 || s.y < .01 || s.x > .99 || s.y > .99) return 0.;
  float bias = .0006 + .0012 * (1. - max(dot(n, uSun), 0.)), sum = 0., cnt = 0.;
  for (int i = 0; i < 12; i++) { float a = float(i) * 2.39996, r = sqrt((float(i) + .5) / 12.) * uSoft * 1.5; float d = texture(uShB, s.xy + vec2(cos(a), sin(a)) * r).r; if (d < s.z - bias * 1.6) { sum += d; cnt += 1.; } }
  float w = cnt < .5 ? uTexel : clamp((s.z - sum / cnt) * uPen, uTexel, uSoft), q = 0.;
  for (int i = 0; i < TAPS; i++) { float a = float(i) * 2.39996, r = sqrt((float(i) + .5) / float(TAPS)) * w; q += texture(uSh, vec3(s.xy + vec2(cos(a), sin(a)) * r, s.z - bias)); }
  return q / float(TAPS); }`;

const FRAG = `${COMMON}${SHADOW}
in vec3 vP, vN, vC; in vec2 vL, vU; in float vG; out vec4 o;
uniform sampler2D uLight, uRefl, uMask; uniform vec3 uAmb; uniform float uMirror, uAlpha, uShine;
void main(){
  if (uMirror > .5 && vP.y < .02) discard;
  vec3 n = normalize(vN), alb = vC;
  vec2 q = abs(n.y) > .5 ? vP.xz : abs(n.x) > .5 ? vP.zy : vP.xy;
  #ifndef BALL
  alb *= .955 + .09 * noise(q * .55) * (.6 + .4 * noise(q * vec2(2.3, 1.1)));
  #endif
  vec3 ind;
  #ifdef DYN
  ind = uAmb * (.62 + .38 * n.y) * mix(.62, 1., smoothstep(0., 1.6, vP.y));
  #else
  vec3 l = texture(uLight, vL).rgb; ind = l * l * 4.;
  if (vG > .5) { vec2 g = vP.xz / vec2(3., 3.), e = abs(fract(g + .5) - .5) * 3., w = fwidth(vP.xz); float j = 1. - min(smoothstep(.006, .006 + w.x * 1.3, e.x), smoothstep(.006, .006 + w.y * 1.3, e.y)); alb *= 1. - .22 * j * exp(-length(vP - uCam) * .03); }
  #endif
  #ifndef BALL
  vec3 b = uBall - vP; float bl = length(b); ind *= 1. - .85 * clamp(dot(n, b / bl), 0., 1.) * min(1., uBallR * uBallR / (bl * bl));
  #endif
  float nl = max(dot(n, uSun), 0.), sh = nl > 0. ? shade(n) : 0.;
  vec3 c = alb * (ind + uSunCol * nl * sh);
  vec3 v = normalize(vP - uCam);
  #ifdef BALL
  vec3 r = reflect(v, n); float f = .35 + .65 * pow(1. - max(dot(-v, n), 0.), 4.);
  vec3 env = mix(uAmb * vec3(.55, .46, .46), sky(r), smoothstep(-.45, .75, r.y));
  c = alb * (ind * .6 + uSunCol * nl * sh * .55) + env * alb * f * 1.1 + uSunCol * sh * pow(max(dot(r, uSun), 0.), 40.) * .5;
  #else
  if (vG > .5 && uMirror < .5 && n.y > .5) {
    vec2 uv = gl_FragCoord.xy / uRes; float f = .045 + .5 * pow(1. - max(-v.y, 0.), 5.); vec3 r = vec3(0.);
    for (int i = 0; i < 4; i++) { vec2 d = vec2(i & 1, i >> 1) - .5; r += textureLod(uRefl, uv + d * .006, 2.2).rgb; }
    r = r * .25; r = r * r * 6.; c = mix(c, r, f * (.75 + .25 * noise(vP.xz * .8)));
  }
  #endif
  c = mix(c, mix(uHor, uTop, .25) * .9, 1. - exp(-max(length(vP - uCam) - 20., 0.) * .0016));
  if (uMirror > .5) { o = vec4(sqrt(c / 6.), 1.); return; }
  o = vec4(tone(c), uAlpha);
  #ifdef MASK
  o.a *= texture(uMask, vU).a;
  #endif
}`;

const SKYF = `${COMMON} in vec2 vU; out vec4 o; uniform mat4 uInv; uniform float uMirror;
void main(){ vec4 a = uInv * vec4(vU * 2. - 1., 1., 1.); vec3 d = normalize(a.xyz / a.w - uCam); if (uMirror > .5) d.y = abs(d.y); vec3 c = sky(d); o = uMirror > .5 ? vec4(sqrt(c / 6.), 1.) : vec4(tone(c), 1.); }`;

const WATER = `${COMMON}${SHADOW} in vec3 vP; out vec4 o; uniform sampler2D uRefl; uniform float uMirror; uniform vec3 uAmb;
vec2 wave(vec2 p){ vec2 g = vec2(0.); float a = .5, f = .55; for (int i = 0; i < 5; i++) { float t = float(i) * 2.1 + .4; vec2 d = vec2(cos(t), sin(t)); g += d * cos(dot(p, d) * f + uTime * (.55 + .32 * float(i))) * a * f; a *= .52; f *= 1.95; } return g; }
void main(){ if (uMirror > .5) discard; vec3 v = vP - uCam; float D = length(v); v /= D; float far = 1. / (1. + D * .035);
  vec2 g = wave(vP.xz * 1.3) * .055; vec3 n = normalize(vec3(-g.x * far, 1., -g.y * far)); float f = .06 + .94 * pow(1. - max(dot(-v, n), 0.), 5.);
  vec2 uv = gl_FragCoord.xy / uRes + vec2(g.x, g.y * 1.6) * .32 * (.25 + far); vec3 r = textureLod(uRefl, clamp(uv, .002, .998), .6).rgb; r = r * r * 6.;
  float sh = shade(vec3(0, 1, 0)); vec3 deep = vec3(.045, .05, .11) + vec3(.10, .085, .10) * uSunCol * .16 * sh;
  vec3 c = mix(deep, r, clamp(f * 1.25 + .1, 0., 1.)); vec3 h = normalize(uSun - v); c += uSunCol * sh * pow(max(dot(n, h), 0.), 380.) * 1.4;
  c = mix(c, uHor * .8, 1. - exp(-max(D - 80., 0.) * .0009)); o = vec4(tone(c), 1.); }`;

const lerp = (a, b, t) => a + (b - a) * t, mix3 = (a, b, t) => a.map((x, i) => lerp(x, b[i], t));
const ease = t => t * t * (3 - 2 * t);

function staticGeometry() {
  const P = [], N = [], K = [], L = [], G = [], I = [];
  for (const c of charts()) {
    const b = BOXES[c.box], base = P.length / 3, nor = [0, 0, 0]; nor[c.ax] = c.s;
    for (const [i, j] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
      const p = [0, 0, 0]; p[c.ax] = c.s > 0 ? b.max[c.ax] : b.min[c.ax]; p[c.u] = i ? b.max[c.u] : b.min[c.u]; p[c.v] = j ? b.max[c.v] : b.min[c.v];
      P.push(...p); N.push(...nor); K.push(...b.col); G.push(b.gloss && c.ax === 1 ? 1 : 0);
      L.push((c.px + .5 + i * (c.nu - 1)) / ATLAS, (c.py + .5 + j * (c.nv - 1)) / ATLAS);
    }
    I.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  const g = new T.BufferGeometry(), set = (n, a, k) => g.setAttribute(n, new T.Float32BufferAttribute(a, k));
  set('position', P, 3); set('normal', N, 3); set('col', K, 3); set('luv', L, 2); set('gloss', G, 1); set('uv', new Array(P.length / 3 * 2).fill(0), 2); g.setIndex(I);
  return g;
}
const dress = (g, col) => { const n = g.attributes.position.count; g.setAttribute('col', new T.Float32BufferAttribute(Array.from({ length: n }, () => col).flat(), 3)); g.setAttribute('luv', new T.Float32BufferAttribute(new Array(n * 2).fill(0), 2)); g.setAttribute('gloss', new T.Float32BufferAttribute(new Array(n).fill(0), 1)); return g; };

export async function createWorld({ canvas, light, names, font, small, onframe }) {
  const R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false });
  R.outputColorSpace = T.LinearSRGBColorSpace; R.autoClear = false; R.info.autoReset = false;
  const img = new Image(); img.src = light; await img.decode();
  const lm = new T.Texture(img); lm.flipY = false; lm.generateMipmaps = false; lm.minFilter = lm.magFilter = T.LinearFilter; lm.colorSpace = T.NoColorSpace; lm.needsUpdate = true;

  const SZ = small ? 1024 : 2048, target = (s, cmp) => { const d = new T.DepthTexture(s, s, T.FloatType); d.minFilter = d.magFilter = cmp ? T.LinearFilter : T.NearestFilter; if (cmp) d.compareFunction = T.LessEqualCompare; const t = new T.WebGLRenderTarget(s, s, { depthTexture: d, minFilter: T.NearestFilter, magFilter: T.NearestFilter }); return t; };
  const sh = target(SZ, true), shB = target(1024, false);
  const refl = new T.WebGLRenderTarget(4, 4, { generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, samples: 0 });

  const U = { uVP: { value: new T.Matrix4() }, uSM: { value: new T.Matrix4() }, uSun: { value: new T.Vector3() }, uSunCol: { value: new T.Vector3() }, uTop: { value: new T.Vector3() }, uHor: { value: new T.Vector3() }, uCam: { value: new T.Vector3() }, uBall: { value: new T.Vector3() }, uBallR: { value: .9 }, uTime: { value: 0 }, uRes: { value: new T.Vector2() }, uSh: { value: sh.depthTexture }, uShB: { value: shB.depthTexture }, uSoft: { value: .02 }, uTexel: { value: 1.4 / SZ }, uPen: { value: .1 }, uLight: { value: lm }, uRefl: { value: refl.texture }, uMirror: { value: 0 }, uInv: { value: new T.Matrix4() }, uAmb: { value: new T.Vector3(.5, .45, .55) } };
  const mat = (frag, defs = {}, extra = {}, o = {}) => new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: VERT, fragmentShader: frag.replace('QT', small ? '14' : '24'), uniforms: { ...U, uTint: { value: new T.Vector4(0, 0, 0, 0) }, uAlpha: { value: 1 }, uMask: { value: null }, ...extra }, defines: defs, side: T.DoubleSide, ...o });
  const S = new T.Scene(), add = (g, m, order = 0) => { const x = new T.Mesh(g, m); x.frustumCulled = false; x.renderOrder = order; S.add(x); return x; };

  const skyM = add(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: 'out vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, .99999, 1.); }', fragmentShader: SKYF, uniforms: U, depthWrite: false }), -1);
  add(staticGeometry(), mat(FRAG));
  const amb = v => ({ uAmb: { value: new T.Vector3(...v) } });
  /* deuren, met de scharnierkant links */
  const doorG = new T.BoxGeometry(DOOR_W, DOOR_H, .35).translate(DOOR_W / 2, DOOR_H / 2, -.175), doorM = mat(FRAG, { DYN: 1 }, amb([.62, .52, .62]));
  const doors = DOORS.map(x => { const m = add(dress(doorG.clone(), C.deur), doorM); m.position.set(x - DOOR_W / 2, 0, -1.2); return m; });
  const last = add(dress(new T.BoxGeometry(FRAME.w, FRAME.h, .4).translate(FRAME.w / 2, FRAME.h / 2, -.2), C.deur), mat(FRAG, { DYN: 1 }, amb([.8, .5, .5]))); last.position.set(FRAME.x - FRAME.w / 2, 6, FRAME.z - .8); last.rotation.y = 1.25;
  /* zuilen */
  const monoM = mat(FRAG, { DYN: 1 }, amb([.62, .56, .74]));
  const monos = MONO.map(x => { const m = add(dress(new T.BoxGeometry(3.4, 1, 3.4).translate(0, .5, 0), C.kalk), monoM); m.position.set(x, 0, MONO_Z); return m; });
  /* de bol: jouw vraag */
  const ball = add(dress(new T.SphereGeometry(1, 64, 40), [.86, .5, .13]), mat(FRAG, { DYN: 1, BALL: 1 }, amb([.55, .42, .5])));
  /* water in de hof en de zee achter het terras */
  const waterM = new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: VERT, fragmentShader: WATER.replace('QT', '8'), uniforms: { ...U, uTint: { value: new T.Vector4() } }, side: T.DoubleSide });
  const water = add(dress(new T.PlaneGeometry(50, 42.8).rotateX(-Math.PI / 2).translate(0, .03, -80.4), [0, 0, 0]), waterM), sea = add(dress(new T.PlaneGeometry(6000, 3000).rotateX(-Math.PI / 2).translate(0, .02, -1624), [0, 0, 0]), waterM);

  /* namen in de muur */
  const signs = [];
  async function letters(txt, h, col, a) {
    const c = document.createElement('canvas'), x = c.getContext('2d'), px = 150, f = `500 ${px}px "${font}"`;
    x.font = f; const w = Math.ceil(x.measureText(txt).width) + 24; c.width = w; c.height = px * 1.24; x.font = f; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText(txt, 12, px * .64);
    const t = new T.CanvasTexture(c); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter;
    const g = dress(new T.PlaneGeometry(h * c.width / c.height, h), col); return [g, mat(FRAG, { DYN: 1, MASK: 1 }, { ...amb(a), uMask: { value: t } }, { transparent: true, depthWrite: false })];
  }
  if (names) {
    await document.fonts.load(`500 80px "${font}"`);
    for (let i = 0; i < 3; i++) {
      let [g, m] = await letters(names[i], 1.15, [1, .9, .8], [.95, .86, .84]); const a = add(g, m, 3); a.position.set(DOORS[i], 8.75, .02); if (a.geometry.parameters.width > 7) a.scale.setScalar(7 / a.geometry.parameters.width); signs.push(a);
      [g, m] = await letters(names[i], .95, [.10, .03, .035], [.5, .4, .4]); const b = add(g, m, 3); b.rotation.y = -Math.PI / 2; b.position.set(6.68, 2.7, PLATES[i]); const w = b.geometry.parameters.width; if (w > 3.4) b.scale.setScalar(3.4 / w); signs.push(b);
    }
  }

  const depthM = new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: 'uniform mat4 uVP; void main(){ gl_Position = uVP * modelMatrix * vec4(position, 1.); }', fragmentShader: 'precision mediump float; out vec4 o; void main(){ o = vec4(1.); }', uniforms: U, side: T.DoubleSide });

  /* stand van alles wat beweegt: want = doel, now = huidig */
  const want = { door: [48, 20, 84], mono: [6, 6, 6], ball: [0, .9, 9], ballR: .9, plate: 1, cam: null }, now = { door: [48, 20, 84], mono: [6, 6, 6], ball: [0, .9, 9], ballR: .9, plate: 1 };
  const lean = [0, 0];
  let W = 0, H = 0, cam = null, dirtySh = true, wet = false, lost = false;
  const P = new T.Matrix4(), V = new T.Matrix4(), M = new T.Matrix4(), VP = new T.Matrix4(), e = new T.Euler(0, 0, 0, 'YXZ'), qv = new T.Quaternion(), v3 = new T.Vector3(), one = new T.Vector3(1, 1, 1), oc = new T.PerspectiveCamera(), sc = new T.OrthographicCamera();

  function station(name) { const s = STATIONS[name], a = W / H; if (!s.tall) return s; const k = Math.min(1, Math.max(0, (1.45 - a) / (1.45 - .62))); return k ? blend(s, { ...s, ...s.tall }, k) : s; }
  function blend(a, b, t) { return { p: mix3(a.p, b.p, t), yaw: lerp(a.yaw, b.yaw, t), pitch: lerp(a.pitch || 0, b.pitch || 0, t), fov: lerp(a.fov, b.fov, t), sx: lerp(a.sx || 0, b.sx || 0, t), sy: lerp(a.sy || 0, b.sy || 0, t), zone: lerp(a.zone, b.zone, t), f: mix3(a.f, b.f, t), r: lerp(a.r, b.r, t), via: b.via }; }

  function light_() {
    const z = Math.min(Math.floor(cam.zone), ZONES.length - 1), t = ease(cam.zone - z), a = ZONES[z], b = ZONES[Math.min(z + 1, ZONES.length - 1)];
    const i = Math.max(0, Math.min(1, Math.floor(now.plate))), pz = lerp(PLATES[i], PLATES[i + 1], now.plate - i), gal = v3.set(WINDOW[0] - PLATE[0], WINDOW[1] - PLATE[1], WINDOW[2] - pz).normalize().toArray();
    const sun = z => z.id === 'galerij' ? gal : z.sun, d = mix3(sun(a), sun(b), t);
    U.uSun.value.set(...d).normalize(); U.uSunCol.value.set(...mix3(a.sunCol, b.sunCol, t)); U.uTop.value.set(...mix3(a.top, b.top, t)); U.uHor.value.set(...mix3(a.hor, b.hor, t));
    sc.left = sc.bottom = -cam.r; sc.right = sc.top = cam.r; sc.near = 1; sc.far = 170; sc.updateProjectionMatrix();
    sc.position.set(...cam.f).addScaledVector(U.uSun.value, 85); sc.lookAt(...cam.f); sc.updateMatrixWorld(); U.uSM.value.multiplyMatrices(sc.projectionMatrix, sc.matrixWorldInverse); U.uSoft.value = .3 / cam.r; U.uPen.value = 1.1 / cam.r;
  }
  function draw() {
    if (!cam || lost) return;
    U.uBall.value.set(...now.ball); U.uBallR.value = Math.max(now.ballR, .001); ball.position.set(...now.ball); ball.scale.setScalar(Math.max(now.ballR, .001)); ball.visible = now.ballR > .01;
    doors.forEach((d, i) => { d.rotation.y = now.door[i] * Math.PI / 180; }); monos.forEach((m, i) => { m.scale.y = Math.max(now.mono[i], .05); }); S.updateMatrixWorld();
    light_();
    water.visible = cam.p[2] < -24; sea.visible = cam.p[2] < -62; wet = water.visible || sea.visible;
    signs.forEach(s => { s.visible = true; });
    /* schaduw */
    if (dirtySh) { S.overrideMaterial = depthM; skyM.visible = water.visible = sea.visible = false; signs.forEach(s => { s.visible = false; }); const w2 = wet; U.uVP.value.copy(U.uSM.value); for (const t of [sh, shB]) { R.setRenderTarget(t); R.clear(); R.render(S, oc); } S.overrideMaterial = null; skyM.visible = true; water.visible = w2 && cam.p[2] < -24; sea.visible = w2 && cam.p[2] < -62; signs.forEach(s => { s.visible = true; }); dirtySh = false; }
    const a = W / H; oc.fov = cam.fov; oc.aspect = a; oc.near = .15; oc.far = 5000; oc.updateProjectionMatrix(); P.copy(oc.projectionMatrix); P.elements[8] = -(cam.sx || 0); P.elements[9] = -(cam.sy || 0);
    e.set((cam.pitch || 0) * Math.PI / 180, cam.yaw * Math.PI / 180, 0); qv.setFromEuler(e); const cy = Math.cos(cam.yaw * Math.PI / 180), eye = [cam.p[0] + lean[0] * cy, cam.p[1] + lean[1], cam.p[2] - lean[0] * Math.sin(cam.yaw * Math.PI / 180)]; V.compose(v3.set(...eye), qv, one); U.uCam.value.set(...eye); V.invert(); VP.multiplyMatrices(P, V);
    /* spiegelbeeld onder y = 0, daarna het echte beeld */
    U.uInv.value.copy(VP).invert(); U.uMirror.value = 1; U.uRefl.value = lm; M.makeScale(1, -1, 1); U.uVP.value.multiplyMatrices(VP, M); R.setRenderTarget(refl); R.clear(); U.uRes.value.set(refl.width, refl.height); skyMirror(true); signs.forEach(s => { s.visible = false; }); R.render(S, oc);
    signs.forEach(s => { s.visible = true; }); skyMirror(false); U.uMirror.value = 0; U.uRefl.value = refl.texture; U.uVP.value.copy(VP); R.setRenderTarget(null); R.getDrawingBufferSize(U.uRes.value); R.clear(); R.render(S, oc);
  }
  /* de lucht wordt in het spiegelbeeld ondersteboven getekend, zodat hij bij de weerspiegeling past */
  const inv = new T.Matrix4(); function skyMirror(on) { if (on) inv.copy(U.uInv.value); else U.uInv.value.copy(inv); }

  let raf = 0, prev = 0, moving = true, paused = false;
  const damp = (o, k, i, to, l, dt) => { const d = to - o[k][i]; if (Math.abs(d) < .002) { if (d) { o[k][i] = to; return true; } return false; } o[k][i] += d * (1 - Math.exp(-l * dt)); return true; };
  function step(dt) {
    let m = false, s = false;
    for (let i = 0; i < 3; i++) { s = damp(now, 'door', i, want.door[i], 2.6, dt) || s; s = damp(now, 'mono', i, want.mono[i], 3, dt) || s; m = damp(now, 'ball', i, want.ball[i], 2.4, dt) || m; }
    const one = (k, l) => { const d = want[k] - now[k]; if (Math.abs(d) < .0015) { now[k] = want[k]; return !!d; } now[k] += d * (1 - Math.exp(-l * dt)); return true; };
    s = one('plate', 2) || s; m = one('ballR', 4) || m; if (s || m) dirtySh = true; return s || m;
  }
  function frame(t) { raf = 0; const dt = Math.min(.05, (t - prev) / 1000 || .016); prev = t; const m = step(dt); U.uTime.value += dt; draw(); onframe && onframe(api, dt); if ((m || moving || wet) && !paused) kick(); moving = false; }
  function kick() { if (!raf && !paused) { if (performance.now() - prev > 100) prev = performance.now(); raf = requestAnimationFrame(frame); } }
  canvas.addEventListener('webglcontextlost', ev => { ev.preventDefault(); lost = true; document.documentElement.classList.remove('gl'); });

  const api = {
    want, now, kick, R,
    size(w, h, dpr) { W = w; H = h; R.setPixelRatio(dpr); R.setSize(w, h, false); const k = small ? .4 : .5; refl.setSize(Math.max(4, w * dpr * k | 0), Math.max(4, h * dpr * k | 0)); moving = true; kick(); },
    /* camera tussen twee standpunten, t van 0 tot 1 */
    view(a, b, t = 0) { const A = station(a), B = b ? station(b) : A, o = cam && cam.zone, oz = cam && cam.f.join(); cam = t <= 0 ? { ...A } : t >= 1 ? { ...B } : blend(A, B, t);
      if (t > 0 && t < 1 && B.via) { const pts = [A, ...B.via, B], len = pts.slice(1).map((q, i) => Math.hypot(...q.p.map((x, j) => x - pts[i].p[j]))), sum = len.reduce((x, y) => x + y); let d = t * sum, i = 0; while (i < len.length - 1 && d > len[i]) d -= len[i++];
        const k = Math.min(1, d / len[i]), m = Math.sin(Math.PI * t); cam.p = mix3(pts[i].p, pts[i + 1].p, k); cam.yaw = lerp(pts[i].yaw, pts[i + 1].yaw, k); cam.sx *= 1 - m; cam.sy *= 1 - m * .8; }
      if (o !== cam.zone || oz !== cam.f.join()) dirtySh = true; moving = true; kick(); },
    /* klein beetje meebewegen met de muis */
    lean(dx, dy) { lean[0] = dx; lean[1] = dy; moving = true; kick(); },
    project(x, y, z) { v3.set(x, y, z).applyMatrix4(VP); return [(v3.x * .5 + .5) * W, (-v3.y * .5 + .5) * H, v3.z < 1]; },
    snap() { for (const k of ['door', 'mono', 'ball']) now[k] = [...want[k]]; now.plate = want.plate; now.ballR = want.ballR; dirtySh = true; moving = true; },
    still(t = 3) { U.uTime.value = t; draw(); },
    pause(p) { paused = p; if (!p) { moving = true; kick(); } }
  };
  return api;
}
export { OPEN };
