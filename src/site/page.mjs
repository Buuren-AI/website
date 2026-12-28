import { COPY as C, LANGS } from './copy.js';
import { DATA as D } from './data.js';
import { LAND, examples, icon as pic, straks } from './choose.js';
import { PLANS } from './plans.js';
import { GOALS, maak } from './eigen.js';
import { SCAN, kort, signal } from './scan.js';
export const SECT = Object.keys(D.SECTORS);
export function page(L, v, demo = false) {
  const t = a => a[L], lang = LANGS[L], { root, dir } = lang, f = C.f, d = C.demo, w = C.who, self = root + (demo ? 'demo/' : ''), ti = t(demo ? C.demoTitle : C.title), de = t(demo ? C.demoDesc : C.desc);
  const IDS = ['start', 'thuismarkt', 'politiek', 'kansenscan', 'handelsassistent', 'bewaking', 'mexico', 'jouw-scan', 'advies', 'prijzen', 'contact'];
  const ch = (i, cls, body) => `\n<section class="ch ${cls}" id="${IDS[i]}" data-ch="${i}"><div class="stick">${body}</div></section>`;
  /* het rode label hoort bij de kop: zo zegt de kop ook zonder beeld waar het over gaat */
  const head = (h, k) => `<h2>${k ? `<span class="k">${t(k)}</span> ` : ''}${t(h)}</h2>`;
  const story = (i, cls, h, p, k, more = '') => ch(i, cls, `<div class="txt">${head(h, k)}<p>${t(p)}</p>${more}</div>`);
  const eerste = x => t(x).split(/(?<=\.) /)[0]; // de eerste zin van een tekst
  const icon = (p, s = 20) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${p}"/></svg>`;
  const dirs = `<div class="dir" role="group" aria-label="${t(C.dir)}">${['out', 'in'].map(k => `<button type="button" data-dir="${k}" aria-pressed="${k === dir}">${t(C[k])}</button>`).join('')}</div>`;
  /* taalmenu, werkt ook zonder script; main.js en demo.js zetten achter de links de plek en de keuzes van de bezoeker */
  const tabje = (a, i) => t(a) === t(C.stops[i]) ? t(a) : `<span class="lang">${t(a)}</span><span class="kort">${t(C.stops[i])}</span>`; // korte naam voor een telefoon
  const langs = (sub = '') => `<details class="taal"><summary aria-label="${t(C.lang)}: ${lang.name}">${lang.code.toUpperCase()}${icon('M6 9l6 6 6-6', 16)}</summary><ul>${LANGS.map(x => `<li>${x === lang ? `<span aria-current="true">${x.name}</span>` : `<a class="lg" href="${x.root}${sub}" hreflang="${x.code}" lang="${x.code}">${x.name}</a>`}</li>`).join('')}</ul></details>`;
  /* zo staat het keuzescherm van de demo klaar */
  const own = { s: lang.start[1], dir, goal: GOALS[0] };
  /* een stukje van een uitgewerkt koersplan: regels, kosten en de eerste stap */
  const plan = PLANS[`${LAND}-industry-out`], deel = [plan.eisen[0].tekst, plan.tarief.tekst, plan.stappen[0].tekst];
  const koersplan = `<div class="glas qa"><p class="lab">${t(d.deep)}</p><p class="q">${t(plan.titel)}</p><ol class="drie">${C.bakens.map((x, i) => `<li><i>${i + 1}</i><div><b>${t(x)}</b><p>${eerste(deel[i])}</p></div></li>`).join('')}</ol><div class="acts"><a class="btn main" href="${root}demo/?c=${LAND}&amp;s=industry&amp;d=out&amp;v=plan" data-plan="${LAND},industry,out">${t(C.toPlan)}</a></div></div>`;
  /* bedrijfsgegevens voor zoekmachines. Alleen wat klopt: het platform en de prijzen staan er pas in als ze te koop zijn */
  const facts = () => { const B = 'https://buuren.ai', org = { '@id': B + '/#organization' }, url = B + self; return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', ...org, name: 'Buuren.AI', url: B + '/', logo: B + '/icon-512.png', slogan: C.slogan, description: t(C.desc), email: 'info@buuren.ai', identifier: { '@type': 'PropertyValue', propertyID: 'KvK', value: C.firm.kvk }, founder: { '@type': 'Person', name: w.team[0].name, jobTitle: t(C.founder) }, areaServed: ['NL', 'MX'], knowsLanguage: ['nl', 'en', 'es'] },
    { '@type': 'WebSite', '@id': B + '/#website', name: 'Buuren.AI', url: B + '/', inLanguage: LANGS.map(x => x.code), publisher: org },
    { '@type': 'WebPage', '@id': url + '#webpage', url, name: ti, description: de, inLanguage: lang.code, isPartOf: { '@id': B + '/#website' }, about: org },
    ...demo ? [{ '@type': 'BreadcrumbList', itemListElement: [['Buuren.AI', B + root], [t(d.h), url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) }] : []] }; };
  return `<!DOCTYPE html>
<html lang="${lang.code}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${ti}</title>
<meta name="description" content="${de}">
<link rel="canonical" href="https://buuren.ai${self}">
${LANGS.map(x => `<link rel="alternate" hreflang="${x.code}" href="https://buuren.ai${x.root}${demo ? 'demo/' : ''}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="https://buuren.ai/en/${demo ? 'demo/' : ''}">
<meta property="og:type" content="website">
<meta property="og:url" content="https://buuren.ai${self}">
<meta property="og:title" content="${ti}">
<meta property="og:description" content="${de}">
<meta property="og:image" content="https://buuren.ai/assets/sea/og.jpg">
<meta property="og:image:alt" content="${t(C.ogAlt)}">
<meta property="og:locale" content="${lang.locale}">
${LANGS.filter(x => x !== lang).map(x => `<meta property="og:locale:alternate" content="${x.locale}">`).join('\n')}
<meta property="og:site_name" content="Buuren.AI">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0a1730">
<link rel="icon" href="/favicon.ico?v=2" sizes="32x32">
<link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">
<link rel="preload" href="/assets/sea/redhat-display.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/sea/still/${demo ? 'jouw-scan' : 'start'}.jpg" as="image" media="(min-aspect-ratio:4/5)">
<link rel="preload" href="/assets/sea/still/${demo ? 'jouw-scan' : 'start'}-tall.jpg" as="image" media="not all and (min-aspect-ratio:4/5)">
<link rel="stylesheet" href="/assets/sea/style.css?${v}">
<script type="module" src="/assets/sea/app.js?${v}"></script>
<script type="application/ld+json">${JSON.stringify(facts())}</script>
</head>
<body${demo ? ' class="demo"' : ''}>
${demo ? '' : `<a class="skip" href="#start">${t(C.skip)}</a>`}
<div id="poster" aria-hidden="true"></div>
<canvas id="sea" aria-hidden="true"></canvas>
<div id="marks" aria-hidden="true"></div>
<p id="live" class="sr" role="status"></p>
<div id="app" role="dialog" aria-modal="true" aria-label="Demo"${demo ? ' data-v="maak"' : ' hidden'}>
  <div class="bar"><a class="logo" href="${root}" data-close aria-label="Buuren.AI"></a><div class="delen" role="group" aria-label="${t(d.delen)}"><button type="button" data-deel="scan" aria-pressed="true">${tabje(d.scan, 3)}</button><button type="button" data-deel="plan" aria-pressed="false">${tabje(d.name, 4)}</button></div><span class="tag"></span>${langs('demo/')}<a class="x" href="${root}" data-close>${t(C.demo.close)}</a></div>
  <div class="work" tabindex="-1">${demo ? maak(L, own, 'h1') : ''}</div>
