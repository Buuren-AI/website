/* Schermbeelden: node src/tools/shots.mjs uit-map breedte hoogte pad stap...
   stap: 0 t/m 5 (hoofdstuk, ook 2.5), #abonnementen (gewone sectie), en op /demo/: can,trade,in of can,trade,in,1 (vergelijking) */
import http from 'node:http'; import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs'; import { createRequire } from 'node:module'; import { extname } from 'node:path';
const { chromium } = createRequire('/')('playwright');
const [out, w, h, path, ...ps] = process.argv.slice(2); mkdirSync(out, { recursive: true });
const root = new URL('../../public', import.meta.url).pathname, ty = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { let f = root + q.url.split('?')[0]; if (existsSync(f) && statSync(f).isDirectory()) f += 'index.html'; if (!existsSync(f)) return r.statusCode = 404, r.end(); r.setHeader('content-type', ty[extname(f)] || 'application/octet-stream'); r.end(readFileSync(f)); }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), mob = +w < 700;
const pg = await (await b.newContext({ viewport: { width: +w, height: +h }, isMobile: mob, hasTouch: mob, deviceScaleFactor: +(process.env.DPR || 1) })).newPage();
pg.on('console', m => /error|warn/.test(m.type()) && !/GPU stall/.test(m.text()) && console.log(m.type(), m.text().slice(0, 900))); pg.on('pageerror', e => console.log(e.stack));
await pg.addInitScript(() => { const q = []; let now = 1000; window.requestAnimationFrame = f => (q.push(f), q.length); window.step = d => { now += d; q.splice(0).forEach(f => f(now)); }; });
await pg.goto(`http://localhost:${srv.address().port}${path}`); await pg.waitForFunction('window.__world', null, { timeout: 60000, polling: 200 }); await pg.addStyleTag({ content: '*{transition:none!important;animation:none!important}html{scroll-behavior:auto!important}' });
for (const s of ps) {
  await pg.evaluate(async s => {
    const F = __world.frame; __world.frame = () => { };
    if (s[0] === '#') document.querySelector(s).scrollIntoView();
    else if (/^[\d.]+$/.test(s)) { const c = +s, r = document.querySelectorAll('.ch')[Math.floor(c)].getBoundingClientRect(), H = Math.max(0, r.height - innerHeight), fr = c % 1; scrollTo(0, r.top + scrollY + H * (fr ? 1 : .5) + fr * innerHeight); }
    else { const [c, sec, dir, v] = s.split(','), pick = (id, x) => { const e = document.getElementById(id); e.value = x; e.onchange(); }; pick('d-land', c); pick('d-sector', sec); if ((document.querySelector('.ask select').closest('label') === document.querySelector('.ask').firstChild) !== (dir === 'in')) document.querySelector('.swap').click(); document.querySelectorAll('.tabs button')[+v || 0].click(); }
    await new Promise(r => setTimeout(r, 80)); for (let i = 0; i < 60; i++) step(60); __world.frame = F; for (let i = 0; i < 3; i++) F(60 + i, 2); step(20);
  }, s);
  await pg.screenshot({ path: `${out}/${s.replace(/[#:]/g, '')}.jpg`, type: 'jpeg', quality: 90 });
}
console.log('zijwaarts scrollen:', await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth || (document.querySelector('.work').scrollWidth > document.querySelector('.work').clientWidth)));
await b.close(); srv.close();
