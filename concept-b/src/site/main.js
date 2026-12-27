/* Gedrag van de site. De wereld blijft staan; bij een klik op een link wisselt alleen de inhoud eroverheen. Zonder script werkt elke pagina gewoon als html. */
import { stage } from '../world/stage.js';
import { DEFAULT, LANDS, REGIONS, score } from '../world/model.js';
import { project } from '../world/projection.js';
import { PILLARS, PLACE, TOWERS } from '../world/scenes.js';
import { demo } from './demo.js';

export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const el = (tag, cls = '', html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; e.innerHTML = html; return e; };
export const keep = { get(k) { try { return JSON.parse(sessionStorage.getItem('b-' + k)); } catch { return null; } }, set(k, v) { try { sessionStorage.setItem('b-' + k, JSON.stringify(v)); } catch { /* geen opslag */ } } };
const root = document.documentElement, q = new URLSearchParams(location.search), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const LANG = () => document.body.dataset.l, cache = {};
const load = async (kind, l = LANG()) => cache[kind + l] ||= await (await fetch(`/assets/${kind}-${['nl', 'en', 'es'][l]}.json${new URL(document.querySelector('script[src*="app.js"]').src).search}`)).json();
let T, world = null, wins = [], active = null, P = { ...DEFAULT, ...keep.get('profiel') }, clean = [], app = null;

/* ---- de wereld ---- */
const canvas = $('#world'), tags = $('#tags');
function tone(look) { const c = `rgb(${look.bg.map(v => Math.round(v * 255))})`; if (c !== tone.c) root.style.backgroundColor = tone.c = c; }
try { if (q.get('3d') === '0' || navigator.connection?.saveData) throw 0; world = stage(canvas, { still: calm, onframe: tone }); } catch (e) { root.classList.add('flat'); if (e) console.info('3D uit:', e.message); }

const tag = (p, name, val = '', v = '', lift = 1) => ({ p, lift, name, val, v });
const lead = c => { const r = REGIONS[c][P.sector][0]; return project(r[0], r[1]); };
export function tagsFor(name, pr) {
  if (name === 'hero' || name === 'relief') { if (pr.dir === 'in') { const s = score(pr, pr.from); return [tag(PLACE.nld, T.land.nld, s.total, s.verdict), tag(PLACE[pr.from], T.land[pr.from])]; } return LANDS.filter(c => !(world?.tall && name === 'hero' && c === 'can')).map(c => { const s = score(pr, c); return tag(lead(c), T.land[c], s.total, s.verdict); }); }
  if (name === 'mexico') { const r = T.reg.find(x => x.c === (pr.focus || 'mex')), R = REGIONS[r.c][r.s]; return r.names.map((n, i) => tag(project(R[i][0], R[i][1]), n)); }
  if (name === 'politics' || name === 'night') return [...new Set([].concat(pr.hot || ['usa']))].map(c => tag(PLACE[c], T.land[c]));
  if (name === 'compare') return LANDS.map((c, i) => tag([TOWERS[i], 0], T.land[c], world.tall ? '' : pr.fig?.[i]));
  if (name === 'watch') return pr.label ? [tag(PILLARS[pr.off ?? 1], pr.label)] : [];
  if (name === 'bridge' || name === 'pair') return [tag(PLACE.nld, T.land.nld), tag(PLACE.mex, T.land.mex)];
  return [];
}
export function show(name, extra = {}, origin) {
  if (!world || !T) return; P = { ...P, ...extra }; world.scene(name, P, { origin }); tags.replaceChildren();
  world.labels(tagsFor(name, P).map(l => { const e = el('div', 'tag', `<span><b>${l.name}</b>${l.val !== '' && l.val != null ? `<em>${l.val}</em>` : ''}</span>`); if (l.v !== '') e.dataset.v = l.v; tags.append(e); return { ...l, el: e }; }));
}
export const profile = () => P, setProfile = p => { P = { ...P, ...p }; keep.set('profiel', { dir: P.dir, from: P.from, sector: P.sector, size: P.size, budget: P.budget, exp: P.exp, risk: P.risk }); };
const own = () => ({ dir: P.dir, from: P.from, sector: P.sector, size: P.size, budget: P.budget, exp: P.exp, risk: P.risk });

