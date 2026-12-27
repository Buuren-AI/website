import { COPY as C, LANGS } from './copy.js';
import { DATA as D } from './data.js';
import { PLANS } from './plans.js';
import { answer as lookup } from './answer.js';
import { GOALS } from './eigen.js';
import { makeDemo } from './demo.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const L = LANGS.findIndex(x => x.code === document.documentElement.lang), t = a => a[L];
const phone = () => innerWidth < 861 && innerWidth < innerHeight * 1.25; // liggende telefoon krijgt de indeling met tekst naast het beeld
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/* /demo/ bewaart de rest van de site in een <template>, zodat de pagina zelf alleen over de demo gaat */
const tpl = $('template#site'), site = tpl ? [...tpl.content.children] : []; tpl?.replaceWith(tpl.content);
const secs = $$('.ch'), root = LANGS[L].root, LANDS = Object.keys(C.countries), MAP = 6, OFFER = 9, END = secs.length - 1;
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const keep = { get: k => { try { return JSON.parse(sessionStorage.getItem(k)); } catch { return null; } }, set: (k, v) => { try { v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, JSON.stringify(v)); } catch { /* opslag staat uit: dan zonder */ } } };
/* staat 'verminder beweging' aan op het toestel, dan is alles stil. Dat staat er dan bij, met een knop om de beweging voor dit bezoek toch aan te zetten */
const calmOS = matchMedia('(prefers-reduced-motion:reduce)').matches, reduced = calmOS && !keep.get('beweging'); document.documentElement.classList.toggle('move', !reduced);
if (calmOS) { const b = el('button', 'txtb motion', t(reduced ? C.motionOn : C.motionOff)); b.type = 'button'; b.onclick = () => { keep.set('beweging', reduced ? 1 : null); location.reload(); }; $('.hero .acts')?.append(b); }
const flatAsked = /[?&]3d=0/.test(location.search); // de demo schrijft het adres straks over
let world = null, nogl = false, vh = innerHeight, tops = [], target = 0, cur = 0, dir = LANGS[L].dir, land = null, pick = null, tab = 0, now = -1, goal = null, planQ = '';

/* ---- scroll naar scène ---- */
function measure() { vh = innerHeight; tops = secs.map(s => { const r = s.getBoundingClientRect(), a = r.top + scrollY; return [a, Math.max(a, a + r.height - vh)]; }); }
function progress(y) {
  const D0 = .07;
  for (let i = 0; i < tops.length; i++) {
    const [a, b] = tops[i];
    if (y < a) { const e = tops[i - 1][1]; return i - 1 + D0 + (y - e) / (a - e) * (1 - 2 * D0); }
    if (y <= b) return i + (b > a ? ((y - a) / (b - a) * 2 - 1) * D0 : 0);
  }
  return END;
}
/* een sprong landt midden in het stilstaande deel van een scène */
function go(i, instant) { goal = null; measure(); const [p, q] = tops[i]; scrollTo({ top: i ? p + (q - p) * (i >= OFFER ? 0 : .4) : 0, behavior: instant || reduced || Math.abs(i - cur) > 2.5 ? 'instant' : 'smooth' }); }
function focusOn(i) { const h = $('h1,h2', secs[i]); h.tabIndex = -1; setTimeout(() => h.focus({ preventScroll: true }), 30); }
/* Over ons staat in de scène met de prijzen en is geen eigen halte op de reis */
function about() {
  const o = $('#over'), h = $('h3', o); if (land) setLand(null); sheet(false); goal = null; o.scrollIntoView({ behavior: reduced || Math.abs(OFFER - cur) > 2.5 ? 'instant' : 'smooth' }); say(OFFER); h.tabIndex = -1; setTimeout(() => h.focus({ preventScroll: true }), 30);
}
addEventListener('click', e => {
  const a = e.target.closest?.('a[href^="#"]'); if (!a) return; if (a.hash === '#over') return e.preventDefault(), about(); const i = secs.findIndex(s => s.id === a.hash.slice(1)); if (i < 0) return;
  e.preventDefault(); if (a.dataset.int) { const c = $(`[name=${a.dataset.int}]`); if (c) c.checked = true; sendAs(); const q = $('#question'), p = a.dataset.forPlan; if (q && p && (!q.value || q.value === planQ)) q.value = planQ = t(C.planQ).replace('{p}', p); }
  if (i === MAP && land) setLand(null); sheet(false); go(i); say(i); if (!a.closest('.reis')) focusOn(i);
});

