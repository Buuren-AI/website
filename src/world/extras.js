/* Kleine toevoegingen aan de wereld: waas achter tekst, kaartletters, vrachtverkeer op de routes en meeuwen. */
import * as T from 'three';
import { Kit, PAL } from './build.js';
import { U, GLSL_COMMON, poster } from './poster.js';

/* Waas: een gespoten verloop achter de tekst, met dezelfde korrel als de rest van het affiche.
   uV = sterkte links, rechts, onder; uR = tot welke hoogte het onderste verloop reikt, uF = hoe lang het verloop is,
   uK = diepere avondlucht achter de kop op een telefoon */
export function makeVeil() {
  const u = { uV: { value: new T.Vector3() }, uR: { value: .66 }, uF: { value: .3 }, uK: { value: 0 }, uVC: { value: new T.Color() } };
  const m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: { ...U, ...u }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vQ;void main(){vQ=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `varying vec2 vQ;uniform vec3 uV,uVC;uniform float uR,uF,uK;${GLSL_COMMON}
      void main(){float g=grain()*.12;
        float l=uV.x*smoothstep(.66,.12,vQ.x+g),r=uV.y*smoothstep(.36,.78,vQ.x+g),b=uV.z*smoothstep(uR,uR-uF,vQ.y+g*.5);
        float a=max(max(l,r),b),k=uK*smoothstep(.58,.71,vQ.y+g*.5)*(1.-a),s=max(a+k,.0001);
        gl_FragColor=vec4((uVC*a+vec3(.07,.18,.4)*k)/s,a+k);}` }));
  m.frustumCulled = false; m.renderOrder = 90; m.userData = u; return m;
}

