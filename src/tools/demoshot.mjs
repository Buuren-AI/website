/* Schermbeelden van de demo: node src/tools/demoshot.mjs uit-map breedte hoogte pad stap... (stap: kies, vaar:.5, plan, plan:2, vergelijk; met @mex,water,in ervoor een keuze) */
import http from 'node:http'; import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs'; import { createRequire } from 'node:module'; import { extname } from 'node:path';
const { chromium } = createRequire('/')('playwright');
const [out, w, h, path, ...ps] = process.argv.slice(2); mkdirSync(out, { recursive: true });
const root = new URL('../../public', import.meta.url).pathname, ty = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { let f = root + q.url.split('?')[0]; if (existsSync(f) && statSync(f).isDirectory()) f += 'index.html'; if (!existsSync(f)) return r.statusCode = 404, r.end(); r.setHeader('content-type', ty[extname(f)] || 'application/octet-stream'); r.end(readFileSync(f)); }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), mob = +w < 700;
const pg = await (await b.newContext({ viewport: { width: +w, height: +h }, isMobile: mob, hasTouch: mob, deviceScaleFactor: +(process.env.DPR || 1) })).newPage();
pg.on('console', m => /error|warn/.test(m.type()) && !/GPU stall/.test(m.text()) && console.log(m.type(), m.text().slice(0, 900))); pg.on('pageerror', e => console.log(e.stack));
await pg.addInitScript(() => { const q = []; let now = 1000; window.requestAnimationFrame = f => (q.push(f), q.length); window.step = d => { now += d; q.splice(0).forEach(f => f(now)); }; });
await pg.goto(`http://localhost:${srv.address().port}${path}`); await pg.waitForFunction('window.__world', null, { timeout: 90000, polling: 200 }); await pg.addStyleTag({ content: '*{transition:none!important;animation:none!important}' });
for (const s of ps) {
  const [cmd, a] = s.split(':');
  await pg.evaluate(async ([cmd, a]) => {
    const $ = x => document.querySelector(x), F = __world.frame, W = Object.assign(() => { }, {}), run = n => { for (let i = 0; i < n; i++) step(90); }; __world.frame = W;
    const v = () => $('#app').dataset.v, kies = () => { if (v() === 'vergelijk') $('.bk').click(); if (v() === 'vaar') $('.work > .btn.line').click(); if (v() === 'plan') document.querySelectorAll('.work .acts .btn')[2].click(); };
    if (cmd[0] === '@') { kies(); const [c, sec, dir] = cmd.slice(1).split(','); if (($('.row select') === $('.row:first-child select')) !== (dir === 'in')) $('.swap').click(); const e = $('#d-land'); e.value = c; e.onchange(); $(`[data-k=${sec}]`).click(); }
    if (cmd === 'kies') kies();
    if (cmd === 'vaar') { kies(); $('.work .go').click(); run(Math.round(8.5 / .09 * a)); }
    if (cmd === 'plan' || cmd === 'vergelijk') { if (v() === 'kies') $('.work .go').click(); if (v() === 'vaar') run(110); if (a) document.querySelectorAll('.stops .hd')[a - 1].click(); if (cmd === 'vergelijk') document.querySelector('.work .acts .btn').click(); }
    __world.frame = F; for (let i = 0; i < (cmd[0] === '@' ? 0 : 14); i++) F(100 + i * .1, .1); step(1);
  }, [cmd, a]);
  if (cmd[0] !== '@') await pg.screenshot({ path: `${out}/${s.replace(/:/g, '-')}.jpg`, type: 'jpeg', quality: 90 });
}
console.log('zijwaarts:', await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth || document.querySelector('.work').scrollWidth > document.querySelector('.work').clientWidth));
await b.close(); srv.close();