/* ---- reisbalk: waar ben je, wat komt er nu ---- */
const reis = $('.reis'), steps = $$('.step'), hier = $('.hier'), stops = $$('#stops li:not(.ook) a'), boot = $('.boot'), live = $('#live');
const say = i => { live.textContent = `${i + 1} / ${END + 1}, ${t(C.stops[i])}`; };
function sheet(on) { reis.classList.toggle('open', on); hier.setAttribute('aria-expanded', on); }
function step(d) {
  const n = goal && performance.now() - goal.at < 1500 ? goal.n : Math.round(cur); if (d < 0 && n === MAP && land) return setLand(null, true);
  const i = clamp(n + d, 0, END); go(i); goal = { n: i, at: performance.now() }; say(i);
}
steps.forEach(b => { b.onclick = () => { sheet(false); step(+b.dataset.d); }; });
hier.onclick = () => { const on = !reis.classList.contains('open'); sheet(on); if (on) $('[aria-current]', reis)?.focus({ preventScroll: true }); };
addEventListener('pointerdown', e => { if (!e.target.closest('.reis')) sheet(false); });
addEventListener('keydown', e => {
  if (demo.on || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === 'Escape') { if (reis.classList.contains('open')) { sheet(false); hier.focus(); } else if (pick) setPick(null, true); else if (land) setLand(null, true); return; }
  if (e.target.closest?.('input,textarea,select,[role=tablist]')) return; const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); step(d); }
});

/* ---- taalmenu: gaat dicht bij een klik ernaast of Escape ---- */
const menus = $$('.taal'), shut = x => menus.forEach(m => { if (m !== x) m.open = false; });
addEventListener('pointerdown', e => shut(e.target.closest?.('.taal')));
addEventListener('keydown', e => { const m = menus.find(x => x.open); if (e.key !== 'Escape' || !m) return; e.stopPropagation(); m.open = false; $('summary', m).focus(); }, true);
for (const m of menus) m.addEventListener('focusout', e => { if (e.relatedTarget && !m.contains(e.relatedTarget)) m.open = false; });

/* ---- taalwissel: zelfde plek en zelfde keuzes in de andere taal ---- */
const lgs = $$('header .lg').map(a => [a, a.getAttribute('href')]);
const here = () => land ? `#landen-${[land, pick?.s || '', dir].join('-')}` : now > 0 ? '#' + secs[now].id : '';
const relink = () => { for (const [a, base] of lgs) a.href = base + here(); };
const OLD = { overzicht: 'landen', canada: 'landen-can', 'verenigde-staten': 'landen-usa', mexico: 'landen-mex' };
function follow(hash) {
  const h = hash.slice(1), [id, c, s, d] = (OLD[h] || h).startsWith('landen') ? (OLD[h] || h).split('-') : [h], i = secs.findIndex(x => x.id === id); if (i < 0) return false;
  if (d === 'in' || d === 'out') setDir(d); go(i, true); if (LANDS.includes(c)) { setLand(c); if (D.SECTORS[s]) setPick({ c, s }); } return true;
}
const store = () => { const f = $('#aanmelden'), v = Object.fromEntries([...f.elements].filter(x => x.name && !/form-name|demo|website/.test(x.name)).map(x => [x.name, x.type === 'checkbox' ? x.checked : x.value])); if (Object.values(v).some(Boolean)) keep.set('formulier', v); };
for (const [a] of lgs) a.addEventListener('click', store);