/* Letters en windroos, plat op het water zoals op een getekende zeekaart */
function sheet(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.fillStyle = x.strokeStyle = '#fff'; draw(x, w, h);
  const t = new T.CanvasTexture(c); t.anisotropy = 4; return t;
}
export function makeChart(words) {
  const g = new T.Group(), uA = { value: 0 }; g.userData.uA = uA;
  const flat = (tex, w, d, x, z, ry, a) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, d).rotateX(-Math.PI / 2), new T.ShaderMaterial({ uniforms: { uT: { value: tex }, uA, uK: { value: a } }, transparent: true, depthWrite: false,
      vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec2 vU;uniform sampler2D uT;uniform float uA,uK;void main(){gl_FragColor=vec4(.95,.92,.85,texture2D(uT,vU).a*uA*uK);}' }));
    m.position.set(x, .5, z); m.rotation.y = ry; m.renderOrder = 2; g.add(m);
  };
  const lines = txt => { const L = txt.split('\n'); return sheet(1024, 150 * L.length, (x, w) => { x.font = '500 84px "Red Hat Display", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; if ('letterSpacing' in x) x.letterSpacing = '22px'; L.forEach((s, i) => x.fillText(s, w / 2 + 11, 78 + i * 146)); }); };
  flat(lines(words[0]), 128, 37.5, -84, 62, .32, .46); flat(lines(words[1]), 128, 37.5, -432, 176, 0, .46);
  const rose = sheet(512, 512, (x, w) => {
    const c = w / 2; x.lineWidth = 3; for (const r of [150, 162]) { x.beginPath(); x.arc(c, c, r, 0, 7); x.stroke(); }
    for (let i = 0; i < 32; i++) { const a = i * Math.PI / 16; x.beginPath(); x.moveTo(c + Math.sin(a) * 162, c - Math.cos(a) * 162); x.lineTo(c + Math.sin(a) * (i % 4 ? 172 : 184), c - Math.cos(a) * (i % 4 ? 172 : 184)); x.stroke(); }
    for (const [n, off, len, wd] of [[4, Math.PI / 4, 118, 22], [4, 0, 198, 30]]) for (let i = 0; i < n; i++) { const a = off + i * Math.PI / 2, s = Math.sin(a), k = -Math.cos(a), p = (r, q) => [c + s * r - k * q, c + k * r + s * q]; for (const side of [1, -1]) { x.beginPath(); x.moveTo(c, c); x.lineTo(...p(wd, wd * side)); x.lineTo(...p(len, 0)); x.closePath(); side > 0 ? x.fill() : x.stroke(); } }
    x.font = '600 44px "Red Hat Display", sans-serif'; x.textAlign = 'center'; x.fillText('N', c, 44);
  });
  flat(rose, 92, 92, -398, 318, 0, .5);
  return g;
}

/* Kleine vrachtschepen die de routes in beide richtingen laten zien */
export function makeTraffic(full) {
  const k = new Kit(); const s = new T.Shape([[-3.4, -.75], [2.3, -.75], [3.7, 0], [2.3, .75], [-3.4, .75]].map(p => new T.Vector2(...p))), h = new T.ExtrudeGeometry(s, { depth: .9, bevelEnabled: false }); h.rotateX(-Math.PI / 2);
  k.add(h, PAL.ink); [PAL.red, PAL.sun, PAL.cream, PAL.teal].forEach((c, i) => k.box(1, .8 + (i % 2) * .35, 1.2, c, -1.3 + i * 1.08, .9, 0)); k.box(.7, 1.7, 1.2, PAL.white, -2.7, .9, 0);
  const N = 3, keys = Object.keys(full), m = new T.InstancedMesh(k.geo(), poster(), N * keys.length); m.frustumCulled = false; m.castShadow = true;
  const M = new T.Matrix4(), P = new T.Vector3(), D = new T.Vector3(), Q = new T.Quaternion(), S = new T.Vector3(), Y = new T.Vector3(0, 1, 0), w = [1, 1, 1];
  /* size: schaal; only: alleen deze route */
  m.userData.tick = (t, dir, size, only, dt) => keys.forEach((c, r) => {
    w[r] += ((!only || only === c ? 1 : 0) - w[r]) * Math.min(1, dt * 4);
    for (let i = 0; i < N; i++) {
      const u0 = (((i + r * .33) / N + t * .011 * dir) % 1 + 1) % 1; full[c].getPointAt(u0, P); full[c].getTangentAt(u0, D).multiplyScalar(dir);
      Q.setFromAxisAngle(Y, Math.atan2(-D.z, D.x)); P.y = .1; m.setMatrixAt(r * N + i, M.compose(P, Q, S.setScalar(Math.max(.001, size * w[r] * Math.min(1, Math.min(u0, 1 - u0) * 14)))));
    }
  }) || (m.instanceMatrix.needsUpdate = true);
  return m;
}

/* Meeuwen rond het schip */
export function makeGulls() {
  const g = new T.BufferGeometry(), p = []; for (const s of [1, -1]) { p.push(.16, 0, 0, -.2, 0, 0, .02, .34, s * .62, .02, .34, s * .62, -.2, 0, 0, -.16, .3, s * .66); p.push(.02, .34, s * .62, -.16, .3, s * .66, -.16, .16, s * 1.35); }
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); g.setAttribute('color', new T.Float32BufferAttribute(new Array(p.length).fill(1), 3));
  const N = 9, m = new T.InstancedMesh(g, poster({ side: T.DoubleSide }), N), M = new T.Matrix4(), P = new T.Vector3(), Q = new T.Quaternion(), S = new T.Vector3(), Y = new T.Vector3(0, 1, 0); m.frustumCulled = false;
  m.userData.tick = (t, x, z) => { for (let i = 0; i < N; i++) { const a = t * (.13 + i % 3 * .02) + i * 2.4, r = 9 + i * 1.5; P.set(x - 2 + Math.cos(a) * r, 8.2 + i % 4 * 1.3 + Math.sin(t * .5 + i) * .5, z + Math.sin(a) * r * .8); Q.setFromAxisAngle(Y, -a - Math.PI / 2); m.setMatrixAt(i, M.compose(P, Q, S.set(.8, .8 * (.25 + .75 * Math.sin(t * 5 + i * 1.9)), .8))); } m.instanceMatrix.needsUpdate = true; };
  return m;
}
