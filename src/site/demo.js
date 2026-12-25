/* De demo: de Handelsassistent als werkinstrument in dezelfde 3D-wereld.
   kies -> vaar -> plan (en vergelijk). De wereld volgt via world.demo. */
import { COPY as C } from './copy.js';
import { DATA as D } from './data.js';
import { answer } from './answer.js';

export function makeDemo({ L, root, reduced, toForm }) {
  const T = C.demo, t = a => a[L], app = document.getElementById('app'), work = app.querySelector('.work'), marks = document.getElementById('marks');
  const st = { on: false, c: 'mex', s: 'agri', dir: 'out', phase: 'kies', t: 0, focus: null, compare: false }, done = new Set();
  const el = (tag, cls, txt, on) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; if (on) { e.type = 'button'; e.onclick = on; } return e; };
  let world = null, pins = [], back = null, ticks = [], shown = null;
  const nl = t(C.nl), from = () => st.dir === 'out' ? nl : t(C.countries[st.c]), to = () => st.dir === 'out' ? t(C.countries[st.c]) : nl;
  const sync = () => { if (!world) return; Object.assign(world.demo, { on: st.on, c: st.c, s: st.s, dir: st.dir === 'out' ? 1 : -1, phase: st.phase, t: st.t, focus: st.focus, compare: st.compare, shift: innerWidth > 860 ? -(work.offsetWidth + 24) / 2 / innerWidth : 0 }); };

  function select(id, opts, val, on) {
    const w = el('label', 'sel'), s = el('select'); s.id = id; for (const [v, x] of opts) { const o = el('option', '', x); o.value = v; o.selected = v === val; s.append(o); }
    s.onchange = () => { on(s.value); render(); work.querySelector('#' + id)?.focus(); }; w.append(s); return w;
  }
  const views = {
    kies() {
      const land = select('d-land', Object.keys(C.countries).map(k => [k, t(C.countries[k])]), st.c, v => { st.c = v; }), home = el('span', 'fix', nl);
      const row = (a, b, id) => { const r = el('div', 'row'), k = el('span', 'lab', a); r.append(k, b); const s = b.querySelector?.('select'); if (s) s.setAttribute('aria-label', a); return r; };
      const pair = el('div', 'pair'), sw = el('button', 'swap', null, () => { st.dir = st.dir === 'out' ? 'in' : 'out'; render(); work.querySelector('.swap').focus(); });
      sw.setAttribute('aria-label', t(T.swap)); sw.title = t(T.swap); sw.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 4v16m0 0-4-4m4 4 4-4M16 20V4m0 0-4 4m4-4 4 4"/></svg>';
      pair.append(row(t(T.from), st.dir === 'out' ? home : land), row(t(T.to), st.dir === 'out' ? land : home), sw);
      const sec = el('div', 'secs'); sec.setAttribute('role', 'group'); sec.setAttribute('aria-label', t(T.sector));
      for (const k in D.SECTORS) { const b = el('button', '', t(D.SECTORS[k]), () => { st.s = k; render(); work.querySelector(`[data-k=${k}]`).focus(); }); b.dataset.k = k; b.setAttribute('aria-pressed', k === st.s); sec.append(b); }
      const q = el('blockquote'); q.append(el('span', 'lab', t(T.q)), el('p', '', answer(L, st.c, st.s, st.dir).question));
      return [el('h2', '', t(T.h)), pair, el('span', 'lab top', t(T.sector)), sec, q, el('button', 'btn big go', t(T.go), sail)];
    },
    vaar() {
      const ol = el('ol', 'log'); ticks = T.stops.map(x => { const li = el('li', '', t(x)); ol.append(li); return li; });
      return [head(), el('p', 'lab', t(T.busy)), ol, el('button', 'btn line', t(T.skip), arrive)];
    },
    plan() {
      const a = answer(L, st.c, st.s, st.dir), secs = el('div', 'stops');
      [[...a.opp], [a.tariff[0], a.tariff[1], a.tariff[2]], a.req, [t(T.choice), a.choice], [t(T.local), a.local]].forEach(([h, p, tag], i) => {
        const x = el('section', i === 3 ? 'key' : ''), b = el('button', 'hd', null, () => { st.focus = st.focus === i ? null : i; mark(); });
        b.append(el('i', '', i + 1), el('span', '', h)); if (tag) b.append(el('em', '', tag)); x.append(b, el('p', '', p)); x.dataset.i = i; secs.append(x);
      });
      const todo = el('div', 'todo'); todo.append(el('h3', '', t(T.todo)));
      T[st.dir === 'out' ? 'stepsOut' : 'stepsIn'].forEach((x, i) => { const l = el('label'), c = el('input'), key = [st.c, st.s, st.dir, i].join(); c.type = 'checkbox'; c.checked = done.has(key); c.onchange = () => c.checked ? done.add(key) : done.delete(key); l.append(c, el('span', '', t(x))); todo.append(l); });
      const own = el('div', 'own'), b = el('button', 'btn', t(T.ownB), () => { close(false); toForm([a.country, a.sector, t(C[st.dir])].join(' / ')); }); own.append(el('h3', '', t(T.own)), b);
      const acts = el('div', 'acts'); acts.append(el('button', 'btn line', t(T.compare), () => { st.compare = true; st.focus = null; render(); }), el('button', 'btn line', t(T.swap), () => { st.dir = st.dir === 'out' ? 'in' : 'out'; sail(); }), el('button', 'btn line', t(T.fresh), () => { st.phase = 'kies'; st.focus = null; render(); }), el('button', 'btn line', t(T.print), () => print()));
      return [head(), secs, todo, acts, own, el('p', 'foot', t(T.foot))];
    },
    vergelijk() {
      const g = el('div', 'cmp');
      for (const c of Object.keys(C.countries)) {
        const a = answer(L, c, st.s, st.dir), x = el('article', c === st.c ? 'cur' : ''); x.append(el('h3', '', a.country));
        for (const [h, p, w] of [a.opp, a.tariff]) { const d = el('div'), hh = el('b', '', h); if (w) hh.append(el('em', '', w)); d.append(hh, el('p', '', p)); x.append(d); }
        x.append(c === st.c ? el('span', 'now', t(T.now)) : el('button', 'btn line', `${t(st.dir === 'out' ? T.choose : T.chooseIn)} ${c === 'usa' ? t(['de ', 'the ']) : ''}${a.country}`, () => { st.c = c; sail(); })); x.onpointerenter = () => world && (world.hover = c); x.onpointerleave = () => world && (world.hover = null); g.append(x);
      }
      return [el('button', 'bk', t(T.cmpBack), () => { st.compare = false; render(); }), el('h2', '', t(D.SECTORS[st.s])), g, el('p', 'foot', t(T.foot))];
    }
  };
  function head() { const h = el('div', 'phead'), a = answer(L, st.c, st.s, st.dir); const r = el('h2'); const b = el('span', 'to'); b.append(el('i', 'arr'), to()); r.append(el('span', '', from()), b); h.append(el('p', 'lab', `${t(T.plan)}, ${a.sector.toLowerCase()}`), r, el('p', 'pq', a.question)); return h; }
  function render() { const v = st.compare ? 'vergelijk' : st.phase; app.dataset.v = v; const same = v === shown; shown = v; work.classList.toggle('kies-stil', same); const top = work.scrollTop, sl = work.querySelector('.secs')?.scrollLeft; work.replaceChildren(...views[v]()); work.scrollTop = same ? top : 0; if (sl) work.querySelector('.secs')?.scrollTo(sl, 0); mark(); }
  function mark() { work.querySelectorAll('.stops section').forEach(x => { x.classList.toggle('on', +x.dataset.i === st.focus); x.querySelector('button').setAttribute('aria-pressed', +x.dataset.i === st.focus); }); sync(); }
  function sail() { st.phase = 'vaar'; st.t = 0; st.focus = null; st.compare = false; if (reduced || !world) return arrive(); render(); work.focus({ preventScroll: true }); }
  function arrive() { st.phase = 'plan'; st.t = 1; render(); work.focus({ preventScroll: true }); }

  function open(push = true) {
    if (st.on) return; st.on = true; back = document.activeElement; app.hidden = false; document.body.classList.add('demo'); if (push) history.pushState({ demo: 1 }, '', root + 'demo/');
    render(); work.focus({ preventScroll: true });
  }
  function close(push = true) {
    if (!st.on) return; st.on = false; app.hidden = true; document.body.classList.remove('demo'); if (push) history.pushState({}, '', root); sync(); pins.forEach(p => { p.e.style.visibility = 'hidden'; }); if (world) world.hover = null; back?.focus?.({ preventScroll: true });
  }
  const api = {
    st, open, close, get on() { return st.on; },
    preset(c, s, dir, go) { Object.assign(st, { c, s, dir, phase: 'kies', focus: null, compare: false }); if (st.on) render(); if (go) sail(); },
    attach(w) {
      world = w; const lab = (cls, txt, on) => { const e = el('button', cls, txt, on); e.tabIndex = -1; marks.append(e); return e; };
      for (const c of Object.keys(C.countries)) { const e = lab('dl ' + c, t(C.countries[c]), () => { st.c = c; st.phase === 'kies' ? render() : (st.compare = false, sail()); }); e.onpointerenter = () => { world.hover = c; }; e.onpointerleave = () => { world.hover = null; }; const [x, z] = w.places[c].label; pins.push({ e, land: c, pos: w.vec(x, 8, z + (innerWidth <= 860 ? { can: -20, usa: 4, mex: 26 }[c] : 0)) }); }
      { const e = lab('dl home', nl); const [x, z] = w.places.home.label; pins.push({ e, land: 'nld', pos: w.vec(x, 8, z) }); }
      { const e = lab('dl home later', t(C.laterMap)); const [x, z] = w.places.later.label; pins.push({ e, land: 'later', pos: w.vec(x, 8, z) }); }
      T.stops.forEach((x, i) => { const e = lab('ds', null, () => { st.focus = st.focus === i ? null : i; mark(); work.querySelector(`[data-i="${i}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }); e.append(el('i', '', i + 1), el('span', '', t(x))); pins.push({ e, i, pos: w.vec(0, 0, 0) }); });
      if (st.on) render();
    },
    tick(dt) {
      if (!st.on || !world) return; if (st.phase === 'vaar') { st.t = Math.min(1, st.t + dt / 8.5); ticks.forEach((li, i) => li.classList.toggle('ok', st.t >= world.STOPS[i] - .02)); if (st.t >= 1) arrive(); } sync();
    },
    place(scr) {
      if (!st.on) return; const phone = innerWidth <= 860, lim = phone ? 0 : work.offsetWidth + 20;
      for (const p of pins) {
        let o = 0; if (p.land) o = st.phase === 'kies' || st.compare ? 1 : 0; else if (st.phase !== 'kies' && !st.compare) { world.piece(p.i, p.pos); p.pos.y = p.i === 4 ? 6 : 10.5 * (world.demo.ps || 1); o = st.phase === 'plan' || st.t >= world.STOPS[p.i] - .02 ? 1 : 0; }
        if (o) { world.project(p.pos, scr); const w = (p.w ||= p.e.offsetWidth) / 2 + 8, x = Math.min(innerWidth - w, Math.max(lim + w, scr.x)); if (!scr.on || Math.abs(x - scr.x) > 90 || phone && scr.y > innerHeight * .42) o = 0; else p.e.style.transform = `translate(${x.toFixed(1)}px,${scr.y.toFixed(1)}px) translate(-50%,${p.land ? '-50%' : '-100%'})`; }
        p.e.style.visibility = o ? 'visible' : 'hidden'; p.e.classList.toggle('on', p.land ? p.land === st.c || p.land === 'nld' : p.i === st.focus);
      }
    }
  };
  app.addEventListener('click', e => { if (e.target.closest('[data-close]')) { e.preventDefault(); close(); } });
  addEventListener('popstate', () => { /\/demo\/$/.test(location.pathname) ? open(false) : close(false); });
  addEventListener('keydown', e => {
    if (!st.on) return; if (e.key === 'Escape') { if (st.focus != null) { st.focus = null; mark(); } else close(); }
    if (e.key === 'Tab') { const f = [...app.querySelectorAll('a[href],button,select,input')].filter(x => x.offsetParent), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });
  return api;
}