/* ---- landen en sectoren ---- */
const marks = $('#marks'), pins = [], landSec = $('.land'), intro = $('.land>.stick>.txt');
function setLand(c, focus) {
  if (c === land) return; const old = land; if (pick) setPick(null); land = c; if (world) { world.land = c; world.hover = null; }
  c ? landSec.dataset.c = c : delete landSec.dataset.c; document.body.classList.toggle('inland', !!c);
  $$('.panel').forEach(p => { p.inert = p.dataset.country !== c; }); intro.inert = !!c; if (!world) still();
  relink(); if (!focus) return; const h = c ? $(`.panel[data-country=${c}] h2`) : $(`.go [data-land=${old}]`); h.focus({ preventScroll: true });
}
function setPick(p, focus) {
  const old = pick; pick = p; if (world) world.pick = p; pins.forEach(q => q.s && q.e.classList.toggle('on', !!p && q.c === p.c && q.s === p.s));
  for (const pan of $$('.panel')) { const on = p && pan.dataset.country === p.c; pan.classList.toggle('open', !!on); $('.menu', pan).hidden = !!on; const a = $('.ans', pan); a.hidden = !on; if (on) { answer(a, p); a.scrollTop = 0; if (focus) a.focus({ preventScroll: true }); } else if (focus && old && pan.dataset.country === old.c) $(`[data-s=${old.s}]`, pan)?.focus({ preventScroll: true }); }
  relink();
}
function setDir(d) { dir = d; $$('[data-dir]').forEach(x => x.setAttribute('aria-pressed', x.dataset.dir === dir)); $$('.intro').forEach(x => { x.hidden = x.dataset.for !== dir; }); if (world) world.dir = dir === 'out' ? 1 : -1; if (pick) setPick(pick); relink(); }
function answer(box, { c, s }) {
  const A = lookup(L, c, s, dir); box.textContent = '';
  const bk = el('button', 'bk', t(C.back)); bk.type = 'button'; bk.onclick = () => setPick(null, true);
  box.append(bk, el('p', 'q', A.question));
  const tabs = el('div', 'tabs'), body = el('div'); tabs.setAttribute('role', 'tablist'); body.setAttribute('role', 'tabpanel');
  C.tabs.forEach((x, i) => {
    const b = el('button', '', t(x)); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', i === tab); b.tabIndex = i === tab ? 0 : -1;
    const to = n => { tab = (n + 3) % 3; answer(box, { c, s }); $$('[role=tab]', box)[tab].focus({ preventScroll: true }); };
    b.onclick = () => to(i); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); to(i + d); } }; tabs.append(b);
  });
  const dl = el('dl'), row = (a, b, cls = '') => { const d = el('div'); d.append(el('dt', '', a), el('dd', cls, b)); dl.append(d); };
  if (!tab) { row(...A.opp); row(...A.tariff); row(...A.req); row(t(C.step), A.step); } else if (tab === 1) { row(t(C.demo.rec), A.rec, 'big'); row(t(C.advT), A.choice); } else row(t(C.locT), A.local, 'big');
  body.append(dl); const ask = el('a', 'btn main', t(C.toDemo)); ask.href = `${root}demo/?c=${c}&s=${s}&d=${dir}`; ask.dataset.zelf = [c, s, dir].join();
  box.append(tabs, body, el('p', 'note', t(C.note)), ask);
}
for (const pan of $$('.panel')) {
  const c = pan.dataset.country;
  $$('[data-s]', pan).forEach(b => { b.onclick = () => setPick({ c, s: b.dataset.s }, true); b.onpointerenter = () => hot(c, b.dataset.s, true); b.onpointerleave = () => hot(c, b.dataset.s, false); });
}
function hot(c, s, on) { if (world) world.hot = on ? c + s : null; const b = $(`.panel[data-country=${c}] [data-s=${s}]`); b?.classList.toggle('hot', on); pins.forEach(p => p.c === c && p.s === s && p.e.classList.toggle('on', on || (pick && pick.c === c && pick.s === s))); }
const over = c => { if (world && !land) world.hover = c; pins.forEach(p => p.land && p.e.classList.toggle('on', p.land === c)); };
$$('[data-dir]').forEach(b => { b.onclick = () => setDir(b.dataset.dir); });
$$('.land [data-land]').forEach(b => { b.onclick = () => setLand(b.dataset.land, true); if (b.dataset.hover) { b.onpointerenter = b.onfocus = () => over(b.dataset.hover); b.onpointerleave = b.onblur = () => over(null); } });
$$('[data-map]').forEach(b => { b.onclick = () => setLand(null, true); });