/* ---- scrollen ---- */
const local = new WeakMap(); // wat een venster zelf aan de wereld meegeeft
function enter(w) {
  active = w; const name = w.dataset.scene; document.body.classList.toggle('dark', w.classList.contains('night'));
  const extra = local.get(w) || (w.dataset.params ? JSON.parse(w.dataset.params) : {}); show(name, name === 'mexico' ? { sector: 'industry', ...extra } : name === 'hero' || name === 'relief' ? { ...base, ...extra } : extra, name === 'relief' || name === 'hero' ? PLACE.nld : undefined);
  if (/politics|night/.test(name)) pulse(extra.at);
}
let base = own(), beat = 0;
const pulse = at => { clearInterval(beat); if (!world || calm) return; const go = () => { if (!/politics|night/.test(active?.dataset.scene) || document.hidden) return; for (const k of at ? [at] : ['washington', 'ottawa', 'cdmx', 'brussels']) setTimeout(() => world.ring(...PLACE[k], 4.5, 24, 3), Math.random() * 1600 * !at); }; setTimeout(go, 500); beat = setInterval(go, 5200); };
function onscroll() {
  if (app) return; const vh = innerHeight; let best = null, bd = 1e9, seen = false;
  for (const w of wins) { const r = w.getBoundingClientRect(), d = r.top > vh / 2 ? r.top - vh / 2 : r.bottom < vh / 2 ? vh / 2 - r.bottom : 0; if (r.bottom > 0 && r.top < vh) seen = true; if (d < bd) { bd = d; best = w; } w.classList.toggle('on', r.top < vh * .5 && r.bottom > vh * .42); if (w === active) world?.progress(Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - vh * .6)))); }
  world?.pause(!seen); if (best && best !== active) enter(best);
  const all = [...$('#main').children, ...$$('footer.end')], at = all.find(s => { const r = s.getBoundingClientRect(); return r.top <= 34 && r.bottom > 34; }); $('.bar').classList.toggle('light', !!at?.matches('.night,footer')); $('.bar').classList.toggle('solid', !!at?.matches('.sheet'));
  const low = all.find(s => { const r = s.getBoundingClientRect(); return r.top <= vh - 30 && r.bottom > vh - 30; }); $('.proto').classList.toggle('light', !!low && (low.classList.contains('night') || low.matches('footer')));
}
const fit = () => { for (const s of $$('.stick')) s.style.setProperty('--top', Math.min(0, innerHeight - s.offsetHeight) + 'px'); };

