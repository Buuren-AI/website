/* Gedrag van concept A: menu, scrollen door het huis, de zin, de ontwikkelingen, de cijfers en het prototype. */
import { judge, LANDS, DEFAULT } from './model.mjs';
import { STATIONS } from './world/stations.mjs';
const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)], T = JSON.parse($('#t').textContent), root = document.documentElement, body = document.body;
const calm = matchMedia('(prefers-reduced-motion: reduce)'), store = { get: k => { try { return JSON.parse(sessionStorage.getItem(k)); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch { /* geen opslag beschikbaar */ } } };

/* menu en taal */
const ham = $('.ham'), menu = $('#menu');
const shut = on => { menu.hidden = !on; ham.setAttribute('aria-expanded', on); body.style.overflow = on ? 'hidden' : ''; };
ham && ham.addEventListener('click', () => shut(menu.hidden));
matchMedia('(min-width: 1241px)').addEventListener('change', () => menu && shut(false));
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (menu && !menu.hidden) { shut(false); ham.focus(); } $$('.taal[open]').forEach(d => { d.open = false; $('summary', d).focus(); }); });
document.addEventListener('click', e => $$('.taal[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; }));

/* tabbladen met pijltjestoetsen */
function tabs(list, pick) {
  const b = $$('[role=tab]', list), go = (i, focus) => { b.forEach((x, j) => { x.setAttribute('aria-selected', i === j); x.tabIndex = i === j ? 0 : -1; const p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = i !== j; }); if (focus) b[i].focus(); pick(i, b[i]); };
  b.forEach((x, i) => { x.addEventListener('click', () => go(i)); x.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); go((i + d + b.length) % b.length, true); } }); });
  return go;
}

