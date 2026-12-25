/* Los beeld van de 3D-wereld, voor controle: node src/tools/devshot.mjs uit-map breedte hoogte 0 1 2.5 4 4:mex ... */
import { build } from 'esbuild'; import http from 'node:http'; import { readFileSync, existsSync, mkdirSync } from 'node:fs'; import { createRequire } from 'node:module';
const { chromium } = createRequire('/')('playwright');
const [out, w, h, ...ps] = process.argv.slice(2); mkdirSync(out, { recursive: true });
const root = new URL('../../', import.meta.url).pathname;
const js = (await build({ stdin: { contents: `import {createWorld} from './src/world/index.js';(async()=>{const c=document.getElementById('c');const w=await createWorld(c,{small:innerWidth<700});w.size(innerWidth,innerHeight,1);window.W=w;window.shot=(p,c)=>{w.p=p;Object.assign(w.demo,{on:!!c,c:c||'mex',t:1,x:.75,y:.54,r:Math.min(.42*innerHeight,.24*innerWidth)});for(let i=0;i<3;i++)w.frame(7.3+i,3)};window.ok=1})().catch(e=>(console.error(e.stack),window.ok=2))`, resolveDir: root }, bundle: true, format: 'esm', write: false })).outputFiles[0].text;
const html = `<!doctype html><style>body{margin:0}canvas{display:block;width:100vw;height:100vh}</style><canvas id=c></canvas><script type=module src=/t.js></script>`;
const srv = http.createServer((q, r) => { const u = q.url; if (u === '/') return r.setHeader('content-type', 'text/html'), r.end(html); if (u === '/t.js') return r.setHeader('content-type', 'text/javascript'), r.end(js); const f = root + 'public' + u; existsSync(f) ? (f.endsWith('.svg') && r.setHeader('content-type', 'image/svg+xml'), r.end(readFileSync(f))) : (r.statusCode = 404, r.end()); }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), pg = await b.newPage({ viewport: { width: +w, height: +h } });
pg.on('console', m => /error|warn/.test(m.type()) && console.log(m.type(), m.text().slice(0, 1500))); pg.on('pageerror', e => console.log(e.stack));
await pg.goto(`http://localhost:${srv.address().port}/`); await pg.waitForFunction('window.ok', null, { timeout: 60000 }); if (await pg.evaluate('ok') === 2) process.exit(1);
for (const p of ps) { const [n, c] = p.split(':'), t0 = Date.now(), i = await pg.evaluate(([n, c]) => { shot(+n, c); return document.getElementById('c').toDataURL('image/jpeg', .9); }, [n, c]); (await import('node:fs')).writeFileSync(`${out}/${p.replace(/:/g, '-')}.jpg`, Buffer.from(i.split(',')[1], 'base64')); console.log(p, Date.now() - t0, 'ms'); }
await b.close(); srv.close();
