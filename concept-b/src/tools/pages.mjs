/* Zet de teksten om in pagina's. Elk onderdeel met data-scene is een venster op de 3D-wereld; .sheet is een dekkend vlak met leestekst. */
import * as X from '../content/site.js';
import { DATA as D } from '../content/facts.js';
import { SCAN } from '../content/scan.js';
import { TEAM, FORM } from '../content/shared.js';
import { PRIVACY, THANKS } from '../content/legal.js';
import { SRC } from '../content/sources.js';
import { DEFAULT, LANDS, SECTORS, score } from '../world/model.js';
const { LANGS, SLUG, NAV, META, LAND, VERDICT, UI, HOME, NEWS, COMPARE, DISCOVER, POLITICS, MARKETS, ADVICE, PLATFORM, PRICING, ABOUT, CONTACT, DEMO, FIRM } = X;
const ISO = { can: '124', usa: '840', mex: '484' }, BASE = 'https://buuren.ai';
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
export const url = (id, L) => LANGS[L].root + SLUG[id][L];
export const mark = `<svg class="mark" viewBox="0 0 34 50" aria-hidden="true">${['1110', '1001', '1110', '1001', '1110'].flatMap((r, y) => [...r].map((v, x) => v === '1' ? `<circle cx="${5 + x * 8}" cy="${9 + y * 8}" r="3.5"${y === 2 && x === 1 ? ' class="hot"' : ''}/>` : '')).join('')}</svg>`;
const arrow = '<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

