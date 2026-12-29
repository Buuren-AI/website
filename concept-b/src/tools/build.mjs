/* Bouwt alle pagina's in drie talen naar public/. Gebruik: npm run build */
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { LANGS, SLUG } from '../content/site.js';
import { PLANS } from '../content/plans.js';
import { SCENES } from '../world/scenes.js';
import { full, lite, page, url } from './pages.mjs';
const root = new URL('../../', import.meta.url).pathname, pub = root + 'public/', as = pub + 'assets/'; mkdirSync(as, { recursive: true });
const font = n => root + 'node_modules/@fontsource-variable/' + n;
copyFileSync(font('geologica/files/geologica-latin-wght-normal.woff2'), as + 'geologica.woff2');
copyFileSync(font('geologica/LICENSE'), as + 'LICENSE-geologica.txt');
const vast = s => s.replace(/([€$]) (?=\d)/g, '$1\u00a0'); // een bedrag breekt niet af aan het eind van een regel
/* stilstaande beelden voor wie geen 3D heeft of data spaart; ze laden alleen dan (maken met npm run stills) */
const still = (k, w) => `.flat [data-scene=${k}]${k === 'relief' ? ',.flat .app' : ''}{--still:url(/assets/stills/${k}${w}.jpg)}`, all = w => Object.keys(SCENES).map(k => still(k, w)).join('');
const r = await build({ entryPoints: { app: root + 'src/site/main.js', style: root + 'src/site/style.css' }, outdir: as, bundle: true, format: 'esm', minify: true, target: 'es2022', external: ['/assets/*'], metafile: true, footer: { css: `${all('')}@media (max-aspect-ratio:85/100){${all('-tall')}}` } });
LANGS.forEach((x, L) => { writeFileSync(`${as}t-${x.code}.json`, vast(JSON.stringify(lite(L)))); writeFileSync(`${as}demo-${x.code}.json`, vast(JSON.stringify(full(L, PLANS)))); });
const v = createHash('md5').update(['app.js', 'style.css', ...LANGS.flatMap(x => [`t-${x.code}.json`, `demo-${x.code}.json`])].map(f => readFileSync(as + f)).join('')).digest('hex').slice(0, 8);
const put = (path, s) => { mkdirSync(pub + path.replace(/[^/]*$/, ''), { recursive: true }); writeFileSync(pub + path, vast(s)); };
LANGS.forEach((x, L) => { for (const id in SLUG) put(url(id, L).slice(1) + 'index.html', page(id, L, v)); });
put('404.html', page('lost', 0, v)); put('robots.txt', 'User-agent: *\nAllow: /\nSitemap: https://buuren.ai/sitemap.xml\n');
const ids = Object.keys(SLUG).filter(i => !['demo', 'thanks'].includes(i));
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${ids.flatMap(id => LANGS.map((x, L) => `<url><loc>https://buuren.ai${url(id, L)}</loc>${LANGS.map((y, M) => `<xhtml:link rel="alternate" hreflang="${y.code}" href="https://buuren.ai${url(id, M)}"/>`).join('')}</url>`)).join('\n')}\n</urlset>\n`);
for (const [f, o] of Object.entries(r.metafile.outputs)) console.log(f, Math.round(o.bytes / 1024) + ' KB');