</div>
${demo ? '<template id="site">' : ''}<header>
  <a class="logo" href="#start" aria-label="${t(C.home)}"></a>
  <nav aria-label="Buuren.AI">
    <a href="${root}demo/" data-demo>${t(C.nav[0])}</a><a class="wide" href="#prijzen">${t(C.nav[1])}</a><a class="about" href="#over">${t(w.lab)}</a>
    ${langs()}
    <a class="btn" href="#contact" data-int="call">${t(C.contact)}</a>
  </nav>
</header>
<main>${ch(0, 'hero', `<div class="txt"><h1><span class="over">${t(C.over)}</span> <span class="far">${t(C.h1a)}</span> <span class="far2">${t(C.h1b)}</span> <span class="near">${t(C.h1c)}</span></h1><p>${t(C.lead)}</p><form class="prompt" action="${root}demo/"><label class="sr" for="vraag">${t(C.ask)}</label><input id="vraag" maxlength="800" autocomplete="off" enterkeyhint="go" placeholder="${t(C.ask)}"><button class="btn big main" type="submit">${t(C.tryDemo)}</button></form><div class="acts"><a class="btn line" href="#contact" data-int="call">${t(C.call)}</a></div></div>`)}
${story(1, '', C.c1h, C.c1p)}${story(2, 'right', C.c2h, C.c2p, C.c2k)}
${story(3, 'right', C.c3h, C.c3p, C.c3k, `<div class="glas qa"><p class="lab">${t(SCAN.kort)}</p><p class="q">${t(SCAN.vraag)}</p>${kort(L)}<div class="acts"><a class="btn main" href="${root}demo/" data-demo>${t(d.h)}</a><a class="txtb" href="${root}demo/?v=voorbeeld" data-demo="scan">${t(C.toScan)}</a></div></div>`)}
${story(4, 'right', C.c4ah, C.c4ap, C.c4ak, koersplan)}
${story(5, 'right', C.c4h, C.c4p, C.c4k, `<div class="glas qa sein">${signal(L)}</div>`)}
${ch(6, 'kaart', `<div class="txt"><div class="kies">${head(C.c6h, C.c6k)}<p>${t(C.c6p)}</p>${dirs}<div class="secs" role="group" aria-label="${t(C.pick)}">${SECT.map(s => `<button type="button" data-s="${s}">${pic(s)}<span>${t(D.SECTORS[s])}</span></button>`).join('')}</div>${straks(L)}</div><div class="ans glas" hidden tabindex="-1"></div></div>`)}
${ch(7, 'try', `<div class="txt">${head(C.cdh, C.cdk)}<p>${t(C.cdp)}</p>
  <div class="glas keus"><form class="prompt" action="${root}demo/"><label class="lab" for="vraag2">${t(d.steps.q)}</label><textarea id="vraag2" rows="2" maxlength="800" placeholder="${t(d.ph)}"></textarea><button class="btn main" type="submit">${t(d.h)}</button></form><p class="lab of">${t(d.exH)}</p>${examples(L)}</div></div>`)}
