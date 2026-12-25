import { COPY as C } from './copy.js';
import { DATA as D } from './data.js';
export const SECT = Object.keys(D.SECTORS);
export function page(L, v, demo = false) {
  const t = a => a[L], en = L === 1, root = en ? '/en/' : '/', f = C.f, d = C.demo, self = root + (demo ? 'demo/' : ''), ti = demo ? `${t(d.name)}, demo | Buuren.AI` : t(C.title);
  const ch = (i, id, cls, body) => `\n<section class="ch ${cls}" id="${id}" data-ch="${i}"><div class="stick">${body}</div></section>`;
  const story = (i, id, cls, h, p, k) => ch(i, id, cls, `<div class="txt">${k ? `<p class="k">${t(k)}</p>` : ''}<h2>${t(h)}</h2><p>${t(p)}</p></div>`);
  const country = (i, c) => ch(i, C.countries[c][0].toLowerCase().replace(/ /g, '-'), 'land ' + c, `
    <div class="panel" data-country="${c}">
      <h2>${t(C.countries[c])}</h2>
      <div class="dir" role="group" aria-label="${t(C.dir)}"><button type="button" data-dir="out" aria-pressed="true">${t(C.out)}</button><button type="button" data-dir="in" aria-pressed="false">${t(C.in)}</button></div>
      <div class="menu"><p class="intro">${t(C.intro[c])}</p><h3>${t(C.pick)}</h3>
        <ul>${SECT.map(s => `<li><button type="button" data-s="${s}">${t(D.SECTORS[s])}</button></li>`).join('')}</ul></div>
      <div class="ans" hidden tabindex="-1"></div>
    </div>`);
  return `<!DOCTYPE html>
<html lang="${en ? 'en' : 'nl'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${ti}</title>
<meta name="description" content="${t(C.desc)}">
<link rel="canonical" href="https://buuren.ai${self}">
<link rel="alternate" hreflang="nl" href="https://buuren.ai/${demo ? 'demo/' : ''}">
<link rel="alternate" hreflang="en" href="https://buuren.ai/en/${demo ? 'demo/' : ''}">
<link rel="alternate" hreflang="x-default" href="https://buuren.ai/en/${demo ? 'demo/' : ''}">
<meta property="og:type" content="website">
<meta property="og:url" content="https://buuren.ai${self}">
<meta property="og:title" content="${ti}">
<meta property="og:description" content="${t(C.desc)}">
<meta property="og:image" content="https://buuren.ai/assets/sea/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1b2a49">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/sea/redhat-display.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/sea/style.css?${v}">
<script type="module" src="/assets/sea/app.js?${v}"></script>
</head>
<body data-tone="light"${demo ? ' class="demo"' : ''}>
<a class="skip" href="#start">${t(C.skip)}</a>
<canvas id="sea" aria-hidden="true"></canvas>
<div id="marks" aria-hidden="true"></div>
${[[-1, C.prev, 'M15 5l-7 7 7 7'], [1, C.next, 'M9 5l7 7-7 7']].map(([d, l, p]) => `<button class="step ${d < 0 ? 'prev' : 'next'}" type="button" data-d="${d}" aria-label="${t(l)}" title="${t(l)}"${d < 0 ? ' disabled' : ''}><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${p}"/></svg></button>`).join('')}
<header>
  <a class="logo" href="#start" aria-label="${t(C.home)}"></a>
  <div class="route" aria-hidden="true"><span>${t(C.nl)}</span><i><b></b></i><span>${t(C.na)}</span></div>
  <nav>
    <a class="wide" href="${root}demo/" data-demo>${t(C.nav[0])}</a><a class="wide" href="#overzicht">${t(C.nav[1])}</a><a class="wide" href="#aanbod">${t(C.nav[2])}</a>
    <button type="button" id="sound" aria-pressed="false" aria-label="${t(C.sound)}" title="${t(C.sound)}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 10v4"/></svg></button>
    <a class="lg" href="${en ? '/' : '/en/'}" hreflang="${en ? 'nl' : 'en'}" lang="${en ? 'nl' : 'en'}" aria-label="${t(C.other)}">${en ? 'NL' : 'EN'}</a>
    <a class="btn" href="#aan-boord">${t(C.join)}</a>
  </nav>
</header>
<div id="app" role="dialog" aria-modal="true" aria-label="${t(d.name)}"${demo ? '' : ' hidden'}>
  <div class="bar"><a class="logo" href="${root}" data-close aria-label="Buuren.AI"></a><b>${t(d.name)}</b><span class="tag">${t(d.tag)}</span><a class="x" href="${root}" data-close>${t(C.demo.close)}</a></div>
  <div class="work" tabindex="-1"><noscript>JavaScript</noscript></div>
</div>
<main>${ch(0, 'start', 'hero', `<div class="txt"><h1><span class="far">${t(C.h1a)}</span> <span class="far2">${t(C.h1b)}</span> <span class="near">${t(C.h1c)}</span></h1><p>${t(C.lead)}</p><div class="acts"><a class="btn big" href="#vertrek">${t(C.start)}</a><a class="btn big line" href="${root}demo/" data-demo>${t(C.tryDemo)}</a></div><p class="how">${t(C.how)}</p></div>`)}
${story(1, 'vertrek', '', C.c1h, C.c1p)}${story(2, 'mist', 'right ink', C.c2h, C.c2p)}${story(3, 'antwoord', 'right', C.c3h, C.c3p, C.c3k)}${story(4, 'koers', 'right', C.c4h, C.c4p, C.c4k)}${story(5, 'loods', 'right ink', C.c5h, C.c5p, C.c5k)}
${ch(6, 'overzicht', '', `<div class="txt"><h2>${t(C.c6h)}</h2><p>${t(C.c6p)}</p><div class="go">${['can', 'usa', 'mex'].map(c => `<a class="${c}" data-hover="${c}" href="#${C.countries[c][0].toLowerCase().replace(/ /g, '-')}">${t(C.countries[c])}</a>`).join('')}</div><p class="small">${t(C.later)}</p></div>`)}
${country(7, 'can')}${country(8, 'usa')}${country(9, 'mex')}
${ch(10, 'demo', '', `<div class="txt"><h2>${t(C.cdh)}</h2><p>${t(C.cdp)}</p><a class="btn big" href="${root}demo/" data-demo>${t(C.tryDemo)}</a><p class="small">${t(C.cdn)}</p></div>`)}
${ch(11, 'samen', '', `<div class="txt w"><h2>${t(C.c10h)}</h2><p>${t(C.c10p)}</p><dl>${C.pts.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl></div>`)}
${ch(12, 'aanbod', 'offer', `<div class="full"><div class="head"><h2>${t(C.c11h)}</h2><p>${t(C.c11p)}</p></div>
  <div class="tickets">${C.plans.map(([n, p, per, who, li], i) => `<article class="t${i}"><div><h3>${t(n)}</h3><p>${t(who)}</p><ul>${li.map(x => `<li>${t(x)}</li>`).join('')}</ul></div><footer><strong>${t(p)}</strong>${per ? `<span>${t(per)}</span>` : ''}<a href="#aan-boord" data-int="assistant">${t(C.board)}</a></footer></article>`).join('')}</div>
  <div class="adv"><h3>${t(C.advH)}</h3><p>${t(C.advP)}</p><a class="btn line" href="#aan-boord" data-int="advice">${t(C.advB)}</a></div></div>`)}
${ch(13, 'aan-boord', 'join', `<div class="txt w"><h2>${t(C.c12h)}</h2><p>${t(C.c12p)}</p>
  <form name="${en ? 'waitlist-en' : 'wachtlijst-nl'}" method="POST" action="${en ? '/en/thanks.html' : '/bedankt.html'}" data-netlify="true" netlify-honeypot="website">
    <input type="hidden" name="form-name" value="${en ? 'waitlist-en' : 'wachtlijst-nl'}"><input type="hidden" name="demo" value="">
    <p hidden><label>${t(f.hp)} <input name="website"></label></p>
    <div class="two"><label for="name">${t(f.name)}<input id="name" name="name" autocomplete="name" required></label><label for="org">${t(f.org)}<input id="org" name="organisation" autocomplete="organization" required></label></div>
    <label for="email">${t(f.email)}<input id="email" name="email" type="email" autocomplete="email" required></label>
    <fieldset><legend>${t(f.int)}</legend><label class="ck"><input type="checkbox" name="assistant" value="ja"> ${t(f.a)}</label><label class="ck"><input type="checkbox" name="advice" value="ja"> ${t(f.b)}</label></fieldset>
    <label for="question">${t(f.q)}<textarea id="question" name="question" rows="2" placeholder="${t(f.ph)}"></textarea></label>
    <label class="ck"><input type="checkbox" name="consent" value="ja" required><span>${t(f.ok)} <a href="${en ? '/en' : ''}/privacy.html">${t(f.pr)}</a>.</span></label>
    <button class="btn big" type="submit">${t(f.send)}</button>
  </form></div>`)}
</main>
<footer class="end"><span>© 2026 Buuren.AI</span><span lang="en">${C.slogan}</span><a href="mailto:info@buuren.ai">info@buuren.ai</a><a href="${en ? '/en' : ''}/privacy.html">${en ? 'Privacy policy' : 'Privacyverklaring'}</a><span>KvK 98732633</span></footer>
</body>
</html>
`;
}