/* ---- onderdelen ---- */
const radio = (r, name) => $(`input[name="${name}"]:checked`, r)?.value;
const srcs = ks => ks.map(k => `<a class="src" href="${T.src[k][1].replace(/&/g, '&amp;')}" rel="noopener" target="_blank">${T.source}: ${T.src[k][0]}</a>`).join('');
export function drawBoard(board, p) { for (const li of $$('li', board)) { const c = li.dataset.c, s = score(p, c === 'nld' ? p.from : c); li.dataset.v = s.verdict; $('.vd', li).textContent = T.verdict[s.verdict]; $('.nr', li).textContent = s.total; } }
function boardFor(board, p) { const cs = p.dir === 'in' ? ['nld'] : LANDS; if ($$('li', board).map(x => x.dataset.c).join() !== cs.join()) board.innerHTML = cs.map(c => `<li data-c="${c}"><b>${T.land[c]}</b><span class="vd"></span><span class="nr"></span></li>`).join(''); drawBoard(board, p); }
function wire(main) {
  $$('[data-tune]', main).forEach(f => { const w = f.closest('.win'), b = $('.board', w); $(`input[value="${P.dir}"]`, f).checked = true; f.sector.value = P.sector; f.budget.value = P.budget; boardFor(b, own());
    f.addEventListener('submit', e => e.preventDefault()); f.addEventListener('change', () => { setProfile({ dir: radio(f, 'dir'), sector: f.sector.value, budget: +f.budget.value }); base = own(); boardFor(b, base); show('relief', base, PLACE.nld); }); });
  $$('[data-two]', main).forEach(d => { const w = d.closest('.win'), bs = $$('button', d); bs.forEach(b => b.onclick = () => { bs.forEach(x => x.setAttribute('aria-pressed', x === b)); const p = { ...DEFAULT, ...JSON.parse(b.dataset.p) }; local.set(w, p); boardFor($('.board', w), p); show('relief', p, PLACE.nld); }); });
  $$('[data-news]', main).forEach(n => { const w = n.closest('.win'), draw = () => { const x = T.news[radio(n, 'item')]; $('[data-fact]', n).textContent = x.fact; $('[data-src]', n).innerHTML = srcs([x.src]); $('[data-mean]', n).textContent = x.out[radio(n, 'org')]; const e = { hot: x.hot, at: x.at }; local.set(w, e); return e; }; draw(); n.addEventListener('change', e => { const x = draw(); if (e.target.name === 'item') { show('politics', x, PLACE[x.at]); pulse(x.at); } else world?.ring(...PLACE[x.at], 3.5, 30, 2.4); fit(); }); });
  $$('[data-cmp]', main).forEach(n => { const w = n.closest('.win'), draw = () => { const x = T.cmp[radio(n, 'm')]; let { val, heat, fig } = x; if (x.model) { const s = LANDS.map(c => score(DEFAULT, c)); fig = s.map(a => a.total + ' ' + T.verdict[a.verdict]); val = s.map(a => Math.max(.06, (a.total - 35) / 45)); heat = val; } $$('dd', n).forEach((d, i) => d.textContent = fig[i]); $('[data-p]', n).textContent = x.p; $('[data-srcs]', n).innerHTML = srcs(x.src); const e = { val, heat, fig: x.model ? fig.map(f => f.split(' ')[0]) : fig }; local.set(w, e); return e; }; draw(); n.addEventListener('change', () => { show('compare', draw(), [0, 0]); fit(); }); });
  $$('[data-watch]', main).forEach(o => { const w = o.closest('.win'), bs = $$('button', o); const pick = i => { bs.forEach((b, k) => { b.setAttribute('aria-expanded', k === i); b.nextElementSibling.hidden = k !== i; }); local.set(w, { off: i, label: $('b', bs[i]).textContent }); }; pick(1); bs.forEach((b, i) => b.onclick = () => { pick(i); show('watch', local.get(w), PILLARS[i]); world?.ring(...PILLARS[i], 5, 30, 2.6); fit(); }); });
  $$('[data-reg]', main).forEach(n => { const w = n.closest('.win'), draw = () => { const x = T.reg[radio(n, 'reg')]; $('[data-p]', n).textContent = x.p; $('[data-srcs]', n).innerHTML = x.src ? srcs([x.src]) : ''; const e = { sector: x.s, focus: x.c }; local.set(w, e); return e; }; draw(); n.addEventListener('change', () => { show('mexico', draw()); fit(); }); });
  $$('[data-ask]', main).forEach(f => { f.q.value = keep.get('vraag') || ''; f.addEventListener('submit', e => { e.preventDefault(); keep.set('vraag', f.q.value.trim()); go(f.getAttribute('action')); }); });
  $$('[data-form]', main).forEach(form);
}
function form(f) {
  const i = new URLSearchParams(location.search).get('i'); if (i && f.elements[i]) f.elements[i].checked = true;
  const s = keep.get('scan'), mine = $('.mine', f), st = $('.status', f); if (s) { mine.hidden = false; $('b', mine).textContent = s; f.demo.value = s; } $('button', mine).onclick = () => { keep.set('scan', null); mine.hidden = true; f.demo.value = ''; }; f.question.value = keep.get('vraag') || '';
  f.addEventListener('submit', async e => {
    e.preventDefault(); const b = $('button[type=submit]', f); if (b.disabled) return; b.disabled = true; st.classList.remove('bad'); st.textContent = T.form.busy; const mail = f.email.value, call = f.call.checked;
    try {
      const r = await fetch(f.getAttribute('action'), { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(f)).toString() }); if (!r.ok) throw 0;
      const d = el('div', 'done', '<h2 tabindex="-1"></h2><p></p>'); d.firstChild.textContent = T.form.callH; d.lastChild.textContent = T.form[call ? 'callP' : 'askP'].replace('{e}', mail); f.replaceWith(d); keep.set('scan', null); keep.set('vraag', null); d.firstChild.focus(); world?.ring(0, 0, 9, 40, 3);
    } catch { b.disabled = false; st.classList.add('bad'); st.textContent = T.form.bad; }
  });
}

