/* Schermbeelden van de hele pagina, per hoofdstuk: node src/tools/pageshot.mjs uit-map breedte hoogte pad stap... (stap: 7 of 7:agri of 7:agri:1) */
import http from 'node:http'; import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs'; import { createRequire } from 'node:module'; import { extname } from 'node:path';
const { chromium } = createRequire('/')('playwright');
const [out, w, h, path, ...ps] = process.argv.slice(2); mkdirSync(out, { recursive: true });
const root = new URL('../../public', import.meta.url).pathname, ty = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { let f = root + q.url.split('?')[0]; if (existsSync(f) && statSync(f).isDirectory()) f += 'index.html'; if (!existsSync(f)) return r.statusCode = 404, r.end(); r.setHeader('content-type', ty[extname(f)] || 'application/octet-stream'); r.end(readFileSync(f)); }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), mob = +w < 700;
const pg = await (await b.newContext({ viewport: { width: +w, height: +h }, isMobile: mob, hasTouch: mob, deviceScaleFactor: +(process.env.DPR || 1) })).newPage();
pg.on('console', m => /error|warn/.test(m.type()) && !/GPU stall/.test(m.text()) && console.log(m.type(), m.text().slice(0, 900))); pg.on('pageerror', e => console.log(e.stack));
await pg.addInitScript(() => { const q = []; let now = 1000; window.requestAnimationFrame = f => (q.push(f), q.length); window.step = d => { now += d; q.splice(0).forEach(f => f(now)); }; });
await pg.goto(`http://localhost:${srv.address().port}${path}`); await pg.waitForFunction('window.__world', null, { timeout: 90000, polling: 200 }); await pg.addStyleTag({ content: '*{transition:none!important}html{scroll-behavior:auto!important}' });
for (const s of ps) {
  const [c, sec, tab] = s.split(':');
  await pg.evaluate(async ([c, sec, tab]) => {
    const e = document.querySelectorAll('.ch')[Math.floor(c)], r = e.getBoundingClientRect(), H = Math.max(0, r.height - innerHeight), fr = c % 1;
    scrollTo(0, r.top + scrollY + H * (fr ? 1 : .5) + fr * innerHeight); await new Promise(r => setTimeout(r, 60)); const F = __world.frame; __world.pick = null; __world.zoom = 0; __world.frame = () => { }; for (let i = 0; i < 60; i++) step(50); // eerst zonder tekenen
    if (sec) { document.querySelector(`.ch[data-ch="${c}"] [data-s=${sec}]`).click(); if (tab) document.querySelectorAll('.ans:not([hidden]) [role=tab]')[tab].click(); }
    __world.frame = F; for (let i = 0; i < (sec ? 12 : 4); i++) (sec && (__world.zoom = 1), step(24));
  }, [+c, sec, tab]);
  await pg.screenshot({ path: `${out}/${s.replace(/:/g, '-')}.jpg`, type: 'jpeg', quality: 90 });
}
console.log('zijwaarts scrollen:', await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth));
await b.close(); srv.close();