/* ---- formulier ---- */
/* niet op data-netlify zoeken: Netlify haalt dat kenmerk bij het plaatsen uit de html */
const form = $('#aanmelden'), mine = $('.mine'), status = $('.status');
/* de knop volgt wat je aankruist: een aanvraag, alleen een gesprek, of niets (dan is het een vraag) */
const on = n => form.elements[n].checked;
function sendAs() { const b = $('button[type=submit]', form); if (b) b.textContent = t(on('scan') || on('advice') || on('assistant') ? C.f.sendR : on('call') ? C.f.sendC : C.f.sendN); }
for (const x of $$('fieldset input', form)) x.addEventListener('change', sendAs);
function setKoers(k, save = true) {
  /* k: een eigen scan (landen in cs, met doel en eigen tekst) of een koersplan (één land) */
  const u = k && !k.cs && PLANS[`${k.c}-${k.s}-${k.dir}`], txt = k ? [(k.cs || [k.c]).map(c => t(C.countries[c])).join(' + '), t(u ? u.titel : D.SECTORS[k.s]), t(C[k.dir]), ...k.cs ? [t(C.demo.goals[k.goal])] : []].join(' / ') : '', q = $('#question');
  form.elements.demo.value = txt; mine.hidden = !k; $('b', mine).textContent = txt.replaceAll(' / ', ', '); $('.lab', mine).textContent = t(k?.cs ? C.f.planS : C.f.plan); if (k?.txt && !q.value) q.value = k.txt;
  q.placeholder = t(k?.s === 'other' ? C.f.phO : C.f.ph); if (save) keep.set('koers', k);
}
$('button', mine).onclick = () => { setKoers(null); $('#question').focus(); };
{ const v = keep.get('formulier'); if (v) { for (const k in v) { const x = form.elements[k]; if (x) x.type === 'checkbox' ? x.checked = v[k] : x.value = v[k]; } keep.set('formulier', null); sendAs(); } const k = keep.get('koers'); if (k && (k.cs || [k.c]).every(c => C.countries[c]) && D.SECTORS[k.s] && (!k.cs || GOALS.includes(k.goal))) setKoers(k, false); }
form.addEventListener('submit', async e => {
  e.preventDefault(); const b = $('button[type=submit]', form); if (b.disabled) return; b.disabled = true; status.className = 'status'; status.textContent = t(C.f.busy); const mail = form.elements.email.value, call = on('call');
  try {
    const r = await fetch(form.getAttribute('action'), { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(Object.fromEntries(new FormData(form))).toString() }); if (!r.ok) throw new Error(r.status);
    /* alleen bevestigen als de server de aanmelding heeft aangenomen */
    const box = el('div', 'thanks'), h = el('h3', '', t(C.f.callH)); h.tabIndex = -1; box.append(h, el('p', '', t(call ? C.f.callP : C.f.askP).replace('{e}', mail))); form.replaceWith(box); keep.set('koers', null); h.focus({ preventScroll: true }); measure();
  } catch { b.disabled = false; status.className = 'status bad'; status.textContent = t(C.f.bad); }
});

