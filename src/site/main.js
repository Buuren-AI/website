import { COPY as C } from './copy.js';
import { makeDemo } from './demo.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const L = document.documentElement.lang === 'en' ? 1 : 0, t = a => a[L], reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const secs = $$('.ch'), solid = $('.solid'), marks = $('#marks'), root = L ? '/en/' : '/', body = document.body;
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
let world, tops = [], end = 1e9, target = 0, cur = 0;

/* ---- scroll naar hoofdstuk ---- */
function measure() { tops = secs.map(s => { const r = s.getBoundingClientRect(), a = r.top + scrollY; return [a, Math.max(a, a + r.height - innerHeight)]; }); end = solid.getBoundingClientRect().top + scrollY; }
function progress(y) {
  const D0 = .07;
  for (let i = 0; i < tops.length; i++) {
    const [a, b] = tops[i];
    if (y < a) { const e = tops[i - 1][1]; return i - 1 + D0 + (y - e) / (a - e) * (1 - 2 * D0); }
    if (y <= b) return i + (b > a ? ((y - a) / (b - a) * 2 - 1) * D0 : 0);
  }
  return tops.length - 1;
}
/* een ankerlink landt midden in het stilstaande deel van een hoofdstuk */
addEventListener('click', e => {
  const a = e.target.closest?.('a[href^="#"]'), s = a && document.getElementById(a.hash.slice(1)); if (!s) return;
  e.preventDefault(); if (a.dataset.int) $(`[name=${a.dataset.int}]`).checked = true;
  measure(); const i = secs.indexOf(s), top = i < 0 ? s.getBoundingClientRect().top + scrollY - 60 : i ? tops[i][0] + (tops[i][1] - tops[i][0]) * .4 : 0; scrollTo({ top, behavior: reduced || Math.abs(top - scrollY) > innerHeight * 5 ? 'instant' : 'smooth' });
  history.replaceState(null, '', a.hash); if (!a.closest('header')) { const h = $('h1,h2', s); h.tabIndex = -1; h.style.outline = 'none'; h.focus({ preventScroll: true }); }
});

/* ---- demo ---- */
const demo = makeDemo({ L, root, reduced, toForm: txt => { history.replaceState({}, '', root + '#wachtlijst'); $('[name=demo]').value = txt; $('[name=assistant]').checked = true; scrollTo({ top: $('#wachtlijst').getBoundingClientRect().top + scrollY - 60, behavior: 'instant' }); $('#name').focus({ preventScroll: true }); } });
$$('[data-demo]').forEach(a => {
  const c = a.dataset.demo; a.addEventListener('click', e => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); if (c) demo.pick(c); demo.open(); });
  if (c) { a.onpointerenter = a.onfocus = () => world && (world.hover = c); a.onpointerleave = a.onblur = () => world && (world.hover = null); }
});
if (body.classList.contains('demo')) demo.open(false);

