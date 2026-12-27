/* De demo, in dezelfde 3D-wereld. Je stelt zelf een scan samen (eigen.js): maak -> denk -> uitslag, met het oordeel per land op de kaart.
   Van daaruit, of vanuit een voorbeeld, ga je naar het koersplan van de Handelsassistent: vaar -> plan (en vergelijk). De voorbeeldscan (scan.js) is een apart scherm.
   De keuzes staan in het adres (?c=mex&s=agri&d=out&v=plan), zodat een plan te delen is en de taalwissel ze meeneemt. Wat iemand zelf typt, blijft in de browser. */
import { COPY as C, LANGS } from './copy.js';
import { DATA as D } from './data.js';
import { answer } from './answer.js';
import { LANDS, SECTS, icon as ico } from './choose.js';
import { GOALS, PROEF, SECONDS, denk, maak, uitkomst, uitslag } from './eigen.js';
import { PLANS } from './plans.js';
import { SCAN, scan, verdictOf } from './scan.js';

const SAIL = 6.5, KAART = /maak|denk|uitslag|scan/; // seconden varen; schermen met de hele kaart in beeld
const phone = () => innerWidth < 861 && innerWidth < innerHeight * 1.25;

export function makeDemo({ L, root, reduced, keep, toForm, leave }) {
  const T = C.demo, t = a => a[L].replace(/€ /g, '€\u00a0'), app = document.getElementById('app'), work = app.querySelector('.work'), marks = document.getElementById('marks'), lgs = [...app.querySelectorAll('.lg')].map(a => [a, a.getAttribute('href')]), H = document.body.classList.contains('demo') ? 'h1' : 'h2'; // op /demo/ zelf is dit de hoofdkop
  const st = { on: false, c: LANGS[L].start[0], s: LANGS[L].start[1], dir: LANGS[L].dir, phase: 'maak', t: 0, focus: null, compare: false, res: false }, done = new Set(keep.get('stappen') || []);
  const el = (tag, cls, txt, on) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; if (on) { e.type = 'button'; e.onclick = on; } return e; };
  const parse = html => { const x = document.createElement('template'); x.innerHTML = html; return [...x.content.children]; };
  /* de eigen scan staat los van het plan dat je bekijkt, zodat je er vanuit elk voorbeeld naar terug kunt */
  const me = { cs: [...LANDS], c: st.c, s: st.s, dir: st.dir, goal: GOALS[0], txt: '', ...keep.get('scan') }, sel = () => me.dir === 'out' ? me.cs : [me.c], own = () => ({ ...me, cs: sel() }), save = () => keep.set('scan', { txt: me.txt, goal: me.goal });
  let world = null, pins = [], back = null, shown = null;
  const nl = t(C.nl), from = (d = st.dir) => d === 'out' ? nl : t(C.countries[st.c]), to = (d = st.dir) => d === 'out' ? t(C.countries[st.c]) : nl;
  const the = x => /^(Verenigde|United|Netherlands)/.test(x) ? t(['de ', 'the ', '']) + x : x, low = x => x[0].toLowerCase() + x.slice(1); // midden in een zin
  const sync = () => {
    if (!world) return; const S = st.phase === 'scan', K = KAART.test(st.phase), o = S ? { c: 'mex', s: 'industry', dir: 'out' } : K ? { c: sel()[0], s: me.s, dir: me.dir } : st;
    Object.assign(world.demo, { on: st.on, c: o.c, s: o.s, dir: o.dir === 'out' ? 1 : -1, phase: K ? 'kies' : st.phase, t: st.t, focus: st.focus, compare: st.compare, shift: !phone() ? -(work.offsetWidth + 24) / 2 / innerWidth : 0 });
  };

  const plan = () => PLANS[`${st.c}-${st.s}-${st.dir}`]; // voor zes keuzes staat er een uitgewerkt plan met bronnen

  /* ---- adres ---- */
  const mine = () => `?c=${sel()}&s=${me.s}&d=${me.dir}&g=${me.goal}`, leeg = mine();
  const query = () => st.phase === 'scan' ? '?v=voorbeeld' : st.phase === 'maak' ? (mine() === leeg ? '' : mine()) : /denk|uitslag/.test(st.phase) ? mine() + '&v=scan' : `?c=${st.c}&s=${st.s}&d=${st.dir}&v=${st.compare ? 'vergelijk' : 'plan'}`;
  const read = () => {
    const q = new URLSearchParams(location.search), c = (q.get('c') || '').split(',').filter(x => LANDS.includes(x)), v = q.get('v'), o = {};
    if (c.length) { o.c = c[0]; me.cs = LANDS.filter(x => c.includes(x)); } if (SECTS.includes(q.get('s'))) o.s = q.get('s'); if (q.has('d')) o.dir = q.get('d') === 'in' ? 'in' : 'out'; if (GOALS.includes(q.get('g'))) me.goal = q.get('g');
    Object.assign(me, o); Object.assign(st, o, { compare: v === 'vergelijk', phase: { voorbeeld: 'scan', scan: 'uitslag', plan: 'plan', vergelijk: 'plan' }[v] || 'maak', t: v ? 1 : 0, focus: null });
  };
  const relink = () => { for (const [a, base] of lgs) a.href = base + query(); if (st.on) history.replaceState(history.state, '', location.pathname + query()); };

  const stap = () => { if (st.on) history.pushState({ demo: 1 }, '', location.href); }; // zo gaat de terugknop van de browser één scherm terug
  const change = (o, focus) => { Object.assign(st, o); render(); if (focus) work.querySelector(focus)?.focus({ preventScroll: true }); };
  const views = {
    scan() {
      const out = parse(scan(L, H)), q = x => out.flatMap(e => [...e.matches(x) ? [e] : [], ...e.querySelectorAll(x)]);
      for (const x of q('[data-land]')) { x.onpointerenter = () => world && (world.hover = x.dataset.land); x.onpointerleave = () => world && (world.hover = null); }
      for (const a of q('[data-int]')) a.onclick = e => { e.preventDefault(); give(a.dataset.int); }; return out;
    },
    maak() {
      const out = parse(maak(L, own(), H)), q = x => out.flatMap(e => [...e.matches(x) ? [e] : [], ...e.querySelectorAll(x)]);
      for (const b of q('[data-k]')) { const k = b.dataset.k; b.onclick = () => choose(k); if (LANDS.includes(k)) { b.onpointerenter = () => world && (world.hover = k); b.onpointerleave = () => world && (world.hover = null); } }
      const x = q('textarea')[0]; x.value = me.txt; x.oninput = () => { me.txt = x.value; save(); };
      q('[data-naar]')[0].onclick = examples; q('.go')[0].onclick = start; return out;
    },
    denk() { const out = parse(denk(L, own(), H)); out.at(-1).querySelector('.slaover').onclick = () => verdict(); return said(out); },
    uitslag() {
      const out = parse(uitslag(L, own(), H)), q = x => out.flatMap(e => [...e.querySelectorAll(x)]);
      for (const x of q('[data-land]')) { x.onpointerenter = () => world && (world.hover = x.dataset.land); x.onpointerleave = () => world && (world.hover = null); }
      q('.pas')[0].onclick = () => { stap(); change({ phase: 'maak' }); }; q('.pdf')[0].onclick = () => print();
      for (const a of q('[data-int]')) a.onclick = e => { e.preventDefault(); give(a.dataset.int); }; return said(out);
    },
    /* het plan verschijnt onderdeel voor onderdeel terwijl het schip vaart */
    plan() {
      const a = answer(L, st.c, st.s, st.dir), u = plan(), secs = el('div', 'stops'), rest = el('div', 'rest'), p = (x, cls = '') => el('p', cls, x);
      const src = l => { if (!l?.length) return ''; const e = p(`${t(l.length > 1 ? T.srcs : T.src)}: `, 'bron'); l.forEach((x, i) => { const k = el('a', '', t(x.naam)); k.href = x.url; k.target = '_blank'; k.rel = 'noopener'; e.append(i ? ', ' : '', k); }); return e; };
      const step = x => x.tekst || x, part = x => [p(t(x.tekst)), src(x.bronnen)], rule = x => { const e = p(` ${t(x.tekst)}`); e.prepend(el('b', '', t(x.kop).replace(/\.?$/, '.'))); return [e, src(x.bronnen)]; };
      /* vijf haltes: kop, label, inhoud */
      const S = u ? [[t(C.opp), '', ...part(u.kans)], [a.tariff[0], '', ...part(u.tarief)], [a.req[0], '', ...u.eisen.flatMap(rule)], [t(T.choice), t(T.verdict[u.oordeel]), p(t(u.oordeelTekst)), p(`${t(T.risk)}: ${t(u.risico.tekst)}`, 'why'), src(u.risico.bronnen)], [t(T.local), '', p(a.local)]]
        : [[a.opp[0], '', p(a.opp[1])], [a.tariff[0], a.tariff[2], p(a.tariff[1]), p(t(T.tarNote), 'nb')], [a.req[0], '', p(a.req[1]), p(t(T.reqNote), 'nb')], [t(T.choice), '', p(a.rec), p(`${t(C.advT)}: ${a.choice}`, 'why')], [t(T.local), '', p(a.local)]];
      S.forEach(([h, tag, ...body], i) => {
        const x = el('section', i === 3 ? 'key' : ''), b = el('button', 'hd', null, () => { st.focus = st.focus === i ? null : i; mark(); }), bd = el('div', 'bd');
        b.append(el('i', '', i + 1), el('span', '', h)); if (tag) b.append(el('em', '', tag)); bd.append(...body.filter(Boolean)); x.append(b, bd); x.dataset.i = i; secs.append(x);
      });
      const chk = el('div', 'chk'), ul = el('ul'); chk.append(el('h3', '', t(T.check)), el('p', '', t(T.checkP)), ul);
      for (const x of [...T[st.dir === 'out' ? 'checkOut' : 'checkIn'], ...(st.c === 'mex' ? [T.checkMex] : st.c === 'usa' && st.dir === 'out' ? [T.checkUsa] : [])]) ul.append(el('li', '', t(x).replace('{c}', the(a.country))));
      const todo = el('div', 'todo'), h = el('h3', '', t(T.todo)), cnt = el('span', 'cnt'), steps = u ? u.stappen : T[st.dir === 'out' ? 'stepsOut' : 'stepsIn'], key = i => [st.c, st.s, st.dir, i].join();
      const tally = () => { const n = steps.filter((_, i) => done.has(key(i))).length; cnt.textContent = t(T.done).replace('{n}', n).replace('{m}', steps.length); todo.style.setProperty('--n', n / steps.length); }; h.append(cnt); todo.append(h, el('div', 'pr'));
      steps.forEach((x, i) => { const l = el('label'), c = el('input'); c.type = 'checkbox'; c.checked = done.has(key(i)); c.onchange = () => { c.checked ? done.add(key(i)) : done.delete(key(i)); keep.set('stappen', [...done]); tally(); }; l.append(c, el('span', '', t(step(x)))); todo.append(l); if (x.bronnen?.length) todo.append(src(x.bronnen)); }); tally();
      const box = el('div', 'own'); box.append(el('h3', '', t(st.res ? T.next : T.own)), el('p', '', t(st.res ? T.nextP : st.s === 'other' ? T.ownO : T.ownP)));
      rest.append(chk, todo, box, el('p', 'foot', t(u ? T.deepFoot : T.foot)));
      return [head(), secs, rest, tools()];
    },
    vergelijk() {
      const g = el('div', 'cmp');
      for (const c of LANDS) {
        const a = answer(L, c, st.s, st.dir), x = el('article', `${c}${c === st.c ? ' cur' : ''}`); x.append(el('h3', '', a.country));
        for (const [h, p, w] of [a.opp, a.tariff, a.req]) { const d = el('div'), hh = el('b', '', h); if (w) hh.append(el('em', '', w)); d.append(hh, el('p', '', p)); x.append(d); }
        x.append(c === st.c ? el('span', 'now', t(T.now)) : el('button', 'btn line', `${t(st.dir === 'out' ? T.choose : T.chooseIn)} ${the(a.country)}`, () => { st.c = c; sail(); })); x.onpointerenter = () => world && (world.hover = c); x.onpointerleave = () => world && (world.hover = null); g.append(x);
      }
      return [el('button', 'bk', t(T.cmpBack), () => change({ compare: false })), el(H, '', t(T.cmpH)), el('p', 'pq', `${t(D.SECTORS[st.s])}, ${low(t(C[st.dir]))}`), g, el('p', 'foot', t(T.foot))];
    }
  };
  /* wat de bezoeker zelf typte, komt als tekst in de pagina en nooit als html */
  function said(out) { const p = out[0].querySelector('.vraagje'), txt = me.txt.trim(); p.textContent = txt || t(T.noText); p.classList.toggle('leeg', !txt); return out; }
  function choose(k) {
    if (LANDS.includes(k)) { if (me.dir === 'in') me.c = k; else { const cs = LANDS.filter(x => me.cs.includes(x) !== (x === k)); if (cs.length) me.cs = cs; me.c = me.cs[0]; } } // er blijft altijd één land over
    else if (SECTS.includes(k)) me.s = k; else if (GOALS.includes(k)) { me.goal = k; save(); } else me.dir = k;
    change({}, `[data-k=${k}]`);
  }
  function examples() { const h = work.querySelector('#voorbeelden'); h.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' }); h.querySelector('h3').focus({ preventScroll: true }); }
  /* de scan loopt: elke stap wordt afgevinkt en het oordeel verschijnt per land op de kaart */
  function start() { stap(); Object.assign(st, { phase: 'denk', t: 0 }); if (reduced || !world) st.phase = 'uitslag', st.t = 1; render(); work.focus({ preventScroll: true }); }
  function verdict() { Object.assign(st, { phase: 'uitslag', t: 1 }); if (world) world.hover = null; render(); work.focus({ preventScroll: true }); }
  function think() { const li = [...work.querySelectorAll('.denk li')], at = st.t * li.length; li.forEach((x, i) => { x.className = i < Math.floor(at) ? 'klaar' : i === Math.floor(at) ? 'nu' : ''; }); app.style.setProperty('--t', st.t); label(); }
  /* oordeel onder de naam op de kaart. Tijdens het onderzoek komt het er per land bij */
  function label() {
    const u = /denk|uitslag/.test(st.phase) ? uitkomst(L, own()).landen : [], shown = Math.floor((st.t - .55) / .12);
    for (const p of pins) { const em = p.land && p.e.querySelector('em'); if (!em) continue; const i = u.findIndex(x => (me.dir === 'out' ? x.c : 'nld') === p.land), x = st.phase === 'scan' && p.land !== 'nld' ? verdictOf(L, p.land) : i >= 0 && (st.phase === 'uitslag' || i <= shown) ? t(C.oord[u[i].oordeel]) : ''; if (em.textContent !== x) { em.textContent = x; p.e.classList.toggle('met', !!x); p.w = 0; } }
  }
  /* naar het formulier: je eigen scan of het koersplan gaat mee, de voorbeeldscan niet, want die gaat over een ander bedrijf */
  const give = (int = 'call') => { const k = st.phase === 'scan' ? null : KAART.test(st.phase) ? own() : { c: st.c, s: st.s, dir: st.dir }; close(false); history.replaceState({}, '', root + '#aan-boord'); toForm(k, int); };
  function head() {
    const h = el('div', 'phead'), a = answer(L, st.c, st.s, st.dir), u = plan(), r = el(H), b = el('span', 'to'), sw = el('button', 'swap', null, () => { st.dir = st.dir === 'out' ? 'in' : 'out'; sail(); }); sw.append(...parse(ico('swap'))); sw.setAttribute('aria-label', t(T.swap)); sw.title = t(T.swap);
    b.append(el('i', 'arr'), to()); r.append(el('span', '', from()), b); const meta = el('p', 'meta'); meta.append(el('b', '', t(u ? T.deep : T.sample)), ` ${t(u ? T.deepNote : T.date)}${!u && st.s === 'other' ? ' ' + t(T.broad) : ''}`);
    const q = u ? t(u.vraag) : st.res ? me.txt.trim() : a.question; // vanuit je eigen scan staat je eigen vraag erboven
    const acts = el('div', 'acts'), share = el('button', 'txtb', t(T.share), async () => { let ok = true; try { await navigator.clipboard.writeText(location.href); } catch { const i = el('textarea'); i.value = location.href; document.body.append(i); i.select(); ok = document.execCommand('copy'); i.remove(); } share.textContent = ok ? t(T.shared) : location.href; setTimeout(() => { share.textContent = t(T.share); }, ok ? 2200 : 9000); }); share.setAttribute('aria-live', 'polite');
    acts.append(el('button', 'txtb', t(T.compare), () => change({ compare: true, focus: null })), share, el('button', 'txtb', t(T.print), () => print()));
    h.append(el('p', 'lab', u ? t(u.titel) : `${t(T.plan)}, ${low(a.sector)}`), sw, r, ...(q ? [el('p', 'pq', q)] : []), meta, acts); return h;
  }
  function tools() {
    const f = el('div', 'tools'); if (st.phase === 'vaar') { const p = el('p', 'busy', t(T.busy)); p.setAttribute('role', 'status'); f.append(p, el('button', 'btn line', t(T.skip), () => arrive(true)), el('i', 'vp')); }
    else if (st.res) f.append(el('button', 'btn line terug', t(T.back), () => { stap(); verdict(); }), el('button', 'btn main vraag', t(T.ownB), () => give()));
    else f.append(el('button', 'btn line vraag', t(T.ownB), () => give()), el('button', 'btn main zelf', t(T.h), () => { stap(); change({ phase: 'maak', focus: null }); })); return f;
  }
  function render() {
    const v = st.compare ? 'vergelijk' : KAART.test(st.phase) ? st.phase : 'plan', same = v === shown && v === 'maak'; app.dataset.v = marks.dataset.v = v; app.querySelector('.bar b').textContent = t(KAART.test(v) ? T.scan : T.name);
    app.querySelector('.tag').textContent = /denk|uitslag/.test(v) || v === 'plan' && !plan() ? t(PROEF.tag) : v === 'scan' || v === 'plan' ? t(T.tag) : ''; shown = v; app.classList.toggle('vaart', st.phase === 'vaar'); work.classList.toggle('stil', same);
    const top = work.scrollTop, sl = work.querySelector('.secs')?.scrollLeft; work.replaceChildren(...views[v]()); work.scrollTop = same ? top : 0; if (sl) work.querySelector('.secs')?.scrollTo(sl, 0); mark(); reveal(); relink(); label(); if (v === 'denk') think();
    pins.forEach(p => { if (p.land) p.w = 0; }); const kans = pins.find(p => p.i === 0); if (kans) { kans.w = 0; kans.e.lastChild.textContent = t(st.dir === 'out' || plan() ? T.stops[0] : C.flow); }
    /* de titel van de pagina is ook de bestandsnaam van de pdf */
    document.title = v === 'maak' ? t(C.demoTitle) : KAART.test(v) ? `${t(v === 'scan' ? SCAN.lab : T.mine)} | Buuren.AI` : `${t(T.planT).replace('{a}', the(from())).replace('{b}', the(to())).replace('{s}', low(t(D.SECTORS[st.s])))} | Buuren.AI`;
  }
  function reveal() { const S = world?.STOPS || [0, 0, 0, 0, 0]; work.querySelectorAll('.stops section').forEach(x => x.classList.toggle('wacht', st.phase === 'vaar' && st.t < S[x.dataset.i] - .02)); app.style.setProperty('--t', st.t); }
  function mark() { work.querySelectorAll('.stops section').forEach(x => { x.classList.toggle('on', +x.dataset.i === st.focus); x.querySelector('button').setAttribute('aria-pressed', +x.dataset.i === st.focus); }); sync(); }
  function sail() { Object.assign(st, { phase: 'vaar', t: 0, focus: null, compare: false }); if (reduced || !world) st.phase = 'plan', st.t = 1; render(); work.focus({ preventScroll: true }); }
  /* aankomst: het plan staat er al, alleen de rest komt erbij */
  function arrive(focus) { st.phase = 'plan'; st.t = 1; app.classList.remove('vaart'); reveal(); work.querySelector('.tools')?.replaceWith(tools()); sync(); if (focus) work.focus({ preventScroll: true }); }

  function open(k, push = true) {
    if (!st.on) { st.on = true; back = document.activeElement; app.hidden = false; document.body.classList.add('demo'); if (push) history.pushState({ demo: 1 }, '', root + 'demo/'); }
    else if (push) stap();
    /* k: een uitgewerkt of algemeen plan, een ander scherm, of keuzes voor je eigen scan; zonder k begin je bij je eigen scan */
    if (push) { const res = st.phase === 'uitslag'; Object.assign(st, { phase: 'maak', compare: false, focus: null, res }, k?.c ? k : { phase: k?.phase || 'maak' }); if (k?.zelf) Object.assign(me, k.zelf, { cs: [k.zelf.c] }); me.txt = keep.get('scan')?.txt ?? me.txt; } else read();
    if (k?.c) sail(); else render(); work.focus({ preventScroll: true }); if (k?.naar) examples();
  }
  function close(push = true) {
    if (!st.on) return; leave(); st.on = false; app.hidden = true; shown = null; document.title = t(C.title); document.body.classList.remove('demo'); if (push) history.pushState({}, '', root); sync(); pins.forEach(p => { p.e.style.visibility = 'hidden'; }); if (world) world.hover = null; back?.focus?.({ preventScroll: true });
  }
  const api = {
    st, open, close, get on() { return st.on; }, get busy() { return st.on && /vaar|denk/.test(st.phase); },
    attach(w) {
      world = w; const lab = (cls, txt, on) => { const e = el('button', cls, txt, on); e.tabIndex = -1; marks.append(e); return e; };
      for (const c of LANDS) { const e = lab('dl ' + c, t(C.countries[c]), () => { if (st.phase === 'maak') return choose(c); if (KAART.test(st.phase)) return work.querySelector(`[data-land=${c}]`)?.scrollIntoView({ block: 'center', behavior: reduced ? 'instant' : 'smooth' }); st.c = c; sail(); }); e.append(el('em')); e.onpointerenter = () => { world.hover = c; }; e.onpointerleave = () => { world.hover = null; }; const [x, z] = w.places[c].label; pins.push({ e, land: c, pos: w.vec(x, 8, z + (phone() ? { can: -20, usa: 4, mex: 26 }[c] : 0)) }); }
      { const e = lab('dl home nl', nl); e.append(el('em')); const [x, z] = w.places.home.label; pins.push({ e, land: 'nld', pos: w.vec(x, 8, z) }); }
      T.stops.forEach((x, i) => { const e = lab('ds', null, () => { st.focus = st.focus === i ? null : i; mark(); work.querySelector(`[data-i="${i}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }); e.append(el('i', '', i + 1), el('span', '', t(x))); pins.push({ e, i, pos: w.vec(0, 0, 0) }); });
      if (st.on) render();
    },
    tick(dt) { if (!st.on || !world) return; if (st.phase === 'denk') { st.t = Math.min(1, st.t + dt / SECONDS); st.t >= 1 ? verdict() : think(); } if (st.phase === 'vaar') { st.t = Math.min(1, st.t + dt / SAIL); reveal(); if (st.t >= 1) arrive(); } sync(); },
    place(scr) {
      if (!st.on) return; const ph = phone(), lim = ph ? 0 : work.offsetWidth + 20, sheet = ph ? work.getBoundingClientRect().top - 22 : 1e4;
      for (const p of pins) {
        let o = 0; if (p.land) o = KAART.test(st.phase) || st.compare && innerWidth - lim > 560 ? 1 : 0; else if (!KAART.test(st.phase) && !st.compare) { world.piece(p.i, p.pos); p.pos.y = p.i === 4 ? 6 : 10.5 * (world.demo.ps || 1); o = st.phase === 'plan' || st.t >= world.STOPS[p.i] - .02 ? 1 : 0; }
        if (o) { world.project(p.pos, scr); const w = (p.w ||= p.e.offsetWidth) / 2 + 8, x = Math.min(innerWidth - w, Math.max(lim + w, scr.x)); if (!scr.on || Math.abs(x - scr.x) > 90 || scr.y > sheet) o = 0; else p.e.style.transform = `translate(${x.toFixed(1)}px,${scr.y.toFixed(1)}px) translate(-50%,${p.land ? '-50%' : '-100%'})`; }
        p.e.style.visibility = o ? 'visible' : 'hidden'; p.e.classList.toggle('on', p.land ? p.land === 'nld' || (st.phase === 'scan' ? p.land === 'mex' : KAART.test(st.phase) ? sel().includes(p.land) : p.land === st.c) : p.i === st.focus);
      }
    }
  };
  app.addEventListener('click', e => { if (e.target.closest('[data-close]')) { e.preventDefault(); close(); } });
  addEventListener('popstate', () => { const d = /\/demo\/$/.test(location.pathname); if (d) open(null, false); else close(false); });
  addEventListener('keydown', e => {
    if (!st.on) return; if (e.key === 'Escape') { if (st.focus != null) { st.focus = null; mark(); } else if (st.compare) change({ compare: false }); else close(); }
    if (e.key === 'Tab') { const f = [...app.querySelectorAll('a[href],button,select,input')].filter(x => x.offsetParent), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });
  return api;
}
