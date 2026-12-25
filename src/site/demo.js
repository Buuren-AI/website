/* De demo: de Handelsassistent als werkinstrument in dezelfde 3D-wereld.
   kies -> vaar -> plan (en vergelijk). De wereld volgt via world.demo.
   De keuzes staan in het adres (?c=mex&s=agri&d=out&v=plan), zodat een plan te delen is en de taalwissel ze meeneemt. */
import { COPY as C } from './copy.js';
import { DATA as D } from './data.js';
import { answer } from './answer.js';

const LANDS = Object.keys(C.countries), SECTS = Object.keys(D.SECTORS), SAIL = 6.5; // seconden varen
const ICON = {
  agri: 'M12 21V10M12 14c-4.5 0-7-2.5-7-7 4.5 0 7 2.5 7 7ZM12 11c0-4 2-6.5 7-7 0 4.5-2.5 7-7 7Z', energy: 'M13 3 5 14h6l-1 7 8-11h-6l1-7Z', industry: 'M3 20V9l6 4V9l6 4V4h5v16H3ZM8 17h1M12 17h1M16 17h1',
  trade: 'M3 7h18v11H3zM7 7v11M12 7v11M17 7v11', water: 'M12 3c4 5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 2-6 6-11Z', health: 'M9 4h6v5h5v6h-5v5H9v-5H4V9h5z', tech: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
  other: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM15.8 8.2l-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2Z',
  swap: 'M8 4v16m0 0-4-4m4 4 4-4M16 20V4m0 0-4 4m4-4 4 4'
};

const phone = () => innerWidth < 861 && innerWidth < innerHeight * 1.25;