/* ---- demo ---- */
let hold = null; // plek van de site zolang iemand die op /demo/ binnenkwam in de demo zit
const demo = makeDemo({ L, root, reduced, keep, toForm: (k, int) => { if (k) setKoers(k); form.elements[int].checked = true; sendAs(); go(END, true); setTimeout(() => $('#name')?.focus({ preventScroll: true }), 30); }, leave: () => { if (!hold) return; hold.replaceWith(...site); hold = null; measure(); } });
addEventListener('click', e => {
  const a = e.target.closest?.('[data-demo],[data-plan],[data-zelf]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault();
  const { plan, zelf, demo: naar } = a.dataset, [c, s, d] = (plan || zelf || '').split(','), k = { c, s, dir: d };
  demo.open(plan ? k : zelf ? { zelf: k } : naar === 'scan' ? { phase: 'scan' } : naar ? { naar } : null);
});
/* wie op de homepage al een vraag intypt, vindt die terug in de demo, ook na een taalwissel */
const vragen = $$('.prompt input,.prompt textarea'), vraag = txt => keep.set('scan', { ...keep.get('scan'), txt });
for (const x of vragen) {
  x.value = keep.get('scan')?.txt || ''; x.addEventListener('input', () => { vraag(x.value); vragen.forEach(y => { if (y !== x) y.value = x.value; }); });
  x.form.addEventListener('submit', e => { e.preventDefault(); vraag(x.value); demo.open(null); });
}
$$('#demo .uitg a').forEach(a => { a.onpointerenter = a.onfocus = () => { if (world) world.hover = a.className; }; a.onpointerleave = a.onblur = () => { if (world) world.hover = null; }; });
if (document.body.classList.contains('demo')) demo.open(null, false);

/* ---- per beeld ---- */
const INK = new Set([1, 2, 5]), scr = {}, posterBox = $('#poster'); let toneNow = '', stillNow = 'start', lost = false;
/* stilstaand beeld per scène: tot de 3D-wereld klaar is, als het toestel hem even kwijt is, en blijvend als die er niet is */
function still() {
  const name = land || secs[now].id; if (world && !lost || name === stillNow || now === 0 && !posterBox.children.length) return; stillNow = name;
  const d = el('i'); d.style.backgroundImage = `url(/assets/sea/still/${name}${innerWidth / innerHeight < .8 ? '-tall' : ''}.jpg)`; posterBox.append(d); setTimeout(() => { while (posterBox.children.length > 1 && posterBox.firstChild !== d) posterBox.firstChild.remove(); }, 1200);
}
function paint(p) {
  secs.forEach((s, i) => { const d = Math.abs(p - i); if (d > 1.2 && s._o === 0) return; const o = i >= OFFER ? 1 : clamp(1 - (d - .12) / (i === MAP ? .4 : .34)); if (o !== s._o) { s._o = o; s.style.setProperty('--o', o.toFixed(3)); s.style.visibility = o ? '' : 'hidden'; } });
  const n = Math.round(p), tone = innerWidth / innerHeight >= .8 && innerWidth > 860 && INK.has(n) ? 'ink' : 'light'; if (tone !== toneNow) document.body.dataset.tone = toneNow = tone;
  boot.style.left = (p + .5) / (END + 1) * 100 + '%';
  if (now !== n) {
    now = n; document.body.dataset.n = n; steps[0].disabled = !n; steps[1].disabled = n === END; steps[1].lastElementChild.previousElementSibling.dataset.to = n < END ? t(C.stops[n + 1]) : '';
    stops.forEach((a, i) => { i === n ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'); a.classList.toggle('past', i < n); }); $('.nr').textContent = `${n + 1} / ${END + 1}`; $('b', hier).textContent = t(C.stops[n]); still(); relink();
  }
  if (land && Math.abs(p - MAP) > .5) setLand(null);
}
function place(p) {
  const ph = phone(), near = 1 - (Math.abs(p - MAP) - .1) * 5, lim = ph ? 0 : ($('.panel')?.offsetWidth || 0) + 16, low = innerHeight * (ph ? .42 : .9), roof = ph && !land && near > -1 ? intro.getBoundingClientRect().top - 26 : 1e4;
  for (const q of pins) {
    let o = 0;
    if (demo.on) o = 0; else if (q.berg) o = clamp(1 - Math.abs(p - 2.02) * 2.6); else if (q.s) o = q.c === land ? clamp(near) * (pick && pick.s !== q.s ? 0 : 1) : 0; else o = land ? 0 : clamp(1 - Math.abs(p - MAP) * 2.6);
    if (o) { world.project(q.pos, scr); const w = (q.w ||= q.e.offsetWidth) / 2 + 8; if (q.s) { if (!scr.on || scr.x > innerWidth - (ph ? 24 : w) || scr.x - (ph ? 0 : w) < lim || scr.y > low) o = 0; } else if (q.berg) { if (!scr.on || scr.x < w + 20 || scr.y < 110 || scr.y > innerHeight * (ph ? .4 : .8) || !ph && scr.x > innerWidth * .6) o = 0; } else if (scr.y > roof || !ph && scr.x - w < intro.offsetWidth) o = 0; else scr.x = Math.min(scr.x, innerWidth - w); }
    if (o !== q.o) { q.o = o; q.e.style.opacity = o; q.e.style.visibility = o > .05 ? 'visible' : 'hidden'; }
    if (o) q.e.style.transform = `translate(${scr.x.toFixed(1)}px,${scr.y.toFixed(1)}px) translate(-50%,${q.s || q.berg ? '-100%' : '-50%'})`;
  }
}
measure(); cur = target = progress(scrollY); paint(cur); if (location.hash) { follow(location.hash); cur = target = progress(scrollY); paint(cur); }
addEventListener('hashchange', () => follow(location.hash)); addEventListener('resize', measure); addEventListener('load', measure); document.fonts?.ready.then(measure);
new ResizeObserver(measure).observe(document.body); document.body.classList.add('js');
addEventListener('scroll', () => { if (!world) paint(cur = target = progress(scrollY)); }, { passive: true });

if (site.length) { hold = document.createComment('site'); site[0].before(hold); site.forEach(x => x.remove()); }

/* ---- 3D: pas laden als het apparaat het aankan; anders dezelfde reis met stilstaande beelden ---- */
const flat = () => { nogl = true; world = null; document.body.classList.remove('lost', 'ready'); document.body.classList.add('nogl'); still(); };
(async () => {
  const cv = $('#sea'), fell = () => (keep.get('uitval') || []).filter(x => Date.now() - x < 9e4), small = innerWidth < 861 || (navigator.hardwareConcurrency || 8) < 4 || fell().length > 0;
  if (!('WebGL2RenderingContext' in window) || fell().length > 2 || navigator.connection?.saveData || flatAsked) return flat();
  const { createWorld } = await import('../world/index.js');
  await document.fonts?.load('500 60px "Red Hat Display"').catch(() => { });
  const W = await createWorld(cv, { small, reduced, words: C.oceans.map(t) }); world = W; W.land = land; W.pick = pick; W.dir = dir === 'out' ? 1 : -1;
  const label = (tag, cls, txt, pos, more) => { const e = el(tag, cls, txt); if (tag === 'button') { e.type = 'button'; e.tabIndex = -1; } marks.append(e); pins.push({ pos, e, ...more }); return e; }, at = k => { const [x, z] = W.places[k].label; return W.vec(x, 8, z); };
  for (const q of W.lands.pins) { const e = label('button', 'pin', null, q.pos, q); e.append(el('span', '', t(D.SECTORS[q.s]))); e.onclick = () => setPick({ c: q.c, s: q.s }); e.onpointerenter = () => hot(q.c, q.s, true); e.onpointerleave = () => hot(q.c, q.s, false); }
  for (const c of LANDS) { const e = label('button', 'dl ' + c, t(C.countries[c]), at(c), { land: c }); e.onclick = () => setLand(c, true); e.onpointerenter = () => over(c); e.onpointerleave = () => over(null); }
  label('div', 'dl home later', t(C.laterMap), at('later')); label('div', 'dl home nl', t(C.nl), at('home'));
  W.bergs.tops.forEach((pos, i) => { if (C.bergs[i] && pos) label('div', 'berg', t(C.bergs[i]), pos, { berg: 1 }); });
  demo.attach(W);
  const dpr = devicePixelRatio || 1, low = Math.min(dpr, small ? 1.5 : Math.max(.8, dpr / 2)); // grover dan dit zie je de beeldpunten
  let ratio = Math.min(dpr, fell().length ? 1.6 : small ? 3 : 2), span = 0, w = 0, h = 0, last = 0, prev = 0, drop = false, times = [], before = null, fixed = false, rest = 0;
  const size = force => { const nw = cv.clientWidth, nh = cv.clientHeight; if (force || nw !== w || nh !== h) { w = nw; h = nh; W.size(w, h, ratio); return true; } };
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { W.mouse = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; if (now < OFFER || demo.on) rest = 0; } }, { passive: true });
  for (const k of ['click', 'keydown', 'change', 'touchstart']) addEventListener(k, () => { rest = 0; }, { passive: true, capture: true });
  /* een telefoon trekt de 3D-weergave soms in, bijvoorbeeld als je even naar een andere app gaat. Dan staat er een stilstaand beeld tot hij terug is;
     komt hij niet terug, dan laadt de pagina opnieuw. Alleen bij herhaalde uitval kort na elkaar blijft het bij stilstaande beelden */
  const retry = () => { if (!lost || document.hidden) return; if (fell().length > 2) return flat(); keep.set('uitval', [...fell(), Date.now()]); location.reload(); }, gone = on => { lost = on; document.body.classList.toggle('lost', on); if (on) still(); };
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); gone(true); setTimeout(retry, 2500); });
  cv.addEventListener('webglcontextrestored', () => { size(true); rest = 0; gone(false); });
  addEventListener('visibilitychange', () => { rest = 0; if (!document.hidden) setTimeout(retry, 2500); });
  const loop = time => {
    if (nogl) return; requestAnimationFrame(loop); const raw = (time - prev) / 1000; prev = time; target = progress(scrollY);
    /* in rust minder beelden per seconde: dat scheelt accu en warmte. Zonder beweging (verminderde beweging) helemaal geen */
    const calm = target === cur && !demo.busy; rest = calm ? rest + raw : 0; if (rest > 2.5) { if (reduced && !size()) return; const fps = now >= OFFER && !demo.on ? 20 : small ? (rest > 15 ? 15 : 30) : 60; if ((time - last) / 1000 < 1 / fps - .005) return; }
    const dt = Math.min(.1, (time - last) / 1000); last = time; size(drop); drop = false;
    const far = Math.abs(target - cur) > 2.5; cur = reduced || far ? target : cur + (target - cur) * (1 - Math.exp(-dt * 5.5)); if (Math.abs(target - cur) < .0004) cur = target;
    if (far) { cv.style.transition = 'none'; cv.style.opacity = 0; requestAnimationFrame(() => { cv.style.transition = ''; cv.style.opacity = ''; }); }
    paint(cur); W.p = cur; demo.tick(dt); if (!lost) W.frame(time / 1000, dt); place(cur); demo.place(scr);
    /* de wereld begint op volle scherpte. Haalt het apparaat geen 45 beelden per seconde, dan gaat die een stap omlaag, en onder de 24 zo nodig tot de ondergrens.
       Helpt dat niet, dan ligt het niet aan de scherpte (energiebesparing zet telefoon en laptop vast op 30) en gaat die voorgoed terug */
    if (!fixed && rest < 2.4 && raw < .5 && (span += raw, times.push(raw)) > 11 && span > 1) {
      const mid = times.sort((a, b) => a - b)[times.length >> 1], from = ratio, floor = mid > .042 ? low : Math.min(dpr, 1.5); times = []; span = 0;
      if (before && mid > before.mid * .9) { ratio = before.ratio; fixed = true; } else if (mid > .022 && ratio > floor + .01) { before = { mid, ratio }; ratio = Math.max(floor, ratio * (mid > .05 ? .56 : .75)); } else before = null;
      drop = ratio !== from;
    }
  };
  size(); W.p = cur; W.frame(0, 1); requestAnimationFrame(loop); document.body.classList.add('ready'); window.__world = W;
})().catch(e => { console.warn('3D niet beschikbaar', e); flat(); });
