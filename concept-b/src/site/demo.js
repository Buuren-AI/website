/* Het prototype van de Kansenscan. Er is geen AI gekoppeld: score() is een vast rekenmodel en de teksten zijn vooraf geschreven.
   Wie de AI koppelt, vervangt result() en haalt het label T.tag weg. */
import { LANDS, SECTORS, score } from '../world/model.js';
const ISO = { can: '124', usa: '840', mex: '484' };
export function demo(root, J, { show, go, profile, setProfile, keep, world }) {
  const { T, U, S, P: PLANS } = J, desk = root.querySelector('.desk'), gate = root.querySelector('.gate'), $ = s => desk.querySelector(s), $$ = s => [...desk.querySelectorAll(s)];
  const src = ({ naam, url }) => `<a class="src" href="${url.replace(/&/g, '&amp;')}" target="_blank" rel="noopener">${U.source}: ${naam}</a>`, srcs = a => a?.length ? `<p class="srcs">${a.map(src).join('')}</p>` : '';
  const seg = (name, label, opts, on) => `<fieldset class="seg"><legend>${label}</legend><div>${opts.map(([k, x]) => `<label><input type="radio" name="${name}" value="${k}"${k === String(on) ? ' checked' : ''}><span>${x}</span></label>`).join('')}</div></fieldset>`;
  const nums = a => a.map((x, i) => [String(i), x]), tabs = on => `<div class="tabs"><button type="button" data-v="make" aria-pressed="${on === 0}">${T.mk}</button><button type="button" data-v="ex" aria-pressed="${on === 1}">${T.exT}</button></div>`;
  const LANDNAME = J.landen, VERD = J.verdict; let want;
  function make() {
    const p = profile();
    desk.innerHTML = `${tabs(0)}<h1 tabindex="-1">${T.h}</h1><p>${T.live}</p><form class="mk"><label class="q"><span>${T.q}</span><textarea name="q" rows="2" maxlength="500"></textarea><small>${T.qN}</small></label>
      ${seg('dir', U.dir, [['out', U.out], ['in', U.in]], p.dir)}<div class="from"${p.dir === 'in' ? '' : ' hidden'}>${seg('from', U.from, LANDS.map(c => [c, LANDNAME[c]]), p.from)}</div>
      <label class="sel"><span>${U.sector}</span><select name="sector">${SECTORS.map(s => `<option value="${s}"${s === p.sector ? ' selected' : ''}>${J.sectors[s]}</option>`).join('')}</select></label>
      ${seg('size', U.size, nums(U.sizes), p.size)}${seg('budget', U.budget, nums(U.budgets), p.budget)}${seg('exp', U.exp, nums(U.exps), p.exp)}${seg('risk', U.risk, nums(U.risks), p.risk)}<button class="btn" type="submit"><span>${T.run}</span></button></form>`;
    const f = $('form'); f.q.value = keep.get('vraag') || ''; f.q.oninput = () => keep.set('vraag', f.q.value);
    f.onchange = e => { if (e.target.name === 'q') return; const v = n => f.elements[n].value; setProfile({ dir: v('dir'), from: v('from'), sector: v('sector'), size: +v('size'), budget: +v('budget'), exp: +v('exp'), risk: +v('risk') }); $('.from').hidden = v('dir') !== 'in'; show('relief', profile()); };
    f.onsubmit = e => { e.preventDefault(); keep.set('vraag', f.q.value.trim()); open('result'); };
    show('relief', profile());
  }
  const bars = r => `<details class="why"><summary>${T.why}</summary><dl>${r.parts.map(([k, v, w]) => `<div><dt>${U.factor[k]}</dt><dd><i style="--v:${v / 10}"></i><b>${Math.round(v * 10) / 10}</b><small>${T.w} ${w}</small></dd></div>`).join('')}</dl></details>`;
  function result() {
    const p = profile(), inn = p.dir === 'in', cs = (inn ? [p.from] : [...LANDS]).map(c => ({ c, ...score(p, c) })).sort((a, b) => b.total - a.total), ask = keep.get('vraag'), best = cs[0];
    desk.innerHTML = `<h1 tabindex="-1">${T.rH}</h1><p class="flag"><i></i>${T.tag}</p><blockquote class="asked" hidden></blockquote><p class="chips"><span>${J.sectors[p.sector]}</span><span>${inn ? U.in : U.out}</span><span>${U.sizes[p.size]}</span><span>${U.budgets[p.budget]}</span><span>${U.risks[p.risk]}</span></p>
      <button type="button" class="txt" data-v="make">${T.edit}</button>
      ${cs.map((r, i) => { const n = ISO[r.c]; return `<article class="res" data-v="${r.verdict}"><header><h2>${inn ? LANDNAME.nld : LANDNAME[r.c]}</h2><span class="vd">${VERD[r.verdict]}</span><span class="nr">${r.total}</span></header><details${i ? '' : ' open'}><summary>${T.opp}</summary><p>${inn ? J.flow[n] : J.opp[n][p.sector]}</p><h3>${T.tar}</h3><p>${J.agr[n][p.dir]}</p><h3>${T.req}</h3><p>${inn ? J.reqIn[p.sector] : J.reqOut[n][p.sector]}</p><h3>${T.loc}</h3><p>${inn ? J.localNL : J.local[n]}</p></details>${bars(r)}</article>`; }).join('')}
      <section class="step1"><h2>${T.first}</h2><p>${J.rec[p.sector][inn ? 1 : 0]}</p></section><div class="acts"><button type="button" class="btn" data-send><span>${T.send}</span></button></div><p class="small">${T.foot}</p>`;
    if (ask) { const b = $('.asked'); b.hidden = false; b.textContent = ask; }
    $('[data-send]').onclick = () => { keep.set('scan', [J.sectors[p.sector], inn ? `${U.in} (${LANDNAME[p.from]})` : U.out, U.sizes[p.size], U.budgets[p.budget], U.exps[p.exp], U.risks[p.risk], ...cs.map(r => `${inn ? LANDNAME.nld : LANDNAME[r.c]}: ${VERD[r.verdict]}`)].join(', ')); go(J.contact + '?i=scan'); };
    show('relief', p); world()?.ring(0, 0, 6, 60, 2.6);
  }
  const examples = () => { desk.innerHTML = `${tabs(1)}<h1 tabindex="-1">${T.exT}</h1><p>${T.exP}</p><button type="button" class="exb big" data-v="scan"><small>${T.exS}</small><b>${S.kort}</b><span>${S.h}</span></button><h2>${T.exPl}</h2><div class="exs">${Object.keys(PLANS).map(k => `<button type="button" class="exb" data-v="${k}"><b>${PLANS[k].titel}</b><span>${T.plan.v[PLANS[k].oordeel]}</span></button>`).join('')}</div>`; show('relief', { ...profile(), dir: 'out', sector: 'industry', size: 1, budget: 1, exp: 1, risk: 1 }); };
  const scan = () => {
    desk.innerHTML = `<button type="button" class="txt" data-v="ex">${T.all}</button><h1 tabindex="-1">${S.h}</h1><p class="small">${S.eerlijk}</p><blockquote class="asked">${S.vraag}</blockquote><p>${S.bedrijf}</p>
      ${S.landen.map(x => `<article class="res" data-v="${x.oordeel}"><header><h2>${LANDNAME[x.c]}</h2><span class="vd">${VERD[x.oordeel]}</span></header><p><b>${x.kern}</b></p><ul>${x.punten.map(y => `<li>${y}</li>`).join('')}</ul><p class="small">${x.zeker}</p>${srcs(x.bronnen.map(b => ({ naam: J.src[b]?.[0] || b, url: J.src[b]?.[1] || '#' })))}</article>`).join('')}
      <section class="step1"><h2>${S.stapH}</h2><p>${S.stap}</p><p>${S.grens}</p></section><h2>${S.dosH}</h2><p>${S.dosP}</p><dl class="rows">${S.dossier.map(([a, b, c, d]) => `<div><dt>${a}<small>${b}</small></dt><dd>${S.als} ${c}. ${S.kijk}: ${d}.</dd></div>`).join('')}</dl>
      <h2>${S.gatH}</h2><ul class="list">${S.gat.map(x => `<li>${x}</li>`).join('')}</ul><div class="acts"><button type="button" class="btn" data-v="make"><span>${T.mk}</span></button></div><p class="small">${S.voet}</p>`;
    show('relief', { ...profile(), dir: 'out', sector: 'industry', size: 1, budget: 1, exp: 1, risk: 1 });
  };
  const plan = k => {
    const x = PLANS[k], [c, s, d] = k.split('-'), W = T.plan, bit = (h, y) => `<h3>${h}</h3><p>${y.tekst}</p>${srcs(y.bronnen)}`;
    desk.innerHTML = `<button type="button" class="txt" data-v="ex">${T.all}</button><h1 tabindex="-1">${x.titel}</h1><p class="small">${W.date}</p><blockquote class="asked">${x.vraag}</blockquote><article class="res" data-v="${x.oordeel === 'doen' ? 0 : 1}"><header><h2>${W.v[x.oordeel]}</h2></header><p><b>${x.oordeelTekst}</b></p></article>${bit(W.opp, x.kans)}${bit(W.tar, x.tarief)}${x.eisen.map(e => bit(e.kop, e)).join('')}${bit(W.risk, x.risico)}<h3>${W.steps}</h3><ol class="todo">${x.stappen.map(y => `<li>${y.tekst}${srcs(y.bronnen)}</li>`).join('')}</ol><div class="acts"><button type="button" class="btn" data-v="make"><span>${T.mk}</span></button></div><p class="small">${T.foot}</p>`;
    show('relief', { ...profile(), dir: d, from: c, sector: s, size: 1, budget: 1, exp: 1, risk: 1 });
  };
  const VIEWS = { make, result, ex: examples, scan };
  function open(v, push = true) {
    gate.hidden = true; desk.hidden = false; root.classList.add('in'); keep.set('binnen', 1); const own = profile();
    (VIEWS[v] || (() => plan(v)))(); if (v !== 'make' && v !== 'result') setProfile(own); // een voorbeeld verandert je eigen keuzes niet
    desk.dataset.view = v; if (push) { const u = new URL(location); u.searchParams.set('v', v); history.replaceState(history.state, '', u); }
    scrollTo({ top: 0, behavior: 'instant' }); desk.scrollTop = 0; desk.querySelector('h1').focus({ preventScroll: true });
  }
  desk.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b?.matches('button')) open(b.dataset.v); });
  gate.querySelector('[data-enter]').onclick = () => open(want || 'make');
  const v = new URLSearchParams(location.search).get('v'); want = v && (VIEWS[v] || PLANS[v]) ? v : null;
  if (keep.get('binnen')) open(want || 'make', !!want); else show('lens', {});
  return { open };
}