export function makeDemo({ L, root, reduced, keep, toForm }) {
  const T = C.demo, t = a => a[L].replace(/€ /g, '€\u00a0'), app = document.getElementById('app'), work = app.querySelector('.work'), marks = document.getElementById('marks'), lg = app.querySelector('.lg'), lgBase = lg.getAttribute('href');
  const st = { on: false, c: 'mex', s: 'agri', dir: 'out', phase: 'kies', t: 0, focus: null, compare: false }, done = new Set(keep.get('stappen') || []);
  const el = (tag, cls, txt, on) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; if (on) { e.type = 'button'; e.onclick = on; } return e; };
  const icon = k => { const s = document.createElement('span'); s.className = 'ic'; s.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${ICON[k]}"/></svg>`; return s; };
  let world = null, pins = [], back = null, shown = null;
  const nl = t(C.nl), from = (d = st.dir) => d === 'out' ? nl : t(C.countries[st.c]), to = (d = st.dir) => d === 'out' ? t(C.countries[st.c]) : nl;
  const the = x => /^(Verenigde|United|Netherlands)/.test(x) ? t(['de ', 'the ']) + x : x;
  const sync = () => { if (!world) return; Object.assign(world.demo, { on: st.on, c: st.c, s: st.s, dir: st.dir === 'out' ? 1 : -1, phase: st.phase, t: st.t, focus: st.focus, compare: st.compare, shift: !phone() ? -(work.offsetWidth + 24) / 2 / innerWidth : 0 }); };

  /* ---- adres ---- */
  const query = () => `?c=${st.c}&s=${st.s}&d=${st.dir}${st.phase === 'kies' ? '' : st.compare ? '&v=vergelijk' : '&v=plan'}`;
  const read = () => { const q = new URLSearchParams(location.search), c = q.get('c'), s = q.get('s'), v = q.get('v'); if (LANDS.includes(c)) st.c = c; if (SECTS.includes(s)) st.s = s; if (q.has('d')) st.dir = q.get('d') === 'in' ? 'in' : 'out'; st.compare = v === 'vergelijk'; st.phase = v ? 'plan' : 'kies'; st.t = v ? 1 : 0; st.focus = null; };
  const relink = () => { lg.href = lgBase + query(); if (st.on) history.replaceState(history.state, '', location.pathname + query()); };

  const change = (o, focus) => { Object.assign(st, o); render(); if (focus) work.querySelector(focus)?.focus({ preventScroll: true }); };
  const views = {
    kies() {
      const group = (i, cls, items) => { const w = el('div', 'stap'), h = el('p', 'lab', null), g = el('div', cls); h.append(el('b', '', i + 1), document.createTextNode(t(T.steps[i]))); h.id = 'stap' + i; g.setAttribute('role', 'group'); g.setAttribute('aria-labelledby', h.id); g.append(...items); w.append(h, g); return w; };
      const opt = (key, txt, on, sel, cls = '') => { const b = el('button', cls, null, on); b.dataset.k = key; b.setAttribute('aria-pressed', sel); if (D.SECTORS[key]) b.append(icon(key)); b.append(el('span', '', txt)); return b; };
      const q = el('blockquote'); q.append(el('span', 'lab', t(T.q)), el('p', '', answer(L, st.c, st.s, st.dir).question));
      const foot = el('div', 'tools'); foot.append(el('button', 'btn big main go', t(T.go), sail));
      const way = d => { const b = opt(d, '', () => change({ dir: d }, `[data-k=${d}]`), st.dir === d), s = b.lastChild; s.append(from(d), el('i', 'arr'), to(d)); return b; };
      return [el('h2', '', t(T.h)),
        group(0, 'lands', LANDS.map(k => { const b = opt(k, t(C.countries[k]), () => change({ c: k }, `[data-k=${k}]`), st.c === k, k); b.onpointerenter = () => world && (world.hover = k); b.onpointerleave = () => world && (world.hover = null); return b; })),
        group(1, 'ways', ['out', 'in'].map(way)),
        group(2, 'secs', SECTS.map(k => opt(k, t(D.SECTORS[k]), () => change({ s: k }, `[data-k=${k}]`), st.s === k))), q, foot];
    },
    /* het plan verschijnt onderdeel voor onderdeel terwijl het schip vaart */
    plan() {
      const a = answer(L, st.c, st.s, st.dir), secs = el('div', 'stops'), rest = el('div', 'rest');
      [[...a.opp], [a.tariff[0], a.tariff[1], a.tariff[2], t(T.tarNote)], [...a.req, null, t(T.reqNote)], [t(T.choice), a.rec, null, a.choice], [t(T.local), a.local]].forEach(([h, p, tag, note], i) => {
        const x = el('section', i === 3 ? 'key' : ''), b = el('button', 'hd', null, () => { st.focus = st.focus === i ? null : i; mark(); }), bd = el('div', 'bd');
        b.append(el('i', '', i + 1), el('span', '', h)); if (tag) b.append(el('em', '', tag)); bd.append(el('p', '', p));
        if (i === 3) bd.append(el('p', 'why', `${t(C.advT)}: ${note}`)); else if (note) bd.append(el('p', 'nb', note)); x.append(b, bd); x.dataset.i = i; secs.append(x);
      });
      const chk = el('div', 'chk'), ul = el('ul'); chk.append(el('h3', '', t(T.check)), el('p', '', t(T.checkP)), ul);
      for (const x of [...T[st.dir === 'out' ? 'checkOut' : 'checkIn'], ...(st.c === 'mex' ? [T.checkMex] : st.c === 'usa' && st.dir === 'out' ? [T.checkUsa] : [])]) ul.append(el('li', '', t(x).replace('{c}', the(a.country))));
      const todo = el('div', 'todo'), h = el('h3', '', t(T.todo)), cnt = el('span', 'cnt'), steps = T[st.dir === 'out' ? 'stepsOut' : 'stepsIn'], key = i => [st.c, st.s, st.dir, i].join();
      const tally = () => { const n = steps.filter((_, i) => done.has(key(i))).length; cnt.textContent = t(T.done).replace('{n}', n).replace('{m}', steps.length); todo.style.setProperty('--n', n / steps.length); }; h.append(cnt); todo.append(h, el('div', 'pr'));
      steps.forEach((x, i) => { const l = el('label'), c = el('input'); c.type = 'checkbox'; c.checked = done.has(key(i)); c.onchange = () => { c.checked ? done.add(key(i)) : done.delete(key(i)); keep.set('stappen', [...done]); tally(); }; l.append(c, el('span', '', t(x))); todo.append(l); }); tally();
      const own = el('div', 'own'); own.append(el('h3', '', t(T.own)), el('p', '', t(st.s === 'other' ? T.ownO : T.ownP)), el('button', 'btn main', t(C.call), () => give(true)));
      rest.append(chk, todo, own, el('p', 'foot', t(T.foot)));
      return [head(), secs, rest, tools()];
    },
    vergelijk() {
      const g = el('div', 'cmp');
      for (const c of LANDS) {
        const a = answer(L, c, st.s, st.dir), x = el('article', `${c}${c === st.c ? ' cur' : ''}`); x.append(el('h3', '', a.country));
        for (const [h, p, w] of [a.opp, a.tariff, a.req]) { const d = el('div'), hh = el('b', '', h); if (w) hh.append(el('em', '', w)); d.append(hh, el('p', '', p)); x.append(d); }
        x.append(c === st.c ? el('span', 'now', t(T.now)) : el('button', 'btn line', `${t(st.dir === 'out' ? T.choose : T.chooseIn)} ${the(a.country)}`, () => { st.c = c; sail(); })); x.onpointerenter = () => world && (world.hover = c); x.onpointerleave = () => world && (world.hover = null); g.append(x);
      }
      return [el('button', 'bk', t(T.cmpBack), () => change({ compare: false })), el('h2', '', t(T.cmpH)), el('p', 'pq', `${t(D.SECTORS[st.s])}, ${t(C[st.dir]).toLowerCase().replace(/nederland|netherlands/, x => x[0].toUpperCase() + x.slice(1))}`), g, el('p', 'foot', t(T.foot))];
    }
  };
  const give = call => { const k = { c: st.c, s: st.s, dir: st.dir }; close(false); history.replaceState({}, '', root + '#aan-boord'); toForm(k, call); };
  function head() {
    const h = el('div', 'phead'), a = answer(L, st.c, st.s, st.dir), r = el('h2'), b = el('span', 'to'), sw = el('button', 'swap', null, () => { st.dir = st.dir === 'out' ? 'in' : 'out'; sail(); }); sw.append(icon('swap')); sw.setAttribute('aria-label', t(T.swap)); sw.title = t(T.swap);
    b.append(el('i', 'arr'), to()); r.append(el('span', '', from()), b); const meta = el('p', 'meta'); meta.append(el('b', '', t(T.sample)), ` ${t(T.date)}. ${t(T.honest)}${st.s === 'other' ? ' ' + t(T.broad) : ''}`);
    const acts = el('div', 'acts'), share = el('button', 'txtb', t(T.share), async () => { let ok = true; try { await navigator.clipboard.writeText(location.href); } catch { const i = el('textarea'); i.value = location.href; document.body.append(i); i.select(); ok = document.execCommand('copy'); i.remove(); } share.textContent = ok ? t(T.shared) : location.href; setTimeout(() => { share.textContent = t(T.share); }, ok ? 2200 : 9000); }); share.setAttribute('aria-live', 'polite');
    acts.append(el('button', 'txtb', t(T.compare), () => change({ compare: true, focus: null })), share, el('button', 'txtb', t(T.print), () => print()));
    h.append(el('p', 'lab', `${t(T.plan)}, ${a.sector.toLowerCase()}`), sw, r, el('p', 'pq', a.question), meta, acts); return h;
  }
  function tools() {
    const f = el('div', 'tools'); if (st.phase === 'vaar') { const p = el('p', 'busy', t(T.busy)); p.setAttribute('role', 'status'); f.append(p, el('button', 'btn line', t(T.skip), () => arrive(true)), el('i', 'vp')); }
    else f.append(el('button', 'btn line', t(T.fresh), () => change({ phase: 'kies', focus: null })), el('button', 'btn main', t(T.ownB), () => give())); return f;
  }
  function render() {
    const v = st.compare ? 'vergelijk' : st.phase === 'kies' ? 'kies' : 'plan', same = v === shown && v === 'kies'; app.dataset.v = v; shown = v; app.classList.toggle('vaart', st.phase === 'vaar'); work.classList.toggle('stil', same);
    const top = work.scrollTop, sl = work.querySelector('.secs')?.scrollLeft; work.replaceChildren(...views[v]()); work.scrollTop = same ? top : 0; if (sl) work.querySelector('.secs')?.scrollTo(sl, 0); mark(); reveal(); relink();
    const kans = pins.find(p => p.i === 0); if (kans) { kans.w = 0; kans.e.lastChild.textContent = t(st.dir === 'out' ? T.stops[0] : C.flow); }
    /* de titel van de pagina is ook de bestandsnaam van de pdf */
    document.title = v === 'kies' ? t(C.demoTitle) : `${t(T.planT).replace('{a}', the(from())).replace('{b}', the(to())).replace('{s}', t(D.SECTORS[st.s]).toLowerCase())} | Buuren.AI`;
  }
  function reveal() { const S = world?.STOPS || [0, 0, 0, 0, 0]; work.querySelectorAll('.stops section').forEach(x => x.classList.toggle('wacht', st.phase === 'vaar' && st.t < S[x.dataset.i] - .02)); app.style.setProperty('--t', st.t); }
  function mark() { work.querySelectorAll('.stops section').forEach(x => { x.classList.toggle('on', +x.dataset.i === st.focus); x.querySelector('button').setAttribute('aria-pressed', +x.dataset.i === st.focus); }); sync(); }
  function sail() { Object.assign(st, { phase: 'vaar', t: 0, focus: null, compare: false }); if (reduced || !world) st.phase = 'plan', st.t = 1; render(); work.focus({ preventScroll: true }); }
  /* aankomst: het plan staat er al, alleen de rest komt erbij */
  function arrive(focus) { st.phase = 'plan'; st.t = 1; app.classList.remove('vaart'); reveal(); work.querySelector('.tools')?.replaceWith(tools()); sync(); if (focus) work.focus({ preventScroll: true }); }

  function open(k, push = true) {
    if (!st.on) { st.on = true; back = document.activeElement; app.hidden = false; document.body.classList.add('demo'); if (push) { if (k) Object.assign(st, k); else Object.assign(st, { phase: 'kies', compare: false, focus: null }); history.pushState({ demo: 1 }, '', root + 'demo/'); } else read(); }
    if (k) sail(); else render(); work.focus({ preventScroll: true });
  }
  function close(push = true) {
    if (!st.on) return; st.on = false; app.hidden = true; shown = null; document.title = t(C.title); document.body.classList.remove('demo'); if (push) history.pushState({}, '', root); sync(); pins.forEach(p => { p.e.style.visibility = 'hidden'; }); if (world) world.hover = null; back?.focus?.({ preventScroll: true });
  }
  const api = {
    st, open, close, get on() { return st.on; }, get busy() { return st.on && st.phase === 'vaar'; },
    attach(w) {
      world = w; const lab = (cls, txt, on) => { const e = el('button', cls, txt, on); e.tabIndex = -1; marks.append(e); return e; };
      for (const c of LANDS) { const e = lab('dl ' + c, t(C.countries[c]), () => { st.c = c; st.phase === 'kies' ? render() : sail(); }); e.onpointerenter = () => { world.hover = c; }; e.onpointerleave = () => { world.hover = null; }; const [x, z] = w.places[c].label; pins.push({ e, land: c, pos: w.vec(x, 8, z + (phone() ? { can: -20, usa: 4, mex: 26 }[c] : 0)) }); }
      { const e = lab('dl home nl', nl); const [x, z] = w.places.home.label; pins.push({ e, land: 'nld', pos: w.vec(x, 8, z) }); }
      { const e = lab('dl home later', t(C.laterMap)); const [x, z] = w.places.later.label; pins.push({ e, land: 'later', pos: w.vec(x, 8, z) }); }
      T.stops.forEach((x, i) => { const e = lab('ds', null, () => { st.focus = st.focus === i ? null : i; mark(); work.querySelector(`[data-i="${i}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }); e.append(el('i', '', i + 1), el('span', '', t(x))); pins.push({ e, i, pos: w.vec(0, 0, 0) }); });
      if (st.on) render();
    },
    tick(dt) { if (!st.on || !world) return; if (st.phase === 'vaar') { st.t = Math.min(1, st.t + dt / SAIL); reveal(); if (st.t >= 1) arrive(); } sync(); },
    place(scr) {
      if (!st.on) return; const ph = phone(), lim = ph ? 0 : work.offsetWidth + 20, sheet = ph ? work.getBoundingClientRect().top - 22 : 1e4;
      for (const p of pins) {
        let o = 0; if (p.land) o = st.phase === 'kies' || st.compare && innerWidth - lim > 560 ? 1 : 0; else if (st.phase !== 'kies' && !st.compare) { world.piece(p.i, p.pos); p.pos.y = p.i === 4 ? 6 : 10.5 * (world.demo.ps || 1); o = st.phase === 'plan' || st.t >= world.STOPS[p.i] - .02 ? 1 : 0; }
        if (o) { world.project(p.pos, scr); const w = (p.w ||= p.e.offsetWidth) / 2 + 8, x = Math.min(innerWidth - w, Math.max(lim + w, scr.x)); if (!scr.on || Math.abs(x - scr.x) > 90 || scr.y > sheet) o = 0; else p.e.style.transform = `translate(${x.toFixed(1)}px,${scr.y.toFixed(1)}px) translate(-50%,${p.land ? '-50%' : '-100%'})`; }
        p.e.style.visibility = o ? 'visible' : 'hidden'; p.e.classList.toggle('on', p.land ? p.land === st.c || p.land === 'nld' : p.i === st.focus);
      }
    }
  };
  app.addEventListener('click', e => { if (e.target.closest('[data-close]')) { e.preventDefault(); close(); } });
  addEventListener('popstate', () => { const d = /\/demo\/$/.test(location.pathname); if (d && !st.on) open(null, false); else if (!d) close(false); });
  addEventListener('keydown', e => {
    if (!st.on) return; if (e.key === 'Escape') { if (st.focus != null) { st.focus = null; mark(); } else if (st.compare) change({ compare: false }); else close(); }
    if (e.key === 'Tab') { const f = [...app.querySelectorAll('a[href],button,select,input')].filter(x => x.offsetParent), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });
  return api;
}
