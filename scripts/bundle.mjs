// Maakt één los html-bestand van de hele site, om het voorbeeld makkelijk te delen. Het formulier verstuurt daarin niets.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { ROUTES } from '../src/i18n/index.js';
const read = (p) => readFile(`dist${p}`);
const pages = {}, scripts = {};
let css = '';
const logo = `data:image/svg+xml;base64,${(await read('/logo.svg')).toString('base64')}`;
for (const r of Object.values(ROUTES)) for (const path of Object.values(r)) {
  const html = (await read(`${path}index.html`)).toString();
  if (!css) {
    css = (await read(html.match(/href="(\/_astro\/[^"]+\.css)"/)[1])).toString();
    for (const [all, url] of css.matchAll(/url\((\/_astro\/[^)]+\.woff2)\)/g)) css = css.replace(all, `url(data:font/woff2;base64,${(await read(url)).toString('base64')})`);
  }
  const js = [...html.matchAll(/<script type="module" src="([^"]+)"><\/script>/g)].map((m) => m[1]);
  for (const s of js) scripts[s] ??= (await read(s)).toString();
  pages[path] = { js, title: html.match(/<title>(.*?)<\/title>/)[1], lang: html.match(/<html lang="(\w+)"/)[1], body: html.match(/<body>([\s\S]*)<\/body>/)[1].replace(/<script type="module"[^>]*><\/script>/g, '').replaceAll('src="/logo.svg"', 'src="LOGO"') };
}
const bad = Object.entries(scripts).filter(([, s]) => /\bimport\s*[{"'(]/.test(s)).map(([k]) => k);
if (bad.length) throw new Error(`Script laadt een ander bestand: ${bad}`);
const data = JSON.stringify({ pages, scripts, logo }).replaceAll('<', '\\u003c');
await mkdir('preview', { recursive: true });
await writeFile('preview/index.html', `<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><title>Voorbeeld website Buuren.AI</title>
<meta name="claude:search" content="Klikbaar voorbeeld van de eerste website van Buuren.AI, in het Nederlands en Engels. Je bekijkt alle pagina's, probeert de interactieve demo waarin je werk verdeelt over mens, AI en samen, en ziet het wachtlijstformulier. Wit met donkerblauw, geel, koraal en lichtblauw, en een doorlopende lijn. Ook wel: website preview, landing page, mock-up.">
<meta name="viewport" content="width=device-width,initial-scale=1"><style>${css}
.voorbeeld{padding:8px var(--gutter);background:var(--color-ink);color:var(--color-paper);font-size:.875rem;line-height:1.4;text-align:center}</style></head><body>
<p class="voorbeeld">Voorbeeldversie. Het aanmeldformulier verstuurt hier nog niets.</p><div id="site"></div>
<script id="data" type="application/json">${data}</script>
<script>{
const { pages, scripts, logo } = JSON.parse(document.getElementById('data').textContent), site = document.getElementById('site');
const slug = (p) => p.replace(/^\\/|\\/$/g, '').replaceAll('/', '-') || 'home', bySlug = Object.fromEntries(Object.keys(pages).map((p) => [slug(p), p]));
let now;
const jump = (id) => { const el = id && document.getElementById(id); el ? el.scrollIntoView({ behavior: 'instant' }) : scrollTo({ top: 0, behavior: 'instant' }); };
function show(path, anchor) {
  if (path !== now) {
    now = path; const p = pages[path];
    site.innerHTML = p.body.replaceAll('LOGO', logo); document.documentElement.lang = p.lang; document.title = p.title.replace('&amp;', '&');
    for (const s of p.js) { const el = document.createElement('script'); el.type = 'module'; el.textContent = scripts[s]; site.append(el); }
  }
  jump(anchor);
}
addEventListener('click', (e) => {
  const a = e.target.closest('a[href]'); if (!a) return;
  const href = a.getAttribute('href');
  if (href.startsWith('#')) { e.preventDefault(); return jump(href.slice(1)); }
  const [path, anchor] = href.split('#'); if (!pages[path]) return;
  e.preventDefault(); show(path, anchor); if (location.hash.slice(1) !== slug(path)) location.hash = slug(path);
});
const route = () => { const p = bySlug[location.hash.slice(1)]; if (p) { if (p !== now) show(p); } else if (!now) show('/'); };
addEventListener('hashchange', route); route();
}</script></body></html>`);
console.log('preview/index.html');
