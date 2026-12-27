/* Controleert concept A: elke pagina in drie talen, links, koppen, breedte, talen, de interacties, het formulier en de versie zonder 3D.
   Gebruik: npm run a:test (vereist Playwright). */
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { LANGS, PAGES } from './copy.mjs';
import * as COPY from './copy.mjs';
import { url } from './pages.mjs';
import { judge, KEYS } from './model.mjs';
const { chromium } = createRequire(import.meta.url)('playwright'), pub = new URL('../../public', import.meta.url).pathname, bad = [], ok = (c, m) => { if (!c) bad.push(m); };
const MIME = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', woff2: 'font/woff2', webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', json: 'application/json' }, file = u => { let f = pub + decodeURIComponent(u.split(/[?#]/)[0]); if (existsSync(f) && statSync(f).isDirectory()) f += '/index.html'; return existsSync(f) ? f : null; };
const CSP = readFileSync(new URL('../../netlify.toml', import.meta.url), 'utf8').match(/Content-Security-Policy = "([^"]+)"/)[1];
let posted = null; const srv = createServer((q, a) => { if (q.method === 'POST') { let b = ''; q.on('data', d => { b += d; }); q.on('end', () => { posted = b; a.end('ok'); }); return; } const f = file(q.url); if (!f) { a.statusCode = 404; return a.end(); } a.setHeader('content-type', MIME[f.split('.').pop()] || 'text/plain'); a.setHeader('Content-Security-Policy', CSP); a.end(readFileSync(f)); }).listen(0), base = 'http://localhost:' + srv.address().port;

/* elke tekst heeft drie talen met dezelfde jaartallen en percentages */
(function walk(o, p) { if (Array.isArray(o) && o.length === 3 && o.every(x => typeof x === 'string') && o.some(x => / /.test(x))) { const n = s => (s.match(/\b20\d\d\b|\d+(?=%)/g) || []).sort().join(); if (new Set(o.map(n)).size > 1) bad.push('cijfers verschillen: ' + p + ' ' + o.map(n).join(' | ')); ok(o.every(x => !/ — | – /.test(x)), 'gedachtestreepje: ' + p); } else if (o && typeof o === 'object') for (const k in o) walk(o[k], p + '.' + k); })({ ...COPY }, '');
for (const kind of ['maker', 'tech', 'kennis']) for (const budget of ['klein', 'midden', 'groot']) for (const risk of ['laag', 'midden', 'hoog']) for (const exp of ['nee', 'ja']) for (const dir of ['out', 'in']) for (const r of judge({ kind, budget, risk, exp, dir })) ok(COPY.WHY[r.why] && (KEYS.has(r.why) || r.why.includes('-')), 'uitleg ontbreekt: ' + r.why);

const b = await chromium.launch(), all = Object.keys(PAGES).flatMap(k => LANGS.map((_, L) => [k, L]));
/* zonder 3D is elke pagina compleet; hier ook de breedte op telefoon en computer */
async function pages(list) {
  const c = await b.newContext(), p = await c.newPage(); p.on('pageerror', e => bad.push(p.url() + ' fout: ' + e.message)); p.on('console', m => m.type() === 'error' && bad.push(p.url() + ' console: ' + m.text().slice(0, 160)));
  for (const [k, L] of list) {
    await p.setViewportSize({ width: 390, height: 664 }); await p.goto(base + url(k, L) + '?3d=0', { waitUntil: 'load' }); const at = `${k}/${LANGS[L].k}`;
    const r = await p.evaluate(() => ({ h1: document.querySelectorAll('h1').length, lang: document.documentElement.lang, links: [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')), ids: [...document.querySelectorAll('[id]')].map(e => e.id), undef: /undefined|\[object|NaN/.test(document.body.innerText), t: document.title.length, d: document.querySelector('meta[name=description]').content.length }));
    ok(r.h1 === 1, at + ' heeft ' + r.h1 + ' h1'); ok(r.lang === LANGS[L].k, at + ' taal'); ok(!r.undef, at + ' lege tekst'); ok(new Set(r.ids).size === r.ids.length, at + ' dubbele id'); ok(r.d < 215, at + ' omschrijving ' + r.d);
    for (const h of r.links) if (h.startsWith('/')) { ok(file(h), at + ' dode link ' + h); const [q, a] = h.split('#'); if (a && file(q) && !['voorbeeld'].includes(a)) ok(readFileSync(file(q), 'utf8').includes(`id="${a}"`), at + ' dood anker ' + h); }
    for (const [w, hh] of [[320, 640], [390, 664], [820, 1180], [1024, 768], [1280, 720], [1920, 1080]]) { await p.setViewportSize({ width: w, height: hh }); await p.waitForTimeout(100); const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth + (getComputedStyle(document.body).overflowX === 'clip' ? Math.max(0, ...[...document.querySelectorAll('main h1, main h2, main p, main select, main .btn, header a')].filter(e => e.offsetParent).map(e => e.getBoundingClientRect().right - innerWidth)) : 0)); ok(o <= 1, `${at} te breed op ${w}: ${o}`); }
  }
  await c.close();
}
/* met 3D: de interacties */
async function live() {
  const c = await b.newContext({ viewport: { width: 1280, height: 720 } }), p = await c.newPage(); p.on('pageerror', e => bad.push('3D fout: ' + e.message)); const ext = []; p.on('request', r => { if (!r.url().startsWith(base) && !r.url().startsWith('data:') && !r.url().startsWith('blob:')) ext.push(r.url()); });
  await p.goto(base + url('discover', 0)); await p.waitForFunction(() => window.__huis, null, { timeout: 30000 });
  const v0 = await p.textContent('.uit li:nth-child(2) b'); await p.selectOption('select[name=kind]', 'tech'); await p.selectOption('select[name=budget]', 'groot'); const v1 = await p.textContent('.uit li:nth-child(2) b'); ok(v0 === 'Volgen' && v1 === 'Nu starten', `model: ${v0} > ${v1}`); ok(await p.evaluate(() => window.__huis.want.door[1] > 60), 'deur VS gaat niet open');
  await p.goto(base + url('politics', 0)); await p.waitForFunction(() => window.__huis, null, { timeout: 30000 }); await p.click('.sl button:nth-child(2)'); ok(await p.evaluate(() => window.__huis.want.plate === 2 && !document.querySelector('#p1').hidden && document.querySelector('#p0').hidden), 'licht valt niet op Mexico'); await p.keyboard.press('ArrowDown'); ok(await p.evaluate(() => window.__huis.want.plate === 0), 'pijltjestoets');
  await p.goto(base + url('markets', 0)); await p.waitForFunction(() => window.__huis, null, { timeout: 30000 }); await p.click('.mt button:nth-child(2)'); ok(await p.evaluate(() => window.__huis.want.mono[2] > window.__huis.want.mono[1]), 'zuilen'); const t0 = await p.textContent('.verg dd'); await p.selectOption('.keuze [name=s]', 'water'); ok(t0 !== await p.textContent('.verg dd'), 'vergelijking');
  ok(!ext.length, 'extern verzoek: ' + ext[0]); await c.close();
}
async function flow() {
  const c = await b.newContext({ viewport: { width: 390, height: 664 }, isMobile: true, hasTouch: true }), p = await c.newPage(); p.on('pageerror', e => bad.push('prototype fout: ' + e.message));
  for (const L of [0, 1, 2]) {
    await p.goto(base + url('proto', L) + '?3d=0'); if (await p.isVisible('.enter')) await p.click('.enter'); await p.fill('.vraag textarea', 'Test <b>vraag</b>'); await p.click('.go'); ok(await p.locator('#w0 article').count() === 3 && await p.locator('#w0 b b').count() === 0, 'uitkomst scan ' + L);
    await p.click('.tabs button:nth-child(2)'); await p.locator('.dos input').nth(0).uncheck(); ok((await p.textContent('.stand')) === COPY.PROTO.one[L], 'aannames ' + L); ok(await p.isVisible('#w1'), 'voorbeeld'); await p.click('.tabs button:nth-child(3)'); ok(await p.locator('#w2 details').count() === 6, 'plannen');
  }
  await p.goto(base + url('contact', 0) + '?i=scan&3d=0'); ok(await p.isChecked('[name=scan]') && await p.isVisible('.mee') && (await p.inputValue('[name=question]')) === 'Test <b>vraag</b>', 'scan gaat mee');
  await p.fill('[name=name]', 'Test'); await p.fill('[name=email]', 'test@example.com'); await p.check('[name=consent]'); await p.click('.ctf button'); await p.waitForURL('**' + url('thanks', 0)); ok(/form-name=wachtlijst-nl/.test(posted) && /demo=/.test(posted), 'formulier');
  await p.goto(base + url('home', 0) + '?3d=0'); await p.click('.ham'); ok(await p.isVisible('#menu'), 'menu'); await p.keyboard.press('Escape'); ok(!await p.isVisible('#menu'), 'menu sluit'); await p.click('.top .taal summary'); await p.click('.top .taal a[lang=es]'); ok(p.url().includes('/es/'), 'taalkeuze'); await c.close();
}
const parts = [0, 1, 2].map(i => all.filter((_, j) => j % 3 === i)); await Promise.all([...parts.map(pages), live(), flow()]); await b.close(); srv.close();
console.log(bad.length ? bad.join('\n') : `Alles goed: ${all.length} pagina's`); process.exit(bad.length ? 1 : 0);
