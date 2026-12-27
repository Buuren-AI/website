/* Maakt de stilstaande beelden van elk standpunt (public/concept-a/assets/still/): zichtbaar tot het 3D-huis klaar is, en voor wie geen 3D heeft.
   Gebruik: npm run a:stills (vereist Playwright, eerst a:build draaien). */
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { build } from 'esbuild';
const { chromium } = createRequire(import.meta.url)('playwright');
const here = new URL('.', import.meta.url).pathname, out = here + '../../public/concept-a/assets/';
const js = (await build({ stdin: { resolveDir: here, contents: `import { createWorld } from './world/world.js'; import { STATIONS } from './world/stations.mjs'; import { judge, DEFAULT } from './model.mjs';
(async () => { const w = await createWorld({ canvas: document.querySelector('canvas'), light: '/licht.webp' }); w.pause(true);
window.shot = (n, W, H) => { w.size(W, H, 1); w.view(n); w.want.ball = STATIONS[n].ball; w.want.door = judge(DEFAULT).map(r => r.open); w.want.mono = [2, 10.5, 1.8]; w.snap(); w.still(); return document.querySelector('canvas').toDataURL('image/jpeg', .84); }; window.names = Object.keys(STATIONS); })();` }, bundle: true, write: false, format: 'iife' })).outputFiles[0].text;
const s = createServer((q, a) => { if (q.url === '/a.js') return a.end(js); if (q.url === '/licht.webp') return a.end(readFileSync(out + 'licht.webp')); a.setHeader('content-type', 'text/html'); a.end('<canvas></canvas><script src=/a.js></script>'); }).listen(0);
const b = await chromium.launch(), p = await b.newPage(); await p.goto('http://localhost:' + s.address().port); await p.waitForFunction('window.shot'); mkdirSync(out + 'still', { recursive: true });
for (const n of await p.evaluate('names')) for (const [W, H, x] of [[1600, 900, ''], [720, 1280, '-staand']]) writeFileSync(`${out}still/${n}${x}.jpg`, Buffer.from((await p.evaluate(([n, W, H]) => window.shot(n, W, H), [n, W, H])).split(',')[1], 'base64'));
await b.close(); s.close();