/* --- het huis --- */
const scenes = $$('.sc'), house = $('#huis'), tags = $('.tags');
let W = null, doors = judge(DEFAULT).map(r => r.open), best = 2, mono = [0, 1, 2], plate = 1, act = 0, prog = 0, ballAt = null, fit = 0;
const height = v => { const m = Math.max(...v); return v.map(x => 1.2 + 9.3 * x / m); };
mono = height([2.32, 30.77, 1.84]);
const spot = n => n === 'ontdek' ? [[-9.4, -1.4, 6.6][best], .9, 5] : n === 'politiek' ? [3.6, .9, [-38.4, -35.6, -43.6][plate]] : STATIONS[n].ball;
function aim() {
  if (!W) return; const y = scrollY, vh = innerHeight; let i = 0, t = 0;
  for (let k = 0; k < scenes.length; k++) {
    const s = scenes[k], a = s.offsetTop, b = a + s.offsetHeight - vh, nx = scenes[k + 1]; if (y >= a - vh * .02 || k === 0) i = k;
    if (y > b && nx && y < nx.offsetTop) { i = k; t = (y - b) / (nx.offsetTop - b); }
  }
  act = i; prog = calm.matches ? Math.round(t) : t * t * (3 - 2 * t); const a = scenes[i].dataset.st, nx = scenes[i + 1], b = nx && prog ? nx.dataset.st : null;
  W.view(a, b, prog);
  /* op weg naar de galerij gaan de deuren open */
  W.want.door = b === 'politiek' && prog > .06 ? [84, 84, 84] : doors; W.want.mono = mono; W.want.plate = plate;
  const via = b && STATIONS[b].via, p = !b ? spot(a) : !via ? (prog < .5 ? spot(a) : spot(b)) : prog < .12 ? spot(a) : prog > .72 ? spot(b) : (q => [q.p[0], b === 'markten' ? .9 : q.p[1] - 1.6, q.p[2] - 6])(via[Math.min(via.length - 1, Math.floor((prog - .12) / .6 * via.length))]);
  W.want.ball = p; ballAt = b ? null : a;
  const cover = $('.paper, .muur'); W.pause(!!cover && !cover.hidden && cover.getBoundingClientRect().top < -vh * .05 && cover.offsetTop > 0);
}
let tick = 0; const ask = () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; aim(); }); };
function label() {
  if (!tags) return; const n = scenes[act] && scenes[act].dataset.st, on = n === 'markten' && prog < .03; tags.classList.toggle('on', on); if (!on) return;
  $$('b', tags).forEach((el, i) => { const [x, y] = W.project([-7.6, 0, 7.6][i], W.now.mono[i] + .4, -83.3); el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`; });
}
async function start() {
  if (!house || new URLSearchParams(location.search).get('3d') === '0' || (navigator.connection && navigator.connection.saveData)) return;
  const c = document.createElement('canvas'), gl = c.getContext('webgl2', { failIfMajorPerformanceCaveat: false }); if (!gl) return; const lose = gl.getExtension('WEBGL_lose_context'); lose && lose.loseContext();
  const small = Math.min(screen.width, screen.height) < 700, { createWorld } = await import('./world/world.js');
  const w = await createWorld({ canvas: $('#huis canvas'), light: '/concept-a/assets/licht.webp', names: T.names, font: 'Caslon', small, onframe: (_, dt) => { label(); pace(dt); } });
  W = w; let q = Math.min(devicePixelRatio || 1, small ? 2 : 1.75), slow = 0, seen = 0;
  const size = () => { const b = house.getBoundingClientRect(); w.size(Math.round(b.width), Math.round(b.height), q); aim(); };
  /* te traag? dan minder beeldpunten */
  function pace(dt) { if (++seen < 12) return; slow = slow * .9 + (dt > .034 ? .1 : 0); if (slow > .6 && q > .8) { q = Math.max(.75, q * .75); slow = 0; seen = 0; size(); } }
  T.names.forEach(n => { const b = document.createElement('b'); b.textContent = n; tags.append(b); });
  let ow = 0; const fitted = () => { const b = house.getBoundingClientRect(), k = Math.round(b.width) * 10000 + Math.round(b.height); if (k !== ow) { ow = k; size(); } };
  fitted(); w.want.ball = spot(scenes[0].dataset.st); aim(); w.snap(); w.still(); requestAnimationFrame(() => root.classList.add('gl'));
  addEventListener('resize', () => { clearTimeout(fit); fit = setTimeout(fitted, 80); }); addEventListener('scroll', ask, { passive: true }); document.addEventListener('visibilitychange', () => { if (document.hidden) w.pause(true); else { w.pause(false); aim(); } });
  if (!calm.matches && matchMedia('(hover: hover)').matches) { let mx = 0, my = 0, x = 0, y = 0, run = 0; const mv = () => { x += (mx - x) * .06; y += (my - y) * .06; w.lean(x * .5, y * .22); if (Math.abs(mx - x) + Math.abs(my - y) > .004) run = requestAnimationFrame(mv); else run = 0; }; addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = 1 - e.clientY / innerHeight * 2; if (!run) run = requestAnimationFrame(mv); }, { passive: true }); }
  window.__huis = w;
}

/* --- de zin --- */
const zin = $('.zin'), row = $('.uit'); let st = { ...DEFAULT, ...(store.get('a-organisatie') || {}) };
function judged(first) {
  const r = judge(st); doors = r.map(x => x.open); best = r.reduce((b, x, i) => x.score > r[b].score ? i : b, 0);
  if (row) r.forEach((x, i) => { const li = row.children[i]; $('b', li).textContent = T.v[x.o]; $('p', li).textContent = T.why[x.why]; if (!first || li.dataset.o !== String(x.o)) { const v = $('.vd', li); v.className = 'vd v' + x.o; $('.door', v).outerHTML = glyph(x.o); } li.dataset.o = x.o; });
  aim(); W && W.kick();
}
function glyph(o) { const w = [6, 25, 34, 40][o], s = [9, 6, 3, 0][o]; return `<svg class="door" viewBox="0 0 64 72" aria-hidden="true"><path class="lo" d="M12 6h40v54H12z"/>${o < 3 ? `<path class="lw" d="M${12 + w} 60H52l-8 12H${4 + w}z"/>` : ''}<path class="lf" d="M12 6l${w} ${s}v${54 - s * 1.2}l-${w} ${s * .2}z"/><path class="fr" d="M10 61V4h44v57" fill="none"/></svg>`; }
/* een keuzelijst zo breed als de gekozen tekst */
function snug(s) { const m = document.createElement('span'); m.textContent = s.options[s.selectedIndex].text; m.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:' + getComputedStyle(s).font; document.body.append(m); s.style.width = Math.ceil(m.getBoundingClientRect().width) + 26 + 'px'; m.remove(); }
if (zin) {
  zin.addEventListener('submit', e => e.preventDefault());
  $$('select', zin).forEach(s => { if (st[s.name] && [...s.options].some(o => o.value === st[s.name])) s.value = st[s.name]; else st[s.name] = s.value; s.addEventListener('change', () => { st[s.name] = s.value; snug(s); store.set('a-organisatie', st); judged(); }); });
  judged(true);
}
const picks = $$('.pick select'); document.fonts.ready.then(() => picks.forEach(snug)); addEventListener('resize', () => picks.forEach(snug));

/* --- ontwikkelingen en cijfers --- */
const sl = $('.sl'); if (sl) tabs(sl, (i, b) => { plate = +b.dataset.land; aim(); W && W.kick(); });
const mt = $('.mt'); if (mt) { tabs(mt, (i, b) => { mono = height(b.dataset.v.split(',').map(Number)); aim(); W && W.kick(); }); mono = height($('[role=tab]', mt).dataset.v.split(',').map(Number)); }

/* --- vergelijking per sector --- */
const kz = $('.keuze'); if (kz) { const d = JSON.parse($('#data').textContent); kz.addEventListener('change', e => { snug(e.target); const s = kz.elements.s.value, r = kz.elements.d.value; $$('.verg article').forEach((a, i) => $$('dd', a).forEach((x, j) => { x.textContent = d[`${s}-${r}`][i][j]; })); }); }

/* --- contact --- */
const cf = $('.ctf'); if (cf) {
  const i = new URLSearchParams(location.search).get('i'), c = i && /^[a-z]+$/.test(i) && $(`input[name="${i}"]`, cf); if (c) c.checked = true;
  const s = store.get('a-scan'); if (s) { $('.mee', cf).hidden = false; $('.mee span', cf).textContent = s.text; cf.elements.demo.value = s.text; if (s.q) cf.elements.question.value = s.q; }
  cf.addEventListener('submit', async e => { e.preventDefault(); const b = $('button', cf), o = b.textContent, m = $('.st', cf); b.disabled = true; b.textContent = b.dataset.busy; m.textContent = '';
    try { const r = await fetch(location.pathname, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(cf)).toString() }); if (!r.ok) throw 0; location.href = cf.action; } catch { b.disabled = false; b.textContent = o; m.textContent = m.dataset.fail; } });
}

/* --- prototype --- */
const gate = $('.poort'); if (gate) {
  const work = $('.werk'), after = $('.na'), dos = $('.dos'), form = $('.werk .model'), panes = [0, 1, 2].map(i => $('#w' + i)); let shown = false, ready = false, tab = 0;
  const go = tabs($('.tabs'), i => { if (!ready) return; tab = i; form.hidden = i !== 0; dos.hidden = i !== 1; panes[0].hidden = i !== 0 || !shown; after.hidden = i === 0 && !shown; if (i === 1) assume(); else judged(); history.replaceState(null, '', '#' + ['scan', 'voorbeeld', 'plannen'][i]); if (i === 2) panes[2].scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' }); aim(); });
  const enter = () => { gate.hidden = true; work.hidden = false; ready = true; store.set('a-poort', 1); const i = ['#scan', '#voorbeeld', '#plannen'].indexOf(location.hash); go(Math.max(0, i)); picks.forEach(snug); $('.tabs [aria-selected=true]').focus({ preventScroll: true }); };
  $('.enter').addEventListener('click', enter); if (store.get('a-poort')) enter();
  function assume() { const n = $$('input', dos).filter(x => !x.checked).length; doors = [54, 18, n === 0 ? 78 : n === 1 ? 46 : 0]; best = n > 1 ? 0 : 2; $('.stand', dos).textContent = n === 0 ? T.p.all : n === 1 ? T.p.one : T.p.many; aim(); W && W.kick(); }
  dos.addEventListener('change', assume);
  const el = (n, t, c) => { const x = document.createElement(n); if (t) x.textContent = t; if (c) x.className = c; return x; };
  $('.go').addEventListener('click', () => {
    const r = judge(st).map((x, i) => ({ ...x, i })).sort((a, b) => b.score - a.score), d = T.data[`${st.s}-${st.dir}`], q = $('.vraag textarea').value.trim(), b = r[0], p = panes[0], out = st.dir === 'out'; p.textContent = '';
    const head = (!out && b.o < 2 ? T.p.firstIn : [T.p.first, T.p.firstP, T.p.firstW, T.p.firstW][b.o]).replace('{c}', T.names[b.i]);
    p.append(el('p', T.p.note, 'fine')); const h = el('h2', head); h.tabIndex = -1; p.append(h); if (q) p.append(el('p', `${T.p.asked}: “${q}”`, 'lead'));
    const g = el('div', '', 'verg'); r.forEach(x => { const a = el('article'), v = el('span', '', 'vd v' + x.o); a.append(el('h3', T.names[x.i])); v.innerHTML = glyph(x.o); v.append(el('b', T.v[x.o])); a.append(v, el('p', T.why[x.why], 'kern')); const l = el('dl'); Object.values(T.rows).forEach((k, j) => { const z = el('div'); z.append(el('dt', k), el('dd', d[x.i][j])); l.append(z); }); a.append(l); g.append(a); }); p.append(g);
    const ac = el('div', '', 'acts'), l = el('a', T.p.ask, 'btn'); l.href = T.contact + '?i=scan'; const pr = el('button', T.p.print, 'btn lijn'); pr.type = 'button'; pr.addEventListener('click', () => print()); ac.append(l, pr); p.append(ac);
    const txt = [...$$('select', zin)].map(s => s.options[s.selectedIndex].text).join(', ') + '. ' + r.map(x => `${T.names[x.i]}: ${T.v[x.o]}`).join(', '); store.set('a-scan', { text: txt, q });
    shown = true; p.hidden = after.hidden = false; aim(); p.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' }); h.focus({ preventScroll: true });
  });
  addEventListener('hashchange', () => { const i = ['#scan', '#voorbeeld', '#plannen'].indexOf(location.hash); if (ready && i >= 0 && i !== tab) go(i); });
}

/* eerst de pagina, dan het huis */
if ('requestIdleCallback' in window) requestIdleCallback(() => start().catch(() => root.classList.remove('gl')), { timeout: 600 }); else setTimeout(() => start().catch(() => root.classList.remove('gl')), 120);