/* ---- wisselen van pagina ---- */
async function init(first) {
  clean.forEach(f => f()); clean = []; app = null; active = null; const l = LANG(); T = await load('t', l);
  if (first && !keep.get('profiel')) P.dir = ['out', 'in', 'in'][l]; base = own();
  wins = $$('.win'); wire($('#main')); menu();
  if (document.body.dataset.page === 'demo') { app = demo($('[data-app]'), await load('demo', l), { show, go, profile: own, setProfile, keep, calm, world: () => world }); clean.push(() => document.body.classList.remove('open')); world?.pause(false); $('.proto').classList.remove('light'); }
  fit(); onscroll(); if (first && world) await Promise.race([document.fonts.load('700 20px Geologica'), new Promise(r => setTimeout(r, 1500))]).then(() => { if (/ask|lost/.test(world.name)) world.regrow(); }); root.classList.add('ready');
}
let trip = 0;
export async function go(to, push = true) {
  const u = new URL(to, location.href), n = ++trip; 
  try {
    const r = await fetch(u.pathname); if (!r.ok) throw 0; const d = new DOMParser().parseFromString(await r.text(), 'text/html'); if (n !== trip) return;
    if (push) { history.replaceState({ y: scrollY }, ''); history.pushState({ y: 0 }, '', u); }
    root.classList.add('leave'); await new Promise(r => setTimeout(r, calm ? 0 : 200));
    document.title = d.title; root.lang = d.documentElement.lang; for (const s of ['meta[name=description]', 'link[rel=canonical]', 'meta[name=robots]']) { const a = $(s), b = $(s, d); a?.remove(); if (b) document.head.append(b); }
    document.body.dataset.page = d.body.dataset.page; document.body.dataset.l = d.body.dataset.l; document.body.className = d.body.className;
    for (const s of ['.skip', 'header.bar', 'main', '.proto']) $(s).replaceWith($(s, d)); $('footer.end')?.remove(); const foot = $('footer.end', d); if (foot) $('main').after(foot);
    scrollTo({ top: push ? 0 : history.state?.y || 0, behavior: 'instant' }); await init(); if (u.hash) document.getElementById(u.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }); $('main').focus({ preventScroll: true }); root.classList.remove('leave');
  } catch { location.href = u; }
}
addEventListener('click', e => {
  const a = e.target.closest?.('a[href]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.origin !== location.origin) return;
  if (a.pathname === location.pathname && a.hash && !a.search) return; e.preventDefault(); if (a.closest('.lang')) return go(a.pathname + location.search); go(a.href);
});
history.scrollRestoration = 'manual'; addEventListener('popstate', () => { if (location.pathname !== here) go(location.href, false); here = location.pathname; }); let here = location.pathname;
new MutationObserver(() => { here = location.pathname; }).observe($('title'), { childList: true });
function menu() {
  const b = $('.burger'), set = v => { document.body.classList.toggle('open', v); b?.setAttribute('aria-expanded', v); $('main').inert = v; }; if (!b) return; set(false); b.onclick = () => set(!document.body.classList.contains('open'));
  clean.push(() => set(false)); $('.lang').addEventListener('keydown', e => { if (e.key === 'Escape') { $('.lang').open = false; $('.lang summary').focus(); } });
}
addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('open')) { $('.burger').click(); $('.burger').focus(); } });
addEventListener('pointerdown', e => { const l = $('.lang[open]'); if (l && !l.contains(e.target)) l.open = false; });
addEventListener('scroll', onscroll, { passive: true }); addEventListener('resize', () => { fit(); onscroll(); }); document.fonts?.ready.then(fit);
init(true).then(() => { if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }); if (q.has('step')) window.S = { world, go, show }; });
