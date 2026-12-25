import { COPY as C } from './copy.js';
import { DATA as D } from './data.js';
import { sound } from './sound.js';
import { answer as lookup } from './answer.js';
import { makeDemo } from './demo.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const L = document.documentElement.lang === 'en' ? 1 : 0, t = a => a[L], reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const secs = $$('.ch'), root = L ? '/en/' : '/';
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
let world, vh = innerHeight, tops = [], target = 0, cur = 0, dir = 'out', pick = null, tab = 0;

/* ---- scroll naar hoofdstuk ---- */
function measure() { vh = innerHeight; tops = secs.map(s => { const r = s.getBoundingClientRect(), a = r.top + scrollY; return [a, Math.max(a, a + r.height - vh)]; }); }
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
  const a = e.target.closest?.('a[href^="#"]'); if (!a) return; const s = document.getElementById(a.hash.slice(1)), i = secs.indexOf(s); if (i < 0) return;
  e.preventDefault(); if (a.dataset.int) { const c = $(`[name=${a.dataset.int}]`); if (c) c.checked = true; }
  measure(); const [p, q] = tops[i]; scrollTo({ top: i ? p + (q - p) * .4 : 0, behavior: reduced || Math.abs(i - cur) > 4 ? 'instant' : 'smooth' });
  history.replaceState(null, '', a.hash); if (!a.closest('header')) { const h = $('h1,h2', s); h.tabIndex = -1; h.style.outline = 'none'; h.focus({ preventScroll: true }); }
});

/* ---- pijltjes: per klik een hoofdstuk verder of terug, ook met de pijltoetsen ---- */
const steps = $$('.step'); let goal = null;
function step(d) {
  const n = goal && performance.now() - goal.at < 1500 ? goal.n : Math.round(cur), i = clamp(n + d, 0, secs.length - 1); goal = { n: i, at: performance.now() };
  measure(); const [p, q] = tops[i]; scrollTo({ top: i ? p + (q - p) * (secs[i].matches('.offer,.join') ? 0 : .4) : 0, behavior: reduced ? 'instant' : 'smooth' });
}
steps.forEach(b => { b.onclick = () => step(+b.dataset.d); });
addEventListener('keydown', e => { if (demo.on || e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.('input,textarea,select,[role=tablist]')) return; const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); step(d); } });

/* ---- landen en sectoren ---- */
const marks = $('#marks'), pins = [];
function setPick(p, focus) {
  const old = pick; pick = p; if (world) world.pick = p; pins.forEach(q => q.e.classList.toggle('on', !!p && q.c === p.c && q.s === p.s));
  for (const pan of $$('.panel')) { const on = p && pan.dataset.country === p.c; $('.menu', pan).hidden = !!on; const a = $('.ans', pan); a.hidden = !on; if (on) { answer(a, p); a.scrollTop = 0; if (focus) a.focus({ preventScroll: true }); } else if (focus && old && pan.dataset.country === old.c) $(`[data-s=${old.s}]`, pan)?.focus({ preventScroll: true }); }
}
function answer(box, { c, s }) {
  const A = lookup(L, c, s, dir);
  box.textContent = '';
  const bk = el('button', 'bk', t(C.back)); bk.type = 'button'; bk.onclick = () => setPick(null, true);
  box.append(bk, el('p', 'q', A.question));
  const tabs = el('div', 'tabs'), body = el('div'); tabs.setAttribute('role', 'tablist'); body.setAttribute('role', 'tabpanel');
  C.tabs.forEach((x, i) => { const b = el('button', '', t(x)); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', i === tab); b.onclick = () => { tab = i; answer(box, { c, s }); $$('[role=tab]', box)[i].focus({ preventScroll: true }); }; tabs.append(b); });
  if (!tab) {
    const dl = el('dl'), row = (a, b) => { const d = el('div'); d.append(el('dt', '', a), el('dd', '', b)); dl.append(d); };
    row(...A.opp); row(...A.tariff); row(...A.req); row(t(C.step), A.step); body.append(dl);
  } else {
    const dl = el('dl'), d = el('div'), v = tab === 1 ? A.choice : A.local;
    d.append(el('dt', '', t(tab === 1 ? C.advT : C.locT)), el('dd', tab === 1 ? 'big' : '', v)); dl.append(d); body.append(dl);
  }
  const ask = el('a', 'btn', t(C.toDemo)); ask.href = root + 'demo/';
  ask.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); demo.preset(c, s, dir); demo.open(); demo.preset(c, s, dir, true); });
  box.append(tabs, body, el('p', 'note', t(C.note)), ask);
}
for (const pan of $$('.panel')) {
  const c = pan.dataset.country;
  $$('[data-s]', pan).forEach(b => { b.onclick = () => setPick({ c, s: b.dataset.s }, true); b.onpointerenter = () => hot(c, b.dataset.s, true); b.onpointerleave = () => hot(c, b.dataset.s, false); });
}
function hot(c, s, on) { if (world) world.hot = on ? c + s : null; const b = $(`.panel[data-country=${c}] [data-s=${s}]`); b?.classList.toggle('hot', on); pins.forEach(p => p.c === c && p.s === s && p.e.classList.toggle('on', on || (pick && pick.c === c && pick.s === s))); }
$$('[data-dir]').forEach(b => b.onclick = () => { dir = b.dataset.dir; $$('[data-dir]').forEach(x => x.setAttribute('aria-pressed', x.dataset.dir === dir)); if (world) world.dir = dir === 'out' ? 1 : -1; if (pick) setPick(pick); });
$$('[data-hover]').forEach(a => { a.onpointerenter = a.onfocus = () => world && (world.hover = a.dataset.hover); a.onpointerleave = a.onblur = () => world && (world.hover = null); });
addEventListener('keydown', e => { if (e.key === 'Escape' && pick && !demo.on) setPick(null, true); });
$('#sound').onclick = e => { const b = e.currentTarget, on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); const l = t(on ? C.soundOff : C.sound); b.setAttribute('aria-label', l); b.title = l; sound(on); };

