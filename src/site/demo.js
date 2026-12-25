/* De demo: de Handelsassistent als werkscherm. Links de keuzes en het plan, rechts de wereldbol die meebeweegt. */
import { COPY as C } from './copy.js';
import { DATA as D } from './data.js';
import { answer } from './answer.js';

export function makeDemo({ L, root, reduced, toForm }) {
  const T = C.demo, t = a => a[L], app = document.getElementById('app'), $ = s => app.querySelector(s), ask = $('.ask'), work = $('.work'), map = $('.map');
  const st = { on: false, c: 'mex', s: 'agri', dir: 'out', view: 0, t: 1 }, done = new Set(), nl = t(C.nl), LANDS = Object.keys(C.countries);
  const el = (tag, cls, txt, on) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; if (on) { e.type = 'button'; e.onclick = on; } return e; };
  let world = null, back = null;

  /* ---- keuzebalk ---- */
  function field(id, label, opts, val, on) {
    const w = el('label', 'f'), s = el(opts ? 'select' : 'span', 'v'); w.append(el('span', 'lab', label), s);
    if (!opts) { s.textContent = val; return w; }
    s.id = id; for (const [v, x] of opts) { const o = el('option', '', x); o.value = v; o.selected = v === val; s.append(o); }
    s.onchange = () => { on(s.value); change('#' + id); }; return w;
  }
  function bar() {
    const land = lab => field('d-land', lab, LANDS.map(k => [k, t(C.countries[k])]), st.c, v => { st.c = v; }), home = lab => field('', lab, null, nl), out = st.dir === 'out';
    const sw = el('button', 'swap', null, () => { st.dir = out ? 'in' : 'out'; change('.swap'); }); sw.setAttribute('aria-label', t(T.swap)); sw.title = t(T.swap);
    sw.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 8h16m0 0-4-4m4 4-4 4M20 16H4m0 0 4 4m-4-4 4-4"/></svg>';
    ask.replaceChildren((out ? home : land)(t(T.from)), sw, (out ? land : home)(t(T.to)), field('d-sector', t(T.sector), Object.keys(D.SECTORS).map(k => [k, t(D.SECTORS[k])]), st.s, v => { st.s = v; }));
    ask.lastChild.classList.add('wide');
  }

  /* ---- plan en vergelijking ---- */
  const row = (h, p, tag, cls = '') => { const s = el('section', cls), a = el('div'); a.append(el('h3', '', h)); if (tag) a.append(el('em', '', tag)); s.append(a, el('p', '', p)); return s; };
  function plan() {
    const a = answer(L, st.c, st.s, st.dir), rows = el('div', 'rows'); rows.append(row(...a.opp), row(...a.tariff), row(...a.req), row(t(T.choice), a.choice, null, 'key'), row(t(T.local), a.local));
    const todo = el('section'), l = el('div', 'todo'), th = el('div'); th.append(el('h3', '', t(T.todo))); todo.append(th, l); rows.append(todo);
    T[st.dir === 'out' ? 'stepsOut' : 'stepsIn'].forEach((x, i) => { const w = el('label'), c = el('input'), key = [st.c, st.s, st.dir, i].join(); c.type = 'checkbox'; c.checked = done.has(key); c.onchange = () => c.checked ? done.add(key) : done.delete(key); w.append(c, el('span', '', t(x))); l.append(w); });
    const own = el('div', 'own'), acts = el('div', 'acts'); acts.append(el('button', 'btn', t(T.ownB), () => { close(false); toForm([a.country, a.sector, t(C[st.dir])].join(' / ')); }), el('button', 'btn line', t(T.print), () => print())); own.append(el('h3', '', t(T.own)), acts);
    const q = el('div', 'q'); q.append(el('span', 'lab', t(T.q)), el('h2', '', a.question)); const pr = el('p', 'pr', `${st.dir === 'out' ? nl : a.country} – ${st.dir === 'out' ? a.country : nl}, ${a.sector.toLowerCase()}`);
    return [pr, q, rows, own, el('p', 'foot', t(T.foot))];
  }
  function compare() {
    const g = el('div', 'cmp');
    for (const c of LANDS) {
      const a = answer(L, c, st.s, st.dir), x = el('article', c === st.c ? 'cur' : ''); x.append(el('h3', '', a.country));
      for (const [h, p, w] of [a.opp, a.tariff]) { const d = el('div'); d.append(el('b', '', h)); if (w) d.append(el('em', '', w)); d.append(el('p', '', p)); x.append(d); }
      x.append(c === st.c ? el('span', 'now', t(T.now)) : el('button', 'btn line', t(T.open), () => { st.c = c; st.view = 0; change('[role=tab]'); })); x.onpointerenter = () => world && (world.hover = c); x.onpointerleave = () => world && (world.hover = null); g.append(x);
    }
    return [g, el('p', 'foot', t(T.foot))];
  }
  function render() {
    bar(); const tabs = el('div', 'tabs'), body = el('div', 'doc'); tabs.setAttribute('role', 'tablist'); body.setAttribute('role', 'tabpanel');
    T.views.forEach((x, i) => { const b = el('button', '', t(x), () => { st.view = i; render(); work.querySelectorAll('[role=tab]')[i].focus(); }); b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', i === st.view); tabs.append(b); });
    body.append(...(st.view ? compare() : plan())); work.replaceChildren(tabs, body); work.scrollTop = 0; app.dataset.v = st.view ? 'vergelijk' : 'plan'; sync();
  }
  function change(focus) { st.t = reduced ? 1 : 0; if (world) { world.drag[0] = world.drag[1] = 0; world.hover = null; } render(); if (focus) $(focus)?.focus(); }
  function sync() { if (!world) return; const b = map.getBoundingClientRect(); Object.assign(world.demo, { on: st.on, c: st.c, dir: st.dir === 'out' ? 1 : -1, t: st.t * st.t * (3 - 2 * st.t) }, b.width && { x: (b.left + b.width / 2) / innerWidth, y: (b.top + b.height / 2) / innerHeight, r: Math.min(b.height * .45, b.width * .43) }); }

  function open(push = true) {
    if (st.on) return; st.on = true; back = document.activeElement; app.hidden = false; document.body.classList.add('demo'); if (push) history.pushState({ demo: 1 }, '', root + 'demo/');
    change(); work.focus({ preventScroll: true });
  }
  function close(push = true) {
    if (!st.on) return; st.on = false; app.hidden = true; document.body.classList.remove('demo'); if (push) history.pushState({}, '', root); sync(); if (world) world.hover = null; back?.focus?.({ preventScroll: true });
  }

  /* de bol draaien */
  let grab = null;
  map.addEventListener('pointerdown', e => { if (!world) return; grab = [e.clientX, e.clientY, ...world.drag]; world.dragging = true; map.setPointerCapture(e.pointerId); });
  map.addEventListener('pointermove', e => { if (!grab) return; const k = 57 / (world.demo.r || 300); world.drag[0] = grab[2] + (e.clientX - grab[0]) * k; world.drag[1] = Math.max(-70, Math.min(50, grab[3] + (e.clientY - grab[1]) * k)); });
  for (const k of ['pointerup', 'pointercancel']) map.addEventListener(k, () => { grab = null; if (world) world.dragging = false; });

  app.addEventListener('click', e => { if (e.target.closest('[data-close]')) { e.preventDefault(); close(); } });
  addEventListener('popstate', () => { /\/demo\/$/.test(location.pathname) ? open(false) : close(false); });
  addEventListener('keydown', e => {
    if (!st.on) return; if (e.key === 'Escape') close();
    if (e.key === 'Tab') { const f = [...app.querySelectorAll('a[href],button,select,input')].filter(x => x.offsetParent), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });
  return {
    open, close, get on() { return st.on; }, get c() { return st.c; },
    pick(c) { st.c = c; st.view = 0; if (st.on) change(); },
    attach(w) { world = w; if (st.on) { st.t = reduced ? 1 : 0; sync(); } },
    tick(dt) { if (st.on) { st.t = Math.min(1, st.t + dt / 1.5); sync(); } }
  };
}
