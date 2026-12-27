/* Maakt elke pagina van concept A in drie talen. */
import * as X from './copy.mjs';
import { SCAN } from './example.mjs';
import { DATA as D } from '../site/data.js';
import { PLANS } from '../site/plans.js';
import { judge, DEFAULT, LANDS } from './model.mjs';
const { LANGS, PAGES, NAV, UI } = X;
const ISO = { can: '124', usa: '840', mex: '484' }, SECT = Object.keys(D.SECTORS);
export const url = (k, L) => LANGS[L].root + (PAGES[k].slug[L] ? PAGES[k].slug[L] + '/' : '');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const nb = s => s.replace(/([€$]) (?=\d)/g, '$1\u00a0');

/* een oordeel als deur: de stand zegt hoe ver je kunt */
export function door(o, cls = '') {
  const w = [6, 25, 34, 40][o], s = [9, 6, 3, 0][o];
  return `<svg class="door ${cls}" viewBox="0 0 64 72" aria-hidden="true"><path class="lo" d="M12 6h40v54H12z"/>${o < 3 ? `<path class="lw" d="M${12 + w} 60H52l-8 12H${4 + w}z"/>` : ''}<path class="lf" d="M12 6l${w} ${s}v${54 - s * 1.2}l-${w} ${s * .2}z"/><path class="fr" d="M10 61V4h44v57" fill="none"/></svg>`;
}
const verdict = (o, L) => `<span class="vd v${o}">${door(o)}<b>${UI.verdicts[o][L]}</b></span>`;
const src = (list, L) => `<p class="src">${list.length > 1 ? UI.sources[L] : UI.source[L]}: ${list.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join(', ')}</p>`;
const btn = (href, t, cls = '') => `<a class="btn ${cls}" href="${href}">${t}</a>`;
const link = (href, t) => `<a class="ln" href="${href}">${t}</a>`;

/* een scène: tekst over het huis */
const scene = (st, inner, o = {}) => `<section class="sc ${o.cls || ''}" data-st="${st}" data-tone="${o.tone || 'licht'}" data-toon="${o.tall || 'ink'}"${o.id ? ` id="${o.id}"` : ''}><div class="in">${inner}</div></section>`;

function sentence(L, extra = '') {
  const t = a => nb(a[L]), S = X.SENT, sel = k => `<span class="pick"><select name="${k}" aria-label="${S.names[k][L]}">${S[k].map(([v, n]) => `<option value="${v}"${DEFAULT[k] === v ? ' selected' : ''}>${t(n)}</option>`).join('')}</select></span>`;
  return `<form class="zin" onsubmit="return false"><p>${t(S.a)} ${sel('kind')}${extra} ${t(S.b)} ${sel('budget')}. ${t(S.c)} ${sel('risk')} ${t(S.d)} ${sel('exp')}. ${t(S.e)} <span class="nw1">${sel('dir')}.</span></p></form>`.replace(' onsubmit="return false"', '');
}
const verdictRow = L => `<ul class="uit" aria-live="polite">${judge(DEFAULT).map(r => `<li data-c="${r.c}"><span class="nm">${UI.land[r.c][L]}</span>${verdict(r.o, L)}<p>${X.WHY[r.why][L]}</p></li>`).join('')}</ul>`;

