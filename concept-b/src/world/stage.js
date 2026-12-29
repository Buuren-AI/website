/* Het podium: één doek achter alle pagina's. Regelt de lus, de camera, licht, labels en het tempo op zwakkere apparaten. */
import { Field, camera, ground, screen } from './field.js';
import { DEFAULT } from './model.js';
import { FOCUS, LOOK, SCENES, bridgeFlow } from './scenes.js';

const mix = (a, b, t) => a + (b - a) * t, KEYS = ['d', 'az', 'el', 'ox', 'oy'];
const blend = (a, b, t) => ({ t: a.t.map((v, i) => mix(v, b.t[i], t)), ...Object.fromEntries(KEYS.map(k => [k, mix(a[k] || 0, b[k] || 0, t)])) });
export function stage(canvas, { still = false, onframe = () => {} } = {}) {
  const small = matchMedia('(max-width: 820px), (pointer: coarse)').matches, q = new URLSearchParams(location.search);
  let spacing = +q.get('pin') || (small ? 1.75 : (navigator.hardwareConcurrency || 4) >= 8 ? 1.12 : 1.3), dpr = Math.min(devicePixelRatio || 1, small ? 2 : 1.75);
  const f = new Field(canvas, spacing); f.still = still;
  let W = 0, H = 0, name = null, params = { ...DEFAULT }, prog = 0, cam = null, look = null, labels = [], hidden = false, idle = 0, dirty = true, last = 0, slow = 0, frames = 0, view, form = null;
  const size = force => { const r = canvas.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height); if (!force && w === W && Math.abs(h - H) < 2) return; W = w; H = h; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); dirty = true; };
  const goal = () => { const S = SCENES[name], tall = W / H < .85, inn = S.inn && params.dir === 'in', set = tall ? inn ? S.innTall : S.tall : inn ? S.inn : S.cam; const c = { ...(set.length > 1 ? blend(set[0], set[1], prog) : set[0]) }; if (name === 'mexico') { const [x, z] = FOCUS[params.focus || 'mex']; c.t = [x, c.t[1], z]; } if (tall) return c; const wide = W / H; return wide < 1.5 ? { ...c, d: c.d * (1.5 / wide) ** .8, ox: (c.ox || 0) * .8 } : c; };
  function shape(origin, now) { const S = SCENES[name]; form = JSON.stringify([name, params]); f.set(S.form(params), origin || [0, 0], 95, now); if (S.flow) f.flow = bridgeFlow(f); dirty = true; idle = 0; }
  const api = {
    field: f, get name() { return name; }, get params() { return params; }, get tall() { return innerWidth / innerHeight < .85; },
    scene(n, p = {}, { origin, now } = {}) { const first = !name; name = n; params = { ...params, ...p }; if (JSON.stringify([n, params]) === form) return; shape(origin, now || first && still); if (first) { cam = goal(); if (!still) { cam.d *= 1.25; cam.az -= 14; } look = structuredClone(LOOK[SCENES[n].look]); } },
    update(p, origin) { this.scene(name, p, { origin }); },
    progress(v) { if (Math.abs(v - prog) > .0005) { prog = v; dirty = true; } },
    ring: (x, z, a, s, l) => { f.ring(x, z, a, s, l); dirty = true; },
    labels(l) { labels = l; dirty = true; }, pause(v) { hidden = v; }, regrow: () => shape(null, true),
    frame(dt) { tick(dt, true); }, project: p => screen(view, p, W, H)
  };
  function tick(dt, force) {
    size(); const g = goal(), L = LOOK[SCENES[name].look], e = still ? 1 : 1 - Math.exp(-dt * 2.6), el = still ? 1 : 1 - Math.exp(-dt * 3.2);
    let d = 0; for (const k of KEYS) { const x = (g[k] || 0) - (cam[k] || 0); d += Math.abs(x) * (k[0] === 'o' ? 40 : 1); cam[k] = (cam[k] || 0) + x * e; } cam.t = cam.t.map((v, i) => { d += Math.abs(g.t[i] - v); return v + (g.t[i] - v) * e; });
    for (const k of ['bg', 'sea', 'land', 'warm', 'hot', 'fog']) look[k] = look[k].map((v, i) => { const x = L[k][i] - v; d += Math.abs(x) * 10; return v + x * el; }); look.night += (L.night - look.night) * el;
    const moving = f.step(dt);
    view = camera({ ...cam, az: cam.az + (still ? 0 : tilt[0] * 2.4), el: cam.el - (still ? 0 : tilt[1] * 1.4) }, W / H);
    f.draw(view, look, [canvas.width, canvas.height]);
    for (const l of labels) { const y = f.at(l.p[0], l.p[1]), [x, Y, w] = screen(view, [l.p[0], y + (l.lift || 1), l.p[1]], W, H); l.el.style.transform = `translate(${x.toFixed(1)}px,${Y.toFixed(1)}px)`; l.el.classList.toggle('flip', x > W - 150); l.el.classList.toggle('off', w < 0 || x < -20 || x > W + 20 || Y < (small ? 92 : 132)); }
    onframe(look); dirty = moving > 40 || d > .05;
  }
  const tilt = [0, 0], aim = [0, 0]; let near = 0;
  if (!small && !still) addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; aim[0] = e.clientX / innerWidth * 2 - 1; aim[1] = 1 - e.clientY / innerHeight * 2; near = 1; }, { passive: true });
  function loop(t) {
    requestAnimationFrame(loop); const dt = Math.min(.034, (t - last) / 1000 || .016), raw = t - last; last = t;
    if (hidden || document.hidden || !name) return; if (still && !dirty) return;
    tilt[0] += (aim[0] - tilt[0]) * .05; tilt[1] += (aim[1] - tilt[1]) * .05;
    if (near && view) { const p = ground(view, aim[0], aim[1]); if (p) { f.press[0] += (p[0] - f.press[0]) * .18; f.press[1] += (p[1] - f.press[1]) * .18; } near = Math.max(0, near - dt * .35); f.press[2] = p ? Math.min(1, near * 1.6) : 0; f.lamp = [f.press[0], f.press[1], Math.min(1, near * 2)]; }
    tick(dt);
    /* te traag? eerst minder beeldpunten, dan minder pinnen */
    frames++; if (frames > 40) { slow += raw > 30 && raw < 200 ? 1 : -.5; slow = Math.max(0, slow); if (slow > 26) { slow = 0; frames = 0; if (dpr > 1.05) { dpr = Math.max(1, dpr * .78); size(true); } else if (spacing < 2.3) { spacing *= 1.3; f.build(spacing); form = null; shape(null, true); } } }
  }
  addEventListener('resize', () => { size(); });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); document.documentElement.classList.add('flat'); hidden = true; });
  if (!q.has('step')) requestAnimationFrame(loop);
  return api;
}