/* ---- demo ---- */
const demo = makeDemo({ L, root, reduced, toForm: txt => { history.replaceState({}, '', root + '#aan-boord'); $('[name=demo]').value = txt; $('[name=assistant]').checked = true; measure(); scrollTo({ top: tops[tops.length - 1][0], behavior: 'instant' }); $('#name').focus({ preventScroll: true }); } });
$$('[data-demo]').forEach(a => a.addEventListener('click', e => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); demo.open(); }));
if (document.body.classList.contains('demo')) demo.open(false);

/* ---- per beeld ---- */
const INK = new Set([1, 2, 5]), routeB = $('.route b'), scr = {};
let toneNow = '', nNow = -1;
let paint = p => {
  secs.forEach((s, i) => { const d = Math.abs(p - i); if (d > 1.2 && s._o === 0) return; const o = i > 11 ? 1 : s.classList.contains('land') ? clamp(1 - (d - .12) / .4) : clamp(1 - (d - .12) / .34); if (o !== s._o) { s._o = o; s.style.setProperty('--o', o.toFixed(3)); s.style.visibility = o ? '' : 'hidden'; } });
  const n = Math.round(p), portrait = innerWidth / innerHeight < .8, tone = (portrait ? n === 1 || n === 2 : INK.has(n)) ? 'ink' : 'light';
  if (tone !== toneNow) document.body.dataset.tone = toneNow = tone;
  if (nNow !== n) { document.body.dataset.n = nNow = n; steps[0].disabled = !n; steps[1].disabled = n === secs.length - 1; }
  const r = p < 5.5 ? p / 5.5 : p < 9.4 ? 1 : 1 - (p - 9.4) / 3.6 * .8; routeB.style.left = r * 100 + '%'; routeB.style.scale = p > 9.4 ? '-1 1' : '1 1';
    if (pick && Math.abs(p - ['can', 'usa', 'mex'].indexOf(pick.c) - 7) > .45) setPick(null);
}
function place(p) {
  const n = Math.round(p), c = ['can', 'usa', 'mex'][n - 7], phone = innerWidth < 861, lim = phone ? 0 : ($('.panel').offsetWidth || 0) + 60;
  for (const q of pins) {
    let o = 0;
    if (demo.on) o = 0; else if (q.later) { o = clamp(1 - Math.abs(p - 6) * 2.6); if (o) world.project(q.pos, scr); if (o !== q.o) { q.o = o; q.e.style.opacity = o; q.e.style.visibility = o > .05 ? 'visible' : 'hidden'; } if (o) q.e.style.transform = `translate(${Math.min(scr.x, innerWidth - q.e.offsetWidth / 2 - 8).toFixed(1)}px,${scr.y.toFixed(1)}px) translate(-50%,-50%)`; continue; } else if (q.berg) o = clamp(1 - Math.abs(p - 2.02) * 2.6); else if (q.c === c) o = clamp(1 - (Math.abs(p - n) - .1) * 5) * (pick && !(pick.s === q.s) ? 0 : 1);
    if (o) { world.project(q.pos, scr); if (!scr.on || scr.x > innerWidth - (phone ? 24 : 72) || q.berg && (scr.x < 100 || scr.y < 130) || scr.x < lim && !q.berg || phone && !q.berg && scr.y > innerHeight * .47 || q.berg && !phone && scr.x > innerWidth * .58) o = 0; }
    if (o !== q.o) { q.o = o; q.e.style.opacity = o; q.e.style.visibility = o > .05 ? 'visible' : 'hidden'; }
    if (o) q.e.style.transform = `translate(${scr.x.toFixed(1)}px,${scr.y.toFixed(1)}px) translateY(-100%)` + (q.berg ? ' translateX(-50%)' : '');
  }
}
measure(); cur = target = progress(scrollY); paint(cur);
addEventListener('resize', measure); addEventListener('load', measure); document.fonts?.ready.then(measure);
new ResizeObserver(measure).observe(document.body);