function signals(L, n) {
  const list = X.SIGNALS.slice(0, n), t = a => nb(a[L]);
  return `<div class="sig"><div class="sl" role="tablist" aria-label="${X.POLITICS.news[L]}">${list.map((s, i) => `<button type="button" role="tab" id="s${i}" aria-controls="p${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''} data-land="${s.land}"><small>${UI.land[LANDS[s.land]][L]}</small>${t(s.short)}</button>`).join('')}</div>
  ${list.map((s, i) => `<div class="sp" role="tabpanel" id="p${i}" aria-labelledby="s${i}"${i ? ' hidden' : ''}><p class="nw">${t(s.news)}</p><h3>${t(s.who)}</h3><p>${t(s.mean)}</p>${verdict(s.o, L)}${src([[s.src[0], s.src[1]]], L)}</div>`).join('')}</div>`;
}
const num = (v, d, L) => v.toLocaleString(['nl-NL', 'en-GB', 'es-MX'][L], { minimumFractionDigits: d, maximumFractionDigits: d });
function metrics(L) {
  const t = a => nb(a[L]);
  return `<div class="met"><div class="mt" role="tablist">${X.METRICS.map((m, i) => `<button type="button" role="tab" id="m${i}" aria-controls="q${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''} data-v="${m.v.join()}">${t(m.name)}</button>`).join('')}</div>
  ${X.METRICS.map((m, i) => `<div class="mp" role="tabpanel" id="q${i}" aria-labelledby="m${i}"${i ? ' hidden' : ''}><p class="say">${t(m.say)}</p><dl>${LANDS.map((c, j) => `<div data-c="${c}"><dt>${UI.land[c][L]}</dt><dd>${nb(m.f[L].replace('{n}', num(m.v[j], m.d, L)))}</dd></div>`).join('')}</dl><p class="unit">${t(m.unit)}</p>${src([[m.src[0].split(', ')[m.src[0].split(', ').length === 3 ? L : 0], m.src[1]]], L)}</div>`).join('')}</div>`;
}
const cta = (L, h, p) => `<section class="cta"><div class="wrap"><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}<div class="acts">${btn(url('contact', L), UI.call[L], 'hel')}${btn(url('proto', L), UI.open[L], 'lijn')}</div></div></section>`;

/* de korte versie van het voorbeeld */
const exampleShort = L => `<div class="memo"><p class="mq">${SCAN.vraag[L]}</p><h3>${SCAN.h[L]}</h3><ul>${SCAN.landen.map(x => `<li><b>${UI.land[x.c][L]}</b>${verdict(x.oordeel, L)}<p>${nb(x.kern[L])}</p></li>`).join('')}</ul></div>`;

const B = {
  home(L) {
    const t = a => nb(a[L]), H = X.HOME;
    return scene('begin', `<h1>${t(H.h)}</h1><p class="lead">${t(H.p)}</p><div class="acts">${btn(url('contact', L), UI.call[L], 'hel')}${btn(url('proto', L), UI.open[L], 'lijn')}</div>`, { cls: 'hero' })
      + scene('ontdek', `<h2>${t(H.d.h)}</h2><div class="pan model"><p class="lead">${t(H.d.p)}</p>${sentence(L)}${verdictRow(L)}<p class="fine">${UI.model[L]}</p>${link(url('discover', L), t(H.d.a))}</div>`, { cls: 'wide' })
      + scene('politiek', `<h2>${t(H.u.h)}</h2><div class="pan"><p class="lead">${t(H.u.p)}</p>${signals(L, 3)}${link(url('politics', L), t(H.u.a))}</div>`, { tall: 'licht' })
      + scene('markten', `<h2>${t(H.m.h)}</h2><div class="pan">${metrics(L)}${link(url('markets', L), t(H.m.a))}</div>`, { tone: 'ink' })
      + scene('advies', `<h2>${t(H.s.h)}</h2><p class="lead">${t(H.s.p)}</p><ul class="los">${H.s.l.map(x => `<li>${t(x[0])}</li>`).join('')}</ul>${link(url('advice', L), t(H.s.a))}`)
      + scene('besluit', `<h2>${t(H.e.h)}</h2><p class="lead">${t(H.e.p)}</p><div class="acts">${btn(url('contact', L), UI.call[L])}${btn(url('proto', L), UI.open[L], 'lijn')}</div>`, { tone: 'ink', cls: 'last' })
      + `<div class="paper"><section class="wrap duo"><h2>${t(H.exH)}</h2><div><p class="lead">${t(H.exP)}</p>${exampleShort(L)}${link(url('proto', L) + '#voorbeeld', t(H.exA))}</div></section>
      <section class="wrap voor"><h2>${t(H.forH)}</h2><div class="rijen">${H.for.map(([a, b]) => `<div><h3>${t(a)}</h3><p>${t(b)}</p></div>`).join('')}</div></section>
      <section class="wrap duo prijs"><h2>${t(H.prH)}</h2><div><dl class="pl">${[[X.PRICING.b[0], 0], [X.PRICING.a[0], 1], [X.PRICING.a[1], 1], [X.PRICING.b[1], 0]].map(([x, p]) => `<div><dt>${t(x[0])}</dt><dd><b>${t(x[1])}</b> ${t(x[2])}</dd></div>`).join('')}</dl>${link(url('pricing', L), t(H.prA))}</div></section></div>`;
  },
  discover(L) {
    const t = a => nb(a[L]), H = X.DISCOVER;
    return scene('ontdek', `<h1>${t(H.h)}</h1><div class="pan model"><p class="lead">${t(H.p)}</p>${sentence(L)}${verdictRow(L)}<p class="fine">${UI.model[L]}</p></div>`, { cls: 'wide solo' })
      + `<div class="paper"><section class="wrap duo"><div class="stick"><h2>${t(H.wH)}</h2><p>${t(H.wP)}</p></div><dl class="vragen">${H.w.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl></section></div>
      <section class="muur"><div class="wrap"><h2>${t(H.vH)}</h2><p class="lead">${t(H.vP)}</p><ol class="vier">${H.v.map((v, i) => `<li>${door(i, 'big')}<h3>${UI.verdicts[i][L]}</h3><p>${t(v)}</p></li>`).join('')}</ol></div></section>
      <div class="paper"><section class="wrap duo"><h2>${t(H.gH)}</h2><div class="rijen twee">${H.g.map(([a, b]) => `<div><h3>${t(a)}</h3><p>${t(b)}</p></div>`).join('')}</div></section><section class="wrap duo"><h2>${t(X.HOME.exH)}</h2><div><p class="lead">${t(X.HOME.exP)}</p>${exampleShort(L)}${link(url('proto', L) + '#voorbeeld', t(X.HOME.exA))}</div></section></div>` + cta(L, t(X.HOME.e.h), t(X.HOME.e.p));
  },
  politics(L) {
    const t = a => nb(a[L]), H = X.POLITICS;
    return scene('politiek', `<h1>${t(X.HOME.u.h)}</h1><div class="pan"><p class="lead">${t(H.p)}</p>${signals(L, 6)}</div>`, { cls: 'solo', tall: 'licht' })
      + `<div class="paper"><section class="wrap"><div class="kop"><h2>${t(H.tH)}</h2><p>${t(H.tP)}</p></div><div class="drie">${H.t.map(([a, b, o]) => `<article><h3>${t(a)}</h3><p>${t(b)}</p>${verdict(o, L)}</article>`).join('')}</div>${src([[X.SIGNALS[0].src[0], X.SIGNALS[0].src[1]]], L)}</section>
      <section class="wrap duo"><h2>${t(H.fH)}</h2><ul class="letop">${H.f.map(x => `<li>${t(x)}</li>`).join('')}</ul></section></div>
      <section class="muur"><div class="wrap duo"><div><h2>${t(H.bH)}</h2><p class="lead">${t(H.bP)}</p>${link(url('proto', L) + '#voorbeeld', t(H.bA))}</div><ol class="aan">${SCAN.dossier.slice(0, 3).map(([a, b, c, d]) => `<li><h3>${t(a)}</h3><p>${t(SCAN.als)} ${t(c)}.</p><small>${t(SCAN.kijk)}: ${t(d)}</small></li>`).join('')}</ol></div></section>` + cta(L, t(X.HOME.e.h), t(X.HOME.e.p));
  },
  markets(L) {
    const t = a => nb(a[L]), H = X.MARKETS, R = H.rows;
    const cell = (c, s, dir) => { const n = ISO[c], out = dir === 'out', i = out ? 0 : 1; return [[R.opp, out ? D.OPP[n][s] : D.FLOW[n]], [R.tar, D.AGREEMENTS[n][dir]], [R.req, out ? D.REQ_OUT[n][s] : D.REQ_IN[s]], [R.rec, D.RECOMMEND[s][i]]].map(([a, b]) => [t(a), t(b)]); };
    const data = {}; for (const s of SECT) for (const dir of ['out', 'in']) data[`${s}-${dir}`] = LANDS.map(c => cell(c, s, dir).map(x => x[1]));
    const first = LANDS.map(c => cell(c, 'industry', 'out'));
    return scene('markten', `<h1>${t(X.HOME.m.h)}</h1><div class="pan"><p class="lead">${t(H.p)}</p>${metrics(L)}</div>`, { tone: 'ink', cls: 'solo' })
      + `<div class="paper"><section class="wrap" id="vergelijk"><div class="kop"><h2>${t(H.cH)}</h2><p>${t(H.cP)}</p></div><form class="keuze"><label>${t(H.sector)}<span class="pick"><select name="s">${SECT.map(s => `<option value="${s}"${s === 'industry' ? ' selected' : ''}>${t(D.SECTORS[s])}</option>`).join('')}</select></span></label><label>${t(H.dir)}<span class="pick"><select name="d"><option value="out">${t(H.out)}</option><option value="in">${t(H.in)}</option></select></span></label></form>
      <div class="verg" aria-live="polite">${LANDS.map((c, i) => `<article data-i="${i}"><h3>${UI.land[c][L]}</h3><dl>${first[i].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></article>`).join('')}</div><script type="application/json" id="data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script></section>
      <section class="wrap duo"><div><h2>${t(H.rH)}</h2><p class="lead">${t(H.rP)}</p></div><dl class="plek">${H.r.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl></section></div>` + cta(L, t(X.HOME.e.h), t(X.HOME.e.p));
  },
  advice(L) {
    const t = a => nb(a[L]), H = X.ADVICE;
    return scene('advies', `<h1>${t(H.h)}</h1><p class="lead">${t(H.p)}</p><div class="acts">${btn(url('contact', L), UI.call[L], 'hel')}</div>`, { cls: 'solo' })
      + `<div class="paper"><section class="wrap"><h2>${t(H.sH)}</h2><div class="dienst">${H.s.map(([a, b, c]) => `<div><h3>${t(a)}</h3><p>${t(b)}</p><b>${t(c)}</b></div>`).join('')}</div></section></div>
      <section class="muur"><div class="wrap"><h2>${t(H.tH)}</h2><ol class="trap">${H.t.map(([a, b]) => `<li><h3>${t(a)}</h3><p>${t(b)}</p></li>`).join('')}</ol></div></section>
      <div class="paper"><section class="wrap duo"><h2>${t(H.mH)}</h2><div><p class="lead">${t(H.mP)}</p><ul class="los">${H.m.map(x => `<li>${t(x)}</li>`).join('')}</ul></div></section><section class="wrap duo klein"><h2>${t(H.nH)}</h2><p class="lead">${t(H.nP)}</p></section></div>` + cta(L, t(X.CONTACT.h), t(X.CONTACT.p));
  },
  platform(L) {
    const t = a => nb(a[L]), H = X.PLATFORM;
    return scene('patio', `<h1>${t(H.h)}</h1><p class="lead">${t(H.p)}</p><div class="acts">${btn(url('proto', L), UI.open[L])}</div>`, { cls: 'solo blad', tone: 'ink' })
      + `<div class="paper"><section class="wrap duo"><h2>${t(H.sH)}</h2><ol class="keten">${H.s.map(([a, b]) => `<li><h3>${t(a)}</h3><p>${t(b)}</p></li>`).join('')}</ol></section>
      <section class="wrap" id="wat-werkt"><div class="kop"><h2>${t(H.wH)}</h2><p>${t(H.wP)}</p></div><div class="werkt"><div><h3>${door(0)}${t(H.w1)}</h3><ul>${H.wa.map(x => `<li>${t(x)}</li>`).join('')}</ul></div><div><h3>${door(3)}${t(H.w2)}</h3><ul>${H.wb.map(x => `<li>${t(x)}</li>`).join('')}</ul></div></div></section></div>
      <section class="cta"><div class="wrap"><h2>${t(H.oH)}</h2><p>${t(H.oP)}</p><div class="acts">${btn(url('proto', L), UI.open[L], 'hel')}</div></div></section>`;
  },
  pricing(L) {
    const t = a => nb(a[L]), H = X.PRICING, card = (x, k) => `<article><h3>${t(x[0])}</h3><p class="pr"><b>${t(x[1])}</b> ${t(x[2])}</p><ul>${x[3].map(y => `<li>${t(y)}</li>`).join('')}</ul><a class="btn lijn" href="${url('contact', L)}?i=${k}">${k === 'call' ? UI.call[L] : t(H.ask)}</a></article>`;
    return scene('zuil', `<h1>${t(H.h)}</h1><p class="lead">${t(H.p)}</p>`, { cls: 'solo kort' })
      + `<div class="paper"><section class="wrap duo"><div><h2>${t(H.aH)}</h2><p class="lead">${t(H.aP)}</p></div><div class="kaart">${H.a.map(x => card(x, 'assistant')).join('')}</div></section><section class="wrap duo"><div><h2>${t(H.bH)}</h2><p class="lead">${t(H.bP)}</p></div><div class="kaart drie-k">${H.b.map((x, i) => card(x, ['call', 'scan', 'advice'][i])).join('')}</div></section>
      <section class="wrap duo"><h2>${t(H.qH)}</h2><div class="faq">${H.q.map(([a, b]) => `<details><summary>${t(a)}</summary><p>${t(b)}</p></details>`).join('')}</div></section></div>`;
  },
  about(L) {
    const t = a => nb(a[L]), H = X.ABOUT;
    return scene('bank', `<h1>${t(H.h)}</h1><p class="lead">${t(H.p)}</p>`, { cls: 'solo', tall: 'licht' })
      + `<div class="paper"><section class="wrap waarom"><h2>${t(H.wH)}</h2><p>${t(H.w)}</p></section><section class="wrap duo"><h2>${t(H.tH)}</h2><div class="rijen twee mens">${H.t.map(([a, b, c]) => `<div><h3>${t(a)}</h3><p class="rol">${t(b)}</p><p>${t(c)}</p></div>`).join('')}</div></section></div>
      <section class="muur"><div class="wrap duo"><h2>${t(H.bH)}</h2><dl class="belofte">${H.b.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl></div></section>
      <div class="paper"><section class="wrap duo klein"><h2>${t(H.jH)}</h2><div><p class="lead">${t(H.j)}</p>${link(url('proto', L) + '#voorbeeld', t(X.HOME.exA))}</div></section></div>` + cta(L, t(X.CONTACT.h), t(X.CONTACT.p));
  },
  contact(L) {
    const t = a => nb(a[L]), H = X.CONTACT, G = LANGS[L];
    return scene('besluit', `<div class="twee-k"><div><h1>${t(H.h)}</h1><p class="lead">${t(H.p)}</p><p class="lead">${t(H.orMail)} <a href="mailto:info@buuren.ai">info@buuren.ai</a></p></div>
      <form class="pan ctf" name="${G.form}" method="POST" action="${url('thanks', L)}" data-netlify="true" netlify-honeypot="website"><input type="hidden" name="form-name" value="${G.form}"><input type="hidden" name="demo" value=""><p hidden><label>${t(H.hp)} <input name="website"></label></p>
      <p class="mee" hidden><b>${t(H.att)}</b> <span></span></p>
      <label>${t(H.q)}<textarea name="question" rows="3" placeholder="${esc(t(H.qp))}"></textarea></label><div class="half"><label>${t(H.n)}<input name="name" autocomplete="name" required></label><label>${t(H.m)}<input name="email" type="email" autocomplete="email" required></label></div><label>${t(H.o)}<input name="organisation" autocomplete="organization"></label>
      <fieldset><legend>${t(H.i)}</legend>${H.io.map(([k, n]) => `<label class="ck"><input type="checkbox" name="${k}" value="ja"><span>${t(n)}</span></label>`).join('')}</fieldset>
      <label class="ck"><input type="checkbox" name="consent" value="ja" required><span>${t(H.c)} <a href="${url('privacy', L)}">${t(H.c2)}</a>.</span></label><button class="btn" type="submit" data-busy="${t(H.busy)}">${t(H.s)}</button><p class="st" role="status" data-fail="${esc(t(H.fail))}"></p></form></div>`, { tone: 'ink', cls: 'solo form' });
  },
  thanks(L) { const t = a => a[L], H = X.THANKS; return scene('besluit', `<h1>${t(H.h)}</h1><p class="lead">${t(H.p)}</p><div class="acts">${btn(url('proto', L) + '#voorbeeld', t(H.a))}</div>`, { tone: 'ink', cls: 'solo' }); },
  privacy(L, o) { return `<div class="paper tekst"><section class="wrap">${o.privacy[L]}</section></div>`; },
  proto(L) {
    const t = a => nb(a[L]), H = X.PROTO, sect = `, ${t(H.inSector)} <span class="pick"><select name="s" aria-label="${t(H.sector)}">${SECT.map(s => `<option value="${s}"${s === 'industry' ? ' selected' : ''}>${t(D.SECTORS[s]).toLowerCase()}</option>`).join('')}</select></span>`;
    const psrc = b => b && b.length ? src(b.map(x => [x.naam[L], x.url]), L) : '';
    return scene('ontdek', `<div class="poort"><h1>${t(H.gH)}</h1><p class="lead">${t(H.gP)}</p><div class="acts"><button type="button" class="btn hel enter">${t(H.gA)}</button>${btn(url('platform', L), t(H.back), 'lijn')}</div></div>
      <div class="werk" hidden><div class="tabs" role="tablist">${H.tabs.map((x, i) => `<button type="button" role="tab" id="t${i}" aria-controls="w${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''} data-h="${['scan', 'voorbeeld', 'plannen'][i]}">${t(x)}</button>`).join('')}</div>
      <div class="pan model"><h2 class="k">${t(H.h)}</h2><label class="vraag">${t(H.q)}<textarea rows="2" maxlength="600" placeholder="${esc(t(H.qp))}"></textarea></label>${sentence(L, sect)}<button type="button" class="btn go">${t(H.go)}</button></div>
      <div class="pan dos" hidden><h2 class="k">${UI.land.mex[L]}</h2><p>${t(H.exA)}</p><ol>${SCAN.dossier.map(([a, , c], i) => `<li><label><input type="checkbox" checked data-a="${i}"><span><b>${t(a)}</b><small>${t(SCAN.als)} ${t(c)}.</small></span></label></li>`).join('')}</ol><p class="stand" role="status">${t(H.all)}</p></div></div>`, { cls: 'solo wide protos' })
      + `<div class="paper na" hidden><section class="wrap" id="w0" role="tabpanel" aria-labelledby="t0" hidden></section>
      <section class="wrap vb" id="w1" role="tabpanel" aria-labelledby="t1" hidden><p class="fine">${t(SCAN.eerlijk)}</p><h2>${t(SCAN.h)}</h2><p class="lead">${t(SCAN.bedrijf)}</p><div class="verg">${SCAN.landen.map(x => `<article><h3>${UI.land[x.c][L]}</h3>${verdict(x.oordeel, L)}<p class="kern">${t(x.kern)}</p><ul>${x.punten.map(p => `<li>${t(p)}</li>`).join('')}</ul><small>${t(x.zeker)}</small>${src(x.bronnen.map(b => [SCAN.bronnen[b].naam[L], SCAN.bronnen[b].url]), L)}</article>`).join('')}</div>
      <div class="stapje"><h3>${t(SCAN.stapH)}</h3><p>${t(SCAN.stap)} ${t(SCAN.grens)}</p></div><div class="duo"><h3>${t(SCAN.gatH)}</h3><ul class="los">${SCAN.gat.map(x => `<li>${t(x)}</li>`).join('')}</ul></div><p class="fine">${t(SCAN.voet)}</p></section>
      <section class="wrap" id="w2" role="tabpanel" aria-labelledby="t2" hidden><h2>${t(H.tabs[2])}</h2><p class="lead">${t(H.plansP)}</p><div class="faq plannen">${Object.entries(PLANS).map(([k, p]) => `<details><summary>${t(p.titel)}</summary><p class="mq">${t(p.vraag)}</p><p class="kern">${t(p.oordeelTekst)}</p><dl><div><dt>${t(H.pl.kans)}</dt><dd>${t(p.kans.tekst)}${psrc(p.kans.bronnen)}</dd></div><div><dt>${t(H.pl.tarief)}</dt><dd>${t(p.tarief.tekst)}${psrc(p.tarief.bronnen)}</dd></div>${p.eisen.map(e => `<div><dt>${t(e.kop)}</dt><dd>${t(e.tekst)}${psrc(e.bronnen)}</dd></div>`).join('')}<div><dt>${t(H.pl.risico)}</dt><dd>${t(p.risico.tekst)}${psrc(p.risico.bronnen)}</dd></div><div><dt>${t(H.pl.stappen)}</dt><dd><ol>${p.stappen.map(s => `<li>${t(s.tekst)}${psrc(s.bronnen)}</li>`).join('')}</ol></dd></div></dl></details>`).join('')}</div></section></div>`;
  }
};
/* de teksten die de browser nodig heeft */
function strings(k, L) {
  const s = { L, names: LANDS.map(c => UI.land[c][L]), v: UI.verdicts.map(x => x[L]), contact: url('contact', L) };
  if (['home', 'discover', 'proto'].includes(k)) s.why = Object.fromEntries(Object.entries(X.WHY).map(([a, b]) => [a, b[L]]));
  if (k === 'proto') { const H = X.PROTO, n = a => nb(a[L]); Object.assign(s, { p: Object.fromEntries(['note', 'memo', 'first', 'firstP', 'firstW', 'firstIn', 'asked', 'ask', 'print', 'one', 'many', 'all', 'review'].map(a => [a, H[a][L]])), rows: Object.fromEntries(Object.entries(X.MARKETS.rows).map(([a, b]) => [a, b[L]])), data: Object.fromEntries(SECT.flatMap(x => ['out', 'in'].map(d => [`${x}-${d}`, LANDS.map(c => { const i = ISO[c], o = d === 'out'; return [n(o ? D.OPP[i][x] : D.FLOW[i]), n(D.AGREEMENTS[i][d]), n(o ? D.REQ_OUT[i][x] : D.REQ_IN[x]), n(D.RECOMMEND[x][o ? 0 : 1])]; })]))) }); }
  return s;
}
const STILL = { home: 'begin', discover: 'ontdek', politics: 'politiek', markets: 'markten', advice: 'advies', platform: 'patio', pricing: 'zuil', about: 'bank', contact: 'besluit', thanks: 'besluit', proto: 'ontdek' };
export function page(k, L, v, o) {
  const P = PAGES[k], G = LANGS[L], t = a => a[L], base = 'https://buuren.ai', st = STILL[k], A = '/concept-a/assets/', on = x => (x === k ? ' aria-current="page"' : '');
  const langs = `<details class="taal"><summary aria-label="${t(UI.lang)}: ${G.name}">${G.k.toUpperCase()}</summary><ul>${LANGS.map((x, i) => `<li><a href="${url(k, i)}" lang="${x.k}" hreflang="${x.k}"${i === L ? ' aria-current="true"' : ''}>${x.name}</a></li>`).join('')}</ul></details>`;
  const logo = `<a class="logo" href="${G.root}" aria-label="Buuren.AI"><svg viewBox="225 292 2175 345" aria-hidden="true"><use href="${A}logo.svg#b"/></svg></a>`;
  const proto = k === 'proto';
  return `<!DOCTYPE html>
<html lang="${G.k}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(t(P.title))}</title>
<meta name="description" content="${esc(t(P.desc))}">
<meta name="robots" content="noindex">
<link rel="canonical" href="${base}${url(k, L)}">
${LANGS.map((x, i) => `<link rel="alternate" hreflang="${x.k}" href="${base}${url(k, i)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${base}${url(k, 1)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(t(P.title))}">
<meta property="og:description" content="${esc(t(P.desc))}">
<meta property="og:image" content="${base}${A}still/begin.jpg">
<meta property="og:locale" content="${G.loc}">
<meta property="og:site_name" content="Buuren.AI">
<meta name="theme-color" content="#edeae8">
<link rel="icon" href="${A}icoon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${A}icoon-180.png">
<link rel="preload" href="${A}caslon.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${A}site.css?${v}">
<script type="module" src="${A}site.js?${v}"></script>
${k === 'home' ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Buuren.AI', url: base, email: 'info@buuren.ai', description: t(P.desc), areaServed: ['NL', 'CA', 'US', 'MX'], knowsLanguage: ['nl', 'en', 'es'] })}</script>` : ''}</head>
<body class="p-${k}">
<a class="skip" href="#inhoud">${t(UI.skip)}</a>
${st ? `<div id="huis" aria-hidden="true"><picture><source media="(max-aspect-ratio: 1/1)" srcset="${A}still/${st}-staand.jpg"><img src="${A}still/${st}.jpg" alt="" fetchpriority="high"></picture><canvas></canvas><div class="tags"></div></div>` : ''}
<header class="top">${logo}<a class="proto" href="${url('platform', L)}#wat-werkt" title="${esc(t(UI.protoT))}">${t(UI.proto)}</a>
${proto ? `<nav class="nav min">${langs}<a class="weg" href="${url('platform', L)}">${t(X.PROTO.back)}</a></nav>` : `<nav class="nav" aria-label="${t(UI.menu)}"><ul>${NAV.map(x => `<li><a href="${url(x, L)}"${on(x)}>${t(PAGES[x].nav)}</a></li>`).join('')}</ul></nav>${langs}<a class="btn sm" href="${url('contact', L)}"${on('contact')}>${t(PAGES.contact.nav)}</a>
<button class="ham" type="button" aria-expanded="false" aria-controls="menu"><span class="sr">${t(UI.menu)}</span><i></i><i></i></button>`}</header>
${proto ? '' : `<div id="menu" hidden><ul>${NAV.map(x => `<li><a href="${url(x, L)}"${on(x)}>${t(PAGES[x].nav)}</a></li>`).join('')}<li><a href="${url('contact', L)}"${on('contact')}>${t(PAGES.contact.nav)}</a></li></ul><p>${LANGS.map((x, i) => `<a href="${url(k, i)}" lang="${x.k}"${i === L ? ' aria-current="true"' : ''}>${x.name}</a>`).join('')}</p></div>`}
<main id="inhoud">${B[k](L, o)}</main>
<footer class="end"><div class="wrap"><div class="fl">${logo}<p lang="en">${UI.creed[L]}</p></div>
<div><h2>${t(UI.site)}</h2><ul>${NAV.map(x => `<li><a href="${url(x, L)}">${t(PAGES[x].nav)}</a></li>`).join('')}</ul></div>
<div><h2>${t(UI.contactH)}</h2><ul><li><a href="mailto:info@buuren.ai">info@buuren.ai</a></li><li><a href="${url('contact', L)}">${t(UI.call)}</a></li><li><a href="${url('privacy', L)}">${t(PAGES.privacy.title).split(' | ')[0]}</a></li></ul></div>
<div><h2>${t(UI.firm)}</h2><p>© 2026 Buuren.AI<br>Florenweer 18<br>3371 RC Hardinxveld-Giessendam<br>KvK 98732633<br>Btw-id NL005350167B49</p></div></div></footer>
<script type="application/json" id="t">${JSON.stringify(strings(k, L)).replace(/</g, '\\u003c')}</script>
</body>
</html>
`;
}
