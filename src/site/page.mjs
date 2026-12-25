import { COPY as C } from './copy.js';
export function page(L, v, demo = false) {
  const t = a => a[L], en = L === 1, root = en ? '/en/' : '/', f = C.f, d = C.demo, self = root + (demo ? 'demo/' : ''), ti = demo ? `${t(d.name)}, demo | Buuren.AI` : t(C.title);
  const ch = (i, id, cls, body) => `\n<section class="ch ${cls}" id="${id}" data-ch="${i}"><div class="stick">${body}</div></section>`;
  const story = (i, id, cls, h, p, k) => ch(i, id, cls, `<div class="txt">${k ? `<p class="k">${t(k)}</p>` : ''}<h2>${t(h)}</h2><p>${t(p)}</p></div>`);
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
<meta name="theme-color" content="#eef1f4">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/sea/redhat-display.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/sea/style.css?${v}">
<script type="module" src="/assets/sea/app.js?${v}"></script>
</head>
<body${demo ? ' class="demo"' : ''}>
<a class="skip" href="#start">${t(C.skip)}</a>
<canvas id="sea" aria-hidden="true"></canvas>
<div id="marks" aria-hidden="true"></div>
<header>
  <a class="logo" href="#start" aria-label="${t(C.home)}"></a>
  <nav>
    <a class="wide" href="${root}demo/" data-demo>${t(C.nav[0])}</a><a class="wide" href="#landen">${t(C.nav[1])}</a><a class="wide" href="#abonnementen">${t(C.nav[2])}</a>
    <a class="lg" href="${en ? '/' : '/en/'}" hreflang="${en ? 'nl' : 'en'}" lang="${en ? 'nl' : 'en'}" aria-label="${t(C.other)}">${en ? 'NL' : 'EN'}</a>
    <a class="btn" href="#wachtlijst">${t(C.join)}</a>
  </nav>
</header>
<div id="app" role="dialog" aria-modal="true" aria-label="${t(d.name)}"${demo ? '' : ' hidden'}>
  <div class="bar"><a class="logo" href="${root}" data-close aria-label="Buuren.AI"></a><b>${t(d.name)}</b><span class="tag">${t(d.tag)}</span><a class="x" href="${root}" data-close>${t(d.close)}</a></div>
  <div class="ask"></div>
  <div class="work" tabindex="-1"><noscript>JavaScript</noscript></div>
  <div class="map" title="${t(d.map)}"></div>
</div>
<main>${ch(0, 'start', 'hero', `<div class="txt"><h1><span>${t(C.h1a)} ${t(C.h1b)}</span> <span>${t(C.h1c)}</span></h1><p>${t(C.lead)}</p><div class="acts"><a class="btn big" href="${root}demo/" data-demo>${t(C.tryDemo)}</a><a class="btn big line" href="#overzicht">${t(C.start)}</a></div></div>`)}
${story(1, 'overzicht', 'right', C.c2h, C.c2p)}${story(2, 'antwoord', 'right', C.c3h, C.c3p, C.c3k)}${story(3, 'ter-plaatse', 'right', C.c5h, C.c5p, C.c5k)}${story(4, 'advies', '', C.c4h, C.c4p, C.c4k)}
${ch(5, 'landen', '', `<div class="txt"><h2>${t(C.c6h)}</h2><p>${t(C.c6p)}</p><ul class="lands">${['can', 'usa', 'mex'].map(c => `<li><a href="${root}demo/" data-demo="${c}"><b>${t(C.countries[c])}</b><span>${t(C.intro[c])}</span><i></i></a></li>`).join('')}</ul><p class="small">${t(C.later)}</p></div>`)}
<div class="solid">
<section class="how" id="werkwijze"><div class="full"><div class="head"><h2>${t(C.c10h)}</h2><p>${t(C.c10p)}</p></div><ol>${C.pts.map(([a, b]) => `<li><h3>${t(a)}</h3><p>${t(b)}</p></li>`).join('')}</ol></div></section>
<section class="plans" id="abonnementen"><div class="full"><div class="head"><h2>${t(C.c11h)}</h2><p>${t(C.c11p)}</p></div>
  <div class="cards">${C.plans.map(([n, p, per, who, li]) => `<article><h3>${t(n)}</h3><p>${t(who)}</p><p class="price"><strong>${t(p)}</strong>${per ? ` ${t(per)}` : ''}</p><ul>${li.map(x => `<li>${t(x)}</li>`).join('')}</ul><a class="btn line" href="#wachtlijst" data-int="assistant">${t(C.board)}</a></article>`).join('')}</div>
  <div class="adv"><h3>${t(C.advH)}</h3><p>${t(C.advP)}</p><a class="btn line" href="#wachtlijst" data-int="advice">${t(C.advB)}</a></div></div></section>
<section class="join" id="wachtlijst"><div class="full"><div><h2>${t(C.c12h)}</h2><p>${t(C.c12p)}</p></div>
  <form name="${en ? 'waitlist-en' : 'wachtlijst-nl'}" method="POST" action="${en ? '/en/thanks.html' : '/bedankt.html'}" data-netlify="true" netlify-honeypot="website">
    <input type="hidden" name="form-name" value="${en ? 'waitlist-en' : 'wachtlijst-nl'}"><input type="hidden" name="demo" value="">
    <p hidden><label>${t(f.hp)} <input name="website"></label></p>
    <div class="two"><label for="name">${t(f.name)}<input id="name" name="name" autocomplete="name" required></label><label for="org">${t(f.org)}<input id="org" name="organisation" autocomplete="organization" required></label></div>
    <label for="email">${t(f.email)}<input id="email" name="email" type="email" autocomplete="email" required></label>
    <fieldset><legend>${t(f.int)}</legend><label class="ck"><input type="checkbox" name="assistant" value="ja"> ${t(f.a)}</label><label class="ck"><input type="checkbox" name="advice" value="ja"> ${t(f.b)}</label></fieldset>
    <label for="question">${t(f.q)}<textarea id="question" name="question" rows="2" placeholder="${t(f.ph)}"></textarea></label>
    <label class="ck"><input type="checkbox" name="consent" value="ja" required><span>${t(f.ok)} <a href="${en ? '/en' : ''}/privacy.html">${t(f.pr)}</a>.</span></label>
    <button class="btn big" type="submit">${t(f.send)}</button>
  </form></div></section>
</div>
</main>
<footer class="end"><span>© 2026 Buuren.AI</span><span lang="en">${C.slogan}</span><a href="mailto:info@buuren.ai">info@buuren.ai</a><a href="${en ? '/en' : ''}/privacy.html">${en ? 'Privacy policy' : 'Privacyverklaring'}</a><span>KvK 98732633</span></footer>
</body>
</html>
`;
}
