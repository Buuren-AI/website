/* Bouwt de homepage en de demo in elke taal, en public/assets/sea/. Gebruik: npm run build */
import { build } from 'esbuild';
import { mkdirSync, readFileSync, writeFileSync, readdirSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { page } from '../site/page.mjs';
import { LANGS } from '../site/copy.js';
const root = new URL('../../', import.meta.url).pathname, out = root + 'public/assets/sea/';
for (const f of readdirSync(out)) if (/\.js(\.LEGAL\.txt)?$/.test(f)) rmSync(out + f);
const r = await build({ entryPoints: { app: root + 'src/site/main.js', style: root + 'src/site/style.css' }, outdir: out, bundle: true, splitting: true, format: 'esm', minify: true, target: 'es2020', external: ['/assets/*'], chunkNames: 'world-[hash]', legalComments: 'linked', metafile: true });
const v = createHash('md5').update(readFileSync(out + 'app.js')).update(readFileSync(out + 'style.css')).digest('hex').slice(0, 8);
LANGS.forEach((x, l) => { for (const demo of [false, true]) { const d = `${root}public${x.root}${demo ? 'demo/' : ''}`; mkdirSync(d, { recursive: true }); writeFileSync(d + 'index.html', page(l, v, demo)); } });
for (const [f, o] of Object.entries(r.metafile.outputs)) console.log(f, Math.round(o.bytes / 1024) + ' KB');
