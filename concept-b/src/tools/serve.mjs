/* Kleine server voor public/, voor de test en de beelden. Los te starten met: npm start */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
const pub = new URL('../../public', import.meta.url).pathname, TYPE = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2', xml: 'application/xml', txt: 'text/plain; charset=utf-8' };
/* zelfde regels als netlify.toml, zodat een geblokkeerd script of beeld hier al opvalt */
const CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'";
export const serve = (port = 0) => new Promise(ok => { const s = createServer(async (q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.includes('..')) return r.writeHead(400).end(); if (p.endsWith('/')) p += 'index.html'; let code = 200, b;
  try { b = await readFile(pub + p); } catch { code = 404; p = '/404.html'; b = await readFile(pub + p); }
  r.writeHead(code, { 'Content-Type': TYPE[p.split('.').pop()] || 'application/octet-stream', 'Content-Security-Policy': CSP }).end(q.method === 'HEAD' ? undefined : b);
}).listen(port, () => ok({ close: () => { s.closeAllConnections(); s.close(); }, url: `http://localhost:${s.address().port}` })); });
/* Playwright staat niet in dit project; hij wordt gebruikt als hij op de computer staat */
export const chrome = async () => { const need = createRequire(import.meta.url); let pw; try { pw = need('playwright'); } catch { pw = createRequire('/opt/node-tools/')('playwright'); } return pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); };
/* zet de wereld in ?step=1 zonder te wachten op een lus stil op haar eindstand */
export const settle = p => p.evaluate(async () => { const f = S.world.field, draw = f.draw; f.draw = () => {}; for (let i = 0; i < 110; i++) S.world.frame(.034); f.draw = draw; S.world.frame(.01); await new Promise(r => setTimeout(r, 300)); });
if (process.argv[1] === new URL(import.meta.url).pathname) console.log((await serve(8080)).url);
