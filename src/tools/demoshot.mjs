/* Schermbeelden van de hele route door de demo, van de vraag op de homepage tot het koersplan: node src/tools/demoshot.mjs uit-map breedte hoogte pad 'vraag'
   Maakt a-maak1.., b-denk, c-uitslag1.. en d-plan1.. (pad: /, /en/ of /es/) */
import http from 'node:http'; import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs'; import { createRequire } from 'node:module'; import { extname } from 'node:path';
const { chromium } = createRequire('/')('playwright'); const [out, w, h, path, tekst] = process.argv.slice(2); mkdirSync(out, { recursive: true });
const root = new URL('../../public', import.meta.url).pathname, ty = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { let f = root + q.url.split('?')[0]; if (existsSync(f) && statSync(f).isDirectory()) f += 'index.html'; if (!existsSync(f)) return r.statusCode = 404, r.end(); r.setHeader('content-type', ty[extname(f)] || 'application/octet-stream'); r.end(readFileSync(f)); }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), mob = +w < 700;
const pg = await (await b.newContext({ viewport: { width: +w, height: +h }, isMobile: mob, hasTouch: mob, deviceScaleFactor: +(process.env.DPR || 1) })).newPage(); pg.on('pageerror', e => console.log(e.stack));
await pg.addInitScript(() => { const q = []; let now = 1000; window.requestAnimationFrame = f => (q.push(f), q.length); window.step = d => { now += d; q.splice(0).forEach(f => f(now)); }; });
await pg.goto(`http://localhost:${srv.address().port}${path}`); await pg.waitForFunction('window.__world', null, { timeout: 90000, polling: 200 }); await pg.addStyleTag({ content: '*{transition:none!important;animation:none!important}' });
await pg.evaluate(() => { window.F = __world.frame; window.stil = () => { __world.frame = () => { }; }; window.beeld = (n = 60) => { stil(); for (let i = 0; i < n; i++) step(50); __world.frame = F; for (let i = 0; i < 12; i++) F(100 + i * .1, .1); step(80); stil(); }; stil(); });
const shot = async n => { await pg.screenshot({ path: `${out}/${n}.jpg`, type: 'jpeg', quality: 88 }); }, rol = async n => { const H = await pg.evaluate(() => { const w = document.querySelector('.work'); return [w.scrollHeight, w.clientHeight, w.scrollWidth > w.clientWidth, document.querySelector('.tag').textContent, location.search]; }); console.log(n, H); let i = 1; for (let y = 0; y < H[0] - H[1] * .2 && i < 6; y += (H[1] - 90) * .95) { await pg.evaluate(y => { document.querySelector('.work').scrollTop = y; }, y); await shot(n + i++); } };
if (tekst) await pg.fill('#vraag', tekst); await pg.click('.hero .prompt button'); await pg.evaluate(() => beeld(80)); await rol('a-maak');
await pg.evaluate(() => { document.querySelector('.work').scrollTop = 0; document.querySelector('.go.main').click(); beeld(68); }); await shot('b-denk');
await pg.evaluate(() => beeld(60)); await rol('c-uitslag');
await pg.evaluate(() => { document.querySelector('.besluit [data-plan]').click(); document.querySelector('.tools .line').click(); beeld(80); }); await rol('d-plan'); if (process.env.JS) console.log(JSON.stringify(await pg.evaluate(process.env.JS)));
await b.close(); srv.close();