addEventListener('scroll', () => { if (!world) paint(cur = target = progress(scrollY)); }, { passive: true });

/* ---- 3D ---- */
(async () => {
  const cv = $('#sea'), small = innerWidth < 861 || (navigator.hardwareConcurrency || 8) < 4;
  const { createWorld } = await import('../world/index.js');
  await document.fonts?.load('500 60px "Red Hat Display"').catch(() => { });
  world = await createWorld(cv, { small, reduced });
  for (const q of world.lands.pins) { const e = el('button', 'pin'); e.type = 'button'; e.tabIndex = -1; e.append(el('span', '', t(D.SECTORS[q.s]))); e.onclick = () => setPick({ c: q.c, s: q.s }); e.onpointerenter = () => hot(q.c, q.s, true); e.onpointerleave = () => hot(q.c, q.s, false); marks.append(e); pins.push({ ...q, e }); }
  for (const [k, cls, txt] of [['later', 'dl home later', C.laterMap], ['home', 'dl home nl', C.nl]]) { const [x, z] = world.places[k].label, e = el('div', cls, t(txt)); marks.append(e); pins.push({ later: 1, pos: world.vec(x, 8, z), e }); }
  world.bergs.tops.forEach((pos, i) => { if (!C.bergs[i] || !pos) return; const e = el('div', 'berg', t(C.bergs[i])); marks.append(e); pins.push({ berg: 1, pos, e }); });
  demo.attach(world);
  let ratio = Math.min(devicePixelRatio || 1, small ? 1.6 : 1.75), w = 0, h = 0, last = 0, drop = false, slow = 0, frames = 0, idle = 0;
  const size = force => { const nw = cv.clientWidth, nh = cv.clientHeight; if (force || nw !== w || nh !== h) { w = nw; h = nh; world.size(w, h, ratio); return true; } };
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') world.mouse = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; }, { passive: true });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); setTimeout(() => location.reload(), 400); });
  const loop = now => {
    requestAnimationFrame(loop);
    const raw = (now - last) / 1000, dt = Math.min(.1, raw); last = now; const resized = size(drop); drop = false;
    target = progress(scrollY); const far = Math.abs(target - cur) > 2.5;
    const was = cur; cur = reduced || far ? target : cur + (target - cur) * (1 - Math.exp(-dt * 5.5)); if (Math.abs(target - cur) < .0004) cur = target;
    if (far) { cv.style.transition = 'none'; cv.style.opacity = 0; requestAnimationFrame(() => { cv.style.transition = ''; cv.style.opacity = ''; }); }
    if (reduced && was === cur && !resized && idle++ > 90 && !pick && !demo.on) return; if (was !== cur || pick) idle = 0;
    paint(cur); world.p = cur; demo.tick(dt); world.frame(now / 1000, dt); place(cur); demo.place(scr);
    /* scherpte omlaag als het apparaat het niet bijhoudt */
    if (raw < .5 && ++frames > 40) { slow = slow * .95 + raw * .05; if (frames > 90 && slow > .027 && ratio > .75) { ratio = Math.max(.75, ratio * .82); drop = true; frames = 0; slow = 0; } }
  };
  size(); world.p = cur; world.frame(0, 1); requestAnimationFrame(loop); document.body.classList.add('ready'); window.__world = world;
})().catch(e => { console.warn('3D niet beschikbaar', e); world = null; paint = () => { }; secs.forEach(s => { s.style.visibility = ''; s.style.setProperty('--o', 1); }); document.body.classList.add('nogl'); });