${story(8, 'right', C.c5h, C.c5p, C.c5k, `<div class="glas loods"><h3>${t(C.mx.h)}</h3><ul>${C.mx.li.map(x => `<li>${t(x)}</li>`).join('')}</ul><p>${t(C.mx.p)} <a href="#over">${t(w.lab)}</a></p></div>`)}
${ch(9, 'offer', `<div class="full"><div class="head"><h2>${t(C.c11h)}</h2><p>${t(C.c11p)}</p></div>
  <div class="rijp"><div class="uitleg"><p class="k">${t(C.soon)}</p><h3>${t(C.watch)}</h3><p>${t(C.soonP)}</p></div>${C.plans.map(([n, pr, per, who, li, go], i) => `<article class="glas t${i}"><h4>${t(n)}</h4><p class="wie">${t(who)}</p><p class="prijs"><strong>${t(pr)}</strong> <span>${t(per)}</span></p><ul>${li.map(x => `<li>${t(x)}</li>`).join('')}</ul><a class="btn main" href="#contact" data-int="assistant" data-for-plan="${t(n)}">${t(go)}</a></article>`).join('')}</div>
  <div class="rijp hulp"><div class="uitleg"><p class="k">${t(C.avail)}</p><h3>${t(C.helpH)}</h3><p>${t(C.helpP)}</p><p class="note">${t(C.helpS)}</p></div>${C.offers.map((o, i) => `<article class="glas"><h4>${t(o.h)}</h4><p class="prijs"><strong>${t(o.price)}</strong> <span>${t(o.per)}</span></p>${o.p ? `<p class="krijg">${t(o.p)}</p>` : `<ul>${o.li.map(x => `<li>${t(x)}</li>`).join('')}</ul>`}<a class="btn line" href="#contact" data-int="${['call', 'scan'][i]}">${t(o.go)}</a></article>`).join('')}</div>
  <div class="glas who" id="over"><div class="us"><div><p class="lab">${t(w.lab)}</p><h3>${t(w.h)}</h3></div><p>${t(w.p)}</p></div>
  <div class="team">${w.team.map(m => `<div><h4>${m.name}</h4><p class="role">${t(m.role)}</p><p>${t(m.p)}</p></div>`).join('')}</div><p class="creed">${t(w.end)}</p></div></div>`)}