/* ---- per beeld ---- */
const paint = p => {
  secs.forEach((s, i) => { const d = Math.abs(p - i); if (d > 1.2 && s._o === 0) return; const o = clamp(1 - (d - .12) / .32); if (o !== s._o) { s._o = o; s.style.setProperty('--o', o.toFixed(3)); s.style.visibility = o ? '' : 'hidden'; } });
  const dark = p > 1.55 && p < 2.5, down = scrollY > end - 60; if (dark !== body._d) body.classList.toggle('dark', body._d = dark); if (down !== body._s) body.classList.toggle('down', body._s = down);
};
const pins = [], scr = {};
function place(p) {
  const phone = innerWidth < 861;
  for (const q of pins) {
    let o = 0, x = 0, y = 0;
    if (q.topic) { o = demo.on ? 0 : clamp(1 - Math.abs(p - 1.02) * 2.6); if (o) { world.project(q.topic, scr); x = scr.x; y = scr.y; if (!scr.on || x < 80 || y < 100 || x > innerWidth * (phone ? .8 : .56) || phone && y > innerHeight * .5) o = 0; } }
    else { o = demo.on ? +(!phone || q.c === demo.c || q.c === 'nld' || q.c === 'later') : scrollY > end - 200 || phone ? 0 : clamp((p - 4.55) * 4); if (o && world.globe) { world.label(q.c, scr); x = scr.x; y = scr.y; if (!scr.on) o = 0; if (demo.on) { const d = world.demo; if (Math.hypot(x - d.x * innerWidth, y - d.y * innerHeight) > d.r * 1.1) o = 0; } } else o = 0; q.e.classList.toggle('on', demo.on ? q.c === demo.c || q.c === 'nld' : world.hover === q.c); }
    if (o !== q.o) { q.o = o; q.e.style.opacity = o; q.e.style.visibility = o > .05 ? 'visible' : 'hidden'; }
    if (o) q.e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`;
  }
}
measure(); cur = target = progress(scrollY); paint(cur);
addEventListener('resize', measure); addEventListener('load', measure); document.fonts?.ready.then(measure);
new ResizeObserver(measure).observe(body);
addEventListener('scroll', () => { if (!world || scrollY > end) paint(cur = target = progress(scrollY)); }, { passive: true });

/* ---- 3D ---- */
(async () => {
  const cv = $('#sea'), small = innerWidth < 861 || (navigator.hardwareConcurrency || 8) < 4;
  const { createWorld } = await import('../world/index.js');
  world = await createWorld(cv, { small, reduced });
  world.topics.forEach((topic, i) => { const e = el('div', 'topic', t(C.topics[i])); marks.append(e); pins.push({ topic, e }); });
  for (const c of ['can', 'usa', 'mex', 'nld', 'later']) {
    const land = C.countries[c], e = el(land ? 'button' : 'div', 'dl ' + c, t(land || (c === 'nld' ? C.nl : C.laterMap))); marks.append(e); pins.push({ c, e });
    if (land) { e.type = 'button'; e.tabIndex = -1; e.onclick = () => { demo.pick(c); demo.open(); }; e.onpointerenter = () => { world.hover = c; }; e.onpointerleave = () => { world.hover = null; }; }
  }
  demo.attach(world);
  let ratio = Math.min(devicePixelRatio || 1, small ? 1.6 : 1.75), w = 0, h = 0, last = 0, drop = false, slow = 0, frames = 0, idle = 0;
  const size = force => { const nw = cv.clientWidth, nh = cv.clientHeight; if (force || nw !== w || nh !== h) { w = nw; h = nh; world.size(w, h, ratio); return true; } };
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') world.mouse = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; }, { passive: true });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); setTimeout(() => location.reload(), 400); });
  const loop = now => {
    requestAnimationFrame(loop);
    const raw = (now - last) / 1000, dt = Math.min(.1, raw); last = now; if (scrollY > end + 4 && !demo.on) return; // onder de gewone secties hoeft er niets getekend
    const resized = size(drop); drop = false;
    target = progress(scrollY); const far = Math.abs(target - cur) > 2.5;
    const was = cur; cur = reduced || far ? target : cur + (target - cur) * (1 - Math.exp(-dt * 5.5)); if (Math.abs(target - cur) < .0004) cur = target;
    if (reduced && was === cur && !resized && idle++ > 90 && !demo.on) return; if (was !== cur) idle = 0;
    paint(cur); world.p = cur; demo.tick(dt); world.frame(now / 1000, dt); place(cur);
    /* scherpte omlaag als het apparaat het niet bijhoudt */
    if (raw < .5 && ++frames > 40) { slow = slow * .95 + raw * .05; if (frames > 90 && slow > .027 && ratio > .75) { ratio = Math.max(.75, ratio * .82); drop = true; frames = 0; slow = 0; } }
  };
  size(); world.p = cur; world.frame(0, 1); requestAnimationFrame(loop); body.classList.add('ready'); window.__world = world;
})().catch(e => { console.warn('3D niet beschikbaar', e); world = null; secs.forEach(s => { s.style.visibility = ''; s.style.setProperty('--o', 1); }); body.classList.add('nogl'); });