export function page(id, L, v) {
  const t = a => a[L], u = (p, q = '') => url(p, L) + q, lang = LANGS[L], dir = lang.dir;
  const h1 = s => `<h1>${s}</h1>`, h2 = s => `<h2>${t(s)}</h2>`, p = (s, c) => `<p${c ? ` class="${c}"` : ''}>${t(s)}</p>`;
  const link = (to, label, q = '') => `<a class="go" href="${u(to, q)}"><span>${t(label)}</span>${arrow}</a>`;
  const btn = (to, label, q = '', c = '') => `<a class="btn ${c}" href="${u(to, q)}"><span>${t(label)}</span></a>`;
  const src = k => `<a class="src" href="${esc(SRC[k].url)}" rel="noopener" target="_blank">${t(UI.source)}: ${t(SRC[k].naam)}</a>`;
  const win = (scene, body, { cls = '', params, night, long = true, tag = 'section' } = {}) => `<${tag} class="win ${cls}${night ? ' night' : ''}${long ? ' long' : ''}" data-scene="${scene}"${params ? ` data-params='${JSON.stringify(params)}'` : ''}><div class="stick"><div class="box">${body}</div></div></${tag}>`;
  const sheet = (body, cls = '') => `<section class="sheet ${cls}"><div class="wrap">${body}</div></section>`;
  const seg = (name, label, opts, on, attr = '') => `<fieldset class="seg" ${attr}><legend>${t(label)}</legend><div>${opts.map(([k, x], i) => `<label><input type="radio" name="${name}" value="${k}"${k === on || i === on ? ' checked' : ''}><span>${t(x)}</span></label>`).join('')}</div></fieldset>`;
  const sel = (name, label, opts, on) => `<label class="sel"><span>${t(label)}</span><select name="${name}">${opts.map(([k, x]) => `<option value="${k}"${k === on ? ' selected' : ''}>${t(x)}</option>`).join('')}</select></label>`;
  const nums = a => a.map((x, i) => [String(i), x]);
  const sectors = SECTORS.map(k => [k, D.SECTORS[k]]);
  /* de uitslag onder de knoppen; werkt al zonder script omdat dezelfde rekensom hier draait */
  const board = pr => `<ol class="board" aria-live="polite">${(pr.dir === 'in' ? ['nld'] : LANDS).map(c => { const s = score(pr, c === 'nld' ? pr.from : c); return `<li data-c="${c}" data-v="${s.verdict}"><b>${t(LAND[c])}</b><span class="vd">${t(VERDICT[s.verdict])}</span><span class="nr">${s.total}</span></li>`; }).join('')}</ol>`;
  const tune = () => { const pr = { ...DEFAULT, dir }; return `<form class="tune" data-tune>${seg('dir', UI.dir, [['out', UI.out], ['in', UI.in]], dir)}<div class="two">${sel('sector', UI.sector, sectors, 'industry')}${sel('budget', UI.budget, nums(UI.budgets), '1')}</div></form>${board(pr)}`; };
  const news = () => { const a = NEWS.items[0]; return `<div class="news" data-news>${seg('item', NEWS.pick, NEWS.items.map((x, i) => [String(i), x.name]), 0)}<p class="fact"><span class="lab">${t(NEWS.news)}</span><span data-fact>${t(a.fact)}</span> <span data-src>${src(a.src)}</span></p>${seg('org', NEWS.who, nums(NEWS.orgs), 0)}<p class="mean" aria-live="polite"><span class="lab">${t(NEWS.means)}</span><span data-mean>${t(a.out[0])}</span></p></div>`; };
  const cmp = () => { const a = COMPARE.m[0]; return `<div class="cmp" data-cmp>${seg('m', COMPARE.lab, nums(COMPARE.m.map(x => x.name)), 0)}<dl class="figs">${LANDS.map((c, i) => `<div data-c="${c}"><dt>${t(LAND[c])}</dt><dd>${t(a.fig[i])}</dd></div>`).join('')}</dl><p class="mean" aria-live="polite" data-p>${t(a.p)}</p><p class="srcs" data-srcs>${a.src.map(src).join('')}</p></div>`; };
  const watch = () => `<ol class="ass" data-watch>${SCAN.dossier.map((d, i) => `<li><button type="button" aria-expanded="${i === 1}" data-i="${i}"><b>${t(d[0])}</b><span>${t(d[1])}</span></button><p${i === 1 ? '' : ' hidden'}>${t(SCAN.als)} ${t(d[2])}. ${t(SCAN.kijk)}: ${t(d[3])}.</p></li>`).join('')}</ol>`;
  const cta = () => win('ask', `<h2>${t(HOME.qH)}</h2>${p(HOME.qP)}<div class="acts">${btn('contact', HOME.qB)}${link('demo', UI.scan)}</div>`, { night: 1, cls: 'ask', long: false });
  const hero = (scene, C, more, o = {}) => win(scene, `${h1(t(C.h1))}${p(C.lead, 'lead')}${more}`, { ...o, cls: 'top ' + (o.cls || '') });

  const body = {
    home: () => win('hero', `${h1(t(HOME.h1))}${p(HOME.lead, 'lead')}<form class="ask-f" action="${u('demo')}" data-ask><label for="q">${t(HOME.ask)}</label><div><input id="q" name="q" maxlength="500" autocomplete="off" enterkeyhint="go" placeholder="${t(HOME.ph)}"><button class="btn" type="submit"><span>${t(HOME.go)}</span></button></div><small>${t(HOME.askNote)}</small></form>`, { cls: 'top first' })
      + win('relief', `${h2(HOME.relH)}${p(HOME.relP)}${tune()}<p class="small">${t(HOME.relN)} <a href="${u('platform', '#model')}">${t(HOME.relL)}</a></p>`)
      + win('politics', `${h2(HOME.polH)}${news()}${link('politics', HOME.polL)}`, { night: 1, cls: 'right' })
      + win('compare', `${h2(HOME.cmpH)}${cmp()}${link('markets', HOME.cmpL)}`)
      + win('watch', `${h2(HOME.wH)}${p(HOME.wP)}${watch()}`, { night: 1, cls: 'right' })
      + win('bridge', `${h2(HOME.bH)}${p(HOME.bP)}${link('advice', HOME.bL)}`, { cls: 'high' })
      + sheet(`${h2(HOME.waysH)}<div class="ways">${HOME.ways.map(([k, a, b, c]) => `<a href="${k === 'platform' ? u('demo') : u('contact', '?i=' + k)}"><h3>${t(a)}</h3><p>${t(b)}</p><strong>${t(c)}</strong>${arrow}</a>`).join('')}</div>`)
      + cta(),
    discover: () => hero('lens', DISCOVER, `<div class="acts">${btn('demo', UI.scan)}</div>`)
      + sheet(`<div class="split"><div class="pin">${h2(DISCOVER.inH)}${p(DISCOVER.inP)}</div><dl class="rows">${DISCOVER.traits.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl></div>`)
      + win('relief', `${h2(DISCOVER.twoH)}${p(DISCOVER.twoP)}<div class="duo" data-two>${DISCOVER.two.map(([a, b, pr], i) => `<button type="button" aria-pressed="${!i}" data-p='${JSON.stringify(pr)}'><b>${t(a)}</b><span>${t(b)}</span></button>`).join('')}</div>${board({ ...DEFAULT, ...DISCOVER.two[0][2] })}<p class="small">${t(HOME.relN)} <a href="${u('platform', '#model')}">${t(HOME.relL)}</a></p>`, { params: { ...DEFAULT, ...DISCOVER.two[0][2] } })
      + sheet(`<div class="head">${h2(DISCOVER.outH)}${p(DISCOVER.outP)}</div><ol class="scale">${VERDICT.map((x, i) => `<li data-v="${i}"><i></i><h3>${t(x)}</h3><p>${t(DISCOVER.verdicts[i])}</p></li>`).join('')}</ol><div class="foot2"><div><h3>${t(DISCOVER.edu)}</h3>${p(DISCOVER.eduP)}</div>${link('demo', DISCOVER.exB, '?v=scan')}</div>`)
      + cta(),
    politics: () => hero('night', POLITICS, '', { night: 1, params: { hot: ['usa', 'mex', 'can'] } })
      + win('politics', `${h2(HOME.polH)}${news()}<p class="small">${t(NEWS.note)}</p>`, { night: 1, cls: 'right' })
      + sheet(`${h2(POLITICS.dH)}<div class="versus"><div><h3>${t(POLITICS.dA)}</h3><blockquote>${t(POLITICS.dNews)}</blockquote>${src('week')}</div><div><h3>${t(POLITICS.dB)}</h3><dl class="rows">${POLITICS.dRows.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl></div></div>`)
      + sheet(`<div class="split"><div class="pin">${h2(POLITICS.tH)}</div><dl class="rows">${POLITICS.topics.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl></div>`, 'joined')
      + sheet(`<div class="head">${h2(POLITICS.aH)}${p(POLITICS.aP)}</div><ol class="agenda">${POLITICS.agenda.map(([d, a, c, b, s]) => `<li><time datetime="${d}">${t(a)}</time><b>${t(c === 'nld' ? POLITICS.eu : LAND[c])}</b><p>${t(b)}</p>${src(s)}</li>`).join('')}</ol><p class="small">${t(POLITICS.aN)}</p>`, 'joined')
      + cta(),
    markets: () => hero('compare', MARKETS, cmp())
      + sheet(`${h2(MARKETS.fH)}<dl class="four">${MARKETS.f.map(([k, b]) => `<div><dt>${t(UI.factor[k])}</dt><dd>${t(b)}</dd></div>`).join('')}</dl>`)
      + win('mexico', `${h2(MARKETS.rH)}${p(MARKETS.rP)}<div class="cmp" data-reg>${seg('reg', UI.sector, nums(MARKETS.r.map(r => r[2])), 0, 'data-nolegend')}<p class="mean" aria-live="polite" data-p>${t(MARKETS.r[0][3])}</p><p class="srcs" data-srcs></p></div>`)
      + sheet(`<div class="head">${h2(MARKETS.sH)}${p(MARKETS.sP)}</div><div class="secs">${SECTORS.map((s, i) => `<details${i ? '' : ' open'} name="sector"><summary><h3>${t(D.SECTORS[s])}</h3></summary><dl>${LANDS.map(c => `<div><dt>${t(LAND[c])}</dt><dd>${t(D.OPP[ISO[c]][s])}</dd></div>`).join('')}</dl></details>`).join('')}</div><p class="small">${t(MARKETS.sN)}</p>`)
      + cta(),
    advice: () => hero('bridge', ADVICE, `<div class="acts">${btn('contact', UI.call, '?i=call')}</div>`, { cls: 'high' })
      + sheet(`<div class="split"><div class="pin">${h2(ADVICE.sH)}</div><dl class="rows">${ADVICE.s.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl></div>`)
      + win('mexico', `${h2(ADVICE.mxH)}<ul class="list">${ADVICE.mx.map(x => `<li>${t(x)}</li>`).join('')}</ul>${p(ADVICE.mxP, 'small')}`)
      + sheet(`${h2(ADVICE.hH)}<ol class="route">${ADVICE.steps.map(([a, b, c]) => `<li><h3>${t(a)}</h3><span>${t(b)}</span><p>${t(c)}</p></li>`).join('')}</ol><div class="foot2">${p(ADVICE.no)}${link('pricing', NAV.pricing)}</div>`)
      + cta(),
    platform: () => hero('lens', PLATFORM, `<div class="acts">${btn('demo', UI.open)}</div>`)
      + sheet(`${h2(PLATFORM.hH)}<ol class="route">${PLATFORM.how.map(([a, b]) => `<li><h3>${t(a)}</h3><p>${t(b)}</p></li>`).join('')}</ol>`)
      + sheet(`<div class="head" id="status">${h2(PLATFORM.stH)}${p(PLATFORM.stP)}</div><div class="state">${PLATFORM.st.map(([a, l], i) => `<section data-s="${i}"><h3><i></i>${t(a)}</h3><ul>${l.map(x => `<li>${t(x)}</li>`).join('')}</ul></section>`).join('')}</div>`, 'joined')
      + win('watch', `${h2(HOME.wH)}${p(HOME.wP)}${watch()}`, { night: 1, cls: 'right' })
      + sheet(`<div class="split" id="model"><div class="pin">${h2(PLATFORM.mH)}${p(PLATFORM.mP)}</div><div><table><thead><tr>${PLATFORM.mT.map(x => `<th scope="col">${t(x)}</th>`).join('')}</tr></thead><tbody>${PLATFORM.mR.map(([k, w, d]) => `<tr><th scope="row">${t(UI.factor[k])}</th><td class="nr">${L === 0 || !w.includes(',') ? w : w.replace(',', '.')}</td><td>${t(d)}</td></tr>`).join('')}</tbody></table>${p(PLATFORM.mL, 'small')}</div></div>`)
      + cta(),
    pricing: () => hero('steps', PRICING, '', { cls: 'high' })
      + sheet(`<div class="head">${h2(PRICING.aH)}${p(PRICING.aP)}</div><div class="price">${PRICING.offers.map(([k, n, pr, per, li, go]) => `<section><h3>${t(n)}</h3><p class="amt"><strong>${t(pr)}</strong><span>${t(per)}</span></p><ul>${li.map(x => `<li>${t(x)}</li>`).join('')}</ul>${btn('contact', go, '?i=' + k, k === 'scan' ? '' : 'line')}</section>`).join('')}</div>`)
      + sheet(`<div class="head">${h2(PRICING.pH)}${p(PRICING.pP)}</div><div class="price duoP">${PRICING.plans.map(([n, pr, per, li]) => `<section><h3>${t(n)}</h3><p class="amt"><strong>${t(pr)}</strong><span>${t(per)}</span></p><ul>${li.map(x => `<li>${t(x)}</li>`).join('')}</ul></section>`).join('')}</div><div class="foot2">${p(PRICING.ex)}${link('demo', UI.open)}</div>`, 'joined')
      + sheet(`<div class="split"><div class="pin">${h2(PRICING.qH)}</div><div class="secs">${PRICING.q.map(([a, b]) => `<details><summary><h3>${t(a)}</h3></summary><p>${t(b)}</p></details>`).join('')}</div></div>`, 'joined')
      + cta(),
    about: () => hero('pair', ABOUT, '', { cls: 'high' })
      + sheet(`<div class="split"><div class="pin">${h2(ABOUT.wH)}</div>${p(ABOUT.w, 'big')}</div>`)
      + sheet(`<div class="split"><div class="pin">${h2(ABOUT.pH)}</div><dl class="rows">${ABOUT.p.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl></div>`, 'joined')
      + sheet(`${h2(ABOUT.tH)}<div class="team">${TEAM.map(m => `<section><h3>${m.name}</h3><p class="role">${t(m.role)}</p><p>${t(m.p)}</p></section>`).join('')}</div>`, 'joined')
      + cta(),
    contact: () => win('ask', `${h1(t(CONTACT.h1))}${p(CONTACT.lead, 'lead')}<form class="form" name="${lang.form}" method="POST" action="${u('thanks')}" data-netlify="true" netlify-honeypot="website" data-form>
<input type="hidden" name="form-name" value="${lang.form}"><input type="hidden" name="demo" value=""><p hidden><label>${t(FORM.hp)} <input name="website" tabindex="-1"></label></p>
<div class="mine" hidden><p><span>${t(CONTACT.mine)}</span><b></b></p><button type="button" class="txt">${t(CONTACT.drop)}</button></div>
<label>${t(CONTACT.q)}<textarea name="question" rows="3"></textarea></label>
<div class="two"><label>${t(FORM.name)}<input name="name" autocomplete="name" required></label><label>${t(FORM.email)}<input name="email" type="email" autocomplete="email" required></label></div>
<label>${t(FORM.orgO)}<input name="organisation" autocomplete="organization"></label>
<fieldset><legend>${t(CONTACT.int)}</legend>${Object.entries(CONTACT.opt).map(([k, x]) => `<label class="ck"><input type="checkbox" name="${k}" value="ja"><span>${t(x)}</span></label>`).join('')}</fieldset>
<label class="ck"><input type="checkbox" name="consent" value="ja" required><span>${t(FORM.ok)} <a href="${u('privacy')}">${t(FORM.pr)}</a>.</span></label>
<button class="btn" type="submit"><span>${t(CONTACT.send)}</span></button><p class="status" role="status"></p></form><p class="small">${t(CONTACT.direct)} <a href="mailto:info@buuren.ai">info@buuren.ai</a></p>`, { night: 1, cls: 'top contact', long: false }),
    privacy: () => sheet(`<div class="prose"><h1>${t(UI.privacy)}</h1>${PRIVACY[L]}</div>`, 'plain'),
    thanks: () => win('ask', `${h1(t(THANKS[0]))}${p(THANKS[1], 'lead')}<div class="acts">${btn('home', UI.home)}</div>`, { night: 1, cls: 'top', long: false }),
    lost: () => win('lost', `<h1>Deze pagina bestaat niet.</h1><p lang="en">This page does not exist.</p><p lang="es">Esta página no existe.</p><div class="acts"><a class="btn" href="/"><span>Nederlands</span></a><a class="go" href="/en/"><span>English</span>${arrow}</a><a class="go" href="/es/"><span>Español</span>${arrow}</a></div>`, { night: 1, cls: 'top', long: false }),
    demo: () => `<div class="app" data-app data-dir="${dir}"><section class="gate"><h1>${t(DEMO.gH)}</h1>${p(DEMO.gP)}<div class="acts"><button type="button" class="btn" data-enter><span>${t(DEMO.gB)}</span></button><a class="go" href="${u('platform')}"><span>${t(DEMO.back)}</span>${arrow}</a></div><noscript><p>${t(UI.noscript)}</p></noscript></section><section class="desk" hidden></section></div>`
  }[id]();

  const demo = id === 'demo', nf = demo || id === 'thanks' || id === 'lost', [ti, de] = id === 'lost' ? ['404 | Buuren.AI', ''] : META[id].map(t), here = id === 'lost' ? '' : BASE + u(id);
  const langs = `<details class="lang"><summary aria-label="${t(UI.lang)}: ${lang.name}"><span>${lang.code.toUpperCase()}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><ul>${LANGS.map((x, i) => `<li>${i === L ? `<span aria-current="true">${x.name}</span>` : `<a href="${id === 'lost' ? x.root : url(id, i)}" hreflang="${x.code}" lang="${x.code}" data-hard>${x.name}</a>`}</li>`).join('')}</ul></details>`;
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'Organization', '@id': BASE + '/#organization', name: 'Buuren.AI', url: BASE + '/', logo: BASE + '/icon-512.png', slogan: UI.rights, description: t(META.home[1]), email: 'info@buuren.ai', founder: { '@type': 'Person', name: TEAM[0].name }, areaServed: ['NL', 'CA', 'US', 'MX'], knowsLanguage: ['nl', 'en', 'es'] }, { '@type': 'WebPage', '@id': here + '#webpage', url: here, name: ti, description: de, inLanguage: lang.code, about: { '@id': BASE + '/#organization' } }, ...id === 'home' ? [] : [{ '@type': 'BreadcrumbList', itemListElement: [['Buuren.AI', BASE + u('home')], [ti.split(' | ')[0], here]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) }]] };
  return `<!DOCTYPE html>
<html lang="${lang.code}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${ti}</title>
${de ? `<meta name="description" content="${esc(de)}">` : ''}
${nf ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${here}">
${LANGS.map((x, i) => `<link rel="alternate" hreflang="${x.code}" href="${BASE + url(id, i)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${BASE + url(id, 1)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Buuren.AI"><meta property="og:url" content="${here}"><meta property="og:title" content="${esc(ti)}"><meta property="og:description" content="${esc(de)}"><meta property="og:image" content="${BASE}/assets/og.jpg"><meta property="og:locale" content="${lang.locale}"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld)}</script>`}
<meta name="theme-color" content="#dfe4e8">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon.png" sizes="48x48"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/geologica.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/style.css?${v}">
<script type="module" src="/assets/app.js?${v}"></script>
</head>
<body data-page="${id}" data-l="${L}"${demo ? ' class="demo"' : ''}>
<a class="skip" href="#main">${t(UI.skip)}</a>
<canvas id="world" aria-hidden="true"></canvas><div id="tags" aria-hidden="true"></div>
<header class="bar"><a class="logo" href="${u('home')}" aria-label="${t(UI.home)}">${mark}<span>Buuren.AI</span></a>
${demo ? `<a class="exit" href="${u('platform')}">${t(DEMO.back)}</a>` : `<nav id="nav" aria-label="${t(UI.main)}"><ul>${Object.entries(NAV).map(([k, x]) => `<li><a href="${u(k)}"${k === id ? ' aria-current="page"' : ''}>${t(x)}</a></li>`).join('')}</ul></nav>`}
<div class="tools">${langs}${demo ? '' : `<a class="btn small" href="${u('contact')}"><span>${t(UI.contact)}</span></a><button type="button" class="burger" aria-expanded="false" aria-controls="nav"><i></i><span>${t(UI.menu)}</span></button>`}</div></header>
<main id="main" tabindex="-1">${body}</main>
${demo ? '' : `<footer class="end"><div class="wrap"><p class="slogan" lang="en">${UI.rights}</p><nav aria-label="Buuren.AI"><ul>${[...Object.entries(NAV), ['contact', UI.contact], ['privacy', UI.privacy]].map(([k, x]) => `<li><a href="${u(k)}">${t(x)}</a></li>`).join('')}</ul></nav><p class="firm">© 2026 Buuren.AI<br>${FIRM.street}, ${FIRM.city}${t(UI.abroad)}<br>KvK ${FIRM.kvk}, ${t(UI.vat)} ${FIRM.vat}<br><a href="mailto:info@buuren.ai">info@buuren.ai</a></p></div></footer>`}
<a class="proto" href="${u('platform', '#status')}"><i></i><span>${t(UI.protoS)}<b>${t(UI.proto).replace(t(UI.protoS), '')}</b></span></a>
</body>
</html>
`;
}
/* wat de browser per taal nodig heeft om de onderdelen te laten bewegen */
export const lite = L => { const t = a => a[L], srcs = Object.fromEntries(Object.entries(SRC).map(([k, s]) => [k, [t(s.naam), s.url]])); return {
  land: map(LAND, t), verdict: VERDICT.map(t), source: t(UI.source), demo: url('demo', L), contact: url('contact', L),
  news: NEWS.items.map(x => ({ at: x.at, hot: x.hot, fact: t(x.fact), out: x.out.map(t), src: x.src })), cmp: COMPARE.m.map(m => ({ val: m.val, heat: m.heat, fig: m.fig?.map(t), model: m.model, p: t(m.p), src: m.src })), reg: MARKETS.r.map(r => ({ c: r[0], s: r[1], p: t(r[3]), src: r[4], names: r[5].map(t) })),
  src: srcs, form: { busy: t(FORM.busy), callH: t(FORM.callH), callP: t(FORM.callP), askP: t(FORM.askP), bad: t(FORM.bad) }
}; };
const map = (o, f) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, f(v, k)]));
const deep = (o, L) => Array.isArray(o) ? o.length === 3 && o.every(x => typeof x === 'string') ? o[L] : o.map(x => deep(x, L)) : o && typeof o === 'object' ? map(o, (x, k) => k === 'bronnen' && typeof x[0] === 'string' ? x : deep(x, L)) : o;
/* de inhoud van de demo, alleen geladen op die pagina */
export const full = (L, PLANS) => ({ T: deep(DEMO, L), U: deep(UI, L), S: { ...deep(SCAN, L) }, P: deep(PLANS, L), sectors: deep(D.SECTORS, L), agr: deep(D.AGREEMENTS, L), opp: deep(D.OPP, L), flow: deep(D.FLOW, L), reqOut: deep(D.REQ_OUT, L), reqIn: deep(D.REQ_IN, L), rec: map(D.RECOMMEND, a => a.map(x => x[L])), local: deep(D.LOCAL, L), localNL: ['Nederlanders zijn direct en komen snel ter zake. Plan afspraken ruim vooruit en kom op tijd. In het zakenleven kun je vrijwel overal in het Engels terecht.', 'The Dutch are direct and get to the point quickly. Plan meetings well ahead and be on time. English is widely used in business.', 'Los neerlandeses son directos y van pronto al grano. Agende las reuniones con bastante anticipación y sea puntual. En los negocios puede usar el inglés casi en todas partes.'][L], landen: deep(LAND, L), verdict: VERDICT.map(a => a[L]), contact: url('contact', L), src: lite(L).src });
