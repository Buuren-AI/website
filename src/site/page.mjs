import { COPY as C, LANGS } from './copy.js';
import { DATA as D } from './data.js';
import { examples } from './choose.js';
import { GOALS, maak } from './eigen.js';
import { SCAN, landRows, signal } from './scan.js';
export const SECT = Object.keys(D.SECTORS);
export function page(L, v, demo = false) {
  const t = a => a[L], lang = LANGS[L], { root, dir } = lang, f = C.f, d = C.demo, w = C.who, self = root + (demo ? 'demo/' : ''), ti = t(demo ? C.demoTitle : C.title), de = t(demo ? C.demoDesc : C.desc);
  const IDS = ['start', 'vertrek', 'mist', 'antwoord', 'koers', 'loods', 'landen', 'demo', 'samen', 'aanbod', 'aan-boord'], LANDS = ['can', 'usa', 'mex'];
  const ch = (i, cls, body) => `\n<section class="ch ${cls}" id="${IDS[i]}" data-ch="${i}"><div class="stick">${body}</div></section>`;
  /* het rode label hoort bij de kop: zo zegt de kop ook zonder beeld waar het over gaat */
  const head = (h, k) => `<h2>${k ? `<span class="k">${t(k)}</span> ` : ''}${t(h)}</h2>`;
  const story = (i, cls, h, p, k, more = '') => ch(i, cls, `<div class="txt">${head(h, k)}<p>${t(p)}</p>${more}</div>`);
  const icon = (p, s = 20) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${p}"/></svg>`;
  const dirs = `<div class="dir" role="group" aria-label="${t(C.dir)}">${['out', 'in'].map(k => `<button type="button" data-dir="${k}" aria-pressed="${k === dir}">${t(C[k])}</button>`).join('')}</div>`;
  /* taalmenu, werkt ook zonder script; main.js en demo.js zetten achter de links de plek en de keuzes van de bezoeker */
  const langs = (sub = '') => `<details class="taal"><summary aria-label="${t(C.lang)}: ${lang.name}">${lang.code.toUpperCase()}${icon('M6 9l6 6 6-6', 16)}</summary><ul>${LANGS.map(x => `<li>${x === lang ? `<span aria-current="true">${x.name}</span>` : `<a class="lg" href="${x.root}${sub}" hreflang="${x.code}" lang="${x.code}">${x.name}</a>`}</li>`).join('')}</ul></details>`;
  /* zo staat het keuzescherm van de demo klaar */
  const own = { cs: dir === 'out' ? ['can', 'usa', 'mex'] : [lang.start[0]], s: lang.start[1], dir, goal: GOALS[0] };
  const panel = c => `
    <div class="panel ${c}" data-country="${c}" inert>
      <div class="band"><button type="button" class="bk" data-map>${icon('M15 5l-7 7 7 7', 18)}${t(C.toMap)}</button><h2 tabindex="-1">${t(C.countries[c])}</h2><p class="intro" data-for="out"${dir === 'out' ? '' : ' hidden'}>${t(C.intro[c])}</p><p class="intro" data-for="in"${dir === 'in' ? '' : ' hidden'}>${t(C.introIn[c])}</p></div>
      <div class="body">${dirs}
        <div class="menu"><h3>${t(C.pick)}</h3><ul>${SECT.map(s => `<li><button type="button" data-s="${s}">${t(D.SECTORS[s])}</button></li>`).join('')}</ul></div>
        <div class="ans" hidden tabindex="-1"></div>
      </div>
      <div class="hop" role="group" aria-label="${t(C.country)}">${LANDS.map(x => `<button type="button" class="${x}" data-land="${x}"${x === c ? ' aria-current="true"' : ''}>${t(C.countries[x])}</button>`).join('')}</div>
    </div>`;
  /* bedrijfsgegevens voor zoekmachines. Alleen wat klopt: het platform en de prijzen staan er pas in als ze te koop zijn */
  const facts = () => { const B = 'https://buuren.ai', org = { '@id': B + '/#organization' }, url = B + self; return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', ...org, name: 'Buuren.AI', url: B + '/', logo: B + '/icon-512.png', slogan: C.slogan, description: t(C.desc), email: 'info@buuren.ai', identifier: { '@type': 'PropertyValue', propertyID: 'KvK', value: C.firm.kvk }, founder: { '@type': 'Person', name: w.team[0].name, jobTitle: t(C.founder) }, areaServed: ['NL', 'CA', 'US', 'MX'], knowsLanguage: ['nl', 'en', 'es'] },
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
<meta name="theme-color" content="#1b2a49">
<link rel="icon" href="/favicon.ico?v=2" sizes="32x32">
<link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">
<link rel="preload" href="/assets/sea/redhat-display.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/sea/still/${demo ? 'landen' : 'start'}.jpg" as="image" media="(min-aspect-ratio:4/5)">
<link rel="preload" href="/assets/sea/still/${demo ? 'landen' : 'start'}-tall.jpg" as="image" media="not all and (min-aspect-ratio:4/5)">
<link rel="stylesheet" href="/assets/sea/style.css?${v}">
<script type="module" src="/assets/sea/app.js?${v}"></script>
<script type="application/ld+json">${JSON.stringify(facts())}</script>
</head>
<body data-tone="light"${demo ? ' class="demo"' : ''}>
${demo ? '' : `<a class="skip" href="#start">${t(C.skip)}</a>`}
<div id="poster" aria-hidden="true"></div>
<canvas id="sea" aria-hidden="true"></canvas>
<div id="marks" aria-hidden="true"></div>
<p id="live" class="sr" role="status"></p>
<div id="app" role="dialog" aria-modal="true" aria-label="Demo"${demo ? ' data-v="maak"' : ' hidden'}>
  <div class="bar"><a class="logo" href="${root}" data-close aria-label="Buuren.AI"></a><b>${t(d.scan)}</b><span class="tag"></span>${langs('demo/')}<a class="x" href="${root}" data-close>${t(C.demo.close)}</a></div>
  <div class="work" tabindex="-1">${demo ? maak(L, own, 'h1') : ''}</div>
</div>
${demo ? '<template id="site">' : ''}<header>
  <a class="logo" href="#start" aria-label="${t(C.home)}"></a>
  <nav aria-label="Buuren.AI">
    <a href="${root}demo/" data-demo>${t(C.nav[0])}</a><a class="wide" href="#aanbod">${t(C.nav[1])}</a><a class="about" href="#over">${t(w.lab)}</a>
    ${langs()}
    <a class="btn" href="#aan-boord" data-int="call">${t(C.contact)}</a>
  </nav>
</header>
<main>${ch(0, 'hero', `<div class="txt"><h1><span class="over">${t(C.over)}</span> <span class="far">${t(C.h1a)}</span> <span class="far2">${t(C.h1b)}</span> <span class="near">${t(C.h1c)}</span></h1><p>${t(C.lead)}</p><form class="prompt" action="${root}demo/"><label class="sr" for="vraag">${t(C.ask)}</label><input id="vraag" maxlength="800" autocomplete="off" enterkeyhint="go" placeholder="${t(C.ask)}"><button class="btn big main" type="submit">${t(C.tryDemo)}</button></form><div class="acts"><a class="btn line" href="#aan-boord" data-int="call">${t(C.call)}</a></div></div>`)}
${story(1, '', C.c1h, C.c1p)}${story(2, 'right ink', C.c2h, C.c2p, C.c2k)}
${story(3, 'right', C.c3h, C.c3p, C.c3k, `<div class="paper qa"><p class="lab">${t(SCAN.kort)}</p><p class="q">${t(SCAN.vraag)}</p>${landRows(L)}<div class="acts"><a class="btn main" href="${root}demo/" data-demo>${t(d.h)}</a><a class="txtb" href="${root}demo/?v=voorbeeld" data-demo="scan">${t(C.toScan)}</a></div></div>`)}
${story(4, 'right', C.c4h, C.c4p, C.c4k, `<div class="paper qa sein">${signal(L)}</div>`)}${story(5, 'right ink', C.c5h, C.c5p, C.c5k, `<div class="paper loods"><h3>${t(C.mx.h)}</h3><ul>${C.mx.li.map(x => `<li>${t(x)}</li>`).join('')}</ul><p>${t(C.mx.p)} <a href="#over">${t(w.lab)}</a></p></div>`)}
${ch(6, 'land', `<div class="txt">${head(C.c6h, C.c6k)}<p>${t(C.c6p)}</p>${dirs}<div class="go">${LANDS.map(c => `<button type="button" class="${c}" data-land="${c}" data-hover="${c}">${t(C.countries[c])}</button>`).join('')}</div><p class="small">${t(C.later)}</p></div>${LANDS.map(panel).join('')}`)}
${ch(7, 'try', `<div class="txt">${head(C.cdh, C.cdk)}<p>${t(C.cdp)}</p>
  <div class="paper keus"><form class="prompt" action="${root}demo/"><label class="lab" for="vraag2">${t(d.steps.q)}</label><textarea id="vraag2" rows="2" maxlength="800" placeholder="${t(d.ph)}"></textarea><button class="btn main" type="submit">${t(d.h)}</button></form><div class="of"><p class="lab">${t(d.exH)}</p><a class="txtb" href="${root}demo/#voorbeelden" data-demo="voorbeelden">${t(d.more)}</a></div>${examples(L, 3)}</div></div>`)}
${ch(8, '', `<div class="txt w"><h2>${t(C.c10h)}</h2><p>${t(C.c10p)}</p><dl class="paper">${C.pts.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl></div>`)}
${ch(9, 'offer', `<div class="full"><div class="head"><h2>${t(C.c11h)}</h2><p>${t(C.c11p)}</p></div>
  <div class="tickets"><div class="uitleg"><p class="k">${t(C.soon)}</p><h3>${t(C.watch)}</h3><p>${t(C.soonP)}</p></div>${C.plans.map(([n, p, per, who, li, go], i) => `<article class="t${i}"><div><h4>${t(n)}</h4><p>${t(who)}</p><ul>${li.map(x => `<li>${t(x)}</li>`).join('')}</ul></div><footer><strong>${t(p)}</strong><span>${t(per)}</span><a class="btn" href="#aan-boord" data-int="assistant" data-for-plan="${t(n)}">${t(go)}</a></footer></article>`).join('')}</div>
  <div class="paper hulp"><div class="uitleg"><p class="k">${t(C.avail)}</p><h3>${t(C.helpH)}</h3><p>${t(C.helpP)}</p><p class="note">${t(C.helpS)}</p></div>${C.offers.map((o, i) => `<section><h4>${t(o.h)}</h4><p class="prijs"><strong>${t(o.price)}</strong> <span>${t(o.per)}</span></p>${o.p ? `<p class="krijg">${t(o.p)}</p>` : `<ul>${o.li.map(x => `<li>${t(x)}</li>`).join('')}</ul>`}<a class="btn" href="#aan-boord" data-int="${['call', 'scan'][i]}">${t(o.go)}</a></section>`).join('')}</div>
  <div class="paper who" id="over"><div class="us"><div><p class="lab">${t(w.lab)}</p><h3>${t(w.h)}</h3></div><p>${t(w.p)}</p></div>
  <div class="team">${w.team.map(m => `<div><h4>${m.name}</h4><p class="role">${t(m.role)}</p><p>${t(m.p)}</p></div>`).join('')}</div><p class="creed">${t(w.end)}</p></div></div>`)}
${ch(10, 'join', `<div class="txt w"><h2>${t(C.c12h)}</h2><p>${t(C.c12p)}</p>
  <div class="paper sheet"><form id="aanmelden" name="${lang.form}" method="POST" action="${root}${lang.thanks}" data-netlify="true" netlify-honeypot="website">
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
  <ol id="stops">${IDS.map((id, i) => `<li><a href="#${id}"${i ? '' : ' aria-current="step"'}><i></i><span>${t(C.stops[i])}</span></a></li>`).join('')}<li class="ook"><a href="#over"><i></i><span>${t(w.lab)}</span></a></li><li class="boot" aria-hidden="true"></li></ol>
  <button class="step next" type="button" data-d="1"><span>${t(C.next)}</span>${icon('M9 5l7 7-7 7')}</button>
</nav>
<footer class="end"><span>© 2026 Buuren.AI</span><span lang="en">${C.slogan}</span><a href="mailto:info@buuren.ai">info@buuren.ai</a><a href="${root}privacy.html">${t(C.privacy)}</a><a href="#over">${t(w.lab)}</a><span class="firm"><span>${C.firm.street}, ${C.firm.city}${t(C.abroad)}</span><span>KvK ${C.firm.kvk}</span><span>${t(C.vat)} ${C.firm.vat}</span></span></footer>${demo ? '</template>' : ''}
</body>
</html>
`;
}