${ch(10, 'join', `<div class="txt w"><h2>${t(C.c12h)}</h2><p>${t(C.c12p)}</p>
  <div class="glas sheet"><form id="aanmelden" name="${lang.form}" method="POST" action="${root}${lang.thanks}" data-netlify="true" netlify-honeypot="website">
    <input type="hidden" name="form-name" value="${lang.form}"><input type="hidden" name="demo" value="">
    <p hidden><label>${t(f.hp)} <input name="website"></label></p>
    <div class="mine" hidden><p><span class="lab">${t(f.plan)}</span><b></b></p><button type="button" aria-label="${t(f.drop)}" title="${t(f.drop)}">${icon('M6 6l12 12M18 6L6 18', 18)}</button></div>
    <div class="two"><label for="name">${t(f.name)}<input id="name" name="name" autocomplete="name" required></label><label for="email">${t(f.email)}<input id="email" name="email" type="email" autocomplete="email" required></label></div>
    <label for="org">${t(f.orgO)}<input id="org" name="organisation" autocomplete="organization"></label>
    <fieldset><legend>${t(f.int)}</legend>${[['call', f.c], ['scan', f.scan], ['advice', f.b], ['assistant', f.a]].map(([n, x]) => `<label class="ck"><input type="checkbox" name="${n}" value="ja"> ${t(x)}</label>`).join('')}</fieldset>
    <label for="question">${t(f.q)}<textarea id="question" name="question" rows="2" placeholder="${t(f.ph)}"></textarea></label>
    <label class="ck"><input type="checkbox" name="consent" value="ja" required><span>${t(f.ok)} <a href="${root}privacy.html">${t(f.pr)}</a>.</span></label>
    <button class="btn big main" type="submit">${t(f.sendN)}</button><p class="prom"><b>${t(f.prom)}</b> ${t(f.promP)}</p><p class="status" role="status"></p>
  </form><div class="after"><h3>${t(f.next)}</h3><ul>${f.nextL.map(x => `<li>${t(x)}</li>`).join('')}</ul></div></div></div>`)}
</main>
<nav class="reis" aria-label="${t(C.trip)}">
  <button class="step prev" type="button" data-d="-1" disabled>${icon('M15 5l-7 7 7 7')}<span>${t(C.prev)}</span></button>
  <button class="hier" type="button" aria-expanded="false" aria-controls="stops"><span class="nr">1 / ${IDS.length}</span><b>${t(C.stops[0])}</b>${icon('M6 15l6-6 6 6', 16)}</button>
  <ol id="stops">${IDS.map((id, i) => `<li><a href="#${id}"${i ? '' : ' aria-current="step"'}><i></i><span>${t(C.stops[i])}</span></a></li>`).join('')}<li class="ook"><a href="#over"><i></i><span>${t(w.lab)}</span></a></li></ol>
  <button class="step next" type="button" data-d="1"><span>${t(C.next)}</span>${icon('M9 5l7 7-7 7')}</button>
</nav>
<footer class="end"><span>© 2026 Buuren.AI</span><span lang="en">${C.slogan}</span><a href="mailto:info@buuren.ai">info@buuren.ai</a><a href="${root}privacy.html">${t(C.privacy)}</a><a href="#over">${t(w.lab)}</a><span class="firm"><span>${C.firm.street}, ${C.firm.city}${t(C.abroad)}</span><span>KvK ${C.firm.kvk}</span><span>${t(C.vat)} ${C.firm.vat}</span></span></footer>${demo ? '</template>' : ''}
</body>
</html>
`;
}
